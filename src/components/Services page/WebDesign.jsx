import React, { useState } from "react";
import "./WebDesign.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "Will I get the original Figma source files?",
    answer:
      "Yes, absolutely. You receive complete ownership of all Figma source files, including organized components, typography styles, color tokens, and exported assets.",
  },
  {
    question: "Do you also handle development if we need a working website?",
    answer:
      "Yes! In addition to UI/UX and web design, our engineering team can develop your website in modern React, WordPress, or clean custom code.",
  },
  {
    question: "How many revisions are included in the design phase?",
    answer:
      "We provide multiple iterative review milestones during wireframing and visual design to ensure the final output aligns 100% with your brand vision.",
  },
  {
    question: "Will the design be responsive across all devices?",
    answer:
      "Yes. Every screen is designed with dedicated mobile, tablet, and desktop breakpoints using fluid auto-layout grids.",
  },
  {
    question: "How long does a typical web design project take?",
    answer:
      "A high-impact landing page usually takes 4–7 days, while a full corporate website of 5–10 pages typically takes 2–3 weeks depending on feedback cycles.",
  },
];

function WebDesign() {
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
                <span>Web Design</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA WEB DESIGN STUDIO
              </div>

              <h1>
                Web design that
                <span>converts visitors.</span>
              </h1>

              <p className="wdx-hero-copy">
                We craft modern, visually magnetic, and conversion-optimized
                websites. From responsive landing pages to comprehensive design
                systems in Figma, we turn your brand into a digital benchmark.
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
                      dezoratechnologies.com / design-studio
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        FIGMA UI SYSTEM / 02
                      </div>

                      <div className="wdx-code-main">
                        Concept.
                        <br />
                        Prototype.
                        <br />
                        <span>Captivate.</span>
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
                  <strong>100%</strong>
                  <span>Custom UI Design</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>Figma</strong>
                  <span>Component Tokens</span>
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
              <span>Pixel Perfect UI</span>
            </div>

            <div className="wdx-stat">
              <strong>Figma</strong>
              <span>Interactive Prototypes</span>
            </div>

            <div className="wdx-stat">
              <strong>CRO</strong>
              <span>Conversion Focused</span>
            </div>

            <div className="wdx-stat">
              <strong>Fluid</strong>
              <span>Mobile-First Layouts</span>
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
                  More than pretty layouts.
                  <span>A high-converting presence.</span>
                </h2>

                <p className="wdx-desc">
                  A great website isn't just about graphics—it's about visual
                  hierarchy, effortless user journeys, frictionless engagement,
                  and inspiring immediate trust from the first glance.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Figma Auto-Layout
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Conversion Focused
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Mobile-First Grids
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Typography Hierarchy
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Interactive Prototypes
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Developer Handoff
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Designed for
                  <span>maximum engagement.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>Visual Hierarchy</span>
                    <strong>Typographic Balance</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>User Retention</span>
                    <strong>Frictionless Flow</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Brand Positioning</span>
                    <strong>Premium Aesthetic</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Actionable UI</span>
                    <strong>High Conversions</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="wdx-section wdx-types">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">DESIGN SCOPE</div>

            <h2 className="wdx-title">
              Crafted for impact.
              <span>Built for brands.</span>
            </h2>

            <p className="wdx-desc">
              We engineer bespoke digital interfaces customized to your industry
              standards, target audience demographics, and conversion objectives.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-building"></i>
                </div>
                <h3>Corporate Websites</h3>
                <p>
                  Authority-building digital headquarters for enterprises,
                  agencies, and established firms.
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
                  <i className="bi bi-rocket-takeoff"></i>
                </div>
                <h3>Landing Pages</h3>
                <p>
                  Laser-focused single pages engineered to convert paid traffic
                  into qualified customer leads.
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
                  <i className="bi bi-cart3"></i>
                </div>
                <h3>E-commerce UI/UX</h3>
                <p>
                  Product-centric storefront interfaces engineered for friction-free
                  cart additions and fast checkouts.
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
                  <i className="bi bi-window-stack"></i>
                </div>
                <h3>SaaS Platform UI</h3>
                <p>
                  Clean, structured application interfaces simplifying complex
                  software workflows for users.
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
                  <i className="bi bi-person-workspace"></i>
                </div>
                <h3>Portfolio Showcase</h3>
                <p>
                  Distinctive personal brands for creators, founders, and
                  innovative experts seeking credibility.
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
                  <i className="bi bi-arrow-repeat"></i>
                </div>
                <h3>Website Redesign</h3>
                <p>
                  Transforming outdated, sluggish websites into modern,
                  aesthetic, and high-performing digital assets.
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
              <div className="wdx-kicker">DESIGN TECH STACK</div>

              <h2 className="wdx-title">
                Industry-standard tools
                <span>for precision.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We utilize world-class prototyping, typography, and vector
                software to ensure seamless production handoff.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-bezier2"></i>
              <strong>Figma</strong>
              <span>Auto-Layout & Tokens</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-vector-pen"></i>
              <strong>Adobe Illustrator</strong>
              <span>Vector Art & Icons</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-palette"></i>
              <strong>Adobe Photoshop</strong>
              <span>Visual Composition</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-play-circle"></i>
              <strong>Framer</strong>
              <span>Interactive Prototypes</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-grid-1x2"></i>
              <strong>Adobe XD</strong>
              <span>Wireframe Systems</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-filetype-html"></i>
              <strong>HTML5</strong>
              <span>Semantic Structure</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-filetype-css"></i>
              <strong>CSS3 & Flex</strong>
              <span>Responsive Grids</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-bootstrap"></i>
              <strong>Bootstrap 5</strong>
              <span>Design Grids</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">OUR DESIGN PROCESS</div>

            <h2 className="wdx-title">
              From concept sketch to
              <span>pixel perfection.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>Brand & Audience Research</h3>
                <p>
                  We examine your brand values, target user psychology,
                  competitor benchmarks, and conversion requirements.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Wireframing & Information Flow</h3>
                <p>
                  We structure the visual hierarchy, content placement, and
                  narrative sequence to guarantee effortless readability.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>High-Fidelity Visual Design</h3>
                <p>
                  We craft bespoke UI screens in Figma incorporating your brand
                  colors, modern typography, iconography, and responsive layouts.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>Clickable Prototyping</h3>
                <p>
                  We wire the design into an interactive prototype so you can
                  experience real buttons, hover states, and screen transitions.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Developer Handoff & Assets</h3>
                <p>
                  We package design tokens, SVG vectors, typography specs, and
                  production assets ready for frictionless development.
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
            <div className="wdx-kicker">DESIGN PACKAGES</div>

            <h2 className="wdx-title">
              Transparent packages.
              <span>Tailored deliverables.</span>
            </h2>

            <p className="wdx-desc">
              Every package includes 100% vector Figma source files, full
              commercial rights, and responsive mobile adaptations.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>Landing Page UI</h3>
                <p>
                  For product launches, marketing funnels, and single-page
                  campaigns needing high conversions.
                </p>

                <div className="wdx-price">
                  ₹9,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>High-converting landing page</li>
                  <li><i className="bi bi-check2"></i>Mobile & desktop layout</li>
                  <li><i className="bi bi-check2"></i>Figma source file</li>
                  <li><i className="bi bi-check2"></i>Asset & icon export</li>
                  <li><i className="bi bi-check2"></i>2 revision cycles</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Design
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Complete Website UI</h3>
                <p>
                  Comprehensive custom design for corporate businesses,
                  agencies, and growing tech brands.
                </p>

                <div className="wdx-price">
                  ₹19,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Up to 8 custom pages</li>
                  <li><i className="bi bi-check2"></i>Figma auto-layout components</li>
                  <li><i className="bi bi-check2"></i>Mobile, tablet & desktop grids</li>
                  <li><i className="bi bi-check2"></i>Interactive clickable prototype</li>
                  <li><i className="bi bi-check2"></i>Design system tokens</li>
                  <li><i className="bi bi-check2"></i>Developer handoff support</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Complete
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">CUSTOM</div>
                <h3>Enterprise Design System</h3>
                <p>
                  Tailored design libraries and complex web platform
                  interfaces built for scale.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Full design system architecture</li>
                  <li><i className="bi bi-check2"></i>Complex dashboard & app UI</li>
                  <li><i className="bi bi-check2"></i>Unlimited custom components</li>
                  <li><i className="bi bi-check2"></i>Multi-brand token setup</li>
                  <li><i className="bi bi-check2"></i>Dedicated design sprint support</li>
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
              Complete design assets.
              <span>Ready for production.</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-bezier2"></i>
                <h4>Figma Source Files</h4>
                <p>
                  Organized vector files with named layers, typography styles,
                  and scalable auto-layouts.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-phone"></i>
                <h4>Responsive Breakpoints</h4>
                <p>
                  Dedicated pixel-perfect layouts for mobile, tablet, and
                  desktop screen resolutions.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-play-circle"></i>
                <h4>Interactive Prototype</h4>
                <p>
                  Live clickable preview simulating page navigations, modal
                  states, and button clicks.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-box-seam"></i>
                <h4>Production Asset Kit</h4>
                <p>
                  Optimized SVG icons, WebP imagery, and typography spec sheets
                  ready for your developers.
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
                Have questions about design deliverables, revisions, or developer
                handoff? Here are answers to common questions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="webDesignFaq">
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

      <EnquiryForm kind="service" topic="Web Design" heading="Enquire about web design" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Ready for a standout website?
                  <span>Let’s start designing.</span>
                </h2>

                <p>
                  Share your design preferences, inspiration, and business
                  goals with us. We'll craft a custom design proposal for you.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Start Your Web Design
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

export default WebDesign;
