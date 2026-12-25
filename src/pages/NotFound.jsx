import { Link } from "react-router-dom";
import "./NotFound.css";

export default function NotFound() {
  return (
    <section className="dz-notfound">
      <div className="dz-notfound__card">
        <p className="dz-notfound__kicker">Error 404</p>
        <h1>Page not found</h1>
        <p>
          The page you requested is not available. Use one of the links below to continue
          browsing Dezora Technologies.
        </p>
        <nav className="dz-notfound__links" aria-label="Helpful pages">
          <Link to="/">Home</Link>
          <a href="/#services">Services</a>
          <Link to="/courses">Courses</Link>
          <Link to="/contact#contact-form">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
