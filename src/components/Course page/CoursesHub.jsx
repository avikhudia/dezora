import React from "react";
import { Link } from "react-router-dom";
import EnquiryForm from "../EnquiryForm";
import { coursesHubFaqs } from "../../pageFaqs";
import "../../icons/fontawesome-subset.css";
import "./CoursesHub.css";

function CoursesHub() {
  return (
    <div className="dz-course-page-wrapper">
      {/* =====================================================
           HERO SECTION
      ===================================================== */}
      <section className="dz-course-hero" style={{ background: "var(--ch-dark, #0b0d10)", color: "#fff", padding: "160px 0 100px", position: "relative", overflow: "hidden" }}>
        <div className="dz-motion-grid-dark"></div>
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-8">
              <div className="dz-hero-badge" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.15)", color: "#ffffff", fontSize: "13px", fontWeight: 700, letterSpacing: "1px", padding: "8px 18px", borderRadius: "50px", marginBottom: "22px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8b9398", boxShadow: "0 0 10px #8b9398" }}></span>
                DEZORA TECHNOLOGIES • ABOHAR, PUNJAB
              </div>
              <h1 className="display-3 fw-bold text-white mb-4" style={{ letterSpacing: "-2px", lineHeight: 1.1 }}>
                Computer and IT Training Courses in Abohar
              </h1>
              <p className="fs-5 text-secondary mb-5" style={{ maxWidth: "650px", lineHeight: 1.7 }}>
                Learn job-ready skills at Dezora Tech Institute. Every course is practical: you build real projects, get trainer guidance and finish with a portfolio. Choose a course below, then call or fill the form to book a demo class.
              </p>
              <div className="d-flex flex-wrap gap-3 align-items-center">
                <Link to="/contact" className="dz-btn-pill-arrow" style={{ background: "#ffffff", color: "#0b0d10" }}>
                  <span style={{ color: "#0b0d10" }}>Book Free Demo Class</span>
                  <span className="arrow-circle" style={{ background: "#0b0d10", color: "#ffffff" }}><i className="fas fa-arrow-right"></i></span>
                </Link>
                <a href="tel:+917837878383" className="btn btn-outline-light rounded-pill px-4 py-3 fw-bold" style={{ fontSize: "14.5px" }}>
                  <i className="fas fa-phone me-2"></i> +91 78378 78383
                </a>
              </div>
            </div>
            <div className="col-lg-4 text-center d-none d-lg-block">
              <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "28px", padding: "35px", backdropFilter: "blur(10px)" }}>
                <div style={{ fontSize: "48px", fontWeight: 900, color: "#0b0d10", lineHeight: 1, marginBottom: "8px" }}>100%</div>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#ffffff", marginBottom: "20px" }}>Practical Lab Training</div>
                <hr style={{ borderColor: "rgba(255,255,255,0.1)", margin: "20px 0" }} />
                <div className="row g-3 text-start">
                  <div className="col-6">
                    <strong className="d-block text-white fs-5">8</strong>
                    <small className="text-secondary">Practical Courses</small>
                  </div>
                  <div className="col-6">
                    <strong className="d-block text-white fs-5">10+</strong>
                    <small className="text-secondary">Live Projects/Batch</small>
                  </div>
                  <div className="col-6">
                    <strong className="d-block text-white fs-5">1:1</strong>
                    <small className="text-secondary">Mentor Guidance</small>
                  </div>
                  <div className="col-6">
                    <strong className="d-block text-white fs-5">Verified</strong>
                    <small className="text-secondary">Student Certificate</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
           COURSES GRID
      ===================================================== */}
      <section style={{ padding: "100px 0" }}>
        <div className="container">
          {/* SECTION HEADING */}
          <div className="text-center mb-5 pb-3">
            <span className="badge bg-dark text-white px-3 py-2 rounded-pill text-uppercase fw-bold mb-3" style={{ letterSpacing: "1px", fontSize: "12px" }}>
              Comprehensive Curriculum
            </span>
            <h2 className="display-5 fw-bold mb-3" style={{ letterSpacing: "-1px" }}>
              Choose Your Career Path
            </h2>
            <p className="text-secondary mx-auto" style={{ maxWidth: "580px", fontSize: "16px" }}>
              Every course includes hands-on laboratory practice, portfolio building, real client assignments, and authorized course completion certificate.
            </p>
          </div>

          <div className="row g-4">
            {/* 01 WEB DEVELOPMENT */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-laptop-code"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>6 Months • Full Stack</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>Web Development</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Master modern responsive frontend, backend architectures, databases, and API development with live server deployment.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">HTML5/CSS3</span>
                    <span className="badge bg-light text-dark border">JavaScript</span>
                    <span className="badge bg-light text-dark border">React.js</span>
                    <span className="badge bg-light text-dark border">PHP & SQL</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Offline + Live Project</strong>
                  </div>
                  <Link to="/course/web-development" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in Web Development course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 02 DIGITAL MARKETING */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-bullhorn"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>4 Months • Performance</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>Digital Marketing</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Learn Search Engine Optimization, Google Ads campaigns, Social Media Management, Meta Ads, and ROI measurement.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">SEO & Google Business Profile</span>
                    <span className="badge bg-light text-dark border">Google Ads</span>
                    <span className="badge bg-light text-dark border">Meta Ads</span>
                    <span className="badge bg-light text-dark border">Analytics</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Live Budget Training</strong>
                  </div>
                  <Link to="/course/digital-marketing" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in Digital Marketing course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 03 VIDEO EDITING */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-film"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>3 Months • Creative</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>Video Editing</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Produce cinematic YouTube videos, high-engagement viral Reels, commercial ads, sound design, and color grading.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">Premiere Pro</span>
                    <span className="badge bg-light text-dark border">After Effects</span>
                    <span className="badge bg-light text-dark border">Viral Reels</span>
                    <span className="badge bg-light text-dark border">Grading</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>High-Spec Studio Lab</strong>
                  </div>
                  <Link to="/course/video-editing" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in Video Editing course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 04 GRAPHIC DESIGN */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-bezier-curve"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>3 Months • Visual Design</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>Graphic Design</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Create impactful brand logos, vector illustrations, marketing banners, social media creatives, and print media layouts.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">Photoshop</span>
                    <span className="badge bg-light text-dark border">Illustrator</span>
                    <span className="badge bg-light text-dark border">Figma UI</span>
                    <span className="badge bg-light text-dark border">Branding</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Portfolio Focused</strong>
                  </div>
                  <Link to="/course/graphic-design" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in Graphic Design course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 05 BASIC COMPUTER */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-desktop"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>2 Months • Foundation</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>Basic Computer</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Essential digital literacy program covering Windows operating system, Microsoft Office Suite, and professional internet workflow.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">MS Word</span>
                    <span className="badge bg-light text-dark border">Excel Advanced</span>
                    <span className="badge bg-light text-dark border">PowerPoint</span>
                    <span className="badge bg-light text-dark border">Email & Net</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Daily Practice Lab</strong>
                  </div>
                  <Link to="/course/basic-computer" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in Basic Computer course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 06 TYPING COURSE */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-keyboard"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>2 Months • Speed Mastery</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>Typing Course</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Master touch typing in both English and Hindi/Punjabi with dedicated speed drills for government and competitive exams.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">English Typing</span>
                    <span className="badge bg-light text-dark border">Hindi/Punjabi</span>
                    <span className="badge bg-light text-dark border">Speed 40+ WPM</span>
                    <span className="badge bg-light text-dark border">Accuracy 95%+</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Daily Speed Software</strong>
                  </div>
                  <Link to="/course/typing-course" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in Typing course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 07 UI/UX DESIGNING */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-pencil-ruler"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>3 Months • Product UX</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>UI/UX Designing</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Master Figma, wireframing, interactive prototyping, user research, design systems, and product UI case studies.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">Figma Master</span>
                    <span className="badge bg-light text-dark border">Wireframing</span>
                    <span className="badge bg-light text-dark border">Prototyping</span>
                    <span className="badge bg-light text-dark border">Design Systems</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Portfolio & Case Studies</strong>
                  </div>
                  <Link to="/course/ui-ux" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in UI/UX Design course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>

            {/* 08 APP DEVELOPMENT */}
            <div className="col-lg-4 col-md-6">
              <article className="bg-white border rounded-4 shadow-sm h-100 d-flex flex-column justify-content-between dz-card-hover" style={{ overflow: "hidden" }}>
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#f5f6f3", color: "#0b0d10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>
                      <i className="fas fa-mobile-alt"></i>
                    </div>
                    <span className="badge rounded-pill px-3 py-2" style={{ background: "#f5f6f3", color: "#0b0d10" }}>4 Months • Mobile Apps</span>
                  </div>
                  <h3 className="fw-bold text-dark mb-2" style={{ fontSize: "22px" }}>App Development</h3>
                  <p className="text-muted small mb-3" style={{ lineHeight: 1.65 }}>
                    Build native and cross-platform Android & iOS apps with React Native, state management, REST APIs, and store publishing.
                  </p>
                  <div className="d-flex flex-wrap gap-2 mb-3">
                    <span className="badge bg-light text-dark border">React Native</span>
                    <span className="badge bg-light text-dark border">Android & iOS</span>
                    <span className="badge bg-light text-dark border">REST APIs</span>
                    <span className="badge bg-light text-dark border">Play Store Deploy</span>
                  </div>
                </div>
                <div className="p-3 bg-light border-top d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-secondary d-block" style={{ fontSize: "11px" }}>MODE & LAB</small>
                    <strong style={{ fontSize: "13.5px", color: "#0b0d10" }}>Live Mobile App Project</strong>
                  </div>
                  <Link to="/course/app-development" className="btn btn-dark rounded-pill px-3 py-1 btn-sm fw-bold" aria-label="Enroll in App Development course">
                    <span>Enroll</span> <i className="fas fa-chevron-right ms-1" style={{ fontSize: "10px" }}></i>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
           WHY CHOOSE DEZORA INSTITUTE
      ===================================================== */}
      <section style={{ background: "#ffffff", padding: "90px 0", borderTop: "1px solid rgba(15,18,22,0.08)", borderBottom: "1px solid rgba(15,18,22,0.08)" }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-secondary bg-opacity-10 text-dark px-3 py-2 rounded-pill fw-bold text-uppercase" style={{ fontSize: "12px", letterSpacing: "1px" }}>
              The Dezora Advantage
            </span>
            <h2 className="display-5 fw-bold mt-2" style={{ letterSpacing: "-1px" }}>
              Why Students Trust Dezora Technologies
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="p-4 rounded-4 bg-light border dz-card-hover h-100">
                <div style={{ width: "50px", height: "50px", borderRadius: "12px", background: "#0b0d10", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "20px" }}>
                  <i className="fas fa-chalkboard-teacher"></i>
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>Industry Mentors</h3>
                <p style={{ color: "#5c656a", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
                  Learn directly from active developers and agency specialists with years of real client experience.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="p-4 rounded-4 bg-light border dz-card-hover h-100">
                <div style={{ width: "50px", height: "50px", borderRadius: "12px", background: "#0b0d10", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "20px" }}>
                  <i className="fas fa-microchip"></i>
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>High-Tech Lab</h3>
                <p style={{ color: "#5c656a", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
                  Equipped with high-speed internet, modern workstations, and licensed creative development software.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="p-4 rounded-4 bg-light border dz-card-hover h-100">
                <div style={{ width: "50px", height: "50px", borderRadius: "12px", background: "#0b0d10", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "20px" }}>
                  <i className="fas fa-briefcase"></i>
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>Real Client Work</h3>
                <p style={{ color: "#5c656a", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
                  Build a rich, verified portfolio with actual agency briefs and projects to impress hiring recruiters.
                </p>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <div className="p-4 rounded-4 bg-light border dz-card-hover h-100">
                <div style={{ width: "50px", height: "50px", borderRadius: "12px", background: "#10b981", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", marginBottom: "20px" }}>
                  <i className="fas fa-certificate"></i>
                </div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "10px" }}>Verifiable Certificate</h3>
                <p style={{ color: "#5c656a", fontSize: "14px", lineHeight: 1.6, margin: 0 }}>
                  Receive a Dezora Technologies certificate that can be verified on this website after course completion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
           ENROLLMENT CTA BANNER
      ===================================================== */}
      <section style={{ background: "var(--dz-service-dark, #0b0d10)", color: "#fff", padding: "80px 0", position: "relative", overflow: "hidden" }}>
        <div className="dz-motion-grid-dark"></div>
        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center g-4 justify-content-between">
            <div className="col-lg-8">
              <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold text-uppercase mb-3" style={{ fontSize: "12px" }}>
                Admissions Open for New Batches
              </span>
              <h2 className="display-5 fw-bold text-white mb-3" style={{ letterSpacing: "-1px" }}>
                Take the First Step Toward Your Tech Career
              </h2>
              <p className="text-secondary fs-5 mb-0" style={{ maxWidth: "600px" }}>
                Visit our campus in Abohar or call our counselor to book your free career consultation and demo session.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link to="/contact" className="dz-btn-pill-arrow" style={{ background: "#ffffff", color: "#0b0d10" }}>
                <span style={{ color: "#0b0d10" }}>Contact Us</span>
                <span className="arrow-circle" style={{ background: "#0b0d10", color: "#ffffff" }}><i className="fas fa-arrow-right"></i></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section style={{ padding: "70px 0", background: "#f5f6f3" }}>
        <div className="container">
          <h2 className="mb-4">Frequently Asked Questions</h2>
          {coursesHubFaqs.map((item) => (
            <article key={item.question} className="mb-3 p-4 bg-white border rounded-4">
              <h3 style={{ fontSize: "18px" }}>{item.question}</h3>
              <p className="mb-0 text-secondary">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
      <EnquiryForm
        kind="course"
        topic="Course enquiry"
        heading="Ask about a course"
        intro="Tell us which course you want and when you can start. This enquiry goes to the Dezora Technologies team."
      />
    </div>
  );
}

export default CoursesHub;
