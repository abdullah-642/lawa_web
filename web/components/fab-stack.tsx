"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppMark } from "./icons";
import { WHATSAPP } from "@/lib/site";
import { FabNudge, useNudge } from "./fab-nudge";

/**
 * One button, inline-end: WhatsApp, the flat green disc every visitor already
 * recognises. The advisor used to sit beneath it as a glass object opening a
 * floating panel; it now has a page of its own, «تحدّث مع سعود», reached from
 * the main menu, so nothing floats over the content to open a chat.
 */
export function FabStack() {
  const path = usePathname();
  const lang: "ar" | "en" = path?.startsWith("/en") ? "en" : "ar";
  const [shown, setShown] = useState(false);

  /* يظهر عند فتح الموقع مباشرةً، لا بعد التمرير: هو أول طريق
     للتواصل، فتأخيره كان يخفيه عن الزائر الذي يقرّر في الشاشة
     الأولى. الإطار الواحد من التأخير يترك انتقال الدخول يُرى
     بدل أن يقفز الزرّ إلى مكانه. وعلى الجوّال رُفع هامش الهيرو
     السفلي حتى لا يجلس القرص على زرّ الهيرو نفسه. */
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const t =
    lang === "ar"
      ? {
          wa: "تواصل على واتساب",
          waNudge: "احصل على استشارة مجانية الآن.",
          hide: "إخفاء هذا التنبيه",
        }
      : {
          wa: "Chat on WhatsApp",
          waNudge: "Book your free consultation now.",
          hide: "Dismiss this message",
        };

  // nothing may speak before the stack itself has arrived
  const waNudge = useNudge("wa", shown, 0);

  return (
    <>
      <div className={"fabs" + (shown ? " is-shown" : "")}>
        <div className="fab-slot">
          <a
            className="fab fab-wa"
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener"
            tabIndex={shown ? 0 : -1}
            aria-label={t.wa}
          >
            <WhatsAppMark />
            <span className="fab-tip" aria-hidden="true">{t.wa}</span>
          </a>
          <FabNudge state={waNudge} text={t.waNudge} closeLabel={t.hide} />
        </div>

      </div>
    </>
  );
}
