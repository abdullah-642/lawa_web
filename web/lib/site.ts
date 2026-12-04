export const SITE = "https://www.liwa1.com";
export const WHATSAPP = "966544668836";

/* ── رسالة الواتساب الموحَّدة ───────────────────────────────────
   كان كل زرّ واتساب في الموقع يكتب رسالته بنفسه: القرص العائم
   يفتح محادثة فارغة، وزرّ الخدمة يكتب «أرغب باستشارة مجانية
   بخصوص…»، والنموذج يكتب ترويسة أخرى. فصار للرسالة مصدر واحد:
   من يفتح المحادثة من أيّ موضع في الموقع يبدؤها بالسلام ثمّ
   بطلبه، وما يضيفه الزرّ من سياق يأتي بعده لا قبله. */
export const WA_HELLO_AR = "السلام عليكم، أرغب في استشارة";
export const WA_HELLO_EN = "Hello, I would like a consultation";

/**
 * رابط واتساب واحد لكل الموقع. `extra` سياق اختياري يُلحق بعد
 * التحيّة في سطر جديد — اسم الصفحة، أو حقول النموذج، أو ما قاله
 * الزائر لسعود — فلا تفقد المحادثة التحيّة ولا السياق.
 */
export function waLink(lang: "ar" | "en" = "ar", extra?: string | string[]) {
  const hello = lang === "en" ? WA_HELLO_EN : WA_HELLO_AR;
  const tail = (Array.isArray(extra) ? extra : extra ? [extra] : []).filter(Boolean);
  const text = [hello, ...tail].join("\n");
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

/** The brand's own facts. Nothing here is inferred. */
export const BRAND = {
  nameAr: "لواء كونسبت",
  nameEn: "Liwa Concept Design",
  foundedAr: "منذ 2017",
  cityAr: "الرياض، المملكة العربية السعودية",
  cityEn: "Riyadh, Saudi Arabia",
  groupAr: "مجموعة غرين زون",
  groupEn: "Green Zone Group",
  phone: "0544668836",
  phoneIntl: "+966 54 466 8836",
  email: "info@liwa1.com",
  /** the commercial registration number, as the owner gave it */
  cr: "7049989481",
} as const;

/** Only accounts that exist. Nothing here was guessed. */
export const SOCIAL = [
  { key: "instagram", label: "إنستقرام", labelEn: "Instagram", handle: "@liwa.ksa", href: "https://www.instagram.com/liwa.ksa" },
    /* الواتساب وحده لا يحمل رابطاً ثابتاً: رسالته تتبع لغة الصفحة،
     فيُبنى رابطه عند العرض بـ waLink(lang). وكان ثابتاً بالعربية،
     فكان تذييل الصفحات الإنجليزية يفتح محادثة بتحيّة عربية. */
  { key: "whatsapp", label: "واتساب", labelEn: "WhatsApp", handle: "0544668836", href: null },
] as const;
