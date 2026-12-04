/* ══════════════════════════════════════════════════════════════
   The English twins of the new articles.

   Run: node tools/gen-en-articles.mjs
   Writes three files and touches nothing else:
     content/en-new.pages.json
     content/en-new.bodies.json
     content/en-new.index.json

   The combination order, the topic order, the city order and the
   weighting are byte-for-byte the ones in gen-ar-articles.mjs, so
   article number i here carries exactly the slug of article number i
   there. That is what lets lib/pages.ts pair the two sides with
   hreflang on its own: `en/blog/<slug>.html` beside `blog/<slug>.html`,
   with nothing listed by hand and nothing to fall out of step.

   200 English articles against 300 Arabic ones, so the first 200
   Arabic articles have an English twin and the remaining 100 stand
   alone in Arabic — which is what the hreflang derivation already
   handles: a page with no twin claims no pairing.
   ══════════════════════════════════════════════════════════════ */

import { writeFileSync, readFileSync } from "node:fs";
import { TOPICS, CITIES, CITY_NOTE } from "./lib/en-topics.mjs";
import { ANGLES_A } from "./lib/en-angles-a.mjs";
import { ANGLES_B } from "./lib/en-angles-b.mjs";
import { ANGLES_C } from "./lib/en-angles-c.mjs";

const ANGLES = [...ANGLES_A, ...ANGLES_B, ...ANGLES_C];
const SITE = "https://www.liwa1.com";
const OG = `${SITE}/brand/og-liwa.jpg`;
const TARGET = 200;

const WEIGHTED = [];
for (const c of CITIES) for (let i = 0; i < (c.focus ? 4 : 1); i++) WEIGHTED.push(c);

const COMBOS = [];
for (let a = 0; a < ANGLES.length; a++) {
  for (let t = 0; t < TOPICS.length; t++) {
    COMBOS.push({ angle: ANGLES[(a + t) % ANGLES.length], topic: TOPICS[t] });
  }
}
const PICKED = COMBOS.slice(0, TARGET);

/* The same date spread as the Arabic side, so twins share a date. */
const DAY = 86400000;
const END = Date.parse("2026-12-04");
const SPAN = 95;
const AR_TARGET = 300;
const dateOf = (i) => new Date(END - Math.round((1 - i / AR_TARGET) * SPAN) * DAY).toISOString().slice(0, 10);

/* Google shows roughly 160 characters of a description, and these are
   assembled, so length follows the topic's name. Anything over is cut at
   the last comma or space before the limit, never mid-word. */
function fit(s, max = 158) {
  s = s.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const at = Math.max(cut.lastIndexOf(","), cut.lastIndexOf(";"), cut.lastIndexOf(" "));
  return cut.slice(0, at > max * 0.6 ? at : max).replace(/[,;\s]+$/, "") + ".";
}

function build(i, { angle, topic: t }) {
  const c = WEIGHTED[i % WEIGHTED.length];
  const slug = `${angle.k}-${t.slug}-${c.slug}`;
  const path = `en/blog/${slug}.html`;
  const route = `/en/blog/${slug}`;
  const url = `${SITE}${route}`;
  const date = dateOf(i);

  const title = angle.title(t, c);
  const h1 = angle.h1(t, c);
  const description = fit(angle.desc(t, c));
  const sections = [...angle.sections(t, c)];
  sections.splice(3, 0, CITY_NOTE[c.kind](c, t));
  const faq = angle.faq(t, c);

  const keywords = [
    `${angle.cat} ${t.plural}`,
    ...t.kw.map((k) => `${k} ${c.ar}`),
    `${t.kw[0]} ${c.region}`,
    `${t.kw[1]} Saudi Arabia`,
    `${t.kw[2]} ${c.ar}`,
    `${t.plural} ${c.ar}`,
    "Liwa Concept Design",
  ].join(", ");

  const body = {
    kind: "article",
    intro: angle.intro(t, c),
    sections,
    faq,
    notice: [
      `This article is a general guide. It carries no prices and no guaranteed durations: every project is priced and programmed after the space has been visited and the scope agreed. For any question about ${t.of} ${c.in}, a consultation with Liwa Concept Design is free.`,
    ],
    tags: [...t.kw.slice(0, 3), c.ar, c.region, angle.cat],
    cta: {
      title: `Free consultation about ${t.of} ${c.in}`,
      paras: [
        `Tell us what you intend to build and the Liwa Concept Design team will answer on ${t.pain} and on what your space actually needs — before any commitment.`,
      ],
    },
    related: [],
  };

  const words = [
    ...body.intro,
    ...sections.flatMap((s) => [s.title, ...s.paras, ...s.items]),
    ...faq.flatMap((f) => [f.q, f.a]),
    ...body.notice,
  ]
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;

  const blogPosting = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: h1,
    description,
    datePublished: date,
    dateModified: date,
    author: { "@type": "Organization", name: "Liwa Concept Design", url: `${SITE}/en` },
    publisher: {
      "@type": "Organization",
      name: "Liwa Concept Design",
      logo: { "@type": "ImageObject", url: `${SITE}/brand/logo-liwa.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@id": `${SITE}/#business` },
    image: OG,
    inLanguage: "en-US",
    keywords,
    articleSection: angle.cat,
    spatialCoverage: { "@type": "Place", name: `${c.ar}, ${c.region}, Saudi Arabia` },
  });

  const crumbs = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/en` },
      { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE}/en/blog` },
      { "@type": "ListItem", position: 3, name: h1, item: url },
    ],
  });

  const faqLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });

  const page = {
    path,
    route,
    title,
    description,
    keywords,
    canonical: url,
    robots: "index, follow, max-image-preview:large, max-snippet:-1",
    og: { type: "article", title: h1, description, url, image: OG, locale: "en_US" },
    twitter: { card: "summary_large_image", title: h1, description, image: OG },
    hreflang: [],
    jsonld: [blogPosting, crumbs, faqLd],
    h1,
    h2: sections.map((s) => s.title),
    h3: [],
    words,
  };

  return { page, body, meta: { slug, date, cat: angle.cat, topic: t, city: c, angle, h1, description } };
}

const built = PICKED.map((p, i) => build(i, p));

/* Related reading: two from the same topic at other angles, two from the
   same angle on other topics, so the set links itself instead of hanging
   off a single index page. */
const byTopic = new Map();
const byAngle = new Map();
for (const b of built) {
  if (!byTopic.has(b.meta.topic.k)) byTopic.set(b.meta.topic.k, []);
  if (!byAngle.has(b.meta.angle.k)) byAngle.set(b.meta.angle.k, []);
  byTopic.get(b.meta.topic.k).push(b);
  byAngle.get(b.meta.angle.k).push(b);
}
for (const [i, b] of built.entries()) {
  const pool = [];
  const same = byTopic.get(b.meta.topic.k).filter((o) => o !== b);
  const ang = byAngle.get(b.meta.angle.k).filter((o) => o !== b);
  for (let k = 0; k < 2 && same.length; k++) pool.push(same[(i + k * 3) % same.length]);
  for (let k = 0; k < 2 && ang.length; k++) pool.push(ang[(i + k * 5) % ang.length]);
  const seen = new Set();
  b.body.related = pool
    .filter((o) => o && !seen.has(o.meta.slug) && seen.add(o.meta.slug))
    .map((o) => ({ href: `/en/blog/${o.meta.slug}`, cat: o.meta.cat, label: o.meta.h1 }));
}

const FAMILIES = [
  {
    title: "Spa, sauna, steam and salt",
    lead: "Fit-out and operating guides for wet and thermal rooms across Saudi Arabia.",
    keys: ["spa", "sauna", "steam", "jacuzzi", "ice-room", "salt-cave"],
  },
  {
    title: "Salons and nail spas",
    lead: "What separates a salon that runs for years from one refitted after one.",
    keys: ["ladies-salon", "barber", "nail-spa"],
  },
  {
    title: "Offices, clinics and pharmacies",
    lead: "Acoustic and visual focus, routes that never cross, finishes that can be maintained.",
    keys: ["office", "clinic", "pharmacy"],
  },
  {
    title: "Restaurants, cafes and hospitality",
    lead: "A hot kitchen next to a quiet room, and one unit built many times over.",
    keys: ["restaurant", "cafe", "hotel"],
  },
  {
    title: "Retail, gyms and laundries",
    lead: "Every square metre measured by what it produces, and finishes that take the turnover.",
    keys: ["retail", "gym", "laundry"],
  },
  {
    title: "Homes, majlis rooms and event halls",
    lead: "A home lived in daily, a room where guests are received, a hall filled once.",
    keys: ["villa", "majlis", "hall", "nursery"],
  },
];

const index = FAMILIES.map((f) => ({
  title: f.title,
  lead: f.lead,
  cards: built
    .filter((b) => f.keys.includes(b.meta.topic.k))
    .map((b) => ({
      href: `/en/blog/${b.meta.slug}`,
      title: b.meta.h1,
      cat: b.meta.cat,
      excerpt: b.meta.description,
      meta: b.meta.date,
    })),
})).filter((s) => s.cards.length);

/* ── checks before writing ──────────────────────────────────── */
const existing = JSON.parse(readFileSync(new URL("../content/en-blog.pages.json", import.meta.url), "utf8"));
const taken = new Set(existing.map((p) => p.path));
const arPages = JSON.parse(readFileSync(new URL("../content/ar-new.pages.json", import.meta.url), "utf8"));
const arPaths = new Set(arPages.map((p) => p.path));

const seenPath = new Set();
const seenTitle = new Set();
let paired = 0;
for (const b of built) {
  if (taken.has(b.page.path)) throw new Error(`path collides with an existing page: ${b.page.path}`);
  if (seenPath.has(b.page.path)) throw new Error(`duplicate path inside the new set: ${b.page.path}`);
  if (seenTitle.has(b.page.title)) throw new Error(`duplicate title: ${b.page.title}`);
  seenPath.add(b.page.path);
  seenTitle.add(b.page.title);
  if (b.page.title.length > 70) throw new Error(`title over the limit: ${b.page.title.length} — ${b.page.title}`);
  if (b.page.description.length > 165)
    throw new Error(`description over the limit: ${b.page.description.length} — ${b.page.path}`);
  if (b.page.words < 550) throw new Error(`body under the limit: ${b.page.words} — ${b.page.path}`);
  if (/\d+\s*(SAR|riyal)/i.test(JSON.stringify(b.body))) throw new Error(`a price figure in the body: ${b.page.path}`);
  if (arPaths.has(b.page.path.slice(3))) paired++;
}
if (paired !== built.length)
  throw new Error(`only ${paired} of ${built.length} have an Arabic twin — the slug order has drifted`);

const pages = built.map((b) => b.page);
const bodies = Object.fromEntries(built.map((b) => [b.page.path, b.body]));

const out = (name, data) =>
  writeFileSync(new URL(`../content/${name}`, import.meta.url), JSON.stringify(data, null, 1) + "\n", "utf8");

out("en-new.pages.json", pages);
out("en-new.bodies.json", bodies);
out("en-new.index.json", index);

const words = pages.reduce((n, p) => n + p.words, 0);
console.log(
  `wrote ${pages.length} English articles — ${words} words (${Math.round(words / pages.length)} average)\n` +
    `cities: ${new Set(built.map((b) => b.meta.city.ar)).size} · topics: ${new Set(built.map((b) => b.meta.topic.k)).size} · angles: ${new Set(built.map((b) => b.meta.angle.k)).size}\n` +
    `all ${paired} paired with an Arabic twin · index sections: ${index.length}`
);
