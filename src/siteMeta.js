import faqItems from "./faqItems";

export const SITE_ORIGIN = "https://dezoratechnologies.com";
const SHARE_IMAGE = `${SITE_ORIGIN}/images/dezora-logo.png`;

const organization = {
  "@type": ["Organization", "LocalBusiness", "EducationalOrganization"],
  "@id": `${SITE_ORIGIN}/#organization`,
  name: "Dezora Technologies",
  url: SITE_ORIGIN,
  email: "info@dezoratechnologies.com",
  telephone: "+917837878383",
  image: SHARE_IMAGE,
  logo: SHARE_IMAGE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "South Avenue, Street No. 5",
    addressLocality: "Abohar",
    addressRegion: "Punjab",
    postalCode: "152116",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/dezoratechnologies",
    "https://www.linkedin.com/company/dezoratechnologies",
    "https://www.facebook.com/dezoratechnologies",
  ],
};

const pages = {
  "/": {
    title: "Dezora Technologies | Websites, Marketing & Innovation",
    description:
      "Dezora Technologies builds websites, software, SEO, and digital marketing for businesses in Abohar, and trains students in practical technology courses.",
  },
  "/AboutUs": {
    title: "About Us | Dezora Technologies",
    description:
      "Dezora Technologies is a digital agency and training institute in Abohar, Punjab, helping businesses grow and students learn practical tech skills.",
  },
  "/contact": {
    title: "Contact Us | Dezora Technologies",
    description:
      "Contact Dezora Technologies for a website, marketing, software, or course enquiry. Visit South Avenue, Street No. 5, Abohar, Punjab 152116.",
  },
  "/verify": {
    title: "Student Certificate Verification | Dezora Technologies",
    description:
      "Verify a Dezora Technologies student registration ID or certificate number against the official training records.",
  },
  "/courses": {
    title: "Courses Hub | Dezora Technologies",
    description:
      "Explore practical courses at Dezora Technologies: web development, digital marketing, design, video editing, typing, and basic computer training.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Dezora Technologies",
    description:
      "Read how Dezora Technologies collects, uses, and protects information submitted through this website, forms, and student services.",
  },
  "/terms-conditions": {
    title: "Terms & Conditions | Dezora Technologies",
    description:
      "Terms for using the Dezora Technologies website, enquiring about services, and enrolling in training courses.",
  },
  "/support": {
    title: "Help & Support | Dezora Technologies",
    description:
      "Get help from Dezora Technologies with a website project, marketing work, course question, or technical support request.",
  },
  "/services/web-development": {
    title: "Web Development Services | Dezora Technologies",
    description:
      "Custom website development from Dezora Technologies: responsive business sites, web apps, and launch support for growing brands.",
  },
  "/services/web-design": {
    title: "Web Design Services | Dezora Technologies",
    description:
      "Website design by Dezora Technologies, with clear layouts, brand-focused visuals, and pages built to work on mobile and desktop.",
  },
  "/services/ui-ux": {
    title: "UI/UX Design Services | Dezora Technologies",
    description:
      "UI and UX design from Dezora Technologies for websites and apps, from research and wireframes through a usable interface.",
  },
  "/services/digital-marketing": {
    title: "Digital Marketing Services | Dezora Technologies",
    description:
      "Digital marketing from Dezora Technologies, including SEO, Google Ads, and social campaigns that help local and growing businesses.",
  },
  "/services/graphic-design": {
    title: "Graphic Design Services | Dezora Technologies",
    description:
      "Graphic design from Dezora Technologies for brands, social posts, brochures, and campaign creatives.",
  },
  "/services/video-editing": {
    title: "Video Editing Services | Dezora Technologies",
    description:
      "Video editing from Dezora Technologies for reels, ads, explainers, and brand films.",
  },
  "/services/app-development": {
    title: "App Development Services | Dezora Technologies",
    description:
      "Mobile app development from Dezora Technologies for business tools, customer apps, and practical product launches.",
  },
  "/services/seo-services": {
    title: "SEO Services | Dezora Technologies",
    description:
      "Search engine optimization from Dezora Technologies to improve visibility, on-page structure, and local discovery.",
  },
  "/services/software": {
    title: "Custom Software Development | Dezora Technologies",
    description:
      "Custom software from Dezora Technologies for business workflows, dashboards, and tools that fit how a team actually works.",
  },
  "/course/web-development": {
    title: "Web Development Course | Dezora Technologies",
    description:
      "Learn full-stack web development at Dezora Technologies with lab practice, live projects, and a certificate.",
    courseName: "Web Development",
  },
  "/course/digital-marketing": {
    title: "Digital Marketing Course | Dezora Technologies",
    description:
      "Learn digital marketing at Dezora Technologies, including SEO, ads, and social media, with practical campaign work.",
    courseName: "Digital Marketing",
  },
  "/course/video-editing": {
    title: "Video Editing Course | Dezora Technologies",
    description:
      "Learn video editing at Dezora Technologies in a studio lab, from cuts and color to reels and client projects.",
    courseName: "Video Editing",
  },
  "/course/graphic-design": {
    title: "Graphic Design Course | Dezora Technologies",
    description:
      "Learn graphic design at Dezora Technologies and build a portfolio with branding, layout, and design tools.",
    courseName: "Graphic Design",
  },
  "/course/basic-computer": {
    title: "Basic Computer Course | Dezora Technologies",
    description:
      "Start with computers at Dezora Technologies: Windows, internet, email, and everyday office skills in a guided lab.",
    courseName: "Basic Computer",
  },
  "/course/typing-course": {
    title: "Typing Course | Dezora Technologies",
    description:
      "Build typing speed and accuracy at Dezora Technologies with daily lab practice and progress tracking.",
    courseName: "Typing Course",
  },
  "/course/ui-ux": {
    title: "UI/UX Design Course | Dezora Technologies",
    description:
      "Learn UI and UX design at Dezora Technologies through case studies, wireframes, and portfolio projects.",
    courseName: "UI/UX Designing",
  },
  "/course/app-development": {
    title: "App Development Course | Dezora Technologies",
    description:
      "Learn app development at Dezora Technologies by building a mobile app with guidance from the training team.",
    courseName: "App Development",
  },
};

const aliases = {
  "/course": "/courses",
  "/terms": "/terms-conditions",
  "/WebDevelopment": "/services/web-development",
  "/services/web-development-service": "/services/web-development",
  "/WebDesign": "/services/web-design",
  "/services/web-design-service": "/services/web-design",
  "/UIUXDesigning": "/services/ui-ux",
  "/services/ui-ux-designing-service": "/services/ui-ux",
  "/services/ui-ux-service": "/services/ui-ux",
  "/DigitalMarketing": "/services/digital-marketing",
  "/services/digital-marketing-service": "/services/digital-marketing",
  "/GraphicDesigen": "/services/graphic-design",
  "/services/graphic-design-service": "/services/graphic-design",
  "/VideoEditing": "/services/video-editing",
  "/services/video-editing-service": "/services/video-editing",
  "/AppDevelopment": "/services/app-development",
  "/services/app-development-service": "/services/app-development",
  "/SEOServices": "/services/seo-services",
  "/services/seo-service": "/services/seo-services",
  "/Software": "/services/software",
  "/services/software-development-service": "/services/software",
  "/course/web-development-course": "/course/web-development",
  "/course/digital-marketing-course": "/course/digital-marketing",
  "/course/video-editing-course": "/course/video-editing",
  "/course/graphic-design-course": "/course/graphic-design",
  "/course/graphic-desigen": "/course/graphic-design",
  "/course/basic-computer-course": "/course/basic-computer",
  "/course/typing": "/course/typing-course",
  "/course/ui-ux-design-course": "/course/ui-ux",
  "/course/app-development-course": "/course/app-development",
};

function absolute(path) {
  return `${SITE_ORIGIN}${path}`;
}

export function resolvePageMeta(pathname) {
  if (pathname.startsWith("/admin")) {
    return {
      title: "Admin Portal | Dezora Technologies",
      description: "Private Dezora Technologies administrator portal.",
      url: absolute("/admin"),
      robots: "noindex, nofollow",
      jsonLd: { "@context": "https://schema.org", ...organization },
    };
  }

  const canonicalPath = aliases[pathname] || (pages[pathname] ? pathname : "/");
  const page = pages[canonicalPath] || pages["/"];
  const url = absolute(canonicalPath);
  const graph = [organization, { "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, url: SITE_ORIGIN, name: "Dezora Technologies", publisher: { "@id": `${SITE_ORIGIN}/#organization` } }];

  if (canonicalPath === "/") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  if (page.courseName) {
    graph.push({
      "@type": "Course",
      name: `${page.courseName} at Dezora Technologies`,
      description: page.description,
      url,
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
    });
  } else if (canonicalPath.startsWith("/services/")) {
    graph.push({
      "@type": "Service",
      name: page.title.replace(" | Dezora Technologies", ""),
      description: page.description,
      url,
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
      areaServed: "IN",
    });
  }

  return {
    title: page.title,
    description: page.description,
    url,
    robots: "index, follow",
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
  };
}
