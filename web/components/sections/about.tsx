import { ABOUT } from "@/lib/content";

/**
 * Who we are, beside a studio photograph.
 *
 * Two labelled statements, both the client's own words: the blurb and the
 * mission. The photograph is a studio interior and sits outside the portfolio
 * set, so nothing here reads as a delivered project.
 */
export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-t">
      <div className="shell about-grid">
        <figure className="about-media reveal">
          {/* نفس سبب شريط المقالات: الصورة لا تمرّ بـnext/image، فكانت
              تُقدَّم JPEG وحدها — 123KB على الحاسوب و299KB على اللوح. */}
          <picture>
            {(["avif", "webp"] as const).map((t) => (
              <source
                key={t}
                type={`image/${t}`}
                sizes="(max-width: 64rem) 92vw, 46vw"
                srcSet={`${ABOUT.photo.src}-960.${t} 960w, ${ABOUT.photo.src}-1600.${t} 1600w`}
              />
            ))}
            <img
              src={`${ABOUT.photo.src}-1600.jpg`}
              srcSet={`${ABOUT.photo.src}-960.jpg 960w, ${ABOUT.photo.src}-1600.jpg 1600w`}
              sizes="(max-width: 64rem) 92vw, 46vw"
              alt={ABOUT.photo.alt}
              width={1600}
              height={905}
              loading="lazy"
              decoding="async"
              className="about-img"
            />
          </picture>
        </figure>

        <div className="about-text">
          <h2 id="about-t" className="sec-kicker reveal">{ABOUT.title}</h2>
          <p className="about-lead reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {ABOUT.body}
          </p>

          <div className="about-mission reveal" style={{ "--i": 2 } as React.CSSProperties}>
            <h3 className="sec-kicker">{ABOUT.missionTitle}</h3>
            <p>{ABOUT.mission}</p>
          </div>

          <dl className="facts reveal" style={{ "--i": 3 } as React.CSSProperties}>
            {ABOUT.facts.map((f) => (
              <div key={f.k} className="fact">
                <dt>{f.k}</dt>
                <dd>{"latin" in f && f.latin ? <bdi className="latin">{f.v}</bdi> : f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
