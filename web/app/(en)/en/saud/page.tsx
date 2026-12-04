import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import SaudChat from "@/components/saud/saud-chat";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageLd, crumbLd } from "@/lib/ld";

/* A new page: its own title and description. No existing title,
   description, canonical, hreflang or JSON-LD was touched. */
export const metadata: Metadata = {
  title: "Chat with Saud — the Liwa Concept interior design assistant",
  description:
    "Ask Saud, Liwa Concept's assistant, about a spa, salon, restaurant or office project. Start the conversation straight away and leave with a clearer brief before you reach the team.",
  alternates: {
    canonical: "/en/saud",
    languages: { ar: "/saud", en: "/en/saud", "x-default": "/saud" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "Chat with Saud — the Liwa Concept assistant",
    description: "A direct conversation that helps you shape your project brief.",
    url: "/en/saud",
    images: ["/brand/og-liwa.jpg"],
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chat with Saud — the Liwa Concept assistant",
    description: "A direct conversation that helps you shape your project brief.",
    images: ["/brand/og-liwa.jpg"],
  },
};

export default function SaudPageEn() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/en/saud",
            name: "Chat with Saud — the Liwa Concept interior design assistant",
            description:
              "Ask Saud, Liwa Concept's assistant, about a spa, salon, restaurant or office project. Start the conversation straight away and leave with a clearer brief before you reach the team.",
            lang: "en",
          }),
          crumbLd([
            { path: "/en", name: "Home" },
            { path: "/en/saud", name: "Chat with Saud" },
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
                  <span aria-current="page">Chat with Saud</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">Chat with Saud</h1>
            <p className="page-sub">
              Describe your project in your own words and Saud will help you order the idea. He is
              an AI assistant; the final proposal comes from the Liwa team.
            </p>
          </div>
        </header>
        <section className="section section-saud">
          <div className="shell">
            <SaudChat lang="en" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
