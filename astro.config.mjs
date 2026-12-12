// @ts-check
import { defineConfig } from "astro/config";

// A static site: `npm run build` writes plain HTML and CSS to ./dist, which you
// can host anywhere (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3...).
//
// Set `site` to your real domain so canonical URLs, Open Graph tags and the
// sitemap are filled in (they are left out while it is unset).
export default defineConfig({
  // site: "https://example.com",

  // Only needed when the site lives in a subfolder, e.g. GitHub Pages
  // without a custom domain: BASE_PATH=/my-repo npm run build
  base: process.env.BASE_PATH ?? "/",
});
