import Image from "next/image";
import Link from "next/link";
import { EXPERTISE } from "@/lib/content";

export function Expertise() {
  return (
    <section className="section band expertise" id="expertise" aria-labelledby="exp-t">
      <div className="shell">
        <header className="sec-head reveal">
          <h2 id="exp-t">{EXPERTISE.title}</h2>
          <p>{EXPERTISE.lead}</p>
        </header>

        <ul className="exp-grid">
          {EXPERTISE.items.map((it, i) => (
            <li key={it.href} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              <Link href={it.href} className={"exp-card" + (it.img ? "" : " is-textonly")}>
                {/* no photograph yet for this discipline, so the card carries
                    no empty frame — it becomes a text card instead */}
                {it.img ? (
                  <span className="exp-shot">
                    <Image
                      src={it.img}
                      alt={it.alt}
                      width={1200}
                      height={1600}
                      sizes="(max-width: 48rem) 92vw, (max-width: 64rem) 46vw, 24vw"
                    />
                  </span>
                ) : null}
                <span className="exp-body">
                  <span className="exp-title">{it.title}</span>
                  <span className="exp-text">{it.body}</span>
                  <span className="exp-cta">
                    {EXPERTISE.cta}
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
