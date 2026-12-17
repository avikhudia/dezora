import React from "react";
import "./Co.css";

const Co = () => {
  return (
    <>
      <style>{`
        .founders-visual {
          position: relative;
          width: min(100%, 720px);
          height: 325px;
          min-height: 325px;
          margin: 0 auto 65px;
        }

        .visual-panel {
          position: absolute;
          top: 0;
          left: 50%;
          width: 72%;
          height: 100%;
          transform: translateX(-50%);
          border-radius: 0 0 28px 28px;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.72));
          box-shadow: 0 30px 70px rgba(20, 20, 20, 0.08), inset 0 0 0 1px rgba(255, 255, 255, 0.75);
        }

        .founder-name.left-name {
          top: 70px;
          left: 5%;
        }

        .founder-name.right-name {
          top: 70px;
          right: 5%;
        }

        .founder-person {
          position: absolute;
          bottom: 0;
          z-index: 3;
          animation: founderFloat 5s ease-in-out infinite;
          pointer-events: none;
        }

        .founder-person img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: bottom;
          display: block;
          filter: drop-shadow(0 18px 24px rgba(0, 0, 0, 0.12));
        }

        .founder-left {
          left: 3%;
          width: 220px;
          height: 315px;
        }

        .founder-right {
          right: 3%;
          width: 220px;
          height: 305px;
          animation-delay: -2.2s;
        }

        .co-creative-badge {
          position: absolute;
          z-index: 8;
          top: 50%;
          left: 50%;
          width: 96px;
          height: 96px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: #0b0d10;
          border: 4px solid #ffffff;
          box-shadow: 0 16px 38px rgba(11, 13, 16, 0.20), 0 0 0 1px rgba(0, 0, 0, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
          cursor: pointer;
          animation: coBadgeFloat 3.5s ease-in-out infinite;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease;
        }

        .co-badge-text-ring {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          pointer-events: none;
        }

        .co-badge-spin-group {
          transform-origin: 50px 50px;
          animation: coBadgeRotate 11s linear infinite;
        }

        .co-badge-svg-text {
          fill: #ffffff;
          font-family: 'Inter', Arial, sans-serif;
          font-size: 7.8px;
          font-weight: 750;
          letter-spacing: 1.6px;
          text-transform: uppercase;
        }

        .co-badge-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 4;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #ffffff;
          color: #0b0d10;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.4s ease;
        }

        .co-badge-center i {
          display: block;
          color: #0b0d10;
          line-height: 1;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .co-creative-badge:hover .co-badge-spin-group {
          animation-duration: 4.5s;
        }

        .co-creative-badge:hover {
          transform: translate(-50%, -50%) translateY(-3px) scale(1.08);
          background: #0b0d10;
          box-shadow: 0 22px 50px rgba(11, 13, 16, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.15);
        }

        .co-creative-badge:hover .co-badge-center {
          transform: translate(-50%, -50%) scale(1.1);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
        }

        .co-creative-badge:hover .co-badge-center i {
          transform: rotate(45deg);
        }

        @keyframes coBadgeRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes coBadgeFloat {
          0%, 100% { transform: translate(-50%, -50%) translateY(0); }
          50% { transform: translate(-50%, -50%) translateY(-6px); }
        }

        @media (max-width: 991px) {
          .founders-visual {
            height: 290px;
            min-height: 290px;
            margin-bottom: 50px;
          }
          .founder-left {
            left: 2%;
            width: 185px;
            height: 275px;
          }
          .founder-right {
            right: 2%;
            width: 185px;
            height: 265px;
          }
          .co-creative-badge {
            width: 84px !important;
            height: 84px !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
          .co-badge-center {
            width: 36px !important;
            height: 36px !important;
            font-size: 14px !important;
          }
        }

        @media (max-width: 767px) {
          .founders-visual {
            width: 100%;
            height: 260px;
            min-height: 260px;
            margin-bottom: 40px;
          }
          .visual-panel {
            width: 84%;
            height: 100%;
          }
          .founder-left {
            left: 1%;
            width: 160px;
            height: 245px;
          }
          .founder-right {
            right: 1%;
            width: 160px;
            height: 235px;
          }
          .co-creative-badge {
            width: 74px !important;
            height: 74px !important;
            border-width: 3.5px !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
          .co-badge-center {
            width: 32px !important;
            height: 32px !important;
            font-size: 13px !important;
          }
        }

        @media (max-width: 575.98px) {
          .founders-visual {
            height: 230px;
            min-height: 230px;
            margin-bottom: 35px;
          }
          .visual-panel {
            width: 92%;
            height: 100%;
          }
          .founder-left {
            left: 0;
            width: 135px;
            height: 215px;
          }
          .founder-right {
            right: 0;
            width: 135px;
            height: 205px;
          }
          .founder-name.left-name {
            top: 35px;
            left: 2%;
          }
          .founder-name.right-name {
            top: 35px;
            right: 2%;
          }
          .co-creative-badge {
            width: 66px !important;
            height: 66px !important;
            border-width: 3px !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
          .co-badge-center {
            width: 28px !important;
            height: 28px !important;
            font-size: 12px !important;
          }
        }
      `}</style>

      <section className="founders-section">
        <div className="container founders-container">
          {/* =================================
              TOP FOUNDERS VISUAL
          ================================== */}
          <div className="founders-visual">
            <div className="visual-panel"></div>

            {/* Left Name */}
            <div className="founder-name left-name">
              <span className="name-arrow"></span>
              Narinder
            </div>

            {/* Right Name */}
            <div className="founder-name right-name">
              <span className="name-arrow"></span>
              Avinash
            </div>

            {/* Founder 1 */}
            <div className="founder-person founder-left">
              <img
                src="/assets/images/character.png"
                alt="Narinder"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            {/* Founder 2 */}
            <div className="founder-person founder-right">
              <img
                src="/assets/images/character.png"
                alt="Avinash"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>

            {/* Premium Rotating Center Badge */}
            <div
              className="co-creative-badge"
              style={{
                position: "absolute",
                zIndex: 8,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                borderRadius: "50%",
                background: "#0b0d10",
                border: "4px solid #ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                className="co-badge-text-ring"
                viewBox="0 0 100 100"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  display: "block",
                  pointerEvents: "none",
                }}
              >
                <defs>
                  <path
                    id="coFoundersBadgePath"
                    d="M 50, 15
                       a 35, 35 0 1, 1 0, 70
                       a 35, 35 0 1, 1 0, -70"
                  />
                </defs>
                <g className="co-badge-spin-group">
                  <text
                    className="co-badge-svg-text"
                    fill="#ffffff"
                    style={{
                      fill: "#ffffff",
                      fontSize: "7.8px",
                      fontWeight: "750",
                      letterSpacing: "1.6px",
                      textTransform: "uppercase",
                      fontFamily: "Inter, Arial, sans-serif",
                    }}
                  >
                    <textPath
                      href="#coFoundersBadgePath"
                      startOffset="0%"
                      textLength="214"
                      lengthAdjust="spacing"
                    >
                      • DEZORA TECHNOLOGIES • DEZORA TECHNOLOGIES 
                    </textPath>
                  </text>
                </g>
              </svg>

              <div
                className="co-badge-center"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  borderRadius: "50%",
                  background: "#ffffff",
                  color: "#0b0d10",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i
                  className="bi bi-arrow-up-right"
                  style={{ color: "#0b0d10", display: "block" }}
                ></i>
              </div>
            </div>
          </div>

        {/* =================================
            INTRO TEXT
        ================================== */}
        <div className="founders-intro px-2">
  <p>
    <strong>Dezora Technologies</strong> was founded by <strong>Avinash Khudia</strong> and <strong>Narinder Yadav</strong>, two passionate digital professionals with over <strong>5 years of industry experience</strong>. Together, we have helped businesses build a strong online presence through <strong>website development, custom software development, SEO, Google Ads, social media marketing, graphic design, video editing, branding, and digital marketing solutions</strong>. Along with delivering professional IT services, we are committed to empowering students through practical technology training and helping businesses achieve sustainable digital growth with innovative, reliable, and result-driven solutions.
  </p>
</div>

        {/* =================================
            ABOUT FOUNDERS BOX
        ================================== */}
       <div className="founders-box">
  <div className="box-label">
    <span className="label-dot"></span>
    <span>THE MINDS BEHIND DEZORA</span>
    <span className="label-line"></span>
  </div>

  <div className="row g-3">

    {/* Founder Card 1 */}
    <div className="col-lg-6 col-md-6">
      <article className="founder-card green-card">
        <span className="card-orbit orbit-one"></span>
        <span className="card-orbit orbit-two"></span>

        <div className="founder-card-content">
          <div className="founder-top">
            <div className="founder-meta">

              <span className="founder-role">
                Founder &amp; CEO
              </span>

              <span className="status-pill">
                <i></i>
                Leadership
              </span>

            </div>
          </div>

          <div className="founder-main">

            <span className="founder-small-label">
              THE FOUNDER
            </span>

            <h3>Avinash Khudia</h3>

            <p>
              <strong>Avinash Khudia</strong> is the
              <strong> Founder &amp; CEO</strong> of
              <strong> Dezora Technologies</strong>.
              With over <strong>5 years of professional experience</strong>,
              he leads the company with expertise in
              <strong> Website Development, Custom Software Development,
              SEO, Google Ads, Digital Marketing, Branding, Graphic Design,
              Video Editing, UI/UX Design,</strong> and innovative digital
              solutions. He is responsible for company strategy, client
              success, project management, and building high-performance
              digital experiences that help businesses grow online.
            </p>

          </div>

          <div className="founder-footer">

            <a href="#" className="profile-link">
              <span>View Profile</span>

              <span className="profile-arrow">
                <i className="bi bi-arrow-up-right"></i>
              </span>
            </a>

            <a
              href="#"
              className="linkedin-btn"
              aria-label="Avinash Khudia LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>

          </div>
        </div>
      </article>
    </div>



    {/* Founder Card 2 */}
    <div className="col-lg-6 col-md-6">
      <article className="founder-card orange-card">
        <span className="card-orbit orbit-one"></span>
        <span className="card-orbit orbit-two"></span>

        <div className="founder-card-content">
          <div className="founder-top">
            <div className="founder-meta">

              <span className="founder-role">
                Co-Founder &amp; Director
              </span>

              <span className="status-pill">
                <i></i>
                Management
              </span>

            </div>
          </div>

          <div className="founder-main">

            <span className="founder-small-label">
              THE CO-FOUNDER
            </span>

            <h3>Narinder Yadav</h3>

            <p>
              <strong>Narinder Yadav</strong> is the
              <strong> Co-Founder &amp; Director</strong> of
              <strong> Dezora Technologies</strong>.
              With more than <strong>5 years of industry experience</strong>,
              he specializes in
              <strong> Website Development, Software Solutions,
              SEO, Digital Marketing, Branding, Business Strategy,
              and Creative Technology Services.</strong>
              Working closely with the leadership team, he ensures
              quality execution, innovation, client satisfaction,
              and sustainable business growth through reliable
              digital solutions.
            </p>

          </div>

          <div className="founder-footer">

            <a href="#" className="profile-link">
              <span>View Profile</span>

              <span className="profile-arrow">
                <i className="bi bi-arrow-up-right"></i>
              </span>
            </a>

            <a
              href="#"
              className="linkedin-btn"
              aria-label="Narinder Yadav LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>

          </div>
        </div>
      </article>
    </div>

  </div>
</div>
      </div>
    </section>
    </>
  );
};

export default Co;