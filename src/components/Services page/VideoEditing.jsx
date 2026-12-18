import React, { useState } from "react";
import "./VideoEditing.css";
import EnquiryForm from "../EnquiryForm";

const faqData = [
  {
    question: "How do we send our raw video footage to your team?",
    answer:
      "You can upload your raw video footage and audio files via Google Drive, Dropbox, WeTransfer, or a private AWS S3 link. We handle files of any size without compression.",
  },
  {
    question: "Are background music and sound effects licensed for commercial use?",
    answer:
      "Yes, 100%. We use premium, fully licensed royalty-free music libraries (Epidemic Sound, Artlist) and sound design stems, guaranteeing zero copyright strikes on YouTube or social platforms.",
  },
  {
    question: "What is your typical turnaround time for edits?",
    answer:
      "Short-form reels and TikToks are delivered within 24 to 48 hours. Long-form YouTube videos or complex commercial edits typically take 3 to 5 business days per cut.",
  },
  {
    question: "Can you create animated subtitles and dynamic captions?",
    answer:
      "Yes! We specialize in high-retention animated captions (Hormozi style, sleek modern typography, colored emphasis keywords, and emojis) that drastically boost watch time.",
  },
  {
    question: "Do you offer monthly retainer packages for content creators?",
    answer:
      "Yes. Most of our clients prefer our monthly creator and agency retainers, providing consistent batches of edited reels and YouTube videos every week.",
  },
];

function VideoEditing() {
  const [activeFaq, setActiveFaq] = useState(0);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="wdx-component-wrapper">
      {/* HERO */}
      <section className="wdx-hero">
        <div className="wdx-hero-grid"></div>
        <div className="wdx-hero-beam"></div>

        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <div className="wdx-breadcrumb">
                <a href="/">Home</a>
                <i className="bi bi-chevron-right"></i>
                <a href="/#services">Services</a>
                <i className="bi bi-chevron-right"></i>
                <span>Video Editing</span>
              </div>

              <div className="wdx-hero-label">
                <span></span>
                DEZORA MEDIA PRODUCTION STUDIO
              </div>

              <h1>
                Stories that
                <span>hook and convert.</span>
              </h1>

              <p className="wdx-hero-copy">
                We produce high-retention short-form reels, cinematic commercial
                brand films, viral YouTube edits, and corporate videos with dynamic
                motion graphics and studio-grade sound engineering.
              </p>

              <div className="wdx-hero-actions">
                <a href="#pricing" className="wdx-primary-btn">
                  View Packages
                  <i className="bi bi-arrow-up-right"></i>
                </a>

                <a href="#process" className="wdx-secondary-btn">
                  <i className="bi bi-play-circle"></i>
                  Explore Process
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="wdx-visual">
                <div className="wdx-browser">
                  <div className="wdx-browser-top">
                    <span></span>
                    <span></span>
                    <span></span>

                    <div className="wdx-browser-url">
                      dezoratechnologies.com / timeline-studio
                    </div>
                  </div>

                  <div className="wdx-browser-body">
                    <div className="wdx-code-window">
                      <div className="wdx-code-title">
                        NLE TIMELINE / 06
                      </div>

                      <div className="wdx-code-main">
                        Cut.
                        <br />
                        Grade.
                        <br />
                        <span>Captivate.</span>
                      </div>

                      <div className="wdx-code-lines">
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="wdx-float-card wdx-float-one">
                  <strong>4K 60FPS</strong>
                  <span>Color Graded Master</span>
                </div>

                <div className="wdx-float-card wdx-float-two">
                  <strong>Sound FX</strong>
                  <span>Layered Foley & Mix</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS */}
      <div className="wdx-stats">
        <div className="container">
          <div className="wdx-stats-shell">
            <div className="wdx-stat">
              <strong>4K</strong>
              <span>Ultra HD Masters</span>
            </div>

            <div className="wdx-stat">
              <strong>85%+</strong>
              <span>Viewer Retention</span>
            </div>

            <div className="wdx-stat">
              <strong>Sound</strong>
              <span>Multi-Track Design</span>
            </div>

            <div className="wdx-stat">
              <strong>Fast</strong>
              <span>48h Fast Turnaround</span>
            </div>
          </div>
        </div>
      </div>

      {/* OVERVIEW */}
      <section className="wdx-section wdx-overview">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="wdx-overview-copy">
                <div className="wdx-kicker">SERVICE OVERVIEW</div>

                <h2 className="wdx-title">
                  More than simple cuts.
                  <span>High-retention storytelling.</span>
                </h2>

                <p className="wdx-desc">
                  From split-second pattern interrupts and seamless B-roll pacing
                  to DaVinci color grading and multi-layered SFX, we engineer
                  video that grabs viewer attention immediately and holds it.
                </p>

                <div className="wdx-check-list">
                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    High-Retention Pacing
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Cinematic Color Grading
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Layered Sound Design
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    2D/3D Motion Graphics
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Multi-Aspect Deliverables
                  </div>

                  <div className="wdx-check">
                    <i className="bi bi-check-lg"></i>
                    Dynamic Subtitles & Text
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="wdx-overview-panel">
                <small>WHAT WE OPTIMIZE</small>

                <h3>
                  Engineered for
                  <span>maximum watch time.</span>
                </h3>

                <div className="wdx-feature-stack">
                  <div className="wdx-feature-row">
                    <span>First 3 Seconds</span>
                    <strong>Irresistible Hook</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Rhythm & Pacing</span>
                    <strong>Pattern Interrupts</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Audio Experience</span>
                    <strong>Multi-Track SFX</strong>
                  </div>

                  <div className="wdx-feature-row">
                    <span>Visual Color</span>
                    <strong>Cinematic Grade</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCOPE */}
      <section className="wdx-section wdx-types">
        <div className="container">
          <div className="row g-4 align-items-center mb-5">
            <div className="col-lg-8">
              <div className="wdx-kicker">VIDEO PRODUCTION FORMATS</div>

              <h2 className="wdx-title">
                Versatile media craft.
                <span>Tailored for every platform.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                Whether you need high-volume vertical reels or broadcast-quality
                brand films, our editors craft for your exact target audience.
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-phone"></i>
                </div>
                <h3>Reels, Shorts & TikToks</h3>
                <p>
                  High-velocity vertical videos with kinetic captions, sound
                  effects, zooms, and retention-maximizing pacing.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-youtube"></i>
                </div>
                <h3>YouTube Long-Form Videos</h3>
                <p>
                  Documentary, vlog, education, and commentary videos edited with
                  cinematic pacing, relevant B-roll, and visual punch.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-camera-reels"></i>
                </div>
                <h3>Commercial Brand Films</h3>
                <p>
                  Polished corporate films, client testimonials, and brand
                  manifestos that position your firm as an undisputed leader.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-cart3"></i>
                </div>
                <h3>Product Promo & Ad Edits</h3>
                <p>
                  Punchy 15–30s e-commerce, software demo, and performance ads
                  engineered to stop the feed and drive direct purchases.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-mic"></i>
                </div>
                <h3>Podcast Video Production</h3>
                <p>
                  Multi-cam switching, studio audio cleanup, speaker framing,
                  and extracting bite-sized viral clips from long conversations.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-xl-4">
              <div className="wdx-type-card">
                <div className="wdx-type-icon">
                  <i className="bi bi-magic"></i>
                </div>
                <h3>Motion Graphics & Intros</h3>
                <p>
                  Custom animated logo reveals, lower thirds, 3D product renders,
                  and animated graphical charts for sophisticated visual polish.
                </p>
                <a href="#pricing">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="wdx-section wdx-tools">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-lg-8">
              <div className="wdx-kicker">POST-PRODUCTION SUITE</div>

              <h2 className="wdx-title">
                Hollywood-grade software
                <span>for precision cuts.</span>
              </h2>
            </div>

            <div className="col-lg-4">
              <p className="wdx-desc mb-0">
                We work in industry-standard NLEs, dedicated color suites, and
                sound processing engines for pristine audiovisual delivery.
              </p>
            </div>
          </div>

          <div className="wdx-tool-grid">
            <div className="wdx-tool">
              <i className="bi bi-film"></i>
              <strong>Premiere Pro</strong>
              <span>NLE Video Editing</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-magic"></i>
              <strong>After Effects</strong>
              <span>Motion Graphics & VFX</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-palette"></i>
              <strong>DaVinci Resolve</strong>
              <span>Color Grading & Looks</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-soundwave"></i>
              <strong>Adobe Audition</strong>
              <span>Audio Mixing & Denoise</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-box"></i>
              <strong>Blender</strong>
              <span>3D Product Animations</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-music-note-beamed"></i>
              <strong>Artlist & Epidemic</strong>
              <span>Licensed Audio Stems</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-camera-video"></i>
              <strong>Final Cut Pro</strong>
              <span>Mac Native Optimization</span>
            </div>

            <div className="wdx-tool">
              <i className="bi bi-phone"></i>
              <strong>CapCut Pro</strong>
              <span>Viral Social Formats</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="wdx-section wdx-process" id="process">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">POST-PRODUCTION PIPELINE</div>

            <h2 className="wdx-title">
              From raw camera footage to
              <span>cinematic master.</span>
            </h2>
          </div>

          <div className="wdx-process-list">
            <div className="wdx-process-item">
              <div className="wdx-process-number">01</div>
              <div>
                <h3>Footage Ingestion & Logging</h3>
                <p>
                  We catalog all A-roll, B-roll, screen recordings, and audio
                  tracks, selecting the most compelling takes.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">02</div>
              <div>
                <h3>Story Assembly & Rough Cut</h3>
                <p>
                  We eliminate awkward pauses, tangents, and filler words,
                  crafting a brisk, engaging narrative backbone.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">03</div>
              <div>
                <h3>Pacing, B-Roll & Transitions</h3>
                <p>
                  We inject relevant B-roll, kinetic zooms, visual metaphors,
                  and smooth pattern interrupts every 3 to 5 seconds.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">04</div>
              <div>
                <h3>DaVinci Resolve Color Grading</h3>
                <p>
                  We balance exposure, fix skin tones, and apply custom cinematic
                  color looks matching your brand identity.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>

            <div className="wdx-process-item">
              <div className="wdx-process-number">05</div>
              <div>
                <h3>Sound Design, SFX & 4K Export</h3>
                <p>
                  We mix dialog, add swooshes, risers, and impact hits, balance
                  volume to broadcast standards, and render crystal-clear 4K files.
                </p>
              </div>
              <div className="wdx-process-icon">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="wdx-section wdx-pricing" id="pricing">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">VIDEO EDITING PACKAGES</div>

            <h2 className="wdx-title">
              Clear editing tiers.
              <span>Fast turnarounds.</span>
            </h2>

            <p className="wdx-desc">
              All packages include full commercial music licensing, color grading,
              sound design, and multiple aspect-ratio exports.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">STARTER</div>
                <h3>Shorts & Reels Pack</h3>
                <p>
                  Ideal for creators, founders, and personal brands building an
                  audience on Instagram and YouTube Shorts.
                </p>

                <div className="wdx-price">
                  ₹9,999
                  <small>pack of 5</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>5 vertical reels (up to 60s each)</li>
                  <li><i className="bi bi-check2"></i>Dynamic animated subtitles</li>
                  <li><i className="bi bi-check2"></i>Sound effects & music licensing</li>
                  <li><i className="bi bi-check2"></i>Color grade & pattern interrupts</li>
                  <li><i className="bi bi-check2"></i>48-hour delivery per batch</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Start Reels Pack
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card featured">
                <div className="wdx-price-badge">MOST POPULAR</div>
                <h3>Channel & Growth Retainer</h3>
                <p>
                  Complete monthly editing engine for serious YouTube creators,
                  agencies, and growing businesses.
                </p>

                <div className="wdx-price">
                  ₹24,999
                  <small>/ month</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>15 Short-form reels OR 4 Long YouTube videos</li>
                  <li><i className="bi bi-check2"></i>DaVinci cinematic color grade</li>
                  <li><i className="bi bi-check2"></i>Multi-track sound design & foley</li>
                  <li><i className="bi bi-check2"></i>Custom 2D motion graphics & lower thirds</li>
                  <li><i className="bi bi-check2"></i>Click-worthy thumbnail guidance</li>
                  <li><i className="bi bi-check2"></i>Dedicated editor & WhatsApp channel</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Choose Growth Retainer
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="wdx-price-card">
                <div className="wdx-price-badge">COMMERCIAL</div>
                <h3>Brand Film Production</h3>
                <p>
                  High-end corporate documentaries, TV commercials, and product
                  launch films engineered for maximum prestige.
                </p>

                <div className="wdx-price">
                  Custom
                  <small>quote</small>
                </div>

                <ul className="wdx-price-list">
                  <li><i className="bi bi-check2"></i>4K ProRes master file delivery</li>
                  <li><i className="bi bi-check2"></i>Script doctoring & storyboarding</li>
                  <li><i className="bi bi-check2"></i>Professional voiceover mastering</li>
                  <li><i className="bi bi-check2"></i>Advanced 3D VFX & product motion</li>
                  <li><i className="bi bi-check2"></i>Full broadcast commercial license</li>
                </ul>

                <a href="/contact" className="wdx-price-btn">
                  Request Commercial
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="wdx-section wdx-deliverables">
        <div className="container">
          <div className="wdx-section-head">
            <div className="wdx-kicker">WHAT YOU RECEIVE</div>

            <h2 className="wdx-title">
              Complete audiovisual assets.
              <span>Ready to broadcast.</span>
            </h2>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-camera-reels"></i>
                <h4>4K Ultra HD Masters</h4>
                <p>
                  High-bitrate H.264, H.265, and Apple ProRes renders engineered
                  for flawless clarity on retina screens.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-aspect-ratio"></i>
                <h4>Multi-Aspect Formats</h4>
                <p>
                  Exports ready in 16:9 (YouTube), 9:16 (Reels/TikTok), and
                  1:1 (Feed) optimized for each platform.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-music-note-beamed"></i>
                <h4>Commercial Audio Licenses</h4>
                <p>
                  Full legal documentation verifying royalty-free audio rights
                  protecting you from monetization claims.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-xl-3">
              <div className="wdx-deliverable-card">
                <i className="bi bi-layers"></i>
                <h4>Motion Graphics Templates</h4>
                <p>
                  Reusable lower-thirds, title cards, and animated brand stings
                  delivered for recurring use.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="wdx-section wdx-faq">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              <div className="wdx-kicker">COMMON QUESTIONS</div>

              <h2 className="wdx-title">
                Everything you need
                <span>to know.</span>
              </h2>

              <p className="wdx-desc mt-4">
                Have questions about sending files, music licenses, or video
                revisions? Here are answers to common questions.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="wdx-faq-shell">
                <div className="accordion wdx-accordion" id="videoEditingFaq">
                  {faqData.map((item, index) => {
                    const isOpen = activeFaq === index;

                    return (
                      <div className="accordion-item" key={index}>
                        <h2 className="accordion-header">
                          <button
                            className={`accordion-button ${!isOpen ? "collapsed" : ""}`}
                            type="button"
                            onClick={() => toggleFaq(index)}
                            aria-expanded={isOpen}
                          >
                            {item.question}
                          </button>
                        </h2>

                        <div
                          className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
                        >
                          <div className="accordion-body">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryForm kind="service" topic="Video Editing" heading="Enquire about video editing" intro="Share the project you have in mind. This enquiry goes to the Dezora Technologies team." />

      {/* FINAL CTA */}
      <section className="wdx-final" id="contact">
        <div className="container">
          <div className="wdx-final-shell">
            <div className="row align-items-end g-4">
              <div className="col-lg-8">
                <h2>
                  Ready to turn views into loyal fans?
                  <span>Let’s start editing.</span>
                </h2>

                <p>
                  Share your raw footage links, inspiration references, and
                  goals. We’ll deliver a high-impact edit that captivates your audience.
                </p>

                <a href="/contact" className="wdx-primary-btn">
                  Start Video Project
                  <i className="bi bi-arrow-up-right"></i>
                </a>
              </div>

              <div className="col-lg-4 text-lg-end">
                <div
                  style={{
                    color: "#7f878b",
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: "1.3px",
                  }}
                >
                  DEZORA TECHNOLOGIES
                  <br />
                  <br />
                  WEB • SOFTWARE • MARKETING • EDUCATION
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default VideoEditing;
