import React from 'react';
import "./Contactmeet.css"

const Contactmeet = () => {
  return (
    <section className="dzcontact-section">

      {/* Background Decoration */}
      <div className="dzcontact-bg-grid"></div>
      <div className="dzcontact-glow dzcontact-glow-one"></div>
      <div className="dzcontact-glow dzcontact-glow-two"></div>

     <div className="container position-relative">

  {/* Top Heading */}
  <div className="dzcontact-heading">

    <div className="dzcontact-kicker">
      <span></span>
      CONTACT DEZORA TECHNOLOGIES
    </div>

    <div className="row align-items-end g-4">

      <div className="col-lg-7">
        <h1>
          Contact Dezora Technologies in Abohar
        </h1>
      </div>

      <div className="col-lg-5">
        <p>
          Have a website, marketing or course enquiry? Fill the form or call us and we will reply
          within one working day. Address: South Avenue, Street No. 5, Abohar, Punjab 152116.
          Phone and WhatsApp: +91 78378 78383. Email: info@dezoratechnologies.com.
          Office hours: Monday – Saturday.
        </p>
      </div>

    </div>
  </div>


  {/* Contact Cards */}
  <div className="row g-4 dzcontact-row">

    {/* ================= PHONE ================= */}
    <div className="col-lg-4 col-md-6">

      <article className="dzcontact-card">

        <div className="dzcontact-card-no">01</div>

        <div className="dzcontact-icon-wrap">
          <div className="dzcontact-icon-ring"></div>

          <div className="dzcontact-icon">
            <i className="bi bi-telephone"></i>
          </div>
        </div>

        <span className="dzcontact-label">
          CALL US
        </span>

        <h2>Talk to Our Experts</h2>

        <p>
          Get expert guidance for website development,
          software solutions, SEO, digital marketing,
          branding, or professional IT training.
        </p>

        <a href="tel:+917837878383" className="dzcontact-link">
          <span>+91 78378 78383</span>
          <i className="bi bi-arrow-up-right"></i>
        </a>

        <div className="dzcontact-status">
          <span></span>
          AVAILABLE MONDAY - SATURDAY
        </div>

      </article>

    </div>


    {/* ================= LOCATION ================= */}
    <div className="col-lg-4 col-md-6">

      <article className="dzcontact-card dzcontact-card-featured">

        <div className="dzcontact-featured-badge">
          <span></span>
          VISIT OUR OFFICE
        </div>

        <div className="dzcontact-card-no">02</div>

        <div className="dzcontact-icon-wrap">
          <div className="dzcontact-icon-ring"></div>

          <div className="dzcontact-icon">
            <i className="bi bi-geo-alt"></i>
          </div>
        </div>

        <span className="dzcontact-label">
          OFFICE LOCATION
        </span>

        <h2>Abohar, Punjab</h2>

        <p>
          South Avenue, Street No. 5, Abohar, Punjab - 152116.
          Visit Dezora Technologies for business consultation,
          web development, digital marketing, software solutions,
          and practical IT training.
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=South+Avenue,+Street+No.+5,+Abohar,+Punjab+152116"
          target="_blank"
          rel="noreferrer"
          className="dzcontact-link"
        >
          <span>Get Directions</span>
          <i className="bi bi-arrow-up-right"></i>
        </a>

        <div className="dzcontact-status">
          <span></span>
          ABOHAR • PUNJAB • INDIA
        </div>

      </article>

    </div>


    {/* ================= EMAIL ================= */}
    <div className="col-lg-4 col-md-12">

      <article className="dzcontact-card">

        <div className="dzcontact-card-no">03</div>

        <div className="dzcontact-icon-wrap">
          <div className="dzcontact-icon-ring"></div>

          <div className="dzcontact-icon">
            <i className="bi bi-envelope"></i>
          </div>
        </div>

        <span className="dzcontact-label">
          EMAIL SUPPORT
        </span>

        <h2>Send Us an Email</h2>

        <p>
          Send your project requirements, business enquiry,
          service request, or course enquiry and our team
          will contact you soon.
        </p>

        <a href="mailto:info@dezoratechnologies.com" className="dzcontact-link">
          <span>info@dezoratechnologies.com</span>
          <i className="bi bi-arrow-up-right"></i>
        </a>

        <div className="dzcontact-status">
          <span></span>
          RESPONSE WITHIN 24 HOURS
        </div>

      </article>

    </div>

  </div>


  {/* Bottom Strip */}
  {/* <div className="dzcontact-bottom">

    <div className="dzcontact-bottom-left">

      <div className="dzcontact-avatar-stack">
        <span>D</span>
        <span>Z</span>
        <span>+</span>
      </div>

      <div>
        <small>READY TO GROW YOUR BUSINESS?</small>
        <strong>Let's Create Something Amazing Together.</strong>
      </div>

    </div>

    <a href="#contact-form" className="dzcontact-main-btn">
      Get Free Consultation
      <span>
        <i className="bi bi-arrow-right"></i>
      </span>
    </a>

  </div> */}

</div>
    </section>
  );
};

export default Contactmeet;