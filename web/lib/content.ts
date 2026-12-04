import { waLink } from "./site";
/* Every string here was moved from the live site. Nothing is invented:
   no metric, no testimonial, no award, no staff name, no project that
   is not already published on liwa1.com. */

export const ABOUT = {
  title: "نبذة عنّا",
  /* the client's own wording, unchanged */
  body: "لواء كونسبت — علامة تجارية متخصصة ضمن مجموعة غرين زون، تُقدّم التصميم الداخلي والتنفيذ للمشاريع التجارية والسكنية في السعودية منذ عام 2017.",
  missionTitle: "رسالتنا",
  mission: "المكان الاستثنائي لا يُقاس بجمالياته فحسب، بل بدقّة هندسته وإحكام تنفيذه والاهتمام بكل تفصيلة.",
  /* a studio interior, not a delivered project: the alt claims nothing */
  photo: {
    src: "/office/studio-floor",
    alt: "مساحة عمل بطاولات خشبية وإضاءة خطّية ولوحات مواد على الجدار",
  },
  facts: [
    { k: "في السوق منذ", v: "2017", latin: true },
    { k: "الكيان", v: "مجموعة غرين زون" },
    { k: "المقر", v: "الرياض" },
    { k: "نطاق العمل", v: "تصميم وتنفيذ وإشراف" },
  ],
} as const;

export const EXPERTISE = {
  title: "أربعة أنواع من المساحات نُتقنها",
  lead: "لكل نوع اشتراطاته ومواده وتراخيصه.",
  cta: "استكشف الخدمة",
  items: [
    {
      href: "/services/spa",
      title: "مشاريع سبا",
      body: "حمّامات مغربية، غرف بخار، كهوف ملح وغرف ثلج.",
      img: "/projects/spa-hammam-room-1600.jpg",
      alt: "غرفة حمّام مغربي منفَّذة بكسوة حجرية ومقاعد مدفّأة",
      real: true,
    },
    {
      href: "/services/restaurants",
      title: "المحلات والمطاعم",
      body: "مساحات تُجسّد هوية العلامة في تجربة الزائر.",
      img: "/projects/retail-store-main-1600.jpg",
      alt: "صالة محل تجاري منفَّذة بنجارة مخصّصة وإضاءة موجَّهة",
      real: true,
    },
    {
      href: "/services/offices",
      title: "المساحات الإدارية",
      body: "مكاتب تنفيذية ومقرات شركات، كفاءة ورُقي.",
      img: "/projects/lobah-boardroom-1600.jpg",
      alt: "غرفة اجتماعات بجدران زجاجية وكسوة خشبية وإضاءة خطّية، من مقر Lobah",
      real: true,
    },
    {
      href: "/services/residential",
      title: "المساحات السكنية",
      body: "فلل وقصور بلمسات تعكس ذوق المالك.",
      img: null,
      alt: "",
      real: false,
    },
  ],
} as const;

export const METHOD = {
  title: "من الفكرة حتى تسليم المفتاح",
  lead: "أربع مراحل، لكل واحدة مخرجات يستلمها العميل.",
  caption: "جدول مراحل المشروع ومخرجاتها",
  head: ["المرحلة", "الاسم", "ما نقوم به", "ما يستلمه العميل"],
  rows: [
    ["01", "الاستكشاف", "جلسات لفهم النشاط والجمهور.", "محضر المتطلبات"],
    ["02", "التصور", "صياغة الرؤية البصرية للمكان.", "لوحات المفهوم"],
    ["03", "التصميم الفني", "الرسومات التنفيذية والمواصفات.", "حزمة الرسومات"],
    ["04", "التنفيذ والإشراف", "متابعة ميدانية حتى التسليم.", "تسليم المفتاح"],
  ],
} as const;

export const VISION = {
  title: "رؤيتنا",
  quote: "أن نكون الوجهة الأولى في السعودية لمن يطلب إبداعاً في التصميم وإتقاناً في التنفيذ.",
  by: "لواء كونسبت",
} as const;

/** 14 logos, all supplied by the client. No logo here was drawn or generated. */
export const CLIENTS = {
  title: "عملائنا",
  items: [
    { file: "alleanza", name: "Alleanza Salon", latin: true },
    { file: "mantra-spa", name: "Mantra Spa & Beauty", latin: true },
    { file: "hamam-alhana", name: "حمام الهنا" },
    { file: "spa-alhana", name: "سبا الهنا" },
    { file: "oh-my-nails", name: "Oh My Nails", latin: true },
    { file: "krasota", name: "Krasota Nail Salon", latin: true },
    { file: "vida-salon", name: "Vida Salon", latin: true },
    { file: "rejuv", name: "Rejuv Beauty Salon", latin: true },
    { file: "december-salon", name: "December Salon", latin: true },
    { file: "kedhab", name: "خضاب" },
    { file: "flex-gym", name: "Flex", latin: true },
    { file: "lobah", name: "Lobah Game Company", latin: true },
    { file: "mnaya", name: "MNAYA", latin: true },
    { file: "otono", name: "Otoño", latin: true },
  ],
} as const;

/** Kept as the record of delivered projects. Not rendered on the home page:
    the client asked for the numbered table to go, and the logo strip above
    already names the same twelve. */
export const REGISTER = {
  title: "سجل المشاريع المسلَّمة",
  lead: "مشاريع سلّمناها، باسم أصحابها.",
  caption: "سجل مشاريع لواء كونسبت المسلَّمة",
  /* index 4 on every row is the type in English: one register, two pages */
  head: ["رقم", "المشروع", "النوع", "الموقع"],
  rows: [
    ["01", "Alleanza Salon", "صالون نسائي", "الرياض", "Women's salon"],
    ["02", "Mantra Spa & Beauty", "سبا وتجميل", "الرياض", "Spa and beauty"],
    ["03", "حمام الهنا", "حمام مغربي", "الرياض", "Moroccan bath"],
    ["04", "سبا الهنا", "سبا", "الرياض", "Spa"],
    ["05", "Oh My Nails", "نيل سبا", "الرياض", "Nail spa"],
    ["06", "Krasota Nail Salon", "نيل سبا", "الرياض", "Nail spa"],
    ["07", "Vida Salon", "صالون نسائي", "الرياض", "Women's salon"],
    ["08", "Rejuv Beauty Salon", "صالون نسائي", "الرياض", "Women's salon"],
    ["09", "December Salon", "صالون نسائي", "الرياض", "Women's salon"],
    ["10", "خضاب", "مركز تجميل", "الرياض", "Beauty centre"],
    ["11", "Flex", "نادٍ رياضي", "الرياض", "Gym"],
    ["12", "Lobah Game Company", "مقر شركة", "الرياض", "Company headquarters"],
  ],
} as const;

/** Photographs of delivered projects. Every frame here is a photograph the
    client supplied. Nothing under this heading is generated, and a client is
    named only where the client named it or their own signage is in the frame. */
export const GALLERY = {
  title: "نبذة عن أعمالنا",
  lead: "مشاريع صمّمها ونفّذها فريق لواء كونسبت في الرياض.",
  groups: [
    {
      name: "Lobah Game Company",
      latin: true,
      items: [
        { img: "lobah-reception", alt: "بهو استقبال بشعار Lobah على جدار حجري وواجهة زجاجية بارتفاع الدور", altEn: "A reception hall with the Lobah logo on a stone wall and a full-height glass facade" },
        { img: "lobah-neon-pod", alt: "مساحة عمل مفتوحة وكبينة زجاجية منحنية تحمل شعار نيون", altEn: "An open workspace with a curved glass pod carrying a neon logo" },
        { img: "lobah-boardroom", alt: "غرفة اجتماعات بجدران زجاجية وكسوة خشبية وإضاءة خطّية", altEn: "A meeting room with glass walls, timber cladding and linear lighting" },
        { img: "lobah-meeting-room", alt: "غرفة اجتماعات بطاولة طويلة ومقاعد جلدية وإطلالة زجاجية", altEn: "A meeting room with a long table, leather seating and a glazed outlook" },
        { img: "lobah-workstations", alt: "محطات عمل بسقف شرائحي متموّج وفواصل خشبية", altEn: "Workstations under a rippled slatted ceiling with timber dividers" },
        { img: "lobah-openplan", alt: "مساحة مفتوحة واسعة بسقف شرائحي وإضاءة مخفية", altEn: "A wide open-plan floor with a slatted ceiling and concealed lighting" },
        { img: "lobah-entry-lounge", alt: "مدخل داخلي بنباتات حيّة وإطلالة على مساحة العمل", altEn: "An internal entrance with live planting and a view onto the workspace" },
      ],
    },
    {
      name: "مشاريع سبا",
      items: [
        { img: "spa-hammam-room", alt: "غرفة حمّام مغربي بكسوة حجرية ومقاعد مدفّأة", altEn: "A Moroccan bath room in stone cladding with heated benches" },
        { img: "spa-entrance-arches", alt: "مدخل سبا بأقواس وقباب جصّية وإضاءة جدارية", altEn: "A spa entrance with plaster arches and domes and wall lighting" },
        { img: "spa-stone-basin", alt: "مغسلة حجرية منحوتة بخلفية جصّية", altEn: "A carved stone basin against a plaster backdrop" },
        { img: "spa-lounge-cabanas", alt: "صالة استرخاء بمقصورات ستائرية وأرضية حجرية", altEn: "A relaxation lounge with curtained cabanas and a stone floor" },
      ],
    },
    {
      name: "محل تجاري",
      items: [
        { img: "retail-store-main", alt: "صالة محل تجاري بنجارة مخصّصة وإضاءة موجَّهة", altEn: "A retail floor with bespoke joinery and directional lighting" },
        { img: "retail-store-joinery", alt: "وحدة نجارة منفَّذة بتفاصيل حوافّ وإضاءة مدمجة", altEn: "A delivered joinery unit with edge detailing and integrated lighting" },
      ],
    },
  ],
} as const;

export const CONTACT = {
  title: "احجز استشارتك المجانية الآن",
  lead: "شاركنا تفاصيل مشروعك، ويتواصل معك الفريق لدراستها.",
  channels: [
    { k: "واتساب", v: "0544668836", latin: true, href: waLink("ar") },
    { k: "البريد الإلكتروني", v: "info@liwa1.com", latin: true, href: "mailto:info@liwa1.com" },
    { k: "إنستقرام", v: "@liwa.ksa", latin: true, href: "https://instagram.com/liwa.ksa" },
    { k: "الموقع", v: "الرياض، السعودية" },
  ],
  fields: {
    name: "الاسم",
    phone: "الجوال",
    email: "البريد الإلكتروني",
    kind: "نوع المشروع",
    kindPlaceholder: "اختر نوع المشروع",
    details: "تفاصيل المشروع",
  },
  kinds: [
    "سبا",
    "صالون / تجميل",
    "مطعم / كافيه",
    "مكتب إداري",
    "سكني / فيلا",
    "فندقي",
    "أخرى",
  ],
  submit: "أرسل عبر واتساب",
  note: "يفتح الزر واتساب برسالتك جاهزة.",
} as const;
