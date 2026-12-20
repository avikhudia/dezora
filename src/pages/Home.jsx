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
import {
  BUSINESS_ADDRESS_DISPLAY,
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
} from "../siteContact";
import "./Home.css";

function Home() {
  return (
    <div style={{ animation: "fadeIn 0.5s ease-in-out" }}>
      <Hero />
      <Services />
      <section className="container dz-home-plain">
        <h2>Why Choose Dezora</h2>
        <ul>
          <li>Website, marketing and training under one roof</li>
          <li>Local team in Abohar, easy to meet and easy to reach</li>
          <li>Clear pricing and regular progress updates</li>
          <li>Real projects, not just theory</li>
          <li>250+ projects delivered, with practical training for students in Abohar</li>
        </ul>
        <p>
          <Link to="/courses">View all courses</Link>
        </p>
      </section>
      <Counter />
      <HowIt />
      <Before />
      <Course />
      <Expertise />
      <FandQ />
      <Testimonial />
      <LogoSlider />
      <section className="container dz-home-contact">
        <h2>Contact</h2>
        <p>
          Dezora Technologies, {BUSINESS_ADDRESS_DISPLAY}. Phone:{" "}
          <a href={BUSINESS_PHONE_TEL}>{BUSINESS_PHONE_DISPLAY}</a>. Email:{" "}
          <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>.
        </p>
        <p>
          <Link to="/contact" data-cta="Contact Dezora">Get a Free Website Consultation</Link>
        </p>
      </section>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}

export default Home;
