import type { Metadata } from "next";
import Link from "next/link";
import { alexandria, cormorant } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import "./globals.css";

/* صفحة ٤٠٤ للموقع كلّه. قبلها كان كل رابط قديم أو خاطئ يسقط على صفحة
   Next الافتراضية: إنجليزية، بلا lang ولا dir ولا شريط ولا طريق عودة.
   الاتفاقية العامّة — لا not-found داخل مجموعة مسارات — هي الوحيدة التي
   تملك <html> خاصّاً بها، ولذلك هي المستعملة هنا. لا شيء يُضاف إلى
   sitemap، وrobots هنا noindex صريح، فقفل السيو سليم. */
export const metadata: Metadata = {
  title: "الصفحة غير موجودة | لواء كونسبت",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${alexandria.variable} ${cormorant.variable}`}
    >
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">
            تخطَّ إلى المحتوى
          </a>
          <SiteHeader
            nav={NAV_AR}
            cta={{ href: "/liwa-study", label: "دراسة فورية" }}
            wordmarkAlt={BRAND.nameAr}
          />
          <main id="main">
            <header className="page-head">
              <div className="shell">
                <p className="page-kicker">404</p>
                <h1 className="page-title">هذه الصفحة لم نعد نجدها.</h1>
                <p className="page-sub">
                  قد يكون الرابط قديماً أو فيه خطأ مطبعي. المسارات أدناه تصل إلى ما تبحث عنه غالباً.
                </p>
              </div>
            </header>

            <section className="section">
              <div className="shell nf-grid">
                {NAV_AR.map((i) => (
                  <Link key={i.href} href={i.href} className="nf-card">
                    {i.label}
                  </Link>
                ))}
                <Link href="/en" className="nf-card">
                  English
                </Link>
              </div>
              <div className="shell nf-actions">
                <Link href="/" className="btn btn-accent btn-lg">
                  العودة إلى الرئيسية
                </Link>
              </div>
            </section>
          </main>
          <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
        </ThemeProvider>
      </body>
    </html>
  );
}
