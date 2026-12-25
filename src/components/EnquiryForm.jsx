import React, { useState } from "react";
import "./EnquiryForm.css";

const SERVICES = [
  "Website Development",
  "Web Design",
  "UI/UX Design",
  "Software Development",
  "App Development",
  "SEO Services",
  "Digital Marketing",
  "Google Ads",
  "Social Media Marketing",
  "Graphic Design",
  "Video Editing",
  "Branding",
];

const COURSES = [
  "Basic Computer",
  "Web Development",
  "Digital Marketing",
  "Graphic Design",
  "Video Editing",
  "UI/UX Designing",
  "App Development",
  "Typing Course",
  "MS Office",
  "Advanced Excel",
  "AI Tools",
];

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [selectedService, setSelectedService] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitted(false);

    if (!formData.name.trim()) {
      setError("Enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!selectedService && !selectedCourse) {
      setError("Select a service or a training course.");
      return;
    }
    if (!formData.message.trim()) {
      setError("Enter your message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          message: formData.message.trim(),
          services: selectedService ? [selectedService] : [],
          courses: selectedCourse ? [selectedCourse] : [],
          website: honeypot,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || "The message could not be sent.");
      }
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
      setSelectedService("");
      setSelectedCourse("");
    } catch (requestError) {
      setError(requestError.message || "The message could not be sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="dz-enquiry" id="contact-form">
      <div className="dz-enquiry-card">
        <div className="dz-enquiry-copy">
          <p className="dz-enquiry-kicker">Contact Dezora Technologies</p>
          <h2>Let's Discuss Your Project or Course.</h2>
          <p>
            Share your requirement and our team will reach out to you
            within 24 hours.
          </p>

          <div className="dz-enquiry-orbit" aria-hidden="true">
            <div className="dz-enquiry-ring dz-enquiry-ring-outer"></div>
            <div className="dz-enquiry-ring dz-enquiry-ring-inner"></div>

            <div className="dz-enquiry-dot-track">
              <span className="dz-enquiry-orbit-dot"></span>
            </div>

            <div className="dz-enquiry-orbit-center">
              <span className="dz-enquiry-live-dot"></span>
              <strong>
                Ready for
                <br />
                your next project
              </strong>
            </div>

            <span className="dz-enquiry-pill dz-enquiry-pill-webdev">
              <i className="bi bi-code-slash"></i> Web Dev
            </span>
            <span className="dz-enquiry-pill dz-enquiry-pill-seo">
              <i className="bi bi-graph-up-arrow"></i> SEO
            </span>
            <span className="dz-enquiry-pill dz-enquiry-pill-branding">
              <i className="bi bi-palette2"></i> Branding
            </span>
            <span className="dz-enquiry-pill dz-enquiry-pill-marketing">
              <i className="bi bi-megaphone"></i> Marketing
            </span>
          </div>
        </div>

        <form className="dz-enquiry-fields" onSubmit={handleSubmit} noValidate>
          <label className="dz-enquiry-honeypot" htmlFor="dzEnquiryWebsite">
            Website
          </label>
          <input
            className="dz-enquiry-honeypot"
            id="dzEnquiryWebsite"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />

          <label>
            Your name *
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Email address *
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+91 ..."
            />
          </label>

          <label>
            Company / Brand
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              placeholder="Company name"
            />
          </label>

          <label>
            01 · Select Required Service
            <select
              name="service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className={selectedService ? "is-filled" : ""}
            >
              <option value="">Select a service</option>
              {SERVICES.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>

          <label>
            02 · Select Training Course <span>(optional)</span>
            <select
              name="course"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className={selectedCourse ? "is-filled" : ""}
            >
              <option value="">No training course</option>
              {COURSES.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </label>

          <label className="dz-enquiry-wide">
            Message *
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Describe your project, service requirement, or course enquiry..."
              required
            />
          </label>

          {error && (
            <p className="dz-enquiry-error" role="alert">
              {error}
            </p>
          )}
          {isSubmitted && (
            <p className="dz-enquiry-success" role="status">
              Enquiry submitted successfully! Our team will reach out to you
              within 24 hours.
            </p>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Enquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}