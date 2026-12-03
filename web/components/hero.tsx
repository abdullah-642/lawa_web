
/**
 * The hero's scrim is not decoration: it is what guarantees the text's
 * contrast over media whose frames are not known in advance.
 * Measured over four backdrops including a blown-white frame:
 * H1 15.09–19.13 · sub 15.09–19.13 · hint 10.95–13.60 · nav pill 6.07–16.00.
 */
/* الحدّان بالنسبة لا بالعرض: لوح رقمي بالطول نسبته 0.70 وهاتف 0.46،
   فالعرض وحده لا يفرّق بينهما. أوّل تطابق يفوز، فيُرتَّب الأضيق أوّلاً. */
const SOURCES = [
  { media: "(max-aspect-ratio: 5/9)", key: "ph", widths: [640, 900, 1290, 1600] },
  { media: "(max-aspect-ratio: 1/1)", key: "tab", widths: [900, 1400, 1800] },
  { media: null, key: "land", widths: [1280, 1760, 2400] },
] as const;

export function Hero({
  kicker,
  lines,
  sub,
  primary,
  secondary,
  posterAlt,
  mediaNote,
}: {
  kicker: string;
  lines: string[];
  sub: string;
  primary: { href: string; label: React.ReactNode };
  /* ReactNode لا string: التسمية الثانية تحمل «Ai» لاتينية داخل نص عربي،
     وعزلها بـ bdi يمنع خوارزمية الاتجاهين من قذفها إلى طرف السطر. */
  secondary: { href: string; label: React.ReactNode };
  posterAlt: string;
  mediaNote?: string;
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        {/* إخراج فنّي، لا قصّ: كانت نسخة واحدة عريضة (16:9) تُقصّ على
            الجوّال واللوح فيضيع العلمان وطرفا الاستقبال. الآن ثلاث
            لقطات من المشهد نفسه، كلٌّ مؤلَّفة لنسبتها، ويختار المتصفّح
            واحدةً — لا ثلاثاً — قبل أن يبدأ التحميل. وAVIF أوّلاً:
            الجوّال ينزّل 86KB حيث كان ينزّل 296KB لصورة مقصوصة. */}
        <picture>
          {SOURCES.map(({ media, key, widths }) =>
            (["avif", "webp"] as const).map((type) => (
              <source
                key={`${key}-${type}`}
                {...(media ? { media } : {})}
                type={`image/${type}`}
                sizes="100vw"
                srcSet={widths
                  .map((w) => `/hero/reception-${key}-${w}.${type} ${w}w`)
                  .join(", ")}
              />
            )),
          )}
          <img
            src="/hero/reception-land-2400.jpg"
            alt={posterAlt}
            width={2400}
            height={1357}
            className="hero-img"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="hero-scrim" aria-hidden="true" />
      </div>

      <div className="shell hero-body">
        <p className="hero-kicker">{kicker}</p>

        <h1 id="hero-title" className="hero-title">
          {lines.map((l, i) => (
            <span className="hero-line" style={{ "--i": i } as React.CSSProperties} key={l}>
              {l}
            </span>
          ))}
        </h1>

        <p className="hero-sub">{sub}</p>

        <div className="hero-actions">
          <a href={primary.href} className="btn btn-accent btn-lg">
            {primary.label}
          </a>
          <a href={secondary.href} className="btn btn-ghost-media btn-lg">
            {secondary.label}
          </a>
        </div>
      </div>

      {mediaNote ? <p className="media-note">{mediaNote}</p> : null}
    </section>
  );
}
