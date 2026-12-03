/* One file per Arabic article, so a translator reads 3 KB instead of a 1.6 MB
   bundle. Source only: nothing here is written back. */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const content = join(here, "..", "content");
const pages = JSON.parse(readFileSync(join(content, "pages.json"), "utf8"));
const bodies = JSON.parse(readFileSync(join(content, "bodies.json"), "utf8"));
const index = JSON.parse(readFileSync(join(content, "blog.json"), "utf8"));
const card = new Map();
for (const g of index) for (const c of g.cards)
  card.set(String(c.href).replace(/^\/?(blog\/)?/, "").replace(/\.html$/, ""), c);

/* the dumps are derivable from pages.json at any moment, so they are working
   files, not project files: they live outside the repo. */
const out = process.argv[2] ?? join(here, "..", ".ar-articles");
mkdirSync(out, { recursive: true });
let n = 0, words = 0;
const manifest = [];
for (const p of pages) {
  if (!p.path.startsWith("blog/")) continue;
  const slug = p.path.slice("blog/".length, -".html".length);
  const b = bodies[p.path] ?? {};
  const c = card.get(slug) ?? {};
  const src = {
    slug,
    title: p.title, description: p.description, keywords: p.keywords, h1: p.h1,
    cat: c.cat ?? "", excerpt: c.excerpt ?? "",
    intro: b.intro ?? [], sections: b.sections ?? [], faq: b.faq ?? [],
    tags: b.tags ?? [], cta: b.cta ?? null, notice: b.notice ?? null,
  };
  writeFileSync(join(out, slug + ".json"), JSON.stringify(src, null, 1) + "\n");
  const w = JSON.stringify(src).split(/\s+/).length;
  words += w; n += 1;
  manifest.push({ slug, words: w });
}
manifest.sort((a, b) => b.words - a.words);
writeFileSync(join(out, "_manifest.json"), JSON.stringify(manifest, null, 1) + "\n");
console.log("articles:", n, "| approx words:", words, "| dir:", out);
