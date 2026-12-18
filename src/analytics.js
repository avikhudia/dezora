export const GA_MEASUREMENT_ID = "G-N1J650DKWB";

let lastPageKey = "";

export function trackPageView(pagePath) {
  const path = pagePath || "/";
  if (path === lastPageKey) return;
  lastPageKey = path;
  if (typeof window.gtag !== "function") return;
  const pageLocation = `${window.location.origin}${path}`;
  window.gtag("event", "page_view", {
    page_title: document.title,
    page_location: pageLocation,
    page_path: path,
    send_to: GA_MEASUREMENT_ID,
  });
}
