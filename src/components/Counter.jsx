import React from "react";
import "./Counter.css";

// Keep these numbers factual and easy to verify from the website itself.
// Do not add project, student or satisfaction claims here without proof.
// The real value is rendered directly so crawlers and no-JS visitors never see 0.
const stats = [
  {
    number: 9,
    title: "Digital Services",
    text: "Web, SEO, marketing, design, video, apps and software.",
    icon: "💼",
  },
  {
    number: 8,
    title: "Practical Courses",
    text: "Job-ready training at Dezora Tech Institute in Abohar.",
    icon: "⭐",
  },
  {
    number: 4,
    title: "Global Focus Markets",
    text: "USA, UK, Canada and Australia, with remote delivery worldwide.",
    icon: "🚀",
  },
  {
    number: 1,
    title: "Connected Team",
    text: "Design, development, marketing and training under one roof.",
    icon: "🤝",
  },
];

function CounterCard({ number, title, text, icon, delay }) {
  return (
    <div className="counter-card" style={{ animationDelay: `${delay}s` }}>
      <span className="counter-line"></span>
      <div className="counter-shine"></div>
      <div className="counter-icon-wrap">
        <div className="counter-icon-glow"></div>
        <span className="counter-icon" aria-hidden="true">{icon}</span>
      </div>
      <h3 className="counter-number">{number}</h3>
      <h4 className="counter-title">{title}</h4>
      <p className="counter-text">{text}</p>
    </div>
  );
}

function Counter() {
  return (
    <section className="counter-section">
      <div className="counter-bg counter-bg-1"></div>
      <div className="counter-bg counter-bg-2"></div>
      <div className="counter-container">
        <div className="counter-heading">
          <h2>
            What Dezora <span>Brings Together</span>
          </h2>
          <p>Services, training and global delivery from one team in Abohar.</p>
        </div>
        <div className="counter-grid">
          {stats.map((item, index) => (
            <CounterCard key={item.title} {...item} delay={index * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Counter;
