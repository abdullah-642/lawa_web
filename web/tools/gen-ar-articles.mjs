/* ══════════════════════════════════════════════════════════════
   توليد المقالات العربية الجديدة.

   يُشغَّل: node tools/gen-ar-articles.mjs
   ويكتب ثلاثة ملفات لا يمسّ غيرها:
     content/ar-new.pages.json    بيانات الصفحات
     content/ar-new.bodies.json   متونها
     content/ar-new.index.json    بطاقاتها في فهرس المدوّنة

   ولا يُمسّ content/pages.json ولا bodies.json ولا blog.json: المقالات
   المنقولة من الموقع القديم تبقى كما هي، والجديد يُضاف في ملفّ
   مستقلّ يُدمج في lib/pages.ts. فإعادة التوليد لا تُفسد شيئاً قائماً.

   المصفوفة: ٢٢ موضوعاً × ١٦ زاوية = ٣٥٢ تركيبة، تُؤخذ منها ٣٠٠،
   لكل واحدة مدينة تُوزَّع بثقل أعلى على الرياض والدمام والخبر
   والجبيل والأحساء وجدة، وبقيّة مناطق المملكة تأخذ نصيبها.
   ══════════════════════════════════════════════════════════════ */

import { writeFileSync, readFileSync } from "node:fs";
import { TOPICS, CITIES, CITY_NOTE } from "./lib/ar-topics.mjs";
import { ANGLES_A } from "./lib/ar-angles-a.mjs";
import { ANGLES_B } from "./lib/ar-angles-b.mjs";
import { ANGLES_C } from "./lib/ar-angles-c.mjs";

const ANGLES = [...ANGLES_A, ...ANGLES_B, ...ANGLES_C];
const SITE = "https://www.liwa1.com";
const OG = `${SITE}/brand/og-liwa.jpg`;
const TARGET = 300;

/* ── المدن بثقلها ───────────────────────────────────────────── */
const WEIGHTED = [];
for (const c of CITIES) for (let i = 0; i < (c.focus ? 4 : 1); i++) WEIGHTED.push(c);

/* ── ترتيب التركيبات ────────────────────────────────────────
   لفّ متقاطع: الموضوع يتقدّم مع الزاوية، فلا تتجاور في الفهرس
   ثلاثون مقالة عن موضوع واحد ولا عن زاوية واحدة. */
const COMBOS = [];
for (let a = 0; a < ANGLES.length; a++) {
  for (let t = 0; t < TOPICS.length; t++) {
    COMBOS.push({ angle: ANGLES[(a + t) % ANGLES.length], topic: TOPICS[t], seed: a * TOPICS.length + t });
  }
}
const PICKED = COMBOS.slice(0, TARGET);

/* تاريخ موزّع على الخريف: أقدمها أول المجموعة وأحدثها آخرها،
   ولا يتجاوز أيٌّ منها تاريخ التوليد. */
const DAY = 86400000;
const END = Date.parse("2026-12-04");
const SPAN = 95;
const dateOf = (i) => new Date(END - Math.round((1 - i / TARGET) * SPAN) * DAY).toISOString().slice(0, 10);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* الوصف يتكوّن بالتركيب، فطوله يتبع طول اسم الموضوع وفراغاته.
   وحدّ العرض في نتائج البحث قريب من ١٦٠ محرفاً، فيُقصّ ما زاد عند
   آخر فاصلة أو مسافة قبل الحدّ لا في منتصف كلمة، ويُختم بنقطة. */
function fit(s, max = 158) {
  s = s.replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const at = Math.max(cut.lastIndexOf("،"), cut.lastIndexOf("؛"), cut.lastIndexOf(" "));
  return cut.slice(0, at > max * 0.6 ? at : max).replace(/[،؛\s]+$/, "") + ".";
}

/* ── بناء مقالة واحدة ───────────────────────────────────────── */
function build(i, { angle, topic: t, seed }) {
  const c = WEIGHTED[i % WEIGHTED.length];
  const slug = `${angle.k}-${t.slug}-${c.slug}`;
  const path = `blog/${slug}.html`;
  const route = `/blog/${slug}`;
  const url = `${SITE}${route}`;
  const date = dateOf(i);

  const title = angle.title(t, c);
  const h1 = angle.h1(t, c);
  const description = fit(angle.desc(t, c));
  const sections = angle.sections(t, c);
  const faq = angle.faq(t, c);

  /* قسم المناخ يأخذ مكانه بعد الأقسام الثلاثة الأولى: المقالة تبدأ
     بموضوعها لا بمدينتها، والمدينة تأتي حيث تُفيد القرار. وهو قسم
     قائم بذاته لا فقرة تُضاف إلى قسم آخر، لأن الإضافة كانت تكرّر
     اسم المدينة في فقرتين متجاورتين. */
  const withCity = [...sections];
  withCity.splice(3, 0, CITY_NOTE[c.kind](c, t));

  const keywords = [
    `${angle.cat} في ${t.of}`,
    ...t.kw.map((k) => `${k} ${c.ar}`),
    `${t.kw[0]} ${c.region}`,
    `${t.kw[1]} السعودية`,
    `شركة ${t.kw[0]} ${c.ar}`,
    `أفضل ${t.kw[2]} ${c.ar}`,
    `${t.of} ${c.ar}`,
    `مقاول ${t.of} ${c.ar}`,
    "لواء كونسبت",
  ].join(", ");

  const body = {
    kind: "article",
    intro: angle.intro(t, c),
    sections: withCity,
    faq,
    notice: [
      `هذا المقال دليل عامّ لا يحمل أسعاراً ولا مدداً مضمونة: كل مشروع يُسعَّر ويُجدول بعد معاينة المساحة ومعرفة نطاق العمل. ولأي سؤال عن ${t.of} ${c.in}، استشارة لواء كونسبت مجانية.`,
    ],
    tags: [...t.kw.slice(0, 3), c.ar, c.region, angle.cat],
    cta: {
      title: `استشارة مجانية حول ${t.of} ${c.in}`,
      paras: [
        `اشرح لنا ما تريد تنفيذه، ويجيبك فريق لواء كونسبت عن ${t.pain} وعن ما تحتاجه مساحتك فعلاً — قبل أي التزام.`,
      ],
    },
    related: [],
  };

  const words = [
    ...body.intro,
    ...withCity.flatMap((s) => [s.title, ...s.paras, ...s.items]),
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
    author: { "@type": "Organization", name: "Liwa Concept Design", url: `${SITE}/` },
    publisher: {
      "@type": "Organization",
      name: "Liwa Concept Design",
      logo: { "@type": "ImageObject", url: `${SITE}/brand/logo-liwa.png` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    about: { "@id": `${SITE}/#business` },
    image: OG,
    inLanguage: "ar-SA",
    keywords,
    articleSection: angle.cat,
    spatialCoverage: { "@type": "Place", name: `${c.ar}، ${c.region}، المملكة العربية السعودية` },
  });

  const crumbs = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "الرئيسية", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "المدونة", item: `${SITE}/blog` },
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
    og: {
      type: "article",
      title: h1,
      description,
      url,
      image: OG,
      locale: "ar_SA",
    },
    twitter: { card: "summary_large_image", title: h1, description, image: OG },
    hreflang: [],
    jsonld: [blogPosting, crumbs, faqLd],
    h1,
    h2: withCity.map((s) => s.title),
    h3: [],
    words,
  };

  return { page, body, meta: { slug, date, cat: angle.cat, topic: t, city: c, angle, title, h1, description } };
}

const built = PICKED.map((p, i) => build(i, p));

/* ── روابط «مقالات قد تهمك» ─────────────────────────────────
   أربعة روابط لكل مقالة: اثنان من الموضوع نفسه بزوايا أخرى،
   واثنان من الزاوية نفسها في مواضيع أخرى. فتنسج المقالات شبكةً
   داخلية بدل أن تتعلّق كلّها بفهرس واحد. */
const byTopic = new Map();
const byAngle = new Map();
for (const b of built) {
  (byTopic.get(b.meta.topic.k) ?? byTopic.set(b.meta.topic.k, []).get(b.meta.topic.k)).push(b);
  (byAngle.get(b.meta.angle.k) ?? byAngle.set(b.meta.angle.k, []).get(b.meta.angle.k)).push(b);
}
for (const [i, b] of built.entries()) {
  const pool = [];
  const same = (byTopic.get(b.meta.topic.k) ?? []).filter((o) => o !== b);
  const ang = (byAngle.get(b.meta.angle.k) ?? []).filter((o) => o !== b);
  for (let k = 0; k < 2 && same.length; k++) pool.push(same[(i + k * 3) % same.length]);
  for (let k = 0; k < 2 && ang.length; k++) pool.push(ang[(i + k * 5) % ang.length]);
  const seen = new Set();
  b.body.related = pool
    .filter((o) => o && !seen.has(o.meta.slug) && seen.add(o.meta.slug))
    .map((o) => ({ href: `/blog/${o.meta.slug}`, cat: o.meta.cat, label: o.meta.h1 }));
}

/* ── فهرس المدوّنة: أقسام بعائلة الموضوع ────────────────────── */
const FAMILIES = [
  {
    title: "السبا والساونا والبخار وكهوف الملح",
    lead: "أدلة تنفيذ وتشغيل للفراغات الرطبة والحرارية في مناطق المملكة.",
    keys: ["spa", "sauna", "steam", "jacuzzi", "ice-room", "salt-cave"],
  },
  {
    title: "الصالونات والنيل سبا",
    lead: "ما يفرّق صالوناً يعمل سنوات عن صالون يُعاد تشطيبه بعد سنة.",
    keys: ["ladies-salon", "barber", "nail-spa"],
  },
  {
    title: "المكاتب والعيادات والصيدليات",
    lead: "تركيز صوتي وبصري، ومسارات نظيفة، وتشطيب يُصان.",
    keys: ["office", "clinic", "pharmacy"],
  },
  {
    title: "المطاعم والكافيهات والضيافة",
    lead: "مطبخ ساخن يجاور صالة هادئة، ووحدة تُنفَّذ مرّات.",
    keys: ["restaurant", "cafe", "hotel"],
  },
  {
    title: "المعارض والنوادي والمغاسل",
    lead: "كل متر مربّع يُقاس بما يُنتج، وتشطيب يتحمّل الدوران.",
    keys: ["retail", "gym", "laundry"],
  },
  {
    title: "السكني والمجالس وقاعات المناسبات",
    lead: "بيت يُسكن كل يوم، ومجلس يُستقبل فيه الضيف، وقاعة تُشغَل مرّة.",
    keys: ["villa", "majlis", "hall", "nursery"],
  },
];

const index = FAMILIES.map((f) => ({
  title: f.title,
  lead: f.lead,
  cards: built
    .filter((b) => f.keys.includes(b.meta.topic.k))
    .map((b) => ({
      href: `/blog/${b.meta.slug}`,
      title: b.meta.h1,
      cat: b.meta.cat,
      excerpt: b.meta.description,
      meta: b.meta.date,
    })),
})).filter((s) => s.cards.length);

/* ── تحقّق قبل الكتابة ──────────────────────────────────────── */
const existing = JSON.parse(readFileSync(new URL("../content/pages.json", import.meta.url), "utf8"));
const taken = new Set(existing.map((p) => p.path));
const seenPath = new Set();
const seenTitle = new Set();
for (const b of built) {
  if (taken.has(b.page.path)) throw new Error(`مسار مكرّر مع صفحة قائمة: ${b.page.path}`);
  if (seenPath.has(b.page.path)) throw new Error(`مسار مكرّر داخل الجديد: ${b.page.path}`);
  if (seenTitle.has(b.page.title)) throw new Error(`عنوان مكرّر: ${b.page.title}`);
  seenPath.add(b.page.path);
  seenTitle.add(b.page.title);
  if (b.page.title.length > 70) throw new Error(`عنوان أطول من الحدّ: ${b.page.title.length} — ${b.page.title}`);
  if (b.page.description.length > 165)
    throw new Error(`وصف أطول من الحدّ: ${b.page.description.length} — ${b.page.path}`);
  if (b.page.words < 550) throw new Error(`متن أقصر من الحدّ: ${b.page.words} — ${b.page.path}`);
  if (/\d+\s*(ريال|ر\.س|SAR)/.test(JSON.stringify(b.body))) throw new Error(`رقم سعر في المتن: ${b.page.path}`);
}

const pages = built.map((b) => b.page);
const bodies = Object.fromEntries(built.map((b) => [b.page.path, b.body]));

const out = (name, data) =>
  writeFileSync(new URL(`../content/${name}`, import.meta.url), JSON.stringify(data, null, 1) + "\n", "utf8");

out("ar-new.pages.json", pages);
out("ar-new.bodies.json", bodies);
out("ar-new.index.json", index);

const words = pages.reduce((n, p) => n + p.words, 0);
console.log(
  `كُتبت ${pages.length} مقالة عربية — ${words} كلمة (${Math.round(words / pages.length)} وسطياً)\n` +
    `المدن: ${new Set(built.map((b) => b.meta.city.ar)).size} · المواضيع: ${new Set(built.map((b) => b.meta.topic.k)).size} · الزوايا: ${new Set(built.map((b) => b.meta.angle.k)).size}\n` +
    `أقسام الفهرس: ${index.length} · بطاقات: ${index.reduce((n, s) => n + s.cards.length, 0)}`
);

/* يُصدَّر ليستعمله مولّد النسخة الإنجليزية في اختيار نفس التركيبات. */
export const PICKED_META = built.map((b) => ({
  slug: b.meta.slug,
  angle: b.meta.angle.k,
  topic: b.meta.topic.k,
  city: b.meta.city.slug,
  date: b.meta.date,
}));
void esc;
