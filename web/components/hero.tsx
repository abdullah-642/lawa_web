import Image from "next/image";

/**
 * The hero's scrim is not decoration: it is what guarantees the text's
 * contrast over media whose frames are not known in advance.
 * Measured over four backdrops including a blown-white frame:
 * H1 15.09–19.13 · sub 15.09–19.13 · hint 10.95–13.60 · nav pill 6.07–16.00.
 */
export function Hero({
  kicker,
  lines,
  sub,
  primary,
  secondary,
  poster,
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
  poster: string;
  posterAlt: string;
  mediaNote?: string;
}) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media">
        <Image
          src={poster}
          alt={posterAlt}
          fill
          priority
          sizes="100vw"
          className="hero-img"
        />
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
