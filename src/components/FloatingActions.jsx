import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaArrowUp, FaPhoneAlt } from "react-icons/fa";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL, whatsAppLink } from "../siteContact";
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
      {/* Call Button */}
      <a
        href={BUSINESS_PHONE_TEL}
        className="dz-float-btn dz-float-call"
        aria-label={`Call Dezora Technologies on ${BUSINESS_PHONE_DISPLAY}`}
        title={`Call ${BUSINESS_PHONE_DISPLAY}`}
      >
        <FaPhoneAlt className="dz-float-icon dz-call-icon" />
        <span className="dz-float-tooltip">Call {BUSINESS_PHONE_DISPLAY}</span>
      </a>

      {/* WhatsApp Button (Upper Position with Breathing Glow & Contained Ripple) */}
      <a
        href={whatsAppLink()}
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

      {/* Scroll to top button, directly below WhatsApp */}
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
