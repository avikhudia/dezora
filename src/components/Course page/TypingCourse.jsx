import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./TypingCourse.css";
import EnquiryForm from "../EnquiryForm";
const courseImg = "/images/typing-course.webp";

function TypingCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Can I learn both English and Hindi typing in this course?",
      a: "Yes! We teach English touch typing (QWERTY layout) as well as Hindi typing (Kruti Dev and Mangal Remington / Inscript fonts).",
    },
    {
      q: "Is this typing course suitable for government exam preparations?",
      a: "Absolutely! The curriculum is tailored specifically for competitive exams like SSC CGL/CHSL, High Court Clerks, Railway RRB, DSSSB, State Police, and judicial typing tests.",
    },
    {
      q: "How much typing speed can I expect to achieve?",
      a: "Most dedicated students achieve 40 to 60+ Words Per Minute (WPM) with 95%+ accuracy within 1 to 3 months of daily lab practice.",
    },
    {
      q: "Will I get a verified speed certificate upon completion?",
      a: "Yes, you will receive an authorized Speed & Accuracy Certificate from Dezora Technologies with your exact WPM and accuracy percentage recorded.",
    },
  ];

  const modules = [
    {
      step: "Module 1",
      title: "Touch Typing Fundamentals & Home Row",
      desc: "Learn proper finger positioning, home row keys, posture ergonomics, and muscle memory without looking at the keyboard.",
      topics: ["Finger Placement (ASDF - JKL;)", "Home Row Mastery", "Posture & Muscle Memory"],
    },
    {
      step: "Module 2",
      title: "Top Row, Bottom Row & Number Pad",
      desc: "Expand finger reach to upper row (QWERTY), bottom row (ZXCVB), numerical keypad, and special punctuation symbols.",
      topics: ["Upper & Lower Row Reach", "Punctuation & Shift Key Control", "Numeric Keypad Speed"],
    },
    {
      step: "Module 3",
      title: "Hindi Typing (Kruti Dev / Mangal)",
      desc: "Master Hindi font layouts, matras, half-characters, conjuncts, and code shortcuts for official government typing tests.",
      topics: ["Kruti Dev 010 Font Layout", "Mangal Inscript & Remington", "Matras & Special Character Codes"],
    },
    {
      step: "Module 4",
      title: "Speed Building, Accuracy & Exam Mocks",
      desc: "Daily timed speed tests, passage typing, SSC/Court exam simulations, error analysis, and speed boosting techniques.",
      topics: ["Timed Paragraph Speed Tests", "Exam Simulation Software", "Accuracy Optimization (95%+ Target)"],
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
              <span className="current">Typing Course</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • SPEED & ACCURACY CERTIFICATION
            </div>

            <h1 className="dz-course-title">
              Professional <span>Typing Masterclass</span>
            </h1>

            <p className="dz-course-desc">
              Achieve 40 to 60+ WPM typing speed with 95%+ accuracy in Hindi & English.
              Perfect for government exam aspirants (SSC, High Court, Railway, DSSSB) and corporate data specialists.
            </p>

            <div className="dz-course-meta-tags">
              <div className="dz-meta-item">
                <i className="bi bi-clock-history"></i> 1 - 3 Months
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-speedometer2"></i> Target 50+ WPM
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-translate"></i> Hindi & English
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-award-fill"></i> Govt Exam Valid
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / typing-lab</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} alt="Typing Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">50+</span>
                  <span className="lbl">WPM Speed Target</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">95%+</span>
                  <span className="lbl">Accuracy Rate</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>Hindi & English</strong>
              <span>Kruti Dev & Mangal</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>SSC / Court Mock</strong>
              <span>Exam Simulation</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>1 - 3 Months</strong>
            <span>Speed Guaranteed</span>
          </div>
          <div className="dz-course-stat">
            <strong>50+ WPM</strong>
            <span>Target Speed</span>
          </div>
          <div className="dz-course-stat">
            <strong>Hindi & English</strong>
            <span>Dual Font Mastery</span>
          </div>
          <div className="dz-course-stat">
            <strong>Govt Valid</strong>
            <span>Speed Certificate</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-keyboard-fill"></i></div>
            <div>
              <h5>Touch Typing Mastery</h5>
              <p>Type effortlessly without looking at keyboard keys</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-clock-history"></i></div>
            <div>
              <h5>Exam Simulations</h5>
              <p>Practice real SSC and Court typing examination software</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-patch-check"></i></div>
            <div>
              <h5>Speed Certificate</h5>
              <p>Official verified typing credential showing your WPM</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-translate"></i></div>
            <div>
              <h5>Hindi Fonts (Kruti/Mangal)</h5>
              <p>Inscript and Remington font layout training for clerk exams</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Typing Speed Curriculum</h2>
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
              {activeFaq === index && (
                <div className="dz-faq-body">{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        <EnquiryForm kind="course" topic="Typing Course" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Boost Your <span>Typing Speed?</span></h3>
          <p>
            Clear your government exam typing test or increase your workplace
            productivity with daily lab training at Dezora Technologies.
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

export default TypingCourse;
