export const SITE = "https://www.liwa1.com";
export const WHATSAPP = "966544668836";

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
  { key: "whatsapp", label: "واتساب", labelEn: "WhatsApp", handle: "0544668836", href: `https://wa.me/${WHATSAPP}` },
] as const;
