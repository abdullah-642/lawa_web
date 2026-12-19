import type { Metadata } from "next";
import { alexandria, cormorant } from "@/lib/fonts";
import { ThemeProvider } from "@/components/theme-provider";
import { Motion } from "@/components/motion";
import { JsFlag } from "@/components/js-flag";
import { FabStack } from "@/components/fab-stack";
import { SITE } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { entityLd } from "@/lib/ld";
import "../globals.css";

/* ─────────────────────────────────────────────────────────────
   SEO moved verbatim from the live index.html. Title, description,
   keywords, canonical, og:* and twitter:* were moved byte-identical.
   Two changes since, both asked for and flagged, never silent:
   · hreflang en: ?lang=en → /en, because the query param stops
     serving English after the migration.
   · the service is named "سبا", never "السبا", so the title and the
     description were rewritten. The user approved the SEO risk.
   ───────────────────────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "لواء كونسبت | تصميم وتنفيذ سبا والديكور الفاخر في الرياض والسعودية",
  description:
    "لواء كونسبت — شركة متخصصة في تصميم وتنفيذ سبا، الحمام المغربي، كهوف الملح، نيل سبا، الصالونات والمكاتب في الرياض وكامل السعودية. خبرة منذ 2017، إشراف هندسي مباشر، وضمانات حقيقية. احجز استشارتك المجانية.",
  keywords:
    "تنفيذ سبا, تصميم سبا, مقاول سبا الرياض, سبا فاخر, كهف ملح, حمام مغربي, نيل سبا, غرفة ثلج, ساونا, منتجع صحي, تنفيذ صالون نسائي, تصميم مكاتب, ديكور الرياض, لواء كونسبت",
  alternates: {
    canonical: "/",
    languages: { ar: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    siteName: "Liwa Concept Design",
    title: "لواء كونسبت — شركة تصميم داخلي وديكور رائدة في السعودية",
    description:
      "تصميم وتنفيذ المشاريع الداخلية التجارية والسكنية — سبا، مطاعم، فلل، صالونات، فنادق. هندسة دقيقة وتفاصيل لا تساوم.",
    url: "/",
    images: ["/brand/og-liwa.jpg"],
    locale: "ar_SA",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "لواء كونسبت — Liwa Concept Design",
    description: "شركة تصميم داخلي وديكور رائدة في المملكة العربية السعودية.",
    images: ["/brand/og-liwa.jpg"],
  },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/icon-180.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${alexandria.variable} ${cormorant.variable}`}
    >
      <body>
        {/* تأريض الكيان: كتلة واحدة في كل صفحة، تندمج بمعرّف المنشأة
            القائم ولا تحلّ محلّه. */}
        <JsonLd blocks={[entityLd()]} />
        <JsFlag />
        <ThemeProvider>
          <a className="skip-link" href="#main">
            تخطَّ إلى المحتوى
          </a>
          {children}
          <FabStack />
          <Motion />
        </ThemeProvider>
      </body>
    </html>
  );
}
