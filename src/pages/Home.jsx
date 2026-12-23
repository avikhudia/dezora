import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Counter from "../components/Counter";
import Before from "../components/Before";
import Course from "../components/Course";
import Expertise from "../components/Expertise";
import LogoSlider from "../components/LogoSlider";
import HowIt from "../components/HowIt";
import Testimonial from "../components/Testimonial";
import ProjectsGrid from "../components/ProjectsGrid";
import FandQ from "../components/Fandq";
import {
  BUSINESS_ADDRESS_DISPLAY,
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
} from "../siteContact";
import "./Home.css";

function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <section className="dz-home-plain">
        <div className="container">
          <div className="dz-home-plain-card">
            <p className="dz-home-kicker">Why Dezora</p>
            <h2>Why Choose Dezora</h2>
            <ul>
              <li>Website, marketing and training under one roof</li>
              <li>Local team in Abohar, easy to meet and easy to reach</li>
              <li>Clear pricing and regular progress updates</li>
              <li>Real projects, not just theory</li>
              <li>Practical project-based training for students in Abohar</li>
              <li>Remote delivery for clients in the USA, UK, Canada, Australia and beyond</li>
            </ul>
            <p>
              <Link to="/courses" className="dz-home-text-link">View all courses in Abohar</Link>
              {" · "}
              <Link to="/international" className="dz-home-text-link">Web development for international clients</Link>
              {" · "}
              <Link to="/blog" className="dz-home-text-link">Read website and SEO guides</Link>
            </p>
          </div>
        </div>
      </section>
      <Counter />
      <HowIt />
      <Before />
      <ProjectsGrid />
      <Course />
      <Expertise />
      <FandQ />
      <Testimonial />
      <LogoSlider />
      <section className="dz-home-contact">
        <div className="container">
          <div className="dz-home-contact-card">
            <div className="dz-home-contact-copy">
              <p className="dz-home-kicker">Contact</p>
              <h2>Talk to Dezora Technologies</h2>
              <p>
                Dezora Technologies, {BUSINESS_ADDRESS_DISPLAY}. Phone:{" "}
                <a href={BUSINESS_PHONE_TEL}>{BUSINESS_PHONE_DISPLAY}</a>. Email:{" "}
                <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.
              </p>
            </div>
            <div className="dz-home-contact-actions">
              <a href={BUSINESS_PHONE_TEL} className="dz-home-cta">
                Call {BUSINESS_PHONE_DISPLAY}
              </a>
              <a href={`mailto:${BUSINESS_EMAIL}`} className="dz-home-cta dz-home-cta-secondary">
                Email {BUSINESS_EMAIL}
              </a>
              <Link to="/contact" className="dz-home-cta" data-cta="Contact Dezora">
                Get a Free Website Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
