"use client";

import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { NAV_AR, FOOT_AR, NAV_EN, FOOT_EN } from "@/lib/nav";
import { BRAND } from "@/lib/site";

/* ── جسد صفحة ٤٠٤، بلغة العنوان الذي أوصل إليها ───────────────
   global-not-found يملك <html> الوثيقة وحده، ولا تصله المسارُ من
   الخادم: لا رأس طلب يحمله، وقد فُحصت الرؤوس كلّها. وNext لا يُسلّم
   عناوين /en المفقودة إلى حدود not-found داخل مجموعة (en) ما دام
   global-not-found موجوداً — جُرّبت ثلاثة مواضع فعاد الهيكل الافتراضي
   العاري في كلّها. فالمسار يُقرأ هنا، حيث يُقرأ فعلاً: usePathname
   يعرفه عند الرسم على الخادم أيضاً، فلا ومضة بين لغتين.
   وlang وdir على <html> يضبطهما سطر قبل أوّل رسم في الصفحة نفسها. */
export function NotFoundBody() {
  const path = usePathname() ?? "/";
  const en = path === "/en" || path.startsWith("/en/");

  /* السطر الذي يسبق الرسم يضبط lang وdir، ثم تُعيد الإماهة سمتَي
     الخادم فوقهما — قيست فعادتا «ar/rtl» على مسار إنجليزي. فيُعاد
     ضبطهما بعدها، والسطر الأوّل يبقى ليمنع الومضة بينهما. */
  useEffect(() => {
    const d = document.documentElement;
    d.lang = en ? "en" : "ar";
    d.dir = en ? "ltr" : "rtl";
  }, [en]);

  const t = en
    ? {
        title: "We can no longer find this page.",
        sub: "The link may be old or mistyped. The routes below usually lead where you were going.",
        home: "/en",
        back: "Back to the home page",
        other: "العربية",
        otherHref: "/",
        cta: { href: "/en/liwa-study", label: "Instant study" },
        menu: "Menu",
        rights: "All rights reserved",
        nav: NAV_EN,
        foot: FOOT_EN,
        name: BRAND.nameEn,
      }
    : {
        title: "هذه الصفحة لم نعد نجدها.",
        sub: "قد يكون الرابط قديماً أو فيه خطأ مطبعي. المسارات أدناه تصل إلى ما تبحث عنه غالباً.",
        home: "/",
        back: "العودة إلى الرئيسية",
        other: "English",
        otherHref: "/en",
        cta: { href: "/liwa-study", label: "دراسة فورية" },
        menu: "القائمة",
        rights: "جميع الحقوق محفوظة",
        nav: NAV_AR,
        foot: FOOT_AR,
        name: BRAND.nameAr,
      };

  return (
    <>
      <a className="skip-link" href="#main">
        {en ? "Skip to content" : "تخطَّ إلى المحتوى"}
      </a>
      <SiteHeader
        nav={t.nav}
        cta={t.cta}
        home={t.home}
        wordmarkAlt={t.name}
        menuLabel={t.menu}
        en={en}
      />
      <main id="main">
        <header className="page-head">
          <div className="shell">
            <p className="page-kicker">404</p>
            <h1 className="page-title">{t.title}</h1>
            <p className="page-sub">{t.sub}</p>
          </div>
        </header>

        <section className="section">
          <div className="shell nf-grid">
            {t.nav.map((i) => (
              <Link key={i.href} href={i.href} className="nf-card">
                {i.label}
              </Link>
            ))}
            <Link href={t.otherHref} className="nf-card">
              {t.other}
            </Link>
          </div>
          <div className="shell nf-actions">
            <Link href={t.home} className="btn btn-accent btn-lg">
              {t.back}
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter columns={t.foot} rights={t.rights} en={en} />
    </>
  );
}
