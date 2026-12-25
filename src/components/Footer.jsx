import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaChevronRight,
  FaShieldAlt,
} from "react-icons/fa";
import logo from "../assets/dezora-logo.webp";
import { BUSINESS_EMAIL, whatsAppLink } from "../siteContact";
import "./Footer.css";
import "./EnquiryForm.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");
  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSubscribeError("");
    setSubscribed(false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubscribeError("Enter a valid email address.");
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website: honeypot }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The subscription could not be sent.");
      setSubscribed(true);
      setEmail("");
    } catch (requestError) {
      setSubscribeError(requestError.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="dz-footer-main">
      <div className="dz-footer-container">
        <div className="dz-footer-grid">

          {/* COLUMN 1: BRAND IDENTITY */}
          <div className="dz-footer-col dz-footer-brand">
            <Link to="/" className="dz-footer-logo-link">
              <img
                src={logo}
                alt="Dezora Technologies"
                className="dz-footer-logo-img"
                width="640"
                height="166"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <p className="dz-footer-desc">
              Dezora Technologies is a leading digital agency and practical tech training institute empowering businesses with high-performance web applications, digital marketing, and industry-ready skills.
            </p>

            <div className="dz-footer-socials">
              <a
                href="https://www.instagram.com/dezoratechnologies"
                target="_blank"
                rel="noreferrer"
                className="dz-social-btn"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/dezoratechnologies"
                target="_blank"
                rel="noreferrer"
                className="dz-social-btn"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href={whatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="dz-social-btn"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* COLUMN 2: NAVIGATION */}
          <div className="dz-footer-col">
            <h4 className="dz-footer-title">
              <span>Navigation</span>
            </h4>
            <ul className="dz-footer-links">
              <li>
                <Link to="/">
                  <FaChevronRight className="dz-chevron" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about-us">
                  <FaChevronRight className="dz-chevron" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/courses">
                  <FaChevronRight className="dz-chevron" /> All Courses
                </Link>
              </li>
              <li>
                <Link to="/international">
                  <FaChevronRight className="dz-chevron" /> International Clients
                </Link>
              </li>
              <li>
                <Link to="/projects">
                  <FaChevronRight className="dz-chevron" /> Our Projects
                </Link>
              </li>
              <li>
                <Link to="/our-software">
                  <FaChevronRight className="dz-chevron" /> Our Software
                </Link>
              </li>
              <li>
                <Link to="/blog">
                  <FaChevronRight className="dz-chevron" /> Blog & Guides
                </Link>
              </li>
              <li>
                <Link to="/#faq">
                  <FaChevronRight className="dz-chevron" /> FAQs
                </Link>
              </li>
              <li>
                <Link to="/verify" className="dz-verify-link">
                  <FaShieldAlt className="dz-shield-icon" /> Student Verification
                </Link>
              </li>
              <li>
                <Link to="/contact">
                  <FaChevronRight className="dz-chevron" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: POPULAR COURSES */}
          <div className="dz-footer-col">
            <h4 className="dz-footer-title">
              <span>Popular Courses</span>
            </h4>
            <ul className="dz-footer-links">
              <li>
                <Link to="/course/web-development">
                  <FaChevronRight className="dz-chevron" /> Web Development
                </Link>
              </li>
              <li>
                <Link to="/course/digital-marketing">
                  <FaChevronRight className="dz-chevron" /> Digital Marketing
                </Link>
              </li>
              <li>
                <Link to="/course/video-editing">
                  <FaChevronRight className="dz-chevron" /> Video Editing
                </Link>
              </li>
              <li>
                <Link to="/course/graphic-design">
                  <FaChevronRight className="dz-chevron" /> Graphic Design
                </Link>
              </li>
              <li>
                <Link to="/course/basic-computer">
                  <FaChevronRight className="dz-chevron" /> Basic Computer
                </Link>
              </li>
              <li>
                <Link to="/course/typing-course">
                  <FaChevronRight className="dz-chevron" /> Typing Course
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: STAY CONNECTED */}
          <div className="dz-footer-col">
            <h4 className="dz-footer-title">
              <span>Stay Connected</span>
            </h4>
            <p className="dz-footer-sub-text">
              Subscribe to receive the latest course updates and technology insights.
            </p>

            <form className="dz-newsletter-box" onSubmit={handleSubscribe} noValidate>
              <label className="dz-enquiry-honeypot" htmlFor="footer-website">Website</label>
              <input className="dz-enquiry-honeypot" id="footer-website" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} tabIndex={-1} autoComplete="off" />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={254}
                aria-label="Email address for the newsletter"
                className="dz-newsletter-input"
              />
              <button type="submit" className="dz-newsletter-btn" disabled={sending}>
                {sending ? "Sending..." : "Subscribe"}
              </button>
            </form>
            {subscribeError && (
              <span className="dz-newsletter-error" role="alert">
                {subscribeError}
              </span>
            )}
            {subscribed && (
              <span className="dz-newsletter-success" role="status">
                Thank you. Your subscription request was sent to {BUSINESS_EMAIL}.
              </span>
            )}

            <div className="dz-contact-list">
              <a href="mailto:info@dezoratechnologies.com" className="dz-contact-item">
                <FaEnvelope className="dz-contact-icon" />
                <span>info@dezoratechnologies.com</span>
              </a>
              <a href="tel:+917837878383" className="dz-contact-item">
                <FaPhoneAlt className="dz-contact-icon" />
                <span>+91 78378 78383</span>
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=South+Avenue,+Street+No.+5,+Abohar,+Punjab+152116"
                target="_blank"
                rel="noreferrer"
                className="dz-contact-item dz-contact-address"
                aria-label="View Dezora Technologies location on Google Maps"
              >
                <FaMapMarkerAlt className="dz-contact-icon" />
                <span>South Avenue, Street No. 5, Abohar, Punjab - 152116</span>
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="dz-footer-bottom">
          <div className="dz-copyright">
            © 2026 <strong>DEZORA TECHNOLOGIES</strong> · All Rights Reserved.
          </div>
          <div className="dz-legal-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-conditions">Terms & Conditions</Link>
            <Link to="/support">Support</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
