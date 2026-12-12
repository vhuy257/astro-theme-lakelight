#!/usr/bin/env node
// SEO check for a built Astro site. Run after a build that has `site` set:
//
//   npx astro build --site https://example.com && node scripts/seo-check.mjs
//
// Checks every page in dist/: title, meta description, canonical, og:image,
// twitter:card, parseable JSON-LD, exactly one <h1>, <img> alt + width/height,
// noindex on the 404 page, and that sitemap.xml lists every indexable page and
// robots.txt points to it. Exits 1 on any error. No dependencies.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const dist = process.argv[2] ?? "dist";
if (!existsSync(dist)) {
  console.error(`No ${dist}/ folder. Build first: npx astro build --site https://example.com`);
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) htmlFiles.push(p);
  }
})(dist);

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"))?.slice(1).find((v) => v !== undefined);
const metaContent = (html, key, val) => {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) if (attr(m[0], key) === val) return attr(m[0], "content");
  return undefined;
};
const linkHref = (html, rel) => {
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) if (attr(m[0], "rel") === rel) return attr(m[0], "href");
  return undefined;
};

const errors = [];
const rows = [];
const indexable = [];

for (const file of htmlFiles.sort()) {
  const rel = relative(dist, file).split(sep).join("/");
  const html = readFileSync(file, "utf8");
  const is404 = /(^|\/)404(\.html|\/index\.html)$/.test(rel);
  const problems = [];

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
  if (!title) problems.push("missing <title>");
  else if (title.length > 70) problems.push(`title ${title.length} chars (> 70)`);

  const desc = metaContent(html, "name", "description");
  if (!desc) problems.push("missing meta description");
  else if (!is404 && (desc.length < 50 || desc.length > 170)) problems.push(`description ${desc.length} chars (50–170)`);

  const robots = metaContent(html, "name", "robots") ?? "";
  const noindex = /noindex/i.test(robots);
  if (is404 && !noindex) problems.push("404 page is not noindex");

  if (!is404) {
    if (!noindex) indexable.push(rel);
    if (!linkHref(html, "canonical") && !noindex) problems.push("missing canonical (is `site` set?)");
    if (!metaContent(html, "property", "og:image")) problems.push("missing og:image");
    if (!metaContent(html, "name", "twitter:card")) problems.push("missing twitter:card");
    const ld = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
    if (!ld.length) problems.push("no JSON-LD");
    for (const m of ld) {
      try {
        const doc = JSON.parse(m[1]);
        if (!doc["@context"]) problems.push("JSON-LD without @context");
      } catch {
        problems.push("JSON-LD does not parse");
      }
    }
  }

  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1 !== 1) problems.push(`${h1} <h1> elements`);

  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = m[0];
    if (attr(tag, "alt") === undefined) problems.push(`img without alt: ${attr(tag, "src")}`);
    if (!attr(tag, "width") || !attr(tag, "height")) problems.push(`img without width/height: ${attr(tag, "src")}`);
  }

  if (!/<html[^>]*\blang=/i.test(html)) problems.push("<html> without lang");

  rows.push([rel, problems.length ? "FAIL" : "ok", title ?? ""]);
  for (const p of problems) errors.push(`${rel}: ${p}`);
}

// sitemap + robots. Accepts sitemap.xml (generated endpoint) or the
// sitemap-index.xml + sitemap-N.xml pair written by @astrojs/sitemap.
const readLocs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
let sitemapXml;
if (existsSync(join(dist, "sitemap.xml"))) sitemapXml = readFileSync(join(dist, "sitemap.xml"), "utf8");
else if (existsSync(join(dist, "sitemap-index.xml"))) {
  sitemapXml = readLocs(readFileSync(join(dist, "sitemap-index.xml"), "utf8"))
    .map((u) => join(dist, new URL(u).pathname.split("/").pop()))
    .filter((p) => existsSync(p))
    .map((p) => readFileSync(p, "utf8"))
    .join("\n");
}
if (sitemapXml === undefined) errors.push("no sitemap.xml or sitemap-index.xml in dist/ (is `site` set?)");
else {
  const locs = readLocs(sitemapXml).map((u) => new URL(u).pathname.replace(/\/$/, "") || "/");
  for (const rel of indexable) {
    const path = "/" + rel.replace(/(^|\/)index\.html$/, "").replace(/\.html$/, "").replace(/\/$/, "");
    const norm = path === "/" ? "/" : path;
    if (!locs.some((l) => l === norm || l.endsWith(norm))) errors.push(`sitemap.xml does not list ${norm}`);
  }
}
const robotsPath = join(dist, "robots.txt");
if (!existsSync(robotsPath)) errors.push("dist/robots.txt missing");
else if (!/Sitemap:\s*https?:\/\//i.test(readFileSync(robotsPath, "utf8"))) errors.push("robots.txt does not link the sitemap");

const w = Math.max(...rows.map((r) => r[0].length), 10);
for (const [rel, status, title] of rows) console.log(`${status === "ok" ? "  ok " : " FAIL"}  ${rel.padEnd(w)}  ${title}`);
if (errors.length) {
  console.log(`\n${errors.length} problem(s):`);
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log(`\nSEO check passed: ${rows.length} pages, sitemap and robots.txt OK.`);
