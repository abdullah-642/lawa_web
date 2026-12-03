"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import pairs from "@/content/pairs.json";

/* `dynamicParams` is false, so a naive /en + pathname swap on a page with no
   English twin is a hard 404. `content/pairs.json` is written by
   tools/gen-en-services.mjs and lists exactly the slugs that exist on both
   sides, so the toggle can only ever point at a page that was built.
   It carries slugs only: importing the content JSON into a client component
   would ship the whole site's prose to the browser. */
const PAIRED_SERVICES = new Set([
  ...pairs.services,
  "spa",
  "restaurants",
  "offices",
  "residential",
]);
/* `articles` is written by tools/gen-en-blog.mjs and holds only the slugs that
   have a finished translation, so the toggle never offers an article that was
   not built. It is empty until the first batch lands, and that is correct:
   an empty list sends the visitor to the journal index, not to a 404. */
const PAIRED_ARTICLES = new Set<string>(pairs.articles ?? []);

export function twinOf(path: string): { href: string; to: "en" | "ar" } {
  const p = path.replace(/\/+$/, "") || "/";

  if (p === "/en" || p.startsWith("/en/")) {
    const s = /^\/en\/services\/([^/]+)$/.exec(p);
    if (s) return { href: PAIRED_SERVICES.has(s[1]) ? `/services/${s[1]}` : "/", to: "ar" };
    if (p === "/en/blog") return { href: "/blog", to: "ar" };
    if (p === "/en/liwa-study") return { href: "/liwa-study", to: "ar" };
    if (p === "/en/saud") return { href: "/saud", to: "ar" };
    const a = /^\/en\/blog\/([^/]+)$/.exec(p);
    if (a) return { href: PAIRED_ARTICLES.has(a[1]) ? `/blog/${a[1]}` : "/blog", to: "ar" };
    return { href: "/", to: "ar" };
  }

  const s = /^\/services\/([^/]+)$/.exec(p);
  if (s) return { href: PAIRED_SERVICES.has(s[1]) ? `/en/services/${s[1]}` : "/en", to: "en" };
  if (p === "/blog") return { href: "/en/blog", to: "en" };
  if (p === "/liwa-study") return { href: "/en/liwa-study", to: "en" };
  if (p === "/saud") return { href: "/en/saud", to: "en" };
  const a = /^\/blog\/([^/]+)$/.exec(p);
  if (a) return { href: PAIRED_ARTICLES.has(a[1]) ? `/en/blog/${a[1]}` : "/en/blog", to: "en" };
  return { href: "/en", to: "en" };
}

export function LangToggle() {
  const path = usePathname() ?? "/";
  const { href, to } = twinOf(path);
  // The word itself, not "EN": an abbreviation forces an aria-label that does
  // not contain the visible text, which is label-content-name-mismatch. Naming
  // the link with the language it leads to needs no aria-label at all.
  const name = to === "en" ? "English" : "العربية";

  return (
    <Link href={href} className="lang-toggle" title={name} lang={to} hrefLang={to}>
      {name}
    </Link>
  );
}
