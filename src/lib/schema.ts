/**
 * JSON-LD builders for schema.org structured data. Pure functions, no Astro
 * imports, so the same file works in every template (copy it to src/lib/schema.ts).
 *
 * Pass `siteUrl` (Astro.site?.href) when it is known: ids and absolute URLs are
 * only emitted then, so a build without a configured domain never ships
 * localhost or relative URLs inside structured data.
 */

type Json = Record<string, unknown>;

export type BusinessType =
  | "LocalBusiness"
  | "Restaurant"
  | "CafeOrCoffeeShop"
  | "ExerciseGym"
  | "Florist"
  | "FurnitureStore"
  | "HomeGoodsStore"
  | "ProfessionalService";

export interface BusinessInput {
  type: BusinessType;
  name: string;
  description?: string;
  /** Street lines first, then "City, Region Postcode", e.g. ["240 Dock Street", "Oakland, CA 94607"]. */
  address?: string[];
  country?: string;
  phone?: string;
  email?: string;
  /** schema.org text form, e.g. ["Mo-Fr 05:30-21:00", "Sa 07:00-14:00"]. */
  openingHours?: string[];
  priceRange?: string;
  geo?: { lat: number; lng: number };
  /** Profile links; only absolute http(s) URLs with a profile path are kept (a bare "https://instagram.com/" is dropped). */
  sameAs?: string[];
  /** Path or URL of the logo / main photo. */
  logo?: string;
  image?: string;
  /** Restaurants only. */
  servesCuisine?: string[];
  acceptsReservations?: boolean;
  menu?: string;
}

export const abs = (siteUrl: string | undefined, pathOrUrl: string | undefined) => {
  if (!pathOrUrl) return undefined;
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  if (!siteUrl) return undefined;
  return new URL(pathOrUrl.replace(/^\//, ""), siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`).href;
};

const clean = <T extends Json>(obj: T): T =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0))) as T;

/**
 * Best-effort split of the last address line into locality / region / postcode:
 * "Oakland, CA 94607" (US style), "75003 Paris" (postcode first, most of Europe),
 * "London SE1 9SG" or "Copenhagen" otherwise kept whole as the locality.
 */
function postalAddress(lines: string[] | undefined, country?: string): Json | undefined {
  if (!lines?.length) return undefined;
  const street = lines.slice(0, -1).join(", ") || lines[0];
  const last = lines.length > 1 ? lines[lines.length - 1] : "";
  const us = last.match(/^(.*?),\s*([A-Za-z .'-]+?)\s+([A-Z0-9][A-Z0-9 -]{2,9})$/);
  const eu = us ? null : last.match(/^(\d{4,5})\s+(.+)$/);
  const cityRegion = us || eu ? null : last.match(/^(.*?),\s*([A-Z]{2})$/); // "Portland, OR"
  return clean({
    "@type": "PostalAddress",
    streetAddress: street,
    addressLocality: us ? us[1] : eu ? eu[2] : cityRegion ? cityRegion[1] : last || undefined,
    addressRegion: us ? us[2] : cityRegion ? cityRegion[2] : undefined,
    postalCode: us ? us[3] : eu ? eu[1] : undefined,
    addressCountry: country
  });
}

export const businessId = (siteUrl?: string) => (siteUrl ? abs(siteUrl, "#business") : undefined);
export const websiteId = (siteUrl?: string) => (siteUrl ? abs(siteUrl, "#website") : undefined);

export function business(b: BusinessInput, siteUrl?: string): Json {
  return clean({
    "@type": b.type,
    "@id": businessId(siteUrl),
    name: b.name,
    description: b.description,
    url: siteUrl,
    logo: abs(siteUrl, b.logo),
    image: abs(siteUrl, b.image ?? b.logo),
    telephone: b.phone,
    email: b.email,
    address: postalAddress(b.address, b.country),
    geo: b.geo ? { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng } : undefined,
    openingHours: b.openingHours,
    priceRange: b.priceRange,
    servesCuisine: b.servesCuisine,
    acceptsReservations: b.acceptsReservations,
    hasMenu: abs(siteUrl, b.menu),
    sameAs: (b.sameAs ?? []).filter((u) => /^https?:\/\/[^/]+\/[^/?#]+/.test(u))
  });
}

export function website(name: string, siteUrl?: string, description?: string): Json {
  return clean({
    "@type": "WebSite",
    "@id": websiteId(siteUrl),
    name,
    description,
    url: siteUrl,
    publisher: siteUrl ? { "@id": businessId(siteUrl) } : undefined
  });
}

export function breadcrumbs(items: { name: string; path: string }[], siteUrl?: string): Json | undefined {
  if (!siteUrl) return undefined;
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: abs(siteUrl, item.path) }))
  };
}

export function itemList(items: { name: string; path: string }[], siteUrl?: string): Json | undefined {
  if (!siteUrl) return undefined;
  return {
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, url: abs(siteUrl, item.path) }))
  };
}

export interface ProductInput {
  name: string;
  path: string;
  description: string;
  images: string[];
  sku?: string;
  brand: string;
  price: number;
  currency: string;
  availability?: "InStock" | "OutOfStock" | "PreOrder" | "MadeToOrder";
  material?: string[];
  color?: string[];
  /** Centimetres. */
  dimensions?: { width?: number; depth?: number; height?: number };
  /** Only real reviews: { ratingValue, reviewCount }. Omit in sample data. */
  rating?: { value: number; count: number };
}

const cm = (value?: number) => (value ? { "@type": "QuantitativeValue", value, unitCode: "CMT" } : undefined);

export function product(p: ProductInput, siteUrl?: string): Json {
  const url = abs(siteUrl, p.path);
  return clean({
    "@type": "Product",
    name: p.name,
    description: p.description,
    url,
    image: p.images.map((i) => abs(siteUrl, i)).filter(Boolean),
    sku: p.sku,
    brand: { "@type": "Brand", name: p.brand },
    material: p.material?.join(", "),
    color: p.color?.join(", "),
    width: cm(p.dimensions?.width),
    depth: cm(p.dimensions?.depth),
    height: cm(p.dimensions?.height),
    offers: clean({
      "@type": "Offer",
      url,
      price: p.price.toFixed(2),
      priceCurrency: p.currency,
      availability: `https://schema.org/${p.availability ?? "InStock"}`,
      itemCondition: "https://schema.org/NewCondition",
      seller: siteUrl ? { "@id": businessId(siteUrl) } : undefined
    }),
    aggregateRating: p.rating ? { "@type": "AggregateRating", ratingValue: p.rating.value, reviewCount: p.rating.count } : undefined
  });
}

export function service(
  s: { name: string; path: string; description: string; priceFrom?: number; currency?: string; areaServed?: string },
  siteUrl?: string
): Json {
  return clean({
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(siteUrl, s.path),
    provider: siteUrl ? { "@id": businessId(siteUrl) } : undefined,
    areaServed: s.areaServed,
    offers:
      s.priceFrom !== undefined
        ? {
            "@type": "Offer",
            priceSpecification: { "@type": "PriceSpecification", minPrice: s.priceFrom, priceCurrency: s.currency }
          }
        : undefined
  });
}

export function creativeWork(w: { name: string; path: string; description: string; images: string[]; dateCreated?: string }, siteUrl?: string): Json {
  return clean({
    "@type": "CreativeWork",
    name: w.name,
    description: w.description,
    url: abs(siteUrl, w.path),
    image: w.images.map((i) => abs(siteUrl, i)).filter(Boolean),
    dateCreated: w.dateCreated,
    creator: siteUrl ? { "@id": businessId(siteUrl) } : undefined
  });
}

export function faqPage(faqs: { question: string; answer: string }[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } }))
  };
}

/** Wraps nodes in one @graph document; undefined nodes are dropped. */
export function graph(...nodes: (Json | undefined)[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes.filter(Boolean) };
}

/** Safe for <script type="application/ld+json">: escapes "<" so no "</script>" can appear. */
export const toJsonLd = (doc: Json) => JSON.stringify(doc).replace(/</g, "\\u003c");
