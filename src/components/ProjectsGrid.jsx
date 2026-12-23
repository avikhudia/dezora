import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import "./ProjectsGrid.css";

export default function ProjectsGrid() {
  return (
    <section className="dz-projects" aria-labelledby="dz-projects-title">
      <div className="container">
        <p className="dz-projects-kicker">Our work</p>
        <h2 id="dz-projects-title">Projects we have built</h2>
        <p className="dz-projects-intro">
          Websites, apps and brands built for businesses in India and around the
          world. Every project starts with a clear scope and ends with a handover
          you fully own.
        </p>
        <div className="dz-projects-grid">
          {projects.map((project) => (
            <article className="dz-project-card" key={project.id}>
              <Link to={project.link} className="dz-project-media" aria-label={`${project.title} - ${project.category}`}>
                <img
                  src={project.image}
                  alt={`${project.title} ${project.category} project by Dezora Technologies`}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="dz-project-body">
                <p className="dz-project-category">{project.category}</p>
                <h3>
                  <Link to={project.link}>{project.title}</Link>
                </h3>
                <p className="dz-project-desc">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
