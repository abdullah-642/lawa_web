"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { LangToggle } from "./lang-toggle";
import { Wordmark } from "./wordmark";

type NavItem = { href: string; label: string; feature?: boolean };

export function SiteHeader({
  nav,
  cta,
  home = "/",
  wordmarkAlt,
  menuLabel = "القائمة",
  en = false,
  overMedia = false,
}: {
  nav: NavItem[];
  cta: { href: string; label: string };
  home?: string;
  wordmarkAlt: string;
  menuLabel?: string;
  en?: boolean;
  /* هل يعلو الشريطُ وسائطَ هيرو داكنة في أعلى الصفحة؟ الرئيسيتان
     وحدهما كذلك. ما عداهما يبدأ مرفوعاً: بدون هذا كان الشعار يُقلب
     أبيض فوق ورق فاتح فيختفي، وتلبس القائمة حجاباً داكناً بلا سبب. */
  overMedia?: boolean;
}) {
  /* the header is shared by both documents; every name it exposes to a screen
     reader has to be in the language of the page it is rendered on. */
  const t = en
    ? { main: "Main navigation", mobile: "Mobile navigation", close: "Close menu" }
    : { main: "التنقل الرئيسي", mobile: "التنقل على الجوال", close: "إغلاق القائمة" };
  const [hidden, setHidden] = useState(false);
  const [lifted, setLifted] = useState(!overMedia);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);

  // hides on the way down, returns on the way up — 300ms
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setLifted(!overMedia || y > 24);
      setHidden(y > 160 && y > last.current);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overMedia]);

  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus();
  }, []);

  // escape closes · focus is trapped · the page behind does not scroll
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("is-locked");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !drawer.current) return;
      const f = drawer.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (!f.length) return;
      const first = f[0];
      const lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(
      () => drawer.current?.querySelector<HTMLElement>("a, button")?.focus(),
      80
    );
    return () => {
      document.documentElement.classList.remove("is-locked");
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, close]);

  return (
    <>
      <header
        className={"mast" + (hidden ? " is-hidden" : "") + (lifted ? " is-lifted" : "")}
      >
        <div className="shell mast-inner">
          {/* the wordmark holds the inline start — the right in Arabic */}
          <Link href={home} className="wordmark" aria-label={wordmarkAlt}>
            <Wordmark title={wordmarkAlt} width={132} />
          </Link>

          <nav className="mast-nav" aria-label={t.main}>
            {nav.map((i) => (
              <Link key={i.href} href={i.href} className={i.feature ? "is-feature" : undefined}>
                {i.label}
              </Link>
            ))}
          </nav>

          {/* the controls hold the inline end — the left in Arabic */}
          <div className="mast-actions">
            <Link href={cta.href} className="btn btn-accent mast-cta">
              {cta.label}
            </Link>
            <LangToggle />
            <ThemeToggle />
            <button
              ref={trigger}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mast-drawer"
              aria-label={open ? t.close : menuLabel}
              onClick={() => setOpen(true)}
            >
              <span className="bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="drawer-root" data-open={open} aria-hidden={!open}>
        <div className="drawer-scrim" onClick={close} />
        <aside
          id="mast-drawer"
          ref={drawer}
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-label={menuLabel}
        >
          <div className="drawer-head">
            {/* the whole drawer is aria-hidden while closed, so nothing inside it
                may stay in the tab order — the close button included */}
            <button
              type="button"
              className="menu-btn is-close"
              onClick={close}
              tabIndex={open ? 0 : -1}
              aria-label={t.close}
            >
              <span className="bars is-x" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </button>
            <span className="drawer-title">{menuLabel}</span>
          </div>

          <nav aria-label={t.mobile}>
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                onClick={close}
                tabIndex={open ? 0 : -1}
                className={i.feature ? "is-feature" : undefined}
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <Link href={cta.href} className="btn btn-accent" onClick={close} tabIndex={open ? 0 : -1}>
            {cta.label}
          </Link>
        </aside>
      </div>
    </>
  );
}
