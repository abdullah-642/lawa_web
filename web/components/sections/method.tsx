import { METHOD } from "@/lib/content";

/** Four cards, not a four-column table: the same content, a third of the text
    on screen, and each stage arrives as the section passes. */
export function Method() {
  return (
    <section className="section method" id="method" aria-labelledby="met-t">
      <div className="shell">
        <header className="sec-head reveal">
          <h2 id="met-t">{METHOD.title}</h2>
          <p>{METHOD.lead}</p>
        </header>

        <ol className="stages" data-steps>
          <span className="steps-rule" aria-hidden="true" />
          {METHOD.rows.map(([n, name, doing, gets], i) => (
            <li key={n} className="stage" style={{ "--i": i } as React.CSSProperties}>
              <bdi className="latin stage-n" aria-hidden="true">
                {n}
              </bdi>
              <h3 className="stage-name">{name}</h3>
              <p className="stage-doing">{doing}</p>
              <p className="stage-gets">
                <span className="sr-only">{METHOD.head[3]}: </span>
                {gets}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
