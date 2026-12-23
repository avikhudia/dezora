import React, { useEffect } from "react";
import Form from "./Form";
import "./BookingModal.css";

const BookingModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="dz-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Book Session Form"
    >
      <div
        className="dz-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        <Form isModal={true} onClose={onClose} />
      </div>
    </div>
  );
};

export default BookingModal;
