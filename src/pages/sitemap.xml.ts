import type { APIRoute } from "astro";

// sitemap.xml without extra dependencies. Copy to src/pages/sitemap.xml.ts and
// list your pages in `paths` (multi-page templates build it from their data
// files). Emits nothing useful until `site` is set in astro.config.mjs, since
// sitemap URLs must be absolute.
const paths: string[] = ["/"];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const urls = site
    ? paths.map((p) => `  <url><loc>${new URL(`${base}${p.replace(/^\//, "")}`.replace(/^\//, ""), site).href}</loc></url>`)
    : [];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
