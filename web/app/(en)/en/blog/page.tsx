import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import indexJson from "@/content/en-blog.index.json";
import newIndexJson from "@/content/en-new.index.json";
import deepIndexJson from "@/content/deep.en.index.json";
import { enArticlePaths } from "@/lib/pages";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageLd, crumbLd } from "@/lib/ld";

type Card = { href: string; title: string; cat: string; excerpt: string; meta: string };
type Section = { title: string; lead: string; cards: Card[] };

/* The English journal is the Arabic one translated, grouped the same way.
   `content/en-blog.index.json` is written by tools/gen-en-blog.mjs from the
   translated pages, so the index can never list an article that was not built. */
const SECTIONS = [
  ...(indexJson as unknown as Section[]),
  /* The new articles, written by tools/gen-en-articles.mjs into their own
     file, appended after the translated ones. No existing line is touched. */
  ...(newIndexJson as unknown as Section[]),
  ...(deepIndexJson as unknown as Section[]),
];

export const metadata: Metadata = {
  title: "Journal | Liwa Concept Design",
  description:
    "Guides on designing and delivering spa, salon, restaurant and office projects in Saudi Arabia, written by the Liwa Concept Design team.",
  alternates: { canonical: "/en/blog", languages: { ar: "/blog", en: "/en/blog", "x-default": "/blog" } },
  /* بقيت وحدها بلا og:image فكانت تُشارَك رابطاً عارياً. */
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "Journal | Liwa Concept Design",
    url: "/en/blog",
    images: ["/brand/og-liwa.jpg"],
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", images: ["/brand/og-liwa.jpg"] },
};

export default function EnBlogIndex() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/en/blog",
            name: "Journal | Liwa Concept Design",
            description:
              "Guides on designing and delivering spa, salon, restaurant and office projects in Saudi Arabia, written by the Liwa Concept Design team.",
            lang: "en",
            type: "Blog",
          }),
          crumbLd([
            { path: "/en", name: "Home" },
            { path: "/en/blog", name: "Journal" },
          ]),
        ]}
      />
      <SiteHeader
        nav={NAV_EN}
        en
        cta={{ href: "/en#contact", label: "Book a consultation" }}
        home="/en"
        wordmarkAlt={BRAND.nameEn}
        menuLabel="Menu"
      />
      <main id="main">
        <header className="page-head">
          <div className="shell">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/en">Home</Link>
                </li>
                <li>
                  <span aria-current="page">Journal</span>
                </li>
              </ol>
            </nav>
            {/* Derived from the articles actually built, never a hand-typed
                number: add one and the count moves on the next build. */}
            <p className="page-kicker">
              {enArticlePaths.length === 1 ? "1 article published" : `${enArticlePaths.length} articles published`}
            </p>
            <h1 className="page-title">Journal</h1>
          </div>
        </header>

        {SECTIONS.length === 0 ? (
          <section className="section">
            <div className="shell">
              <p>The English journal is being prepared. Read the Arabic journal in the meantime.</p>
              <p>
                <Link href="/blog" hrefLang="ar" lang="ar">
                  المدونة
                </Link>
              </p>
            </div>
          </section>
        ) : null}

        {SECTIONS.map((s, i) => (
          <section key={i} className={"section" + (i % 2 ? " band" : "")} aria-labelledby={`bs-${i}`}>
            <div className="shell">
              <header className="sec-head reveal">
                <h2 id={`bs-${i}`}>{s.title}</h2>
                {s.lead ? <p>{s.lead}</p> : null}
              </header>
              <ul className="post-grid">
                {s.cards.map((c, j) => (
                  <li key={c.href} className="reveal" style={{ "--i": j % 3 } as React.CSSProperties}>
                    <Link href={c.href} className="post-card">
                      {c.cat ? <span className="post-cat">{c.cat}</span> : null}
                      <h3 className="post-title">{c.title}</h3>
                      {c.excerpt ? <p className="post-excerpt">{c.excerpt}</p> : null}
                      {c.meta ? <span className="post-meta">{c.meta}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
