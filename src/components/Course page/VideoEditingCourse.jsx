import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./VideoEditingCourse.css";
import EnquiryForm from "../EnquiryForm";
import courseImg from "../../assets/video edit.webp";

function VideoEditingCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Which editing software is taught in the Video Editing Course?",
      a: "Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve, and CapCut Pro for short-form content creation.",
    },
    {
      q: "Do I need a high-end PC to join this course?",
      a: "We have fully equipped high-performance editing labs with powerful GPUs, multi-monitors, and studio headphones for your daily practical training.",
    },
    {
      q: "Will I learn short-form editing for Instagram Reels & YouTube Shorts?",
      a: "Yes! High-retention hooks, dynamic captions, zooms, sound effects, and motion graphic overlays are a core part of the modern curriculum.",
    },
    {
      q: "Will I build a client-ready video editing portfolio?",
      a: "Absolutely! You will create a showreel with cinematic edits, commercial ads, podcast cuts, documentary style videos, and social media reels.",
    },
    {
      q: "Is there job assistance provided after course completion?",
      a: "Yes, we connect you with YouTube creators, digital media agencies, production houses, and freelancing clients.",
    },
  ];

  const modules = [
    {
      step: "Module 1",
      title: "Editing Foundations & Premiere Pro",
      desc: "Master footage organization, cutting techniques, pacing, J-cuts, L-cuts, and seamless narrative assembly.",
      topics: ["Workspace & Timeline Architecture", "Rough Cuts, Pacing & Storytelling", "Transitions, Speed Ramps & Keyframes"],
    },
    {
      step: "Module 2",
      title: "Audio Engineering & Sound Design",
      desc: "Transform your edits with sound effects (SFX), background scores, noise reduction, and voice EQ mastering.",
      topics: ["Audio Cleaning & De-noise", "Layered SFX & Foley Integration", "Music Beat Sync & Audio Ducking"],
    },
    {
      step: "Module 3",
      title: "After Effects & Motion Graphics",
      desc: "Create dynamic visual elements, animated typography, kinetic titles, HUD overlays, tracking, and green screen keys.",
      topics: ["Keyframe Velocity & Graph Editor", "Motion Titles & Lower Thirds", "Masking, Rotoscope & VFX Compositing"],
    },
    {
      step: "Module 4",
      title: "Color Grading & Viral Showreel",
      desc: "Learn cinematic color science in Lumetri Color & DaVinci Resolve, followed by high-retention reel editing and portfolio creation.",
      topics: ["Color Correction & Scopes", "Cinematic LUTs & Stylized Looks", "Export Presets & Showreel Building"],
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
              <span className="current">Video Editing</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • CREATIVE MEDIA
            </div>

            <h1 className="dz-course-title">
              Professional <span>Video Editing</span>
            </h1>

            <p className="dz-course-desc">
              Master Premiere Pro, After Effects, and DaVinci Resolve. Learn high-retention
              storytelling, cinematic color grading, sound design, and viral short-form reels.
            </p>

            <div className="dz-course-meta-tags">
              <div className="dz-meta-item">
                <i className="bi bi-clock-history"></i> 3 - 6 Months
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-bar-chart-fill"></i> Beginner to Pro
              </div>
              <div className="dz-meta-item">
                <i className="bi bi-laptop"></i> High-End Lab Access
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / video-editing</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} alt="Video Editing Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">4K</span>
                  <span className="lbl">Studio Workflow</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Practical Lab</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>Premiere & AE</strong>
              <span>DaVinci Resolve Lab</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Showreel Ready</strong>
              <span>Creator Placement</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>3 - 6 Months</strong>
            <span>Flexible Lab Hours</span>
          </div>
          <div className="dz-course-stat">
            <strong>Showreel Included</strong>
            <span>Client Ready Portfolio</span>
          </div>
          <div className="dz-course-stat">
            <strong>Studio GPUs</strong>
            <span>High-End PC Lab</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Support</strong>
            <span>Creator & Agency Jobs</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-film"></i></div>
            <div>
              <h5>Industry Software</h5>
              <p>Adobe Premiere Pro, After Effects, DaVinci Resolve</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-soundwave"></i></div>
            <div>
              <h5>Sound Design</h5>
              <p>Multi-layer sound effects, Foley, and audio mixing</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-camera-reels"></i></div>
            <div>
              <h5>Viral Reels Mastery</h5>
              <p>Dynamic captions, zooms, pattern interrupts, and pacing</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-briefcase"></i></div>
            <div>
              <h5>Portfolio & Showreel</h5>
              <p>Build a video showreel that lands freelance gigs and jobs</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Video Editing Curriculum</h2>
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

        <EnquiryForm kind="course" topic="Video Editing" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Master <span>Video Editing?</span></h3>
          <p>
            Join hundreds of video editors who launched successful freelance and
            creator careers at Dezora Technologies.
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

export default VideoEditingCourse;
