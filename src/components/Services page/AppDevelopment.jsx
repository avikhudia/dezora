import React, { useState } from "react";
import "./AppDevelopment.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "Should I build a native app (Swift/Kotlin) or cross-platform (Flutter/React Native)?",
    answer:
      "For 90% of business and consumer apps, Flutter or React Native is the ideal choice—delivering 60FPS native performance on both iOS and Android with half the development cost. Native Swift/Kotlin is recommended for deep hardware integrations or heavy 3D gaming.",
  },
  {
    question: "Do you assist with publishing on Apple App Store and Google Play Store?",
    answer:
      "Yes, 100%! We handle the entire release pipeline including developer account setup, testflight distribution, privacy compliance, app store screenshots, and guaranteed store approvals.",
  },
  {
    question: "Who owns the mobile application source code upon completion?",
    answer:
      "You own 100% of the intellectual property and complete source code repository. We set up your GitHub repository and transfer all credentials upon final delivery.",
  },
  {
    question: "How do you handle backend databases and user authentication?",
    answer:
      "We build robust, scalable backends using Node.js, Python, or Firebase with PostgreSQL databases, JWT/OAuth authentication, and encrypted data transfer protocols.",
  },
  {
    question: "Do you provide post-launch maintenance and OS updates?",
    answer:
      "Yes. We offer maintenance packages covering annual iOS/Android OS updates, security patches, third-party API monitoring, and server maintenance.",
  },
];

function AppDevelopment() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="wdx-component-wrapper">
      {/* HERO */}
      <section className="wdx-hero">
        <div className="wdx-hero-grid"></div>
        <div className="wdx-hero-beam"></div>

        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="wdx-breadcrumb">
                <a href="/">Home</a>
                <i className="bi bi-chevron-right"></i>
                <a href="/#services">Services</a>
                <i className="bi bi-chevron-right"></i>
                <span>App Development</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA MOBILE ENGINEERING LAB
              </div>

              <h1>
                Mobile apps that
                <span>scale seamlessly.</span>
              </h1>

              <p className="wdx-hero-copy">
                We engineer fluid, 60FPS native and cross-platform mobile
                applications for iOS and Android using Flutter, React Native, Swift,
                and Kotlin backed by scalable cloud microservices.
              </p>

              <div className="wdx-hero-actions">
                <a href="#pricing" className="wdx-primary-btn">
                  View Packages
                  <i className="bi bi-arrow-up-right"></i>
                </a>

                <a href="#process" className="wdx-secondary-btn">
                  <i className="bi bi-play-circle"></i>
                  Explore Process
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="wdx-visual">
                <div className="wdx-browser">
                  <div className="wdx-browser-top">
                    <span></span>
                    <span></span>
                    <span></span>

                    <div className="wdx-browser-url">
                      dezoratechnologies.com / mobile-engine
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        MOBILE SIMULATOR / 07
                      </div>

                      <div className="wdx-code-main">
                        Native.
                        <br />
                        Fluid.
                        <br />
                        <span>Scalable.</span>
                      </div>

                      <div className="wdx-code-lines">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="wdx-float-card wdx-float-one">
                  <strong>60 FPS</strong>
                  <span>Smooth Interactions</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>iOS & Android</strong>
                  <span>Cross-Platform Ready</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <div className="wdx-stats">
        <div className="container">
          <div className="wdx-stats-shell">
            <div className="wdx-stat">
              <strong>60 FPS</strong>
              <span>Smooth Frame Rates</span>
            </div>

            <div className="wdx-stat">
              <strong>100%</strong>
              <span>Store Approval Rate</span>
            </div>

            <div className="wdx-stat">
              <strong>Cloud</strong>
              <span>Realtime Sync APIs</span>
            </div>

            <div className="wdx-stat">
              <strong>Secure</strong>
              <span>Encrypted Data Storage</span>
            </div>
          </div>
        </div>
      </div>

      {/* OVERVIEW */}
      <section className="wdx-section wdx-overview">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="wdx-overview-copy">
                <div className="wdx-kicker">SERVICE OVERVIEW</div>

                <h2 className="wdx-title">
                  More than an app.
                  <span>An indispensable mobile product.</span>
                </h2>

                <p className="wdx-desc">
                  From lightning-fast push notifications and offline-first local
                  storage to Apple Pay, Google Pay, and biometric authentication,
                  we engineer mobile applications that users love returning to.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    iOS (Swift & SwiftUI)
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Android (Kotlin & Jetpack)
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Flutter & React Native
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Cloud REST & GraphQL APIs
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Push Notifications & Biometrics
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    App Store Publishing
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Engineered for
                  <span>peak device performance.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>Frame Rates</span>
                    <strong>Butter Smooth 60 FPS</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Offline Storage</span>
                    <strong>Local SQLite & Hive</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Security</span>
                    <strong>Biometrics & Encrypted Auth</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Resource Footprint</span>
                    <strong>Minimal Battery & RAM Drain</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCOPE */}
      <section className="wdx-section wdx-types">
        <div className="container">
          <div className="row g-4 align-items-center mb-5">
            <div className="col-lg-8">
              <div className="wdx-kicker">MOBILE ENGINEERING CAPABILITIES</div>

              <h2 className="wdx-title">
                Native power.
                <span>Cross-platform efficiency.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We select the right mobile architecture based on your feature
                roadmap, budget efficiency, and target device ecosystem.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-apple"></i>
                </div>
                <h3>iOS Native (Swift)</h3>
                <p>
                  High-performance iOS apps engineered natively with Swift and
                  SwiftUI for iPhones, iPads, and Apple Watch ecosystems.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-android2"></i>
                </div>
                <h3>Android Native (Kotlin)</h3>
                <p>
                  Modern Android applications built with Jetpack Compose for
                  flawless responsiveness across all Android device tiers.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-layers"></i>
                </div>
                <h3>Flutter Cross-Platform</h3>
                <p>
                  Single codebase Dart applications delivering compiled 60FPS
                  native performance on both iOS and Android simultaneously.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-code-slash"></i>
                </div>
                <h3>React Native Apps</h3>
                <p>
                  Modern Javascript and Typescript mobile applications sharing
                  code modules seamlessly with your existing React web apps.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <h3>E-Commerce & Delivery Apps</h3>
                <p>
                  Realtime GPS location tracking, live driver dispatch, instant
                  payment checkouts, and customer-to-vendor communication.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-cloud-arrow-up"></i>
                </div>
                <h3>Cloud APIs & Admin Backends</h3>
                <p>
                  High-throughput backend server architectures, web admin panels,
                  and analytics systems keeping your app in sync worldwide.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="wdx-section wdx-tools">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-lg-8">
              <div className="wdx-kicker">MOBILE TECH STACK</div>

              <h2 className="wdx-title">
                Cutting-edge mobile
                <span>engineering frameworks.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We develop with battle-tested mobile toolchains, modern language
                standards, and enterprise cloud infrastructure.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-phone"></i>
              <strong>Flutter</strong>
              <span>Cross-Platform 60FPS</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-code-square"></i>
              <strong>React Native</strong>
              <span>Hybrid Mobile Architecture</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-apple"></i>
              <strong>Swift & SwiftUI</strong>
              <span>Native iOS Engineering</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-android2"></i>
              <strong>Kotlin</strong>
              <span>Native Android Platform</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-fire"></i>
              <strong>Firebase</strong>
              <span>Auth & Realtime DB</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-hdd-network"></i>
              <strong>Node.js & Express</strong>
              <span>REST & GraphQL APIs</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-database"></i>
              <strong>PostgreSQL</strong>
              <span>Relational Storage</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-box-seam"></i>
              <strong>Docker & AWS</strong>
              <span>Containerized Cloud</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">ENGINEERING LIFECYCLE</div>

            <h2 className="wdx-title">
              From whiteboard concept to
              <span>App Store launch.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>Architecture & Data Modeling</h3>
                <p>
                  We define system schemas, offline caching strategies, third-party
                  SDK integrations, and API endpoints before writing code.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Mobile UI/UX & Flow Testing</h3>
                <p>
                  We refine mobile screen navigation, bottom-bar tab structures,
                  and gestural touch flows in high-fidelity Figma prototypes.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>Mobile Frontend & API Integration</h3>
                <p>
                  We build clean, modular components with state management (Bloc /
                  Redux / Provider), connecting smoothly to backend endpoints.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>Device QA & Performance Profiling</h3>
                <p>
                  We test on physical iPhones and Android devices across different
                  OS versions, eliminating memory leaks and frame drops.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Store Approval & Continuous Support</h3>
                <p>
                  We package signed binaries, configure Apple App Store & Google
                  Play listings, and guarantee store approval with post-launch care.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="wdx-section wdx-pricing" id="pricing">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">MOBILE PACKAGES</div>

            <h2 className="wdx-title">
              Clear milestone tiers.
              <span>Full source code ownership.</span>
            </h2>

            <p className="wdx-desc">
              Every build includes 100% source code ownership, complete API
              documentation, and App Store submission support.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>Mobile MVP Build</h3>
                <p>
                  Ideal for startups, validations, and businesses needing a
                  functioning mobile application quickly.
                </p>

                <div className="wdx-price">
                  ₹39,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Flutter or React Native cross-platform</li>
                  <li><i className="bi bi-check2"></i>iOS and Android builds included</li>
                  <li><i className="bi bi-check2"></i>Up to 8 interactive screens</li>
                  <li><i className="bi bi-check2"></i>Authentication & database backend</li>
                  <li><i className="bi bi-check2"></i>Store submission guidance</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Mobile MVP
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Full Production App</h3>
                <p>
                  Comprehensive custom mobile application with admin web panel,
                  payment gateway, and real-time backend.
                </p>

                <div className="wdx-price">
                  ₹79,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Cross-platform iOS & Android app</li>
                  <li><i className="bi bi-check2"></i>Custom Web Admin Dashboard</li>
                  <li><i className="bi bi-check2"></i>Push notification engine (FCM)</li>
                  <li><i className="bi bi-check2"></i>Payment gateway (Razorpay/Stripe)</li>
                  <li><i className="bi bi-check2"></i>App Store & Google Play guaranteed approval</li>
                  <li><i className="bi bi-check2"></i>3 Months post-launch support</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Full Production
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">ENTERPRISE</div>
                <h3>Custom Mobile Ecosystem</h3>
                <p>
                  Complex enterprise applications, on-demand logistics,
                  multi-tier marketplaces, and high-volume systems.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Native Swift + Kotlin or Flutter</li>
                  <li><i className="bi bi-check2"></i>Microservices cloud backend</li>
                  <li><i className="bi bi-check2"></i>Realtime GPS tracking & WebSockets</li>
                  <li><i className="bi bi-check2"></i>Offline database synchronization</li>
                  <li><i className="bi bi-check2"></i>Dedicated engineering squad & SLA</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Request Custom Quote
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="wdx-section wdx-deliverables">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-phone"></i>
                <h4>Signed Production Builds</h4>
                <p>
                  Ready-to-upload Apple .IPA and Android .AAB files signed with
                  production cryptographic release keystores.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-code-slash"></i>
                <h4>Complete Source Code</h4>
                <p>
                  Clean, well-documented Git repository transferred directly to
                  your organization's GitHub or GitLab account.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-server"></i>
                <h4>Cloud Backend & DB</h4>
                <p>
                  Deployed backend server environment with automated backup
                  routines and secured REST/GraphQL endpoints.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-patch-check"></i>
                <h4>Store Approval</h4>
                <p>
                  Full assistance navigating Apple and Google review guidelines,
                  ensuring your app goes live smoothly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wdx-section wdx-faq">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <div className="wdx-kicker">COMMON QUESTIONS</div>

              <h2 className="wdx-title">
                Everything you need
                <span>to know.</span>
              </h2>

              <p className="wdx-desc mt-4">
                Have questions about store approvals, code ownership, or Flutter
                vs Native? Here are answers to common queries.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="appDevFaq">
                  {faqData.map((item, index) => {
                    const isOpen = activeFaq === index;

                    return (
                      <div className="accordion-item" key={index}>
                        <h2 className="accordion-header">
                          <button
                            className={`accordion-button ${!isOpen ? "collapsed" : ""}`}
                            type="button"
                            onClick={() => toggleFaq(index)}
                            aria-expanded={isOpen}
                          >
                            {item.question}
                          </button>
                        </h2>

                        <div
                          className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
                        >
                          <div className="accordion-body">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryForm kind="service" topic="App Development" heading="Enquire about app development" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Have an innovative mobile idea?
                  <span>Let’s build your application.</span>
                </h2>

                <p>
                  Tell us about your target features, timeline, and platform
                  requirements. We’ll outline a clear engineering roadmap for you.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Start Mobile App Project
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>

              <div className="col-lg-4 text-lg-end">
                <div
                  style={{
                    color: "#7f878b",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "1.3px",
                  }}
                >
                  DEZORA TECHNOLOGIES
                  <br />
                  <br />
                  WEB • SOFTWARE • MARKETING • EDUCATION
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AppDevelopment;
