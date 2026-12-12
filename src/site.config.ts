import type { SiteConfig } from "./types";

/**
 * Everything the site says lives here. Change the words, prices, hours and
 * photos below; the pages and styles pick them up on the next build.
 */
export const site: SiteConfig = {
  lang: "en",
  name: "Lakelight Coffee House",
  tagline: "Coffee by the lake",
  description:
    "A lakeside coffee house in Halden Bay: espresso, single-origin filter, pastries baked at six, and every window facing the water.",
  themeColor: "#17636b",
  schema: {
    type: "CafeOrCoffeeShop",
    priceRange: "$",
    servesCuisine: ["Coffee", "Bakery"],
    country: "US",
  },

  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Beans", href: "#beans" },
    { label: "Events", href: "#events" },
    { label: "Visit", href: "#visit" },
  ],

  letterboard: ["TODAY", "CARDAMOM BUNS", "COLD BREW TONIC", "LAKE IS CALM"],

  hero: {
    kicker: "Open from 7 every morning",
    title: "Coffee with the whole lake in the window.",
    text: "Thirty-four seats, one long table, and nine windows onto Halden Bay. We pull espresso from a seasonal blend, brew one single origin by hand each week, and bake everything on the counter before we open.",
    primary: { label: "See the menu", href: "#menu" },
    secondary: { label: "Get directions", href: "#visit" },
    photo: {
      src: "images/hero.webp",
      alt: "Coffee house with wooden tables and a teal pendant lamp, its tall windows looking out over a lake",
      width: 1920,
      height: 1280,
    },
  },

  menu: {
    title: "On the counter",
    text: "Oat milk costs nothing extra. Every drink comes in a cup to stay or a cup to take, never paper if you sit down.",
    filters: [
      { id: "vegan", label: "Vegan" },
      { id: "gf", label: "Gluten-free" },
      { id: "decaf", label: "Caffeine-free" },
    ],
    groups: [
      {
        title: "Espresso bar",
        note: "House blend: Brazil and Ethiopia, chocolate and plum",
        items: [
          { name: "Espresso", description: "A double, pulled short.", price: "$3.25", tags: ["vegan", "gf"] },
          { name: "Flat white", description: "Six ounces, double shot, thin silky milk.", price: "$4.50", tags: ["gf"] },
          { name: "Oat cortado", description: "Equal parts espresso and steamed oat milk.", price: "$4.25", tags: ["vegan", "gf"] },
          { name: "Cardamom latte", description: "Ground cardamom and a little brown sugar under the milk.", price: "$5.25", tags: ["gf"] },
          { name: "Decaf latte", description: "Swiss-water decaf from Colombia, as good as the real thing.", price: "$4.75", tags: ["gf", "decaf"] },
        ],
      },
      {
        title: "Filter & cold",
        note: "Filter changes every Monday: ask what's on",
        items: [
          { name: "Pour-over", description: "This week's single origin, brewed to order for one or two.", price: "$5.00", tags: ["vegan", "gf"] },
          { name: "Cold brew tonic", description: "Eighteen-hour cold brew over tonic and orange peel.", price: "$5.50", tags: ["vegan", "gf"] },
          { name: "Iced oat latte", description: "Double shot, oat milk, plenty of ice.", price: "$5.25", tags: ["vegan", "gf"] },
          { name: "Lake fog", description: "Earl grey, vanilla and steamed milk.", price: "$4.75", tags: ["gf"] },
          { name: "Hot chocolate", description: "Dark chocolate melted into whole or oat milk.", price: "$4.50", tags: ["gf", "decaf"] },
        ],
      },
      {
        title: "Baked this morning",
        note: "Out of the oven at 6:30; gone by about 11 at weekends",
        items: [
          { name: "Butter croissant", description: "Three days of laminating, French butter.", price: "$3.75" },
          { name: "Cardamom bun", description: "Knotted, sticky, the reason people queue on Saturdays.", price: "$4.25" },
          { name: "Almond & orange cake", description: "Flourless, a whole orange in every loaf.", price: "$4.50", tags: ["gf"] },
          { name: "Banana bread", description: "Toasted, with salted butter or peanut butter.", price: "$4.00", tags: ["vegan"] },
          { name: "Granola pot", description: "Oat granola, coconut yoghurt and stewed rhubarb.", price: "$6.50", tags: ["vegan", "gf", "decaf"] },
        ],
      },
    ],
    photo: {
      src: "images/flat-white.webp",
      alt: "A flat white with a leaf of latte art in a blue-rimmed enamel cup on a wooden table",
      width: 1200,
      height: 1200,
    },
    footnote: "Allergies? Tell us at the counter: we know what's in everything.",
  },

  highlights: {
    title: "Three things we're fussy about",
    items: [
      {
        title: "Milk that pours",
        text: "Every barista trains for a month before they pour for you. Thursdays they teach it.",
        photo: { src: "images/pour.webp", alt: "Barista pouring steamed milk into a cappuccino to draw a heart", width: 1400, height: 1050 },
      },
      {
        title: "Filter, by hand",
        text: "One single origin a week on the V60, weighed to the gram, ready in four minutes.",
        photo: { src: "images/filter.webp", alt: "Hot water poured from a gooseneck kettle into a white V60 dripper", width: 1200, height: 1500 },
      },
      {
        title: "Butter, mostly",
        text: "Croissants are laminated over three days in the kitchen behind the counter.",
        photo: { src: "images/croissant.webp", alt: "Two butter croissants on plates beside a cup of black coffee", width: 1400, height: 1050 },
      },
    ],
  },

  beans: {
    kicker: "This month's filter",
    title: "Huila, Colombia",
    origin: "Finca La Esperanza, 1,750 m",
    notes: ["Red apple", "Panela", "Milk chocolate"],
    facts: [
      { label: "Process", value: "Washed" },
      { label: "Variety", value: "Caturra, Castillo" },
      { label: "Roasted", value: "Every Tuesday, in town" },
      { label: "Brew it", value: "15 g to 250 g water, 94 °C" },
    ],
    text: "We buy one small lot at a time and roast it with a friend's roastery across the bay. When it's gone, it's gone, and the board changes.",
    price: "250 g bag to take home: $16",
    photo: {
      src: "images/beans.webp",
      alt: "Hands holding open a blue bag of freshly roasted coffee beans",
      width: 1200,
      height: 1500,
    },
  },

  events: {
    title: "On at the coffee house",
    text: "Small, regular and mostly free. Sign up at the counter or just turn up.",
    items: [
      { when: "Thu", time: "6:00–7:30 pm", title: "Latte-art evening", text: "Steam milk, pour a heart, then a tulip. Six places, all the milk you want.", price: "$25" },
      { when: "Sat", time: "7:00 am", title: "Lake swim coffee", text: "Swim at the jetty, then a hot drink on us for anyone with wet hair.", price: "Free" },
      { when: "Sun", time: "8:00–10:00 am", title: "Quiet hour", text: "No laptops, no music, just the lake. Books on the long table.", price: "Free" },
      { when: "1st Wed", time: "7:00 pm", title: "Cupping night", text: "Taste next month's filter beside two we didn't choose, and tell us if we're wrong.", price: "$12" },
    ],
    photo: {
      src: "images/iced.webp",
      alt: "Iced coffee on a wooden tray, lit by low sun through a window",
      width: 1400,
      height: 1050,
    },
  },

  visit: {
    title: "Find the lake, then us",
    timeZone: "America/Chicago",
    hours: [
      { label: "Monday – Friday", days: [1, 2, 3, 4, 5], open: "07:00", close: "17:00" },
      { label: "Saturday", days: [6], open: "08:00", close: "17:00" },
      { label: "Sunday", days: [0], open: "08:00", close: "15:00" },
    ],
    notes: [
      "Step-free entrance from the shore path",
      "Dogs welcome on the terrace, water bowl by the door",
      "Free parking at the jetty after 9 am",
      "Tables of six or more: call ahead at weekends",
    ],
    mapUrl: "https://www.openstreetmap.org/",
    photo: {
      src: "images/room.webp",
      alt: "A wooden table and chairs in warm morning sunlight",
      width: 1400,
      height: 1050,
    },
  },

  contact: {
    phone: "+1 (608) 555-0142",
    email: "hello@example.com",
    address: ["41 Waterside Lane", "Halden Bay, WI 54000"],
  },

  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Facebook", href: "https://facebook.com/" },
  ],

  credit: true,
};
