import { lazy } from "react";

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

export const AboutUs = lazy(loadAboutUs);
export const Contact = lazy(loadContact);
export const Verify = lazy(loadVerify);
export const PrivacyPolicy = lazy(loadPrivacyPolicy);
export const TermsConditions = lazy(loadTermsConditions);
export const Support = lazy(loadSupport);
export const Admin = lazy(loadAdmin);
export const NotFound = lazy(loadNotFound);
export const WebDevelopment = lazy(loadWebDevelopment);
export const WebDesign = lazy(loadWebDesign);
export const UIUXDesigning = lazy(loadUIUXDesigning);
export const DigitalMarketing = lazy(loadDigitalMarketing);
export const GraphicDesigen = lazy(loadGraphicDesigen);
export const VideoEditing = lazy(loadVideoEditing);
export const AppDevelopment = lazy(loadAppDevelopment);
export const SEOServices = lazy(loadSEOServices);
export const Software = lazy(loadSoftware);
export const CoursesHub = lazy(loadCoursesHub);
export const WebDevelopmentCourse = lazy(loadWebDevelopmentCourse);
export const DigitalMarketingCourse = lazy(loadDigitalMarketingCourse);
export const VideoEditingCourse = lazy(loadVideoEditingCourse);
export const GraphicDesignCourse = lazy(loadGraphicDesignCourse);
export const BasicComputerCourse = lazy(loadBasicComputerCourse);
export const TypingCourse = lazy(loadTypingCourse);
export const UIUXDesignCourse = lazy(loadUIUXDesignCourse);
export const AppDevelopmentCourse = lazy(loadAppDevelopmentCourse);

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
};

export async function preloadRoute(pathname) {
  const path = String(pathname || "/").split("?")[0].replace(/\/+$/, "") || "/";
  if (path === "/" ) return;
  if (path === "/admin" || path.startsWith("/admin/")) {
    await loadAdmin();
    return;
  }
  const loader = ROUTE_LOADERS[path];
  if (loader) {
    await loader();
    return;
  }
  await loadNotFound();
}
