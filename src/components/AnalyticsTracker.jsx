import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  bindInteractionTracking,
  flushTimeOnPage,
  setPageHidden,
  trackPageView,
  trackScrollDepth,
} from "../analytics";

export default function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    bindInteractionTracking();
  }, []);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
    trackScrollDepth();
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => trackScrollDepth();
    const onVisibility = () => setPageHidden(document.visibilityState === "hidden");
    const onPageHide = () => flushTimeOnPage();

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
    };
  }, []);

  return null;
}
