import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./UIUXDesignCourse.css";
import EnquiryForm from "../EnquiryForm";
import RelatedLinks from "../RelatedLinks";
import { courseFaqItems } from "../../pageFaqs";
import courseImg from "../../assets/web design1.webp";

function UIUXDesignCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = courseFaqItems("/course/ui-ux");

  const modules = [
    {
      step: "Module 1",
      title: "Design Fundamentals & UX Research",
      desc: "User psychology, information architecture, empathy mapping, user personas, and low-fidelity paper wireframing.",
      topics: ["UX Research & Problem Statements", "User Personas & Journey Maps", "Information Architecture & Wireframes"],
    },
    {
      step: "Module 2",
      title: "Figma Mastery & UI Design Principles",
      desc: "Typography, color palettes, visual hierarchy, spacing grids, auto-layout, and pixel-perfect vector UI design.",
      topics: ["Figma Shortcuts & Vector Tools", "Auto-Layout & Responsive Components", "Color, Contrast & Accessibility (WCAG)"],
    },
    {
      step: "Module 3",
      title: "Design Systems & Interactive Prototypes",
      desc: "Building scalable design systems, tokenized components, micro-interactions, smart animations, and interactive prototypes.",
      topics: ["Component Variants & Design Tokens", "Smart Animate & Micro-Interactions", "Mobile App & Web App Flows"],
    },
    {
      step: "Module 4",
      title: "Usability Testing, Handoff & Portfolio",
      desc: "Conducting user tests, developer handoff with inspect mode, and publishing high-converting Behance case studies.",
      topics: ["Usability Testing & Feedback Loops", "Developer Handoff & Specifications", "Behance Case Study & Interview Prep"],
    },
  ];

  return (
    <div className="dz-course-page-wrapper">
      {/* HERO SECTION */}
      <section className="dz-course-hero">
        <div className="dz-course-grid"></div>
        <div className="dz-course-beam"></div>

        <div className="dz-course-hero-inner">
          <div className="dz-course-hero-content">
            <div className="dz-course-breadcrumb">
              <Link to="/">Home</Link>
              <i className="bi bi-chevron-right"></i>
              <Link to="/courses">Courses</Link>
              <i className="bi bi-chevron-right"></i>
              <span className="current">UI/UX Designing</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • PRODUCT DESIGN
            </div>

            <h1 className="dz-course-title">
              UI/UX Design Course in Abohar
            </h1>

            <p className="dz-course-desc">
              Learn UI/UX design in Abohar: user research, wireframes, prototypes and Figma. Topics include design thinking, user research, wireframes, prototyping, design systems and portfolio case studies. Projects include a website redesign and mobile app screens. Duration is about 3–6 months. Contact us for current batch timings and fees.
            </p>

            <div className="dz-course-meta-tags">
              <div className="dz-meta-item">
                <i className="bi bi-clock-history"></i> 3 - 6 Months
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-bar-chart-fill"></i> Beginner to Pro
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-laptop"></i> Hands-on Lab
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-award-fill"></i> Portfolio & Certificate
              </div>
            </div>

            <div className="dz-hero-cta-group">
              <Link to="/contact" className="dz-btn-primary">
                <span>Enroll Now</span>
                <div className="arrow-circle"><i className="bi bi-arrow-up-right"></i></div>
              </Link>
              <a href="#curriculum" className="dz-btn-secondary">
                <i className="bi bi-book me-1"></i> View Curriculum
              </a>
            </div>
          </div>

          <div className="dz-course-media-wrap">
            <div className="dz-course-hero-card">
              <div className="dz-course-hero-top">
                <span></span>
                <span></span>
                <span></span>
                <div className="dz-course-hero-url">dezoratechnologies.com / course / ui-ux</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} width="2000" height="2000" loading="lazy" decoding="async" alt="UI/UX Design Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">3+</span>
                  <span className="lbl">Case Studies</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Placement Support</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>Figma Pro</strong>
              <span>Auto-Layout & Tokens</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Product Design</strong>
              <span>Behance Case Studies</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>3 - 6 Months</strong>
            <span>Practical Mentorship</span>
          </div>
          <div className="dz-course-stat">
            <strong>3+ Case Studies</strong>
            <span>Mobile & SaaS Apps</span>
          </div>
          <div className="dz-course-stat">
            <strong>Figma Tokens</strong>
            <span>Design Systems</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Support</strong>
            <span>Product Team Jobs</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-bezier2"></i></div>
            <div>
              <p className="dz-highlight-title">Figma Mastery</p>
              <p>Learn auto-layout, interactive variants, and design systems</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-people"></i></div>
            <div>
              <p className="dz-highlight-title">UX Research</p>
              <p>User personas, journey mapping, empathy, and heuristic audits</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-phone"></i></div>
            <div>
              <p className="dz-highlight-title">Interactive Prototypes</p>
              <p>Build clickable micro-interactions that feel like real apps</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-briefcase"></i></div>
            <div>
              <p className="dz-highlight-title">Portfolio Review</p>
              <p>Publish case studies on Behance and Dribbble for interviews</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive UI/UX Product Design Curriculum</h2>
        </div>

        <div className="dz-curriculum-grid">
          {modules.map((m, idx) => (
            <div key={idx} className="dz-curriculum-card">
              <span className="card-step">{m.step}</span>
              <h3>{m.title}</h3>
              <p>{m.desc}</p>
              <ul>
                {m.topics.map((t, tidx) => (
                  <li key={tidx}>
                    <i className="bi bi-check2-circle"></i> {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ SECTION */}
        <div className="dz-section-head">
          <div className="dz-section-subtitle">HAVE QUESTIONS?</div>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="dz-faq-wrap">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`dz-faq-item ${activeFaq === index ? "active" : ""}`}
            >
              <button
                type="button"
                className="dz-faq-btn"
                onClick={() => toggleFaq(index)}
              >
                <span>{faq.q}</span>
                <i className="bi bi-chevron-down"></i>
              </button>
              <div className="dz-faq-body">{faq.a}</div>
            </div>
          ))}
        </div>

        <RelatedLinks />

        <EnquiryForm kind="course" topic="UI/UX Designing" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Become a <span>UI/UX Designer?</span></h3>
          <p>
            Master product psychology, wireframing, and interactive design systems
            with live mentorship at Dezora Technologies.
          </p>
          <Link to="/contact" className="dz-btn-primary">
            <span>Book Free Demo Class</span>
            <div className="arrow-circle"><i className="bi bi-arrow-up-right"></i></div>
          </Link>
          <div className="dz-enroll-stamp">
            DEZORA TECHNOLOGIES • ABOHAR, PUNJAB • CALL +91 78378 78383
          </div>
        </div>
      </div>
    </div>
  );
}

export default UIUXDesignCourse;
