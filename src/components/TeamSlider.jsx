import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { teamMembers } from "../data/team";
import "./TeamSlider.css";

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function circularOffset(index, active, total) {
  let offset = index - active;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export default function TeamSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const touchStartX = useRef(null);
  const stageRef = useRef(null);
  const total = teamMembers.length;

  const move = useCallback(
    (step) => setActive((current) => (current + step + total) % total),
    [total],
  );

  // Section screen par na ho to auto-slide band: peeche lag nahi hoga
  useEffect(() => {
    if (typeof window === "undefined" || !stageRef.current) return undefined;
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new window.IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || typeof window === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => move(1), 2000);
    return () => window.clearInterval(timer);
  }, [move, paused, inView]);

  const cards = useMemo(
    () =>
      teamMembers.map((member, index) => ({
        member,
        index,
        offset: circularOffset(index, active, total),
      })),
    [active, total],
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 42) move(delta < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  return (
    <section className="dz-team" aria-labelledby="dz-team-title">
      <div className="container">
        <div className="dz-team-heading">
          <h2 id="dz-team-title">Our Team</h2>
        </div>

        <div
          ref={stageRef}
          className="dz-team-stage"
          role="region"
          aria-roledescription="carousel"
          aria-label="Dezora Technologies team members"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0].clientX;
            setPaused(true);
          }}
          onTouchEnd={(event) => {
            handleTouchEnd(event);
            setPaused(false);
          }}
        >
          {cards.map(({ member, index, offset }) => {
            const isActive = offset === 0;
            const absOffset = Math.abs(offset);
            // Sirf dikhne wale card (center ke aas-paas 4) paint honge,
            // baaki hidden rahenge taaki blur/shadow/image ka bojh na pade
            const isFar = absOffset > 4;
            const isNear = absOffset <= 2;
            return (
              <button
                type="button"
                key={`${member.name}-${index}`}
                className={`dz-team-card${isActive ? " is-active" : ""}${isNear ? " is-near" : ""}${isFar ? " is-far" : ""}`}
                style={{
                  "--offset": offset,
                  "--abs-offset": Math.abs(offset),
                  "--hue": (index * 47) % 360,
                  zIndex: total - Math.abs(offset),
                }}
                onClick={() => setActive(index)}
                aria-label={`${member.name}, ${member.role}${isActive ? ", currently shown" : ", show this team member"}`}
                aria-current={isActive ? "true" : undefined}
                tabIndex={absOffset <= 2 ? 0 : -1}
                aria-hidden={isFar || undefined}
              >
                {member.photo && !isFar ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="dz-team-photo"
                    width={320}
                    height={440}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                ) : (
                  <span className="dz-team-avatar" aria-hidden="true">
                    {initials(member.name)}
                  </span>
                )}
                <span className="dz-team-meta">
                  <span className="dz-team-name">{member.name}</span>
                  <span className="dz-team-role">{member.role}</span>
                  <span className="dz-team-focus">{member.focus}</span>
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
