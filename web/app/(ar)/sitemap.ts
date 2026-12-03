import type { MetadataRoute } from "next";
import entries from "@/content/sitemap.json";
import { SITE } from "@/lib/site";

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
     صفحة «دراسة لواء الفورية» بنسختيها. لم يُمسّ أي سطر قائم. */
  for (const path of ["/liwa-study", "/en/liwa-study"]) {
    rows.push({
      url: `${SITE}${path}`,
      lastModified: new Date().toISOString().slice(0, 10),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: { ar: `${SITE}/liwa-study`, en: `${SITE}/en/liwa-study` },
      },
    });
  }

  return rows;
}
