import React, { useState } from "react";
import { trackLead } from "../analytics";
import "./Form.css";

const SERVICES = [
  "Website Development",
  "Web Design",
  "UI/UX Design",
  "Software Development",
  "App Development",
  "SEO Services",
  "Digital Marketing",
  "Google Ads",
  "Social Media Marketing",
  "Graphic Design",
  "Video Editing",
  "Branding",
];

const COURSES = [
  "Basic Computer",
  "Web Development",
  "Digital Marketing",
  "Graphic Design",
  "Video Editing",
  "UI/UX Designing",
  "App Development",
  "Typing Course",
  "MS Office",
  "Advanced Excel",
  "AI Tools",
];

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [selectedService, setSelectedService] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitted(false);

    if (!formData.name.trim()) {
      setError("Enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (!selectedService && !selectedCourse) {
      setError("Select a service or a training course.");
      return;
    }
    if (!formData.message.trim()) {
      setError("Enter your message.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          message: formData.message.trim(),
          services: selectedService ? [selectedService] : [],
          courses: selectedCourse ? [selectedCourse] : [],
          website: honeypot,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The message could not be sent.");
      trackLead("contact");
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", company: "", message: "" });
      setSelectedService("");
      setSelectedCourse("");
    } catch (requestError) {
      setError(requestError.message || "The message could not be sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="dzform-section" id="contact-form">
      <div className="dzform-grid"></div>
      <div className="dzform-orb dzform-orb-one"></div>
      <div className="dzform-orb dzform-orb-two"></div>

      <div className="container position-relative">
        <div className="row g-4 g-xl-5 align-items-stretch">
          <div className="col-lg-5">
            <div className="dzform-intro">
              <div className="dzform-kicker">
                <span className="dzform-kicker-line"></span>
                CONTACT DEZORA TECHNOLOGIES
              </div>

              <h2>
                Let's Build Your
                <span> Digital Success.</span>
              </h2>

              <p className="dzform-intro-text">
                Looking for website development, SEO, digital marketing,
                branding, or software solutions? Share your project and
                our experts will help you grow your business.
              </p>

              <div className="dzform-availability" aria-hidden="true">
                <div className="dzform-ring dzform-ring-one"></div>
                <div className="dzform-ring dzform-ring-two"></div>

                <div className="dzform-dot-track">
                  <span className="dzform-orbit-dot"></span>
                </div>

                <div className="dzform-availability-core p-2">
                  <span className="dzform-live-dot"></span>
                  <strong>
                    Ready for
                    <br />
                    your next project
                  </strong>
                </div>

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

          <div className="col-lg-7">
            <div className="dzform-card">
              <div className="dzform-card-header">
                <div>
                  <span>CONTACT DEZORA TECHNOLOGIES</span>
                  <h3>Let's Discuss Your Project or Course.</h3>
                </div>
                <div className="dzform-header-mark">DZ</div>
              </div>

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

                {/* Service + Course half-half */}
                <div className="dzform-select-row">
                  <div className="dzform-group-block">
                    <div className="dzform-group-title">
                      <span>01</span>
                      <div>
                        <strong>Select Required Service</strong>
                        <small>Choose the service you need</small>
                      </div>
                    </div>

                    <div className="dzform-select-wrap">
                      <select
                        id="dzService"
                        name="service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className={selectedService ? "is-filled" : ""}
                        aria-label="Select required service"
                      >
                        <option value="">Select a service</option>
                        {SERVICES.map((service) => (
                          <option key={service} value={service}>
                            {service}
                          </option>
                        ))}
                      </select>
                      <span className="dzform-select-chevron" aria-hidden="true"></span>
                    </div>
                  </div>

                  <div className="dzform-group-block">
                    <div className="dzform-group-title">
                      <span>02</span>
                      <div>
                        <strong>Select Training Course</strong>
                        <small>Choose your preferred course (optional)</small>
                      </div>
                    </div>

                    <div className="dzform-select-wrap">
                      <select
                        id="dzCourse"
                        name="course"
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                        className={selectedCourse ? "is-filled" : ""}
                        aria-label="Select training course"
                      >
                        <option value="">No training course</option>
                        {COURSES.map((course) => (
                          <option key={course} value={course}>
                            {course}
                          </option>
                        ))}
                      </select>
                      <span className="dzform-select-chevron" aria-hidden="true"></span>
                    </div>
                  </div>
                </div>

                {(selectedService || selectedCourse) && (
                  <p className="dzform-selected-summary">
                    Selected: <strong>{selectedService || "—"}</strong>
                    {selectedCourse && (
                      <>
                        {" "}· Course: <strong>{selectedCourse}</strong>
                      </>
                    )}
                  </p>
                )}

                <div className="dzform-message-field">
                  <textarea
                    id="dzMessage"
                    name="message"
                    rows="3"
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