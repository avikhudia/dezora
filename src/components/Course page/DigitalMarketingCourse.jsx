import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./DigitalMarketingCourse.css";
import EnquiryForm from "../EnquiryForm";
import RelatedLinks from "../RelatedLinks";
import { courseFaqItems } from "../../pageFaqs";
import courseImg from "../../assets/digital marketing.webp";

function DigitalMarketingCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = courseFaqItems("/course/digital-marketing");

  const modules = [
    {
      step: "Module 1",
      title: "Fundamentals & Market Research",
      desc: "Understand target audience personas, competitor analysis, customer journeys, and strategic brand positioning.",
      topics: ["Digital Marketing Overview", "Audience Research & Buyer Persona", "Brand Positioning & Strategy"],
    },
    {
      step: "Module 2",
      title: "Search Engine Optimization (SEO)",
      desc: "Rank websites on Google page 1 with comprehensive keyword research, on-page optimization, and authority link building.",
      topics: ["Keyword Research (Ahrefs / SEMrush)", "On-Page & Technical SEO", "Link Building & Local SEO (Google Business Profile)"],
    },
    {
      step: "Module 3",
      title: "Social Media & Meta Ads",
      desc: "Master Facebook, Instagram, and LinkedIn marketing with viral content strategies and high-ROI targeted paid advertising.",
      topics: ["Meta Ads Manager & Pixels", "Content Creation & Copywriting", "Retargeting & Lookalike Audiences"],
    },
    {
      step: "Module 4",
      title: "Google Ads, Analytics & Email Funnels",
      desc: "Run search, display, and YouTube campaigns, measure ROI with Google Analytics 4 (GA4), and build automated email funnels.",
      topics: ["Google Search & Performance Max Ads", "GA4 Tracking & Conversion Setup", "Email Automation & Lead Nurturing"],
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
              <span className="current">Digital Marketing</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • HIGH-DEMAND CAREER
            </div>

            <h1 className="dz-course-title">
              Digital Marketing Course in Abohar
            </h1>

            <p className="dz-course-desc">
              Learn how businesses get customers online. You practise on real accounts instead of only reading theory. Topics include SEO, Google Ads, Meta ads, social media, content writing, email marketing and analytics. Projects include running a live campaign, auditing a website and building a content calendar. Duration is about 3 months. Contact us for current batch timings and fees.
            </p>

            <div className="dz-course-meta-tags">
              <div className="dz-meta-item">
                <i className="bi bi-clock-history"></i> 3 Months
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-bar-chart-fill"></i> Beginner to Advanced
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-laptop"></i> Online / Offline Lab
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-patch-check"></i> Google & Meta Certification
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / digital-marketing</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} width="1080" height="1080" loading="lazy" decoding="async" alt="Digital Marketing Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">10+</span>
                  <span className="lbl">Live Ad Campaigns</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Job Assistance</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>Google & Meta</strong>
              <span>Live Campaign Budget</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Verifiable Certificate</strong>
              <span>Agency Placement</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>3 Months</strong>
            <span>Hands-on Intensive</span>
          </div>
          <div className="dz-course-stat">
            <strong>10+ Live Ads</strong>
            <span>Real Budget Practice</span>
          </div>
          <div className="dz-course-stat">
            <strong>4 Certifications</strong>
            <span>Google, Meta & Dezora</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Support</strong>
            <span>Placement & Freelancing</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-graph-up-arrow"></i></div>
            <div>
              <p className="dz-highlight-title">Live Ad Budgets</p>
              <p>Execute real campaigns on Meta & Google Ads Manager</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-search"></i></div>
            <div>
              <p className="dz-highlight-title">Advanced SEO</p>
              <p>Learn keyword research, technical audits, and link building</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-patch-check"></i></div>
            <div>
              <p className="dz-highlight-title">Certifications</p>
              <p>Google Ads, Meta Certified Digital Associate & Dezora</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-briefcase"></i></div>
            <div>
              <p className="dz-highlight-title">Job & Client Support</p>
              <p>Learn how to acquire high-paying freelance clients and jobs</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Marketing Curriculum</h2>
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

        <EnquiryForm kind="course" topic="Digital Marketing" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Master <span>Digital Marketing?</span></h3>
          <p>
            Join hundreds of successful marketers and entrepreneurs who scaled
            businesses with Dezora Technologies.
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

export default DigitalMarketingCourse;
