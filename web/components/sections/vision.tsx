import { VISION } from "@/lib/content";

export function Vision() {
  return (
    <section className="band-deep vision" aria-labelledby="vision-t">
      <div className="shell">
        <h2 id="vision-t" className="sec-kicker reveal">{VISION.title}</h2>
        <blockquote className="reveal" style={{ "--i": 1 } as React.CSSProperties}>
          <p>{VISION.quote}</p>
          <footer>{VISION.by}</footer>
        </blockquote>
      </div>
    </section>
  );
}
