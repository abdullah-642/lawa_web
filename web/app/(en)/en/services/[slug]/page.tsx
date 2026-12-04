import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ServiceBody } from "@/components/prose";
import { page, body, enServicePaths } from "@/lib/pages";
import { metaFrom, jsonLd } from "@/lib/meta";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return enServicePaths.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`en/services/${slug}.html`);
  return p ? metaFrom(p) : {};
}

export default async function EnServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`en/services/${slug}.html`);
  const b = body(`en/services/${slug}.html`);
  if (!p || !b) notFound();

  return (
    <>
      <JsonLd blocks={jsonLd(p)} />
      <SiteHeader
        nav={NAV_EN}
        en
        cta={{ href: "#contact", label: "Book a consultation" }}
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
                  <span aria-current="page">{p.h1}</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">{p.h1}</h1>
          </div>
        </header>
        <ServiceBody b={b} en subject={p.h1} />
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
