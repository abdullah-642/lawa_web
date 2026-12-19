import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsultCta } from "@/components/consult-cta";
import { JsonLd } from "@/components/json-ld";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { pageLd, crumbLd } from "@/lib/ld";
import { CEO, GREEN_ZONE_URL, personLd } from "@/lib/people";

/* A new page. No existing title, description, canonical, hreflang,
   JSON-LD or h1 was touched.

   Written in English, not translated from the Arabic: the argument is
   the same, the sentences are not. Facts are limited to what the owner
   confirmed — name, role, the two organisations. Everything else sits
   in one flagged block and was not guessed at. */
export const metadata: Metadata = {
  title: "Ahmed Rabie Alkindi — Chief Executive Officer | Liwa Concept & Green Zone",
  description:
    "Ahmed Rabie Alkindi is Chief Executive Officer of Liwa Concept Design and Green Zone, the studio designing and delivering commercial and residential interiors in Saudi Arabia since 2017.",
  alternates: {
    canonical: "/en/about/ceo",
    languages: { ar: "/about/ceo", en: "/en/about/ceo", "x-default": "/about/ceo" },
  },
  openGraph: {
    type: "profile",
    siteName: "Liwa Concept Design",
    title: "Ahmed Rabie Alkindi — CEO of Liwa Concept Design and Green Zone",
    description:
      "Who leads Liwa Concept Design and Green Zone, and what that means when one party answers for both the drawing and the build.",
    url: "/en/about/ceo",
    images: ["/team/ahmed-alkindi-900.jpg"],
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Rabie Alkindi — CEO | Liwa Concept Design",
    description: "Chief Executive Officer of Liwa Concept Design and Green Zone.",
    images: ["/team/ahmed-alkindi-900.jpg"],
  },
};

export default function EnCeoPage() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/en/about/ceo",
            name: "Ahmed Rabie Alkindi — Chief Executive Officer | Liwa Concept & Green Zone",
            description:
              "Ahmed Rabie Alkindi is Chief Executive Officer of Liwa Concept Design and Green Zone.",
            lang: "en",
          }),
          personLd("en"),
          crumbLd([
            { path: "/en", name: "Home" },
            { path: "/en/about/ceo", name: "Chief Executive Officer" },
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
                  <span aria-current="page">Chief Executive Officer</span>
                </li>
              </ol>
            </nav>
            <p className="page-kicker">{CEO.roleEn}</p>
            <h1 className="page-title">{CEO.nameEn}</h1>
            <p className="page-sub">
              Chief Executive Officer of {BRAND.nameEn} and{" "}
              <a href={GREEN_ZONE_URL} target="_blank" rel="noopener">
                Green Zone
              </a>
              .
            </p>
          </div>
        </header>

        <section className="section">
          <div className="shell">
            <div className="leader">
              <figure className="leader-portrait">
                <picture>
                  <source
                    type="image/avif"
                    srcSet="/team/ahmed-alkindi-560.avif 560w, /team/ahmed-alkindi-900.avif 900w"
                    sizes="(max-width: 52rem) 100vw, 320px"
                  />
                  <source
                    type="image/webp"
                    srcSet="/team/ahmed-alkindi-560.webp 560w, /team/ahmed-alkindi-900.webp 900w"
                    sizes="(max-width: 52rem) 100vw, 320px"
                  />
                  <img
                    src="/team/ahmed-alkindi-900.jpg"
                    srcSet="/team/ahmed-alkindi-560.jpg 560w, /team/ahmed-alkindi-900.jpg 900w"
                    sizes="(max-width: 52rem) 100vw, 320px"
                    alt={CEO.altEn}
                    width={900}
                    height={1600}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
                <figcaption>
                  {CEO.nameEn} — {CEO.roleEn}, {CEO.ofEn}
                </figcaption>
              </figure>

              <div className="article">
                <p className="lead">
                  Ahmed Rabie Alkindi is Chief Executive Officer of {BRAND.nameEn} and of Green
                  Zone. One role, both organisations: the studio that designs, and the group it
                  belongs to.
                </p>

                <section className="art-sec">
                  <h2 className="prose-h2">What he leads</h2>
                  <p>
                    <strong>{BRAND.nameEn}</strong> — an interior design and fit-out studio working
                    from Riyadh since 2017, across spa and wellness, salons, retail and food and
                    beverage, offices, and residential interiors. The{" "}
                    <Link href="/en/blog">execution guides</Link> and the{" "}
                    <Link href="/en/services/spa">service pages</Link> are what that work has
                    produced.
                  </p>
                  <p>
                    <strong>Green Zone</strong> — the group the studio belongs to, at{" "}
                    <a href={GREEN_ZONE_URL} target="_blank" rel="noopener">
                      green-zone1.com
                    </a>
                    .
                  </p>
                </section>

                <section className="art-sec">
                  <h2 className="prose-h2">Why it matters who runs the firm you sign with</h2>
                  <p>
                    Interiors are usually split: one party draws, another builds. The gap between
                    them is where accountability disappears. The design office says the build
                    departed from the drawing; the contractor says the drawing was never buildable.
                    The owner pays for the argument.
                  </p>
                  <p>
                    Liwa Concept holds both sides under one management, so one party answers for the
                    result. That is a description of how responsibility is arranged, not a promise
                    about an outcome. What your own project covers — and what it does not — is set
                    in its contract, never on a general page.
                  </p>
                  <p>
                    To think a brief through first, <Link href="/en/saud">talk to Saud</Link>, or
                    read the <Link href="/en/faq">FAQ</Link>.
                  </p>
                </section>

                <section className="art-sec">
                  <h2 className="prose-h2">What the studio publishes under his oversight</h2>
                  <p>
                    Every guide on this site is published by the studio, under the CEO&rsquo;s
                    editorial oversight. In practice that means a few refusals: no figure that
                    cannot be evidenced, no price or build duration stated in the abstract, and no
                    client named without permission.
                  </p>
                  <p>
                    Cost and programme are not secrets. They simply cannot be stated honestly
                    without the space, its condition and its specification, so they are answered in
                    a conversation about your project.
                  </p>
                </section>

                <aside className="notice">
                  <p>
                    <strong>This page states only what has been confirmed.</strong> A detailed
                    professional biography, qualifications, years in the field, memberships and
                    official social accounts are not published here because they have not yet been
                    supplied. <bdi>[client confirmation needed]</bdi>
                  </p>
                </aside>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <h2 className="prose-h2 reveal">Talk to the team</h2>
            <p>
              Send the project type, the city and a rough area, and someone from Liwa Concept will
              reply.
            </p>
            <ConsultCta subject="Enquiry from the CEO page" lang="en" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
