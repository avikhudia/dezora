import { createElement, lazy } from "react";

export const loadAboutUs = () => import("./pages/AboutUs");
export const loadContact = () => import("./pages/Contact");
export const loadVerify = () => import("./pages/Verify");
export const loadPrivacyPolicy = () => import("./pages/PrivacyPolicy");
export const loadTermsConditions = () => import("./pages/TermsConditions");
export const loadSupport = () => import("./pages/Support");
export const loadAdmin = () => import("./pages/Admin");
export const loadNotFound = () => import("./pages/NotFound");
export const loadWebDevelopment = () => import("./components/Services page/WebDevelopment");
export const loadWebDesign = () => import("./components/Services page/WebDesign");
export const loadUIUXDesigning = () => import("./components/Services page/UIUXDesigning");
export const loadDigitalMarketing = () => import("./components/Services page/DigitalMarketing");
export const loadGraphicDesigen = () => import("./components/Services page/GraphicDesigen");
export const loadVideoEditing = () => import("./components/Services page/VideoEditing");
export const loadAppDevelopment = () => import("./components/Services page/AppDevelopment");
export const loadSEOServices = () => import("./components/Services page/SEOServices");
export const loadSoftware = () => import("./components/Services page/Software");
export const loadCoursesHub = () => import("./components/Course page/CoursesHub");
export const loadWebDevelopmentCourse = () => import("./components/Course page/WebDevelopmentCourse");
export const loadDigitalMarketingCourse = () => import("./components/Course page/DigitalMarketingCourse");
export const loadVideoEditingCourse = () => import("./components/Course page/VideoEditingCourse");
export const loadGraphicDesignCourse = () => import("./components/Course page/GraphicDesignCourse");
export const loadBasicComputerCourse = () => import("./components/Course page/BasicComputerCourse");
export const loadTypingCourse = () => import("./components/Course page/TypingCourse");
export const loadUIUXDesignCourse = () => import("./components/Course page/UIUXDesignCourse");
export const loadAppDevelopmentCourse = () => import("./components/Course page/AppDevelopmentCourse");
export const loadInternational = () => import("./pages/International");
export const loadBlog = () => import("./pages/Blog");
export const loadProjects = () => import("./pages/Projects");
export const loadOurSoftware = () => import("./pages/OurSoftware");

// Components for the route the page was prerendered for are loaded before
// hydration (see preloadRoute) and cached here, so the first client render
// is synchronous and matches the prerendered HTML. Without this, React.lazy
// suspends during hydration and the page renders twice.
const preloaded = new Map();

function makeRoute(loader, pick = "default") {
  const LazyComponent = lazy(() =>
    loader().then((mod) => ({ default: mod[pick] })),
  );
  function RouteComponent(props) {
    const Cached = preloaded.get(`${loader.name}:${pick}`);
    if (Cached) return createElement(Cached, props);
    return createElement(LazyComponent, props);
  }
  return RouteComponent;
}

export const AboutUs = makeRoute(loadAboutUs);
export const Contact = makeRoute(loadContact);
export const Verify = makeRoute(loadVerify);
export const PrivacyPolicy = makeRoute(loadPrivacyPolicy);
export const TermsConditions = makeRoute(loadTermsConditions);
export const Support = makeRoute(loadSupport);
export const Admin = makeRoute(loadAdmin);
export const NotFound = makeRoute(loadNotFound);
export const WebDevelopment = makeRoute(loadWebDevelopment);
export const WebDesign = makeRoute(loadWebDesign);
export const UIUXDesigning = makeRoute(loadUIUXDesigning);
export const DigitalMarketing = makeRoute(loadDigitalMarketing);
export const GraphicDesigen = makeRoute(loadGraphicDesigen);
export const VideoEditing = makeRoute(loadVideoEditing);
export const AppDevelopment = makeRoute(loadAppDevelopment);
export const SEOServices = makeRoute(loadSEOServices);
export const Software = makeRoute(loadSoftware);
export const CoursesHub = makeRoute(loadCoursesHub);
export const WebDevelopmentCourse = makeRoute(loadWebDevelopmentCourse);
export const DigitalMarketingCourse = makeRoute(loadDigitalMarketingCourse);
export const VideoEditingCourse = makeRoute(loadVideoEditingCourse);
export const GraphicDesignCourse = makeRoute(loadGraphicDesignCourse);
export const BasicComputerCourse = makeRoute(loadBasicComputerCourse);
export const TypingCourse = makeRoute(loadTypingCourse);
export const UIUXDesignCourse = makeRoute(loadUIUXDesignCourse);
export const AppDevelopmentCourse = makeRoute(loadAppDevelopmentCourse);
export const InternationalHub = makeRoute(loadInternational, "InternationalHub");
export const CountryPage = makeRoute(loadInternational, "CountryPage");
export const BlogHub = makeRoute(loadBlog, "BlogHub");
export const BlogPost = makeRoute(loadBlog, "BlogPost");
export const Projects = makeRoute(loadProjects);
export const OurSoftware = makeRoute(loadOurSoftware);

const ROUTE_LOADERS = {
  "/about-us": loadAboutUs,
  "/contact": loadContact,
  "/verify": loadVerify,
  "/privacy-policy": loadPrivacyPolicy,
  "/terms-conditions": loadTermsConditions,
  "/support": loadSupport,
  "/services/web-development": loadWebDevelopment,
  "/services/web-design": loadWebDesign,
  "/services/ui-ux": loadUIUXDesigning,
  "/services/digital-marketing": loadDigitalMarketing,
  "/services/graphic-design": loadGraphicDesigen,
  "/services/video-editing": loadVideoEditing,
  "/services/app-development": loadAppDevelopment,
  "/services/seo-services": loadSEOServices,
  "/services/software": loadSoftware,
  "/courses": loadCoursesHub,
  "/course/web-development": loadWebDevelopmentCourse,
  "/course/digital-marketing": loadDigitalMarketingCourse,
  "/course/video-editing": loadVideoEditingCourse,
  "/course/graphic-design": loadGraphicDesignCourse,
  "/course/basic-computer": loadBasicComputerCourse,
  "/course/typing-course": loadTypingCourse,
  "/course/ui-ux": loadUIUXDesignCourse,
  "/course/app-development": loadAppDevelopmentCourse,
  "/international": loadInternational,
  "/international/usa": loadInternational,
  "/international/uk": loadInternational,
  "/international/canada": loadInternational,
  "/international/australia": loadInternational,
  "/blog": loadBlog,
  "/projects": loadProjects,
  "/our-software": loadOurSoftware,
  "/blog/website-cost-usa-2027": loadBlog,
  "/blog/hire-web-developer-from-india-safely": loadBlog,
  "/blog/seo-timeline-small-business": loadBlog,
  "/blog/website-cost-abohar": loadBlog,
  "/blog/ecommerce-website-cost-checklist": loadBlog,
  "/blog/website-redesign-signs": loadBlog,
};

async function preloadLoader(loader) {
  const mod = await loader();
  for (const pick of Object.keys(mod)) {
    preloaded.set(`${loader.name}:${pick}`, mod[pick]);
  }
}

export async function preloadRoute(pathname) {
  const path = String(pathname || "/").split("?")[0].replace(/\/+$/, "") || "/";
  if (path === "/") return;
  if (path === "/admin" || path.startsWith("/admin/")) {
    await preloadLoader(loadAdmin);
    return;
  }
  const loader = ROUTE_LOADERS[path];
  if (loader) {
    await preloadLoader(loader);
    return;
  }
  await preloadLoader(loadNotFound);
}
