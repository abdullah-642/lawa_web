"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/content";
import { WHATSAPP } from "@/lib/site";

/**
 * The form posts nowhere. It composes a WhatsApp message and opens it, so
 * the visitor sees exactly what is sent. Fields left empty are dropped from
 * the message rather than sent as a blank line or guessed at.
 */
export function Contact() {
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    const parts = [
      ["الاسم", get("name")],
      ["الجوال", get("phone")],
      ["البريد", get("email")],
      ["نوع المشروع", get("kind")],
      ["التفاصيل", get("details")],
    ].filter(([, v]) => v);

    if (!parts.length) return;

    const text = ["طلب من موقع لواء كونسبت", ...parts.map(([k, v]) => `${k}: ${v}`)].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  }

  const { fields, kinds } = CONTACT;

  return (
    <section className="section contact" id="contact" aria-labelledby="con-t">
      <div className="shell contact-grid">
        <div className="contact-aside">
          <header className="sec-head reveal">
            <h2 id="con-t">{CONTACT.title}</h2>
            <p>{CONTACT.lead}</p>
          </header>

          <dl className="channels reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {CONTACT.channels.map((c) => (
              <div key={c.k} className="channel">
                <dt>{c.k}</dt>
                <dd>
                  {"href" in c && c.href ? (
                    <a href={c.href} rel="noopener">
                      <bdi className="latin">{c.v}</bdi>
                    </a>
                  ) : (
                    c.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form className="form reveal" onSubmit={submit} noValidate style={{ "--i": 1 } as React.CSSProperties}>
          <div className="field">
            <label htmlFor="f-name">{fields.name}</label>
            <input id="f-name" name="name" type="text" autoComplete="name" required />
          </div>

          <div className="field">
            <label htmlFor="f-phone">{fields.phone}</label>
            <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required />
          </div>

          <div className="field">
            <label htmlFor="f-email">{fields.email}</label>
            <input id="f-email" name="email" type="email" autoComplete="email" dir="ltr" />
          </div>

          <div className="field">
            <label htmlFor="f-kind">{fields.kind}</label>
            <select id="f-kind" name="kind" defaultValue="">
              <option value="" disabled>
                {fields.kindPlaceholder}
              </option>
              {kinds.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div className="field field-wide">
            <label htmlFor="f-details">{fields.details}</label>
            <textarea id="f-details" name="details" rows={4} />
          </div>

          <div className="field-wide form-foot">
            <button type="submit" className="btn btn-accent btn-lg">
              {CONTACT.submit}
            </button>
            <p className="form-note">{CONTACT.note}</p>
            <p className="form-live" role="status" aria-live="polite">
              {sent ? "فُتحت نافذة واتساب برسالتك." : ""}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
