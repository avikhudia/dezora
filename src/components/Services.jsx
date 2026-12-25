import React from 'react';
import { Link } from 'react-router-dom';
import "./Services.css"

const Services = () => {
  return (
    <section className="dzsvc-section" id="services">

      {/* Background Decorations */}
      <div className="dzsvc-grid"></div>
      <div className="dzsvc-glow dzsvc-glow-one"></div>
      <div className="dzsvc-glow dzsvc-glow-two"></div>

      <div className="container position-relative">

        {/* =================================================
             TOP INTRO
        ================================================== */}
       <div className="dzsvc-heading">

  <div className="row align-items-end g-4">

    <div className="col-lg-7">

      <div className="dzsvc-kicker">
        <span></span>
        DEZORA TECHNOLOGIES
      </div>

      <h2>
        Our <span>Services</span>
      </h2>

    </div>

    <div className="col-lg-5">

      <div className="dzsvc-heading-side">

        <p>
          Everything your business needs to be found, trusted and chosen online.
        </p>

        <div className="dzsvc-heading-status">
          <span></span>
          WEB • SEO • SOFTWARE
        </div>

      </div>

    </div>

  </div>

</div>


        {/* =================================================
             TOP CAPABILITY TICKER
        ================================================== */}
        

        {/* =================================================
             SERVICES GRID
        ================================================== */}
        <div className="row g-4 dzsvc-grid-row">


          {/* =============================================
               01 DIGITAL MARKETING
          ============================================== */}
          <div className="col-xl-4 col-md-6">

  <article className="dzsvc-card">

    <div className="dzsvc-card-top">

      <span className="dzsvc-number">
        01
      </span>

      <span className="dzsvc-category">
        GROWTH
      </span>

    </div>

    <div className="dzsvc-icon-box">

      <i className="bi bi-graph-up-arrow"></i>

      <span className="dzsvc-icon-line"></span>

    </div>

    <div className="dzsvc-card-content">

      <h3>
        Digital <span>Marketing</span>
      </h3>

      <p>
        Boost your business with SEO, Google Ads, social media, and
        result-driven digital marketing.
      </p>

    </div>

    <div className="dzsvc-tags">
      <span>SEO</span>
      <span>Google Ads</span>
      <span>SMM</span>
      <span>Google Business Profile</span>
    </div>

    <Link to="/services/digital-marketing" className="dzsvc-link" aria-label="Explore Digital Marketing service">

      <span>Explore Service</span>

      <i className="bi bi-arrow-up-right"></i>

    </Link>

    <div className="dzsvc-corner-code">
      DM
    </div>

  </article>

</div>

          {/* =============================================
               02 IT SERVICES
          ============================================== */}
          <div className="col-xl-4 col-md-6">

  <article className="dzsvc-card">

    <div className="dzsvc-card-top">

      <span className="dzsvc-number">
        02
      </span>

      <span className="dzsvc-category">
        DEVELOPMENT
      </span>

    </div>

    <div className="dzsvc-icon-box">

      <i className="bi bi-code-slash"></i>

      <span className="dzsvc-icon-line"></span>

    </div>

    <div className="dzsvc-card-content">

      <h3>
        Web <span>Development</span>
      </h3>

      <p>
        Custom, responsive, and SEO-friendly websites built for
        speed, performance, and business growth.
      </p>

    </div>

    <div className="dzsvc-tags">
      <span>React</span>
      <span>WordPress</span>
      <span>E-Commerce</span>
      <span>SEO</span>
    </div>

    <Link to="/services/web-development" className="dzsvc-link" aria-label="Explore Web Development service">

      <span>Explore Service</span>

      <i className="bi bi-arrow-up-right"></i>

    </Link>

    <div className="dzsvc-corner-code">
      WD
    </div>

  </article>

</div>


          {/* =============================================
               03 SOFTWARE DEVELOPMENT
          ============================================== */}
          <div className="col-xl-4 col-md-6">

  <article className="dzsvc-card">

    <div className="dzsvc-card-top">

      <span className="dzsvc-number">
        03
      </span>

      <span className="dzsvc-category">
        ENGINEERING
      </span>

    </div>

    <div className="dzsvc-icon-box">

      <i className="bi bi-braces-asterisk"></i>

      <span className="dzsvc-icon-line"></span>

    </div>

    <div className="dzsvc-card-content">

      <h3>
        Software <span>Development</span>
      </h3>

      <p>
        Custom software and web applications built for automation,
        scalability, and business efficiency.
      </p>

    </div>

    <div className="dzsvc-tags">
      <span>Custom</span>
      <span>Web Apps</span>
      <span>API</span>
      <span>Automation</span>
    </div>

    <Link to="/services/software" className="dzsvc-link" aria-label="Explore Software Development service">

      <span>Explore Service</span>

      <i className="bi bi-arrow-up-right"></i>

    </Link>

    <div className="dzsvc-corner-code">
      SD
    </div>

  </article>

</div>


          {/* =============================================
               04 WEB DEVELOPMENT
          ============================================== */}
         <div className="col-xl-4 col-md-6">

  <article className="dzsvc-card">

    <div className="dzsvc-card-top">

      <span className="dzsvc-number">
        04
      </span>

      <span className="dzsvc-category">
        DESIGN
      </span>

    </div>

    <div className="dzsvc-icon-box">

      <i className="bi bi-palette2"></i>

      <span className="dzsvc-icon-line"></span>

    </div>

    <div className="dzsvc-card-content">

      <h3>
        UI/UX <span>Design</span>
      </h3>

      <p>
        Modern, user-friendly designs that improve user experience
        and boost conversions.
      </p>

    </div>

    <div className="dzsvc-tags">
      <span>UI</span>
      <span>UX</span>
      <span>Figma</span>
      <span>Prototype</span>
    </div>

    <Link to="/services/ui-ux" className="dzsvc-link" aria-label="Explore UI/UX Design service">

      <span>Explore Service</span>

      <i className="bi bi-arrow-up-right"></i>

    </Link>

    <div className="dzsvc-corner-code">
      UX
    </div>

  </article>

</div>


          {/* =============================================
               05 TECH INSTITUTE — FEATURED
          ============================================== */}
          <div className="col-xl-4 col-md-6">

            <article className="dzsvc-card dzsvc-card-featured">

              {/* Featured Badge */}
              <div className="dzsvc-featured-badge">
                <span></span>
                DEZORA TECHNOLOGIES
              </div>


              <div className="dzsvc-card-top">

                <span className="dzsvc-number">
                  05
                </span>

                <span className="dzsvc-category">
                  EDUCATION
                </span>

              </div>


              <div className="dzsvc-icon-box">

                <i className="bi bi-mortarboard"></i>

                <span className="dzsvc-icon-line"></span>

              </div>


              <div className="dzsvc-card-content">

                <h3>
                  Tech{' '}
                  <span>Institute</span>
                </h3>

                <p>
                  Practical, skill-focused technology training
                  designed for students, beginners and learners
                  preparing for real digital opportunities.
                </p>

              </div>


              <div className="dzsvc-tags">
                <span>Web</span>
                <span>Design</span>
                <span>Marketing</span>
                <span>AI</span>
              </div>


              <Link to="/courses" className="dzsvc-link">

                <span>Explore Courses</span>

                <i className="bi bi-arrow-up-right"></i>

              </Link>


              {/* Animated Education Bars */}
              <div className="dzsvc-learning-bars">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>


              <div className="dzsvc-corner-code">
                EDU
              </div>

            </article>

          </div>


          {/* =============================================
               06 CUSTOM SOLUTIONS
          ============================================== */}
          <div className="col-xl-4 col-md-6">

            <article className="dzsvc-card dzsvc-card-cta">

              <div className="dzsvc-card-top">

                <span className="dzsvc-number">
                  06
                </span>

                <span className="dzsvc-category">
                  CUSTOM
                </span>

              </div>


              <div className="dzsvc-cta-visual">

                <div className="dzsvc-data-column">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="dzsvc-data-copy">

                  <small>
                   NEED A CUSTOM SOLUTION?
                  </small>

                  <strong>
                   Let's grow your business online.
                  </strong>

                </div>

              </div>


                <p>
  Get expert website development, SEO, digital marketing,
  software, and branding solutions tailored to your business.
</p>


              <Link to="/contact#contact-form" className="dzsvc-main-cta">

                <span>
                  Start a Conversation
                </span>

                <i className="bi bi-arrow-up-right"></i>

              </Link>

            </article>

          </div>

        </div>


        {/* =================================================
             BOTTOM SERVICE STRIP
        ================================================== */}
        <div className="dzsvc-bottom-strip">

  <div className="dzsvc-bottom-left">

    <div className="dzsvc-bottom-mark">
      DZ
    </div>

    <div>
      <small>
        READY TO GROW ONLINE?
      </small>

      <strong>
        Let's build your website and grow your business.
      </strong>
    </div>

  </div>

  <div className="dzsvc-bottom-meta">

    <span>
      <i className="bi bi-check2"></i>
      Web Development
    </span>

    <span>
      <i className="bi bi-check2"></i>
      SEO & Digital Marketing
    </span>

  </div>

  <Link to="/contact#contact-form" className="dzsvc-bottom-btn">

    Get Free Consultation

    <span>
      <i className="bi bi-arrow-right"></i>
    </span>

  </Link>

</div>

      </div>

    </section>
  );
};

export default Services;