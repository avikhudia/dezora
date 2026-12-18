import React, { useState } from "react";
import { Link } from "react-router-dom";
import EnquiryForm from "../components/EnquiryForm";
import "./Support.css";

const Support = () => {
  const [openFaq, setOpenFaq] = useState(0); // open first FAQ by default

  const toggleFaq = (index) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const supportServices = [
    {
      icon: "bi bi-laptop",
      title: "Website & Development Support",
      desc: "Get assistance with website functionality, technical issues, website updates, bug fixes, and development-related enquiries for projects handled by Dezora Technologies."
    },
    {
      icon: "bi bi-graph-up-arrow",
      title: "Digital Marketing Support",
      desc: "Contact us for assistance with SEO services, social media management, advertising campaigns, and digital marketing-related queries."
    },
    {
      icon: "bi bi-kanban",
      title: "Project & Client Support",
      desc: "Need an update on your ongoing project? Contact us for project status, deliverables, revisions, or other service-related questions."
    },
    {
      icon: "bi bi-chat-left-dots",
      title: "General Enquiries",
      desc: "For questions about our services, quotations, payments, or business-related information, our team will guide you to the appropriate assistance."
    }
  ];

  const faqList = [
    {
      q: "How can I contact Dezora Technologies Support?",
      a: "You can contact us through our website contact form or our official business email."
    },
    {
      q: "How can I get an update on my project?",
      a: "Please contact us with your project details and registered email address so we can assist you."
    },
    {
      q: "How can I report a technical issue?",
      a: "Describe the issue, mention the affected website or service, and share screenshots if necessary. Please do not share passwords or confidential login credentials."
    },
    {
      q: "How can I request website changes or additional features?",
      a: "Contact our team with your requirements. We will review the request and inform you if it requires additional charges or changes to the project timeline."
    }
  ];

  return (
    <div className="dz-support-page">
      <div className="dz-support-bg-grid" />
      <div className="dz-support-glow dz-support-glow-1" />
      <div className="dz-support-glow dz-support-glow-2" />

      {/* Hero Header */}
      <section className="dz-support-hero">
        <div className="dz-support-container">
          <div className="dz-support-kicker">
            <span className="dz-support-kicker-dot" />
            DEZORA TECHNOLOGIES · CLIENT CARE
          </div>
          <h1>
            Support <span>Center</span>
          </h1>
          <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#1e293b", margin: "0 0 14px" }}>
            How Can We Help You?
          </h2>
          <p className="dz-support-subtitle">
            Welcome to Dezora Technologies Support. We are here to assist you with our services, website development projects, digital marketing, technical issues, and general enquiries.
            Whether you are an existing client or looking for our services, our support team is ready to help you.
          </p>
          <div className="dz-support-meta">
            <span className="dz-support-meta-item">
              <i className="bi bi-clock-history" /> Prompt Assistance
            </span>
            <span className="dz-support-meta-item">
              <i className="bi bi-shield-check" /> 100% Dedicated Team
            </span>
            <span className="dz-support-meta-item">
              <i className="bi bi-geo-alt" /> Abohar, Punjab, India
            </span>
          </div>
        </div>
      </section>

      {/* Our Support Services */}
      <section className="dz-support-services-section">
        <div className="dz-support-container">
          <div className="dz-support-section-header">
            <span className="dz-support-section-badge">
              <i className="bi bi-gear-wide-connected" /> DEDICATED ASSISTANCE
            </span>
            <h2>Our Support Services</h2>
            <p>
              Comprehensive technical, marketing, and project management support for all our digital clients and partners.
            </p>
          </div>

          <div className="dz-support-services-grid">
            {supportServices.map((svc, idx) => (
              <div key={idx} className="dz-support-service-card">
                <div className="dz-support-service-icon">
                  <i className={`bi ${svc.icon}`} />
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="dz-support-faq">
        <div className="dz-support-container">
          <div className="dz-support-section-header">
            <span className="dz-support-section-badge">
              <i className="bi bi-question-circle" /> COMMON QUESTIONS
            </span>
            <h2>Frequently Asked Questions</h2>
            <p>
              Quick answers to common questions about raising support requests, project tracking, and service inquiries.
            </p>
          </div>

          <div className="dz-support-accordion">
            {faqList.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className={`dz-faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="dz-faq-button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="dz-faq-toggle-icon">
                      <i className="bi bi-chevron-down" />
                    </span>
                  </button>
                  {isOpen && <div className="dz-faq-content">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Our Support Team */}
      <section className="dz-support-contact-section">
        <div className="dz-support-container">
          <div className="dz-support-contact-card">
            <div className="dz-support-contact-grid">
              {/* Left Info Details */}
              <div className="dz-support-contact-info">
                <span className="dz-support-section-badge" style={{ marginBottom: "12px" }}>
                  <i className="bi bi-headset" /> GET IN TOUCH
                </span>
                <h3>Contact Our Support Team</h3>
                <p>
                  For assistance, project queries, or technical requirements, please reach out directly. Please include your name, project details, and a brief description of your issue so we can assist you efficiently.
                </p>

                <div className="dz-support-details-box">
                  <div className="dz-support-detail-item">
                    <i className="bi bi-building" />
                    <div>
                      <strong style={{ color: "#0b0d10" }}>Dezora Technologies</strong>
                    </div>
                  </div>

                  <div className="dz-support-detail-item">
                    <i className="bi bi-globe2" />
                    <div>
                      <span style={{ color: "#64748b" }}>Website: </span>
                      <a
                        href="https://dezoratechnologies.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}
                      >
                        https://dezoratechnologies.com/
                      </a>
                    </div>
                  </div>

                  <div className="dz-support-detail-item">
                    <i className="bi bi-envelope-fill" />
                    <div>
                      <span style={{ color: "#64748b" }}>Email: </span>
                      <a
                        href="mailto:info@dezoratechnologies.com"
                        style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}
                      >
                        info@dezoratechnologies.com
                      </a>
                    </div>
                  </div>

                  <div className="dz-support-detail-item">
                    <i className="bi bi-telephone-fill" />
                    <div>
                      <span style={{ color: "#64748b" }}>Phone: </span>
                      <a
                        href="tel:+917837878383"
                        style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}
                      >
                        +91 78378 78383
                      </a>
                    </div>
                  </div>

                  <div className="dz-support-detail-item">
                    <i className="bi bi-geo-alt-fill" />
                    <div>
                      <span style={{ color: "#64748b" }}>Location: </span>
                      <strong style={{ color: "#1e293b" }}>South Avenue, Street No. 5, Abohar, Punjab - 152116</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right CTA Box */}
              <div className="dz-support-contact-cta">
                <h4>Ready to Reach Out?</h4>
                <p>
                  Use our interactive contact form or send a direct email with your project brief.
                </p>
                <div className="dz-support-cta-btns">
                  <Link to="/contact#contact-form" className="dz-support-btn-primary">
                    <span>Open Contact Form</span>
                    <i className="bi bi-arrow-up-right" />
                  </Link>
                  <a href="mailto:info@dezoratechnologies.com" className="dz-support-btn-outline">
                    <i className="bi bi-envelope" />
                    <span>Email Support Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryForm
        kind="question"
        topic="Support request"
        heading="Send a support question"
        intro="Include your name, project, and what you need help with. This message goes to the Dezora Technologies team."
      />

      {/* Tagline Footer */}
      <div className="dz-support-container">
        <div className="dz-support-tagline">
          <i className="bi bi-check-circle-fill" style={{ color: "#2563eb", marginRight: "8px", fontSize: "17px" }} />
          Dezora Technologies — Reliable Support for Your Digital Needs.
        </div>
      </div>
    </div>
  );
};

export default Support;
