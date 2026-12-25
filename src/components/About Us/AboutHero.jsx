import React from "react";
import { FaUsers, FaHeart } from "react-icons/fa";
import { BsArrowUpRight } from "react-icons/bs";

const AboutHero = () => {
  return (
    <>
      <style>{`
        .we-are-section {
          --wa-orange: #242a2f;
          --wa-black: #050505;
          --wa-bg: #f8f6f2;

          position: relative;
          width: 100%;
          overflow: hidden;
          isolation: isolate;
          padding: 0;
          background:
            radial-gradient(
              ellipse at center,
              rgba(255, 255, 255, .15) 0%,
              rgba(248, 246, 242, .35) 45%,
              rgba(248, 246, 242, .96) 88%
            ),
            var(--wa-bg);
        }

        .we-are-section .container {
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          padding: 0;
        }

        .grid-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(174, 145, 116, .15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(174, 145, 116, .15) 1px, transparent 1px);
          background-size: 48px 48px;
          -webkit-mask-image:
            radial-gradient(
              ellipse 58% 72% at center,
              #000 0%,
              #000 48%,
              rgba(0, 0, 0, .75) 65%,
              transparent 100%
            );
          mask-image:
            radial-gradient(
              ellipse 58% 72% at center,
              #000 0%,
              #000 48%,
              rgba(0, 0, 0, .75) 65%,
              transparent 100%
            );
        }

        .grid-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle, rgba(165, 132, 101, .22) 0 2.2px, transparent 2.8px);
          background-size: 48px 48px;
          background-position: 0 0;
        }

        .grid-bg::after {
          content: "";
          position: absolute;
          inset: -2px;
          background:
            linear-gradient(
              90deg,
              var(--wa-bg) 0%,
              rgba(248, 246, 242, .92) 8%,
              rgba(248, 246, 242, .25) 24%,
              transparent 39%,
              transparent 61%,
              rgba(248, 246, 242, .25) 76%,
              rgba(248, 246, 242, .92) 92%,
              var(--wa-bg) 100%
            );
        }

        .we-wrapper {
          position: relative;
          z-index: 2;
          width: min(100%, 1180px);
          min-height: 460px;
          margin: 0 auto;
          display: flex;
          justify-content: center;
          align-items: flex-end;
        }

        .we-text {
          position: relative;
          z-index: 2;
          text-align: center;
          user-select: none;
        }

        .we-text .line1,
        .we-text .line2 {
          position: relative;
          z-index: 1;
          display: block;
          margin: 0;
          font-family: Poppins, Arial, sans-serif;
          font-size: clamp(64px, 9vw, 112px);
          font-weight: 900;
          line-height: .84;
          letter-spacing: -0.04em;
          color: var(--wa-black);
        }

        .about-seo-heading {
          background: #f8f6f2;
          padding: 28px 16px 8px;
          text-align: center;
        }

        .about-seo-heading h1 {
          max-width: 860px;
          margin: 0 auto;
          font-size: clamp(24px, 3.4vw, 38px);
          line-height: 1.25;
          letter-spacing: -0.4px;
          font-weight: 800;
          color: #050505;
        }

        .we-creative-badge {
          position: absolute;
          top: 40%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 175px;
          height: 175px;
          border-radius: 50%;
          z-index: 6;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #242a2f, #0b0d10);
          border: 4px solid #ffffff;
          box-shadow:
            0 16px 45px rgba(0, 0, 0, 0.20),
            0 0 0 1px rgba(0, 0, 0, 0.08);
          cursor: default;
          transition:
            transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
            box-shadow 0.4s ease;
        }

        .we-creative-badge:hover {
          transform: translate(-50%, -50%) scale(1.05);
          box-shadow:
            0 24px 60px rgba(0, 0, 0, 0.30),
            0 0 0 1px rgba(255, 255, 255, 0.2);
        }

        .we-badge-text-ring {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          pointer-events: none;
        }

        .we-badge-spin-group {
          transform-origin: 50px 50px;
          animation: weBadgeRotate 12s linear infinite;
        }

        .we-creative-badge:hover .we-badge-spin-group {
          animation-duration: 5s;
        }

        .we-badge-svg-text {
          fill: #ffffff;
          font-family: Poppins, Arial, sans-serif;
          font-size: 7.8px;
          font-weight: 750;
          letter-spacing: 1.8px;
          text-transform: uppercase;
        }

        .we-badge-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: #ffffff;
          color: #0b0d10;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.16);
          transition:
            transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1),
            box-shadow 0.4s ease;
        }

        .we-creative-badge:hover .we-badge-center {
          transform: translate(-50%, -50%) scale(1.08);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
        }

        .we-badge-center svg {
          font-size: 26px;
          color: #0b0d10;
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .we-creative-badge:hover .we-badge-center svg {
          transform: rotate(45deg);
        }

        .info-card {
          position: absolute;
          z-index: 8;
          min-height: 72px;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 10px 18px 10px 10px;
          border-radius: 999px;
          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, .99),
              rgba(250, 250, 250, .95)
            );
          border: 1px solid rgba(0, 0, 0, .055);
          box-shadow:
            0 22px 45px rgba(0, 0, 0, .11),
            0 5px 14px rgba(0, 0, 0, .05),
            inset 0 1px 0 rgba(255, 255, 255, 1);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition:
            transform .4s cubic-bezier(.22, 1, .36, 1),
            box-shadow .4s ease;
        }

        .info-card:hover {
          box-shadow:
            0 30px 60px rgba(0, 0, 0, .16),
            0 8px 20px rgba(0, 0, 0, .07);
        }

        .left-card {
          width: 265px;
          left: 11%;
          top: 56%;
          transform: rotate(-9deg);
        }

        .left-card:hover {
          transform: rotate(-5deg) translateY(-7px);
        }

        .right-card {
          width: 285px;
          right: 7%;
          bottom: 14%;
          transform: rotate(8deg);
        }

        .right-card:hover {
          transform: rotate(4deg) translateY(-7px);
        }

        .icon-box {
          width: 52px;
          height: 52px;
          min-width: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #050505;
          color: #fff;
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, .08),
            0 7px 15px rgba(0, 0, 0, .13);
        }

        .icon-box svg {
          font-size: 17px;
        }

        .right-card .icon-box {
          background: #050505;
          color: #fff;
        }

        .info-card .text {
          display: flex;
          align-items: baseline;
          gap: 5px;
          min-width: 0;
          white-space: nowrap;
        }

        .info-card strong {
          display: inline-block;
          margin: 0;
          color: #111;
          font-size: 20px;
          font-weight: 850;
          line-height: 1;
        }

        .info-card span {
          color: #666;
          font-size: 14px;
          font-weight: 500;
        }

        @media (max-width: 1199px) {
          .we-wrapper {
            min-height: 560px;
          }

          .we-text .line1,
        .we-text .line2 {
            font-size: clamp(56px, 10vw, 96px);
          }

          .left-card {
            left: 4%;
          }

          .right-card {
            right: 3%;
          }
        }

        @media (max-width: 991px) {
          .we-wrapper {
            min-height: 520px;
          }

          .we-text .line1,
        .we-text .line2 {
            font-size: clamp(48px, 12vw, 84px);
            letter-spacing: -0.04em;
          }

          .we-creative-badge {
            top: 56%;
            left: 50%;
            width: 150px;
            height: 150px;
          }

          .we-badge-center {
            width: 60px;
            height: 60px;
          }

          .we-badge-center svg {
            font-size: 22px;
          }

          .info-card {
            min-height: 62px;
          }

          .left-card {
            width: 220px;
            left: 2%;
            top: 58%;
          }

          .right-card {
            width: 235px;
            right: 1%;
            bottom: 12%;
          }

          .icon-box {
            width: 44px;
            height: 44px;
            min-width: 44px;
          }

          .icon-box svg {
            font-size: 14px;
          }

          .info-card strong {
            font-size: 17px;
          }

          .info-card span {
            font-size: 12px;
          }
        }

        @media (max-width: 767px) {
          .we-are-section {
            padding: 0;
          }

          .grid-bg {
            background-size: 30px 30px;
            -webkit-mask-image:
              radial-gradient(
                ellipse 88% 70% at center,
                #000 0%,
                #000 52%,
                rgba(0, 0, 0, .65) 72%,
                transparent 100%
              );
            mask-image:
              radial-gradient(
                ellipse 88% 70% at center,
                #000 0%,
                #000 52%,
                rgba(0, 0, 0, .65) 72%,
                transparent 100%
              );
          }

          .grid-bg::before {
            background-size: 30px 30px;
            background-image:
              radial-gradient(circle, rgba(165, 132, 101, .22) 0 1.7px, transparent 2.2px);
          }

          .grid-bg::after {
            background:
              linear-gradient(
                90deg,
                var(--wa-bg) 0%,
                rgba(248, 246, 242, .72) 7%,
                transparent 25%,
                transparent 75%,
                rgba(248, 246, 242, .72) 93%,
                var(--wa-bg) 100%
              );
          }

          .we-wrapper {
            width: 100%;
            min-height: 460px;
            padding: 45px 10px 35px;
          }

          .we-text .line1,
        .we-text .line2 {
            font-size: clamp(42px, 14vw, 72px);
            line-height: .76;
            letter-spacing: -7px;
          }

          .we-creative-badge {
            top: 56%;
            left: 59%;
            width: 124px;
            height: 124px;
          }

          .we-badge-svg-text {
            font-size: 7px;
            letter-spacing: 1.4px;
          }

          .we-badge-center {
            width: 50px;
            height: 50px;
          }

          .we-badge-center svg {
            font-size: 18px;
          }

          .info-card {
            min-height: 54px;
            gap: 9px;
            padding: 7px 13px 7px 7px;
          }

          .left-card {
            width: auto;
            min-width: 175px;
            max-width: 205px;
            left: 2%;
            top: 58%;
            transform: rotate(-8deg);
          }

          .right-card {
            width: auto;
            min-width: 190px;
            max-width: 220px;
            right: 2%;
            bottom: 13%;
            transform: rotate(7deg);
          }

          .icon-box {
            width: 40px;
            height: 40px;
            min-width: 40px;
          }

          .icon-box svg {
            font-size: 13px;
          }

          .info-card strong {
            font-size: 15px;
          }

          .info-card span {
            font-size: 10.5px;
          }
        }

        @media (max-width: 480px) {
          .we-wrapper {
            min-height: 420px;
            padding: 40px 5px 30px;
          }

          .we-text .line1,
        .we-text .line2 {
            font-size: clamp(38px, 13vw, 64px);
            line-height: .77;
            letter-spacing: -6px;
          }

          .we-creative-badge {
            top: 55.5%;
            left: 59%;
            width: 110px;
            height: 110px;
          }

          .we-badge-svg-text {
            font-size: 6px;
            letter-spacing: 1px;
          }

          .we-badge-center {
            width: 44px;
            height: 44px;
          }

          .we-badge-center svg {
            font-size: 16px;
          }

          .left-card {
            min-width: 155px;
            left: -2%;
            top: 18%;
          }

          .right-card {
            min-width: 170px;
            right: 2%;
            bottom: 12%;
          }

          .info-card {
            min-height: 48px;
            padding: 6px 11px 6px 6px;
            gap: 7px;
          }

          .icon-box {
            width: 36px;
            height: 36px;
            min-width: 36px;
          }

          .info-card strong {
            font-size: 13px;
          }

          .info-card span {
            font-size: 9.5px;
          }
        }

        @media (max-width: 360px) {
          .we-wrapper {
            min-height: 390px;
          }

          .we-text .line1,
        .we-text .line2 {
            font-size: 88px;
          }

          .we-creative-badge {
            left: 50%;
            width: 96px;
            height: 96px;
          }

          .we-badge-center {
            width: 38px;
            height: 38px;
          }

          .we-badge-center svg {
            font-size: 14px;
          }

          .left-card {
            min-width: 145px;
            left: 1%;
            top: 70;
          }

          .right-card {
            min-width: 160px;
            right: 2%;
          }

          .info-card span {
            font-size: 8.5px;
          }
        }


        /* Mobile: stacked, centred, no overlap */
        @media (max-width: 767px) {
          .we-wrapper {
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            min-height: 0;
            padding: 110px 16px 28px;
            gap: 18px;
          }
          .we-text { order: 1; }
          .we-text .line1, .we-text .line2 {
            font-size: clamp(54px, 17vw, 84px);
            line-height: .9;
            letter-spacing: -0.03em;
            text-align: center;
          }
          .we-creative-badge {
            order: 2;
            position: relative;
            top: auto; left: auto;
            transform: none;
            width: 132px; height: 132px;
            margin: 2px auto;
          }
          .we-creative-badge:hover { transform: scale(1.03); }
          .info-card.left-card, .info-card.right-card {
            order: 3;
            position: relative;
            top: auto; bottom: auto; left: auto; right: auto;
            transform: none;
            width: min(100%, 340px);
            min-width: 0; max-width: 340px;
            justify-content: center;
          }
          .info-card.left-card:hover, .info-card.right-card:hover { transform: translateY(-3px); }
        }
        @media (max-width: 360px) {
          .we-text .line1, .we-text .line2 { font-size: 56px; }
          .we-creative-badge { width: 116px; height: 116px; }
        }
        @keyframes waFloatLeft {
          0%, 100% {
            transform: rotate(-9deg) translateY(0);
          }
          50% {
            transform: rotate(-9deg) translateY(-7px);
          }
        }

        @keyframes waFloatRight {
          0%, 100% {
            transform: rotate(8deg) translateY(0);
          }
          50% {
            transform: rotate(8deg) translateY(-8px);
          }
        }

        @keyframes weBadgeRotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (hover: hover) and (pointer: fine) {
          .left-card {
            animation: waFloatLeft 4.5s ease-in-out infinite;
          }

          .right-card {
            animation: waFloatRight 5s ease-in-out infinite;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .left-card,
          .right-card,
          .we-badge-spin-group {
            animation: none;
          }
        }
      `}</style>

      <section className="we-are-section">
        <div className="grid-bg"></div>

        <div className="container">
          <div className="we-wrapper">
            <div className="we-text">
              <p className="line1" aria-hidden="true">WE</p>
              <p className="line2" aria-hidden="true">ARE</p>
            </div>

            <div className="we-creative-badge">
              <svg className="we-badge-text-ring" viewBox="0 0 100 100">
                <defs>
                  <path
                    id="weHeroBadgePath"
                    d="M 50, 15
                       a 35, 35 0 1, 1 0, 70
                       a 35, 35 0 1, 1 0, -70"
                  />
                </defs>
                <g className="we-badge-spin-group">
                  <text className="we-badge-svg-text">
                    <textPath
                      href="#weHeroBadgePath"
                      startOffset="0%"
                      textLength="214"
                      lengthAdjust="spacing"
                    >
                      • DEZORA TECHNOLOGIES • WEBSITES • MARKETING 
                    </textPath>
                  </text>
                </g>
              </svg>

              <div className="we-badge-center">
                <BsArrowUpRight />
              </div>
            </div>

            <div className="info-card left-card">
              <div className="icon-box">
                <FaUsers />
              </div>

              <div className="text">
                <strong>50+</strong>
                <span>Team Members</span>
              </div>
            </div>

            <div className="info-card right-card">
              <div className="icon-box">
                <FaHeart />
              </div>

              <div className="text">
                <strong>100%</strong>
                <span>Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="about-seo-heading">
        <div className="container">
          <h1>About Dezora Technologies: Websites, Marketing and Tech Training</h1>
        </div>
      </section>
    </>
  );
};

export default AboutHero;