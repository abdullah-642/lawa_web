import { SITE, BRAND } from "@/lib/site";

/* ══════════════════════════════════════════════════════════════════
   الأشخاص المُعلَنون في الموقع.

   لا يُكتب هنا إلا ما أكّده العميل: الاسم، والمنصب، والجهتان اللتان
   يقودهما، والصورة التي أرسلها. لا سيرة ولا سنوات ولا شهادات ولا
   أرقام — ما ينقص يُطلب منه، ولا يُخترع.

   الكيان واحد في الموقع كلّه بالمعرّف «#ceo»، كما أنّ المنشأة واحدة
   بالمعرّف «#business»، فلا تتكرّر الهويّة بين صفحة وأخرى.
   ══════════════════════════════════════════════════════════════════ */

export const CEO = {
  id: `${SITE}/#ceo`,
  nameAr: "أحمد ربيع الكندي",
  nameEn: "Ahmed Rabie Alkindi",
  roleAr: "الرئيس التنفيذي",
  roleEn: "Chief Executive Officer",
  /** الجهتان اللتان يقودهما، كما ذكرهما العميل. */
  ofAr: `${BRAND.nameAr} و${BRAND.groupAr}`,
  ofEn: `${BRAND.nameEn} and Green Zone`,
  photo: "/team/ahmed-alkindi-900.jpg",
  photoWidth: 900,
  photoHeight: 1600,
  altAr: "أحمد ربيع الكندي، الرئيس التنفيذي للواء كونسبت وغرين زون",
  altEn: "Ahmed Rabie Alkindi, Chief Executive Officer of Liwa Concept Design and Green Zone",
  pathAr: "/about/ceo",
  pathEn: "/en/about/ceo",
} as const;

/** رابط غرين زون، كما أعطاه العميل. */
export const GREEN_ZONE_URL = "https://green-zone1.com";

const BUSINESS = `${SITE}/#business`;

/**
 * الشخص ككيان: اسمه ومنصبه وصورته، ونسبته إلى المنشأة وإلى المجموعة.
 * `worksFor` تحمل جهتين لأنّ المنصب نفسه يشمل الاثنتين.
 */
export function personLd(lang: "ar" | "en") {
  const ar = lang === "ar";
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": CEO.id,
    name: ar ? CEO.nameAr : CEO.nameEn,
    alternateName: ar ? CEO.nameEn : CEO.nameAr,
    jobTitle: ar ? CEO.roleAr : CEO.roleEn,
    image: `${SITE}${CEO.photo}`,
    url: `${SITE}${ar ? CEO.pathAr : CEO.pathEn}`,
    worksFor: [
      { "@id": BUSINESS },
      {
        "@type": "Organization",
        name: ar ? BRAND.groupAr : BRAND.groupEn,
        url: GREEN_ZONE_URL,
      },
    ],
    knowsLanguage: ["ar", "en"],
  });
}

/**
 * يُلحق بكل مقالة.
 *
 * المقالة من تحرير الاستوديو لا من قلم شخص واحد، فالمؤلّف هو المنشأة
 * و`editor` هو الرئيس التنفيذي — وهذا ما يُذكر في الصفحة نصّاً أيضاً:
 * «إشراف تحريري»، لا «بقلم». لا يُنسب إلى أحد ما لم يكتبه.
 *
 * ويُصدَر الشخص مرجعاً بالمعرّف لا نسخةً كاملة، فالكيان مُعرَّف مرّة
 * واحدة في صفحته.
 */
export function articleBylineLd(path: string, headline: string, lang: "ar" | "en") {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE}${path}#article`,
    headline,
    inLanguage: lang === "ar" ? "ar-SA" : "en-US",
    mainEntityOfPage: `${SITE}${path}`,
    author: { "@id": BUSINESS },
    editor: { "@id": CEO.id },
    publisher: { "@id": BUSINESS },
  });
}
