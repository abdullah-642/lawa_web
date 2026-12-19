import type { MetadataRoute } from "next";
import entries from "@/content/sitemap.json";
import { SITE } from "@/lib/site";
import arNewPages from "@/content/ar-new.pages.json";
import enNewPages from "@/content/en-new.pages.json";
import deepPages from "@/content/deep.pages.json";

type Entry = {
  loc: string;
  lastmod: string | null;
  changefreq: string | null;
  priority: string | null;
  alternates: [string, string][];
};

/** The published sitemap, carried across unchanged apart from the suffix.
    /en is added because it is the one page the migration creates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const rows = (entries as unknown as Entry[]).map((e) => ({
    url: e.loc,
    ...(e.lastmod ? { lastModified: e.lastmod } : {}),
    ...(e.changefreq ? { changeFrequency: e.changefreq as "weekly" | "monthly" } : {}),
    ...(e.priority ? { priority: Number(e.priority) } : {}),
    ...(e.alternates.length
      ? { alternates: { languages: Object.fromEntries(e.alternates) } }
      : {}),
  }));

  rows.push({
    url: `${SITE}/en`,
    lastModified: new Date().toISOString().slice(0, 10),
    changeFrequency: "monthly",
    priority: 0.9,
    alternates: { languages: { ar: `${SITE}/`, en: `${SITE}/en` } },
  });

  /* السطران الوحيدان المضافان إلى الخريطة المنشورة، بإذن صريح:
     صفحة «تحدّث مع سعود» بنسختيها. حلّت مكان سطري «دراسة لواء
     الفورية» حين حُذفت الأداة، فلا تُعلن الخريطة مساراً لا يوجد.
     لم يُمسّ أي سطر قائم. */
  /* صفحة الأسئلة الشائعة الجامعة بنسختيها، وهي جديدة. */
  for (const path of ["/faq", "/en/faq"]) {
    rows.push({
      url: `${SITE}${path}`,
      lastModified: new Date().toISOString().slice(0, 10),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: { ar: `${SITE}/faq`, en: `${SITE}/en/faq` },
      },
    });
  }

  /* صفحة الرئيس التنفيذي بنسختيها، وهي جديدة كذلك. */
  for (const path of ["/about/ceo", "/en/about/ceo"]) {
    rows.push({
      url: `${SITE}${path}`,
      lastModified: new Date().toISOString().slice(0, 10),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: { ar: `${SITE}/about/ceo`, en: `${SITE}/en/about/ceo` },
      },
    });
  }

  for (const path of ["/saud", "/en/saud"]) {
    rows.push({
      url: `${SITE}${path}`,
      lastModified: new Date().toISOString().slice(0, 10),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: { ar: `${SITE}/saud`, en: `${SITE}/en/saud` },
      },
    });
  }

  /* ── المقالات الجديدة ─────────────────────────────────────────
     الخريطة المنشورة ملفّ ساكن، فلا تعرف شيئاً عن ٥٠٠ مقالة وُلدت
     بعدها. وبلا هذه الحلقة تبقى كلّها خارج الخريطة: مبنيّةً ومربوطةً
     من الفهرس، لكن لا تُعلنها الخريطة ولا تاريخَ تعديلها.

     ويُقرأ تاريخ كلٍّ منها من بيانات الصفحة نفسها لا من يوم البناء،
     فإعادة نشر الموقع لا تدّعي أنّ كل مقالة تغيّرت اليوم. والاقتران
     يُعلن للمائتَين اللتين لهما توأم إنجليزي، والمائة الباقية عربية
     وحدها فلا تدّعي اقتراناً لا وجود له. */
  const enSlugs = new Set(
    (enNewPages as { route: string }[]).map((p) => p.route.replace("/en/blog/", ""))
  );
  const dateOf = (p: { jsonld: string[] }) =>
    (p.jsonld[0]?.match(/"datePublished":"(\d{4}-\d{2}-\d{2})"/) ?? [])[1];

  for (const p of arNewPages as unknown as { route: string; jsonld: string[] }[]) {
    const slug = p.route.replace("/blog/", "");
    const twin = enSlugs.has(slug);
    rows.push({
      url: `${SITE}${p.route}`,
      ...(dateOf(p) ? { lastModified: dateOf(p)! } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(twin
        ? {
            alternates: {
              languages: { ar: `${SITE}/blog/${slug}`, en: `${SITE}/en/blog/${slug}` },
            },
          }
        : {}),
    });
  }

  for (const p of enNewPages as unknown as { route: string; jsonld: string[] }[]) {
    const slug = p.route.replace("/en/blog/", "");
    rows.push({
      url: `${SITE}${p.route}`,
      ...(dateOf(p) ? { lastModified: dateOf(p)! } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages: { ar: `${SITE}/blog/${slug}`, en: `${SITE}/en/blog/${slug}` } },
    });
  }

  /* العشرون المكتوبة يدوياً. الاقتران يُعلن لمن له توأم فقط، وهو
     مقروء من hreflang الصفحة نفسها لا مفترَض. */
  for (const p of deepPages as unknown as { route: string; jsonld: string[]; hreflang: [string, string][] }[]) {
    const langs = Object.fromEntries(p.hreflang.filter(([k]) => k !== "x-default"));
    rows.push({
      url: `${SITE}${p.route}`,
      ...(dateOf(p) ? { lastModified: dateOf(p)! } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.75,
      ...(Object.keys(langs).length ? { alternates: { languages: langs } } : {}),
    });
  }

  return rows;
}
