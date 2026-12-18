import React from "react";
import { Link } from "react-router-dom";
import "./LegalPages.css";

const TermsConditions = () => {
  return (
    <div className="dz-legal-page">
      <div className="dz-legal-bg-grid" />
      <div className="dz-legal-glow dz-legal-glow-1" />
      <div className="dz-legal-glow dz-legal-glow-2" />

      {/* Hero Header */}
      <section className="dz-legal-hero">
        <div className="dz-legal-container">
          <div className="dz-legal-kicker">
            <span className="dz-legal-kicker-dot" />
            DEZORA TECHNOLOGIES · LEGAL &amp; AGREEMENTS
          </div>
          <h1>
            Terms &amp; <span>Conditions</span>
          </h1>
          <p className="dz-legal-subtitle">
            Welcome to Dezora Technologies (&ldquo;Dezora,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). These Terms and Conditions govern your use of our website,{" "}
            <a href="https://dezoratechnologies.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
              https://dezoratechnologies.com/
            </a>
            , and the services we provide.
          </p>
          <div className="dz-legal-meta">
            <span className="dz-legal-meta-item">
              <i className="bi bi-calendar-event" /> Last Updated: October 20, 2026
            </span>
            <span className="dz-legal-meta-item">
              <i className="bi bi-shield-check" /> Legally Binding Agreement
            </span>
            <span className="dz-legal-meta-item">
              <i className="bi bi-geo-alt" /> Abohar, Punjab, India
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Body (Clean Full-Width Centered Layout) */}
      <section className="dz-legal-body">
        <div className="dz-legal-container">
          {/* Top Key Commitments Horizontal Bar */}
          <div className="dz-legal-highlights-grid">
            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-briefcase-fill" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>Transparent Services</strong>
                <span>Clear SOW &amp; Milestones</span>
              </div>
            </div>

            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-shield-check" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>IP Protection</strong>
                <span>Ownership Upon Full Payment</span>
              </div>
            </div>

            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-lock-fill" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>Lawful Usage</strong>
                <span>Security &amp; Ethical Standards</span>
              </div>
            </div>

            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-geo-alt-fill" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>Governing Law</strong>
                <span>Laws of India Jurisdiction</span>
              </div>
            </div>
          </div>

          <div className="dz-legal-content">
            {/* Acceptance Note */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">
                  <i className="bi bi-file-earmark-check-fill" />
                </div>
                <h2>Agreement to Terms</h2>
              </div>
              <p>
                By accessing our website or using our services, you agree to comply with these Terms and Conditions. If you do not agree, please discontinue using our website and services.
              </p>
            </article>

            {/* 1. Our Services */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">01</div>
                <h2>Our Services</h2>
              </div>
              <p>
                Dezora Technologies provides website design and development, software development, graphic design, video editing, SEO, digital marketing, social media management, and other IT-related services.
              </p>
              <p>
                The scope, pricing, deliverables, and timelines of each project will be communicated through a quotation, proposal, invoice, or written agreement before work begins.
              </p>
            </article>

            {/* 2. Website Usage */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">02</div>
                <h2>Website Usage</h2>
              </div>
              <p>
                You agree to use our website only for lawful purposes. You must not:
              </p>
              <ul className="dz-legal-list">
                <li>
                  <i className="bi bi-x-circle-fill" style={{ color: "#ef4444" }} />
                  Submit false, misleading, or unauthorised information.
                </li>
                <li>
                  <i className="bi bi-x-circle-fill" style={{ color: "#ef4444" }} />
                  Attempt to access restricted areas or interfere with website security.
                </li>
                <li>
                  <i className="bi bi-x-circle-fill" style={{ color: "#ef4444" }} />
                  Upload viruses, malicious code, or harmful content.
                </li>
                <li>
                  <i className="bi bi-x-circle-fill" style={{ color: "#ef4444" }} />
                  Copy or misuse our website content, branding, or materials without permission.
                </li>
              </ul>
              <p style={{ marginTop: "16px" }}>
                We reserve the right to restrict access to our website where necessary to protect its security and proper functioning.
              </p>
            </article>

            {/* 3. Project Agreements and Client Responsibilities */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">03</div>
                <h2>Project Agreements and Client Responsibilities</h2>
              </div>
              <p>
                Before starting a project, we may agree with the client on the scope of work, project fees, payment schedule, delivery timeline, and revision requirements.
              </p>
              <p>
                Clients are responsible for providing accurate information, content, images, credentials, and approvals required to complete the project.
              </p>
              <p>
                Delays in receiving materials, feedback, or payments may affect the agreed delivery timeline. Requests outside the original project scope may require additional charges and a revised schedule.
              </p>
            </article>

            {/* 4. Payments and Refunds */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">04</div>
                <h2>Payments and Refunds</h2>
              </div>
              <p>
                Payments must be made according to the quotation, invoice, or written agreement.
              </p>
              <p>
                Projects may require an advance payment before work begins. Remaining payments may be linked to agreed project milestones or delivery stages.
              </p>
              <p>
                Any cancellation, refund, or payment adjustment will be handled according to the applicable agreement and applicable law. Work may be paused if payments become overdue, subject to appropriate notice and contractual terms.
              </p>
            </article>

            {/* 5. Intellectual Property Rights */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">05</div>
                <h2>Intellectual Property Rights</h2>
              </div>
              <p>
                All website content, designs, graphics, logos, text, and other materials owned by Dezora Technologies remain our intellectual property unless otherwise agreed.
              </p>
              <p>
                Clients retain ownership of materials they provide to us and must have the necessary rights or permissions to use those materials.
              </p>
              <p>
                Ownership and usage rights for custom project deliverables will be determined by the relevant written agreement. Unless otherwise agreed, final ownership or usage rights become effective after full payment of the agreed project fees.
              </p>
              <p>
                Third-party software, plugins, fonts, images, and other licensed materials remain subject to their respective licence terms.
              </p>
            </article>

            {/* 6. Third-Party Services */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">06</div>
                <h2>Third-Party Services</h2>
              </div>
              <p>
                Our services may involve third-party platforms, hosting providers, domain registrars, plugins, APIs, advertising platforms, or software tools.
              </p>
              <p>
                These services may have separate fees, policies, and technical limitations. Unless included in our agreement, third-party subscriptions, hosting charges, domain renewals, and advertising budgets are the client&apos;s responsibility.
              </p>
              <p>
                We are not responsible for interruptions or changes caused by third-party providers beyond our reasonable control.
              </p>
            </article>

            {/* 7. Digital Marketing and SEO */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">07</div>
                <h2>Digital Marketing and SEO</h2>
              </div>
              <p>
                We provide digital marketing, SEO, social media, and advertising services to help improve online visibility and performance.
              </p>
              <p>
                However, we do not guarantee specific search engine rankings, leads, sales, advertising approvals, or business results. Performance may depend on competition, platform algorithms, market conditions, budgets, and other factors beyond our control.
              </p>
            </article>

            {/* 8. Limitation of Liability */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">08</div>
                <h2>Limitation of Liability</h2>
              </div>
              <p>
                We make reasonable efforts to provide reliable services and maintain our website. However, we do not guarantee that our website or services will always be uninterrupted, error-free, or compatible with every third-party platform.
              </p>
              <p>
                To the extent permitted by applicable law, Dezora Technologies will not be liable for indirect or consequential losses arising from the use of our website or services.
              </p>
              <p>
                Nothing in these Terms excludes liability or consumer rights that cannot legally be excluded or limited.
              </p>
            </article>

            {/* 9. Privacy and Personal Information */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">09</div>
                <h2>Privacy and Personal Information</h2>
              </div>
              <p>
                Your use of our website and services is also governed by our Privacy Policy, which explains how we collect, use, and protect personal information.
              </p>
              <p>
                Please review our Privacy Policy:
              </p>
              <div style={{ marginTop: "12px" }}>
                <Link
                  to="/privacy-policy"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#eff6ff",
                    color: "#2563eb",
                    padding: "10px 18px",
                    borderRadius: "12px",
                    fontWeight: 650,
                    fontSize: "14.5px",
                    textDecoration: "none",
                    border: "1px solid rgba(37,99,235,0.2)"
                  }}
                >
                  <i className="bi bi-shield-lock-fill" />
                  <span>https://dezoratechnologies.com/privacy-policy/</span>
                  <i className="bi bi-arrow-right" />
                </Link>
              </div>
            </article>

            {/* 10. Cancellation and Termination */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">10</div>
                <h2>Cancellation and Termination</h2>
              </div>
              <p>
                Either party may request cancellation of a project according to the applicable written agreement.
              </p>
              <p>
                We may suspend or terminate services where there is a material breach of these Terms, overdue payments, unlawful activity, or a significant security risk.
              </p>
              <p>
                Any outstanding payments, refunds, or project handover will be handled according to the relevant agreement and applicable law.
              </p>
            </article>

            {/* 11. Changes to These Terms */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">11</div>
                <h2>Changes to These Terms</h2>
              </div>
              <p>
                We may update these Terms and Conditions from time to time to reflect changes in our services, business practices, or legal requirements.
              </p>
              <p>
                Updated terms will be published on this page with a revised &ldquo;Last Updated&rdquo; date.
              </p>
            </article>

            {/* 12. Governing Law */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">12</div>
                <h2>Governing Law</h2>
              </div>
              <p>
                These Terms and Conditions are governed by the laws of India.
              </p>
              <p>
                Any disputes will be subject to the jurisdiction of the competent courts in accordance with applicable law.
              </p>
            </article>

            {/* 13. Contact Us */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">13</div>
                <h2>Contact Us</h2>
              </div>
              <p>
                If you have any questions regarding these Terms and Conditions, please contact us:
              </p>
              <div
                style={{
                  background: "#f8fafc",
                  border: "1px solid rgba(15,18,22,.08)",
                  borderRadius: "16px",
                  padding: "20px 24px",
                  marginTop: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "15px"
                }}
              >
                <div>
                  <strong style={{ color: "#0b0d10", fontSize: "16px" }}>Dezora Technologies</strong>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Website: </span>
                  <a href="https://dezoratechnologies.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                    https://dezoratechnologies.com/
                  </a>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Email: </span>
                  <a href="mailto:info@dezoratechnologies.com" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                    info@dezoratechnologies.com
                  </a>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Location: </span>
                  <strong style={{ color: "#1e293b" }}>South Avenue, Street No. 5, Abohar, Punjab - 152116</strong>
                </div>
              </div>
              <p style={{ marginTop: "16px", fontSize: "14px", color: "#64748b", fontStyle: "italic" }}>
                Please include &ldquo;Terms and Conditions Enquiry&rdquo; in the subject line of your email.
              </p>
            </article>

            {/* Bottom Contact / Inquiries Banner */}
            <div className="dz-legal-bottom-banner">
              <div className="dz-legal-bottom-banner-text">
                <div className="dz-legal-bottom-badge">
                  <i className="bi bi-patch-question-fill" />
                  HAVE QUESTIONS?
                </div>
                <h3>Have Terms &amp; Conditions Inquiries?</h3>
                <p>
                  Need clarifications regarding commercial contracts, custom SLAs, enterprise agreements, or service policies?
                </p>
              </div>
              <div className="dz-legal-bottom-banner-actions">
                <Link to="/contact" className="dz-legal-btn dz-legal-btn-primary">
                  <span>Contact Business Office</span>
                  <i className="bi bi-arrow-up-right" />
                </Link>
                <a href="mailto:info@dezoratechnologies.com" className="dz-legal-btn dz-legal-btn-outline">
                  <i className="bi bi-envelope" />
                  <span>Email Business Office</span>
                </a>
              </div>
            </div>

            {/* Tagline footer note */}
            <div style={{
              textAlign: "center",
              padding: "24px 20px",
              background: "#ffffff",
              border: "1px solid rgba(15,18,22,.08)",
              borderRadius: "16px",
              marginTop: "20px",
              color: "#1e293b",
              fontWeight: 700,
              fontSize: "15px"
            }}>
              <i className="bi bi-shield-check" style={{ color: "#2563eb", marginRight: "8px", fontSize: "17px" }} />
              Dezora Technologies — Clear Agreements, High Standards, and Client Trust.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;
