import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Suspense } from "react";

import Home from "./pages/Home";
import "./components/Loader.css";
import {
  AboutUs,
  Contact,
  Verify,
  PrivacyPolicy,
  TermsConditions,
  Support,
  Admin,
  NotFound,
  WebDevelopment,
  WebDesign,
  UIUXDesigning,
  DigitalMarketing,
  GraphicDesigen,
  VideoEditing,
  AppDevelopment,
  SEOServices,
  Software,
  CoursesHub,
  WebDevelopmentCourse,
  DigitalMarketingCourse,
  VideoEditingCourse,
  GraphicDesignCourse,
  BasicComputerCourse,
  TypingCourse,
  UIUXDesignCourse,
  AppDevelopmentCourse,
  InternationalHub,
  CountryPage,
  BlogHub,
  BlogPost,
  Projects,
  OurSoftware,
} from "./routePages";
import { redirectDestination } from "./siteMeta";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import FloatingActions from "./components/FloatingActions";
import Seo from "./components/Seo";
import AnalyticsTracker from "./components/AnalyticsTracker";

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
  background: "linear-gradient(90deg, #0b0d10, #3f474c, #8b9397)",
  zIndex: 99999,
  boxShadow: "0 1px 8px rgba(11, 13, 16, 0.28)",
  animation: "topBarProgress 3s cubic-bezier(0.1, 0.85, 0.25, 1) forwards, pulseGlow 1.5s ease-in-out infinite",
  transformOrigin: "0% 50%",
  willChange: "transform",
};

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

const CombinedLoader = () => (
  <>
    <style>{globalStyles}</style>
    <div style={loadingBarStyle} />
    <FullPremiumLoader />
  </>
);

const FadeRouteShell = ({ children }) => {
  const location = useLocation();

  return (
    <div key={location.pathname} className="route-fade-shell is-visible">
      {children}
    </div>
  );
};

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.toLowerCase().startsWith("/admin");
  const destination = redirectDestination(location.pathname);

  if (destination && destination !== location.pathname) {
    return <Navigate to={`${destination}${location.search}${location.hash}`} replace />;
  }

  return (
    <div className="app-layout">
      <Seo />
      <AnalyticsTracker />
      <ScrollToTop />
      {!isAdminRoute && <Header />}

      <main className="app-main-content">
        <Suspense fallback={<CombinedLoader />}>
          <Routes>
            <Route path="/" element={<FadeRouteShell><Home /></FadeRouteShell>} />
            <Route path="/about-us" element={<FadeRouteShell><AboutUs /></FadeRouteShell>} />
            <Route path="/contact" element={<FadeRouteShell><Contact /></FadeRouteShell>} />
            <Route path="/verify" element={<FadeRouteShell><Verify /></FadeRouteShell>} />
            <Route path="/privacy-policy" element={<FadeRouteShell><PrivacyPolicy /></FadeRouteShell>} />
            <Route path="/terms-conditions" element={<FadeRouteShell><TermsConditions /></FadeRouteShell>} />
            <Route path="/support" element={<FadeRouteShell><Support /></FadeRouteShell>} />
            <Route path="/admin/*" element={<FadeRouteShell><Admin /></FadeRouteShell>} />

            <Route path="/services/web-development" element={<FadeRouteShell><WebDevelopment /></FadeRouteShell>} />
            <Route path="/services/web-design" element={<FadeRouteShell><WebDesign /></FadeRouteShell>} />
            <Route path="/services/ui-ux" element={<FadeRouteShell><UIUXDesigning /></FadeRouteShell>} />
            <Route path="/services/digital-marketing" element={<FadeRouteShell><DigitalMarketing /></FadeRouteShell>} />
            <Route path="/services/graphic-design" element={<FadeRouteShell><GraphicDesigen /></FadeRouteShell>} />
            <Route path="/services/video-editing" element={<FadeRouteShell><VideoEditing /></FadeRouteShell>} />
            <Route path="/services/app-development" element={<FadeRouteShell><AppDevelopment /></FadeRouteShell>} />
            <Route path="/services/seo-services" element={<FadeRouteShell><SEOServices /></FadeRouteShell>} />
            <Route path="/services/software" element={<FadeRouteShell><Software /></FadeRouteShell>} />

            <Route path="/courses" element={<FadeRouteShell><CoursesHub /></FadeRouteShell>} />
            <Route path="/course/web-development" element={<FadeRouteShell><WebDevelopmentCourse /></FadeRouteShell>} />
            <Route path="/course/digital-marketing" element={<FadeRouteShell><DigitalMarketingCourse /></FadeRouteShell>} />
            <Route path="/course/video-editing" element={<FadeRouteShell><VideoEditingCourse /></FadeRouteShell>} />
            <Route path="/course/graphic-design" element={<FadeRouteShell><GraphicDesignCourse /></FadeRouteShell>} />
            <Route path="/course/basic-computer" element={<FadeRouteShell><BasicComputerCourse /></FadeRouteShell>} />
            <Route path="/course/typing-course" element={<FadeRouteShell><TypingCourse /></FadeRouteShell>} />
            <Route path="/course/ui-ux" element={<FadeRouteShell><UIUXDesignCourse /></FadeRouteShell>} />
            <Route path="/course/app-development" element={<FadeRouteShell><AppDevelopmentCourse /></FadeRouteShell>} />
            <Route path="/international" element={<FadeRouteShell><InternationalHub /></FadeRouteShell>} />
            <Route path="/international/usa" element={<FadeRouteShell><CountryPage slug="usa" /></FadeRouteShell>} />
            <Route path="/international/uk" element={<FadeRouteShell><CountryPage slug="uk" /></FadeRouteShell>} />
            <Route path="/international/canada" element={<FadeRouteShell><CountryPage slug="canada" /></FadeRouteShell>} />
            <Route path="/international/australia" element={<FadeRouteShell><CountryPage slug="australia" /></FadeRouteShell>} />
            <Route path="/projects" element={<FadeRouteShell><Projects /></FadeRouteShell>} />
            <Route path="/our-software" element={<FadeRouteShell><OurSoftware /></FadeRouteShell>} />
            <Route path="/blog" element={<FadeRouteShell><BlogHub /></FadeRouteShell>} />
            <Route path="/blog/website-cost-usa-2027" element={<FadeRouteShell><BlogPost slug="website-cost-usa-2027" /></FadeRouteShell>} />
            <Route path="/blog/hire-web-developer-from-india-safely" element={<FadeRouteShell><BlogPost slug="hire-web-developer-from-india-safely" /></FadeRouteShell>} />
            <Route path="/blog/seo-timeline-small-business" element={<FadeRouteShell><BlogPost slug="seo-timeline-small-business" /></FadeRouteShell>} />
            <Route path="/blog/website-cost-abohar" element={<FadeRouteShell><BlogPost slug="website-cost-abohar" /></FadeRouteShell>} />
            <Route path="/blog/ecommerce-website-cost-checklist" element={<FadeRouteShell><BlogPost slug="ecommerce-website-cost-checklist" /></FadeRouteShell>} />
            <Route path="/blog/website-redesign-signs" element={<FadeRouteShell><BlogPost slug="website-redesign-signs" /></FadeRouteShell>} />
            <Route path="*" element={<FadeRouteShell><NotFound /></FadeRouteShell>} />
          </Routes>
        </Suspense>
      </main>

      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <FloatingActions />}
    </div>
  );
}

export default App;
