import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsultCta } from "@/components/consult-cta";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageLd, crumbLd } from "@/lib/ld";
import { FAQ_AR, faqLd } from "@/lib/faq";

/* صفحة جديدة. لم يُمسّ أي عنوان أو وصف أو canonical أو hreflang أو
   JSON-LD لصفحة قائمة. */
export const metadata: Metadata = {
  title: "الأسئلة الشائعة — تصميم وتنفيذ المساحات | لواء كونسبت",
  description:
    "أجوبة مباشرة عن التصميم والتنفيذ: الفرق بين غرفة البخار والساونا، تهوية الحمام المغربي، عمر كهف الملح، الإشراف على الموقع، التسليم والضمان، والمدن التي نعمل فيها.",
  alternates: {
    canonical: "/faq",
    languages: { ar: "/faq", en: "/en/faq", "x-default": "/faq" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "الأسئلة الشائعة — لواء كونسبت",
    description: "أجوبة مباشرة عن تصميم وتنفيذ السبا والصالونات والمكاتب والمساحات التجارية.",
    url: "/faq",
    images: ["/brand/og-liwa.jpg"],
    locale: "ar_SA",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "الأسئلة الشائعة — لواء كونسبت",
    description: "أجوبة مباشرة عن تصميم وتنفيذ المساحات في السعودية.",
    images: ["/brand/og-liwa.jpg"],
  },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/faq",
            name: "الأسئلة الشائعة — تصميم وتنفيذ المساحات | لواء كونسبت",
            description:
              "أجوبة مباشرة عن التصميم والتنفيذ: الفرق بين غرفة البخار والساونا، تهوية الحمام المغربي، عمر كهف الملح، الإشراف على الموقع، التسليم والضمان، والمدن التي نعمل فيها.",
            lang: "ar",
          }),
          JSON.stringify(faqLd(FAQ_AR, "ar")),
          crumbLd([
            { path: "/", name: "الرئيسية" },
            { path: "/faq", name: "الأسئلة الشائعة" },
          ]),
        ]}
      />
      <SiteHeader
        nav={NAV_AR}
        cta={{ href: "/#contact", label: "احجز استشارتك" }}
        wordmarkAlt={BRAND.nameAr}
      />
      <main id="main">
        <header className="page-head">
          <div className="shell">
            <nav className="crumbs" aria-label="مسار التنقل">
              <ol>
                <li>
                  <Link href="/">الرئيسية</Link>
                </li>
                <li>
                  <span aria-current="page">الأسئلة الشائعة</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">الأسئلة الشائعة</h1>
            <p className="page-sub">
              أجوبة مباشرة عمّا يُسأل عنه فعلاً قبل التعاقد. ما لا يصحّ نشره مجرّداً — السعر
              والمدّة — تجده هنا موضَّحاً لماذا، ومُحالاً إلى محادثة تخصّ مشروعك.
            </p>
          </div>
        </header>

        {FAQ_AR.map((section, si) => (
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
            <h2 className="prose-h2 reveal">لم تجد سؤالك؟</h2>
            <p>
              اكتب لنا نوع المشروع ومدينته على واتساب ويصلك ردّ من الفريق. وإن أردت ترتيب فكرتك
              أولاً، <Link href="/saud">تحدّث مع سعود</Link>.
            </p>
            <ConsultCta subject="سؤال من صفحة الأسئلة الشائعة" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
    </>
  );
}
