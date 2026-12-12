import type { BusinessType } from "./lib/schema";

/** A photo in /public (or a full URL), with its alt text and real pixel size. */
export interface Photo {
  /** Path inside /public, e.g. "images/hero.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Link {
  label: string;
  href: string;
}

/** A dietary or other filter shown above the menu. Items list the ids they match in `tags`. */
export interface MenuFilter {
  id: string;
  label: string;
}

export interface MenuItem {
  name: string;
  description: string;
  /** Pre-formatted, e.g. "$4.50", so currency and locale stay in your content. */
  price: string;
  /** Filter ids from `menu.filters` this item matches, e.g. ["vegan"]. */
  tags?: string[];
}

export interface MenuGroup {
  title: string;
  note?: string;
  items: MenuItem[];
}

/** One row of opening hours. Days: 0 = Sunday … 6 = Saturday. Times are 24-hour "HH:MM". */
export interface HoursRow {
  label: string;
  days: number[];
  open: string;
  close: string;
}

export interface Highlight {
  title: string;
  text: string;
  photo: Photo;
}

export interface EventItem {
  /** Short, shown big: "Thu", "1st Sat". */
  when: string;
  time: string;
  title: string;
  text: string;
  /** Optional price or "Free". */
  price?: string;
}

export interface SiteConfig {
  lang: string;
  name: string;
  tagline: string;
  /** Meta description: 50–160 characters. */
  description: string;
  themeColor: string;
  schema: { type: BusinessType; priceRange?: string; servesCuisine?: string[]; country?: string; geo?: { lat: number; lng: number } };

  nav: Link[];

  /** Words on the felt letterboard in the hero. Keep each line under 18 characters. */
  letterboard: string[];

  hero: {
    kicker: string;
    title: string;
    text: string;
    primary: Link;
    secondary: Link;
    photo: Photo;
  };

  menu: {
    title: string;
    text: string;
    filters: MenuFilter[];
    groups: MenuGroup[];
    photo: Photo;
    footnote: string;
  };

  highlights: { title: string; items: Highlight[] };

  beans: {
    kicker: string;
    title: string;
    origin: string;
    notes: string[];
    facts: { label: string; value: string }[];
    text: string;
    price: string;
    photo: Photo;
  };

  events: { title: string; text: string; items: EventItem[]; photo: Photo };

  visit: {
    title: string;
    /** IANA time zone of the café, used for the "open now" badge, e.g. "America/Chicago". */
    timeZone: string;
    hours: HoursRow[];
    notes: string[];
    mapUrl: string;
    photo: Photo;
  };

  contact: {
    phone: string;
    email: string;
    /** Street lines first, then "City, Region Postcode". */
    address: string[];
  };

  social: Link[];

  /** The small credit in the footer. Set to false to remove it (the MIT licence allows that). */
  credit: boolean;
}
