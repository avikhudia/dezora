import React from "react";
import { Link } from "react-router-dom";
import { blogPostBySlug, blogPosts } from "../data/blogPosts";
import "./GlobalPages.css";

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function BlogHub() {
  return (
    <div className="dz-global-page">
      <section className="dz-global-hero">
        <div className="container">
          <p className="dz-global-kicker">Dezora Insights</p>
          <h1>Practical guides on websites, SEO and growing online</h1>
          <p>
            Clear, honest articles for businesses in India and worldwide: what things
            cost, how long they take, what to ask before hiring and how to avoid expensive mistakes.
          </p>
        </div>
      </section>
      <section className="dz-global-section">
        <div className="container">
          <div className="dz-global-grid three">
            {blogPosts.map((post) => (
              <article className="dz-global-card" key={post.slug}>
                <p className="dz-global-kicker">{post.category}</p>
                <h2 style={{ fontSize: "1.45rem" }}>{post.title}</h2>
                <p>{post.description}</p>
                <p>
                  <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingTime}
                </p>
                <Link to={`/blog/${post.slug}`}>Read the guide →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function BlogPost({ slug }) {
  const post = blogPostBySlug(slug);
  if (!post) return null;

  return (
    <div className="dz-global-page">
      <section className="dz-global-hero">
        <div className="container">
          <div className="dz-article">
            <p className="dz-global-kicker">{post.category} · Dezora Insights</p>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
          </div>
        </div>
      </section>
      <section className="dz-global-section">
        <div className="container">
          <article className="dz-article">
            <div className="dz-blog-meta">
              <span>By Dezora Technologies</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingTime}</span>
            </div>
            <p>{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {(section.paragraphs || []).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list ? (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
            <aside className="dz-related-box">
              <h2>Next steps</h2>
              <ul>
                {post.related.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          </article>
        </div>
      </section>
    </div>
  );
}
