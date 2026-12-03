import Image from "next/image";
import { CLIENTS } from "@/lib/content";

/**
 * The clients' own marks, drifting past. The numbered register that used to
 * sit beneath repeated the same twelve names and has been removed.
 */
export function Clients() {
  const row = [...CLIENTS.items, ...CLIENTS.items];

  return (
    <section className="section band clients" id="clients" aria-labelledby="cli-t">
      <div className="shell">
        <header className="sec-head reveal">
          <h2 id="cli-t">{CLIENTS.title}</h2>
        </header>
      </div>

      <div className="marquee" tabIndex={0} role="group" aria-label={CLIENTS.title}>
        <ul className="marquee-track">
          {row.map((c, i) => (
            <li key={`${c.file}-${i}`} aria-hidden={i >= CLIENTS.items.length}>
              <figure className="client">
                <span className="client-mark">
                  <Image
                    src={`/clients/${c.file}.jpg`}
                    alt={`شعار ${c.name}`}
                    width={420}
                    height={420}
                    sizes="96px"
                    /* Not lazy. The track drifts, so at any moment two marks sit
                       outside the strip's own box and never intersect the
                       viewport — a lazy image there is asked to load by an event
                       that never fires, and MNAYA and Otoño stayed blank. The
                       whole row is fourteen marks at 96px; loading them costs
                       less than the bug. */
                    loading="eager"
                  />
                </span>
                <figcaption>
                  {"latin" in c && c.latin ? <bdi className="latin">{c.name}</bdi> : c.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}
