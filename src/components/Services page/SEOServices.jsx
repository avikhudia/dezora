import React, { useState } from "react";
import "./SEOServices.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "How long does it take to see rankings on Google Page 1?",
    answer:
      "SEO is a compounding organic strategy. Initial indexing fixes and keyword movements are typically seen within 4 to 8 weeks, with substantial top-tier rankings and organic traffic surges achieved between months 3 to 6.",
  },
  {
    question: "Do you use white-hat SEO techniques that protect against Google penalties?",
    answer:
      "Yes, 100%. We practice strictly white-hat, Google-compliant SEO. We build authentic contextual backlinks, optimize technical crawlability, and create authoritative content that endures algorithm updates.",
  },
  {
    question: "What is the difference between On-Page and Technical SEO?",
    answer:
      "Technical SEO optimizes how search engines crawl, render, and index your website (Core Web Vitals, sitemaps, robots.txt, SSL, schema). On-Page SEO optimizes user-visible content, keywords, headings, and internal linking.",
  },
  {
    question: "Do you provide monthly keyword ranking reports?",
    answer:
      "Yes. Every client receives live 24/7 dashboard access and comprehensive monthly reports detailing keyword position changes, organic traffic growth, new backlinks earned, and lead conversions.",
  },
  {
    question: "Can SEO help our local brick-and-mortar business?",
    answer:
      "Absolutely. Our Local SEO package optimizes your Google Business Profile (Google Maps 3-Pack), gathers verified local reviews, and builds location citations to dominate local neighborhood searches.",
  },
];

function SEOServices() {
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
                <span>SEO Services</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA ORGANIC SEARCH ENGINE LAB
              </div>

              <h1>
                Search rankings that
                <span>deliver customers.</span>
              </h1>

              <p className="wdx-hero-copy">
                We engineer data-driven white-hat SEO strategies, in-depth
                technical audits, high-intent keyword clustering, and authoritative
                backlinks that drive compounding organic revenue.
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
                      dezoratechnologies.com / serp-rankings
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        SERP POSITION / 08
                      </div>

                      <div className="wdx-code-main">
                        Audit.
                        <br />
                        Rank.
                        <br />
                        <span>Dominate.</span>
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
                  <strong>#1 Rank</strong>
                  <span>High-Intent Keywords</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>White-Hat</strong>
                  <span>Algorithm Proof SEO</span>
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
              <strong>#1</strong>
              <span>Page 1 Rankings</span>
            </div>

            <div className="wdx-stat">
              <strong>100%</strong>
              <span>White-Hat Strategy</span>
            </div>

            <div className="wdx-stat">
              <strong>Deep</strong>
              <span>Technical Audits</span>
            </div>

            <div className="wdx-stat">
              <strong>24/7</strong>
              <span>Live Rank Tracking</span>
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
                  More than just keywords.
                  <span>A compounding organic moat.</span>
                </h2>

                <p className="wdx-desc">
                  We don't chase short-lived algorithmic loopholes. We resolve
                  core technical crawlability roadblocks, target high-intent
                  commercial queries, build genuine domain authority, and convert
                  inbound visitors into loyal customers.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Technical Crawl Audits
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Core Web Vitals 95+
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Commercial Keyword Clusters
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Schema Markup & Snippets
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    High DA Editorial Backlinks
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Google Maps & Local SEO
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Engineered for
                  <span>search engine dominance.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>Crawl Efficiency</span>
                    <strong>Clean Sitemaps & Indexing</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Search Intent</span>
                    <strong>Exact Commercial Matching</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Page Performance</span>
                    <strong>Core Web Vitals Pass</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Domain Trust</span>
                    <strong>High Authority Backlinks</strong>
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
              <div className="wdx-kicker">SEO PILLARS</div>

              <h2 className="wdx-title">
                Comprehensive search execution.
                <span>Enduring organic visibility.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We combine technical precision, semantic content strategy, and
                ethical digital PR to secure sustainable rankings that survive updates.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-wrench-adjustable-circle"></i>
                </div>
                <h3>Technical SEO Audits</h3>
                <p>
                  Eliminating indexing bottlenecks, broken redirect chains,
                  canonical tags, duplicate content, and XML sitemap errors.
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
                <h3>Local SEO & Google Maps</h3>
                <p>
                  Ranking your business in the Google Local 3-Pack and Google Maps
                  to capture high-intent local phone calls and showroom visits.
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
                  <i className="bi bi-file-earmark-code"></i>
                </div>
                <h3>On-Page & Schema Markup</h3>
                <p>
                  Optimizing title tags, meta descriptions, internal link silos,
                  and injecting rich Schema JSON-LD for star ratings and FAQ snippets.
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
                  <i className="bi bi-link-45deg"></i>
                </div>
                <h3>High DA Backlink Building</h3>
                <p>
                  Earning contextual, editorial backlinks from real niche blogs,
                  industry publications, and digital PR publications.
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
                <h3>E-Commerce Store SEO</h3>
                <p>
                  Optimizing product taxonomy, category navigation, faceted search,
                  and out-of-stock management for WooCommerce, Shopify, and Magento.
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
                  <i className="bi bi-speedometer"></i>
                </div>
                <h3>Speed & Core Web Vitals</h3>
                <p>
                  Optimizing Largest Contentful Paint (LCP), Cumulative Layout Shift
                  (CLS), and Interaction to Next Paint (INP) for top search signals.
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
              <div className="wdx-kicker">SEO INTELLIGENCE TOOLS</div>

              <h2 className="wdx-title">
                Industry-standard analytics
                <span>for data-driven rank.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We monitor rankings, analyze competitor gaps, and inspect indexation
                using premier enterprise SEO software.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-google"></i>
              <strong>Search Console</strong>
              <span>Indexation & Queries</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-bar-chart-line"></i>
              <strong>Ahrefs</strong>
              <span>Backlinks & Keyword Gaps</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-search"></i>
              <strong>SEMrush</strong>
              <span>Competitor Benchmarking</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-bug"></i>
              <strong>Screaming Frog</strong>
              <span>Technical Site Crawling</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-graph-up-arrow"></i>
              <strong>Google Analytics 4</strong>
              <span>Organic Traffic Conversions</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-speedometer2"></i>
              <strong>PageSpeed Insights</strong>
              <span>Core Web Vitals Audit</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-geo"></i>
              <strong>Google Business</strong>
              <span>Maps & Local 3-Pack</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-code-slash"></i>
              <strong>Schema Validator</strong>
              <span>Structured Data Markup</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">OUR RANKING FRAMEWORK</div>

            <h2 className="wdx-title">
              From technical audit to
              <span>Google Page 1 dominance.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>100+ Point Technical Site Audit</h3>
                <p>
                  We perform a full-site crawl to uncover indexation barriers,
                  broken redirects, server response lags, and schema errors.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Commercial Keyword Clustering</h3>
                <p>
                  We identify high-intent, high-volume search queries that your
                  highest-paying customers use right before making purchasing decisions.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>On-Page Optimization & Schema Injection</h3>
                <p>
                  We refine metadata, reorganize heading hierarchies, optimize
                  images, and inject structured data to unlock Google rich snippets.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>Authoritative White-Hat Link Building</h3>
                <p>
                  We acquire editorial backlinks from relevant, trusted websites
                  with authentic traffic, building immense domain authority.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Continuous Rank Tracking & CRO</h3>
                <p>
                  We monitor keyword fluctuations, protect against algorithm
                  shifts, and optimize conversion pathways to maximize organic leads.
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
            <div className="wdx-kicker">SEO PACKAGES</div>

            <h2 className="wdx-title">
              Predictable packages.
              <span>Compounding organic growth.</span>
            </h2>

            <p className="wdx-desc">
              All packages include white-hat compliance, full technical fixes,
              transparent backlink reporting, and live ranking dashboards.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">LOCAL</div>
                <h3>Local Search SEO</h3>
                <p>
                  Perfect for local clinics, legal firms, service agencies, and
                  stores capturing regional customers.
                </p>

                <div className="wdx-price">
                  ₹12,999
                  <small>/ month</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Google Business Profile optimization</li>
                  <li><i className="bi bi-check2"></i>Local 3-Pack rank tracking</li>
                  <li><i className="bi bi-check2"></i>Up to 10 localized target keywords</li>
                  <li><i className="bi bi-check2"></i>On-page technical fixes</li>
                  <li><i className="bi bi-check2"></i>Monthly performance report</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Local SEO
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>National Growth SEO</h3>
                <p>
                  Comprehensive campaign for brands and e-commerce companies
                  demanding nation-wide Google Page 1 rankings.
                </p>

                <div className="wdx-price">
                  ₹24,999
                  <small>/ month</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Up to 30 High-Intent Target Keywords</li>
                  <li><i className="bi bi-check2"></i>Full 100+ point technical audit resolution</li>
                  <li><i className="bi bi-check2"></i>High DA editorial contextual backlinks</li>
                  <li><i className="bi bi-check2"></i>Core Web Vitals speed optimization</li>
                  <li><i className="bi bi-check2"></i>Schema structured data markup</li>
                  <li><i className="bi bi-check2"></i>Bi-weekly ranking & conversion reports</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Growth SEO
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">ENTERPRISE</div>
                <h3>Enterprise Authority</h3>
                <p>
                  Aggressive search domination for large e-commerce platforms,
                  SaaS products, and competitive corporate sectors.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Unlimited keyword cluster tracking</li>
                  <li><i className="bi bi-check2"></i>Multi-region / international SEO</li>
                  <li><i className="bi bi-check2"></i>Aggressive digital PR & DA 70+ links</li>
                  <li><i className="bi bi-check2"></i>Dedicated senior SEO strategist</li>
                  <li><i className="bi bi-check2"></i>Weekly executive strategy calls</li>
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
                <i className="bi bi-file-earmark-check"></i>
                <h4>Technical Audit Report</h4>
                <p>
                  Comprehensive diagnostic checklist with step-by-step developer
                  recommendations and executed fixes.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-diagram-3"></i>
                <h4>Keyword Cluster Map</h4>
                <p>
                  Organized keyword architecture categorized by search volume,
                  keyword difficulty, and commercial buyer intent.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-link-45deg"></i>
                <h4>Backlink Verification</h4>
                <p>
                  Transparent monthly spreadsheet listing every acquired editorial
                  backlink, anchor text, and Domain Authority.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-graph-up"></i>
                <h4>Live Rank Dashboard</h4>
                <p>
                  24/7 client portal displaying daily keyword movements, organic
                  impression curves, and lead conversions.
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
                Have questions about timelines, white-hat link building, or local
                rankings? Here are answers to common questions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="seoFaq">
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

      <EnquiryForm kind="service" topic="SEO Services" heading="Enquire about SEO" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Ready to conquer Google Page 1?
                  <span>Let’s audit your website.</span>
                </h2>

                <p>
                  Share your website URL and target keywords with us. We’ll
                  prepare a complimentary 100+ point technical SEO diagnostic audit.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Get Free SEO Audit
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

export default SEOServices;
