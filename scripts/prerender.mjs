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
  });

  try {
    const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");
    const { PRERENDER_ROUTES, resolvePageMeta } = await vite.ssrLoadModule("/src/siteMeta.js");

    for (const route of PRERENDER_ROUTES) {
      const meta = resolvePageMeta(route);
      const appHtml = render(route);
      const html = rewriteAssetUrls(applyMeta(template, appHtml, meta), assetMap);
      const file = outputPath(route);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
      console.log(`prerendered ${route}`);
    }
  } finally {
    await vite.close();
  }
}

prerender().catch((error) => {
  console.error(error);
  process.exit(1);
});
