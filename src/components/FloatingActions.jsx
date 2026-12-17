import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";
import "./FloatingActions.css";

const FloatingActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 240) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* WhatsApp Button (Upper Position with Breathing Glow & Contained Ripple) */}
      <a
        href="https://wa.me/917837878383?text=Hello%20Dezora%20Technologies,%20I%20would%20like%20to%20know%20more%20about%20your%20services."
        target="_blank"
        rel="noreferrer"
        className="dz-float-btn dz-float-wa"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="dz-wa-ripple-ring ring-1"></span>
        <span className="dz-wa-ripple-ring ring-2"></span>
        <FaWhatsapp className="dz-float-icon dz-wa-icon" />
        <span className="dz-float-tooltip">Chat with us</span>
      </a>

      {/* Scroll to Top ("Top wala" button - directly below WhatsApp) */}
      <button
        type="button"
        className={`dz-float-btn dz-float-top ${showScrollTop ? "is-visible" : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <FaArrowUp className="dz-float-icon dz-arrow-up-icon" />
        <span className="dz-float-tooltip">Top</span>
      </button>
    </>
  );
};

export default FloatingActions;
