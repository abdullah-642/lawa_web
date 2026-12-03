"use client";

import { useEffect } from "react";

/**
 * All motion lives here, behind one guard. Content is visible with scripting
 * off (.reveal is opaque until this file adds `.js`), and every effect is
 * skipped outright when the visitor asks for reduced motion.
 * Curve: cubic-bezier(0.22, 1, 0.36, 1).
 */
export function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const root = document.documentElement;
    let cleanup: (() => void)[] = [];
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }, Lenis] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis").then((m) => m.default),
      ]);
      if (cancelled) return;

      // only now: if any of the three fail to load, .reveal stays opaque and
      // the page reads normally instead of going blank
      root.classList.add("js");
      gsap.registerPlugin(ScrollTrigger);
      const EASE = "power3.out"; // the JS twin of cubic-bezier(0.22, 1, 0.36, 1)

      // ── smooth scroll, driven by GSAP's ticker so the two never fight
      const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
      const onRaf = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(onRaf);
      gsap.ticker.lagSmoothing(0);
      lenis.on("scroll", ScrollTrigger.update);
      cleanup.push(() => {
        gsap.ticker.remove(onRaf);
        lenis.destroy();
      });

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

      cleanup.push(() => ctx.revert());
    })();

    return () => {
      cancelled = true;
      cleanup.forEach((f) => f());
      cleanup = [];
      root.classList.remove("js");
    };
  }, []);

  return null;
}
