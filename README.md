# Lakelight: a free Astro theme for a coffee shop

![Lakelight Coffee House, the home page on desktop](docs/screenshot.jpg)

A one-page Astro theme for a café, coffee shop or bakery counter. It's free and MIT-licensed, so you can use it for your own site or a client's.

**[Live demo](https://preview.templatepantry.com/lakelight/)** · made by [Template Pantry](https://templatepantry.com/en?utm_source=github&utm_medium=readme&utm_campaign=lakelight)

## What's in it

- **Specials letterboard.** The hero has a felt letterboard for today's specials, set from one array in the config.
- **"Open now" badge.** It is worked out in the café's own time zone, so it is right wherever the visitor is. Today's row in the hours table is highlighted too.
- **Menu filters** for vegan, gluten-free and caffeine-free (or your own tags). They are plain CSS (`:has()`) and need no JavaScript. Older browsers show the whole menu.
- **Sections:** three things the café cares about, this month's beans as a coffee-bag label, a weekly events list, and a visit section with address, map link, hours and access notes.
- **SEO built in:** a `CafeOrCoffeeShop` JSON-LD with opening hours, Open Graph and Twitter tags, canonical URL, `sitemap.xml`, `robots.txt` and a `noindex` 404 page.
- **Light:** one small script, two self-hosted variable fonts and WebP photos. No UI framework and no Tailwind.
- **Accessible:** passes axe WCAG 2 AA checks, has a skip link and keyboard-usable filters, and every image has alt text and a fixed size.

## Quick start

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in ./dist
npm run preview    # serve the build locally
```

Requires Node 22.12 or newer (Node 20.19+ also works, but Node 20 no longer gets security fixes).

## Make it yours

Everything the page says lives in **`src/site.config.ts`**:

| What | Field |
| :--- | :--- |
| Name, tagline, meta description | `name`, `tagline`, `description` |
| Letterboard lines | `letterboard` (keep each under 18 characters) |
| Hero text, buttons, photo | `hero` |
| Menu groups, items, prices, filter tags | `menu` (an item's `tags` use the filter `id`s) |
| The three highlights | `highlights` |
| Coffee of the month | `beans` |
| Events | `events` |
| Hours, time zone, access notes, map link | `visit` (`timeZone` is an IANA name such as `Europe/London`) |
| Phone, email, address | `contact` |
| Social links | `social` |

- **Colours and fonts:** custom properties at the top of `src/styles/global.css`.
- **Page structure:** `src/pages/index.astro`.
- **Photos:** `public/images`. They are placeholders from Unsplash (see `CREDITS.md`), so replace them with your own.

Before you deploy, set `site` in `astro.config.mjs` to your domain. That fills in the canonical URLs, Open Graph images and the sitemap. To host in a subfolder (GitHub Pages without a custom domain), build with `BASE_PATH=/your-repo npm run build`.

The business, its address, phone number and email are made up.

## Need more than one page?

Lakelight is a free sample from [Template Pantry](https://templatepantry.com/en/templates?utm_source=github&utm_medium=readme&utm_campaign=lakelight). The store sells 125+ multi-page Astro themes, each written for one kind of local business: restaurants, bakeries, clinics, salons, gyms, trades and more. Each one comes with real copy, a price calculator, booking forms and an online editor. They're for freelancers and agencies who build client sites.

## Licence

The code is MIT (see `LICENSE`), so you can use it for any project, commercial or not. The small "Free Astro theme by Template Pantry" credit in the footer is optional: set `credit: false` in `src/site.config.ts` to remove it. The photos are under the [Unsplash License](https://unsplash.com/license).
