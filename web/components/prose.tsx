import Link from "next/link";
import { Rich } from "./rich";
import { clean } from "@/lib/pages";
import { ConsultCta } from "./consult-cta";
import { CeoByline } from "./ceo-byline";
import type { Body, RelatedGroup, ArticleRelated, Faq } from "@/lib/pages";

function FaqList({ items, title, en = false }: { items: Faq[]; title?: string; en?: boolean }) {
  if (!items.length) return null;
  return (
    <section className="section band" aria-labelledby="faq-h">
      <div className="shell">
        <h2 id="faq-h" className="prose-h2 reveal">
          {title || (en ? "Frequently asked" : "أسئلة شائعة")}
        </h2>
        <dl className="faq reveal">
          {items.map((f, i) => (
            <div key={i} className="faq-row">
              <dt>{f.q}</dt>
              {/* a <dl> may wrap pairs in <div>, but the answer must be a <dd> */}
              <Rich as="dd" html={f.a} />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ServiceBody({ b, en = false, subject }: { b: Body; en?: boolean; subject?: string }) {
  const related = (b.related ?? []) as RelatedGroup[];
  return (
    <>
      {b.intro?.length ? (
        <section className="section prose-intro">
          <div className="shell">
            {b.intro.map((p, i) => (
              <Rich key={i} html={p} className="lead reveal" />
            ))}
          </div>
        </section>
      ) : null}

      {b.blocks?.length ? (
        <section className="section">
          <div className="shell prose-blocks">
            {b.blocks.map((blk, i) => (
              <article key={i} className="prose-block reveal">
                <h2 className="prose-h2">{blk.title}</h2>
                {blk.features.length ? (
                  <ul className="ticks">
                    {blk.features.map((f, j) => (
                      <li key={j}>
                        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <path d="M5 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {blk.paras.map((p, j) => (
                  <Rich key={j} html={p} />
                ))}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {b.why?.length ? (
        <section className="section band" aria-labelledby="why-h">
          <div className="shell">
            <h2 id="why-h" className="prose-h2 reveal">
              {b.whyTitle}
            </h2>
            <ul className="why-grid">
              {b.why.map((w, i) => (
                <li key={i} className="why-card reveal" style={{ "--i": i } as React.CSSProperties}>
                  <h3>{w.title}</h3>
                  {w.paras.map((p, j) => (
                    <Rich key={j} html={p} />
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <FaqList items={b.faq ?? []} title={b.faqTitle} en={en} />

      {b.cta?.title ? (
        <section className="section prose-cta">
          <div className="shell">
            <h2 className="prose-h2 reveal">{b.cta.title}</h2>
            {b.cta.paras.map((p, i) => (
              <Rich key={i} html={p} className="reveal" />
            ))}
            <div className="reveal">
              <ConsultCta subject={subject} lang={en ? "en" : "ar"} />
            </div>
          </div>
        </section>
      ) : null}

      {related.map((g, i) => (
        <section key={i} className="section band" aria-labelledby={`rel-${i}`}>
          <div className="shell">
            <h2 id={`rel-${i}`} className="prose-h2 reveal">
              {g.title}
            </h2>
            <ul className="rel-grid">
              {g.links.map((l, j) => (
                <li key={j} className="reveal" style={{ "--i": j % 4 } as React.CSSProperties}>
                  <Link href={clean(l.href)} className="rel-card">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}

export function ArticleBody({ b, en = false, subject }: { b: Body; en?: boolean; subject?: string }) {
  const related = (b.related ?? []) as ArticleRelated[];
  return (
    <>
      <div className="shell article">
        {b.intro?.map((p, i) => (
          <Rich key={i} html={p} className={i === 0 ? "lead reveal" : "reveal"} />
        ))}

        {/* A heading with nothing under it is a promise the page does not keep:
            55 Arabic articles carry an empty «السعر والاستشارة» section, left
            behind when the price figures were taken out. Nothing is lost by not
            drawing it — the section holds no prose and no list — and the day the
            copy is written the heading returns on its own. */}
        {b.sections?.filter((s) => s.paras.length || s.items.length).map((s, i) => (
          <section key={i} className="art-sec reveal">
            <h2 className="prose-h2">{s.title}</h2>
            {s.paras.map((p, j) => (
              <Rich key={j} html={p} />
            ))}
            {s.items.length ? (
              <ul className="bullets">
                {s.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        {b.notice?.length ? (
          <aside className="notice reveal">
            {b.notice.map((p, i) => (
              <Rich key={i} html={p} />
            ))}
          </aside>
        ) : null}

        {b.tags?.length ? (
          <ul className="tags reveal" aria-label={en ? "Tags" : "الوسوم"}>
            {b.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : null}

        {/* من يقف خلف ما تقرأ. يظهر في كل مقالة، في اللغتين. */}
        <CeoByline en={en} />
      </div>

      <FaqList items={b.faq ?? []} en={en} />

      {b.cta?.title ? (
        <section className="section prose-cta">
          <div className="shell">
            <h2 className="prose-h2 reveal">{b.cta.title}</h2>
            {b.cta.paras.map((p, i) => (
              <Rich key={i} html={p} className="reveal" />
            ))}
            <div className="reveal">
              <ConsultCta subject={subject} lang={en ? "en" : "ar"} />
            </div>
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section className="section band" aria-labelledby="art-rel">
          <div className="shell">
            <h2 id="art-rel" className="prose-h2 reveal">
              {en ? "Related reading" : "مقالات قد تهمك"}
            </h2>
            <ul className="rel-grid">
              {related.map((r, i) => (
                <li key={i} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                  <Link href={clean(r.href)} className="rel-card">
                    {r.cat ? <span className="rel-cat">{r.cat}</span> : null}
                    <span>{r.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
