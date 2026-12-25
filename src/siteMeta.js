import { faqsForPath } from "./pageFaqs.js";
import {
  BUSINESS_EMAIL,
  BUSINESS_LOCALITY,
  BUSINESS_NAME,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_POSTAL_CODE,
  BUSINESS_REGION,
  BUSINESS_SOCIAL,
  BUSINESS_STREET,
} from "./siteContact.js";

export const SITE_ORIGIN = "https://dezoratechnologies.com";
export const SHARE_IMAGE = `${SITE_ORIGIN}/images/dezora-og.jpg`;
export const LOGO_IMAGE = `${SITE_ORIGIN}/images/dezora-logo.png`;

const organization = {
  "@type": ["LocalBusiness", "EducationalOrganization"],
  "@id": `${SITE_ORIGIN}/#organization`,
  name: BUSINESS_NAME,
  url: `${SITE_ORIGIN}/`,
  email: BUSINESS_EMAIL,
  telephone: BUSINESS_PHONE_DISPLAY,
  image: SHARE_IMAGE,
  logo: LOGO_IMAGE,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_STREET,
    addressLocality: BUSINESS_LOCALITY,
    addressRegion: BUSINESS_REGION,
    postalCode: BUSINESS_POSTAL_CODE,
    addressCountry: "IN",
  },
  areaServed: ["Abohar, Punjab", "India", "USA", "UK", "Canada", "Australia", "Worldwide"],
  sameAs: [BUSINESS_SOCIAL.instagram, BUSINESS_SOCIAL.facebook],
};

const pages = {
  "/": {
    title: "Web Development, SEO & Computer Courses in Abohar | Dezora",
    description:
      "Dezora Technologies, Abohar: website development, SEO, Google Ads and app development for businesses, plus job-ready courses in web, marketing and design.",
  },
  "/about-us": {
    title: "About Dezora Technologies | Web & Training Company, Abohar",
    description:
      "Meet Dezora Technologies in Abohar. We build websites, run SEO and ads for local businesses and train students in web, marketing and design skills.",
  },
  "/contact": {
    title: "Contact Dezora Technologies | Abohar Web & Training Office",
    description:
      "Call or visit Dezora Technologies in Abohar for website quotes, SEO and marketing help, or course admission. Share your requirement and get a quick reply.",
  },
  "/verify": {
    title: "Student Verification | Dezora Technologies",
    description:
      "Verify a Dezora Technologies student registration ID or certificate number against the official training records.",
    robots: "noindex, follow",
  },
  "/courses": {
    title: "Computer & IT Courses in Abohar | Dezora Tech Institute",
    description:
      "Join practical courses in Abohar: web development, digital marketing, graphic design, video editing, UI/UX, app development, basic computer and typing.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Dezora Technologies",
    description:
      "Read how Dezora Technologies collects, uses, and protects information submitted through this website, forms, and student services.",
  },
  "/terms-conditions": {
    title: "Terms and Conditions | Dezora Technologies",
    description:
      "Terms for using the Dezora Technologies website, enquiring about services, and enrolling in training courses.",
  },
  "/support": {
    title: "Help & Support | Dezora Technologies",
    description:
      "Get help from Dezora Technologies with a website project, marketing work, course question, or technical support request.",
    robots: "noindex, follow",
  },
  "/services/web-development": {
    title: "Website Development Company in Abohar | Dezora",
    description:
      "Custom, fast and secure websites for businesses in Abohar and Punjab. Dezora builds business sites, e-commerce stores and web apps that bring enquiries.",
  },
  "/services/web-design": {
    title: "Website Design Services in Abohar | Dezora Technologies",
    description:
      "Modern, mobile-friendly website design in Abohar. Dezora designs clean layouts that match your brand and turn visitors into customers. Get a free quote.",
  },
  "/services/ui-ux": {
    title: "UI/UX Design Services in Abohar | Dezora Technologies",
    description:
      "User-friendly UI/UX design for websites and apps. Dezora creates wireframes, prototypes and interfaces that are easy to use and improve conversions.",
  },
  "/services/digital-marketing": {
    title: "Digital Marketing Services in Abohar | Dezora",
    description:
      "Grow with Google Ads, social media and content marketing. Dezora runs digital marketing campaigns for Abohar businesses with clear monthly reports.",
  },
  "/services/graphic-design": {
    title: "Graphic Design Services in Abohar | Dezora Technologies",
    description:
      "Logos, social media posts, brochures and branding by Dezora Technologies, Abohar. Professional graphic design that makes your business look trusted.",
  },
  "/services/video-editing": {
    title: "Video Editing Services in Abohar | Dezora Technologies",
    description:
      "Professional video editing in Abohar: reels, YouTube videos, ads and promos with clean cuts, captions and motion graphics. Send your footage for a quote.",
  },
  "/services/app-development": {
    title: "App Development Company in Abohar | Dezora",
    description:
      "Android and iOS app development for businesses. Dezora plans, designs and builds mobile apps that are fast, secure and easy to use. Request a quote.",
  },
  "/services/seo-services": {
    title: "SEO Services in Abohar | Rank Higher on Google | Dezora",
    description:
      "Get more calls and enquiries with SEO from Dezora Technologies, Abohar. Keyword research, on-page SEO, local SEO and monthly reports. Request a free audit.",
  },
  "/services/software": {
    title: "Custom Software Development in Abohar | Dezora",
    description:
      "Custom billing, management and automation software for businesses. Dezora builds web-based tools that save time and reduce manual work. Talk to us.",
  },
  "/course/web-development": {
    title: "Web Development Course in Abohar | Dezora Tech Institute",
    description:
      "Learn HTML, CSS, JavaScript and modern frameworks in Abohar. Build real websites, get trainer support and a project portfolio. Book a free demo class.",
    courseName: "Web Development Course in Abohar",
  },
  "/course/digital-marketing": {
    title: "Digital Marketing Course in Abohar | Dezora Tech Institute",
    description:
      "Learn SEO, Google Ads, social media and content marketing in Abohar with live practice. Get hands-on training and a certificate. Book a free demo class.",
    courseName: "Digital Marketing Course in Abohar",
  },
  "/course/video-editing": {
    title: "Video Editing Course in Abohar | Dezora Tech Institute",
    description:
      "Learn video editing for reels, YouTube and ads in Abohar. Hands-on training in cutting, colour, sound and motion graphics. Book a free demo class.",
    courseName: "Video Editing Course in Abohar",
  },
  "/course/graphic-design": {
    title: "Graphic Design Course in Abohar | Dezora Tech Institute",
    description:
      "Learn graphic design in Abohar: logos, social media posts, banners and branding with hands-on practice. Build a portfolio. Book a free demo class.",
    courseName: "Graphic Design Course in Abohar",
  },
  "/course/basic-computer": {
    title: "Basic Computer Course in Abohar | Dezora Tech Institute",
    description:
      "Learn computer basics in Abohar: Windows, MS Word, Excel, PowerPoint, internet and email. Simple classes for students and beginners. Join now.",
    courseName: "Basic Computer Course in Abohar",
  },
  "/course/typing-course": {
    title: "Typing Course in Abohar | English & Hindi | Dezora",
    description:
      "Improve your typing speed and accuracy in Abohar. English and Hindi typing practice for exams and office jobs. Join Dezora Tech Institute today.",
    courseName: "Typing Course in Abohar: English and Hindi",
  },
  "/course/ui-ux": {
    title: "UI/UX Design Course in Abohar | Dezora Tech Institute",
    description:
      "Learn UI/UX design in Abohar: user research, wireframes, prototypes and Figma. Build a case-study portfolio. Book a free demo class today.",
    courseName: "UI/UX Design Course in Abohar",
  },
  "/course/app-development": {
    title: "App Development Course in Abohar | Dezora Tech Institute",
    description:
      "Learn Android and cross-platform app development in Abohar with real projects and trainer support. Build and publish your own app. Book a demo class.",
    courseName: "App Development Course in Abohar",
  },
  "/international": {
    title: "Web Development Company in India for Global Clients | Dezora",
    description:
      "Dezora Technologies builds websites, software and marketing campaigns for clients worldwide from India, with clear USD pricing, milestone payments and direct communication.",
  },
  "/international/usa": {
    title: "Website Development Company in India for USA Businesses | Dezora",
    description:
      "Custom websites for US businesses from $999+, built in India with written scope, milestone payments, NDA on request and direct team communication.",
  },
  "/international/uk": {
    title: "Website Development Company in India for UK Businesses | Dezora",
    description:
      "Custom websites for UK businesses from £799+, built in India with written scope, milestone payments, NDA on request and direct team communication.",
  },
  "/international/canada": {
    title: "Website Development Company in India for Canadian Businesses | Dezora",
    description:
      "Custom websites for Canadian businesses from C$1,399+, built in India with written scope, milestone payments, NDA on request and direct communication.",
  },
  "/international/australia": {
    title: "Website Development Company in India for Australian Businesses | Dezora",
    description:
      "Custom websites for Australian businesses from A$1,499+, built in India with written scope, milestone payments, NDA on request and direct communication.",
  },
  "/projects": {
    title: "Our Projects | Website, App & Branding Work by Dezora",
    description:
      "See websites, apps, branding and marketing projects built by Dezora Technologies for businesses in India, USA, UK, Canada and Australia.",
  },
  "/our-software": {
    title: "Our Software | Online Tools by Dezora Technologies",
    description:
      "Explore 15 online tools by Dezora Technologies, including PDF tools, QR codes, a local business growth pack, an institute micro-suite and a WhatsApp message pack.",
    softwareTools: true,
  },
  "/blog": {
    title: "Website, SEO & Digital Growth Guides | Dezora Insights",
    description:
      "Practical guides from Dezora Technologies on website costs, hiring a developer from India, SEO timelines and growing a business online.",
  },
  "/blog/website-cost-usa-2027": {
    title: "How Much Does a Website Cost in the USA in 2027? | Dezora",
    description:
      "A practical breakdown of US website costs by project type, what changes the price, and how to compare quotes without buying features you do not need.",
    articleDate: "2026-12-23",
  },
  "/blog/hire-web-developer-from-india-safely": {
    title: "Hiring a Web Developer from India Safely | Dezora",
    description:
      "How international businesses can hire an Indian web team safely with a written scope, milestone payments, source-code ownership and clear communication.",
    articleDate: "2026-12-23",
  },
  "/blog/seo-timeline-small-business": {
    title: "SEO Timeline for Small Businesses: 3–6 Months | Dezora",
    description:
      "An honest SEO timeline for small businesses: technical fixes, local visibility, content, reviews and why no honest agency can guarantee rank one.",
    articleDate: "2026-12-23",
  },
  "/blog/website-cost-abohar": {
    title: "Website Cost in Abohar: What a Business Website Really Costs | Dezora",
    description:
      "What a website costs for businesses in Abohar and Punjab: landing page, business website, e-commerce, content, hosting and maintenance explained.",
    articleDate: "2026-12-23",
  },
  "/blog/ecommerce-website-cost-checklist": {
    title: "E-commerce Website Cost in 2027: Budget Checklist | Dezora",
    description:
      "What an online store really costs: design, product setup, payments, shipping, apps and marketing, plus where small businesses can save without hurting sales.",
    articleDate: "2026-12-23",
  },
  "/blog/website-redesign-signs": {
    title: "7 Signs Your Business Website Needs a Redesign | Dezora",
    description:
      "Slow pages, poor mobile layout, no enquiries: seven clear signs your website is costing you customers, and the order to fix them in.",
    articleDate: "2026-12-23",
  },
};

export const aliases = {
  "/AboutUs": "/about-us",
  "/aboutus": "/about-us",
  "/Aboutus": "/about-us",
  "/ContactUs": "/contact",
  "/contactus": "/contact",
  "/contact-us": "/contact",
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

export const PRERENDER_ROUTES = [
  "/",
  "/about-us",
  "/contact",
  "/courses",
  "/privacy-policy",
  "/terms-conditions",
  "/verify",
  "/support",
  "/services/web-development",
  "/services/web-design",
  "/services/ui-ux",
  "/services/digital-marketing",
  "/services/graphic-design",
  "/services/video-editing",
  "/services/app-development",
  "/services/seo-services",
  "/services/software",
  "/course/web-development",
  "/course/digital-marketing",
  "/course/video-editing",
  "/course/graphic-design",
  "/course/basic-computer",
  "/course/typing-course",
  "/course/ui-ux",
  "/course/app-development",
  "/international",
  "/international/usa",
  "/international/uk",
  "/international/canada",
  "/international/australia",
  "/projects",
  "/our-software",
  "/blog",
  "/blog/website-cost-usa-2027",
  "/blog/hire-web-developer-from-india-safely",
  "/blog/seo-timeline-small-business",
  "/blog/website-cost-abohar",
  "/blog/ecommerce-website-cost-checklist",
  "/blog/website-redesign-signs",
];

function absolute(path) {
  return path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

const aliasLookup = Object.fromEntries(
  Object.entries(aliases).map(([from, to]) => [from.toLowerCase(), to]),
);

const LOWERCASE_PATHS = new Set([
  ...PRERENDER_ROUTES,
  "/admin",
  "/services",
]);

export function normalizePathname(pathname) {
  let path = String(pathname || "/");
  try {
    path = decodeURIComponent(path);
  } catch {
    // Keep the raw path when decoding fails.
  }
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, "") || "/";
  return path;
}

export function isAdminPath(pathname) {
  const path = normalizePathname(pathname).toLowerCase();
  return path === "/admin" || path.startsWith("/admin/");
}

export function isPublicHtmlPath(pathname) {
  const path = normalizePathname(pathname);
  return PRERENDER_ROUTES.includes(path) || isAdminPath(path);
}

export function redirectDestination(pathname) {
  const raw = String(pathname || "/");
  if (raw.startsWith("/api") || /\.[a-zA-Z0-9]{1,8}$/.test(raw)) return null;

  const stripped = normalizePathname(raw);
  const lower = stripped.toLowerCase();
  const aliasTarget = aliasLookup[lower];
  if (aliasTarget && stripped !== aliasTarget) return aliasTarget;

  if (isAdminPath(stripped)) {
    const canonicalAdmin = `/admin${stripped.slice(6)}`;
    if (stripped !== canonicalAdmin || raw !== stripped) return canonicalAdmin;
    return null;
  }

  if (LOWERCASE_PATHS.has(lower) && (stripped !== lower || raw !== stripped)) {
    return lower;
  }

  return null;
}

export function isNotFoundPath(pathname) {
  if (isAdminPath(pathname)) return false;
  const stripped = normalizePathname(pathname);
  if (pages[stripped] || aliasLookup[stripped.toLowerCase()]) return false;
  return true;
}

function faqSchema(pathname) {
  const faqs = faqsForPath(pathname);
  if (!faqs.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function resolvePageMeta(pathname) {
  if (isAdminPath(pathname)) {
    return {
      title: "Admin Portal | Dezora Technologies",
      description: "Private Dezora Technologies administrator portal.",
      url: absolute("/admin"),
      robots: "noindex, nofollow",
      jsonLd: { "@context": "https://schema.org", ...organization },
    };
  }

  const stripped = normalizePathname(pathname);
  if (isNotFoundPath(stripped)) {
    return {
      title: "Page Not Found | Dezora Technologies",
      description: "The page you requested could not be found on Dezora Technologies.",
      url: absolute(stripped),
      robots: "noindex, nofollow",
      image: SHARE_IMAGE,
      jsonLd: { "@context": "https://schema.org", ...organization },
    };
  }

  const canonicalPath = aliases[stripped] || aliasLookup[stripped.toLowerCase()] || (pages[stripped] ? stripped : "/");
  const page = pages[canonicalPath] || pages["/"];
  const url = absolute(canonicalPath);
  const graph = [
    organization,
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: BUSINESS_NAME,
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
    },
  ];

  const faqs = faqSchema(canonicalPath);
  if (faqs) graph.push(faqs);

  if (page.softwareTools) {
    graph.push({
      "@type": "ItemList",
      name: "Online tools by Dezora Technologies",
      url,
      itemListElement: [
        ["PDF Editor", "https://tools.dezoratechnologies.com/pdf-editor.html"],
        ["PDF Tools", "https://tools.dezoratechnologies.com/sarkari-document-pdf.html"],
        ["Exam Photo & Signature Resize", "https://tools.dezoratechnologies.com/exam-photo-resize.html"],
        ["QR Code Generator", "https://tools.dezoratechnologies.com/google-review-qr.html"],
        ["Image Converter", "https://tools.dezoratechnologies.com/image-converter.html"],
        ["Passport Photo Print Sheet Maker", "https://tools.dezoratechnologies.com/passport-photo-sheet.html"],
        ["Typing Test", "https://tools.dezoratechnologies.com/typing-test.html"],
        ["Age Calculator", "https://tools.dezoratechnologies.com/age-calculator.html"],
        ["Resume Builder", "https://tools.dezoratechnologies.com/resume-builder.html"],
        ["Quotation Maker", "https://tools.dezoratechnologies.com/quotation-maker.html"],
        ["Background Remover", "https://tools.dezoratechnologies.com/background-remover.html"],
        ["Object Remover", "https://tools.dezoratechnologies.com/object-remover.html"],
        ["Local Business Growth Pack", "https://tools.dezoratechnologies.com/local-business-growth-pack.html"],
        ["Institute Micro-Suite", "https://tools.dezoratechnologies.com/institute-micro-suite.html"],
        ["Digital Product Pack", "https://tools.dezoratechnologies.com/digital-product-pack.html", "499"],
      ].map(([name, itemUrl, price = "0"], index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareApplication",
          name,
          url: itemUrl,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price, priceCurrency: "INR" },
          publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        },
      })),
    });
  } else if (page.courseName) {
    graph.push({
      "@type": "Course",
      name: page.courseName,
      description: page.description,
      url,
      provider: {
        "@type": "Organization",
        name: BUSINESS_NAME,
        sameAs: `${SITE_ORIGIN}/`,
      },
    });
  } else if (page.articleDate) {
    graph.push({
      "@type": "Article",
      headline: page.title.replace(" | Dezora", ""),
      description: page.description,
      url,
      datePublished: page.articleDate,
      dateModified: page.articleDate,
      author: { "@id": `${SITE_ORIGIN}/#organization` },
      publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      image: SHARE_IMAGE,
      mainEntityOfPage: { "@id": `${url}#webpage` },
    });
  } else if (canonicalPath.startsWith("/services/") || canonicalPath.startsWith("/international")) {
    graph.push({
      "@type": "Service",
      name: page.title.replace(" | Dezora Technologies", "").replace(" | Dezora", ""),
      description: page.description,
      url,
      provider: { "@id": `${SITE_ORIGIN}/#organization` },
      areaServed: canonicalPath.startsWith("/international")
        ? ["USA", "UK", "Canada", "Australia", "Worldwide"]
        : "Abohar, Punjab",
    });
  }

  return {
    title: page.title,
    description: page.description,
    url,
    robots: page.robots || "index, follow",
    image: SHARE_IMAGE,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
  };
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
