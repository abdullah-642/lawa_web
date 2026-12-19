import { SITE, BRAND } from "@/lib/site";

/* ══════════════════════════════════════════════════════════════════
   بيانات منظَّمة للصفحات التي لم تحمل أياً منها.

   قياس على بناء 2026-12-05: الصفحات العربية تُصدر عشر كتل في
   الرئيسية وستاً في صفحة خدمة، أمّا /en و/en/blog و/saud و/en/saud
   فتُصدر صفراً — وكلّها قابلة للفهرسة (لا noindex فيها). فالجانب
   الإنجليزي كان غائباً عن البيانات المنظَّمة غياباً كاملاً.

   ولا يُعاد تعريف المنشأة هنا: الرئيسية العربية تحمل
   InteriorDesignBusiness بالمعرّف «#business»، فتُشير هذه الكتل
   إليه بالمعرّف نفسه بدل أن تُنشئ منشأةً ثانية تنافسه — كيانٌ واحد
   في الموقع كلّه، وصفحاتٌ تنتسب إليه.
   ══════════════════════════════════════════════════════════════════ */

const BUSINESS = `${SITE}/#business`;
const WEBSITE = `${SITE}/#website`;

type PageLd = {
  path: string;
  name: string;
  description: string;
  lang: "ar" | "en";
  type?: "WebPage" | "Blog" | "CollectionPage";
};

/** كتلة الصفحة نفسها: اسمها ووصفها ولغتها، ونسبتها إلى الموقع والمنشأة. */
export function pageLd({ path, name, description, lang, type = "WebPage" }: PageLd) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${SITE}${path}#webpage`,
    url: `${SITE}${path}`,
    name,
    description,
    inLanguage: lang === "ar" ? "ar-SA" : "en-US",
    isPartOf: { "@id": WEBSITE },
    about: { "@id": BUSINESS },
    publisher: { "@id": BUSINESS },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE}/brand/og-liwa.jpg`,
    },
  });
}

/** مسار التنقّل، بالصيغة التي تستعملها الصفحات العربية نفسها. */
export function crumbLd(items: { path: string; name: string }[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE}${it.path}`,
    })),
  });
}

/** الموقع ككيان، بالإنجليزية: الرئيسية العربية تُصدر نظيره بالعربية. */
export function siteLd(lang: "ar" | "en") {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE,
    url: `${SITE}/`,
    name: BRAND.nameEn,
    inLanguage: lang === "ar" ? "ar-SA" : "en-US",
    publisher: { "@id": BUSINESS },
  });
}

/* ══════════════════════════════════════════════════════════════════
   تأريض الكيان (entity grounding).

   محرّكات الذكاء الاصطناعي، وجوجل معها، لا تكتفي بما يقوله الموقع عن
   نفسه: تتحقّق منه بمطابقته على حسابات ومواقع أخرى تعود إليه. الخاصّية
   التي تصل بينها هي sameAs، ولم تكن على الموقع أصلاً.

   والكتلة لا تُعيد تعريف المنشأة: تحمل معرّفها نفسه «#business»، فتندمج
   بها في الرسم البياني بدل أن تنافسها — ولذلك لم يُمسّ أيّ JSON-LD قائم.

   ولا يُذكر هنا إلا ما هو مكتوب على الموقع: حساب إنستقرام المنشور،
   وموقع المجموعة الذي أكّده صاحب الموقع، ورئيسها التنفيذي. لا حسابات
   أخرى ولا أرقام ولا تقييمات.
   ══════════════════════════════════════════════════════════════════ */
export function entityLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@id": BUSINESS,
    url: `${SITE}/`,
    sameAs: [
      "https://www.instagram.com/liwa.ksa",
      "https://green-zone1.com",
    ],
    parentOrganization: {
      "@type": "Organization",
      name: "Green Zone Group",
      alternateName: "مجموعة غرين زون",
      url: "https://green-zone1.com",
    },
    employee: { "@id": `${SITE}/#ceo` },
    knowsLanguage: ["ar", "en"],
  });
}
