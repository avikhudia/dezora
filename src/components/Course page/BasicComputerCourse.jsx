import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./BasicComputerCourse.css";
import EnquiryForm from "../EnquiryForm";
import RelatedLinks from "../RelatedLinks";
import { courseFaqItems } from "../../pageFaqs";
import courseImg from "../../assets/basic computer.webp";

function BasicComputerCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = courseFaqItems("/course/basic-computer");

  const modules = [
    {
      step: "Module 1",
      title: "Computer Fundamentals & Windows OS",
      desc: "Hardware & software basics, file management, folder structures, shortcuts, control panel settings, and operating system essentials.",
      topics: ["Hardware, CPU, RAM & Storage Basics", "Windows OS & File Management", "Keyboard Shortcuts & System Settings"],
    },
    {
      step: "Module 2",
      title: "Microsoft Word & Office Documentation",
      desc: "Create professional letters, resumes, official reports, table formatting, mail merge, and printing settings in MS Word.",
      topics: ["Text Formatting, Fonts & Styles", "Tables, Headers & Footers", "Resume Building & Mail Merge"],
    },
    {
      step: "Module 3",
      title: "Microsoft Excel & Data Analysis",
      desc: "Spreadsheets from zero to hero: formulas (SUM, AVERAGE, VLOOKUP, IF), data sorting, filters, charts, and report generation.",
      topics: ["Formulas & Calculations", "Data Sorting, Filtering & Formatting", "Charts, Graphs & VLOOKUP Basics"],
    },
    {
      step: "Module 4",
      title: "PowerPoint, Internet & Online Security",
      desc: "Design impactful presentations, master email etiquette, cloud storage (Google Drive), safe web browsing, and digital payments.",
      topics: ["PowerPoint Slide Presentations & Animations", "Gmail Etiquette & Google Drive", "Cyber Safety & Online Transactions"],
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
              <span className="current">Basic Computer</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • ESSENTIAL DIGITAL SKILLS
            </div>

            <h1 className="dz-course-title">
              Basic Computer Course in Abohar
            </h1>

            <p className="dz-course-desc">
              Learn computer basics in Abohar: Windows, MS Word, Excel, PowerPoint, internet and email. Simple classes for students and beginners. Topics also include online forms and payments. Who can join: school students, homemakers, job seekers and shop owners. Duration is about 2–3 months. Contact us for current batch timings and fees.
            </p>

            <div className="dz-course-meta-tags">
              <div className="dz-meta-item">
                <i className="bi bi-clock-history"></i> 2 - 3 Months
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-bar-chart-fill"></i> Complete Beginner
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-laptop"></i> Individual PC Lab
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-award-fill"></i> Job Valid Certificate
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / basic-computer</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} width="2000" height="2000" loading="lazy" decoding="async" alt="Basic Computer Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Hands-on Lab</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">MS Office</span>
                  <span className="lbl">Complete Suite</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>1:1 PC Lab</strong>
              <span>Zero-to-Hero Training</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Govt / Private</strong>
              <span>Job Valid Certificate</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>2 - 3 Months</strong>
            <span>Flexible Hours</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Practical</strong>
            <span>Daily Lab Sessions</span>
          </div>
          <div className="dz-course-stat">
            <strong>MS Office Pro</strong>
            <span>Word, Excel & PPT</span>
          </div>
          <div className="dz-course-stat">
            <strong>Govt/Private</strong>
            <span>Authorized Certificate</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-pc-display"></i></div>
            <div>
              <p className="dz-highlight-title">Dedicated PC Lab</p>
              <p>Individual computer system for every single student</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-file-earmark-spreadsheet"></i></div>
            <div>
              <p className="dz-highlight-title">Microsoft Excel Pro</p>
              <p>Master formulas, functions, data filters, and charts</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-shield-check"></i></div>
            <div>
              <p className="dz-highlight-title">Authorized Certificate</p>
              <p>Recognized credential valid for government and private jobs</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-person-check"></i></div>
            <div>
              <p className="dz-highlight-title">Patient Instructors</p>
              <p>Step-by-step guidance designed for total beginners</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Computer Literacy Curriculum</h2>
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

        <EnquiryForm kind="course" topic="Basic Computer" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Master <span>Computer Skills?</span></h3>
          <p>
            Gain the confidence to use computers effortlessly at home, college, or
            in any corporate office job.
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

export default BasicComputerCourse;
