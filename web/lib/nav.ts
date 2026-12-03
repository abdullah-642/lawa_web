export const NAV_AR = [
  { href: "/services/spa", label: "سبا" },
  { href: "/services/restaurants", label: "المحلات والمطاعم" },
  { href: "/services/offices", label: "المكاتب الإدارية" },
  { href: "/services/residential", label: "السكني" },
  { href: "/blog", label: "المدونة" },
  { href: "/liwa-study", label: "دراسة فورية" },
  /* الوحيد المُعلَّم في الشريط: صفحة جديدة لا يعرفها أحد بعد،
     ولا تُشبه بقيّة العناوين — هذه خدمة تُجرَّب لا قسم يُتصفَّح.
     اللون والخطّ تحتها هما ما يقولان ذلك دون كلمة زائدة. */
  { href: "/saud", label: "تحدّث مع سعود", feature: true },
];

export const FOOT_AR = [
  {
    title: "التخصصات",
    links: [
      { href: "/services/spa", label: "سبا" },
      { href: "/services/restaurants", label: "المحلات والمطاعم" },
      { href: "/services/offices", label: "المكاتب الإدارية" },
      { href: "/services/residential", label: "السكني" },
    ],
  },
  {
    title: "الشركة",
    links: [
      { href: "/liwa-study", label: "دراسة لواء الفورية" },
      { href: "/saud", label: "تحدّث مع سعود" },
      { href: "/services/areas", label: "مناطق الخدمة" },
      { href: "/blog", label: "المدونة" },
      { href: "/en", label: "English" },
    ],
  },
];

export const NAV_EN = [
  { href: "/en/services/spa", label: "Spa" },
  { href: "/en/services/restaurants", label: "Retail & F&B" },
  { href: "/en/services/offices", label: "Offices" },
  { href: "/en/services/residential", label: "Residential" },
  { href: "/en/liwa-study", label: "Instant study" },
  { href: "/en/saud", label: "Chat with Saud", feature: true },
];

export const FOOT_EN = [
  {
    title: "Disciplines",
    links: [
      { href: "/en/services/spa", label: "Spa" },
      { href: "/en/services/restaurants", label: "Retail & F&B" },
      { href: "/en/services/offices", label: "Offices" },
      { href: "/en/services/residential", label: "Residential" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/", label: "العربية" },
      { href: "/en/blog", label: "Journal" },
      { href: "/en/liwa-study", label: "Instant study" },
      { href: "/en/saud", label: "Chat with Saud" },
    ],
  },
];
