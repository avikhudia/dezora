import React, { useState } from 'react';
import { trackLead } from "../analytics";
import "./Form.css";
import "./EnquiryForm.css";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const toggleCourse = (course) => {
    setSelectedCourses((prev) =>
      prev.includes(course)
        ? prev.filter((item) => item !== course)
        : [...prev, course]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: formData.message,
          services: selectedServices,
          courses: selectedCourses,
          website: honeypot,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The message could not be sent.");
      trackLead("contact");
      setIsSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="dzform-section" id="contact-form">

      {/* Decorative Background */}
      <div className="dzform-grid"></div>
      <div className="dzform-orb dzform-orb-one"></div>
      <div className="dzform-orb dzform-orb-two"></div>

      <div className="container position-relative">
        <div className="row g-4 g-xl-5 align-items-stretch">
          {/* =================================================
               LEFT CONTENT
          ================================================== */}
          <div className="col-lg-5">
            <div className="dzform-intro">
              {/* Kicker */}
              <div className="dzform-kicker">
                <span className="dzform-kicker-line"></span>
                CONTACT DEZORA TECHNOLOGIES
              </div>

              {/* Heading */}
              <h2>
                Let's Build Your
                <span> Digital Success.</span>
              </h2>

              <p className="dzform-intro-text">
                Looking for website development, SEO, digital marketing,
                branding, or software solutions? Share your project and
                our experts will help you grow your business.
              </p>

              {/* =========================================
                   AVAILABILITY VISUAL
              ========================================== */}
              <div className="dzform-availability">
                {/* animated rings */}
                <div className="dzform-ring dzform-ring-one"></div>
                <div className="dzform-ring dzform-ring-two"></div>

                {/* center */}
                <div className="dzform-availability-core p-2">
                  <span className="dzform-live-dot"></span>
                  <strong>
                    Ready for
                    <br />
                    your next project
                  </strong>
                </div>

                {/* floating labels */}
                <div className="dzform-float-tag dzform-tag-one">
                  <i className="bi bi-code-slash"></i>
                  Web Dev
                </div>

                <div className="dzform-float-tag dzform-tag-two">
                  <i className="bi bi-graph-up-arrow"></i>
                  SEO
                </div>

                <div className="dzform-float-tag dzform-tag-three">
                  <i className="bi bi-palette2"></i>
                  Branding
                </div>

                <div className="dzform-float-tag dzform-tag-four">
                  <i className="bi bi-megaphone"></i>
                  Marketing
                </div>
              </div>

              {/* Bottom Trust */}
              <div className="dzform-trust">
                <div className="dzform-trust-icon">
                  <i className="bi bi-shield-check"></i>
                </div>

                <div>
                  <small>100% CONFIDENTIAL</small>
                  <strong>Secure consultation with no spam.</strong>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
               RIGHT FORM
          ================================================== */}
          <div className="col-lg-7">
            <div className="dzform-card">
              {/* Card Header */}
              <div className="dzform-card-header">
                <div>
                  <span>CONTACT DEZORA TECHNOLOGIES</span>
                  <h3>Let's Discuss Your Project or Course.</h3>
                </div>

                <div className="dzform-header-mark">DZ</div>
              </div>

              {/* FORM */}
              <form
                className="dzform-main"
                id="dezoraContactForm"
                onSubmit={handleSubmit}
                noValidate
              >
                <label className="dz-enquiry-honeypot" htmlFor="dzWebsite">Website</label>
                <input
                  className="dz-enquiry-honeypot"
                  id="dzWebsite"
                  name="website"
                  value={honeypot}
                  onChange={(event) => setHoneypot(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
                {/* Name + Email */}
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="dzform-field">
                      <input
                        type="text"
                        id="dzName"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder=" "
                        required
                      />
                      <label htmlFor="dzName">Your name</label>
                      <span className="dzform-field-icon">
                        <i className="bi bi-person"></i>
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="dzform-field">
                      <input
                        type="email"
                        id="dzEmail"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder=" "
                        required
                      />
                      <label htmlFor="dzEmail">Email address</label>
                      <span className="dzform-field-icon">
                        <i className="bi bi-envelope"></i>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Phone + Company */}
                <div className="row g-3 mt-1">
                  <div className="col-md-6">
                    <div className="dzform-field">
                      <input
                        type="tel"
                        id="dzPhone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder=" "
                      />
                      <label htmlFor="dzPhone">Phone number</label>
                      <span className="dzform-field-icon">
                        <i className="bi bi-telephone"></i>
                      </span>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="dzform-field">
                      <input
                        type="text"
                        id="dzCompany"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder=" "
                      />
                      <label htmlFor="dzCompany">Company / Brand</label>
                      <span className="dzform-field-icon">
                        <i className="bi bi-building"></i>
                      </span>
                    </div>
                  </div>
                </div>

                {/* =====================================
                     SERVICE SELECTION
                ====================================== */}
                <div className="dzform-group-block">
                  <div className="dzform-group-title">
                    <span>01</span>
                    <div>
                      <strong>Select Required Service</strong>
                      <small>Choose one or more services</small>
                    </div>
                  </div>

                  <div className="dzform-service-options">
                    {[
                      { label: "Website Development", icon: "bi-code-slash" },
                      { label: "Web Design", icon: "bi-window" },
                      { label: "UI/UX Design", icon: "bi-columns-gap" },
                      { label: "Software Development", icon: "bi-window-stack" },
                      { label: "App Development", icon: "bi-phone" },
                      { label: "SEO Services", icon: "bi-search" },
                      { label: "Google Ads", icon: "bi-badge-ad" },
                      { label: "Social Media Marketing", icon: "bi-instagram" },
                      { label: "Graphic Design", icon: "bi-palette2" },
                      { label: "Video Editing", icon: "bi-camera-video" },
                      { label: "Branding", icon: "bi-stars" },
                    ].map((service) => (
                      <label
                        className="dzform-choice"
                        key={service.label}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleService(service.label);
                        }}
                      >
                        <input
                          type="checkbox"
                          name="services[]"
                          value={service.label}
                          checked={selectedServices.includes(service.label)}
                          readOnly
                        />
                        <span>
                          <i className={`bi ${service.icon}`}></i>
                          {service.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* =====================================
                     COURSE SELECTION
                ====================================== */}
                <div className="dzform-group-block">
                  <div className="dzform-group-title">
                    <span>02</span>
                    <div>
                      <strong>Select Training Course</strong>
                      <small>Choose your preferred course</small>
                    </div>
                  </div>

                  <div className="dzform-service-options">
                    {[
                      { label: "Basic Computer", icon: "bi-pc-display" },
                      { label: "Web Development", icon: "bi-code-slash" },
                      { label: "Digital Marketing", icon: "bi-graph-up-arrow" },
                      { label: "Graphic Design", icon: "bi-palette2" },
                      { label: "Video Editing", icon: "bi-camera-video" },
                      { label: "UI/UX Designing", icon: "bi-columns-gap" },
                      { label: "App Development", icon: "bi-phone" },
                      { label: "Typing Course", icon: "bi-keyboard" },
                      { label: "MS Office", icon: "bi-file-earmark-word" },
                      { label: "Advanced Excel", icon: "bi-file-earmark-excel" },
                      { label: "AI Tools", icon: "bi-cpu" },
                    ].map((course) => (
                      <label
                        className="dzform-choice"
                        key={course.label}
                        onClick={(e) => {
                          e.preventDefault();
                          toggleCourse(course.label);
                        }}
                      >
                        <input
                          type="checkbox"
                          name="courses[]"
                          value={course.label}
                          checked={selectedCourses.includes(course.label)}
                          readOnly
                        />
                        <span>
                          <i className={`bi ${course.icon}`}></i>
                          {course.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* =====================================
                     MESSAGE
                ====================================== */}
                <div className="dzform-message-field">
                  <textarea
                    id="dzMessage"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder=" "
                    required
                  ></textarea>
                  <label htmlFor="dzMessage">
                    Describe your project, service requirement, or course enquiry...
                  </label>
                  <span className="dzform-message-icon">
                    <i className="bi bi-chat-left-text"></i>
                  </span>
                </div>

                {/* =====================================
                     SUBMIT AREA
                ====================================== */}
                {error && (
                  <p className="dz-enquiry-error" role="alert">{error}</p>
                )}

                <div className="dzform-submit-area">
                  <div className="dzform-submit-note">
                    <i className="bi bi-clock"></i>
                    <span>Free consultation with a quick response.</span>
                  </div>

                  <button
                    type="submit"
                    className="dzform-submit-btn"
                    disabled={isSubmitting}
                  >
                    <span className="dzform-btn-text">
                      {isSubmitting ? "Sending..." : "Send Request"}
                    </span>
                    <span className="dzform-btn-icon">
                      <i className="bi bi-arrow-up-right"></i>
                    </span>
                  </button>
                </div>

                {/* Success Message */}
                <div
                  className={`dzform-success ${isSubmitted ? "show" : ""}`}
                  id="dzFormSuccess"
                >
                  <span>
                    <i className="bi bi-check-lg"></i>
                  </span>
                  <div>
                    <strong>Enquiry Submitted Successfully!</strong>
                    <small>
                      Thank you for contacting Dezora Technologies. Our team will reach out to you within 24 hours.
                    </small>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Form;