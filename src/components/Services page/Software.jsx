import React, { useState } from "react";
import "./Software.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "Why should we build custom software instead of buying off-the-shelf SaaS?",
    answer:
      "Off-the-shelf software charges recurring monthly per-user licensing fees and forces your business into generic templates. Custom software gives you complete intellectual property ownership, zero per-seat fees, and adapts 100% to your unique operational workflow.",
  },
  {
    question: "How do you ensure data security and multi-role user access?",
    answer:
      "We implement enterprise-grade Role-Based Access Control (RBAC), end-to-end data encryption (AES-256), multi-factor authentication (MFA), and secure SQL parameterized queries preventing data leaks.",
  },
  {
    question: "Can our new custom software connect with our existing third-party tools?",
    answer:
      "Yes. We specialize in building custom API middleware that integrates smoothly with accounting software (Tally, QuickBooks), payment gateways (Stripe, Razorpay), logistics APIs, and ERP databases.",
  },
  {
    question: "Who owns the code and database when development finishes?",
    answer:
      "You own 100% of the proprietary source code, database architecture, and intellectual property. We deploy directly to your private AWS, GCP, or cloud accounts.",
  },
  {
    question: "What level of post-launch maintenance and SLA support do you provide?",
    answer:
      "We offer dedicated Service Level Agreement (SLA) support plans covering 24/7 server uptime monitoring, security patches, database backups, and feature sprint additions.",
  },
];

function Software() {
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
                <span>Software Development</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA ENTERPRISE SOFTWARE LAB
              </div>

              <h1>
                Enterprise software that
                <span>powers operations.</span>
              </h1>

              <p className="wdx-hero-copy">
                We engineer resilient, scalable custom enterprise software,
                cloud ERPs, CRM platforms, and high-throughput microservices that
                automate complex business workflows and eliminate operational drag.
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
                      dezoratechnologies.com / cloud-cluster
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        CLOUD ARCHITECTURE / 09
                      </div>

                      <div className="wdx-code-main">
                        Build.
                        <br />
                        Automate.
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
                  <strong>99.99%</strong>
                  <span>Uptime SLA Standards</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>Docker & K8s</strong>
                  <span>Cloud Microservices</span>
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
              <strong>99.99%</strong>
              <span>Uptime Reliability</span>
            </div>

            <div className="wdx-stat">
              <strong>Micro</strong>
              <span>Service Architecture</span>
            </div>

            <div className="wdx-stat">
              <strong>100%</strong>
              <span>Clean Code Standards</span>
            </div>

            <div className="wdx-stat">
              <strong>Safe</strong>
              <span>Role-Based Security</span>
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
                  More than off-the-shelf tools.
                  <span>Tailored operational power.</span>
                </h2>

                <p className="wdx-desc">
                  Off-the-shelf software forces your business to adapt to its limitations.
                  We architect custom software platforms around your exact organizational
                  structures, multi-department permissions, and regulatory compliance needs.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Custom ERP & CRM Platforms
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Microservices Architecture
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Cloud Infrastructure (AWS/GCP)
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Role-Based Access Control
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    High-Throughput REST APIs
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Database Optimization
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Engineered for
                  <span>fault-tolerant scalability.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>System Availability</span>
                    <strong>99.99% Uptime SLA</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>API Performance</span>
                    <strong>Sub-50ms Microservices</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Data Governance</span>
                    <strong>RBAC & AES Encryption</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Deployment Speed</span>
                    <strong>Automated CI/CD Pipelines</strong>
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
              <div className="wdx-kicker">SOFTWARE SOLUTIONS</div>

              <h2 className="wdx-title">
                Custom engineering.
                <span>Built for your exact workflow.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We develop software that eliminates bottlenecks, integrates disjointed
                tools, and gives executives total visibility over operations.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-building-gear"></i>
                </div>
                <h3>Custom ERP Systems</h3>
                <p>
                  Unified central platforms linking manufacturing, inventory,
                  supply chain, billing, staff payroll, and accounts in real time.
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
                  <i className="bi bi-people"></i>
                </div>
                <h3>Custom CRM Platforms</h3>
                <p>
                  Tailored sales pipelines, automated client ticketing, lead
                  nurturing, and performance analytics built around your team.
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
                  <i className="bi bi-cloud-check"></i>
                </div>
                <h3>Multi-Tenant SaaS Products</h3>
                <p>
                  Commercial web application architectures with recurring subscription
                  billing, automated workspace provisioning, and team roles.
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
                  <i className="bi bi-hdd-network"></i>
                </div>
                <h3>API Microservices</h3>
                <p>
                  High-concurrency backend services connecting internal databases
                  with banks, payment processors, WhatsApp, and external software.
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
                  <i className="bi bi-robot"></i>
                </div>
                <h3>Workflow Automation Engines</h3>
                <p>
                  Automating repetitive manual data entry, PDF invoice generation,
                  scheduled emails, and multi-step approval workflows.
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
                <h3>Legacy System Modernization</h3>
                <p>
                  Migrating slow on-premise desktop databases and monolithic software
                  into modern, lightning-fast cloud web platforms.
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
              <div className="wdx-kicker">ENTERPRISE TECH STACK</div>

              <h2 className="wdx-title">
                Battle-tested software
                <span>foundations.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We select robust languages and cloud platforms that guarantee high
                data integrity, sub-second latency, and horizontal scalability.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-code-slash"></i>
              <strong>Node.js & Express</strong>
              <span>High-Throughput APIs</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-terminal"></i>
              <strong>Python / Django</strong>
              <span>Data & Automation Logic</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-window"></i>
              <strong>React & Next.js</strong>
              <span>Interactive Dashboards</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-database"></i>
              <strong>PostgreSQL & MySQL</strong>
              <span>ACID Relational Data</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-box-seam"></i>
              <strong>Docker</strong>
              <span>Containerized Services</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-clouds"></i>
              <strong>AWS Cloud</strong>
              <span>EC2, S3, RDS & Lambda</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-shield-check"></i>
              <strong>JWT & OAuth 2.0</strong>
              <span>Enterprise Auth Security</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-diagram-3"></i>
              <strong>Redis Cache</strong>
              <span>Sub-millisecond Speed</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">ENGINEERING METHODOLOGY</div>

            <h2 className="wdx-title">
              From requirement gathering to
              <span>continuous cloud deployment.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>System Discovery & Architecture</h3>
                <p>
                  We document user stories, security compliance guidelines, database
                  schemas, and system throughput expectations.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Database Schema & API Contracts</h3>
                <p>
                  We establish strict normalized relational schemas, data indexes,
                  and OpenAPI specifications for seamless frontend integration.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>Agile Sprint Engineering</h3>
                <p>
                  We develop in transparent two-week sprints with staging demo
                  deployments, allowing your team to test features continuously.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>Security, Stress & Load Testing</h3>
                <p>
                  We simulate concurrent user spikes, verify role permission boundaries,
                  and test SQL injection and CSRF resilience.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Production Deployment & Staff Onboarding</h3>
                <p>
                  We orchestrate zero-downtime cloud CI/CD releases, configure
                  automated daily backups, and train your staff on portal workflows.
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
            <div className="wdx-kicker">SOFTWARE TIERS</div>

            <h2 className="wdx-title">
              Clear milestone stages.
              <span>Permanent software ownership.</span>
            </h2>

            <p className="wdx-desc">
              All projects include full source code ownership, zero monthly user
              seat charges, and comprehensive technical documentation.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>Workflow Automation Tool</h3>
                <p>
                  Ideal for businesses needing a specific internal portal,
                  inventory tracker, or billing automation platform.
                </p>

                <div className="wdx-price">
                  ₹49,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Custom web-based interface</li>
                  <li><i className="bi bi-check2"></i>PostgreSQL or MySQL database</li>
                  <li><i className="bi bi-check2"></i>Role-based authentication</li>
                  <li><i className="bi bi-check2"></i>Excel/PDF automated exports</li>
                  <li><i className="bi bi-check2"></i>Cloud hosting setup included</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Automation Tool
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Business Core Platform</h3>
                <p>
                  Complete custom ERP or CRM platform engineered for multi-department
                  management, invoicing, and reporting.
                </p>

                <div className="wdx-price">
                  ₹99,999
                  <small>starting</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Complete multi-department ERP/CRM</li>
                  <li><i className="bi bi-check2"></i>Multi-tier permissions (Admin, Staff, Client)</li>
                  <li><i className="bi bi-check2"></i>Automated payment & billing gateways</li>
                  <li><i className="bi bi-check2"></i>Third-party API & webhook integrations</li>
                  <li><i className="bi bi-check2"></i>Full source code transfer to GitHub</li>
                  <li><i className="bi bi-check2"></i>3 Months dedicated maintenance support</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Core Platform
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">ENTERPRISE</div>
                <h3>Enterprise Cloud Suite</h3>
                <p>
                  Large-scale multi-tenant SaaS products, distributed microservices,
                  and mission-critical business architectures.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>Multi-tenant SaaS cloud architecture</li>
                  <li><i className="bi bi-check2"></i>Docker & Kubernetes microservices</li>
                  <li><i className="bi bi-check2"></i>High-availability 99.99% uptime SLA</li>
                  <li><i className="bi bi-check2"></i>Dedicated full-stack engineering squad</li>
                  <li><i className="bi bi-check2"></i>Ongoing CI/CD maintenance contract</li>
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
                <i className="bi bi-code-slash"></i>
                <h4>Source Code Repository</h4>
                <p>
                  Clean, modular, and fully commented codebase delivered directly
                  to your organization's private GitHub or GitLab.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-server"></i>
                <h4>Production Cloud Setup</h4>
                <p>
                  Containerized AWS or GCP environment with automated backups,
                  SSL certificates, and environment secret management.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-file-earmark-lock2"></i>
                <h4>Security & RBAC Roles</h4>
                <p>
                  Granular permission control allowing admins to govern exactly
                  which screens and records staff members can view or modify.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-book"></i>
                <h4>Technical Documentation</h4>
                <p>
                  Comprehensive API documentation, database entity relationship
                  diagrams, and staff training video manuals.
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
                Have questions about custom software, cloud scaling, or licensing?
                Here are answers to frequently asked questions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="softwareFaq">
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

      <EnquiryForm kind="service" topic="Custom Software" heading="Enquire about custom software" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Ready to automate your enterprise?
                  <span>Let’s build your custom software.</span>
                </h2>

                <p>
                  Tell us about your team size, operational challenges, and desired
                  features. We’ll architect an engineering proposal for you.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Start Software Project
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

export default Software;
