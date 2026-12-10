// Runs after `vite build`. GitHub Pages only serves real files, so without this every
// project page is answered by 404.html and search engines treat it as missing.
//
// For each project it writes dist/project/<id>/index.html: a copy of the built app with
// that project's title, description, canonical URL, link-preview tags and structured
// data filled in. It also writes sitemap.xml, robots.txt and the 404.html SPA fallback.
//
// Usage: node scripts/prerender-routes.mjs   (run from the repo root; part of `pnpm build`)
import { mkdirSync, readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
// Node strips the TypeScript types from projects.ts, which has no imports of its own.
const { projects } = await import(new URL("../src/data/projects.ts", import.meta.url));

const SITE = "https://evelynnn04.github.io/portfolio/";
const AUTHOR = "Evelyn Yosiana";
const template = readFileSync(join(dist, "index.html"), "utf8");

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function summarize(text, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.]$/, "") + "…";
}

/** Replaces the content (or href) of the tag matched by `pattern`; fails loudly if missing. */
function setTag(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: tag not found: ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${escapeHtml(value)}${after}`);
}

function projectPage(project) {
  const url = `${SITE}project/${project.id}/`;
  const title = `${project.name} | ${AUTHOR}`;
  const description = summarize(project.description);
  const imagePath = project.photos?.[0] ?? project.logo;
  const image = imagePath ? SITE + imagePath.replace(/^\//, "") : `${SITE}og-image.jpg`;

  let html = template;
  html = setTag(html, /(<title>)[^<]*(<\/title>)/, title);
  html = setTag(html, /(<meta name="description" content=")[^"]*(")/, description);
  html = setTag(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = setTag(html, /(<meta property="og:type" content=")[^"]*(")/, "article");
  html = setTag(html, /(<meta property="og:title" content=")[^"]*(")/, title);
  html = setTag(html, /(<meta property="og:description" content=")[^"]*(")/, description);
  html = setTag(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  html = setTag(html, /(<meta property="og:image" content=")[^"]*(")/, image);
  html = setTag(html, /(<meta property="og:image:alt" content=")[^"]*(")/, `${project.name} screenshot`);
  html = setTag(html, /(<meta name="twitter:title" content=")[^"]*(")/, title);
  html = setTag(html, /(<meta name="twitter:description" content=")[^"]*(")/, description);
  html = setTag(html, /(<meta name="twitter:image" content=")[^"]*(")/, image);
  // A project screenshot isn't 1200x630; let preview services measure it themselves.
  html = html.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, "");

  const structured = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.description,
    url,
    image,
    author: { "@type": "Person", name: AUTHOR, url: SITE },
    keywords: project.techStack?.join(", "),
    ...(project.links?.find((l) => /github\.com/.test(l.url))
      ? { codeRepository: project.links.find((l) => /github\.com/.test(l.url)).url }
      : {}),
  };
  html = html.replace(
    "</head>",
    `  <script type="application/ld+json">${JSON.stringify(structured).replace(/</g, "\\u003c")}</script>\n  </head>`,
  );
  // Readable text for crawlers that don't run JavaScript; React replaces it on load.
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main><h1>${escapeHtml(project.name)}</h1><p>${escapeHtml(project.description)}</p></main></div>`,
  );
  return html;
}

for (const project of projects) {
  const dir = join(dist, "project", project.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), projectPage(project));
}

// Unknown paths still load the app, which shows its own "not found" state.
copyFileSync(join(dist, "index.html"), join(dist, "404.html"));

const today = new Date().toISOString().slice(0, 10);
const urls = [SITE, ...projects.map((p) => `${SITE}project/${p.id}/`)];
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
    `\n</urlset>\n`,
);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);

console.log(`prerendered ${projects.length} project pages, sitemap.xml (${urls.length} URLs), robots.txt, 404.html`);
