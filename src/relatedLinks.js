export const relatedByPath = {
  "/services/web-development": {
    course: { href: "/course/web-development", label: "Web Development course" },
    services: [
      { href: "/services/web-design", label: "Web Design" },
      { href: "/services/seo-services", label: "SEO Services" },
    ],
  },
  "/services/web-design": {
    course: { href: "/course/ui-ux", label: "UI/UX Design course" },
    services: [
      { href: "/services/web-development", label: "Web Development" },
      { href: "/services/ui-ux", label: "UI/UX Design" },
    ],
  },
  "/services/ui-ux": {
    course: { href: "/course/ui-ux", label: "UI/UX Design course" },
    services: [
      { href: "/services/web-design", label: "Web Design" },
      { href: "/services/app-development", label: "App Development" },
    ],
  },
  "/services/digital-marketing": {
    course: { href: "/course/digital-marketing", label: "Digital Marketing course" },
    services: [
      { href: "/services/seo-services", label: "SEO Services" },
      { href: "/services/graphic-design", label: "Graphic Design" },
    ],
  },
  "/services/graphic-design": {
    course: { href: "/course/graphic-design", label: "Graphic Design course" },
    services: [
      { href: "/services/web-design", label: "Web Design" },
      { href: "/services/video-editing", label: "Video Editing" },
    ],
  },
  "/services/video-editing": {
    course: { href: "/course/video-editing", label: "Video Editing course" },
    services: [
      { href: "/services/graphic-design", label: "Graphic Design" },
      { href: "/services/digital-marketing", label: "Digital Marketing" },
    ],
  },
  "/services/app-development": {
    course: { href: "/course/app-development", label: "App Development course" },
    services: [
      { href: "/services/ui-ux", label: "UI/UX Design" },
      { href: "/services/software", label: "Custom Software" },
    ],
  },
  "/services/seo-services": {
    course: { href: "/course/digital-marketing", label: "Digital Marketing course" },
    services: [
      { href: "/services/digital-marketing", label: "Digital Marketing" },
      { href: "/services/web-development", label: "Web Development" },
    ],
  },
  "/services/software": {
    course: { href: "/course/web-development", label: "Web Development course" },
    services: [
      { href: "/services/web-development", label: "Web Development" },
      { href: "/services/app-development", label: "App Development" },
    ],
  },
  "/course/web-development": {
    service: { href: "/services/web-development", label: "Website Development services" },
  },
  "/course/digital-marketing": {
    service: { href: "/services/digital-marketing", label: "Digital Marketing services" },
    extra: { href: "/services/seo-services", label: "SEO Services" },
  },
  "/course/video-editing": {
    service: { href: "/services/video-editing", label: "Video Editing services" },
  },
  "/course/graphic-design": {
    service: { href: "/services/graphic-design", label: "Graphic Design services" },
  },
  "/course/basic-computer": {
    service: { href: "/courses", label: "All courses" },
  },
  "/course/typing-course": {
    service: { href: "/courses", label: "All courses" },
  },
  "/course/ui-ux": {
    service: { href: "/services/ui-ux", label: "UI/UX Design services" },
  },
  "/course/app-development": {
    service: { href: "/services/app-development", label: "App Development services" },
  },
};
