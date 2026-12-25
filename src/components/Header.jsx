import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";
import logo from "../assets/dezora-logo.webp";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL } from "../siteContact";

const menuData = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services/web-development" },
      { label: "Web Design", href: "/services/web-design" },
      { label: "UI/UX Designing", href: "/services/ui-ux" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Graphic Design", href: "/services/graphic-design" },
      { label: "Video Editing", href: "/services/video-editing" },
      { label: "App Development", href: "/services/app-development" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Software", href: "/services/software" },
      { label: "International Clients", href: "/international" },
    ],
  },
  {
    title: "Courses",
    links: [
      { label: "Web Development", href: "/course/web-development" },
      { label: "Digital Marketing", href: "/course/digital-marketing" },
      { label: "Video Editing", href: "/course/video-editing" },
      { label: "Graphic Design", href: "/course/graphic-design" },
      { label: "Basic Computer", href: "/course/basic-computer" },
      { label: "Typing Course", href: "/course/typing-course" },
      { label: "UI/UX Designing", href: "/course/ui-ux" },
      { label: "App Development", href: "/course/app-development" },
    ],
  },
];

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setIsMenuOpen(false);
        setOpenDropdown(null);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    document.body.classList.toggle("dz-menu-open", isMenuOpen);
    return () => document.body.classList.remove("dz-menu-open");
  }, [isMenuOpen]);

  const handleDropdown = (index) => {
    if (window.innerWidth < 992) {
      setOpenDropdown((prev) => (prev === index ? null : index));
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    document.body.classList.add("dz-dropdown-suppressed");
    window.setTimeout(() => document.body.classList.remove("dz-dropdown-suppressed"), 700);
  };


  const handleBookSession = (e) => {
    if (e) e.preventDefault();
    closeMenu();

    const scrollToForm = () => {
      const element = document.getElementById("contact-form");
      if (element) {
        const headerOffset = 85;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: "smooth",
        });
        return true;
      }
      return false;
    };

    if (location.pathname === "/contact") {
      scrollToForm();
      if (window.location.hash !== "#contact-form") {
        window.history.pushState(null, "", "/contact#contact-form");
      }
    } else {
      navigate("/contact#contact-form");
    }
  };

  return (
    <header className={`dezora-header-shell ${isScrolled ? "dz-scrolled-state" : ""}`}>
      <div className="dezora-container">
        {/* Logo as a link */}
        <Link to="/" className="dezora-brand-identity">
          <img src={logo} alt="Dezora Technologies" className="dezora-logo" width="640" height="166" decoding="async" fetchPriority="high" />
        </Link>

        <ul className={`dezora-menu-cluster ${isMenuOpen ? "dz-cluster-visible" : ""}`}>
          <li>
            {/* Home link */}
            <Link to="/" className="dz-active-link" onClick={closeMenu}>
              Home
            </Link>
          </li>
          

          {menuData.map((item, index) => (
            <li className="dezora-cluster-node" key={item.title}>
              <button
                type="button"
                className="dezora-mobile-interceptor dezora-nav-button"
                onClick={() => handleDropdown(index)}
              >
                <span>{item.title}</span>
                <span
                  className={`dezora-angle-icon ${
                    openDropdown === index ? "dz-rotate-icon" : ""
                  }`}
                ></span>
              </button>

              <div
                className={`dezora-mega-vault ${
                  openDropdown === index ? "dz-vault-expanded" : ""
                }`}
              >
                {item.links.map((link) =>
                  link.href.startsWith("/") ? (
                    <Link key={link.label} to={link.href} onClick={closeMenu}>
                      {link.label}
                    </Link>
                  ) : (
                    <a key={link.label} href={link.href} onClick={closeMenu}>
                      {link.label}
                    </a>
                  )
                )}
              </div>
            </li>
          ))}
          <li>
            <Link to="/projects" className="dz-active-link" onClick={closeMenu}>
              Projects
            </Link>
          </li>
          <li>
            <Link to="/our-software" className="dz-active-link" onClick={closeMenu}>
              Our Software
            </Link>
          </li>
          <li>
            <Link to="/about-us" className="dz-active-link" onClick={closeMenu}>
              About Us
            </Link>
          </li>
          <li>
            {/* Contact link points to the exact '/contact' route */}
            <Link to="/contact" onClick={closeMenu}>
              Contact Us
            </Link>
          </li>
          

          <li className="dezora-mobile-cta-wrap">
            <button
              type="button"
              className="dezora-cellular-trigger"
              onClick={handleBookSession}
              style={{ border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}
            >
              <span>Book Session</span>
              <span className="dz-btn-circle-arrow" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5 12 12 5 19 12"></polyline>
                </svg>
              </span>
            </button>
          </li>
        </ul>

        <a
          href={BUSINESS_PHONE_TEL}
          className="dezora-header-call"
          aria-label={`Call Dezora Technologies on ${BUSINESS_PHONE_DISPLAY}`}
        >
          <i className="bi bi-telephone-fill" aria-hidden="true"></i>
          <span>{BUSINESS_PHONE_DISPLAY}</span>
        </a>

        <button
          type="button"
          className="dezora-action-trigger"
          onClick={handleBookSession}
          style={{ border: "none", cursor: "pointer" }}
        >
          <span>Book Session</span>
          <span className="dz-btn-circle-arrow" aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </span>
        </button>

        <button
          className={`dezora-sandwich-pack ${isMenuOpen ? "dz-pack-open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
