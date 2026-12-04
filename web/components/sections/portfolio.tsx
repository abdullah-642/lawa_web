import Image from "next/image";

type Shot = { img: string; alt: string };

/** A file of delivered work for this discipline. Real photographs only. */
export function Portfolio({ shots, title }: { shots: Shot[]; title?: string }) {
  if (!shots.length) return null;

  return (
    <section className="section band portfolio" aria-labelledby="pf-t">
      <div className="shell">
        <header className="sec-head reveal">
          <h2 id="pf-t">{title || "من أعمالنا المنفَّذة"}</h2>
          <p>صور من مواقع سلّمها فريق لواء.</p>
        </header>

        <ul className="gal-grid">
          {shots.map((s, i) => (
            <li key={s.img} className="reveal" style={{ "--i": i % 3 } as React.CSSProperties}>
              <figure className="shot">
                <Image
                  src={`/projects/${s.img}-1600.jpg`}
                  alt={s.alt}
                  width={1200}
                  height={1600}
                  sizes="(max-width: 48rem) 92vw, (max-width: 64rem) 46vw, 31vw"
                  /* الأولى وحدها: قياساً على 1440×844 أعلاها 707px،
                     أي داخل الطيّة على شاشة محمولة. وبقيّة الشبكة
                     تحتها فتبقى مؤجَّلة. */
                  loading={i === 0 ? "eager" : "lazy"}
                  {...(i === 0 ? { fetchPriority: "high" as const } : null)}
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
