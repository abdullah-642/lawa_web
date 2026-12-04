import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/hero";
import { NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { GALLERY, REGISTER } from "@/lib/content";
import { JsonLd } from "@/components/json-ld";
import { siteLd, pageLd, crumbLd } from "@/lib/ld";

/* English is a translation of the Arabic page's own copy. Nothing is added:
   the register below is the same 12 delivered projects, no more. */
export const metadata: Metadata = {
  title: "Liwa Concept Design | Interior design and fit-out in Riyadh, Saudi Arabia",
  description:
    "Liwa Concept Design is a specialist interior design and fit-out studio within Green Zone Group, delivering commercial and residential projects in Saudi Arabia since 2017.",
  alternates: { canonical: "/en", languages: { ar: "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "Liwa Concept Design — interior design and fit-out in Saudi Arabia",
    description:
      "Spa, retail and F&B, offices and residential. Engineered precisely, supervised on site, handed over turnkey.",
    url: "/en",
    images: ["/brand/og-liwa.jpg"],
    locale: "en_US",
    alternateLocale: ["ar_SA"],
  },
};

const DISCIPLINES = [
  { href: "/en/services/spa", title: "Spa projects", body: "Moroccan baths, steam rooms, salt caves and ice rooms, to the highest technical and hygienic standards.", img: "/projects/spa-hammam-room-1600.jpg", alt: "A delivered Moroccan bath room in stone cladding with heated benches" },
  { href: "/en/services/restaurants", title: "Retail and F&B", body: "Spatial experiences that carry a brand's identity and turn it into something a visitor walks through.", img: "/projects/retail-store-main-1600.jpg", alt: "A delivered retail floor with bespoke joinery and directional lighting" },
  { href: "/en/services/offices", title: "Workplaces", body: "Executive offices and company headquarters, where functional efficiency meets visual composure.", img: "/projects/lobah-boardroom-1600.jpg", alt: "A glass-walled meeting room with timber cladding and linear lighting" },
  { href: "/en/services/residential", title: "Residential", body: "Villas and palaces, finished to reflect the character and the taste of the owner.", img: null, alt: "" },
];

export default function EnHome() {
  return (
    <>
      <JsonLd
        blocks={[
          siteLd("en"),
          pageLd({
            path: "/en",
            name: "Liwa Concept Design | Interior design and fit-out in Riyadh, Saudi Arabia",
            description:
              "Liwa Concept Design is a specialist interior design and fit-out studio within Green Zone Group, delivering commercial and residential projects in Saudi Arabia since 2017.",
            lang: "en",
          }),
          crumbLd([{ path: "/en", name: "Home" }]),
        ]}
      />
      <SiteHeader
        nav={NAV_EN}
        en
        cta={{ href: "#contact", label: "Book a consultation" }}
        home="/en"
        wordmarkAlt={BRAND.nameEn}
        /* الرئيسية وحدها تضع الشريط فوق وسائط داكنة */
        overMedia
        menuLabel="Menu"
      />

      <main id="main">
        <Hero
          kicker="Since 2017"
          lines={["We redefine", "the space around you."]}
          sub="We design and deliver spa, salon, restaurant and office interiors across Saudi Arabia since 2017."
          primary={{ href: "#contact", label: "Book a consultation" }}
          secondary={{ href: "#work", label: "See the register" }}
          /* The studio's own reception, not a client project: a generated
             image the brand owner chose for the hero. The alt says what it
             is and claims no delivered project. */
          posterAlt="The Liwa Concept reception: the backlit wordmark on a plaster wall above a white marble counter, between the Saudi flag and the studio's own"
        />

        <section className="section about" id="about" aria-labelledby="en-about">
          <div className="shell about-grid">
            <figure className="about-media">
              <Image
                src="/projects/lobah-reception-1600.jpg"
                alt="A delivered reception with a full-height glazed facade and stone cladding"
                width={1200}
                height={1600}
                sizes="(max-width: 64rem) 92vw, 42vw"
                className="about-img"
              />
            </figure>
            <div className="about-text">
              <h2 id="en-about" className="about-lead reveal">
                An exceptional space is not measured by its looks alone, but by the precision of its engineering,
                the discipline of its execution, and genuine care for every detail.
              </h2>
              <p className="about-body reveal">
                Liwa Concept Design is a specialist brand within Green Zone Group, providing interior design and
                fit-out services for commercial and residential projects across the Kingdom of Saudi Arabia since 2017.
              </p>
              <dl className="facts reveal">
                <div className="fact"><dt>In the market since</dt><dd>2017</dd></div>
                <div className="fact"><dt>Entity</dt><dd>Green Zone Group</dd></div>
                <div className="fact"><dt>Based in</dt><dd>Riyadh, Saudi Arabia</dd></div>
                <div className="fact"><dt>Scope</dt><dd>Design, fit-out and supervision</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section band expertise" aria-labelledby="en-disc">
          <div className="shell">
            <header className="sec-head reveal">
              <h2 id="en-disc">Four kinds of space we know well</h2>
              <p>Each carries its own technical requirements, materials and permits, and we work in all of them.</p>
            </header>
            <ul className="exp-grid">
              {DISCIPLINES.map((d, i) => (
                <li key={d.href} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                  <Link href={d.href} className={"exp-card" + (d.img ? "" : " is-textonly")}>
                    {d.img ? (
                      <span className="exp-shot">
                        <Image src={d.img} alt={d.alt} width={1200} height={1600} sizes="(max-width: 64rem) 46vw, 24vw" />
                      </span>
                    ) : null}
                    <span className="exp-body">
                      <span className="exp-title">{d.title}</span>
                      <span className="exp-text">{d.body}</span>
                      <span className="exp-cta">
                        Explore
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                          <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section gallery" id="work" aria-labelledby="en-work">
          <div className="shell">
            <header className="sec-head reveal">
              <h2 id="en-work">From the delivered projects</h2>
              <p>Photographs taken on sites the Liwa team delivered.</p>
            </header>
            <ul className="gal-grid">
              {GALLERY.groups
                .flatMap((g) => g.items.slice(0, 3) as readonly { img: string; alt: string; altEn: string }[])
                .map((it, i) => (
                <li key={it.img} className="reveal" style={{ "--i": i % 4 } as React.CSSProperties}>
                  <figure className="shot">
                    <Image src={`/projects/${it.img}-1600.jpg`} alt={it.altEn} width={1200} height={1600} sizes="(max-width: 64rem) 46vw, 31vw" loading="lazy" />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section band register" aria-labelledby="en-reg">
          <div className="shell">
            <header className="sec-head reveal">
              <h2 id="en-reg">The delivered register</h2>
              <p>Every row is a project handed over ready to trade, under its owner's name.</p>
            </header>
            {/* قابل للتمرير أفقياً على الشاشات الضيّقة، فلا بدّ أن
                يستقبل التركيز، وإلا تعذّر على لوحة المفاتيح تمريره. */}
            <div className="table-wrap" tabIndex={0} role="group" aria-label="The delivered register">
              <table className="ledger">
                <caption className="sr-only">Liwa Concept Design delivered project register</caption>
                <thead>
                  <tr><th scope="col">No.</th><th scope="col">Project</th><th scope="col">Type</th><th scope="col">Location</th></tr>
                </thead>
                <tbody>
                  {REGISTER.rows.map((r) => (
                    <tr key={r[0]}>
                      <th scope="row">{r[0]}</th>
                      <td className="led-name"><bdi>{r[1]}</bdi></td>
                      {/* index 4 is the English type; index 2 is the Arabic one */}
                      <td>{r[4]}</td>
                      <td>Riyadh</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="en-contact">
          <div className="shell">
            <header className="sec-head reveal">
              <h2 id="en-contact">Tell us about your project</h2>
              <p>Send the details and the team will reply, or reach us directly.</p>
            </header>
            <dl className="channels reveal">
              <div className="channel"><dt>WhatsApp</dt><dd><a href="https://wa.me/966544668836" rel="noopener">0544668836</a></dd></div>
              <div className="channel"><dt>Email</dt><dd><a href="mailto:info@liwa1.com">info@liwa1.com</a></dd></div>
              <div className="channel"><dt>Instagram</dt><dd><a href="https://instagram.com/liwa.ksa" rel="noopener">@liwa.ksa</a></dd></div>
              <div className="channel"><dt>Based in</dt><dd>Riyadh, Saudi Arabia</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter columns={FOOT_EN} rights="All rights reserved" en />
    </>
  );
}
