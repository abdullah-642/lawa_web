import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ServiceBody } from "@/components/prose";
import { Portfolio } from "@/components/sections/portfolio";
import { ConsultCta } from "@/components/consult-cta";
import { page, body, servicePaths } from "@/lib/pages";
import { portfolioFor } from "@/lib/portfolio";
import { metaFrom } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return servicePaths.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`services/${slug}.html`);
  return p ? metaFrom(p) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = page(`services/${slug}.html`);
  const b = body(`services/${slug}.html`);
  if (!p || !b) notFound();

  const shots = portfolioFor(slug);

  return (
    <PageShell
      p={p}
      action={<ConsultCta subject={p.h1} />}
      crumbs={[
        { href: "/", label: "الرئيسية" },
        { href: "/services/spa", label: "الخدمات" },
        { href: `/services/${slug}`, label: p.h1 },
      ]}
    >
      <Portfolio shots={shots} />
      <ServiceBody b={b} subject={p.h1} />
    </PageShell>
  );
}
