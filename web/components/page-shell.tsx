import Link from "next/link";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { JsonLd } from "./json-ld";
import { NAV_AR, FOOT_AR } from "@/lib/nav";
import { BRAND } from "@/lib/site";
import { jsonLd } from "@/lib/meta";
import type { Page } from "@/lib/pages";

export function PageShell({
  p,
  crumbs,
  kicker,
  action,
  extraLd,
  children,
}: {
  p: Page;
  crumbs: { href: string; label: string }[];
  kicker?: string;
  action?: React.ReactNode;
  /* كتل بيانات منظَّمة تُضاف إلى كتل الصفحة، ولا تحلّ محلّها:
     لم يُمسّ أيّ JSON-LD قائم. */
  extraLd?: string[];
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd blocks={[...jsonLd(p), ...(extraLd ?? [])]} />
      <SiteHeader nav={NAV_AR} cta={{ href: "#contact", label: "احجز استشارتك" }} wordmarkAlt={BRAND.nameAr} />

      <main id="main">
        <header className="page-head">
          <div className="shell">
            <nav className="crumbs" aria-label="مسار التنقل">
              <ol>
                {crumbs.map((c, i) => (
                  <li key={c.href}>
                    {i < crumbs.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                  </li>
                ))}
              </ol>
            </nav>
            {kicker ? <p className="page-kicker">{kicker}</p> : null}
            {/* the H1 is the live page's H1, unchanged */}
            <h1 className="page-title">{p.h1}</h1>
            {action ? <div className="page-action">{action}</div> : null}
          </div>
        </header>

        {children}
      </main>

      <SiteFooter columns={FOOT_AR} rights="جميع الحقوق محفوظة" />
    </>
  );
}
