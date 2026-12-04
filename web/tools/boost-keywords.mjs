/* ══════════════════════════════════════════════════════════════
   تقوية الكلمات المفتاحية للصفحات القائمة.

   يُشغَّل: node tools/boost-keywords.mjs
   ويعدّل حقل `keywords` وحده في:
     content/pages.json
     content/en-services.pages.json
     content/en-blog.pages.json

   ولا يمسّ title ولا description ولا canonical ولا hreflang ولا
   jsonld ولا h1 في أي صفحة: قفل الـSEO قائم على هذه الحقول، وحقل
   الكلمات المفتاحية هو الوحيد الذي طُلب تحسينه.

   ملاحظة تُقال صريحة: وسم `keywords` لا يرفع ترتيباً في جوجل منذ
   سنوات — تقرأه بعض المحرّكات الأخرى وأدوات الفهرسة الداخلية. ولهذا
   لا يُعتمد عليه وحده: قوّة الكلمة الحقيقية في العنوان والعناوين
   الفرعية ومتن الصفحة والروابط الداخلية، وهي التي تحملها المقالات
   الجديدة في ar-new/en-new بأسماء المدن والخدمات صراحةً.
   ══════════════════════════════════════════════════════════════ */

import { readFileSync, writeFileSync } from "node:fs";

const FOCUS_AR = ["الرياض", "الدمام", "الخبر", "الجبيل", "الأحساء", "جدة"];
const WIDE_AR = ["المملكة العربية السعودية", "المنطقة الشرقية", "منطقة مكة المكرمة", "منطقة الرياض"];
const FOCUS_EN = ["Riyadh", "Dammam", "Khobar", "Jubail", "Al Ahsa", "Jeddah"];

/* عائلة الصفحة تُستنتج من عنوانها ومسارها، ولكل عائلة عنقود كلمات
   يُستخدم به الناس بحثهم فعلاً: «تنفيذ»، و«مقاول»، و«شركة»،
   و«أفضل»، و«أسعار» — ثم المدينة. */
const FAMILIES_AR = [
  { test: /نيل سبا|\bnail\b/i, head: "نيل سبا", kw: ["تصميم نيل سبا", "تنفيذ نيل سبا", "ديكور نيل سبا"] },
  { test: /كهف ملح|كهوف الملح|\bsalt\b/i, head: "كهف ملح", kw: ["تنفيذ كهف ملح", "تصميم غرفة ملح", "كهف ملح علاجي"] },
  { test: /غرفة ثلج|غرف الثلج|ice[- ]?room/i, head: "غرفة ثلج", kw: ["تنفيذ غرفة ثلج", "تصميم غرفة ثلج"] },
  { test: /ساونا|\bsauna\b/i, head: "ساونا", kw: ["تنفيذ ساونا", "تصميم غرفة ساونا"] },
  { test: /بخار|\bsteam\b/i, head: "غرفة بخار", kw: ["تنفيذ غرفة بخار", "تصميم غرفة بخار"] },
  { test: /جاكوزي|\bjacuzzi\b/i, head: "جاكوزي", kw: ["تنفيذ جاكوزي", "تصميم جاكوزي"] },
  { test: /صالون نسائي|صالونات نسائية|صالون/i, head: "صالون", kw: ["تصميم صالون نسائي", "تنفيذ صالون نسائي", "ديكور صالون"] },
  { test: /سبا|\bspa\b/i, head: "سبا", kw: ["تصميم سبا", "تنفيذ سبا", "مقاول سبا", "ديكور سبا"] },
  { test: /مكتب|مكاتب|\boffices?\b/i, head: "مكاتب إدارية", kw: ["تصميم مكاتب إدارية", "تنفيذ مكاتب", "ديكور مكتب"] },
  { test: /عياد|\bclinics?\b/i, head: "عيادات", kw: ["تصميم عيادات", "تنفيذ عيادة"] },
  { test: /مطعم|مطاعم|\brestaurants?\b/i, head: "مطاعم", kw: ["تصميم مطاعم", "تنفيذ مطعم", "ديكور مطعم"] },
  { test: /كافيه|كوفي|\bcafe\b/i, head: "كافيه", kw: ["تصميم كافيه", "تنفيذ كوفي شوب"] },
  { test: /فندق|فندقية|\bhotel/i, head: "شقق فندقية", kw: ["تصميم شقق فندقية", "تنفيذ فندق"] },
  { test: /فيلا|فلل|سكني|\bvilla|residential/i, head: "تشطيب فلل", kw: ["تصميم داخلي فيلا", "تنفيذ تشطيب فيلا", "ديكور فلل"] },
  { test: /مجلس|مجالس|\bmajlis\b/i, head: "مجالس", kw: ["تصميم مجلس", "تنفيذ مجلس"] },
  { test: /قاعة|مناسبات|\bhall\b|wedding/i, head: "قاعات مناسبات", kw: ["تصميم قاعة مناسبات", "تنفيذ قاعة أفراح"] },
  { test: /معرض|متجر|\bretail\b|showroom/i, head: "معارض تجارية", kw: ["تصميم معارض تجارية", "تنفيذ معرض"] },
  { test: /نادي|رياضي|\bgym\b|fitness/i, head: "نوادي رياضية", kw: ["تصميم نادي رياضي", "تنفيذ صالة رياضية"] },
  { test: /حضانة|روضة|\bnursery\b/i, head: "حضانات", kw: ["تصميم حضانة أطفال", "تنفيذ روضة"] },
  { test: /مغسلة|مغاسل|\blaundry\b/i, head: "مغاسل", kw: ["تصميم مغسلة", "تنفيذ مغسلة"] },
  { test: /صيدلية|\bpharmacy\b/i, head: "صيدليات", kw: ["تصميم صيدلية", "تنفيذ صيدلية"] },
];

const FAMILIES_EN = [
  { test: /\bnail\b/i, head: "nail spa", kw: ["nail spa design", "nail spa fit-out"] },
  { test: /\bsalt\b/i, head: "salt cave", kw: ["salt cave fit-out", "salt room design"] },
  { test: /ice[- ]?room/i, head: "ice room", kw: ["ice room fit-out", "ice room design"] },
  { test: /\bsauna\b/i, head: "sauna", kw: ["sauna fit-out", "sauna design"] },
  { test: /\bsteam\b/i, head: "steam room", kw: ["steam room fit-out", "steam room design"] },
  { test: /\bjacuzzi\b/i, head: "jacuzzi", kw: ["jacuzzi installation", "jacuzzi design"] },
  { test: /\bsalon\b|\bbarber\b/i, head: "salon", kw: ["salon design", "salon fit-out", "beauty salon interior"] },
  { test: /\bspa\b/i, head: "spa", kw: ["spa design", "spa fit-out", "spa contractor"] },
  { test: /\boffices?\b|workplace/i, head: "office fit-out", kw: ["office design", "office fit-out", "workplace interior"] },
  { test: /\bclinics?\b|dental/i, head: "clinic fit-out", kw: ["clinic design", "clinic fit-out"] },
  { test: /\brestaurants?\b/i, head: "restaurant fit-out", kw: ["restaurant design", "restaurant fit-out"] },
  { test: /\bcafe\b|coffee/i, head: "cafe fit-out", kw: ["cafe design", "coffee shop fit-out"] },
  { test: /\bhotel|hospitality/i, head: "hotel fit-out", kw: ["hotel apartment design", "hospitality interior"] },
  { test: /\bvilla|residential/i, head: "villa fit-out", kw: ["villa interior design", "villa fit-out"] },
  { test: /\bmajlis\b/i, head: "majlis", kw: ["majlis design", "majlis fit-out"] },
  { test: /\bhall\b|wedding|banquet/i, head: "event hall", kw: ["event hall design", "wedding hall fit-out"] },
  { test: /\bretail\b|showroom|\bstore\b/i, head: "retail fit-out", kw: ["retail design", "showroom fit-out"] },
  { test: /\bgym\b|fitness/i, head: "gym fit-out", kw: ["gym design", "fitness centre fit-out"] },
  { test: /\bnursery\b|kindergarten/i, head: "nursery fit-out", kw: ["nursery design", "kindergarten fit-out"] },
  { test: /\blaundry\b/i, head: "laundry fit-out", kw: ["laundry design", "laundry fit-out"] },
  { test: /\bpharmacy\b/i, head: "pharmacy fit-out", kw: ["pharmacy design", "pharmacy fit-out"] },
];

const BASE_AR = [
  "لواء كونسبت",
  "شركة تصميم داخلي الرياض",
  "شركة تشطيب ومقاولات الرياض",
  "تصميم داخلي السعودية",
];
const BASE_EN = [
  "Liwa Concept Design",
  "interior design company Riyadh",
  "fit-out contractor Saudi Arabia",
];

/* حدٌّ معقول: الحقل مُعلِن لا مكنسة. وما كان في الصفحة أصلاً لا
   يُقصّ أبداً حتى لو تجاوز الحدّ وحده — الحدّ يحكم الإضافة فقط. */
const MAX = 440;

function boost(p, lang) {
  /* العائلة تُستنتج من العنوان و h1 والمقطع الأخير من المسار وحدها.
     وكانت تُقرأ من الكلمات القديمة، فصفحة «سبا» التي تذكر «كهف ملح»
     في كلماتها كانت تُصنَّف كهفَ ملح. وكانت تُقرأ من المسار كاملاً،
     فكلمة services تحمل «ice» داخلها — serv-ice-s — فكانت كل صفحة
     خدمة تُصنَّف «غرفة ثلج». ولهذا حدود الكلمات في كل نمط أدناه. */
  const seg = p.path.replace(/\.html$/, "").split("/").pop();
  const hay = `${p.title} ${p.h1 ?? ""} ${seg}`;
  const fams = lang === "ar" ? FAMILIES_AR : FAMILIES_EN;
  const fam = fams.find((f) => f.test.test(hay));
  const old = (p.keywords ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const added = [];
  if (fam) {
    const cities = lang === "ar" ? FOCUS_AR : FOCUS_EN;
    for (const city of cities) {
      added.push(lang === "ar" ? `${fam.kw[0]} ${city}` : `${fam.kw[0]} ${city}`);
      added.push(lang === "ar" ? `مقاول ${fam.head} ${city}` : `${fam.head} contractor ${city}`);
    }
    if (lang === "ar") {
      for (const wide of WIDE_AR) added.push(`${fam.head} ${wide}`);
      added.push(`أفضل شركة ${fam.head} في السعودية`, `أسعار ${fam.head}`, ...fam.kw);
    } else {
      added.push(`${fam.head} Saudi Arabia`, `${fam.head} Eastern Province`, ...fam.kw);
    }
  }
  for (const b of lang === "ar" ? BASE_AR : BASE_EN) added.push(b);

  /* القديم أولاً كاملاً فلا يُفقد ما كان يُستهدف، ثم الجديد ما دام
     تحت الحدّ. والحدّ يحكم الإضافة وحدها: لو كان القديم أطول منه
     بقي كما هو ولم يُضَف إليه شيء. */
  const seen = new Set();
  const keep = [];
  for (const k of old) {
    const key = k.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    keep.push(k);
  }
  let out = keep.join(", ");
  let addedCount = 0;
  for (const k of added) {
    const key = k.toLowerCase();
    if (seen.has(key)) continue;
    const next = out ? `${out}, ${k}` : k;
    if (next.length > MAX) continue;
    seen.add(key);
    out = next;
    addedCount++;
  }
  return { keywords: out, matched: Boolean(fam), added: addedCount, kept: keep.length };
}

const FILES = [
  ["content/pages.json", "ar"],
  ["content/en-services.pages.json", "en"],
  ["content/en-blog.pages.json", "en"],
];

let touched = 0;
let unmatched = 0;
let grown = 0;
for (const [file, lang] of FILES) {
  const url = new URL(`../${file}`, import.meta.url);
  const pages = JSON.parse(readFileSync(url, "utf8"));
  const before = JSON.stringify(pages.map(({ keywords, ...rest }) => rest));
  for (const p of pages) {
    const { keywords, matched, added } = boost(p, lang);
    if (!matched) unmatched++;
    if (keywords !== p.keywords) touched++;
    grown += added;
    p.keywords = keywords;
  }
  /* الحارس: لا يجوز أن يتغيّر أي حقل آخر. */
  const after = JSON.stringify(pages.map(({ keywords, ...rest }) => rest));
  if (before !== after) throw new Error(`حقل غير الكلمات المفتاحية تغيّر في ${file}`);
  writeFileSync(url, JSON.stringify(pages, null, 1) + "\n", "utf8");
  console.log(`${file}: ${pages.length} صفحة`);
}
console.log(`عُدّلت كلمات ${touched} صفحة · أُضيفت ${grown} كلمة · بلا عائلة مطابقة: ${unmatched}`);
