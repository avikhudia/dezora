import React from "react";
import { Link } from "react-router-dom";
import { globalAssurances, globalCountries, globalProcess } from "../data/globalPages";
import "./GlobalPages.css";

function ProcessAndAssurances() {
  return (
    <>
      <section className="dz-global-section alt">
        <div className="container">
          <p className="dz-global-kicker">How working together works</p>
          <h2>Clear scope, visible progress and milestone payments</h2>
          <p className="dz-global-lead">
            International work succeeds when expectations are written down. You always
            know what is being built, what it costs, when you will review it and what
            happens after launch.
          </p>
          <div className="dz-global-grid">
            {globalProcess.map(([title, text], index) => (
              <article className="dz-global-card" key={title}>
                <p className="dz-global-kicker">Step {index + 1}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="dz-global-section">
        <div className="container">
          <p className="dz-global-kicker">Before you commit</p>
          <h2>Trust signals you can check in writing</h2>
          <ul className="dz-global-list">
            {globalAssurances.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function InternationalHub() {
  return (
    <div className="dz-global-page">
      <section className="dz-global-hero">
        <div className="container">
          <p className="dz-global-kicker">Dezora Technologies · Based in India, working worldwide</p>
          <h1>Websites, software and marketing for businesses worldwide</h1>
          <p>
            Dezora is based in India and works with clients remotely across
            time zones. Lower operating costs mean honest starting prices, while direct
            communication means you speak with the team designing and building your project.
          </p>
          <div className="dz-global-actions">
            <Link className="dz-global-btn" to="/contact#contact-form">Book a free consultation</Link>
            <Link className="dz-global-btn-secondary" to="/blog/hire-web-developer-from-india-safely">
              How to hire safely from India
            </Link>
          </div>
        </div>
      </section>

      <section className="dz-global-section">
        <div className="container">
          <p className="dz-global-kicker">Choose your country</p>
          <h2>Local pricing, time-zone planning and a clear process</h2>
          <p className="dz-global-lead">
            Start with the page for your country to see starting prices in your currency,
            who we help and how reviews and payments are handled.
          </p>
          <div className="dz-global-grid">
            {globalCountries.map((country) => (
              <article className="dz-global-card" key={country.slug}>
                <h3>{country.country}</h3>
                <p>{country.audience}</p>
                <p className="dz-price">{country.pricing[1][1]}</p>
                <p>Business website starting price in {country.currency}. Final quote depends on written scope.</p>
                <Link to={`/international/${country.slug}`}>
                  Website development for {country.adjective} businesses →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessAndAssurances />
    </div>
  );
}

export function CountryPage({ slug }) {
  const country = globalCountries.find((item) => item.slug === slug) || globalCountries[0];

  return (
    <div className="dz-global-page">
      <section className="dz-global-hero">
        <div className="container">
          <p className="dz-global-kicker">International clients · {country.country}</p>
          <h1>Website development for {country.adjective} businesses, built in India</h1>
          <p>{country.audience}</p>
          <div className="dz-global-actions">
            <Link className="dz-global-btn" to="/contact#contact-form">Request a written quote</Link>
            <Link className="dz-global-btn-secondary" to="/services/web-development">
              Explore website development
            </Link>
          </div>
        </div>
      </section>

      <section className="dz-global-section">
        <div className="container">
          <p className="dz-global-kicker">Starting prices in {country.currency}</p>
          <h2>Honest starting points, final price by written scope</h2>
          <p className="dz-global-lead">
            Prices below are starting points for planning. Your proposal will confirm
            pages, features, content responsibility, timeline, payment milestones and
            what is not included before work begins.
          </p>
          <div className="dz-global-grid">
            {country.pricing.map(([name, price, text]) => (
              <article className="dz-global-card" key={name}>
                <h3>{name}</h3>
                <p className="dz-price">{price}</p>
                <p>{text}</p>
                <Link to="/contact#contact-form">Discuss this package →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dz-global-section alt">
        <div className="container">
          <p className="dz-global-kicker">Time zones and communication</p>
          <h2>Progress you can review without chasing updates</h2>
          <p className="dz-global-lead">{country.overlap}</p>
          <div className="dz-global-grid three">
            <article className="dz-global-card">
              <h3>Direct team access</h3>
              <p>Speak with the people designing and building the work, not a sales layer.</p>
              <Link to="/about-us">About Dezora Technologies →</Link>
            </article>
            <article className="dz-global-card">
              <h3>SEO built into launch</h3>
              <p>Page titles, descriptions, headings, internal links and sitemap are planned from the start.</p>
              <Link to="/services/seo-services">SEO services →</Link>
            </article>
            <article className="dz-global-card">
              <h3>Marketing after launch</h3>
              <p>Google Ads, Meta ads, content and reporting can continue with the same team.</p>
              <Link to="/services/digital-marketing">Digital marketing services →</Link>
            </article>
          </div>
        </div>
      </section>

      <ProcessAndAssurances />
    </div>
  );
}
