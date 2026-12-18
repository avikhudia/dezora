import React, { useState } from "react";
import "./UIUXDesigning.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "What is the difference between UI and UX design?",
    answer:
      "UX (User Experience) focuses on user psychology, information flow, usability, and solving user problems. UI (User Interface) is the visual styling—colors, typography, spacing, imagery, and interactive animations.",
  },
  {
    question: "Do you perform real user testing during the project?",
    answer:
      "Yes! We build interactive clickable prototypes and test them against representative task flows to identify friction points, confusion, and drop-offs before coding begins.",
  },
  {
    question: "How do you hand off design systems to our developers?",
    answer:
      "We provide organized Figma component libraries, auto-layout tokens (spacing, colors, typography), responsive specs, and exportable vector assets for seamless implementation.",
  },
  {
    question: "Can you redesign our existing mobile app or web platform?",
    answer:
      "Absolutely. We start with a heuristic usability audit of your current product, benchmark competitors, and redesign the user flows to dramatically improve retention and adoption.",
  },
  {
    question: "What design tools does your team use?",
    answer:
      "Our core workflow is centered in Figma and FigJam, supported by Miro for journey mapping, Protopie/Principle for advanced micro-interactions, and Maze for usability testing.",
  },
];

function UIUXDesigning() {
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
                <span>UI/UX Designing</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA UI/UX DESIGN LAB
              </div>

              <h1>
                Interfaces designed for
                <span>human delight.</span>
              </h1>

              <p className="wdx-hero-copy">
                We engineer frictionless user journeys, intuitive SaaS platforms,
                and delightful consumer mobile interfaces rooted in behavioural
                psychology, clean design systems, and rapid prototyping.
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
                      dezoratechnologies.com / ux-studio
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        HEURISTIC ARCHITECTURE / 03
                      </div>

                      <div className="wdx-code-main">
                        Research.
                        <br />
                        Wireframe.
                        <br />
                        <span>Delight.</span>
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
                  <strong>0 Friction</strong>
                  <span>User Journeys</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>UX Audit</strong>
                  <span>Heuristic Validated</span>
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
              <strong>100%</strong>
              <span>User Centric Flow</span>
            </div>

            <div className="wdx-stat">
              <strong>Low</strong>
              <span>Friction Design</span>
            </div>

            <div className="wdx-stat">
              <strong>Figma</strong>
              <span>Design System Tokens</span>
            </div>

            <div className="wdx-stat">
              <strong>Valid</strong>
              <span>Heuristic Tested</span>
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
                  More than visuals.
                  <span>Behavioral product design.</span>
                </h2>

                <p className="wdx-desc">
                  We bridge user psychology and business KPIs to build digital
                  products that feel effortless to adopt, intuitive to navigate,
                  and rewarding to engage with every single day.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    User Journey Maps
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Clickable Wireframes
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Heuristic Analysis
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Design System Tokens
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Usability Testing
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Micro-Interactions
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Engineered around
                  <span>real user habits.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>Cognitive Load</span>
                    <strong>Minimal Friction</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Information Flow</span>
                    <strong>Clear Hierarchy</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>User Retention</span>
                    <strong>Intuitive Actions</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Adoption Speed</span>
                    <strong>Delightful UX</strong>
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
          <div className="wdx-section-head">
            <div className="wdx-kicker">WHAT WE DESIGN</div>

            <h2 className="wdx-title">
              Complex software.
              <span>Intuitive experiences.</span>
            </h2>

            <p className="wdx-desc">
              From enterprise data platforms to high-engagement consumer apps,
              we design digital products that simplify complexity.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-speedometer2"></i>
                </div>
                <h3>SaaS Dashboards</h3>
                <p>
                  Data-dense web application interfaces turned clear, actionable,
                  and pleasant for daily professional use.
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
                  <i className="bi bi-phone"></i>
                </div>
                <h3>Mobile App UX/UI</h3>
                <p>
                  iOS & Android mobile experiences engineered with native touch
                  gestures, frictionless onboarding, and thumb-zone flows.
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
                <h3>Design Systems</h3>
                <p>
                  Scalable Figma component libraries with standardized tokens,
                  typography scales, and developer documentation.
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
                  <i className="bi bi-search"></i>
                </div>
                <h3>Heuristic Audits</h3>
                <p>
                  Deep-dive usability teardowns revealing user bottlenecks,
                  confusing flows, and high drop-off screens.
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
                  <i className="bi bi-building-gear"></i>
                </div>
                <h3>B2B Enterprise Systems</h3>
                <p>
                  Simplifying complex administrative, accounting, healthcare,
                  and logistics workflows for workplace productivity.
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
                  <i className="bi bi-play-circle"></i>
                </div>
                <h3>Clickable Prototypes</h3>
                <p>
                  High-fidelity interactive prototypes that demonstrate real
                  micro-interactions for stakeholders and investors.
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
              <div className="wdx-kicker">UX/UI TOOLKIT</div>

              <h2 className="wdx-title">
                Precision tools for
                <span>product teams.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We work seamlessly with standard product management, design,
                and developer collaboration software.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-bezier2"></i>
              <strong>Figma</strong>
              <span>UI Components</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-kanban"></i>
              <strong>FigJam</strong>
              <span>User Flow Maps</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-grid-3x3-gap"></i>
              <strong>Miro</strong>
              <span>User Journey Sprints</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-phone"></i>
              <strong>Protopie</strong>
              <span>Micro-Interactions</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-diagram-3"></i>
              <strong>Maze</strong>
              <span>Usability Testing</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-code-slash"></i>
              <strong>Zeplin</strong>
              <span>Dev Handover</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-brush"></i>
              <strong>Adobe XD</strong>
              <span>Interactive Specs</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-vector-pen"></i>
              <strong>Illustrator</strong>
              <span>Icon Systems</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">PRODUCT UX PROCESS</div>

            <h2 className="wdx-title">
              From empathy to
              <span>effortless execution.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>User Research & Empathy Mapping</h3>
                <p>
                  We conduct qualitative user interviews, stakeholder discovery,
                  and competitive benchmarking to find core pain points.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Information Architecture & Flows</h3>
                <p>
                  We map out screen taxonomies, step-by-step decision trees, and
                  user journey paths to eliminate dead ends.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>Low-Fidelity Wireframes</h3>
                <p>
                  We rapidly iterate on structural screen blueprints to validate
                  core usability and logical hierarchy before aesthetics.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>High-Fidelity UI & Design System</h3>
                <p>
                  We transform approved wireframes into polished, pixel-perfect
                  screens with complete color, typography, and component tokens.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Prototyping & Usability Testing</h3>
                <p>
                  We test clickable prototypes with real users, refine friction
                  points, and package specs for engineering teams.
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
            <div className="wdx-kicker">UI/UX PACKAGES</div>

            <h2 className="wdx-title">
              Clear scope.
              <span>Impactful product delivery.</span>
            </h2>

            <p className="wdx-desc">
              Whether you need a rapid heuristic audit or complete end-to-end
              product design, we have flexible engagement models.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>UX Audit & Wireframes</h3>
                <p>
                  For existing products experiencing user drop-offs or new MVPs
                  needing clear wireframe validation.
                </p>

                <div className="wdx-price">
                  ₹14,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Heuristic usability audit</li>
                  <li><i className="bi bi-check2"></i>User flow & journey mapping</li>
                  <li><i className="bi bi-check2"></i>Low-fidelity wireframes</li>
                  <li><i className="bi bi-check2"></i>Key friction point analysis</li>
                  <li><i className="bi bi-check2"></i>Actionable UX report</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start UX Audit
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Full Product UI/UX</h3>
                <p>
                  Complete end-to-end design for web platforms, SaaS tools, or
                  native mobile applications.
                </p>

                <div className="wdx-price">
                  ₹34,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Complete user journey mapping</li>
                  <li><i className="bi bi-check2"></i>Up to 15 high-fidelity screens</li>
                  <li><i className="bi bi-check2"></i>Figma design system & tokens</li>
                  <li><i className="bi bi-check2"></i>Interactive clickable prototype</li>
                  <li><i className="bi bi-check2"></i>Mobile & desktop adaptations</li>
                  <li><i className="bi bi-check2"></i>Developer handoff & documentation</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Product UI
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">ENTERPRISE</div>
                <h3>Design System & Scaling</h3>
                <p>
                  For companies needing continuous design sprints, enterprise
                  software suites, and component architectures.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Multi-product design architecture</li>
                  <li><i className="bi bi-check2"></i>Design token sync with GitHub</li>
                  <li><i className="bi bi-check2"></i>Complex dashboard data states</li>
                  <li><i className="bi bi-check2"></i>Dedicated senior UX designer</li>
                  <li><i className="bi bi-check2"></i>Ongoing sprint collaboration</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Request Quote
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
          <div className="wdx-section-head">
            <div className="wdx-kicker">WHAT YOU RECEIVE</div>

            <h2 className="wdx-title">
              Complete product assets.
              <span>Ready for engineers.</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-diagram-2"></i>
                <h4>User Journey Maps</h4>
                <p>
                  Comprehensive flowchart schematics mapping user decision
                  paths and system notifications.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-layers"></i>
                <h4>Figma Component Library</h4>
                <p>
                  Auto-layout components, states (default, hover, active,
                  disabled), and token variables.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-phone"></i>
                <h4>Clickable Prototype</h4>
                <p>
                  Interactive mobile and desktop flows that feel like a real
                  functioning application.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-file-earmark-code"></i>
                <h4>Developer Specs</h4>
                <p>
                  CSS token parameters, spacing guidelines, and exportable
                  assets for fast frontend coding.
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
                Have questions about design systems, usability research, or
                prototype testing? Here are answers to common queries.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="uiuxFaq">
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

      <EnquiryForm kind="service" topic="UI/UX Designing" heading="Enquire about UI/UX design" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Building the next big product?
                  <span>Let’s design it right.</span>
                </h2>

                <p>
                  Whether starting from scratch or redesigning a live product,
                  we bring clarity, beauty, and engagement to your interface.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Discuss Your Product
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

export default UIUXDesigning;
