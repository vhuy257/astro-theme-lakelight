import type { APIRoute } from "astro";

// robots.txt, generated so it can point at the sitemap once `site` is set
// in astro.config.mjs. Copy to src/pages/robots.txt.ts.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const lines = ["User-agent: *", "Allow: /"];
  if (site) lines.push("", `Sitemap: ${new URL(`${base}sitemap.xml`.replace(/^\//, ""), site).href}`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
