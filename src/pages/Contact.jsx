import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Contactmeet from "../components/Countact Us/Contactmeet";
import Form from "../components/Form";
import Map from "../components/Countact Us/Map";

function Contact() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#contact-form") {
      const timer = setTimeout(() => {
        const formElement = document.getElementById("contact-form");
        if (formElement) {
          const headerOffset = 85;
          const elementPosition = formElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: Math.max(0, offsetPosition),
            behavior: "smooth",
          });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [hash]);

  return (
    <>
      <Contactmeet />
      <Form />
      <Map />
    </>
  );
}

export default Contact;