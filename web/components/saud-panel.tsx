"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { WHATSAPP } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

const COPY = {
  ar: {
    open: "تحدّث مع سعود",
    close: "إغلاق المحادثة",
    name: "سعود",
    role: "مساعد لواء كونسبت",
    welcome: "ياهلا حياك الله. أنا سعود من لواء كونسبت، تفضّل كيف أقدر أساعدك؟",
    chips: ["أبغى سبا داخل فيلا", "تجهيز صالون نسائي", "مقر شركة يحتاج تصميم"],
    placeholder: "اكتب رسالتك…",
    send: "إرسال",
    wa: "أكمل على واتساب",
    typing: "سعود يكتب",
    disclaimer: "سعود مساعد ذكاء اصطناعي، والعرض النهائي يصدر من فريق لواء.",
    capped: "انتهت هذه المحادثة. أكمل معنا على واتساب.",
    failed: "تعذّر الوصول إلى المساعد. أكمل معنا على واتساب.",
  },
  en: {
    open: "Chat with Saud",
    close: "Close chat",
    name: "Saud",
    role: "Liwa Concept assistant",
    welcome: "Hello. I am Saud from Liwa Concept. Tell me about your project and I will help you shape the brief.",
    chips: ["A spa inside a villa", "Fitting out a ladies' salon", "A headquarters that needs design"],
    placeholder: "Write your message…",
    send: "Send",
    wa: "Continue on WhatsApp",
    typing: "Saud is typing",
    disclaimer: "Saud is an AI assistant. The final proposal comes from the Liwa team.",
    capped: "This conversation has reached its end. Continue with us on WhatsApp.",
    failed: "The assistant could not be reached. Continue with us on WhatsApp.",
  },
} as const;

const MAX_MESSAGES = 20;
const MAX_CHARS = 600;

export default function SaudPanel({ open, onClose, triggerRef }: {
  open: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}) {
  // the panel follows the page it sits on, so /en gets the English copy
  const path = usePathname();
  const lang: "ar" | "en" = path?.startsWith("/en") ? "en" : "ar";
  const t = COPY[lang];
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const trigger = triggerRef;

  /* Conversations live in this component's state only. Nothing is written to
     a database, to localStorage, or to the server beyond the request itself. */

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, trigger]);

  const capped = msgs.length >= MAX_MESSAGES;

  async function send(text: string) {
    const body = text.trim().slice(0, MAX_CHARS);
    if (!body || busy || capped) return;

    const next: Msg[] = [...msgs, { role: "user", content: body }];
    setMsgs(next);
    setDraft("");
    setNote("");
    setBusy(true);

    try {
      const r = await fetch("/api/saud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!r.ok || !r.body) {
        const j = await r.json().catch(() => null);
        setNote(j?.error || t.failed);
        setBusy(false);
        return;
      }

      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      setMsgs([...next, { role: "assistant", content: "" }]);

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        setMsgs([...next, { role: "assistant", content: acc }]);
      }
      if (!acc) setNote(t.failed);
    } catch {
      setNote(t.failed);
    } finally {
      setBusy(false);
    }
  }

  /* Only what the visitor actually said goes into the handoff. A field they
     never mentioned is left out, never guessed. */
  function waHref() {
    const said = msgs.filter((m) => m.role === "user").map((m) => m.content.trim()).filter(Boolean);
    if (!said.length) return `https://wa.me/${WHATSAPP}`;
    const head = lang === "ar" ? "محادثة من موقع لواء كونسبت:" : "From the Liwa Concept site:";
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent([head, ...said].join("\n"))}`;
  }

  return (
      <div id="saud-panel" className={"saud" + (open ? " is-open" : "")} hidden={!open}>
        <div className="saud-head">
          <div>
            <p className="saud-name">{t.name}</p>
            <p className="saud-role">{t.role}</p>
          </div>
          <button
            type="button"
            className="saud-x"
            onClick={() => {
              onClose();
              trigger.current?.focus();
            }}
            aria-label={t.close}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="saud-log" ref={log} role="log" aria-live="polite" aria-label={t.name}>
          <p className="saud-msg is-bot">{t.welcome}</p>

          {msgs.map((m, i) => (
            <p key={i} className={"saud-msg " + (m.role === "user" ? "is-me" : "is-bot")}>
              {m.content}
            </p>
          ))}

          {busy && !msgs.at(-1)?.content ? (
            <p className="saud-typing" aria-label={t.typing}>
              <i /><i /><i />
            </p>
          ) : null}

          {note ? <p className="saud-note">{note}</p> : null}
          {capped ? <p className="saud-note">{t.capped}</p> : null}
        </div>

        {!msgs.length ? (
          <div className="saud-chips">
            {t.chips.map((c) => (
              <button key={c} type="button" onClick={() => send(c)}>
                {c}
              </button>
            ))}
          </div>
        ) : null}

        <form
          className="saud-form"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <label className="sr-only" htmlFor="saud-input">
            {t.placeholder}
          </label>
          <textarea
            id="saud-input"
            ref={field}
            rows={1}
            value={draft}
            maxLength={MAX_CHARS}
            placeholder={t.placeholder}
            disabled={busy || capped}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(draft);
              }
            }}
          />
          <button type="submit" disabled={busy || capped || !draft.trim()} aria-label={t.send}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>

        <div className="saud-foot">
          <a className="btn btn-accent" href={waHref()} target="_blank" rel="noopener">
            {t.wa}
          </a>
          <p className="saud-disc">{t.disclaimer}</p>
        </div>
      </div>
  );
}
