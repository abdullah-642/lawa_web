import Image from "next/image";
import { GALLERY } from "@/lib/content";

export function Gallery() {
  return (
    <section className="section gallery" id="work" aria-labelledby="gal-t">
      <div className="shell">
        <header className="sec-head reveal">
          <h2 id="gal-t">{GALLERY.title}</h2>
          <p>{GALLERY.lead}</p>
        </header>

        {GALLERY.groups.map((g) => (
          <article key={g.name} className="gal-group">
            <header className="gal-head reveal">
              <h3>{"latin" in g && g.latin ? <bdi className="latin">{g.name}</bdi> : g.name}</h3>
            </header>

            <ul className="gal-grid">
              {(g.items as readonly { img: string; alt: string }[]).slice(0, 3).map((it, i) => (
                <li key={it.img} className="reveal" style={{ "--i": i % 4 } as React.CSSProperties}>
                  <figure className="shot">
                    <Image
                      src={`/projects/${it.img}-1600.jpg`}
                      alt={it.alt}
                      width={1200}
                      height={1600}
                      sizes="(max-width: 48rem) 92vw, (max-width: 64rem) 46vw, 31vw"
                      loading="lazy"
                    />
                  </figure>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
