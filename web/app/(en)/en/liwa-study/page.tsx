import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StudyTool } from "@/components/study/study-tool";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";

export const metadata: Metadata = {
  title: "Preliminary study for a spa, salon or restaurant — Liwa Instant Study",
  description:
    "A free tool from Liwa Concept Design: answer a few questions and get an instant preliminary concept for your project — zoning, the guest journey, character and materials. Approximate by design; the precise study is on WhatsApp.",
  alternates: {
    canonical: "/en/liwa-study",
    languages: { ar: "/liwa-study", en: "/en/liwa-study", "x-default": "/liwa-study" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "Liwa Instant Study — a preliminary concept for your project",
    description:
      "Predicted zoning, the guest journey, character and materials, in a five-sheet file. A predicted concept, not an engineering study.",
    url: "/en/liwa-study",
    images: ["/brand/og-liwa.jpg"],
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Liwa Instant Study — a preliminary concept for your project",
    description: "A free tool to bring your project's picture closer before the precise study.",
    images: ["/brand/og-liwa.jpg"],
  },
};

export default function EnLiwaStudyPage() {
  return (
    <>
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
                  <span aria-current="page">Liwa Instant Study</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">Liwa Instant Study</h1>
            <p className="page-sub">
              Answer a few questions and read a preliminary concept for your project in Liwa&rsquo;s
              own language. Everything below is approximate, meant to bring the picture closer; the
              precise study is requested on WhatsApp.
            </p>
          </div>
        </header>
        <section className="section section-study">
          <div className="shell">
            <StudyTool lang="en" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
