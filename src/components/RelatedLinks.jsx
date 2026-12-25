import { Link, useLocation } from "react-router-dom";
import { relatedByPath } from "../relatedLinks";
import "./RelatedLinks.css";

export default function RelatedLinks() {
  const { pathname } = useLocation();
  const related = relatedByPath[pathname];
  if (!related) return null;

  return (
    <section className="dz-related" aria-labelledby="dz-related-title">
      <div className="container">
        <h2 id="dz-related-title">Related pages</h2>
        <p>Continue with a matching course, another service, or a conversation with our team.</p>
        <div className="dz-related-links">
          {related.course && <Link to={related.course.href}>{related.course.label}</Link>}
          {related.service && <Link to={related.service.href}>{related.service.label}</Link>}
          {related.extra && <Link to={related.extra.href}>{related.extra.label}</Link>}
          {related.services?.map((item) => (
            <Link key={item.href} to={item.href}>{item.label}</Link>
          ))}
          <Link to="/contact#contact-form" data-cta="Contact Dezora">Contact Dezora Technologies</Link>
        </div>
      </div>
    </section>
  );
}
