import React from "react";
import { Link } from "react-router-dom";
import "./LegalPages.css";

const PrivacyPolicy = () => {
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
            DEZORA TECHNOLOGIES · LEGAL &amp; PRIVACY
          </div>
          <h1>
            Privacy <span>Policy</span>
          </h1>
          <p className="dz-legal-subtitle">
            At Dezora Technologies (&ldquo;Dezora,&rdquo; &ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), we respect your privacy and are committed to protecting the personal information you share with us.
          </p>
          <div className="dz-legal-meta">
            <span className="dz-legal-meta-item">
              <i className="bi bi-calendar-event" /> Last Updated: October 20, 2026
            </span>
            <span className="dz-legal-meta-item">
              <i className="bi bi-shield-check" /> 100% Secure &amp; Confidential
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Body (Clean Full-Width Centered Layout) */}
      <section className="dz-legal-body">
        <div className="dz-legal-container">
          {/* Top Key Highlights Horizontal Bar */}
          <div className="dz-legal-highlights-grid">
            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-shield-check" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>No Third-Party Sale</strong>
                <span>Zero Data Reselling</span>
              </div>
            </div>

            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-lock-fill" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>Enterprise Security</strong>
                <span>SSL &amp; Access Controls</span>
              </div>
            </div>

            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-cookie" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>Responsible Cookies</strong>
                <span>Performance &amp; Analytics</span>
              </div>
            </div>

            <div className="dz-legal-highlight-pill">
              <div className="dz-legal-highlight-pill-icon">
                <i className="bi bi-person-check-fill" />
              </div>
              <div className="dz-legal-highlight-pill-text">
                <strong>Full Privacy Rights</strong>
                <span>Access, Update &amp; Delete</span>
              </div>
            </div>
          </div>

          <div className="dz-legal-content">
            {/* Overview */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">
                  <i className="bi bi-file-text" />
                </div>
                <h2>Overview &amp; Scope</h2>
              </div>
              <p>
                This Privacy Policy explains how we collect, use, store, disclose, and protect your information when you visit our website,{" "}
                <a href="https://dezoratechnologies.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                  https://dezoratechnologies.com/
                </a>
                , contact us, request our services, or interact with us online.
              </p>
              <p>
                By using our website or services, you acknowledge that you have read this Privacy Policy. Where applicable, we will obtain your consent before collecting or processing personal information.
              </p>
            </article>

            {/* 1. Information We Collect */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">01</div>
                <h2>Information We Collect</h2>
              </div>
              <p>
                We may collect the following categories of information, depending on how you interact with Dezora Technologies.
              </p>

              <h3 style={{ fontSize: "16px", fontWeight: 750, color: "#0b0d10", margin: "20px 0 10px" }}>
                Personal Information You Provide
              </h3>
              <p>
                When you contact us, submit an enquiry, request a quotation, register for a course, or use our services, you may provide:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-check2-circle" /> Full name</li>
                <li><i className="bi bi-check2-circle" /> Email address</li>
                <li><i className="bi bi-check2-circle" /> Phone number or WhatsApp number</li>
                <li><i className="bi bi-check2-circle" /> Company or business name</li>
                <li><i className="bi bi-check2-circle" /> Information about your project, service requirements, or enquiry</li>
                <li><i className="bi bi-check2-circle" /> Course registration details, if applicable</li>
                <li><i className="bi bi-check2-circle" /> Any other information you voluntarily include in your communication</li>
              </ul>
              <p style={{ marginTop: "14px", fontStyle: "italic", color: "#6b7280" }}>
                Please do not submit sensitive personal information unless it is specifically required for a service and we have explained why it is needed.
              </p>

              <h3 style={{ fontSize: "16px", fontWeight: 750, color: "#0b0d10", margin: "24px 0 10px" }}>
                Information Collected Automatically
              </h3>
              <p>
                When you visit our website, certain information may be collected automatically, including:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-check2-circle" /> IP address and approximate location derived from it</li>
                <li><i className="bi bi-check2-circle" /> Browser type and version</li>
                <li><i className="bi bi-check2-circle" /> Device type and operating system</li>
                <li><i className="bi bi-check2-circle" /> Pages visited and time spent on our website</li>
                <li><i className="bi bi-check2-circle" /> Referring website or source</li>
                <li><i className="bi bi-check2-circle" /> Website interaction and technical diagnostic information</li>
              </ul>
              <p style={{ marginTop: "12px" }}>
                We use this information to understand website performance, improve user experience, maintain security, and identify technical issues.
              </p>
            </article>

            {/* 2. How We Use Your Information */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">02</div>
                <h2>How We Use Your Information</h2>
              </div>
              <p>
                Dezora Technologies may use your information for the following purposes:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-arrow-right-circle-fill" /> To respond to enquiries and provide requested information</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To prepare quotations, proposals, and service agreements</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To provide website design, software development, digital marketing, and other requested services</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To manage client relationships and project communication</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To process course enquiries, registrations, and training-related communication, where applicable</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To improve our website, services, content, and user experience</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To analyse website traffic and marketing performance</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To send relevant updates, promotional information, or service announcements where permitted</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To prevent fraud, spam, unauthorised access, and other security issues</li>
                <li><i className="bi bi-arrow-right-circle-fill" /> To comply with applicable legal obligations and protect our legal rights</li>
              </ul>
              <p style={{ marginTop: "14px" }}>
                We will not use your personal information for purposes that are incompatible with the purpose for which it was collected, unless permitted by applicable law or with your consent where required.
              </p>
            </article>

            {/* 3. Cookies and Website Analytics */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">03</div>
                <h2>Cookies and Website Analytics</h2>
              </div>
              <p>
                Our website may use cookies and similar technologies to improve website functionality, understand visitor behaviour, and measure website performance.
              </p>
              <p>
                Cookies are small files that may be stored on your device when you visit a website. Depending on the tools enabled on our website, cookies may be used for:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-dot" /> Essential website functionality</li>
                <li><i className="bi bi-dot" /> Website performance and analytics</li>
                <li><i className="bi bi-dot" /> Understanding visitor interactions</li>
                <li><i className="bi bi-dot" /> Measuring advertising or marketing campaign effectiveness</li>
              </ul>
              <p style={{ marginTop: "14px" }}>
                You can manage or disable cookies through your browser settings. Some website features may not function properly if certain cookies are disabled.
              </p>
              <p>
                Where required by applicable law, we will request your consent before using non-essential cookies or similar tracking technologies.
              </p>
            </article>

            {/* 4. Contact Forms and Client Enquiries */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">04</div>
                <h2>Contact Forms and Client Enquiries</h2>
              </div>
              <p>
                If you submit a contact form, request a consultation, or contact us through email, phone, or WhatsApp, we may use the information you provide to respond to your enquiry and understand your requirements.
              </p>
              <p>Your information may be used to:</p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-chat-dots-fill" /> Contact you regarding your requested service</li>
                <li><i className="bi bi-chat-dots-fill" /> Discuss project requirements and pricing</li>
                <li><i className="bi bi-chat-dots-fill" /> Provide relevant proposals or quotations</li>
                <li><i className="bi bi-chat-dots-fill" /> Follow up on an enquiry you have submitted</li>
                <li><i className="bi bi-chat-dots-fill" /> Maintain records of business communication</li>
              </ul>
              <p style={{ marginTop: "14px" }}>
                Submitting an enquiry does not automatically subscribe you to promotional messages. We will send marketing communications only where permitted by applicable law and, where required, with your consent.
              </p>
            </article>

            {/* 5. Sharing and Disclosure of Information */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">05</div>
                <h2>Sharing and Disclosure of Information</h2>
              </div>
              <p style={{ fontWeight: 700, color: "#111827" }}>
                We do not sell your personal information to third parties.
              </p>
              <p>
                However, we may share limited information with trusted third parties when necessary to operate our website, provide our services, or fulfil your requests. These third parties may include:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-check-circle" /> Website hosting and server providers</li>
                <li><i className="bi bi-check-circle" /> Website analytics and performance services</li>
                <li><i className="bi bi-check-circle" /> Email and communication service providers</li>
                <li><i className="bi bi-check-circle" /> Payment processors, if payment functionality is offered</li>
                <li><i className="bi bi-check-circle" /> Software, cloud storage, or project management providers</li>
                <li><i className="bi bi-check-circle" /> Advertising and marketing platforms, where applicable</li>
              </ul>
              <p style={{ marginTop: "14px" }}>We may also disclose information:</p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-shield-exclamation" /> When required by applicable law, regulation, or a lawful request</li>
                <li><i className="bi bi-shield-exclamation" /> To protect our rights, property, security, or the safety of others</li>
                <li><i className="bi bi-shield-exclamation" /> In connection with a business transfer, merger, or restructuring, subject to applicable privacy requirements</li>
              </ul>
              <p style={{ marginTop: "12px" }}>
                We expect relevant service providers to handle personal information appropriately and only for authorised purposes.
              </p>
            </article>

            {/* 6. Third-Party Websites and Services */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">06</div>
                <h2>Third-Party Websites and Services</h2>
              </div>
              <p>
                Our website may contain links to third-party websites, social media platforms, or external services.
              </p>
              <p>
                These websites and services operate independently and may have their own privacy policies and practices.
              </p>
              <p>
                Dezora Technologies does not control the privacy practices of external websites. We recommend reviewing their privacy policies before providing your personal information or using their services.
              </p>
            </article>

            {/* 7. Data Retention */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">07</div>
                <h2>Data Retention</h2>
              </div>
              <p>
                We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this Privacy Policy, including:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-hourglass-split" /> Responding to enquiries</li>
                <li><i className="bi bi-hourglass-split" /> Providing and managing services</li>
                <li><i className="bi bi-hourglass-split" /> Maintaining business and project records</li>
                <li><i className="bi bi-hourglass-split" /> Meeting applicable legal or contractual obligations</li>
                <li><i className="bi bi-hourglass-split" /> Resolving disputes and preventing fraud</li>
              </ul>
              <p style={{ marginTop: "14px" }}>
                When personal information is no longer required, we will take reasonable steps to delete it, anonymise it, or securely dispose of it, subject to applicable legal requirements.
              </p>
            </article>

            {/* 8. Data Security */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">08</div>
                <h2>Data Security</h2>
              </div>
              <p>
                We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss, or misuse.
              </p>
              <p>
                These measures may include access controls, security updates, secure hosting practices, and appropriate handling of business records.
              </p>
              <p style={{ color: "#64748b" }}>
                However, no website, electronic transmission, or storage system can be guaranteed to be completely secure. We cannot guarantee absolute security of information transmitted over the internet.
              </p>
            </article>

            {/* 9. Your Privacy Rights and Choices */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">09</div>
                <h2>Your Privacy Rights and Choices</h2>
              </div>
              <p>
                Depending on applicable law and the circumstances of processing, you may have the right to:
              </p>
              <ul className="dz-legal-list">
                <li><i className="bi bi-person-check-fill" /> Request information about the personal data we process about you</li>
                <li><i className="bi bi-person-check-fill" /> Request access to your personal information</li>
                <li><i className="bi bi-person-check-fill" /> Request correction or updating of inaccurate information</li>
                <li><i className="bi bi-person-check-fill" /> Request deletion of personal information, where legally applicable</li>
                <li><i className="bi bi-person-check-fill" /> Withdraw consent where processing is based on consent</li>
                <li><i className="bi bi-person-check-fill" /> Opt out of promotional or marketing communications</li>
                <li><i className="bi bi-person-check-fill" /> Raise a privacy concern or submit a complaint</li>
              </ul>
              <p style={{ marginTop: "14px" }}>
                To exercise a privacy right or make a request, contact us using the details provided in the Contact Us section.
              </p>
              <p>
                We may need to verify your identity before responding to certain requests. Some information may need to be retained where required by law or for legitimate legal purposes.
              </p>
            </article>

            {/* 10. Children's Privacy */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">10</div>
                <h2>Children&apos;s Privacy</h2>
              </div>
              <p>
                Our website and services are not intended to knowingly collect personal information from children without the appropriate authorisation or consent required by applicable law.
              </p>
              <p>
                Where our training or educational services involve children, we will handle their personal information in accordance with applicable legal requirements, including obtaining parental or guardian consent where required.
              </p>
              <p>
                If you believe a child has provided personal information to us without appropriate authorisation, please contact us so that we can review the matter and take appropriate action.
              </p>
            </article>

            {/* 11. International Data Transfers */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">11</div>
                <h2>International Data Transfers</h2>
              </div>
              <p>
                Some of our website hosting, communication, analytics, or software service providers may process information in locations outside India.
              </p>
              <p>
                Where personal information is transferred internationally, we will take steps to ensure that such processing is conducted in accordance with applicable data protection laws and requirements.
              </p>
            </article>

            {/* 12. Changes to This Privacy Policy */}
            <article className="dz-legal-card">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">12</div>
                <h2>Changes to This Privacy Policy</h2>
              </div>
              <p>
                We may update this Privacy Policy from time to time to reflect changes in our website, services, business practices, or applicable legal requirements.
              </p>
              <p>
                Any updated version will be published on this page with a revised &ldquo;Last Updated&rdquo; date.
              </p>
              <p>
                We encourage you to review this page periodically to stay informed about how we handle your personal information.
              </p>
            </article>

            {/* 13. Contact Us */}
            <article className="dz-legal-card" id="contact-us-section">
              <div className="dz-legal-card-header">
                <div className="dz-legal-num">13</div>
                <h2>Contact Us</h2>
              </div>
              <p>
                If you have questions about this Privacy Policy, wish to exercise your privacy rights, or want to raise a concern regarding the handling of your personal information, please contact:
              </p>
              <div style={{ background: "#f8fafc", border: "1px solid rgba(15,18,22,.08)", borderRadius: "16px", padding: "24px", marginTop: "16px" }}>
                <h3 style={{ fontSize: "19px", fontWeight: 800, margin: "0 0 14px", color: "#0b0d10" }}>
                  Dezora Technologies
                </h3>
                <ul className="dz-legal-list" style={{ margin: 0 }}>
                  <li>
                    <i className="bi bi-globe" />
                    <strong>Website:</strong>{" "}
                    <a href="https://dezoratechnologies.com/" target="_blank" rel="noopener noreferrer" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>
                      https://dezoratechnologies.com/
                    </a>
                  </li>
                  <li>
                    <i className="bi bi-envelope-fill" />
                    <strong>Email:</strong>{" "}
                    <a href="mailto:info@dezoratechnologies.com" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>
                      info@dezoratechnologies.com
                    </a>
                  </li>
                  <li>
                    <i className="bi bi-geo-alt-fill" />
                    <strong>Location:</strong> South Avenue, Street No. 5, Abohar, Punjab - 152116
                  </li>
                </ul>
                <p style={{ marginTop: "14px", fontSize: "14px", color: "#64748b", lineHeight: 1.6 }}>
                  Please include <strong>&ldquo;Privacy Policy Enquiry&rdquo;</strong> in the subject line of your email so that we can identify and respond to your request appropriately.
                </p>
              </div>
            </article>

            {/* Full-Width Bottom Contact Banner (Replaced cramped sidebar) */}
            <div className="dz-legal-bottom-banner">
              <div className="dz-legal-bottom-banner-text">
                <div className="dz-legal-bottom-badge">
                  <i className="bi bi-shield-lock-fill" />
                  PRIVACY &amp; COMPLIANCE DESK
                </div>
                <h3>Have a Privacy Question?</h3>
                <p>
                  Contact our privacy desk directly for any data queries, rights verification, or information requests.
                </p>
              </div>
              <div className="dz-legal-bottom-banner-actions">
                <Link to="/contact" className="dz-legal-btn dz-legal-btn-primary">
                  <span>Contact Our Team</span>
                  <i className="bi bi-arrow-up-right" />
                </Link>
                <a href="mailto:info@dezoratechnologies.com" className="dz-legal-btn dz-legal-btn-outline">
                  <i className="bi bi-envelope" />
                  <span>Email Privacy Desk</span>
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
              Dezora Technologies — Privacy, Transparency, and Responsible Data Handling.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
