import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const templatePath = path.join(distDir, "index.html");

function upsertTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", `    ${replacement}\n  </head>`);
}

function applyMeta(template, appHtml, meta) {
  const jsonLd = JSON.stringify(meta.jsonLd).replaceAll("<", "\\u003c");
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`);
  html = upsertTag(html, /<meta\s+name="description"[\s\S]*?>/, `<meta name="description" content="${meta.description}" />`);
  html = upsertTag(html, /<meta\s+name="robots"[^>]*>/, `<meta name="robots" content="${meta.robots}" />`);
  html = html.replace(/<meta\s+name="keywords"[\s\S]*?>\s*/g, "");
  html = upsertTag(html, /<link\s+rel="canonical"[^>]*>/, `<link rel="canonical" href="${meta.url}" />`);
  html = upsertTag(html, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${meta.title}" />`);
  html = upsertTag(html, /<meta\s+property="og:description"[\s\S]*?>/, `<meta property="og:description" content="${meta.description}" />`);
  html = upsertTag(html, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${meta.url}" />`);
  html = upsertTag(html, /<meta\s+property="og:type"[^>]*>/, `<meta property="og:type" content="website" />`);
  html = upsertTag(html, /<meta\s+property="og:image"[^>]*>/, `<meta property="og:image" content="${meta.image}" />`);
  html = upsertTag(html, /<meta\s+name="twitter:card"[^>]*>/, `<meta name="twitter:card" content="summary_large_image" />`);
  html = upsertTag(html, /<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${meta.title}" />`);
  html = upsertTag(html, /<meta\s+name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${meta.description}" />`);
  html = upsertTag(html, /<meta\s+name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${meta.image}" />`);
  html = html.replace(/<script type="application\/ld\+json"[\s\S]*?<\/script>\s*/g, "");
  html = html.replace("</head>", `    <script type="application/ld+json" id="dezora-structured-data">${jsonLd}</script>\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

function outputPath(route) {
  if (route === "/") return path.join(distDir, "index.html");
  return path.join(distDir, route.slice(1), "index.html");
}

function loadAssetMap() {
  const manifestPath = path.join(distDir, ".vite", "manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const map = new Map();
  for (const [source, info] of Object.entries(manifest)) {
    if (!info?.file) continue;
    const hashed = `/${info.file}`;
    map.set(`/${source}`, hashed);
    map.set(`/${encodeURI(source)}`, hashed);
  }
  return map;
}

function rewriteAssetUrls(html, assetMap) {
  return html.replace(/(src|href)="(\/src\/[^"]+)"/g, (full, attr, url) => {
    const hashed = assetMap.get(url) || assetMap.get(decodeURI(url));
    return hashed ? `${attr}="${hashed}"` : full;
  });
}

async function prerender() {
  if (!fs.existsSync(templatePath)) {
    throw new Error("dist/index.html is missing. Run vite build first.");
  }

  const template = fs.readFileSync(templatePath, "utf8");
  const assetMap = loadAssetMap();
  const vite = await createServer({
    root,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
    resolve: {
      alias: [
        { find: path.join(root, "src/routePages.js"), replacement: path.join(root, "src/routePages.eager.js") },
        { find: "./routePages", replacement: path.join(root, "src/routePages.eager.js") },
      ],
    },
  });

  try {
    const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");
    const { PRERENDER_ROUTES, resolvePageMeta } = await vite.ssrLoadModule("/src/siteMeta.js");

    const manifest = JSON.parse(fs.readFileSync(path.join(distDir, ".vite", "manifest.json"), "utf8"));

    function collectCss(entryKey, seen = new Set()) {
      if (!entryKey || seen.has(entryKey) || !manifest[entryKey]) return [];
      seen.add(entryKey);
      const info = manifest[entryKey];
      const files = [...(info.css || [])];
      for (const imported of info.imports || []) files.push(...collectCss(imported, seen));
      return files;
    }

    const routeSources = {
      "/about-us": "src/pages/AboutUs.jsx",
      "/contact": "src/pages/Contact.jsx",
      "/verify": "src/pages/Verify.jsx",
      "/privacy-policy": "src/pages/PrivacyPolicy.jsx",
      "/terms-conditions": "src/pages/TermsConditions.jsx",
      "/support": "src/pages/Support.jsx",
      "/services/web-development": "src/components/Services page/WebDevelopment.jsx",
      "/services/web-design": "src/components/Services page/WebDesign.jsx",
      "/services/ui-ux": "src/components/Services page/UIUXDesigning.jsx",
      "/services/digital-marketing": "src/components/Services page/DigitalMarketing.jsx",
      "/services/graphic-design": "src/components/Services page/GraphicDesigen.jsx",
      "/services/video-editing": "src/components/Services page/VideoEditing.jsx",
      "/services/app-development": "src/components/Services page/AppDevelopment.jsx",
      "/services/seo-services": "src/components/Services page/SEOServices.jsx",
      "/services/software": "src/components/Services page/Software.jsx",
      "/courses": "src/components/Course page/CoursesHub.jsx",
      "/course/web-development": "src/components/Course page/WebDevelopmentCourse.jsx",
      "/course/digital-marketing": "src/components/Course page/DigitalMarketingCourse.jsx",
      "/course/video-editing": "src/components/Course page/VideoEditingCourse.jsx",
      "/course/graphic-design": "src/components/Course page/GraphicDesignCourse.jsx",
      "/course/basic-computer": "src/components/Course page/BasicComputerCourse.jsx",
      "/course/typing-course": "src/components/Course page/TypingCourse.jsx",
      "/course/ui-ux": "src/components/Course page/UIUXDesignCourse.jsx",
      "/course/app-development": "src/components/Course page/AppDevelopmentCourse.jsx",
      "/international": "src/pages/International.jsx",
      "/international/usa": "src/pages/International.jsx",
      "/international/uk": "src/pages/International.jsx",
      "/international/canada": "src/pages/International.jsx",
      "/international/australia": "src/pages/International.jsx",
      "/projects": "src/pages/Projects.jsx",
      "/blog": "src/pages/Blog.jsx",
      "/blog/website-cost-usa-2027": "src/pages/Blog.jsx",
      "/blog/hire-web-developer-from-india-safely": "src/pages/Blog.jsx",
      "/blog/seo-timeline-small-business": "src/pages/Blog.jsx",
      "/blog/website-cost-abohar": "src/pages/Blog.jsx",
      "/blog/ecommerce-website-cost-checklist": "src/pages/Blog.jsx",
      "/blog/website-redesign-signs": "src/pages/Blog.jsx",
    };

    function injectRouteCss(html, route) {
      const source = routeSources[route] || (route === "/__not-found__" ? "src/pages/NotFound.jsx" : "");
      const cssFiles = [...new Set(collectCss(source))];
      if (!cssFiles.length) return html;
      const tags = cssFiles.map((file) => `<link rel="stylesheet" href="/${file}">`).join("\n    ");
      return html.replace("</head>", `    ${tags}\n  </head>`);
    }

    for (const route of PRERENDER_ROUTES) {
      const meta = resolvePageMeta(route);
      const appHtml = render(route);
      const html = injectRouteCss(rewriteAssetUrls(applyMeta(template, appHtml, meta), assetMap), route);
      const file = outputPath(route);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
      console.log(`prerendered ${route}`);
    }

    const notFoundMeta = resolvePageMeta("/__not-found__");
    const notFoundHtml = injectRouteCss(
      rewriteAssetUrls(applyMeta(template, render("/__not-found__"), notFoundMeta), assetMap),
      "/__not-found__",
    );
    fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml);
    console.log("prerendered 404.html");
  } finally {
    await vite.close();
  }
}

prerender().catch((error) => {
  console.error(error);
  process.exit(1);
});
