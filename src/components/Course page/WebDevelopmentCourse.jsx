import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./WebDevelopmentCourse.css";
import EnquiryForm from "../EnquiryForm";
import RelatedLinks from "../RelatedLinks";
import { courseFaqItems } from "../../pageFaqs";
import courseImg from "../../assets/web design.webp";

function WebDevelopmentCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = courseFaqItems("/course/web-development");

  const modules = [
    {
      step: "Module 1",
      title: "Frontend Foundations",
      desc: "Master modern web structuring and styling with semantic HTML5, CSS3, Flexbox, Grid, and responsive UI design.",
      topics: ["HTML5 & Accessibility Standards", "Modern CSS3 & Flexbox/Grid", "Responsive Layouts & Animations"],
    },
    {
      step: "Module 2",
      title: "JavaScript & Modern ES6+",
      desc: "Learn core programmatic thinking, DOM manipulation, asynchronous programming, APIs, and modern JavaScript features.",
      topics: ["Variables, Functions & Objects", "Async/Await & Fetch API", "DOM Events & Logic Building"],
    },
    {
      step: "Module 3",
      title: "React.js & State Management",
      desc: "Build lightning-fast single page web apps with React, component architecture, hooks, routing, and modern state patterns.",
      topics: ["Components, Props & State", "React Hooks (useState, useEffect)", "Routing & Component Lifecycles"],
    },
    {
      step: "Module 4",
      title: "Backend, Database & Deployment",
      desc: "Connect frontend to backend servers with Node.js, Express, REST APIs, databases, authentication, and cloud deployment.",
      topics: ["Node.js & Express REST APIs", "Database Integration (SQL/MongoDB)", "Cloud Deployment & Git/GitHub"],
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
              <span className="current">Web Development</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • CERTIFIED COURSE
            </div>

            <h1 className="dz-course-title">
              Web Development Course in Abohar
            </h1>

            <p className="dz-course-desc">
              Go from zero to building complete websites. You learn the front end and back end by making real projects. Topics include HTML, CSS, JavaScript, responsive design, React, Node.js, databases and hosting. Projects include a business website, portfolio and small web app. Duration is about 3–6 months. Contact us for current batch timings and fees. Students, job seekers and freelancers can join.
            </p>

            <div className="dz-course-meta-tags">
              <div className="dz-meta-item">
                <i className="bi bi-clock-history"></i> 3 - 6 Months
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-bar-chart-fill"></i> Beginner to Pro
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-laptop"></i> Online / Offline Lab
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-award-fill"></i> Certificate Included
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / web-dev</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} width="1080" height="1080" loading="lazy" decoding="async" alt="Web Development Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">5+</span>
                  <span className="lbl">Live Projects</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Placement Support</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>100% Practical</strong>
              <span>Lab & Live Projects</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Verifiable Certificate</strong>
              <span>Industry Recognized</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>3 - 6 Months</strong>
            <span>Flexible Batch Timings</span>
          </div>
          <div className="dz-course-stat">
            <strong>5+ Real Projects</strong>
            <span>Portfolio Ready Apps</span>
          </div>
          <div className="dz-course-stat">
            <strong>1:1 Mentorship</strong>
            <span>Direct Mentor Guidance</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Assistance</strong>
            <span>Resume & Mock Interviews</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-person-video3"></i></div>
            <div>
              <p className="dz-highlight-title">Live Mentorship</p>
              <p>1-on-1 practical doubt clearing from senior developers</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-briefcase"></i></div>
            <div>
              <p className="dz-highlight-title">Hands-on Projects</p>
              <p>Build real industry projects for your tech portfolio</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-patch-check"></i></div>
            <div>
              <p className="dz-highlight-title">Certification</p>
              <p>Recognized Dezora Technologies credentials</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-building"></i></div>
            <div>
              <p className="dz-highlight-title">Placement Support</p>
              <p>Interview preparation and hiring partner network</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Curriculum</h2>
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

        <EnquiryForm kind="course" topic="Web Development" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Kickstart Your <span>Tech Career?</span></h3>
          <p>
            Join hundreds of successful students who transformed their careers with
            hands-on practical training at Dezora Technologies.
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

export default WebDevelopmentCourse;
