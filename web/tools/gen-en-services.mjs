/* ─────────────────────────────────────────────────────────────
   The English twins of the Arabic service pages.

   The 117 Arabic service pages are 21 service types written once and
   repeated across 6 cities: the prose is identical apart from the city,
   its region and its districts. So the English side is authored the same
   way — 21 templates and 10 cities, written here by hand, expanded by
   this script into the same `pages.json` / `bodies.json` shape the
   Arabic side already uses.

   City pages carry `robots: noindex, follow` on the user's instruction:
   113 near-identical English pages is exactly what Google calls thin
   duplicate content, and an indexed set of them would put the Arabic
   ranking at risk. They are reachable, linked and useful to a visitor
   who presses English; they are simply not offered to the index.
   The 21 hub pages (one per service, no city) stay indexable.
   ───────────────────────────────────────────────────────────── */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const SITE = "https://www.liwa1.com";

/* ── the cities ──────────────────────────────────────────── */
const CITIES = {
  riyadh: {
    en: "Riyadh",
    region: "the Riyadh Region",
    districts: ["Al Olaya", "Al Malqa", "Al Narjis", "Hittin", "Al Yasmin", "Al Rabi", "Al Qirawan", "the Diplomatic Quarter"],
  },
  jeddah: {
    en: "Jeddah",
    region: "the Makkah Region",
    districts: ["Ash Shati", "Ar Rawdah", "Al Hamra", "North Obhur", "As Salamah", "Az Zahra", "An Naim", "Al Andalus"],
  },
  dammam: {
    en: "Dammam",
    region: "the Eastern Province",
    districts: ["Ash Shati", "Al Faisaliyah", "Al Jalawiyah", "Ar Rawdah", "Uhud", "An Nur", "Al Amal", "Al Badi"],
  },
  khobar: {
    en: "Khobar",
    region: "the Eastern Province",
    districts: ["Al Aqrabiyah", "Ar Rakah", "Al Yarmouk", "North Khobar", "Ath Thuqbah", "the Golden Belt", "Al Aziziyah", "the Corniche"],
  },
  makkah: {
    en: "Makkah",
    region: "the Makkah Region",
    districts: ["Al Aziziyah", "Ash Shisha", "An Nasim", "Az Zahir", "Ash Shawqiyah", "Al Awali", "Al Kakiyah", "Batha Quraysh"],
  },
  madinah: {
    en: "Madinah",
    region: "the Madinah Region",
    districts: ["Quba", "Al Awali", "East Al Harrah", "Shuzah", "Ad Difa", "Al Aziziyah", "Ar Ranuna", "An Nakhil"],
  },
  ahsa: {
    en: "Al Ahsa",
    region: "the Eastern Province",
    districts: ["Al Mubarraz", "Hofuf", "Ar Ruqayqah", "An Nathil", "At Taraf", "Al Omran", "Al Jafr", "Al Bataliyah"],
  },
  "east-riyadh": {
    en: "East Riyadh",
    region: "the city of Riyadh",
    districts: ["Ar Rimal", "Al Yarmouk", "Qurtubah", "Gharnatah", "An Nahdah", "Ishbiliyah", "Al Munsiyah", "Al Hamra"],
  },
  "north-riyadh": {
    en: "North Riyadh",
    region: "the city of Riyadh",
    districts: ["Al Narjis", "Al Malqa", "Al Yasmin", "Al Arid", "Al Qirawan", "Hittin", "Al Rabi", "An Nafal"],
  },
  "south-riyadh": {
    en: "South Riyadh",
    region: "the city of Riyadh",
    districts: ["Al Hair", "Namar", "Al Aziziyah", "Ad Dar Al Baida", "Badr", "Ash Shifa", "Al Mansurah", "Uraydh"],
  },
};

/* ── the service types ───────────────────────────────────────
   head      · the <h1>, "<head> in <City>"
   tail      · what follows the brand in the <title>
   clause    · what the studio does, in the intro and the description
   noun      · "the cost of <noun>", "projects of this kind"
   plural    · the word for the discipline in link labels
   features  · the five bullets, the one list that is genuinely per-type
   ───────────────────────────────────────────────────────────── */
const TYPES = {
  spa: {
    projects: "spa projects",
    head: "Spa design and fit-out",
    tail: "spa design and fit-out",
    clause: "designing and delivering luxury spas",
    noun: "a spa",
    plural: "Spas",
    serviceType: "Spas",
    features: [
      "A complete architectural study and design for the spa",
      "Multi-layer, moisture-resistant insulation",
      "Steam, heating and ventilation systems",
      "Marble and natural stone work",
      "Mood lighting and smart control systems",
    ],
  },
  sauna: {
    projects: "sauna projects",
    head: "Sauna fit-out",
    tail: "sauna design and fit-out",
    clause: "delivering dry and wet sauna rooms in high-grade timber with advanced heating systems",
    noun: "a sauna",
    plural: "Saunas",
    serviceType: "Saunas",
    features: [
      "Traditional Finnish and electric saunas",
      "Heat- and moisture-resistant timber",
      "Smart temperature control",
      "Concealed and therapeutic lighting",
      "Designed to the space and the brief",
    ],
  },
  "hammam-maghribi": {
    projects: "Moroccan bath projects",
    head: "Moroccan bath fit-out",
    tail: "Moroccan bath design and fit-out",
    clause:
      "designing and delivering luxury Moroccan baths with professional insulation, vaulted ceilings and dedicated heating",
    noun: "a Moroccan bath",
    plural: "Moroccan baths",
    serviceType: "Moroccan baths",
    features: [
      "Insulation that resists steam and moisture",
      "Vaulted ceilings and drainage systems",
      "Heated marble benches and slabs",
      "Marble and mosaic work",
      "Ventilation and humidity control",
    ],
  },
  "kahf-melh": {
    projects: "salt cave projects",
    head: "Salt cave fit-out",
    tail: "salt cave design and fit-out",
    clause:
      "delivering therapeutic salt caves and salt rooms clad in natural Himalayan salt, with precise salt-particle diffusion",
    noun: "a salt cave",
    plural: "Salt caves",
    serviceType: "Salt caves",
    features: [
      "Walls and ceilings clad in Himalayan salt",
      "Salt-particle generation and diffusion (halogenerator)",
      "Humidity and temperature control",
      "Salt lighting and decorative detail",
      "Ventilation designed specifically for salt rooms",
    ],
  },
  "ghorfa-bukhar": {
    projects: "steam room projects",
    head: "Steam room fit-out",
    tail: "steam room design and fit-out",
    clause:
      "delivering commercial and hotel steam rooms with smart steam systems, insulation and refined finishes",
    noun: "a steam room",
    plural: "Steam rooms",
    serviceType: "Steam rooms",
    features: [
      "Smart steam systems with digital control",
      "Multi-layer insulation",
      "Marble and glass work",
      "Considered lighting and ventilation",
      "Commercial, hotel and residential work",
    ],
  },
  "ghorf-masaj": {
    projects: "massage room projects",
    head: "Massage room fit-out",
    tail: "massage room design and fit-out",
    clause:
      "delivering massage and treatment rooms with bespoke beds, acoustic privacy and a calm atmosphere",
    noun: "a massage room",
    plural: "Massage rooms",
    serviceType: "Massage rooms",
    features: [
      "Bespoke massage beds",
      "Acoustic insulation for privacy",
      "Built-in heating and soft lighting",
      "Ventilation and climate control",
      "Natural, refined finishes",
    ],
  },
  "nail-spa": {
    projects: "nail spa projects",
    head: "Nail spa fit-out",
    tail: "nail spa design and fit-out",
    clause:
      "designing and delivering contemporary nail spa floors with comfortable care stations and a refined atmosphere",
    noun: "a nail spa",
    plural: "Nail spas",
    serviceType: "Nail spas",
    features: [
      "Comfortable manicure and pedicure stations",
      "Ventilation and odour extraction",
      "Contemporary lighting and atmosphere",
      "The brand's own identity built in",
      "Bespoke furniture and stations",
    ],
  },
  "salon-nisai": {
    projects: "women's salon projects",
    head: "Women's salon fit-out",
    tail: "women's salon design and fit-out",
    clause:
      "designing and delivering women's salons and beauty centres with a luxurious atmosphere and complete privacy",
    noun: "a women's salon",
    plural: "Women's salons",
    serviceType: "Women's salons",
    features: [
      "Cutting, styling and care areas",
      "Privacy and visual screening",
      "Ideal lighting at the mirrors",
      "Luxury furniture and stations",
      "A complete fit-out with an identity of its own",
    ],
  },
  "salon-rijali": {
    projects: "men's salon projects",
    head: "Men's salon fit-out",
    tail: "men's salon design and fit-out",
    clause: "designing and delivering men's salons and barbershops with a sharp, contemporary character",
    noun: "a men's salon",
    plural: "Men's salons",
    serviceType: "Men's salons",
    features: [
      "Professional barber chairs and stations",
      "Contemporary barbershop design",
      "Distinctive lighting and atmosphere",
      "Hard-wearing finish materials",
      "A complete visual identity",
    ],
  },
  "markaz-tajmeel": {
    projects: "beauty centre projects",
    head: "Beauty centre design",
    tail: "beauty centre design and fit-out",
    clause:
      "designing and delivering beauty and skincare centres to the health and aesthetic standards the work requires",
    noun: "a beauty centre",
    plural: "Beauty centres",
    serviceType: "Beauty centres",
    features: [
      "Equipped care and treatment rooms",
      "Compliance with health requirements",
      "Comfortable lighting and atmosphere",
      "Refined reception and waiting areas",
      "A design with a professional identity",
    ],
  },
  makateb: {
    projects: "office projects",
    head: "Office design and fit-out",
    tail: "office and headquarters design and fit-out",
    clause:
      "designing and delivering offices and corporate headquarters where functional efficiency meets visual composure",
    noun: "an office",
    plural: "Offices",
    serviceType: "Offices",
    features: [
      "Executive offices and work floors",
      "Bespoke office furniture",
      "Acoustic insulation and integrated technology",
      "Functional and ambient lighting",
      "The company's identity carried into the design",
    ],
  },
  "ghoraf-egtemaat": {
    projects: "meeting room projects",
    head: "Meeting room fit-out",
    tail: "meeting and conference room design and fit-out",
    clause:
      "designing and delivering meeting rooms and conference halls with presentation systems and acoustic treatment",
    noun: "a meeting room",
    plural: "Meeting rooms",
    serviceType: "Meeting rooms",
    features: [
      "Integrated presentation and audio systems",
      "Professional acoustic insulation",
      "Comfortable tables and seating",
      "Lighting under full control",
      "Remote conferencing built in",
    ],
  },
  mataem: {
    projects: "restaurant projects",
    head: "Restaurant design and fit-out",
    tail: "restaurant design and fit-out",
    clause:
      "designing and delivering restaurants of every kind, built around the operation and the guest's experience",
    noun: "a restaurant",
    plural: "Restaurants",
    serviceType: "Restaurants",
    features: [
      "Dining room and seating design",
      "An operational layout that serves efficiency",
      "Lighting and audio systems",
      "Materials that stand heavy use",
      "Compliance with municipal requirements",
    ],
  },
  cafes: {
    projects: "café projects",
    head: "Café design",
    tail: "café design and fit-out",
    clause: "designing and delivering cafés with contemporary concepts that leave a lasting impression",
    noun: "a café",
    plural: "Cafés",
    serviceType: "Cafés",
    features: [
      "Contemporary café concepts",
      "Preparation and barista stations",
      "Indoor and outdoor seating",
      "Lighting and atmosphere",
      "Corners worth photographing",
    ],
  },
  mahalat: {
    projects: "retail projects",
    head: "Retail interior design",
    tail: "retail and showroom design and fit-out",
    clause:
      "designing and delivering shops and showrooms with a shopping experience that moves a visitor to buy",
    noun: "a retail space",
    plural: "Retail and showrooms",
    serviceType: "Retail interiors",
    features: [
      "Retail and showroom design",
      "Display and shelving systems",
      "Lighting that brings the product forward",
      "Circulation planned through the floor",
      "Frontages that draw people in",
    ],
  },
  majles: {
    projects: "majlis projects",
    head: "Majlis design",
    tail: "majlis design and fit-out",
    clause:
      "designing and delivering majlis and reception rooms, in Arabic and contemporary styles worthy of your guests",
    noun: "a majlis",
    plural: "Majlis",
    serviceType: "Majlis",
    features: [
      "Luxury men's and women's majlis",
      "Arabic and contemporary styles",
      "Gypsum and decorative work",
      "Distinctive mood lighting",
      "Coordinated furnishings and fabrics",
    ],
  },
  flal: {
    projects: "villa projects",
    head: "Villa design and fit-out",
    tail: "villa design and fit-out",
    clause:
      "designing and delivering luxury villas in refined materials, detailed to reflect the owner's taste",
    noun: "a villa",
    plural: "Villas",
    serviceType: "Villas",
    features: [
      "A complete interior design for the villa",
      "Luxury materials and finishes",
      "Gypsum work and suspended ceilings",
      "Architectural lighting",
      "Full supervision through delivery",
    ],
  },
  qosor: {
    projects: "palace projects",
    head: "Palace design",
    tail: "palace design and fit-out",
    clause:
      "designing and delivering palaces and annexes, classical and contemporary, without compromising on a single detail",
    noun: "a palace",
    plural: "Palaces",
    serviceType: "Palaces",
    features: [
      "Grand classical and contemporary designs",
      "Marble and natural stone work",
      "Distinctive architectural elements",
      "Hand-made artistic detail",
      "Spaces coordinated as one",
    ],
  },
};

/* which city each type is written for, mirroring the Arabic set exactly */
const SIX = ["riyadh", "jeddah", "dammam", "khobar", "makkah", "madinah"];
const PLAN = [];
for (const [slug, t] of Object.entries(TYPES)) {
  if (slug === "spa") {
    for (const c of [...SIX, "ahsa", "east-riyadh", "north-riyadh", "south-riyadh"]) {
      PLAN.push({ type: slug, city: c, slug: `spa-${c}` });
    }
  } else {
    for (const c of SIX) PLAN.push({ type: slug, city: c, slug: `${slug}-${c}` });
  }
}

/* ── the page and the body ───────────────────────────────── */
const list = (a) => a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

function build({ type, city, slug }) {
  const t = TYPES[type];
  const c = CITIES[city];
  const h1 = `${t.head} in ${c.en}`;
  const url = `${SITE}/en/services/${slug}.html`;
  const arUrl = `${SITE}/services/${slug}.html`;
  const description = `${h1} with Liwa Concept Design: ${t.clause}. We serve every district of ${c.en} with direct engineering supervision and real guarantees. Free consultation.`;

  const page = {
    path: `en/services/${slug}.html`,
    route: `/en/services/${slug}`,
    title: `${h1} | Liwa Concept Design`,
    description,
    keywords: "",
    canonical: url,
    /* the user's call: present and linked, but kept out of the index */
    robots: "noindex, follow",
    og: {
      type: "website",
      title: `${h1} — Liwa Concept Design`,
      description,
      url,
      image: `${SITE}/brand/logo-liwa.png`,
      locale: "en_US",
    },
    twitter: { card: "", title: "", description: "", image: "" },
    /* no hreflang pair: a noindex page has nothing to offer the index, and
       pointing the Arabic page at one would only muddy a clean signal */
    hreflang: [],
    jsonld: [
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: t.serviceType,
        name: h1,
        url,
        areaServed: { "@type": "City", name: c.en },
        provider: {
          "@type": "InteriorDesignBusiness",
          name: "Liwa Concept Design",
          telephone: "+966544668836",
          url: `${SITE}/en`,
          areaServed: "SA",
        },
      }),
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/en` },
          { "@type": "ListItem", position: 2, name: h1, item: url },
        ],
      }),
    ],
    h1,
    h2: [
      `What we deliver in ${c.en}`,
      `We work across every district of ${c.en}`,
      `Why Liwa Concept Design in ${c.en}`,
      `Frequently asked, in ${c.en}`,
      `Ready to start in ${c.en}`,
      `${t.plural} in other cities`,
      `Other services in ${c.en}`,
    ],
    h3: ["Working since 2017", "Supervised on site", "Real guarantees"],
    words: 380,
  };

  const siblings = PLAN.filter((x) => x.type === type && x.city !== city).slice(0, 5);
  const others = PLAN.filter((x) => x.city === city && x.type !== type).slice(0, 3);

  const body = {
    kind: "service",
    intro: [
      `<strong>${h1}</strong>. <strong>Liwa Concept Design</strong> specialises in ${t.clause} in ${c.en} and across ${c.region}. We stay with the project from the first idea to the turnkey handover, supervised on site, every day.`,
    ],
    blocks: [
      {
        title: page.h2[0],
        paras: [
          `We hold operational quality and considered design together, so the result is worth the project you are building in ${c.en}.`,
        ],
        features: t.features,
      },
      {
        title: page.h2[1],
        paras: [
          `The Liwa Concept Design team delivers projects across ${c.en}, among them ${list(c.districts)}, and throughout ${c.region}.`,
          `Wherever your project sits in ${c.en}, we come to you with the same standard of work and the same supervision.`,
        ],
        features: [],
      },
    ],
    why: [
      { title: "Working since 2017", paras: [`Dozens of projects delivered in ${c.en} and across the Kingdom, to a high standard.`] },
      { title: "Supervised on site", paras: ["Daily site supervision keeps what is built identical to what was approved."] },
      { title: "Real guarantees", paras: ["Detailed contracts and documented guarantees on the work and the materials."] },
    ],
    whyTitle: page.h2[2],
    faq: [
      {
        q: `What does ${t.noun} cost in ${c.en}?`,
        a: `The cost of ${t.noun} is set precisely once we have studied the area and the requirements of your project in ${c.en}. Talk to us and we will send a free, tailored quotation within 24 hours.`,
      },
      {
        q: `Do you work in every district of ${c.en}?`,
        a: `Yes. We serve every district of ${c.en}, among them ${list(c.districts.slice(0, 5))}, with direct supervision on site.`,
      },
      {
        q: `How long does the work take?`,
        a: "It depends on the scope and the area. We set out a clear programme once the design is approved, and we hold to it through to the turnkey handover.",
      },
      {
        q: `Do you offer a free consultation in ${c.en}?`,
        a: `Yes. We offer a free consultation and a detailed quotation for ${t.projects} in ${c.en}, over WhatsApp or through the form on this site.`,
      },
    ],
    faqTitle: page.h2[3],
    cta: {
      title: page.h2[4],
      paras: [`Tell us the idea, and the Liwa Concept Design team will turn it into something exceptional in ${c.en}.`],
    },
    related: [
      {
        title: page.h2[5],
        links: siblings.map((s) => ({
          href: `/en/services/${s.slug}`,
          label: `${TYPES[s.type].head} in ${CITIES[s.city].en}`,
        })),
      },
      {
        title: page.h2[6],
        links: others.map((s) => ({
          href: `/en/services/${s.slug}`,
          label: `${TYPES[s.type].head} in ${CITIES[s.city].en}`,
        })),
      },
    ],
  };

  return { page, body };
}

const pages = [];
const bodies = {};
for (const item of PLAN) {
  const { page, body } = build(item);
  pages.push(page);
  bodies[page.path] = body;
}

/* the toggle needs only the slugs, not the pages: a client component that
   imported the content JSON would ship 1.6 MB of prose to the browser */
writeFileSync(
  join(here, "..", "content", "pairs.json"),
  JSON.stringify({ services: PLAN.map((x) => x.slug).sort() }, null, 1) + "\n",
);
writeFileSync(join(here, "..", "content", "en-services.pages.json"), JSON.stringify(pages, null, 1) + "\n");
writeFileSync(join(here, "..", "content", "en-services.bodies.json"), JSON.stringify(bodies, null, 1) + "\n");
console.log(`English service pages written: ${pages.length}`);
