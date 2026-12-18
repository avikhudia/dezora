import React from "react";
import { Link } from "react-router-dom";

import "./OurSolution.css";

const DztSuccessSection = () => {
  return (
    <section className="dzt-success-section">
      <div className="dzt-bg-grid"></div>
      <div className="dzt-glow dzt-glow-1"></div>
      <div className="dzt-glow dzt-glow-2"></div>

      <div className="container position-relative">
  <div className="row align-items-center g-5 g-xl-6">
    <div className="col-lg-6">
      <div className="dzt-visual-wrap">

        <div className="dzt-floating-pill">
          <span className="dzt-status-dot"></span>
          COMPLETE DIGITAL SOLUTIONS
        </div>

        <div className="dzt-ecosystem-card">

          <div className="dzt-card-top">
            <div>
              <span className="dzt-micro-label">
                DEZORA TECHNOLOGIES
              </span>

              <h3>Digital Growth Hub</h3>
            </div>

            <div className="dzt-top-icon">
              <i className="bi bi-stars"></i>
            </div>
          </div>

          <div className="dzt-orbit-stage">

            <div className="dzt-orbit dzt-orbit-lg">
              <span className="dzt-orbit-dot"></span>
            </div>

            <div className="dzt-orbit dzt-orbit-sm">
              <span className="dzt-orbit-dot"></span>
            </div>

            <div className="dzt-center-core">
              <div className="dzt-core-ring"></div>
              <div className="dzt-core-logo">DZ</div>
              <small>CREATE • GROW</small>
            </div>

            <div className="dzt-service-chip dzt-chip-1">
              <span>
                <i className="bi bi-code-slash"></i>
              </span>

              <div>
                <small>DEVELOP</small>
                <strong>Web Development</strong>
              </div>
            </div>

            <div className="dzt-service-chip dzt-chip-2">
              <span>
                <i className="bi bi-graph-up-arrow"></i>
              </span>

              <div>
                <small>OPTIMIZE</small>
                <strong>SEO & Marketing</strong>
              </div>
            </div>

            <div className="dzt-service-chip dzt-chip-3">
              <span>
                <i className="bi bi-palette2"></i>
              </span>

              <div>
                <small>CREATE</small>
                <strong>Branding</strong>
              </div>
            </div>

            <div className="dzt-service-chip dzt-chip-4">
              <span>
                <i className="bi bi-laptop"></i>
              </span>

              <div>
                <small>BUILD</small>
                <strong>Software</strong>
              </div>
            </div>

          </div>

          <div className="dzt-analytics-row">

            <div className="dzt-analytics-item">
              <span className="dzt-analytics-icon">
                <i className="bi bi-lightning-charge"></i>
              </span>

              <div>
                <strong>Fast</strong>
                <small>Delivery</small>
              </div>
            </div>

            <div className="dzt-divider"></div>

            <div className="dzt-analytics-item">
              <span className="dzt-analytics-icon">
                <i className="bi bi-award"></i>
              </span>

              <div>
                <strong>Quality</strong>
                <small>Solutions</small>
              </div>
            </div>

            <div className="dzt-divider"></div>

            <div className="dzt-analytics-item">
              <span className="dzt-analytics-icon">
                <i className="bi bi-people"></i>
              </span>

              <div>
                <strong>Trusted</strong>
                <small>Support</small>
              </div>
            </div>

          </div>

        </div>

        <div className="dzt-floating-project">
          <div className="dzt-project-icon">
            <i className="bi bi-check2"></i>
          </div>

          <div>
            <small>READY TO START</small>
            <strong>Your Business Project</strong>
          </div>
        </div>

        <div className="dzt-side-badge">
          <strong>5+</strong>

          <span>
            Years of
            <br />
            Experience
          </span>
        </div>

      </div>
    </div>

    <div className="col-lg-6">

      <div className="dzt-content">

        <div className="dzt-eyebrow">
          <span className="dzt-eyebrow-line"></span>
          WHY DEZORA TECHNOLOGIES
        </div>

        <h2 className="dzt-title">
          Complete <span>Digital Solutions</span>
          for Business Growth.
        </h2>

        <p className="dzt-description">
          Dezora Technologies helps businesses grow with professional
          Website Development, Software Development, SEO,
          Google Ads, Digital Marketing, Branding,
          Graphic Design and Video Editing services.
          We build modern digital solutions that increase
          visibility, generate leads and strengthen your brand.
        </p>

        <div className="dzt-feature-list">

          <div className="dzt-feature-item">
            <span className="dzt-check">
              <i className="bi bi-check-lg"></i>
            </span>

            <div>
              <strong>Website Development</strong>

              <small>
                Responsive, fast and SEO-friendly business websites.
              </small>
            </div>
          </div>

          <div className="dzt-feature-item">
            <span className="dzt-check">
              <i className="bi bi-check-lg"></i>
            </span>

            <div>
              <strong>SEO & Digital Marketing</strong>

              <small>
                Improve Google rankings, traffic and quality leads.
              </small>
            </div>
          </div>

          <div className="dzt-feature-item">
            <span className="dzt-check">
              <i className="bi bi-check-lg"></i>
            </span>

            <div>
              <strong>Branding & Graphic Design</strong>

              <small>
                Creative branding that makes your business stand out.
              </small>
            </div>
          </div>

          <div className="dzt-feature-item">
            <span className="dzt-check">
              <i className="bi bi-check-lg"></i>
            </span>

            <div>
              <strong>Software Development</strong>

              <small>
                Custom software solutions designed for your business.
              </small>
            </div>
          </div>

        </div>

        <div className="dzt-bottom-card">

          <div className="dzt-number-block">
            <span className="dzt-number">360°</span>

            <p>
              Complete Digital
              <br />
              Business Solutions
            </p>
          </div>

          <div className="dzt-bottom-line"></div>

          <div className="dzt-action-block">

            <div className="dzt-action-text">
              <small>START YOUR PROJECT</small>

              <strong>Let's Build Something Amazing.</strong>
            </div>

            <Link
              to="/contact"
              className="dzt-circle-btn"
              aria-label="Contact Dezora Technologies"
            >
              <i className="bi bi-arrow-up-right"></i>
            </Link>

          </div>

        </div>

      </div>

    </div>
  </div>
</div>
    </section>
  );
};

export default DztSuccessSection;