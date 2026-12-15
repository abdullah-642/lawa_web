import { SITE } from "@/lib/site";
import { servicePaths, enServicePaths, articlePaths, enArticlePaths } from "@/lib/pages";
import { portfolioFor } from "@/lib/portfolio";
import { officeFor } from "@/lib/office";
import { GALLERY } from "@/lib/content";

/**
 * خريطة صور، مبنيّة من نفس الدوالّ التي ترسم الصور على الصفحة، لا من
 * جرد يدوي: `portfolioFor` هي ما تختار لقطات صفحة الخدمة، و`officeFor`
 * ما تختار بانر المقالة. فلا تُعلن الخريطة صورةً لا تُعرض فعلاً، ولا
 * تتخلّف عن صفحة أضيفت.
 *
 * كل عنصر يحمل نصّه البديل عنواناً، وهو مكتوب في مكان واحد مع الصورة
 * نفسها، فلا يتفرّع الوصفان.
 */

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Img = { loc: string; title: string };

function entry(path: string, images: Img[]) {
  if (!images.length) return "";
  const imgs = images
    .map(
      (i) =>
        `    <image:image>\n      <image:loc>${esc(i.loc)}</image:loc>\n      <image:title>${esc(i.title)}</image:title>\n    </image:image>`
    )
    .join("\n");
  return `  <url>\n    <loc>${esc(SITE + path)}</loc>\n${imgs}\n  </url>`;
}

export const dynamic = "force-static";

export function GET() {
  const rows: string[] = [];

  /* الرئيسية بنسختيها: صورة البطل ثم معرض الأعمال، ثلاث لقطات من كل
     مجموعة كما يعرضها <Gallery/> بالضبط. */
  const galleryShots = GALLERY.groups.flatMap((g) =>
    (g.items as readonly { img: string; alt: string; altEn: string }[]).slice(0, 3)
  );
  rows.push(
    entry("/", [
      { loc: `${SITE}/hero/reception-land-2400.jpg`, title: "بهو استقبال منفَّذ بواجهة زجاجية بارتفاع الدور" },
      ...galleryShots.map((s) => ({ loc: `${SITE}/projects/${s.img}-1600.jpg`, title: s.alt })),
    ])
  );
  rows.push(
    entry("/en", [
      { loc: `${SITE}/hero/reception-land-2400.jpg`, title: "A delivered reception hall with a full-height glass facade" },
      ...galleryShots.map((s) => ({ loc: `${SITE}/projects/${s.img}-1600.jpg`, title: s.altEn })),
    ])
  );

  /* صفحات الخدمة: اللقطات نفسها التي يمرّرها <Portfolio/>. */
  for (const slug of servicePaths) {
    rows.push(
      entry(
        `/services/${slug}`,
        portfolioFor(slug).map((s) => ({ loc: `${SITE}/projects/${s.img}-1600.jpg`, title: s.alt }))
      )
    );
  }
  for (const slug of enServicePaths) {
    rows.push(
      entry(
        `/en/services/${slug}`,
        portfolioFor(slug).map((s) => ({ loc: `${SITE}/projects/${s.img}-1600.jpg`, title: s.alt }))
      )
    );
  }

  /* المقالات: بانر واحد لكلّ واحدة، تختاره officeFor بثبات. */
  for (const slug of articlePaths) {
    const shot = officeFor(slug);
    rows.push(entry(`/blog/${slug}`, [{ loc: `${SITE}/office/${shot.stem}-1600.jpg`, title: shot.alt }]));
  }
  for (const slug of enArticlePaths) {
    const shot = officeFor(slug);
    rows.push(entry(`/en/blog/${slug}`, [{ loc: `${SITE}/office/${shot.stem}-1600.jpg`, title: shot.alt }]));
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
    rows.filter(Boolean).join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600",
    },
  });
}
