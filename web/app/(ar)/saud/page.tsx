import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import SaudChat from "@/components/saud/saud-chat";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { pageLd, crumbLd } from "@/lib/ld";

/* صفحة جديدة: عناوينها ووصفها خاصّان بها، ولم يُمسّ أي عنوان أو وصف
   أو canonical أو hreflang أو JSON-LD لصفحة قائمة. */
export const metadata: Metadata = {
  title: "تحدّث مع سعود — مساعد لواء كونسبت للتصميم الداخلي",
  description:
    "اسأل سعود، مساعد لواء كونسبت، عن مشروع سبا أو صالون أو مطعم أو مكتب: ابدأ المحادثة في الحال واخرج بتصوّر أوضح لمشروعك قبل أن تتواصل مع الفريق.",
  alternates: {
    canonical: "/saud",
    languages: { ar: "/saud", en: "/en/saud", "x-default": "/saud" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "تحدّث مع سعود — مساعد لواء كونسبت",
    description: "محادثة مباشرة تساعدك على صياغة فكرة مشروعك قبل الدراسة الدقيقة.",
    url: "/saud",
    images: ["/brand/og-liwa.jpg"],
    locale: "ar_SA",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "تحدّث مع سعود — مساعد لواء كونسبت",
    description: "محادثة مباشرة تساعدك على صياغة فكرة مشروعك.",
    images: ["/brand/og-liwa.jpg"],
  },
};

export default function SaudPage() {
  return (
    <>
      <JsonLd
        blocks={[
          pageLd({
            path: "/saud",
            name: "تحدّث مع سعود — مساعد لواء كونسبت للتصميم الداخلي",
            description:
              "اسأل سعود، مساعد لواء كونسبت، عن مشروع سبا أو صالون أو مطعم أو مكتب: ابدأ المحادثة في الحال واخرج بتصوّر أوضح لمشروعك قبل أن تتواصل مع الفريق.",
            lang: "ar",
          }),
          crumbLd([
            { path: "/", name: "الرئيسية" },
            { path: "/saud", name: "تحدّث مع سعود" },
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
                  <span aria-current="page">تحدّث مع سعود</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">تحدّث مع سعود</h1>
            <p className="page-sub">
              اكتب عن مشروعك بكلماتك، وسعود يساعدك على ترتيب الفكرة. مساعد ذكاء اصطناعي، والعرض
              النهائي يصدر من فريق لواء.
            </p>
          </div>
        </header>
        <section className="section section-saud">
          <div className="shell">
            <SaudChat lang="ar" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
    </>
  );
}
