import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaChevronRight,
  FaShieldAlt,
} from "react-icons/fa";
import logo from "../assets/dezora logo.jpeg";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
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
                href="https://www.linkedin.com/company/dezoratechnologies"
                target="_blank"
                rel="noreferrer"
                className="dz-social-btn"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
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
                href="https://wa.me/917837878383"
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
                <Link to="/AboutUs">
                  <FaChevronRight className="dz-chevron" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/courses">
                  <FaChevronRight className="dz-chevron" /> All Courses
                </Link>
              </li>
              <li>
                <Link to="/#faq">
                  <FaChevronRight className="dz-chevron" /> FAQs
                </Link>
              </li>
              <li>
                <Link to="/verify" className="dz-verify-link">
                  <FaShieldAlt className="dz-shield-icon" /> Verify Student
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

            <form className="dz-newsletter-box" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="dz-newsletter-input"
              />
              <button type="submit" className="dz-newsletter-btn">
                Subscribe
              </button>
            </form>
            {subscribed && (
              <span className="dz-newsletter-success">
                ✓ Thank you for subscribing!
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
