import { useId, useState } from "react";
import { trackLead } from "../analytics";
import { BUSINESS_EMAIL } from "../siteContact";
import "./EnquiryForm.css";

const EMPTY = { name: "", email: "", phone: "", message: "", website: "" };

export default function EnquiryForm({
  kind = "question",
  topic = "",
  heading = "Send an enquiry",
  intro = "Tell us what you need. This message goes to the Dezora Technologies team.",
}) {
  const formId = useId();
  const [fields, setFields] = useState({ ...EMPTY, topic });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function update(event) {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          topic: fields.topic || topic,
          message: fields.message,
          website: fields.website,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The message could not be sent.");
      trackLead(kind === "course" ? "course_enquiry" : "enquiry", { topic: fields.topic || topic });
      setStatus("sent");
      setFields({ ...EMPTY, topic });
    } catch (requestError) {
      setStatus("idle");
      setError(requestError.message);
    }
  }

  return (
    <section className="dz-enquiry" aria-labelledby={`${formId}-title`}>
      <form className="dz-enquiry-card" onSubmit={handleSubmit} noValidate>
        <div className="dz-enquiry-copy">
          <p className="dz-enquiry-kicker">Dezora Technologies</p>
          <h2 id={`${formId}-title`}>{heading}</h2>
          <p>{intro}</p>
        </div>
        <div className="dz-enquiry-fields">
          <label className="dz-enquiry-honeypot" htmlFor={`${formId}-website`}>Website</label>
          <input className="dz-enquiry-honeypot" id={`${formId}-website`} name="website" value={fields.website} onChange={update} tabIndex={-1} autoComplete="off" />
          <label htmlFor={`${formId}-name`}>Your name
            <input id={`${formId}-name`} name="name" value={fields.name} onChange={update} required maxLength={120} autoComplete="name" />
          </label>
          <label htmlFor={`${formId}-email`}>Email address
            <input id={`${formId}-email`} name="email" type="email" value={fields.email} onChange={update} required maxLength={254} autoComplete="email" />
          </label>
          <label htmlFor={`${formId}-phone`}>Phone <span>(optional)</span>
            <input id={`${formId}-phone`} name="phone" type="tel" value={fields.phone} onChange={update} maxLength={40} autoComplete="tel" />
          </label>
          <label htmlFor={`${formId}-topic`}>Topic
            <input id={`${formId}-topic`} name="topic" value={fields.topic} onChange={update} maxLength={120} />
          </label>
          <label className="dz-enquiry-wide" htmlFor={`${formId}-message`}>Message
            <textarea id={`${formId}-message`} name="message" value={fields.message} onChange={update} required minLength={5} maxLength={5000} rows={4} />
          </label>
          {error && <p className="dz-enquiry-error" role="alert">{error}</p>}
          {status === "sent" && (
            <p className="dz-enquiry-success" role="status">
              Thank you. Your enquiry is on its way to {BUSINESS_EMAIL}. We will reply by email.
            </p>
          )}
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send enquiry"}
          </button>
        </div>
      </form>
    </section>
  );
}
