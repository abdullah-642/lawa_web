import type { Metadata } from "next";
import { SITE } from "./site";
import type { Page } from "./pages";

/** Rebuilds each page's metadata from what the live page already carries.
    Title, description, keywords, canonical, og:* and twitter:* are byte-for-byte.
    Only the ".html" suffix is dropped from URLs, because the paths now resolve
    without it — the one change the migration makes, and it is mechanical. */
export function metaFrom(p: Page): Metadata {
  const abs = (u: string | null | undefined) =>
    !u ? undefined : u.replace(SITE, "").replace(/\.html($|[?#])/i, "$1") || "/";

  const languages: Record<string, string> = {};
  for (const [lang, href] of p.hreflang) {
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
      ...(p.og.image ? { images: [p.og.image] } : {}),
      locale: p.og.locale || "ar_SA",
    },
    twitter: {
      card: (p.twitter.card || "summary_large_image") as "summary_large_image",
      title: p.twitter.title || p.title,
      description: p.twitter.description || p.description,
      ...(p.twitter.image ? { images: [p.twitter.image] } : {}),
    },
  };
}

/** The page's own JSON-LD, re-emitted unchanged, with .html stripped from URLs. */
export function jsonLd(p: Page) {
  return p.jsonld.map((raw) => raw.replace(/\.html(?=["?#])/g, ""));
}
