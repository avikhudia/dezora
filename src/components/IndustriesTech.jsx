import React from "react";
import { Link } from "react-router-dom";
import "./IndustriesTech.css";

const industries = [
  "Restaurants & Cafes",
  "Clinics & Healthcare",
  "Education & Coaching",
  "Real Estate",
  "E-commerce & Retail",
  "Travel & Immigration",
  "Insurance & Finance",
  "Salons & Local Services",
];

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "WordPress",
  "Shopify",
  "Flutter",
  "Figma",
  "Google Ads",
  "Meta Ads",
  "SEO",
  "Google Analytics",
  "WhatsApp Business",
];

const process = [
  {
    step: "01",
    title: "Free consultation",
    text: "We understand your business, goals and budget before quoting anything.",
  },
  {
    step: "02",
    title: "Written scope & price",
    text: "Pages, features, timeline and payment milestones, all in writing.",
  },
  {
    step: "03",
    title: "Design & build",
    text: "You review a live preview on phone and desktop as work progresses.",
  },
  {
    step: "04",
    title: "Launch & support",
    text: "Testing, go-live, handover and support after launch.",
  },
];

export default function IndustriesTech() {
  return (
    <section className="dz-indtech" aria-labelledby="dz-indtech-title">
      <div className="container">
        <div className="dz-indtech-head">
          <p className="dz-indtech-kicker">Industries & Technology</p>
          <h2 id="dz-indtech-title">Built for your industry, with tools that last</h2>
          <p>
            From a local clinic in Punjab to a growing business in the USA, UK,
            Canada or Australia, we build fast, mobile-first websites and
            marketing systems around how your customers actually buy.
          </p>
        </div>

        <ul className="dz-indtech-chips" aria-label="Industries we serve">
          {industries.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="dz-indtech-tech" aria-label="Technologies we work with">
          {technologies.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="dz-indtech-process">
          {process.map((item) => (
            <article key={item.step} className="dz-indtech-step">
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="dz-indtech-cta">
          <Link to="/projects" className="dz-indtech-btn">See Our Projects</Link>
          <Link to="/contact" className="dz-indtech-btn dz-indtech-btn-light">
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
