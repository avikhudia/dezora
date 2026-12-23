import React from "react";
import { projects } from "../data/projects";
import "../components/Hero.css";
import "./Projects.css";

export default function Projects() {
  return (
    <div className="dz-projects-page">
      <section className="dz-projects-hero">
        <div className="container">
          <p className="dz-projects-kicker">Our Work</p>
          <h1>Projects we have built</h1>
          <p>
            Websites, apps, branding and marketing work by Dezora Technologies
            for businesses in India and worldwide. Hover a project to see the
            details, click to open it in a new tab.
          </p>
        </div>
      </section>
      <section className="portfolio-section dz-projects-grid-section">
        <div className="container">
          <div className="portfolio-grid">
            {projects.map((project) => (
              <a
                className="project-card dz-project-link-card"
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} — ${project.category} (opens in a new tab)`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} ${project.category} project by Dezora Technologies`}
                  className="project-image"
                  width="1122"
                  height="1402"
                  loading="lazy"
                  decoding="async"
                />
                <div className="project-name">
                  <h2>{project.title}</h2>
                </div>
                <div className="project-overlay">
                  <span className="category">{project.category}</span>
                  <p className="project-overlay-title">{project.title}</p>
                  <p>{project.description}</p>
                  <span className="dz-project-open">Open project <span aria-hidden="true">→</span></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
