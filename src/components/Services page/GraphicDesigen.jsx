import React, { useState } from "react";
import "./GraphicDesigen.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "Will I get full copyright and commercial ownership of the designs?",
    answer:
      "Yes, 100%. Upon project completion and final payment, complete commercial intellectual property rights and raw master files belong entirely to you.",
  },
  {
    question: "What file formats will you provide upon delivery?",
    answer:
      "You receive infinite-resolution vector master files (Adobe Illustrator .AI, .EPS, .SVG) as well as production-ready print files (high-res CMYK PDF) and digital formats (transparent PNG, WebP, JPG).",
  },
  {
    question: "How many design concepts do you present initially?",
    answer:
      "Depending on the package selected, we develop 3 to 5 unique, distinctly different visual directions before refining your chosen path to perfection.",
  },
  {
    question: "Do you design both digital assets and physical print materials?",
    answer:
      "Yes! We design everything from social media graphics and digital pitch decks to print-ready business cards, packaging, brochures, billboards, and exhibition booths.",
  },
  {
    question: "How long does a complete brand identity project take?",
    answer:
      "A logo and essential stationery project typically takes 5–8 business days, while an exhaustive brand identity with complete guidelines requires approximately 2–3 weeks.",
  },
];

function GraphicDesigen() {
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
                <span>Graphic Design</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA CREATIVE DESIGN LAB
              </div>

              <h1>
                Visual identity that
                <span>demands attention.</span>
              </h1>

              <p className="wdx-hero-copy">
                We build unforgettable brand identities, distinctive logos,
                striking marketing collaterals, and high-impact social media visuals
                that make your business instantly recognizable and trusted.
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
                      dezoratechnologies.com / brand-studio
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        VECTOR MASTER / 05
                      </div>

                      <div className="wdx-code-main">
                        Concept.
                        <br />
                        Vector.
                        <br />
                        <span>Identity.</span>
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
                  <strong>Vector</strong>
                  <span>Infinite Scalable Art</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>Brand Kit</strong>
                  <span>Complete Guidelines</span>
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
              <span>Original Vectors</span>
            </div>

            <div className="wdx-stat">
              <strong>Print</strong>
              <span>& Digital Ready</span>
            </div>

            <div className="wdx-stat">
              <strong>Brand</strong>
              <span>Complete System</span>
            </div>

            <div className="wdx-stat">
              <strong>Fast</strong>
              <span>Iterative Delivery</span>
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
                  More than just a logo.
                  <span>A cohesive visual language.</span>
                </h2>

                <p className="wdx-desc">
                  From typography and color harmony to packaging and social graphics,
                  we engineer an interconnected visual system that communicates
                  authority, elegance, and distinct personality across all media.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Bespoke Logo Suites
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Vector Master Files
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Brand Style Guidelines
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Marketing Collaterals
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Social Media Kits
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Print & Packaging Prep
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Crafted for
                  <span>instant brand recall.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>Brand Recognition</span>
                    <strong>Memorable Identity</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Vector Precision</span>
                    <strong>Infinite Scalability</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Color Psychology</span>
                    <strong>Emotional Resonance</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Multi-Format</span>
                    <strong>Print & Digital Ready</strong>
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
            <div className="wdx-kicker">CREATIVE DISCIPLINES</div>

            <h2 className="wdx-title">
              Complete design craft.
              <span>Every touchpoint covered.</span>
            </h2>

            <p className="wdx-desc">
              Whether you need an iconic logo mark or comprehensive corporate
              stationery and marketing collateral, we handle every detail.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-star"></i>
                </div>
                <h3>Brand Identity & Logos</h3>
                <p>
                  Distinctive, timeless vector marks tailored to your brand
                  ethos, accompanied by secondary logos and sub-marks.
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
                  <i className="bi bi-instagram"></i>
                </div>
                <h3>Social Media Creatives</h3>
                <p>
                  High-converting Instagram carousels, LinkedIn banners, and
                  promotional campaign graphics built for high engagement.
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
                  <i className="bi bi-file-earmark-richtext"></i>
                </div>
                <h3>Marketing Collaterals</h3>
                <p>
                  Brochures, corporate flyers, business cards, letterheads,
                  and presentation folders ready for premium printing.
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
                  <i className="bi bi-box-seam"></i>
                </div>
                <h3>Packaging & Labels</h3>
                <p>
                  Shelf-stopping product packaging boxes, bottles, pouches,
                  and label graphics engineered with print die-cut precision.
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
                  <i className="bi bi-aspect-ratio"></i>
                </div>
                <h3>Outdoor & Event Signage</h3>
                <p>
                  Large-format billboards, roll-up standees, conference
                  exhibition booths, and trade show banner designs.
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
                  <i className="bi bi-file-earmark-slides"></i>
                </div>
                <h3>Investor Pitch Decks</h3>
                <p>
                  Persuasive, beautifully formatted PowerPoint and Keynote slide
                  decks designed to impress clients and venture investors.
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
              <div className="wdx-kicker">CREATIVE SOFTWARE</div>

              <h2 className="wdx-title">
                Pro creative tools
                <span>for timeless art.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We craft in industry-standard vector and digital imaging suites,
                ensuring pure vector clarity and crisp CMYK print reproduction.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-vector-pen"></i>
              <strong>Adobe Illustrator</strong>
              <span>Vector Logos & Icons</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-palette"></i>
              <strong>Adobe Photoshop</strong>
              <span>Digital Imagery & Retouch</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-book"></i>
              <strong>Adobe InDesign</strong>
              <span>Print Editorial & Books</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-bezier2"></i>
              <strong>Figma</strong>
              <span>Digital Graphic Systems</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-camera"></i>
              <strong>Lightroom</strong>
              <span>Color Grading & Tone</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-aspect-ratio"></i>
              <strong>CorelDraw</strong>
              <span>Large Format Print Prep</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-play-circle"></i>
              <strong>After Effects</strong>
              <span>Animated Logo Stings</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-grid-1x2"></i>
              <strong>Canva Pro</strong>
              <span>Editable Client Kits</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">CREATIVE PROCESS</div>

            <h2 className="wdx-title">
              From blank canvas to
              <span>iconic brand identity.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>Brand Discovery & Moodboards</h3>
                <p>
                  We understand your mission, target audience, values, and visual
                  preferences through curated aesthetic moodboards.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Conceptual Sketching</h3>
                <p>
                  We explore multiple creative directions, sketching dozens of
                  initial concepts to uncover unique, meaningful metaphors.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>Vector Precision & Typography</h3>
                <p>
                  The strongest concepts are vectorized in Illustrator using
                  precise geometry, balanced kerning, and custom type pairings.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>Real-World Mockup Testing</h3>
                <p>
                  We preview designs on real-world packaging, stationery, app icons,
                  and apparel to ensure the brand thrives in the real world.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Master Asset Delivery & Styleguide</h3>
                <p>
                  We package complete vector files, font files, color codes (HEX,
                  RGB, CMYK, Pantone), and a comprehensive Brand Guideline PDF.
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
              Clear creative tiers.
              <span>Full ownership.</span>
            </h2>

            <p className="wdx-desc">
              All packages include 100% vector master files, complete commercial
              usage rights, and print-ready formats.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>Logo & Essentials</h3>
                <p>
                  Perfect for new ventures, independent creators, and startups
                  needing a clean, professional logo mark.
                </p>

                <div className="wdx-price">
                  ₹7,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>3 unique logo concepts</li>
                  <li><i className="bi bi-check2"></i>Vector master files (.AI, .EPS, .SVG)</li>
                  <li><i className="bi bi-check2"></i>High-res PNG & WebP files</li>
                  <li><i className="bi bi-check2"></i>Color codes (HEX, RGB, CMYK)</li>
                  <li><i className="bi bi-check2"></i>Business card print design</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Logo Design
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Complete Brand Identity</h3>
                <p>
                  Comprehensive visual branding for growing companies demanding
                  an unmistakable presence across all channels.
                </p>

                <div className="wdx-price">
                  ₹17,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>5 unique logo concepts + sub-marks</li>
                  <li><i className="bi bi-check2"></i>Full 20+ page Brand Guideline PDF</li>
                  <li><i className="bi bi-check2"></i>Stationery kit (Cards, Letterhead, Envelope)</li>
                  <li><i className="bi bi-check2"></i>Social media kit (Banners, 6 Post templates)</li>
                  <li><i className="bi bi-check2"></i>Packaging or brochure design included</li>
                  <li><i className="bi bi-check2"></i>Unlimited revisions on chosen direction</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Complete Brand
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">RETAINER</div>
                <h3>Creative Design Retainer</h3>
                <p>
                  Dedicated monthly design bandwidth for agencies, consumer
                  brands, and active marketing departments.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Dedicated senior graphic designer</li>
                  <li><i className="bi bi-check2"></i>Ongoing social media creative batches</li>
                  <li><i className="bi bi-check2"></i>Marketing collaterals & pitch decks</li>
                  <li><i className="bi bi-check2"></i>Priority 24-48h turnaround</li>
                  <li><i className="bi bi-check2"></i>Direct Slack / WhatsApp channel</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Request Retainer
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
              Complete creative master assets.
              <span>Ready for anything.</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-vector-pen"></i>
                <h4>Vector Master Files</h4>
                <p>
                  Industry standard .AI, .EPS, and .SVG files that scale to
                  billboard sizes without losing a pixel of sharpness.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-book"></i>
                <h4>Brand Styleguide</h4>
                <p>
                  A complete manual detailing logo clearance rules, forbidden
                  modifications, typography pairings, and color palettes.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-printer"></i>
                <h4>Print-Ready CMYK</h4>
                <p>
                  Files pre-configured with 300 DPI resolution, bleeds, crop
                  marks, and CMYK color profiles ready for press printers.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-share"></i>
                <h4>Social & Digital Assets</h4>
                <p>
                  Optimized WebP, PNG, and JPG packages formatted for profile
                  avatars, banners, and digital advertising.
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
                Have questions about copyright ownership, revisions, or print
                guidelines? Here are answers to frequently asked questions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="graphicDesignFaq">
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

      <EnquiryForm kind="service" topic="Graphic Design" heading="Enquire about graphic design" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Ready to give your brand an iconic look?
                  <span>Let’s start creating.</span>
                </h2>

                <p>
                  Tell us about your brand vision, target market, and design
                  requirements. We’ll build a visual identity you'll be proud of.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Start Design Project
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

export default GraphicDesigen;
