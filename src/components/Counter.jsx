import React, { useEffect, useRef, useState } from "react";
import "./Counter.css";

const stats = [
  {
    number: "360+",
    title: "Projects Delivered",
    text: "Real websites live for businesses in India and abroad.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="7.5" width="18" height="12.5" rx="2.5" />
        <path d="M8.5 7.5V6a2.5 2.5 0 0 1 2.5-2.5h2A2.5 2.5 0 0 1 15.5 6v1.5" />
        <path d="M3 13h18" opacity="0.55" />
        <path d="m9.8 16.2 1.6 1.6 3-3.2" stroke="#68df82" />
      </svg>
    ),
  },
  {
    number: "15",
    title: "Online Tools",
    text: "Useful tools for students, shops and offices, with no sign-up.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 6.5a4.2 4.2 0 0 1 5.6-4L17.6 5l1.4 2.4 2.9-.6a4.2 4.2 0 0 1-5.5 3.7L8 19.1a2 2 0 0 1-2.8 0l-1.3-1.3a2 2 0 0 1 0-2.8l8.6-8.5z" />
        <path d="m18.5 15.5.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6.6-1.7z" fill="#68df82" stroke="none" />
      </svg>
    ),
  },
  {
    number: "9",
    title: "Digital Services",
    text: "Web, SEO, marketing, design, video, apps and software.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="3.5" opacity="0.55" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="3.5" opacity="0.55" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
        <circle cx="17" cy="17" r="1.3" fill="#68df82" stroke="none" />
      </svg>
    ),
  },
  {
    number: "5",
    title: "Global Focus Markets",
    text: "USA, UAE, UK, Canada and Australia, with remote delivery worldwide.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" opacity="0.55" />
        <path d="M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />
        <circle cx="17.6" cy="6.4" r="1.5" fill="#68df82" stroke="none" />
      </svg>
    ),
  },
];

// Shows the real number first (including in prerendered HTML), then
// animates "360+" from 0 to 360 (keeping the +) when it scrolls into view.
function AnimatedNumber({ value, start }) {
  const target = parseInt(value, 10) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const [display, setDisplay] = useState(null);

  useEffect(() => {
    if (!start) return;
    let frame;
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return (
    <>
      {display ?? target}
      {suffix}
    </>
  );
}

function CounterCard({ number, title, text, icon, delay, start }) {
  return (
    <div className="counter-card" style={{ animationDelay: `${delay}s` }}>
      <span className="counter-line"></span>
      <div className="counter-shine"></div>
      <div className="counter-icon-wrap">
        <div className="counter-icon-glow"></div>
        <span className="counter-icon" aria-hidden="true">{icon}</span>
      </div>
      <h3 className="counter-number">
        <AnimatedNumber value={number} start={start} />
      </h3>
      <h4 className="counter-title">{title}</h4>
      <p className="counter-text">{text}</p>
    </div>
  );
}

function Counter() {
  const sectionRef = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="counter-section" ref={sectionRef}>
      <div className="counter-bg counter-bg-1"></div>
      <div className="counter-bg counter-bg-2"></div>
      <div className="counter-container">
        <div className="counter-heading">
          <span className="counter-tag">Our Impact</span>
          <h2>
            Dezora in <span>Numbers</span>
          </h2>
          <p>Real work, real tools and global delivery from one team.</p>
        </div>
        <div className="counter-grid">
          {stats.map((item, index) => (
            <CounterCard
              key={item.title}
              {...item}
              delay={index * 0.12}
              start={start}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Counter;