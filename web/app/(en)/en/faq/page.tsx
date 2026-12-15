import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsultCta } from "@/components/consult-cta";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageLd, crumbLd } from "@/lib/ld";
import { FAQ_EN, faqLd } from "@/lib/faq";

/* A new page: its own title and description. No existing title,
   description, canonical, hreflang or JSON-LD was touched.
   Written for the English reader, not translated line by line. */
export const metadata: Metadata = {
  title: "Frequently asked questions — interior design and fit-out | Liwa Concept",
  description:
    "Direct answers on design and fit-out: steam room versus sauna, hammam ventilation, what determines a salt cave's service life, site supervision, handover and warranty, and the cities we work in.",
  alternates: {
    canonical: "/en/faq",
    languages: { ar: "/faq", en: "/en/faq", "x-default": "/faq" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "Frequently asked questions — Liwa Concept",
    description: "Direct answers on spa, salon, office and commercial fit-out in Saudi Arabia.",
    url: "/en/faq",
    images: ["/brand/og-liwa.jpg"],
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently asked questions — Liwa Concept",
    description: "Direct answers on interior fit-out in Saudi Arabia.",
    images: ["/brand/og-liwa.jpg"],
  },
};

export default function FaqPageEn() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/en/faq",
            name: "Frequently asked questions — interior design and fit-out | Liwa Concept",
            description:
              "Direct answers on design and fit-out: steam room versus sauna, hammam ventilation, what determines a salt cave's service life, site supervision, handover and warranty, and the cities we work in.",
            lang: "en",
          }),
          JSON.stringify(faqLd(FAQ_EN, "en")),
          crumbLd([
            { path: "/en", name: "Home" },
            { path: "/en/faq", name: "Frequently asked questions" },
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
                  <span aria-current="page">Frequently asked questions</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">Frequently asked questions</h1>
            <p className="page-sub">
              Direct answers to what people actually ask before signing. What cannot honestly be
              published as a single figure — cost and duration — is here too, with the reason why,
              and a conversation about your own project instead.
            </p>
          </div>
        </header>

        {FAQ_EN.map((section, si) => (
          <section className="section" key={si}>
            <div className="shell">
              <h2 className="prose-h2 reveal">{section.title}</h2>
              <dl className="faq reveal">
                {section.items.map((item, ii) => (
                  <div key={ii} className="faq-row">
                    <dt>{item.q}</dt>
                    <dd>{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}

        <section className="section">
          <div className="shell">
            <h2 className="prose-h2 reveal">Question not here?</h2>
            <p>
              Send us the project type and its city on WhatsApp and the team replies. If you would
              rather order your thinking first, <Link href="/en/saud">talk to Saud</Link>.
            </p>
            <ConsultCta subject="A question from the FAQ page" lang="en" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
