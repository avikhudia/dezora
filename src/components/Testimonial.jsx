import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import "./Testimonial.css";

const testimonialsData = [
  {
    id: 1,
    code: "01",
    avatar: "RK",
    name: "Rahul Kumar",
    role: "Business Owner",
    rating: "5.0",
    quote:
      "Dezora Technologies helped us turn a basic digital presence into something professional, structured and genuinely useful for our business.",
    category: "DIGITAL MARKETING",
    link: "/services/digital-marketing",
    featured: false,
  },
  {
    id: 2,
    code: "02",
    avatar: "AS",
    name: "Aman Sharma",
    role: "Startup Founder",
    rating: "5.0",
    quote:
      "The team understood our idea quickly and delivered a modern website that feels premium, performs smoothly and represents our brand well.",
    category: "WEB DEVELOPMENT",
    link: "/services/web-development",
    featured: true,
  },
  {
    id: 3,
    code: "03",
    avatar: "NP",
    name: "Neha Patel",
    role: "Marketing Professional",
    rating: "4.9",
    quote:
      "What stood out was the clarity. Every step was explained properly, communication stayed smooth and the final execution felt thoughtfully done.",
    category: "IT SERVICES",
    link: "/services/software",
    featured: false,
  },
  {
    id: 4,
    code: "04",
    avatar: "VS",
    name: "Vishal Singh",
    role: "Dezora Technologies Learner",
    rating: "5.0",
    quote:
      "The training is practical and easy to follow. I worked with real tools and projects instead of only learning theory from slides.",
    category: "TECH EDUCATION",
    link: "/courses",
    featured: false,
  },
];

const Testimonial = () => {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const speedRef = useRef(0.65);
  const singleSetWidthRef = useRef(0);

  const countRef = useRef(null);
  const progressLineRef = useRef(null);

  // Drag interaction refs and state
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startPosRef = useRef(0);
  const hasMovedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  // 3 sets for infinite continuous looping
  const loopItems = [
    ...testimonialsData,
    ...testimonialsData,
    ...testimonialsData,
  ];

  const updateUI = () => {
    const setWidth = singleSetWidthRef.current;
    if (setWidth > 0) {
      const rawPos = ((positionRef.current % setWidth) + setWidth) % setWidth;
      const ratio = rawPos / setWidth; // 0 to 1

      if (countRef.current) {
        const storyNum = Math.min(4, Math.floor(ratio * 4) + 1);
        countRef.current.textContent = `0${storyNum} — 04`;
      }

      if (progressLineRef.current) {
        // Line travels across progress bar (100% - 38% width = 62% travel space)
        progressLineRef.current.style.left = `${(ratio * 62).toFixed(2)}%`;
      }
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateMeasurements = () => {
      singleSetWidthRef.current = track.scrollWidth / 3;
      speedRef.current =
        window.innerWidth < 576 ? 0.45 : window.innerWidth < 992 ? 0.55 : 0.7;
      updateUI();
    };

    updateMeasurements();
    window.addEventListener("resize", updateMeasurements);

    let visible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "80px" },
    );
    observer.observe(track);

    const animate = () => {
      const setWidth = singleSetWidthRef.current;
      if (visible && !document.hidden && !isDraggingRef.current && !isHoveredRef.current && setWidth > 0) {
        positionRef.current += speedRef.current;
        if (positionRef.current >= setWidth) {
          positionRef.current -= setWidth;
        } else if (positionRef.current < 0) {
          positionRef.current += setWidth;
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
        }
        updateUI();
      }
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    const handleWindowMouseMove = (e) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - startXRef.current;
      if (Math.abs(deltaX) > 4) {
        hasMovedRef.current = true;
      }
      const setWidth = singleSetWidthRef.current;
      let newPos = startPosRef.current - deltaX;
      if (setWidth > 0) {
        while (newPos >= setWidth) newPos -= setWidth;
        while (newPos < 0) newPos += setWidth;
      }
      positionRef.current = newPos;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
      }
      updateUI();
    };

    const handleWindowMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsDragging(false);
        setTimeout(() => {
          hasMovedRef.current = false;
        }, 100);
      }
    };

    window.addEventListener("mousemove", handleWindowMouseMove, { passive: true });
    window.addEventListener("mouseup", handleWindowMouseUp);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMeasurements);
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    if (e.button !== 0) return; // Only primary click
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    startPosRef.current = positionRef.current;
    hasMovedRef.current = false;
  };

  // Touch / Hand Scroll handlers (Mobile/Tablet swipe)
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    startPosRef.current = positionRef.current;
    hasMovedRef.current = false;
  };

  const handleTouchMove = (e) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - startXRef.current;
    const deltaY = e.touches[0].clientY - startYRef.current;

    // Detect horizontal scroll intent
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (Math.abs(deltaX) > 4) {
        hasMovedRef.current = true;
      }
      const setWidth = singleSetWidthRef.current;
      let newPos = startPosRef.current - deltaX;
      if (setWidth > 0) {
        while (newPos >= setWidth) newPos -= setWidth;
        while (newPos < 0) newPos += setWidth;
      }
      positionRef.current = newPos;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
      }
      updateUI();
    }
  };

  const handleTouchEnd = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsDragging(false);
      setTimeout(() => {
        hasMovedRef.current = false;
      }, 100);
    }
  };

  // Mouse wheel horizontal scroll
  const handleWheel = (e) => {
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;
    if (delta !== 0) {
      const setWidth = singleSetWidthRef.current;
      let newPos = positionRef.current + delta;
      if (setWidth > 0) {
        while (newPos >= setWidth) newPos -= setWidth;
        while (newPos < 0) newPos += setWidth;
      }
      positionRef.current = newPos;
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
      }
      updateUI();
    }
  };

  // Hover to pause
  const handleMouseEnter = () => {
    isHoveredRef.current = true;
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  // Prevent link click when dragging
  const handleCardClick = (e) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="dztest-section" id="testimonials">
      {/* Background Elements */}
      <div className="dztest-grid"></div>
      <div className="dztest-light-beam"></div>
      <div className="dztest-glow dztest-glow-one"></div>
      <div className="dztest-glow dztest-glow-two"></div>

      <div className="container position-relative">
        {/* =================================================
             TOP HEADING
        ================================================== */}
        <div className="dztest-heading">
          <div className="row align-items-end g-4">
            <div className="col-lg-7">
              <div className="dztest-kicker">
                <span></span>
                CLIENT VOICES
              </div>

              <h2>
                Built on work.
                <span>Remembered by results.</span>
              </h2>
            </div>

            <div className="col-lg-5">
              <div className="dztest-heading-side">
                <p>
                  Real experiences from businesses, professionals and learners
                  who trusted Dezora Technologies for digital growth,
                  technology and education.
                </p>

                <div className="dztest-trust-line">
                  <div className="dztest-stars">
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                    <i className="bi bi-star-fill"></i>
                  </div>

                  <span>TRUSTED EXPERIENCES</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =================================================
             TESTIMONIAL EXPERIENCE (DRAGGABLE & SWIPEABLE)
        ================================================== */}
        <div className="dztest-stage">
          {/* Top Meta */}
          <div className="dztest-stage-top">
            <div className="dztest-stage-label">
              <span className="dztest-live-dot"></span>
              STORIES FROM OUR ECOSYSTEM
            </div>

            <div className="dztest-stage-count" ref={countRef}>
              01 — 04
            </div>
          </div>

          {/* Moving Testimonial Track with Mouse and Touch Support */}
          <div
            className={`dztest-slider ${isDragging ? "is-dragging" : ""}`}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onWheel={handleWheel}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="dztest-track" ref={trackRef}>
              {loopItems.map((item, index) => (
                <article
                  className={`dztest-card ${
                    item.featured ? "dztest-card-featured" : ""
                  }`}
                  key={`${item.id}-${index}`}
                  onClick={handleCardClick}
                >
                  {item.featured && (
                    <div className="dztest-featured-tag">
                      <span></span>
                      FEATURED STORY
                    </div>
                  )}

                  <div className="dztest-card-head">
                    <div className="dztest-user">
                      <div className="dztest-avatar">{item.avatar}</div>

                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                      </div>
                    </div>

                    <div className="dztest-quote-mark">“</div>
                  </div>

                  <div className="dztest-rating">
                    <span>{item.rating}</span>

                    <div>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                    </div>
                  </div>

                  <blockquote>“{item.quote}”</blockquote>

                  <Link
                    to={item.link}
                    className="dztest-card-footer"
                    onClick={handleCardClick}
                    style={{ textDecoration: "none" }}
                  >
                    <span>{item.category}</span>
                    <i className="bi bi-arrow-up-right"></i>
                  </Link>

                  {item.featured && (
                    <div className="dztest-signal">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  )}

                  <div className="dztest-card-code">{item.code}</div>
                </article>
              ))}
            </div>
          </div>

          {/* =================================================
               BOTTOM STATUS
          ================================================== */}
          <div className="dztest-stage-bottom">
            <div className="dztest-progress">
              <span
                className="dztest-progress-line"
                ref={progressLineRef}
              ></span>
            </div>

            <div className="dztest-pause-note">
              <i className="bi bi-mouse"></i>
              <span>HOVER TO PAUSE STORIES</span>
            </div>
          </div>
        </div>

        {/* =================================================
             BOTTOM TRUST BAR
        ================================================== */}
        <div className="dztest-trust-bar">
          <div className="dztest-trust-item">
            <strong>4.9</strong>
            <div>
              <small>AVERAGE EXPERIENCE</small>
              <span>Across client feedback</span>
            </div>
          </div>

          <div className="dztest-trust-divider"></div>

          <div className="dztest-trust-item">
            <strong>3</strong>
            <div>
              <small>CONNECTED WORLDS</small>
              <span>Business • Tech • Education</span>
            </div>
          </div>

          <div className="dztest-trust-divider"></div>

          <Link to="/contact" className="dztest-cta">
            <span>Build Your Story</span>
            <i className="bi bi-arrow-up-right"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;