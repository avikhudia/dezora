import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AppDevelopmentCourse.css";
import EnquiryForm from "../EnquiryForm";
import RelatedLinks from "../RelatedLinks";
import { courseFaqItems } from "../../pageFaqs";
import courseImg from "../../assets/smartmove.webp";

function AppDevelopmentCourse() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = courseFaqItems("/course/app-development");

  const modules = [
    {
      step: "Module 1",
      title: "Dart & Flutter Core Architecture",
      desc: "Object-oriented programming, widgets hierarchy, layout mechanics, navigation, and user input handling.",
      topics: ["Dart Programming & Async/Await", "Stateless vs Stateful Widgets", "Responsive Layouts for Tablets & Phones"],
    },
    {
      step: "Module 2",
      title: "State Management & REST APIs",
      desc: "Master Provider and Bloc/Riverpod state management, HTTP networking, JSON serialization, and caching.",
      topics: ["Provider & Riverpod Architecture", "REST API Integration & Authentication", "Local Storage & SQLite Database"],
    },
    {
      step: "Module 3",
      title: "Firebase Cloud & Native Device APIs",
      desc: "Cloud Firestore, Push Notifications (FCM), GPS location, camera integration, and payment gateways.",
      topics: ["Firebase Auth & Cloud Firestore", "Push Notifications & Background Tasks", "Camera, Maps & Razorpay / Stripe Integration"],
    },
    {
      step: "Module 4",
      title: "Store Deployment, CI/CD & Freelancing",
      desc: "App bundle building, signing keys, Play Store review guidelines, TestFlight, and acquiring freelance app clients.",
      topics: ["Google Play Console Publishing", "App Store Connect & TestFlight", "Freelance Client Sourcing & NDA Management"],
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
              <span className="current">App Development</span>
            </div>

            <div className="dz-course-badge">
              <span className="pulse-dot"></span>
              DEZORA TECHNOLOGIES • MOBILE ENGINEERING
            </div>

            <h1 className="dz-course-title">
              App Development Course in Abohar
            </h1>

            <p className="dz-course-desc">
              Learn Android and cross-platform app development in Abohar with real projects and trainer support. Topics include programming basics, Flutter, React Native, app UI, APIs, databases and publishing. The main project is a working app ready for the Play Store. Duration is about 3–6 months. Contact us for current batch timings and fees.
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
                <i className="bi bi-award-fill"></i> Certificate & Store Live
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
                <div className="dz-course-hero-url">dezoratechnologies.com / course / mobile-apps</div>
              </div>
              <div className="dz-course-hero-img-wrap">
                <img src={courseImg} width="1122" height="1402" loading="lazy" decoding="async" alt="App Development Course" />
              </div>
              <div className="dz-course-quick-info">
                <div className="dz-quick-info-box">
                  <span className="num">4+</span>
                  <span className="lbl">Live Store Apps</span>
                </div>
                <div className="dz-quick-info-box">
                  <span className="num">100%</span>
                  <span className="lbl">Placement Support</span>
                </div>
              </div>
            </div>

            <div className="dz-course-float-badge dz-course-float-one">
              <strong>Flutter & Native</strong>
              <span>iOS & Android Builds</span>
            </div>

            <div className="dz-course-float-badge dz-course-float-two">
              <strong>Play Store Live</strong>
              <span>Publishing Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS RIBBON */}
      <div className="dz-course-stats">
        <div className="dz-course-stats-shell">
          <div className="dz-course-stat">
            <strong>3 - 6 Months</strong>
            <span>Practical Coding</span>
          </div>
          <div className="dz-course-stat">
            <strong>4+ Live Apps</strong>
            <span>Real Store Published</span>
          </div>
          <div className="dz-course-stat">
            <strong>Firebase & APIs</strong>
            <span>Full Cloud Stack</span>
          </div>
          <div className="dz-course-stat">
            <strong>100% Support</strong>
            <span>Mobile App Jobs</span>
          </div>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="dz-course-container">
        {/* HIGHLIGHTS */}
        <div className="dz-highlights-strip">
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-phone"></i></div>
            <div>
              <p className="dz-highlight-title">Cross-Platform Mastery</p>
              <p>Build native 60FPS apps for iOS and Android with Flutter</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-cloud-check"></i></div>
            <div>
              <p className="dz-highlight-title">Firebase & Cloud APIs</p>
              <p>Real-time databases, authentication, push notifications & payments</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-google-play"></i></div>
            <div>
              <p className="dz-highlight-title">Store Publishing</p>
              <p>Hands-on Google Play Console and Apple App Store deployment</p>
            </div>
          </div>
          <div className="dz-highlight-item">
            <div className="icon"><i className="bi bi-briefcase"></i></div>
            <div>
              <p className="dz-highlight-title">Placement Support</p>
              <p>Resume building, GitHub portfolio, and developer job referrals</p>
            </div>
          </div>
        </div>

        {/* CURRICULUM SECTION */}
        <div id="curriculum" className="dz-section-head">
          <div className="dz-section-subtitle">SYLLABUS</div>
          <h2>Comprehensive Mobile Engineering Curriculum</h2>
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

        <EnquiryForm kind="course" topic="App Development" heading="Enquire about this course" intro="Ask about the batch, fees, or a demo class. This enquiry goes to the Dezora Technologies team." />

        {/* ENROLL BANNER */}
        <div className="dz-enroll-cta">
          <h3>Ready to Build <span>Mobile Apps?</span></h3>
          <p>
            Turn your app ideas into real downloadable products on the Google
            Play Store and Apple App Store with Dezora Technologies.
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

export default AppDevelopmentCourse;
