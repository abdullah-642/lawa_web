"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { WHATSAPP } from "@/lib/site";
import { BorderBeam } from "@/components/ui/border-beam";

type Msg = { role: "user" | "assistant"; content: string };
export type Lang = "ar" | "en";

/* نفس نصوص اللوحة العائمة السابقة: سعود يتكلّم باللهجة السعودية في
   شخصيته وحدها، وبقية الموقع بالعربية الفصحى. */
const COPY = {
  ar: {
    name: "سعود",
    role: "مساعد لواء كونسبت",
    welcome: "ياهلا حياك الله. أنا سعود من لواء كونسبت، تفضّل كيف أقدر أساعدك؟",
    chips: ["أبغى سبا داخل فيلا", "تجهيز صالون نسائي", "مقر شركة يحتاج تصميم"],
    chipsLabel: "ابدأ من أحد هذه المواضيع",
    placeholder: "اكتب رسالتك…",
    send: "إرسال",
    wa: "أكمل على واتساب",
    study: "جرّب دراسة لواء الفورية",
    typing: "سعود يكتب",
    disclaimer: "سعود مساعد ذكاء اصطناعي، والعرض النهائي يصدر من فريق لواء.",
    capped: "انتهت هذه المحادثة. أكمل معنا على واتساب.",
    failed: "تعذّر الوصول إلى المساعد. أكمل معنا على واتساب.",
    privacy: "المحادثة تعيش في متصفّحك وحده ولا تُحفظ في أي قاعدة بيانات.",
  },
  en: {
    name: "Saud",
    role: "Liwa Concept assistant",
    welcome:
      "Hello. I am Saud from Liwa Concept. Tell me about your project and I will help you shape the brief.",
    chips: ["A spa inside a villa", "Fitting out a ladies' salon", "A headquarters that needs design"],
    chipsLabel: "Start from one of these",
    placeholder: "Write your message…",
    send: "Send",
    wa: "Continue on WhatsApp",
    study: "Try the instant study",
    typing: "Saud is typing",
    disclaimer: "Saud is an AI assistant. The final proposal comes from the Liwa team.",
    capped: "This conversation has reached its end. Continue with us on WhatsApp.",
    failed: "The assistant could not be reached. Continue with us on WhatsApp.",
    privacy: "The conversation lives in your browser alone and is never written to a database.",
  },
} as const;

const MAX_MESSAGES = 20;
const MAX_CHARS = 600;

export default function SaudChat({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [still, setStill] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  /* الشعاع حركة دائمة، فهو أول ما يجب أن يسكن حين يطلب الزائر تقليل
     الحركة. يُقرأ الاستعلام ويُتابَع تغيّره، لا يُقرأ مرّة واحدة. */
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);

  /* الشاشة مخصّصة للمحادثة، فالتركيز يبدأ في الحقل مباشرة — لكن
     preventScroll إلزامي: بدونه مرّر المتصفّح الصفحة 662px ليُحضر الحقل،
     فهبط الزائر وسط الشاشة والعنوان وأول كلمة من سعود فوق حافّتها. */
  useEffect(() => {
    field.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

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

  /* لا يُنقل إلى واتساب إلا ما قاله الزائر فعلاً. */
  function waHref() {
    const said = msgs.filter((m) => m.role === "user").map((m) => m.content.trim()).filter(Boolean);
    if (!said.length) return `https://wa.me/${WHATSAPP}`;
    const head = lang === "ar" ? "محادثة من موقع لواء كونسبت:" : "From the Liwa Concept site:";
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent([head, ...said].join("\n"))}`;
  }

  return (
    <div className="saudx">
      <div className="saudx-log" ref={log} role="log" aria-live="polite" aria-label={t.name}>
        <p className="saudx-msg is-bot">{t.welcome}</p>

        {msgs.map((m, i) => (
          <p key={i} className={"saudx-msg " + (m.role === "user" ? "is-me" : "is-bot")}>
            {m.content}
          </p>
        ))}

        {busy && !msgs.at(-1)?.content ? (
          <p className="saudx-typing" aria-label={t.typing}>
            <i /><i /><i />
          </p>
        ) : null}

        {note ? <p className="saudx-note">{note}</p> : null}
        {capped ? <p className="saudx-note">{t.capped}</p> : null}
      </div>

      {!msgs.length ? (
        <div className="saudx-chips" role="group" aria-label={t.chipsLabel}>
          {t.chips.map((c) => (
            <button key={c} type="button" onClick={() => send(c)}>
              {c}
            </button>
          ))}
        </div>
      ) : null}

      {/* الشعاع يلفّ المؤلِّف وحده: هو بؤرة الشاشة، وما عداه يسكن.
          theme="light" لأن الصفحة فاتحة، وgold لأنه لون لواء لا قوس قزح. */}
      <BorderBeam
        size="md"
        theme="light"
        colorVariant="gold"
        active={!still && !capped}
        glowSize={1.3}
        brightness={2.1}
        saturation={1.7}
        strength={1}
        className="saudx-beam"
      >
        <form
          className="saudx-form"
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
        >
          <label className="sr-only" htmlFor="saudx-input">
            {t.placeholder}
          </label>
          <textarea
            id="saudx-input"
            ref={field}
            className="saudx-field"
            rows={1}
            value={draft}
            maxLength={MAX_CHARS}
            disabled={capped}
            placeholder={t.placeholder}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(draft);
              }
            }}
          />
          <button type="submit" className="saudx-send" disabled={busy || capped || !draft.trim()}>
            <span className="sr-only">{t.send}</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </BorderBeam>

      <p className="saudx-hint">
        {lang === "ar" ? (
          <>
            للإرسال اضغط <bdi>Enter</bdi>، ولسطر جديد اضغط <bdi>Shift</bdi> مع{" "}
            <bdi>Enter</bdi>.
          </>
        ) : (
          <>
            Press <bdi>Enter</bdi> to send, <bdi>Shift</bdi> and <bdi>Enter</bdi> for a new line.
          </>
        )}
      </p>

      <div className="saudx-after">
        <a className="btn btn-accent" href={waHref()} target="_blank" rel="noopener">
          {t.wa}
        </a>
        <Link className="btn btn-ghost" href={lang === "ar" ? "/liwa-study" : "/en/liwa-study"}>
          {t.study}
        </Link>
      </div>

      <p className="saudx-fine">{t.disclaimer}</p>
      <p className="saudx-fine">{t.privacy}</p>
    </div>
  );
}
