import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribeNoop = () => () => {};
const getClientMounted = () => true;
const getServerMounted = () => false;
import { Link } from "react-router-dom";
import "./Course.css";
import img1 from "../assets/web design.webp";
import img4 from "../assets/graphic design.webp";
import img2 from "../assets/digital marketing.webp";
import img3 from "../assets/video edit.webp";
import img5 from "../assets/basic computer.webp";
import dezoraLogo from "../assets/Dezora_logo.png";

const PortfolioSlider = () => {
  const trackRef = useRef(null);
  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const speedRef = useRef(0.6);
  const singleSetWidthRef = useRef(0);

  // Drag interaction refs and state
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startPosRef = useRef(0);
  const hasMovedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const mounted = useSyncExternalStore(subscribeNoop, getClientMounted, getServerMounted);

  const portfolioItems = [
    {
      id: 1,
      image: img1,
      category: "Full Stack",
      title: "Web Development",
      description: "Complete UI/UX Design, Modern Frameworks & Full Stack Development.",
      link: "/course/web-development",
    },
    {
      id: 2,
      image: img2,
      category: "Marketing",
      title: "Digital Marketing",
      description: "SEO, Meta Ads, Google Ads, Content Strategy & Growth Hacking.",
      link: "/course/digital-marketing",
    },
    {
      id: 3,
      image: img3,
      category: "Creative Arts",
      title: "Video Editing",
      description: "Adobe Premiere Pro, After Effects, DaVinci & Viral Content Creation.",
      link: "/course/video-editing",
    },
    {
      id: 4,
      image: img4,
      category: "Graphic Design",
      title: "Graphic Design",
      description: "Photoshop, Illustrator, Figma, Brand Identity & Commercial Creatives.",
      link: "/course/graphic-design",
    },
    {
      id: 5,
      image: img5,
      category: "Computer Literacy",
      title: "Basic Computer",
      description: "Windows OS, MS Word, Excel, PowerPoint & Workplace Digital Skills.",
      link: "/course/basic-computer",
    },
    {
      id: 6,
      image: "/images/typing-course.webp",
      category: "Professional Skills",
      title: "Typing Course",
      description: "High-Speed Touch Typing & Accuracy in Hindi & English.",
      link: "/course/typing-course",
    },
  ];

  // Prerender only one set for crawlers; add loop copies after mount for the slider.
  const loopItems = mounted
    ? [...portfolioItems, ...portfolioItems, ...portfolioItems]
    : portfolioItems;

  useEffect(() => {
    if (!mounted) return undefined;
    const track = trackRef.current;
    if (!track) return undefined;

    const updateMeasurements = () => {
      singleSetWidthRef.current = track.scrollWidth / 3;
      speedRef.current = window.innerWidth < 576 ? 0.4 : window.innerWidth < 992 ? 0.5 : 0.65;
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
      if (visible && !document.hidden && !isDraggingRef.current && setWidth > 0) {
        positionRef.current += speedRef.current;
        if (positionRef.current >= setWidth) {
          positionRef.current -= setWidth;
        } else if (positionRef.current < 0) {
          positionRef.current += setWidth;
        }
        track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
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
    };

    const handleWindowMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsDragging(false);
        setTimeout(() => {
          hasMovedRef.current = false;
        }, 80);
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
  }, [mounted]);

  // Mouse Drag handlers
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
    }
  };

  const handleTouchEnd = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsDragging(false);
      setTimeout(() => {
        hasMovedRef.current = false;
      }, 80);
    }
  };

  // Mouse wheel horizontal scroll
  const handleWheel = (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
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
    }
  };

  // Prevent click during drag
  const handleCardClick = (e) => {
    if (hasMovedRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section className="ps-section" id="courses">
      <div className="ps-container">
        <div className="course-heading">
          <h2 className="course-text">Learn Skills at Dezora Tech Institute</h2>
          <p className="course-ph">
            Join hands-on courses: Web Development, Digital Marketing, Graphic Design,
            Video Editing, UI/UX, App Development, Basic Computer and Typing. Learn by building
            real projects, with guidance from trainers who have more than 5 years of industry experience.
          </p>
        </div>

        <div
          className={`ps-slider ${isDragging ? "is-dragging" : ""}`}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onWheel={handleWheel}
        >
          <div className="ps-track" ref={trackRef}>
            {loopItems.map((item, index) => (
              <div className="ps-item" key={`${item.id}-${index}`} aria-hidden={index >= portfolioItems.length}>
                <div className="ps-card" onClick={handleCardClick}>
                  <img src={item.image} alt={index >= portfolioItems.length ? "" : `${item.title} course at Dezora Tech Institute`} className="ps-image" width="1080" height="1080" loading="lazy" decoding="async" />

                  <div className="ps-visible">
                    {item.showLogo ? (
                      <div className="ps-logo-box">
                        <img src={dezoraLogo} alt="Dezora logo" width="86" height="96" loading="lazy" decoding="async" />
                      </div>
                    ) : (
                      <h3>{item.title}</h3>
                    )}
                  </div>

                  <div className="ps-overlay">
                    <span className="ps-badge">{item.category}</span>
                    <p className="ps-overlay-title">{item.title}</p>
                    <p>{item.description}</p>
                    <Link to={item.link} onClick={handleCardClick} aria-label={`View ${item.title.replace(/ Course$/, "")} course`} tabIndex={index >= portfolioItems.length ? -1 : undefined}>
                      View {item.title.replace(/ Course$/, "")} Course →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSlider;