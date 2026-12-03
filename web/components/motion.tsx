"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * All motion lives here, behind one guard. Content is visible with scripting
 * off (.reveal is opaque until this file adds `.js`), and every effect is
 * skipped outright when the visitor asks for reduced motion.
 * Curve: cubic-bezier(0.22, 1, 0.36, 1).
 *
 * هذا المكوّن يسكن في الـ layout، فلا يُعاد تركيبه عند التنقّل داخل
 * الموقع. كان المسح يجري مرّة واحدة عند أول تحميل، فتُضاف `.js` ثم
 * تبقى: وكل صفحة تُفتح بعدها تصل عناصرها `.reveal` إلى الشاشة بـ
 * opacity: 0 ولا مُشغّل يرفعها — فتظهر الصفحة بيضاء سادة. الفصل
 * أدناه هو الإصلاح: التحميل والتمرير الناعم مرّة واحدة، والمسح
 * يُعاد عند كل تغيّر في المسار.
 */

type Libs = {
  gsap: typeof import("gsap")["gsap"];
  ScrollTrigger: typeof import("gsap/ScrollTrigger")["ScrollTrigger"];
  Lenis: typeof import("lenis")["default"];
};

/* مُحمِّل على مستوى الوحدة: الاستيراد يحدث مرّة واحدة في حياة
   الصفحة، ويتشاركه التأثيران دون أن يُطلب من الشبكة مرّتين. */
let pending: Promise<Libs> | null = null;
function load(): Promise<Libs> {
  pending ??= Promise.all([
    import("gsap"),
    import("gsap/ScrollTrigger"),
    import("lenis"),
  ]).then(([g, st, l]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger, Lenis: l.default };
  });
  return pending;
}

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Motion() {
  const path = usePathname();

  /* ── مرّة واحدة: التمرير الناعم و«js» ─────────────────────── */
  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    let dispose: (() => void) | null = null;
    let cancelled = false;

    load().then(({ gsap, ScrollTrigger, Lenis }) => {
      if (cancelled) return;
      // only now: if any of the three fail to load, .reveal stays opaque and
      // the page reads normally instead of going blank
      root.classList.add("js");

      /* 1.05s كانت تُشعر الزائر بأن الصفحة تلحق به لا العكس.
         0.7 تُبقي النعومة ويعود الإحساس فورياً. */
      const lenis = new Lenis({ duration: 0.7, smoothWheel: true });
      const onRaf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(onRaf);
      gsap.ticker.lagSmoothing(0);
      lenis.on("scroll", ScrollTrigger.update);

      dispose = () => {
        gsap.ticker.remove(onRaf);
        lenis.destroy();
        root.classList.remove("js");
      };
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  /* ── عند كل مسار: المسح من جديد على DOM الصفحة الحالية ───── */
  useEffect(() => {
    if (reduced()) return;
    let revert: (() => void) | null = null;
    let cancelled = false;

    load().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;
      const EASE = "power3.out"; // the JS twin of cubic-bezier(0.22, 1, 0.36, 1)

      const ctx = gsap.context(() => {
        // The hero entrance is pure CSS (see .hero-line / .hero-fade keyframes):
        // it must paint on the first frame, not wait for this bundle, or the
        // headline's render delay becomes 88% of LCP — measured, then moved.

        // ── everything else reveals as it enters
        gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () => el.classList.add("is-in"),
          });
        });

        // ── the methodology: a rule drawn down the stages as the section passes
        document.querySelectorAll<HTMLElement>("[data-steps]").forEach((wrap) => {
          const rule = wrap.querySelector<HTMLElement>(".steps-rule");
          const rows = gsap.utils.toArray<HTMLElement>(".stage", wrap);
          if (rule) {
            gsap.fromTo(
              rule,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: "none",
                scrollTrigger: { trigger: wrap, start: "top 78%", end: "bottom 65%", scrub: 0.4 },
              }
            );
          }
          rows.forEach((row, i) => {
            ScrollTrigger.create({
              trigger: row,
              start: "top 86%",
              once: true,
              onEnter: () =>
                gsap.to(row, { opacity: 1, y: 0, duration: 0.8, ease: EASE, delay: i * 0.11 }),
            });
          });
        });

        // ── a light parallax on the about photograph
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((wrap) => {
          const img = wrap.querySelector("img");
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: { trigger: wrap, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });
      });

      /* الصور والخطوط تصل بعد المسح فتتغيّر الارتفاعات: بدون هذا
         تبقى حدود المشغّلات على قياسات لحظة التركيب. */
      ScrollTrigger.refresh();
      revert = () => ctx.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [path]);

  return null;
}
