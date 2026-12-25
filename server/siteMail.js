import express from "express";
import process from "node:process";
import nodemailer from "nodemailer";

export const BUSINESS_EMAIL = "info@dezoratechnologies.com";

// Har enquiry in dono email par jayegi
export const ENQUIRY_RECIPIENTS = [
  BUSINESS_EMAIL,
  "dezoratechnologies@gmail.com",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_HITS = 8;
const WINDOW_MS = 15 * 60 * 1000;
const hits = new Map();

function oneLine(value, max) {
  return String(value || "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

function cleanText(value, max) {
  return String(value || "").split("\0").join("").trim().slice(0, max);
}

export function isValidEmail(value) {
  const email = oneLine(value, 254);
  return Boolean(email) && email.length <= 254 && EMAIL_PATTERN.test(email);
}

function listOf(value, maxItems = 12) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => oneLine(item, 80))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function validateInquiry(body) {
  const name = oneLine(body.name, 120);
  const email = oneLine(body.email, 254).toLowerCase();
  const phone = oneLine(body.phone, 40);
  const company = oneLine(body.company, 120);
  const topic = oneLine(body.topic, 120);
  const message = cleanText(body.message, 5000);
  const kind = oneLine(body.kind, 40) || "contact";
  const services = listOf(body.services);
  const courses = listOf(body.courses);
  if (name.length < 2) return { error: "Enter your name." };
  if (!isValidEmail(email)) return { error: "Enter a valid email address." };
  if (message.length < 5) return { error: "Enter a message of at least 5 characters." };
  return { value: { name, email, phone, company, topic, message, kind, services, courses } };
}

export function validateSubscription(body) {
  const email = oneLine(body.email, 254).toLowerCase();
  if (!isValidEmail(email)) return { error: "Enter a valid email address." };
  return { value: { email } };
}

export function isRateLimited(ip) {
  const key = ip || "unknown";
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export function buildTransportFromEnv() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const port = Number(process.env.SMTP_PORT || 465);
  if (!host || !user || !pass || !Number.isInteger(port)) {
    const error = new Error("SMTP is not configured.");
    error.status = 503;
    throw error;
  }
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;
  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function sendSiteMail({ subject, text, replyTo }, transport) {
  const mailer = transport || buildTransportFromEnv();
  await mailer.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: ENQUIRY_RECIPIENTS,
    replyTo,
    subject: oneLine(subject, 180),
    text,
  });
}

function inquiryText(inquiry) {
  const lines = [
    "A new enquiry was submitted on the Dezora Technologies website.",
    "",
    `Type: ${inquiry.kind}`,
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || "Not provided"}`,
    `Company: ${inquiry.company || "Not provided"}`,
    `Topic: ${inquiry.topic || "Not provided"}`,
    `Services: ${inquiry.services.join(", ") || "None selected"}`,
    `Courses: ${inquiry.courses.join(", ") || "None selected"}`,
    "",
    "Message:",
    inquiry.message,
  ];
  return lines.join("\n");
}

export function createPublicMailRouter({ sendMail = sendSiteMail } = {}) {
  const router = express.Router();

  router.post("/inquiries", async (req, res) => {
    if (oneLine(req.body?.website, 200)) {
      return res.json({ ok: true });
    }
    if (isRateLimited(req.ip)) {
      return res.status(429).json({ error: "Too many submissions. Please wait a few minutes and try again." });
    }
    const inquiry = validateInquiry(req.body || {});
    if (inquiry.error) return res.status(400).json({ error: inquiry.error });
    try {
      await sendMail({
        subject: `Website enquiry from ${inquiry.value.name}`,
        text: inquiryText(inquiry.value),
        replyTo: inquiry.value.email,
      });
      return res.json({ ok: true });
    } catch (error) {
      console.error("Enquiry email failed:", error);
      const status = error.status || 502;
      const message = status === 503
        ? `The form could not send email yet. Please write to ${BUSINESS_EMAIL}.`
        : "The message could not be sent. Please try again in a moment.";
      return res.status(status).json({ error: message });
    }
  });

  router.post("/newsletter", async (req, res) => {
    if (oneLine(req.body?.website, 200)) {
      return res.json({ ok: true });
    }
    if (isRateLimited(req.ip)) {
      return res.status(429).json({ error: "Too many submissions. Please wait a few minutes and try again." });
    }
    const subscription = validateSubscription(req.body || {});
    if (subscription.error) return res.status(400).json({ error: subscription.error });
    try {
      await sendMail({
        subject: `Newsletter subscription: ${subscription.value.email}`,
        text: [
          "A visitor subscribed on the Dezora Technologies website footer.",
          "",
          `Email: ${subscription.value.email}`,
        ].join("\n"),
        replyTo: subscription.value.email,
      });
      return res.json({ ok: true });
    } catch (error) {
      console.error("Newsletter email failed:", error);
      const status = error.status || 502;
      const message = status === 503
        ? `Subscriptions are not sending yet. Please write to ${BUSINESS_EMAIL}.`
        : "The subscription could not be sent. Please try again in a moment.";
      return res.status(status).json({ error: message });
    }
  });

  return router;
}