import Link from "next/link";
import blogJson from "@/content/blog.json";
import newBlogJson from "@/content/ar-new.index.json";
import deepBlogJson from "@/content/deep.index.json";
import { PageShell } from "@/components/page-shell";
import { articlePaths, page, clean } from "@/lib/pages";
import { metaFrom } from "@/lib/meta";

type Card = { href: string; title: string; cat: string; excerpt: string; meta: string };
type Section = { title: string; lead: string; cards: Card[] };
/* أقسام المدوّنة المنقولة كما هي، ثمّ أقسام المقالات الجديدة
   بعدها: لا سطر من الأقسام القائمة يُمسّ، والجديد يُضاف في ذيلها. */
const SECTIONS = [
  ...(blogJson as unknown as Section[]),
  ...(newBlogJson as unknown as Section[]),
  ...(deepBlogJson as unknown as Section[]),
];

export async function generateMetadata() {
  const p = page("blog.html");
  return p ? metaFrom(p) : {};
}

/* العدد يُشتقّ من المقالات المبنيّة فعلاً، لا من رقم مكتوب بيد.
   أي مقالة تُضاف إلى content/pages.json تدخل articlePaths، فيتحرّك
   الرقم من تلقائه في البناء التالي — ولا يمكن أن يَعِد برقم لا يقابله
   مقال موجود. والعدّ عربي سليم: المفرد والمثنّى وجمع القلّة والكثرة. */
function counted(n: number) {
  if (n === 1) return "مقالة واحدة منشورة";
  if (n === 2) return "مقالتان منشورتان";
  if (n <= 10) return `${n} مقالات منشورة`;
  return `${n} مقالة منشورة`;
}

export default function BlogIndex() {
  const p = page("blog.html")!;
  return (
    <PageShell
      p={p}
      kicker={counted(articlePaths.length)}
      crumbs={[{ href: "/", label: "الرئيسية" }, { href: "/blog", label: "المدونة" }]}
    >
      {SECTIONS.map((s, i) => (
        <section key={i} className={"section" + (i % 2 ? " band" : "")} aria-labelledby={`bs-${i}`}>
          <div className="shell">
            <header className="sec-head reveal">
              <h2 id={`bs-${i}`}>{s.title}</h2>
              {s.lead ? <p>{s.lead}</p> : null}
            </header>

            <ul className="post-grid">
              {s.cards.map((c, j) => (
                <li key={c.href} className="reveal" style={{ "--i": j % 3 } as React.CSSProperties}>
                  <Link href={clean(c.href)} className="post-card">
                    {c.cat ? <span className="post-cat">{c.cat}</span> : null}
                    <h3 className="post-title">{c.title}</h3>
                    {c.excerpt ? <p className="post-excerpt">{c.excerpt}</p> : null}
                    {c.meta ? <span className="post-meta">{c.meta}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </PageShell>
  );
}
