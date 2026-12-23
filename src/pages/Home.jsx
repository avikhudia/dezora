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
import FandQ from "../components/Fandq";
import IndustriesTech from "../components/IndustriesTech";
import {
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  whatsAppLink,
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
      <Course />
      <Expertise />
      <FandQ />
      <Testimonial />
      <LogoSlider />
      <IndustriesTech />
      <section className="dz-home-inquiry">
        <div className="container">
          <div className="dz-home-inquiry-card">
            <div>
              <h2>Book a free demo or ask a question</h2>
              <p>Planning a website, course or marketing campaign? Call or WhatsApp us, or send a message from the contact page.</p>
            </div>
            <div className="dz-home-inquiry-actions">
              <a href={BUSINESS_PHONE_TEL} className="dz-home-cta">Call {BUSINESS_PHONE_DISPLAY}</a>
              <a href={whatsAppLink()} target="_blank" rel="noreferrer" className="dz-home-cta dz-home-cta-secondary">WhatsApp</a>
              <Link to="/contact" className="dz-home-cta">Contact Page</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
