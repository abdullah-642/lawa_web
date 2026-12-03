import type { Metadata } from "next";
import { SITE } from "./site";
import { hreflangOf, type Page } from "./pages";

/** Rebuilds each page's metadata from what the live page already carries.
    Title, description, keywords, canonical, og:* and twitter:* are byte-for-byte.
    Only the ".html" suffix is dropped from URLs, because the paths now resolve
    without it — the one change the migration makes, and it is mechanical. */
/* ── صورة المشاركة ──────────────────────────────────────────
   ٣٢١ صفحة كانت تشير إلى https://www.liwa1.com/assets/logo.svg —
   مسار الموقع الساكن الذي استُبدل، وهو اليوم 404 مُتحقَّق منه — و٩٣
   إلى /brand/logo.svg، وهي SVG لا يعرضها واتساب ولا تويتر ولا
   فيسبوك. أي أنّ كلّ صفحة في الموقع كانت تُشارَك بلا صورة: رابط
   عارٍ لا يُنقر. البديل ملفّ واحد 1200×630 بصيغة JPEG. */
const OG_IMAGE = "/brand/og-liwa.jpg";
/* والشعار يُستثنى بدوره: صار /brand/logo-liwa.png لأن JSON-LD يحتاج
   شعاراً راستر يقرأه جوجل، لكنّ الشعار ليس صورةَ مشاركة — بطاقة
   بعرض 1200 تحمل كلمةً على فراغ ليست دعوةً لنقرة. */
const ogImage = (u?: string | null) =>
  !u || /logo(\.svg|-liwa\.png)($|[?#])/i.test(u) ? OG_IMAGE : u;

export function metaFrom(p: Page): Metadata {
  const abs = (u: string | null | undefined) =>
    !u ? undefined : u.replace(SITE, "").replace(/\.html($|[?#])/i, "$1") || "/";

  const languages: Record<string, string> = {};
  for (const [lang, href] of hreflangOf(p)) {
    const h = abs(href);
    if (h) languages[lang] = h;
  }

  return {
    title: p.title,
    description: p.description,
    ...(p.keywords ? { keywords: p.keywords } : {}),
    ...(p.robots ? { robots: p.robots } : {}),
    alternates: {
      canonical: abs(p.canonical),
      ...(Object.keys(languages).length ? { languages } : {}),
    },
    openGraph: {
      type: (p.og.type || "website") as "website" | "article",
      siteName: "Liwa Concept Design",
      title: p.og.title || p.title,
      description: p.og.description || p.description,
      url: abs(p.og.url) ?? abs(p.canonical),
      images: [ogImage(p.og.image)],
      locale: p.og.locale || "ar_SA",
    },
    twitter: {
      card: (p.twitter.card || "summary_large_image") as "summary_large_image",
      title: p.twitter.title || p.title,
      description: p.twitter.description || p.description,
      images: [ogImage(p.twitter.image)],
    },
  };
}

/** The page's own JSON-LD, re-emitted unchanged, with .html stripped from URLs. */
export function jsonLd(p: Page) {
  return p.jsonld.map((raw) => raw.replace(/\.html(?=["?#])/g, ""));
}
