import React, { useState } from "react";
import "./DigitalMarketing.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "How soon can we expect results from digital marketing campaigns?",
    answer:
      "Paid advertising campaigns (Google Ads and Meta Ads) begin generating clicks and leads within 24 to 48 hours of launch. Organic SEO typically requires 3 to 6 months for substantial compounding results.",
  },
  {
    question: "Do you design the ad graphics and write the ad copy?",
    answer:
      "Yes! Our team produces all high-converting ad copy, visual graphics, motion video ads, and landing page messaging tailored for your target audience.",
  },
  {
    question: "How do you track conversions and measure return on ad spend (ROAS)?",
    answer:
      "We configure Google Analytics 4 (GA4), Meta Pixel, Google Tag Manager, and server-side tracking to trace every single lead and purchase directly to the ad campaign that generated it.",
  },
  {
    question: "Is the ad budget included in your monthly management fee?",
    answer:
      "No. Ad spend is paid directly to Google or Meta through your own ad account for complete transparency. Our packages cover end-to-end strategy, creative production, management, and daily optimization.",
  },
  {
    question: "What platforms do you recommend for our specific business?",
    answer:
      "For urgent or high-intent searches (e.g. legal, healthcare, real estate, software), Google Ads delivers immediate intent. For visual products, consumer brands, and awareness, Meta (Instagram/Facebook) and LinkedIn are exceptionally powerful.",
  },
];

function DigitalMarketing() {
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
                <span>Digital Marketing</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA PERFORMANCE MARKETING
              </div>

              <h1>
                Campaigns that
                <span>drive real revenue.</span>
              </h1>

              <p className="wdx-hero-copy">
                We engineer high-ROI performance marketing campaigns across
                Google Ads, Meta (Facebook & Instagram), SEO, and automated
                funnels that turn clicks into qualified, paying customers.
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
                      dezoratechnologies.com / growth-engine
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        REVENUE DASHBOARD / 04
                      </div>

                      <div className="wdx-code-main">
                        Target.
                        <br />
                        Convert.
                        <br />
                        <span>Scale.</span>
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
                  <strong>3.8x</strong>
                  <span>Average ROAS</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>Meta & Google</strong>
                  <span>Live Tracking</span>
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
              <strong>3.8x</strong>
              <span>Average Ad ROAS</span>
            </div>

            <div className="wdx-stat">
              <strong>Live</strong>
              <span>Realtime GA4 Tracking</span>
            </div>

            <div className="wdx-stat">
              <strong>Multi</strong>
              <span>Channel Targeting</span>
            </div>

            <div className="wdx-stat">
              <strong>Low</strong>
              <span>Optimized Lead Cost</span>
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
                  More than clicks.
                  <span>Measurable business revenue.</span>
                </h2>

                <p className="wdx-desc">
                  We don’t burn ad budget on vanity impressions. Every campaign
                  is engineered with full-funnel tracking, high-intent targeting,
                  compelling creatives, and continuous conversion rate optimization.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Google Ads (PPC & Search)
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Meta Ads (Facebook & IG)
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    High-Converting Ad Copy
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Conversion Funnel CRO
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Retargeting Sequences
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    GA4 & Pixel Setup
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Engineered for
                  <span>profitable customer acquisition.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>Ad Creatives</span>
                    <strong>High CTR Hooks</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Audience Segmentation</span>
                    <strong>High-Intent Buyers</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Landing Funnel</span>
                    <strong>Seamless Conversion</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Attribution Modeling</span>
                    <strong>Transparent ROAS</strong>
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
              <div className="wdx-kicker">MARKETING CHANNELS</div>

              <h2 className="wdx-title">
                Multi-channel engines.
                <span>Predictable pipeline.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We select the right mix of search intent and social discovery
                tailored specifically to your customer acquisition model.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-google"></i>
                </div>
                <h3>Google Search & PPC Ads</h3>
                <p>
                  Capture high-intent buyers actively searching for your services
                  right when they are ready to purchase.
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
                <h3>Meta Ads (FB & Instagram)</h3>
                <p>
                  Engaging visual storytelling that stops endless scrolling and
                  converts passive users into active leads.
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
                  <i className="bi bi-funnel"></i>
                </div>
                <h3>Funnel Optimization (CRO)</h3>
                <p>
                  Aligning your ad messaging with frictionless landing page
                  experiences to double your sales conversion rate.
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
                <h3>Search Engine Optimization</h3>
                <p>
                  Technical SEO, keyword architecture, and quality backlink
                  strategies that generate recurring organic inbound leads.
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
                  <i className="bi bi-envelope-at"></i>
                </div>
                <h3>Email & SMS Automations</h3>
                <p>
                  Automated drip campaigns, lead nurturing, and abandoned cart
                  flows that maximize customer lifetime value.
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
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <h3>Analytics & Retargeting</h3>
                <p>
                  Re-engaging visitors who didn't convert on their first visit
                  using hyper-targeted dynamic retargeting sequences.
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
              <div className="wdx-kicker">MARKETING TECH STACK</div>

              <h2 className="wdx-title">
                Data-driven platforms
                <span>for precision growth.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We leverage industry-standard tracking, analytical, and marketing
                automation suites to optimize campaign profitability.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-google"></i>
              <strong>Google Ads</strong>
              <span>Search & Performance Max</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-meta"></i>
              <strong>Meta Ads Manager</strong>
              <span>FB & IG Targeting</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-graph-up"></i>
              <strong>Google Analytics 4</strong>
              <span>Revenue Attribution</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-tag"></i>
              <strong>Tag Manager</strong>
              <span>Conversion Tracking</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-search"></i>
              <strong>SEMrush</strong>
              <span>Competitor & Keyword Intel</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-envelope-paper"></i>
              <strong>Mailchimp / Klaviyo</strong>
              <span>Email Automations</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-fire"></i>
              <strong>Hotjar</strong>
              <span>Heatmap User Recording</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-hubspot"></i>
              <strong>HubSpot CRM</strong>
              <span>Lead Pipeline Tracking</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">GROWTH METHODOLOGY</div>

            <h2 className="wdx-title">
              From audience research to
              <span>continuous scale.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>Audience & Competitor Intelligence</h3>
                <p>
                  We analyze competitor ad campaigns, buyer search intent,
                  pricing positioning, and historical performance data.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Funnel Architecture & Tracking Setup</h3>
                <p>
                  We install pixel trackers, configure custom conversion events
                  in GA4, and align landing page hooks with campaign goals.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>High-Converting Creative Production</h3>
                <p>
                  Our creative team crafts engaging visual assets, dynamic motion
                  reels, and persuasive ad copywriting designed to convert.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>Campaign Launch & A/B Testing</h3>
                <p>
                  We launch campaigns with granular audience cohorts and split-test
                  headlines, creatives, and bid strategies to identify winners.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Daily Optimization & Profitable Scaling</h3>
                <p>
                  We monitor performance daily, prune underperforming ad sets,
                  double down on winning audiences, and scale ad spend profitably.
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
            <div className="wdx-kicker">MARKETING PACKAGES</div>

            <h2 className="wdx-title">
              Predictable packages.
              <span>Maximum ROI.</span>
            </h2>

            <p className="wdx-desc">
              Transparent monthly management fee. Ad spend is paid directly to
              Google/Meta accounts with 100% client transparency.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>Local Growth</h3>
                <p>
                  Ideal for local businesses, clinics, and firms wanting steady
                  local inbound inquiries.
                </p>

                <div className="wdx-price">
                  ₹14,999
                  <small>/ month</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Google Ads OR Meta Ads</li>
                  <li><i className="bi bi-check2"></i>Audience targeting setup</li>
                  <li><i className="bi bi-check2"></i>Up to 4 custom ad creatives</li>
                  <li><i className="bi bi-check2"></i>Conversion pixel tracking</li>
                  <li><i className="bi bi-check2"></i>Monthly performance report</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Growth
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Multi-Channel Scale</h3>
                <p>
                  For growing businesses and e-commerce brands demanding high
                  volume leads and revenue scale.
                </p>

                <div className="wdx-price">
                  ₹29,999
                  <small>/ month</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Google Ads AND Meta Ads</li>
                  <li><i className="bi bi-check2"></i>Up to 12 custom ad creatives & reels</li>
                  <li><i className="bi bi-check2"></i>Dynamic retargeting funnel</li>
                  <li><i className="bi bi-check2"></i>Landing page CRO recommendations</li>
                  <li><i className="bi bi-check2"></i>Daily bid optimization</li>
                  <li><i className="bi bi-check2"></i>Weekly analytics & ROAS reporting</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Scale
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">ENTERPRISE</div>
                <h3>Omni-Channel Engine</h3>
                <p>
                  Complete marketing department outsourcing for high-growth
                  brands, institutions, and platforms.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Google, Meta, LinkedIn & YouTube</li>
                  <li><i className="bi bi-check2"></i>Unlimited ad creative iterations</li>
                  <li><i className="bi bi-check2"></i>Full-funnel email automations</li>
                  <li><i className="bi bi-check2"></i>Dedicated growth marketing manager</li>
                  <li><i className="bi bi-check2"></i>Custom CRM & pipeline integration</li>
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
              Complete growth management.
              <span>Zero guesswork.</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-bullseye"></i>
                <h4>Targeted Campaigns</h4>
                <p>
                  Precision audience mapping targeting users by exact search
                  intent, demographics, and buyer habits.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-brush"></i>
                <h4>High-Converting Creatives</h4>
                <p>
                  Eye-catching static designs, carousel ads, and short-form
                  video reels created by our in-house media team.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-activity"></i>
                <h4>Conversion Attribution</h4>
                <p>
                  Flawless tracking setup with GA4 and Meta Conversions API
                  verifying every single lead and sale.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-clipboard2-data"></i>
                <h4>Transparent Reporting</h4>
                <p>
                  Live dashboard access and weekly breakdown calls showing
                  cost-per-lead, click-through-rates, and total ROAS.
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
                Have questions about ad spend, tracking setup, or creative
                production? Here are answers to common questions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="marketingFaq">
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

      <EnquiryForm kind="service" topic="Digital Marketing" heading="Enquire about digital marketing" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Ready to accelerate your revenue?
                  <span>Let’s launch your campaigns.</span>
                </h2>

                <p>
                  Tell us about your business, target customers, and revenue
                  goals. We’ll perform a complimentary marketing audit for you.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Start Marketing Growth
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

export default DigitalMarketing;
