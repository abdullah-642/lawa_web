/*
 * The English journal is assembled here, never hand-edited.
 *
 * Each article's translation lives in its own file, content/en-blog/<slug>.json,
 * holding prose only: title, description, keywords, h1, intro, sections, faq,
 * tags, cta, notice. Everything mechanical — path, route, canonical, og,
 * twitter, the hreflang pair, the JSON-LD, the h2/h3 lists, the word count and
 * the related links — is derived here, so a translator can never get a URL,
 * a canonical or a schema block wrong, and a re-run of the Arabic migration
 * can never overwrite a translation.
 *
 * Writes: content/en-blog.pages.json, content/en-blog.bodies.json,
 *         content/en-blog.index.json, and the articles list in content/pairs.json
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const content = join(here, "..", "content");
const read = (f) => JSON.parse(readFileSync(join(content, f), "utf8"));

const SITE = "https://www.liwa1.com";
const BRAND = "Liwa Concept Design";

const arPages = read("pages.json");
const arBodies = read("bodies.json");
const arIndex = read("blog.json");

/* the eight group headings of the Arabic index, translated once, here, because
   they are the index's own copy and belong to no single article */
const GROUPS = [
  "The cornerstone guide",
  "Latest: 2026 prices and guides",
  "Women's salons: guides and designs",
  "Spa projects and wellness retreats",
  "Salons and nail spas",
  "Salt caves and ice rooms",
  "Workplaces",
  "F&B, hospitality and residential",
];

const dir = join(content, "en-blog");
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")) : [];
const T = new Map();
for (const f of files) {
  const t = JSON.parse(readFileSync(join(dir, f), "utf8"));
  T.set(t.slug ?? f.replace(/\.json$/, ""), t);
}

const words = (x) => JSON.stringify(x).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
const clip = (s, n) => (s && s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

const pages = [];
const bodies = {};

for (const [slug, t] of T) {
  const arPath = `blog/${slug}.html`;
  const ar = arPages.find((p) => p.path === arPath);
  if (!ar) {
    console.warn(`skipped ${slug}: no Arabic twin`);
    continue;
  }
  const arBody = arBodies[arPath] ?? {};
  const url = `${SITE}/en/blog/${slug}`;

  const body = {
    kind: "article",
    intro: t.intro ?? [],
    sections: t.sections ?? [],
    faq: t.faq ?? [],
    tags: t.tags ?? [],
    cta: t.cta ?? undefined,
    notice: t.notice ?? undefined,
    /* a related link may only point at an article that was translated too:
       pointing at the Arabic one would drop an English reader out of their
       own language mid-sentence */
    related: (arBody.related ?? [])
      .map((r) => {
        const s = String(r.href).replace(/^\/?(blog\/)?/, "").replace(/\.html$/, "");
        const tr = T.get(s);
        return tr ? { href: `/en/blog/${s}`, cat: tr.cat ?? "", label: tr.h1 ?? tr.title } : null;
      })
      .filter(Boolean),
  };

  const h2 = (t.sections ?? []).map((s) => s.title).filter(Boolean);
  if (t.cta?.title) h2.push(t.cta.title);

  const title = t.title.includes(BRAND) ? t.title : `${t.title} | ${BRAND}`;
  const description = clip(t.description, 158);

  pages.push({
    path: `en/blog/${slug}.html`,
    route: `/en/blog/${slug}`,
    title,
    description,
    keywords: t.keywords ?? "",
    canonical: url,
    robots: "index, follow, max-image-preview:large",
    og: {
      type: "article",
      title: t.title,
      description,
      url,
      image: `${SITE}/brand/logo.svg`,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      image: `${SITE}/brand/logo.svg`,
    },
    /* the pair is real on both sides: the Arabic article exists and is indexed,
       so each page names the other and x-default points at the original */
    hreflang: [
      ["ar", `${SITE}/blog/${slug}`],
      ["en", url],
      ["x-default", `${SITE}/blog/${slug}`],
    ],
    jsonld: [
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: t.h1,
        description,
        inLanguage: "en",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: { "@type": "Organization", name: BRAND, url: `${SITE}/en` },
        publisher: {
          "@type": "Organization",
          name: BRAND,
          logo: { "@type": "ImageObject", url: `${SITE}/brand/logo.svg` },
        },
      }),
      JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/en` },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE}/en/blog` },
          { "@type": "ListItem", position: 3, name: t.h1, item: url },
        ],
      }),
      ...(t.faq?.length
        ? [
            JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: t.faq.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          ]
        : []),
    ],
    h1: t.h1,
    h2,
    h3: [],
    words: words(body),
  });

  bodies[`en/blog/${slug}.html`] = body;
}

/* the index keeps the Arabic grouping, because the grouping is editorial and
   the same reader question sits in the same group in either language */
const index = arIndex
  .map((group, i) => ({
    title: GROUPS[i] ?? group.title,
    lead: "",
    cards: group.cards
      .map((c) => {
        const slug = String(c.href).replace(/^\/?(blog\/)?/, "").replace(/\.html$/, "");
        const t = T.get(slug);
        if (!t) return null;
        return {
          href: `/en/blog/${slug}`,
          title: t.h1 ?? t.title,
          cat: t.cat ?? "",
          excerpt: clip(t.excerpt ?? t.description, 160),
          /* the date is the Arabic card's own; only the reading note is English */
          meta: String(c.meta).replace(/·.*$/, "").trim(),
        };
      })
      .filter(Boolean),
  }))
  .filter((g) => g.cards.length);

writeFileSync(join(content, "en-blog.pages.json"), JSON.stringify(pages, null, 1) + "\n");
writeFileSync(join(content, "en-blog.bodies.json"), JSON.stringify(bodies, null, 1) + "\n");
writeFileSync(join(content, "en-blog.index.json"), JSON.stringify(index, null, 1) + "\n");

const pairs = read("pairs.json");
pairs.articles = [...T.keys()].sort();
writeFileSync(join(content, "pairs.json"), JSON.stringify(pairs, null, 1) + "\n");

console.log(
  `english articles: ${pages.length} | index cards: ${index.reduce((n, g) => n + g.cards.length, 0)} | untranslated: ${
    arPages.filter((p) => p.path.startsWith("blog/")).length - pages.length
  }`
);
