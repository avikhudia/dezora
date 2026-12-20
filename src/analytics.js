export const GA_MEASUREMENT_ID = "G-N1J650DKWB";

const SESSION_KEY = "dezora_analytics_session";
let lastPageKey = "";
let pageStartedAt = 0;
let activeMs = 0;
let lastTick = 0;
let pageHidden = false;
let maxScrollPercent = 0;
let firedScrollMarks = new Set();
let currentPath = "/";
let currentTitle = "";
let pageReferrer = "";

function now() {
  return Date.now();
}

function safeWindow() {
  return typeof window !== "undefined" ? window : null;
}

function getSession() {
  const win = safeWindow();
  if (!win) return { id: "server", startedAt: now(), landingPage: "/" };
  try {
    const existing = JSON.parse(win.sessionStorage.getItem(SESSION_KEY) || "null");
    if (existing?.id) return existing;
    const session = {
      id: win.crypto?.randomUUID?.() || `sess_${now()}`,
      startedAt: now(),
      landingPage: win.location.pathname || "/",
    };
    win.sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  } catch {
    return { id: "unavailable", startedAt: now(), landingPage: "/" };
  }
}

export function trackEvent(name, params = {}) {
  const win = safeWindow();
  if (!win || !name) return;
  const session = getSession();
  const payload = {
    ...params,
    session_id: session.id,
    session_started_at: new Date(session.startedAt).toISOString(),
    event_timestamp: new Date().toISOString(),
  };

  try {
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ event: name, ...payload });
  } catch {
    // Ad blockers can freeze dataLayer writes.
  }

  try {
    if (typeof win.gtag === "function") {
      win.gtag("event", name, { ...payload, send_to: GA_MEASUREMENT_ID });
    }
  } catch {
    // Analytics must never break the page if GA is blocked.
  }
}

function currentScrollPercent() {
  const win = safeWindow();
  if (!win) return 0;
  const doc = win.document.documentElement;
  const scrollTop = win.scrollY || doc.scrollTop || 0;
  const height = Math.max(doc.scrollHeight - win.innerHeight, 1);
  return Math.min(100, Math.round((scrollTop / height) * 100));
}

function tickActiveTime() {
  if (pageHidden || !lastTick) return;
  const stamp = now();
  activeMs += Math.max(0, stamp - lastTick);
  lastTick = stamp;
}

export function trackPageView(pagePath) {
  const win = safeWindow();
  if (!win) return;
  const path = pagePath || "/";
  if (path === lastPageKey) return;

  flushTimeOnPage();
  lastPageKey = path;
  currentPath = path.split("?")[0] || "/";
  currentTitle = win.document.title;
  pageReferrer = win.document.referrer || pageReferrer || "";
  pageStartedAt = now();
  lastTick = pageStartedAt;
  activeMs = 0;
  pageHidden = win.document.visibilityState === "hidden";
  maxScrollPercent = currentScrollPercent();
  firedScrollMarks = new Set();

  const session = getSession();
  trackEvent("page_view", {
    page_title: currentTitle,
    page_location: `${win.location.origin}${path}`,
    page_path: path,
    page_referrer: pageReferrer,
    visit_timestamp: new Date(pageStartedAt).toISOString(),
    session_id: session.id,
    landing_page: session.landingPage,
  });
}

export function trackScrollDepth() {
  const percent = currentScrollPercent();
  if (percent > maxScrollPercent) maxScrollPercent = percent;
  [25, 50, 75, 90, 100].forEach((mark) => {
    if (percent >= mark && !firedScrollMarks.has(mark)) {
      firedScrollMarks.add(mark);
      trackEvent("scroll_depth", {
        percent_scrolled: mark,
        page_path: currentPath,
        page_title: currentTitle,
      });
    }
  });
}

export function setPageHidden(hidden) {
  tickActiveTime();
  pageHidden = hidden;
  lastTick = now();
}

export function flushTimeOnPage() {
  if (!pageStartedAt) return;
  tickActiveTime();
  const durationSeconds = Math.max(0, Math.round(activeMs / 1000));
  trackEvent("time_on_page", {
    duration_seconds: durationSeconds,
    max_scroll_percent: maxScrollPercent,
    page_path: currentPath,
    page_title: currentTitle,
  });
  pageStartedAt = 0;
}

export function trackLead(formName, extra = {}) {
  trackEvent("generate_lead", {
    form_name: formName,
    page_path: currentPath || (safeWindow()?.location.pathname ?? "/"),
    ...extra,
  });
}

export function bindInteractionTracking() {
  const win = safeWindow();
  if (!win || win.__dezoraAnalyticsBound) return;
  win.__dezoraAnalyticsBound = true;

  win.document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest?.("a,button");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const label = (link.getAttribute("data-cta") || link.textContent || "").trim().slice(0, 80);

      if (href.startsWith("tel:")) {
        trackEvent("call_click", { link_url: href, page_path: win.location.pathname, cta_label: label });
        return;
      }
      if (href.includes("wa.me") || href.includes("whatsapp")) {
        trackEvent("whatsapp_click", { link_url: href, page_path: win.location.pathname, cta_label: label });
        return;
      }
      if (link.matches("[data-cta], .hero-btn, .dz-btn-primary, .dzsvc-main-cta, .dzform-submit-btn, .wdx-primary-btn")) {
        trackEvent("cta_click", { cta_label: label, page_path: win.location.pathname, link_url: href || undefined });
      }
    },
    true,
  );
}
