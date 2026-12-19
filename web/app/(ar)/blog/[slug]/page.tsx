import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ArticleBody } from "@/components/prose";
import { OfficeBanner } from "@/components/office-banner";
import { page, body, articlePaths } from "@/lib/pages";
import { metaFrom } from "@/lib/meta";
import { articleBylineLd, personLd } from "@/lib/people";

export const dynamicParams = false;

export function generateStaticParams() {
  return articlePaths.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`blog/${slug}.html`);
  return p ? metaFrom(p) : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`blog/${slug}.html`);
  const b = body(`blog/${slug}.html`);
  if (!p || !b) notFound();

  return (
    <PageShell
      p={p}
      crumbs={[
        { href: "/", label: "الرئيسية" },
        { href: "/blog", label: "المدونة" },
        { href: `/blog/${slug}`, label: p.h1 },
      ]}
      /* يُضاف ولا يُبدّل: المقالة ككيان، ومن يُشرف عليها. */
      extraLd={[articleBylineLd(`/blog/${slug}`, p.h1, "ar"), personLd("ar")]}
    >
      <OfficeBanner slug={slug} />
      <ArticleBody b={b} subject={p.h1} />
    </PageShell>
  );
}
