"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* ── الحركة بلا مكتبة ──────────────────────────────────────────
   كان هذا الملفّ يُحمّل GSAP وScrollTrigger وLenis على كلّ صفحة من
   صفحات الموقع الـ٤٢١: ١٤٠KB قبل الضغط، ودورةُ requestAnimationFrame
   لا تهدأ ما دامت الصفحة مفتوحة. وما كانت تؤدّيه ثلاثة أشياء:
   ظهور العنصر حين يبلغ الشاشة، خطٌّ يرتفع بجانب المراحل، وتأثير
   parallax لم يكن موضوعاً على أيّ عنصر في أيّ صفحة — كود ميت يُحمَّل
   ويُفحَص ولا يجد شيئاً. الأوّلان يؤدّيهما IntersectionObserver
   وانتقالُ CSS بصفر بايت وبلا دورة إطارات، والثالث حُذف لأنه لم
   يكن موجوداً.

   وذهب Lenis معها عن قصد: تمريره الناعم يختطف تمرير الجهاز، فيصطدم
   على الجوّال باسترجاع المتصفّح لموضع التمرير عند تحديث الصفحة —
   يبدأ Lenis من الصفر والمتصفّح من حيث كان المستخدم، فتعلق الصفحة.
   ويُسقط ScrollTrigger معه حاجتَه إلى refresh بعد وصول الصور:
   IntersectionObserver يقيس عند كلّ تغيّر تخطيط من تلقاء نفسه. */

const WATCHED = ".reveal, .stage, .steps-rule";

export function Motion() {
  /* الملحوظة تسكن في الغلاف فلا تُركَّب من جديد عند التنقّل داخل
     الموقع. المفتاح على المسار هو ما يجعلها تمسح DOM الصفحة الحالية
     لا الأولى وحدها — وبدونه كانت كلّ صفحة تالية تصل بعناصر
     عتامتها صفر ولا مُشغّل يرفعها، فتُرى بيضاء سادة. */
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      /* ‎-12% من أسفل الإطار تقابل «top 88%» التي كانت عند ScrollTrigger */
      { rootMargin: "0px 0px -12% 0px" },
    );

    for (const el of document.querySelectorAll(WATCHED)) {
      if (!el.classList.contains("is-in")) io.observe(el);
    }

    return () => io.disconnect();
  }, [path]);

  return null;
}
