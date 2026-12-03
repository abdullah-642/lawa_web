import { REGISTER } from "@/lib/content";

const LATIN = /^[\x00-\x7FÀ-ɏ\s&.'-]+$/;

export function Register() {
  return (
    <section className="section register" id="register" aria-labelledby="reg-t">
      <div className="shell">
        <header className="sec-head reveal">
          <h2 id="reg-t">{REGISTER.title}</h2>
          <p>{REGISTER.lead}</p>
        </header>

        {/* قابل للتمرير أفقياً، فيستقبل التركيز ليمرّره المستخدم
            بلوحة المفاتيح لا بالفأرة وحدها. */}
        <div className="table-wrap" tabIndex={0} role="group" aria-label={REGISTER.title}>
          <table className="ledger">
            <caption className="sr-only">{REGISTER.caption}</caption>
            <thead>
              <tr>
                {REGISTER.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REGISTER.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">
                    <bdi className="latin">{r[0]}</bdi>
                  </th>
                  {/* the cell keeps its RTL direction; only the name is isolated */}
                  <td className="led-name">
                    {LATIN.test(r[1]) ? <bdi className="latin">{r[1]}</bdi> : r[1]}
                  </td>
                  <td>{r[2]}</td>
                  <td>{r[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
