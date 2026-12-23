import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import { projects } from "../data/projects";

const Hero = () => {

  return (
    <>
      <section className="hero-section">
        <div className="hero-grid-bg"></div>

        <div className="container">
          <div className="hero-content">
            <span className="hero-tag">Based in Abohar, Punjab · Working worldwide</span>

            <h1 className="hero-title">
              Websites, Software & Marketing for Businesses Worldwide
            </h1>

            <p className="hero-desc">
              Dezora Technologies helps businesses in Abohar, across India and around the world
              grow online with fast websites, SEO, Google Ads and custom software. Clear pricing,
              written scope and direct communication with the team doing the work. We also run a
              tech training institute where students learn web development, digital marketing,
              graphic design and more through practical, project-based courses.
            </p>

            <div className="hero-btn-box">
              <div className="hero-buttons">
                <Link
                  to="/contact"
                  className="hero-btn"
                  data-cta="Get a Free Website Consultation"
                >
                  <span className="text first">Get a Free Website Consultation</span>
                  <span className="text second">Get a Free Website Consultation</span>
                </Link>

                <Link
                  to="/contact"
                  className="hero-arrow"
                  aria-label="Get a Free Website Consultation"
                  data-cta="Get a Free Website Consultation"
                >
                  <span className="icon first">
                    <FaArrowUpRightFromSquare />
                  </span>
                  <span className="icon second">
                    <FaArrowUpRightFromSquare />
                  </span>
                </Link>
              </div>

              <div className="hero-buttons">
                <Link
                  to="/courses"
                  className="hero-btn"
                  data-cta="Explore Our Courses"
                >
                  <span className="text first">Explore Our Courses</span>
                  <span className="text second">Explore Our Courses</span>
                </Link>

                <Link
                  to="/courses"
                  className="hero-arrow"
                  aria-label="Explore Our Courses"
                  data-cta="Explore Our Courses"
                >
                  <span className="icon first">
                    <FaArrowUpRightFromSquare />
                  </span>
                  <span className="icon second">
                    <FaArrowUpRightFromSquare />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-section">
        <div className="container">
          <h2 className="visually-hidden">Featured client projects</h2>
          <div className="portfolio-grid">
            {projects.slice(0, 4).map((project) => (
              <div
                className="project-card"
                key={project.id}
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
                  <h3>{project.title}</h3>
                </div>

                <div className="project-overlay">
                  <span className="category">{project.category}</span>
                  <p className="project-overlay-title">{project.title}</p>
                  <p>{project.description}</p>
                  <Link to={project.link} aria-label={`View ${project.title} ${project.category} service`}>
                    View service <span>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="portfolio-more">
            <Link to="/projects" className="portfolio-more-btn">
              View More Projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;