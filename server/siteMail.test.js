import assert from "node:assert/strict";
import { once } from "node:events";
import express from "express";
import test from "node:test";
import {
  BUSINESS_EMAIL,
  buildTransportFromEnv,
  createPublicMailRouter,
  validateInquiry,
  validateSubscription,
} from "./siteMail.js";

async function withServer(sendMail) {
  const app = express();
  app.use(express.json());
  app.use("/api", createPublicMailRouter({ sendMail }));
  const server = app.listen(0);
  await once(server, "listening");
  const { port } = server.address();
  return {
    base: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve()))),
  };
}

test("inquiry validation rejects a bad email and accepts a complete enquiry", () => {
  assert.equal(validateInquiry({ name: "A", email: "not-an-email", message: "Hello there" }).error, "Enter your name.");
  assert.equal(validateInquiry({ name: "Asha", email: "not-an-email", message: "Hello there" }).error, "Enter a valid email address.");
  const valid = validateInquiry({
    name: "Asha Singh",
    email: "asha@example.com",
    phone: "9876543210",
    topic: "Web Development",
    message: "I want to enroll.",
    kind: "course",
  });
  assert.equal(valid.error, undefined);
  assert.equal(valid.value.email, "asha@example.com");
});

test("newsletter validation requires a real email", () => {
  assert.equal(validateSubscription({ email: "hello" }).error, "Enter a valid email address.");
  assert.equal(validateSubscription({ email: "reader@example.com" }).value.email, "reader@example.com");
});

test("public forms deliver to the business mailbox and skip the honeypot", async () => {
  const sent = [];
  const server = await withServer(async (message) => {
    sent.push(message);
  });
  try {
    const inquiry = await fetch(`${server.base}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "contact",
        name: "Asha Singh",
        email: "asha@example.com",
        message: "Please call me about a website.",
        services: ["Website Development"],
      }),
    });
    assert.equal(inquiry.status, 200);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].replyTo, "asha@example.com");
    assert.match(sent[0].subject, /Asha Singh/);
    assert.match(sent[0].text, /Please call me about a website/);

    const hidden = await fetch(`${server.base}/api/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Bot", email: "bot@example.com", message: "spam message", website: "http://spam.test" }),
    });
    assert.equal(hidden.status, 200);
    assert.equal(sent.length, 1);

    const newsletter = await fetch(`${server.base}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "reader@example.com" }),
    });
    assert.equal(newsletter.status, 200);
    assert.equal(sent.length, 2);
    assert.match(sent[1].subject, /reader@example.com/);
    assert.equal(BUSINESS_EMAIL, "info@dezoratechnologies.com");
  } finally {
    await server.close();
  }
});

test("invalid newsletter submissions do not send mail", async () => {
  let calls = 0;
  const server = await withServer(async () => {
    calls += 1;
  });
  try {
    const response = await fetch(`${server.base}/api/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "not-an-email" }),
    });
    const body = await response.json();
    assert.equal(response.status, 400);
    assert.equal(body.error, "Enter a valid email address.");
    assert.equal(calls, 0);
  } finally {
    await server.close();
  }
});

test("SMTP setup is read from the environment and never has a built-in password", () => {
  const previous = {
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASSWORD: process.env.SMTP_PASSWORD,
  };
  delete process.env.SMTP_HOST;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASSWORD;
  assert.throws(() => buildTransportFromEnv(), /SMTP is not configured/);
  process.env.SMTP_HOST = previous.SMTP_HOST;
  process.env.SMTP_USER = previous.SMTP_USER;
  process.env.SMTP_PASSWORD = previous.SMTP_PASSWORD;
});
