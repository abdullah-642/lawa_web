/**
 * Which real photographs belong to which service page.
 * Every frame here is a photograph of a delivered project. A discipline with
 * no photograph yet shows none: no stand-in, and nothing generated is ever
 * placed under a heading that claims delivered work.
 */
type Shot = { img: string; alt: string };

const SPA: Shot[] = [
  { img: "spa-hammam-room", alt: "غرفة حمّام مغربي منفَّذة بكسوة حجرية ومقاعد مدفّأة" },
  { img: "spa-entrance-arches", alt: "مدخل سبا منفَّذ بأقواس وقباب جصّية وإضاءة جدارية" },
  { img: "spa-stone-basin", alt: "مغسلة حجرية منحوتة بخلفية جصّية" },
  { img: "spa-lounge-cabanas", alt: "صالة استرخاء بمقصورات ستائرية وأرضية حجرية" },
];

const RETAIL: Shot[] = [
  { img: "retail-store-main", alt: "صالة محل تجاري منفَّذة بنجارة مخصّصة وإضاءة موجَّهة" },
  { img: "retail-store-joinery", alt: "وحدة نجارة منفَّذة بتفاصيل حوافّ وإضاءة مدمجة" },
];

const OFFICE: Shot[] = [
  { img: "lobah-reception", alt: "بهو استقبال منفَّذ بشعار على جدار حجري وواجهة زجاجية بارتفاع الدور" },
  { img: "lobah-boardroom", alt: "غرفة اجتماعات بجدران زجاجية وكسوة خشبية وإضاءة خطّية" },
  { img: "lobah-neon-pod", alt: "مساحة عمل مفتوحة وكبينة زجاجية منحنية" },
  { img: "lobah-meeting-room", alt: "غرفة اجتماعات بطاولة طويلة ومقاعد جلدية وإطلالة زجاجية" },
  { img: "lobah-workstations", alt: "محطات عمل بسقف شرائحي متموّج وفواصل خشبية" },
  { img: "lobah-openplan", alt: "مساحة مفتوحة واسعة بسقف شرائحي وإضاءة مخفية" },
];

/** family stem -> the set it draws from */
const BY_FAMILY: Record<string, Shot[]> = {
  spa: SPA, sauna: SPA, "kahf-melh": SPA, "hammam-maghribi": SPA,
  "ghorfa-bukhar": SPA, "ghorf-masaj": SPA, "nail-spa": SPA,
  "markaz-tajmeel": SPA, "salon-nisai": SPA, "salon-rijali": SPA,

  mataem: RETAIL, cafes: RETAIL, mahalat: RETAIL, restaurants: RETAIL,

  makateb: OFFICE, "ghoraf-egtemaat": OFFICE, offices: OFFICE,

  // villas, palaces and majles: no photograph supplied yet
  flal: [], qosor: [], majles: [], residential: [],
};

const CITY = /-(riyadh|jeddah|dammam|khobar|makkah|madinah|ahsa|north|south|east|west)$/;

export function familyOf(slug: string) {
  return slug.replace(CITY, "");
}

export function portfolioFor(slug: string): Shot[] {
  return BY_FAMILY[familyOf(slug)] ?? [];
}
