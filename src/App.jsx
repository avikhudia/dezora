import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";

import Home from "./pages/Home";
import "./components/Loader.css";

// Lazy loading pages
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Contact = lazy(() => import("./pages/Contact"));
const Verify = lazy(() => import("./pages/Verify"));
const Admin = lazy(() => import("./pages/Admin"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const Support = lazy(() => import("./pages/Support"));

// Services Pages Lazy Loading
const WebDevelopment = lazy(() => import("./components/Services page/WebDevelopment"));
const WebDesign = lazy(() => import("./components/Services page/WebDesign"));
const UIUXDesigning = lazy(() => import("./components/Services page/UIUXDesigning"));
const DigitalMarketing = lazy(() => import("./components/Services page/DigitalMarketing"));
const GraphicDesigen = lazy(() => import("./components/Services page/GraphicDesigen"));
const VideoEditing = lazy(() => import("./components/Services page/VideoEditing"));
const AppDevelopment = lazy(() => import("./components/Services page/AppDevelopment"));
const SEOServices = lazy(() => import("./components/Services page/SEOServices"));
const Software = lazy(() => import("./components/Services page/Software"));

// Course Pages Lazy Loading
const CoursesHub = lazy(() => import("./components/Course page/CoursesHub"));
const WebDevelopmentCourse = lazy(() => import("./components/Course page/WebDevelopmentCourse"));
const DigitalMarketingCourse = lazy(() => import("./components/Course page/DigitalMarketingCourse"));
const VideoEditingCourse = lazy(() => import("./components/Course page/VideoEditingCourse"));
const GraphicDesignCourse = lazy(() => import("./components/Course page/GraphicDesignCourse"));
const BasicComputerCourse = lazy(() => import("./components/Course page/BasicComputerCourse"));
const TypingCourse = lazy(() => import("./components/Course page/TypingCourse"));
const UIUXDesignCourse = lazy(() => import("./components/Course page/UIUXDesignCourse"));
const AppDevelopmentCourse = lazy(() => import("./components/Course page/AppDevelopmentCourse"));


import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import FloatingActions from "./components/FloatingActions";

// Global style injection for the Top Progress Bar
const globalStyles = `
  @keyframes topBarProgress {
    0% { transform: scaleX(0); }
    20% { transform: scaleX(0.25); }
    60% { transform: scaleX(0.55); }
    85% { transform: scaleX(0.75); }
    100% { transform: scaleX(0.88); } 
  }
  @keyframes pulseGlow {
    0%, 100% { opacity: 0.6; }
    50% { opacity: 1; }
  }
`;

const loadingBarStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "2.5px",
  background: "linear-gradient(90deg, #2563eb, #3b82f6, #10b981)",
  zIndex: 99999,
  boxShadow: "0 1px 8px rgba(59, 130, 246, 0.4)",
  animation: "topBarProgress 3s cubic-bezier(0.1, 0.85, 0.25, 1) forwards, pulseGlow 1.5s ease-in-out infinite",
  transformOrigin: "0% 50%",
  willChange: "transform",
};

// Full Screen Premium Component
const FullPremiumLoader = () => (
  <div className="premium-loader-wrap">
    <div className="premium-loader-backdrop" />
    <div className="premium-loader">
      <span />
      <span />
      <span />
    </div>
  </div>
);

// Unified Combined Fallback Loader
const CombinedLoader = () => (
  <>
    <style>{globalStyles}</style>
    <div style={loadingBarStyle} />
    <FullPremiumLoader />
  </>
);

// Page wrapper tool for triggering .route-fade-shell dynamically
const FadeRouteShell = ({ children }) => {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setVisible(true);
    });
    return () => cancelAnimationFrame(timer);
  }, [location]);

  return (
    <div className={`route-fade-shell ${visible ? "is-visible" : ""}`}>
      {children}
    </div>
  );
};

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  useEffect(() => {
    const titles = {
      "/": "Dezora Technologies | Websites, Marketing & Innovation",
      "/AboutUs": "About Us | Dezora Technologies",
      "/contact": "Contact Us | Dezora Technologies",
      "/verify": "Student Certificate Verification | Dezora Technologies",
      "/courses": "Courses Hub | Dezora Technologies",
      "/course": "Courses Hub | Dezora Technologies",
      "/privacy-policy": "Privacy Policy | Dezora Technologies",
      "/terms-conditions": "Terms & Conditions | Dezora Technologies",
      "/terms": "Terms & Conditions | Dezora Technologies",
      "/support": "Help & Support | Dezora Technologies",
      "/WebDevelopment": "Web Development Services | Dezora Technologies",
      "/services/web-development": "Web Development Services | Dezora Technologies",
      "/services/digital-marketing": "Digital Marketing Services | Dezora Technologies",
      "/services/ui-ux": "UI/UX Design Services | Dezora Technologies",
      "/services/software": "Custom Software Development | Dezora Technologies",
      "/services/seo-services": "SEO Services | Dezora Technologies",
      "/services/app-development": "App Development Services | Dezora Technologies",
      "/services/graphic-design": "Graphic Design Services | Dezora Technologies",
      "/services/video-editing": "Video Editing Services | Dezora Technologies",
    };

    if (location.pathname.startsWith("/admin")) {
      document.title = "Admin Portal | Dezora Technologies";
    } else {
      document.title =
        titles[location.pathname] ||
        "Dezora Technologies | Websites, Marketing & Innovation";
    }
  }, [location.pathname]);

  return (
    <div className="app-layout">
      <ScrollToTop /> 
      {!isAdminRoute && <Header />}

      <main className="app-main-content">
        {/* Modern Suspense with premium dynamic dots feedback */}
        <Suspense fallback={<CombinedLoader />}>
          <Routes>
            <Route path="/" element={<FadeRouteShell><Home /></FadeRouteShell>} />
            <Route path="/AboutUs" element={<FadeRouteShell><AboutUs /></FadeRouteShell>} />
            <Route path="/contact" element={<FadeRouteShell><Contact /></FadeRouteShell>} />
            <Route path="/verify" element={<FadeRouteShell><Verify /></FadeRouteShell>} />
            <Route path="/privacy-policy" element={<FadeRouteShell><PrivacyPolicy /></FadeRouteShell>} />
            <Route path="/terms-conditions" element={<FadeRouteShell><TermsConditions /></FadeRouteShell>} />
            <Route path="/terms" element={<FadeRouteShell><TermsConditions /></FadeRouteShell>} />
            <Route path="/support" element={<FadeRouteShell><Support /></FadeRouteShell>} />
            <Route path="/admin/*" element={<FadeRouteShell><Admin /></FadeRouteShell>} />
            
            {/* Services Routes */}
            <Route path="/WebDevelopment" element={<FadeRouteShell><WebDevelopment /></FadeRouteShell>} />
            <Route path="/services/web-development" element={<FadeRouteShell><WebDevelopment /></FadeRouteShell>} />
            <Route path="/services/web-development-service" element={<FadeRouteShell><WebDevelopment /></FadeRouteShell>} />
            <Route path="/WebDesign" element={<FadeRouteShell><WebDesign /></FadeRouteShell>} />
            <Route path="/services/web-design" element={<FadeRouteShell><WebDesign /></FadeRouteShell>} />
            <Route path="/services/web-design-service" element={<FadeRouteShell><WebDesign /></FadeRouteShell>} />
            <Route path="/services/ui-ux" element={<FadeRouteShell><UIUXDesigning /></FadeRouteShell>} />
            <Route path="/services/ui-ux-designing-service" element={<FadeRouteShell><UIUXDesigning /></FadeRouteShell>} />
            <Route path="/services/ui-ux-service" element={<FadeRouteShell><UIUXDesigning /></FadeRouteShell>} />
            <Route path="/UIUXDesigning" element={<FadeRouteShell><UIUXDesigning /></FadeRouteShell>} />
            <Route path="/services/digital-marketing" element={<FadeRouteShell><DigitalMarketing /></FadeRouteShell>} />
            <Route path="/services/digital-marketing-service" element={<FadeRouteShell><DigitalMarketing /></FadeRouteShell>} />
            <Route path="/DigitalMarketing" element={<FadeRouteShell><DigitalMarketing /></FadeRouteShell>} />
            <Route path="/GraphicDesigen" element={<FadeRouteShell><GraphicDesigen /></FadeRouteShell>} />
            <Route path="/services/graphic-design" element={<FadeRouteShell><GraphicDesigen /></FadeRouteShell>} />
            <Route path="/services/graphic-design-service" element={<FadeRouteShell><GraphicDesigen /></FadeRouteShell>} />
            <Route path="/services/video-editing" element={<FadeRouteShell><VideoEditing /></FadeRouteShell>} />
            <Route path="/services/video-editing-service" element={<FadeRouteShell><VideoEditing /></FadeRouteShell>} />
            <Route path="/VideoEditing" element={<FadeRouteShell><VideoEditing /></FadeRouteShell>} />
            <Route path="/services/app-development" element={<FadeRouteShell><AppDevelopment /></FadeRouteShell>} />
            <Route path="/services/app-development-service" element={<FadeRouteShell><AppDevelopment /></FadeRouteShell>} />
            <Route path="/AppDevelopment" element={<FadeRouteShell><AppDevelopment /></FadeRouteShell>} />
            <Route path="/services/seo-services" element={<FadeRouteShell><SEOServices /></FadeRouteShell>} />
            <Route path="/services/seo-service" element={<FadeRouteShell><SEOServices /></FadeRouteShell>} />
            <Route path="/SEOServices" element={<FadeRouteShell><SEOServices /></FadeRouteShell>} />
            <Route path="/services/software" element={<FadeRouteShell><Software /></FadeRouteShell>} />
            <Route path="/services/software-development-service" element={<FadeRouteShell><Software /></FadeRouteShell>} />
            <Route path="/Software" element={<FadeRouteShell><Software /></FadeRouteShell>} />

            {/* Courses Hub & Individual Course Routes */}
            <Route path="/courses" element={<FadeRouteShell><CoursesHub /></FadeRouteShell>} />
            <Route path="/course" element={<FadeRouteShell><CoursesHub /></FadeRouteShell>} />
            <Route path="/course/web-development" element={<FadeRouteShell><WebDevelopmentCourse /></FadeRouteShell>} />
            <Route path="/course/web-development-course" element={<FadeRouteShell><WebDevelopmentCourse /></FadeRouteShell>} />
            <Route path="/course/digital-marketing" element={<FadeRouteShell><DigitalMarketingCourse /></FadeRouteShell>} />
            <Route path="/course/digital-marketing-course" element={<FadeRouteShell><DigitalMarketingCourse /></FadeRouteShell>} />
            <Route path="/course/video-editing" element={<FadeRouteShell><VideoEditingCourse /></FadeRouteShell>} />
            <Route path="/course/video-editing-course" element={<FadeRouteShell><VideoEditingCourse /></FadeRouteShell>} />
            <Route path="/course/graphic-design" element={<FadeRouteShell><GraphicDesignCourse /></FadeRouteShell>} />
            <Route path="/course/graphic-design-course" element={<FadeRouteShell><GraphicDesignCourse /></FadeRouteShell>} />
            <Route path="/course/graphic-desigen" element={<FadeRouteShell><GraphicDesignCourse /></FadeRouteShell>} />
            <Route path="/course/basic-computer" element={<FadeRouteShell><BasicComputerCourse /></FadeRouteShell>} />
            <Route path="/course/basic-computer-course" element={<FadeRouteShell><BasicComputerCourse /></FadeRouteShell>} />
            <Route path="/course/typing-course" element={<FadeRouteShell><TypingCourse /></FadeRouteShell>} />
            <Route path="/course/typing" element={<FadeRouteShell><TypingCourse /></FadeRouteShell>} />
            <Route path="/course/ui-ux" element={<FadeRouteShell><UIUXDesignCourse /></FadeRouteShell>} />
            <Route path="/course/ui-ux-design-course" element={<FadeRouteShell><UIUXDesignCourse /></FadeRouteShell>} />
            <Route path="/course/app-development" element={<FadeRouteShell><AppDevelopmentCourse /></FadeRouteShell>} />
            <Route path="/course/app-development-course" element={<FadeRouteShell><AppDevelopmentCourse /></FadeRouteShell>} />
          </Routes>
        </Suspense>
      </main>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingActions />}
    </div>
  );
}

export default App;
