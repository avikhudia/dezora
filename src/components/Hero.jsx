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
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 70;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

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
            <span className="hero-tag">Your Partner for Digital Growth</span>

            <h1 className="hero-title">
              Websites, Marketing, and Innovation.
            </h1>

            <p className="hero-desc">
              Dezora Technologies helps businesses build a strong online presence
              and stay ahead of the competition through tailor-made digital
              solutions. From eye-catching websites and SEO to Google Ads,
              branding, and custom software development, we create strategies
              that drive growth, strengthen your brand, and deliver measurable
              results.
            </p>

            <div className="hero-btn-box">
              <div className="hero-buttons">
                <a
                  href="#services"
                  className="hero-btn"
                  onClick={scrollTo("services")}
                >
                  <span className="text first">Services</span>
                  <span className="text second">Services</span>
                </a>

                <a
                  href="#services"
                  className="hero-arrow"
                  aria-label="Services"
                  onClick={scrollTo("services")}
                >
                  <span className="icon first">
                    <FaArrowUpRightFromSquare />
                  </span>
                  <span className="icon second">
                    <FaArrowUpRightFromSquare />
                  </span>
                </a>
              </div>

              <div className="hero-buttons">
                <a
                  href="#courses"
                  className="hero-btn"
                  onClick={scrollTo("courses")}
                >
                  <span className="text first">Courses</span>
                  <span className="text second">Courses</span>
                </a>

                <a
                  href="#courses"
                  className="hero-arrow"
                  aria-label="Courses"
                  onClick={scrollTo("courses")}
                >
                  <span className="icon first">
                    <FaArrowUpRightFromSquare />
                  </span>
                  <span className="icon second">
                    <FaArrowUpRightFromSquare />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="portfolio-section">
        <div className="container">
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
                  alt={project.title}
                  className="project-image"
                />

                <div className="project-name">
                  <h4>{project.title}</h4>
                </div>

                <div className="project-overlay">
                  <span className="category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <Link to={project.link}>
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