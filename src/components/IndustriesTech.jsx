import React from "react";
import { Link } from "react-router-dom";
import "./IndustriesTech.css";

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
    <section className="dz-indtech" aria-labelledby="dz-process-title">
      <div className="container">
        <div className="dz-indtech-head">
          <p className="dz-indtech-kicker">How We Work</p>
          <h2 id="dz-process-title">A clear process, from first call to launch</h2>
          <p>
            No surprises: you know the scope, price and timeline in writing
            before work starts, and you see a live preview as it is built.
          </p>
        </div>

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
          <Link to="/contact#contact-form" className="dz-indtech-btn dz-indtech-btn-light">
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
