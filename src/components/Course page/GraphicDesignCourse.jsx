import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./GraphicDesignCourse.css";
import EnquiryForm from "../EnquiryForm";
import courseImg from "../../assets/graphic design.webp";

function GraphicDesignCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "What design software is included in the Graphic Design Course?",
      a: "Adobe Photoshop, Adobe Illustrator, CorelDRAW, Canva Pro, and Figma for digital design and vector illustration.",
    },
    {
      q: "Do I need drawing or sketching skills to learn graphic design?",
      a: "No! Graphic design is about visual communication, typography, color theory, and software mastery. Anyone with creative curiosity can learn.",
    },
    {
      q: "Will I learn both print and digital design?",
      a: "Yes! You will design digital media (social media posts, banners, thumbnails) as well as print media (business cards, flyers, packaging, hoardings).",
    },
    {
      q: "How will I showcase my work to employers or clients?",
      a: "We guide you in creating an industry-standard Behance and Dribbble portfolio containing brand identity projects, logo designs, and campaign creatives.",
    },
  ];

  const modules = [
    {
      step: "Module 1",
      title: "Design Principles & Color Psychology",
      desc: "Learn core fundamentals of visual hierarchy, typography pairings, color theory, balance, and modern design aesthetics.",
      topics: ["Visual Hierarchy & Layouts", "Color Theory & Contrast", "Typography & Font Pairing Rules"],
    },
    {
      step: "Module 2",
      title: "Adobe Photoshop Mastery",
      desc: "Photo manipulation, background removal, retouching, double exposures, poster design, and digital art techniques.",
      topics: ["Layers, Masks & Selection Tools", "Photo Retouching & Color Grading", "Social Media Creatives & Posters"],
    },
    {
      step: "Module 3",
      title: "Adobe Illustrator & Vector Art",
      desc: "Vector graphics, pen tool precision, logo creation, mascot design, icon design, and commercial brand identity design.",
      topics: ["Pen Tool & Vector Shapes", "Logo Design & Brand Guidelines", "Packaging, Flyers & Vector Art"],
    },
    {
      step: "Module 4",
      title: "Figma UI Basics & Portfolio Launch",
      desc: "Design modern mobile app and website UI screens in Figma, build mockups, and launch a Behance design portfolio.",
      topics: ["Figma UI Components & Wireframes", "Mockups & Client Presentation", "Behance & Dribbble Portfolio Setup"],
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
              <span className="current">Graphic Design</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • CREATIVE DESIGN LAB
            </div>

            <h1 className="dz-course-title">
              Professional <span>Graphic Design</span>
            </h1>

            <p className="dz-course-desc">
              Master Photoshop, Illustrator, CorelDRAW, and Figma. Create commercial logos,
              branding identities, social media creatives, print packaging, and a Behance portfolio.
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / graphic-design</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} alt="Graphic Design Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">20+</span>
                  <span className="lbl">Design Projects</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Placement Support</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>Photoshop & AI</strong>
              <span>Vector Art Lab</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Behance Portfolio</strong>
              <span>Client Ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>3 - 6 Months</strong>
            <span>Practical Course</span>
          </div>
          <div className="dz-course-stat">
            <strong>20+ Projects</strong>
            <span>Logo, Print & Social</span>
          </div>
          <div className="dz-course-stat">
            <strong>Behance Kit</strong>
            <span>Verified Portfolio</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Support</strong>
            <span>Agency & Freelance</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-palette"></i></div>
            <div>
              <h5>Industry Software</h5>
              <p>Adobe Photoshop, Illustrator, CorelDRAW & Figma</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-vector-pen"></i></div>
            <div>
              <h5>Logo & Brand Identity</h5>
              <p>Master vector precision, color theory, and typography</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-box-seam"></i></div>
            <div>
              <h5>Print & Packaging</h5>
              <p>Learn real commercial CMYK print prep and packaging</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-briefcase"></i></div>
            <div>
              <h5>Client Acquisition</h5>
              <p>Learn how to get high-paying freelance design clients</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Graphic Design Curriculum</h2>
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

        <EnquiryForm kind="course" topic="Graphic Design" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Become a <span>Professional Designer?</span></h3>
          <p>
            Join hundreds of creative designers who launched successful design
            studios and agency careers with Dezora Technologies.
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

export default GraphicDesignCourse;
