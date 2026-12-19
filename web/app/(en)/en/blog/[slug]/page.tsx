import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ArticleBody } from "@/components/prose";
import { OfficeBanner } from "@/components/office-banner";
import { page, body, enArticlePaths } from "@/lib/pages";
import { metaFrom, jsonLd } from "@/lib/meta";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { articleBylineLd, personLd } from "@/lib/people";

export const dynamicParams = false;

export function generateStaticParams() {
  return enArticlePaths.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`en/blog/${slug}.html`);
  return p ? metaFrom(p) : {};
}

export default async function EnArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`en/blog/${slug}.html`);
  const b = body(`en/blog/${slug}.html`);
  if (!p || !b) notFound();

  return (
    <>
      <JsonLd blocks={[...jsonLd(p), articleBylineLd(`/en/blog/${slug}`, p.h1, "en"), personLd("en")]} />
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
                  <Link href="/en/blog">Journal</Link>
                </li>
                <li>
                  <span aria-current="page">{p.h1}</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">{p.h1}</h1>
          </div>
        </header>
        {/* the same banner the Arabic article carries: the slug is shared */}
        <OfficeBanner slug={slug} />
        <ArticleBody b={b} en subject={p.h1} />
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
