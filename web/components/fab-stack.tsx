"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppMark } from "./icons";
import { WHATSAPP } from "@/lib/site";
import GlassLogoButton from "./ui/glass-logo-button";
import { FabNudge, useNudge } from "./fab-nudge";

const SaudPanel = dynamic(() => import("./saud-panel"), { ssr: false });

/**
 * Two buttons, one stack, inline-end: WhatsApp above, the advisor below.
 * WhatsApp stays the flat green disc every visitor already recognises; the
 * advisor is the glass object carrying Liwa's own mark, so the pair can never
 * be mistaken for each other.
 * Only the buttons ship on first load; the panel arrives when it is opened.
 */
export function FabStack() {
  const path = usePathname();
  const lang: "ar" | "en" = path?.startsWith("/en") ? "en" : "ar";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  /* The stack sits where the hero puts its own primary action, so on a phone
     it covered it. It now waits until the visitor has scrolled past the first
     screen: same corner, same size, it simply is not there while the hero is.
     The threshold is 70% of the window, not a fixed pixel count, so it holds
     on a short phone and a tall desktop alike. */
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const t =
    lang === "ar"
      ? {
          saud: "تحدّث مع سعود",
          close: "إغلاق المحادثة",
          wa: "تواصل على واتساب",
          waNudge: "احصل على استشارة مجانية الآن.",
          saudNudge: "عندك استفسار أو تحتاج استشارة سريعة؟ تفضّل.",
          hide: "إخفاء هذا التنبيه",
        }
      : {
          saud: "Chat with Saud",
          close: "Close chat",
          wa: "Chat on WhatsApp",
          waNudge: "Book your free consultation now.",
          saudNudge: "A question, or a quick consultation? Go ahead.",
          hide: "Dismiss this message",
        };

  // the advisor speaks first; WhatsApp follows, and neither speaks over the
  // panel once it is open
  // nothing may speak before the stack itself has arrived
  const saudNudge = useNudge("saud", !open && shown, 0);
  const waNudge = useNudge("wa", !open && shown, 1);

  return (
    <>
      <div className={"fabs" + (shown ? " is-shown" : "") + (open ? " is-open" : "")}>
        <div className="fab-slot">
          <a
            className="fab fab-wa"
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener"
            tabIndex={shown || open ? 0 : -1}
            aria-label={t.wa}
          >
            <WhatsAppMark />
            <span className="fab-tip" aria-hidden="true">{t.wa}</span>
          </a>
          <FabNudge state={waNudge} text={t.waNudge} closeLabel={t.hide} />
        </div>

        <div className="fab-slot">
          <GlassLogoButton
            ref={trigger}
            className={"fab fab-glass" + (open ? " is-active" : "")}
            width={54}
            height={54}
            onClick={() => {
              setMounted(true);
              setOpen((v) => !v);
            }}
            onPointerEnter={() => setMounted(true)}
            onFocus={() => setMounted(true)}
            tabIndex={shown || open ? 0 : -1}
            aria-expanded={open}
            aria-controls="saud-panel"
            label={open ? t.close : t.saud}
          >
            <span className="fab-tip" aria-hidden="true">{t.saud}</span>
          </GlassLogoButton>
          <FabNudge state={saudNudge} text={t.saudNudge} closeLabel={t.hide} />
        </div>
      </div>

      {mounted ? <SaudPanel open={open} onClose={() => setOpen(false)} triggerRef={trigger} /> : null}
    </>
  );
}
