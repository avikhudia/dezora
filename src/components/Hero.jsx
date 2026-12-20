import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Hero.css";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

import img1 from "../assets/stemoid.webp";
import img2 from "../assets/zavora.webp";
import img3 from "../assets/smartmove.webp";
import img4 from "../assets/asess.webp";

const Hero = () => {
  const navigate = useNavigate();
  const projects = [
    {
      id: 1,
      image: img1,
      category: "Restaurant Website",
      title: "Stemoid",
      description: "Complete UI/UX Design, Branding & Development.",
      link: "/services/web-development",
    },
    {
      id: 2,
      image: img2,
      category: "Insurance",
      title: "Zavora",
      description: "Enterprise Web Experience.",
      link: "/services/web-development",
    },
    {
      id: 3,
      image: img3,
      category: "Mobile App",
      title: "Winker",
      description: "Modern Product Design.",
      link: "/services/app-development",
    },
    {
      id: 4,
      image: img4,
      category: "Travel",
      title: "Smart Move Overseas",
      description: "Travel Community Platform.",
      link: "/services/web-development",
    },
  ];

  return (
    <>
      <section className="hero-section">
        <div className="hero-grid-bg"></div>

        <div className="container">
          <div className="hero-content">
            <span className="hero-tag">Abohar, Punjab</span>

            <h1 className="hero-title">
              Website Development, SEO & Digital Marketing Company in Abohar
            </h1>

            <p className="hero-desc">
              Dezora Technologies helps businesses in Abohar and across Punjab grow online with fast
              websites, SEO, Google Ads and custom software. We also run a tech training institute
              where students learn web development, digital marketing, graphic design and more
              through practical, project-based courses.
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
            {projects.map((project) => (
              <div
                className="project-card"
                key={project.id}
                role="link"
                tabIndex={0}
                onClick={() => navigate(project.link)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") navigate(project.link);
                }}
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
        </div>
      </section>
    </>
  );
};

export default Hero;