import React, { useState } from "react";
import "./Before.css";

import beforeImg from "../assets/zavoragroupbefore.webp";
import afterImg from "../assets/zavoragroupafter.webp";

const Before = () => {
  const [isAfter, setIsAfter] = useState(true);

  const bgSmokeTexture = "/images/project-texture.svg";

  return (
    <section className="beforeSection">
      <div className="beforeSection__container">
        <div className="beforeSection__preview">
          <div className="beforeSection__heroCard">
            <div className="beforeSection__bgImageWrap">
              <img
                src={bgSmokeTexture}
                alt="Dark aesthetic ambient texture background"
                className="beforeSection__bgImage"
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="beforeSection__toggle">
              <button
                type="button"
                className={`beforeSection__toggleBtn ${
                  !isAfter ? "beforeSection__toggleBtn--active" : ""
                }`}
                onClick={() => setIsAfter(false)}
              >
                 After
              </button>

              <button
                type="button"
                className={`beforeSection__toggleBtn ${
                  isAfter ? "beforeSection__toggleBtn--active" : ""
                }`}
                onClick={() => setIsAfter(true)}
              >
                Before
               
              </button>
            </div>

            <div className="beforeSection__mainGlass">
              <div className="beforeSection__mainGlassInner">
                <img
                  src={isAfter ? afterImg : beforeImg}
                  alt={isAfter ? "After Redesign Interface" : "Before Redesign Interface"}
                  className="beforeSection__mainImage"
                  width="1920"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="beforeSection__statsRow">
              <div className="beforeSection__statCard">
                <div className="beforeSection__statValue">
                  <p className="beforeSection__statNumber">72</p>
                  <span>%</span>
                </div>
                <p>Increase in conversion rate</p>
              </div>

              <div className="beforeSection__statCard">
                <div className="beforeSection__statValue">
                  <p className="beforeSection__statNumber">32</p>
                  <span>%</span>
                </div>
                <p>Lower bounce after redesign</p>
              </div>

              <div className="beforeSection__statCard">
                <div className="beforeSection__statValue">
                  <p className="beforeSection__statNumber">26.8</p>
                  <span>%</span>
                </div>
                <p>Higher average order value</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Before;