import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { StudyTool } from "@/components/study/study-tool";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";

/* صفحة جديدة: عناوينها ووصفها خاصّان بها، ولم يُمسّ أي عنوان
   أو وصف أو canonical أو hreflang أو JSON-LD لصفحة قائمة. */
export const metadata: Metadata = {
  title: "دراسة مبدئية لمشروع سبا أو صالون أو مطعم — دراسة لواء الفورية",
  description:
    "أداة مجانية من لواء كونسبت: أجب عن أسئلة قليلة واحصل في الحال على تصوّر مبدئي لتوزيع مساحة مشروعك ورحلة الضيف والطابع. تصوّر توقعي تقريبي، والدراسة الدقيقة عبر واتساب.",
  alternates: {
    canonical: "/liwa-study",
    languages: { ar: "/liwa-study", en: "/en/liwa-study", "x-default": "/liwa-study" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "دراسة لواء الفورية — تصوّر مبدئي لمشروعك في الحال",
    description:
      "توزيع مساحة متوقّع ورحلة ضيف وطابع ومواد، في ملف من خمسة ألواح. تصوّر توقعي تقريبي لا دراسة هندسية.",
    url: "/liwa-study",
    images: ["/brand/og-liwa.jpg"],
    locale: "ar_SA",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "دراسة لواء الفورية — تصوّر مبدئي لمشروعك",
    description: "أداة مجانية لتقريب صورة مشروعك قبل الدراسة الدقيقة.",
    images: ["/brand/og-liwa.jpg"],
  },
};

export default function LiwaStudyPage() {
  return (
    <>
      <SiteHeader
        nav={NAV_AR}
        cta={{ href: "#contact", label: "احجز استشارتك" }}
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
                  <span aria-current="page">دراسة لواء الفورية</span>
                </li>
              </ol>
            </nav>
            <h1 className="page-title">دراسة لواء الفورية</h1>
            <p className="page-sub">
              أجب عن أسئلة قليلة، واقرأ تصوّراً مبدئياً لمشروعك بهوية لواء. كل ما يظهر أدناه تقريبي
              لتقريب الصورة، والدقة تُطلب عبر واتساب.
            </p>
          </div>
        </header>
        <section className="section section-study">
          <div className="shell">
            <StudyTool lang="ar" />
          </div>
        </section>
      </main>
      <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
    </>
  );
}
