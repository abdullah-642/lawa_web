/* ══════════════════════════════════════════════════════════════════
   دراسة لواء الفورية — ملف الإعدادات الوحيد.

   هذا هو الملف الذي يعدّله مهندس لواء. لا شيء في بقية الملفات
   يحتاج تعديلاً لتغيير التوزيع: النسب والمساحات المرجعية ومعاملات
   الفئة والحدود المنطقية كلها هنا.

   القاعدة الحاكمة: كل رقم هنا تقريبي لتقريب الصورة. لا أسعار،
   لا تكاليف، لا مدد تنفيذ — في أي مكان.
   ══════════════════════════════════════════════════════════════════ */

export type ProjectType = "spa-women" | "spa-men" | "salon" | "fnb" | "office";
export type Grade = "economy" | "mid" | "luxury";
export type CharacterKey = "dark-stone" | "warm-moroccan" | "calm-modern";
export type Lang = "ar" | "en";

/** نص بلغتين. كل ما يراه الزائر يمرّ من هنا. */
export type Bi = { ar: string; en: string };

/* ─── حدود المساحة ───────────────────────────────────────────── */
export const AREA = { min: 60, max: 1200, step: 10, preset: 250 } as const;

/* ─── المناطق الثابتة: نسب من المساحة المدخلة ─────────────────
   نسبة الاستقبال تتغيّر بحسب الفئة: الفخامة تُشترى مساحةً أولاً.
   الممرات تستقبل أي بقية بعد التدوير، فيبقى المجموع = المساحة تماماً. */
export const FIXED_ZONES: {
  key: string;
  label: Bi;
  /** نسبة ثابتة، أو نسبة لكل فئة */
  ratio: number | Record<Grade, number>;
  /** المنطقة التي تستقبل البقية بعد التدوير */
  absorbs?: boolean;
}[] = [
  {
    key: "reception",
    label: { ar: "الاستقبال والانتظار", en: "Reception & waiting" },
    ratio: { economy: 0.08, mid: 0.11, luxury: 0.15 },
  },
  {
    key: "circulation",
    label: { ar: "الممرات والحركة", en: "Circulation" },
    ratio: 0.13,
    absorbs: true,
  },
  {
    key: "services",
    label: { ar: "الخدمات والمخازن", en: "Services & storage" },
    ratio: 0.07,
  },
  {
    key: "restrooms",
    label: { ar: "دورات المياه والتغيير", en: "Restrooms & changing" },
    ratio: 0.07,
  },
];

/* ─── معاملات الفئة وحجم المشروع ──────────────────────────────
   معامل الفئة: الفئة الفاخرة تمنح الوحدة مساحة أكبر.
   معامل الحجم: المشروع الصغير يضغط وحداته، والكبير يوسّعها قليلاً. */
export const GRADE_FACTOR: Record<Grade, number> = {
  economy: 0.85,
  mid: 1,
  luxury: 1.25,
};

export function sizeFactor(area: number): number {
  if (area < 120) return 0.8;
  if (area < 300) return 0.95;
  if (area < 700) return 1.05;
  return 1.15;
}

/* ─── الخدمات ──────────────────────────────────────────────────
   kind: "single"   → وحدة واحدة بمساحة مرجعية
         "repeating" → عدد يتقاسم البقية بالأوزان، وله حدّ أقصى منطقي
   priority: الأصغر يُخصَّص أولاً عند ضيق المساحة. */
export type ServiceDef = {
  key: string;
  label: Bi;
  types: ProjectType[];
  kind: "single" | "repeating";
  /** المساحة المرجعية للوحدة الواحدة، م² */
  unit: number;
  priority: number;
  /** للمتكررة فقط */
  weight?: number;
  max?: number;
  /** تنبيه هندسي مبكّر يظهر عند اختيار الخدمة */
  note?: Bi;
};

export const SERVICES: ServiceDef[] = [
  /* سبا — نسائي ورجالي */
  {
    key: "hammam",
    label: { ar: "حمّام مغربي", en: "Moroccan hammam" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 18,
    priority: 2,
    note: {
      ar: "الحمّام المغربي رطوبة دائمة: يحتاج عزلاً مائياً مقلوباً وتصريفاً أرضياً وتهوية مستقلة.",
      en: "A hammam is permanent humidity: inverted waterproofing, floor drainage and independent ventilation.",
    },
  },
  {
    key: "steam",
    label: { ar: "غرفة بخار", en: "Steam room" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 9,
    priority: 3,
    note: {
      ar: "غرفة البخار تحتاج مولّد بخار بغرفة خدمة قريبة وسقفاً مائلاً لتصريف التكثّف.",
      en: "A steam room needs a generator in a nearby plant space and a sloped ceiling for condensate.",
    },
  },
  {
    key: "sauna",
    label: { ar: "ساونا", en: "Sauna" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 10,
    priority: 4,
    note: {
      ar: "الساونا حرارة جافة: تحتاج خشباً مناسباً وفصلاً حرارياً عن الغرف المجاورة.",
      en: "A sauna is dry heat: suitable timber and thermal separation from adjoining rooms.",
    },
  },
  {
    key: "jacuzzi",
    label: { ar: "جاكوزي", en: "Jacuzzi" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 16,
    priority: 5,
    note: {
      ar: "الجاكوزي حمل إنشائي ومنظومة معالجة مياه: يُراجع مع المهندس الإنشائي قبل التثبيت.",
      en: "A jacuzzi is a structural load plus water treatment: review with the structural engineer first.",
    },
  },
  {
    key: "salt-cave",
    label: { ar: "كهف ملح", en: "Salt cave" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 20,
    priority: 6,
    note: {
      ar: "كهف الملح يحتاج تحكّماً في الرطوبة وحماية للأسطح المعدنية من التآكل.",
      en: "A salt cave needs humidity control and corrosion protection for metal surfaces.",
    },
  },
  {
    key: "ice-room",
    label: { ar: "غرفة ثلج", en: "Ice room" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 8,
    priority: 7,
    note: {
      ar: "غرفة الثلج تحتاج وحدة تبريد وعزلاً حرارياً كاملاً وتصريفاً لمياه الذوبان.",
      en: "An ice room needs a chiller, full thermal insulation and melt-water drainage.",
    },
  },
  {
    key: "lounge",
    label: { ar: "صالة استرخاء", en: "Relaxation lounge" },
    types: ["spa-women", "spa-men"],
    kind: "single",
    unit: 26,
    priority: 1,
  },
  {
    key: "massage",
    label: { ar: "غرف مساج", en: "Massage rooms" },
    types: ["spa-women", "spa-men"],
    kind: "repeating",
    unit: 13,
    priority: 1,
    weight: 1,
    max: 14,
  },

  /* صالون تجميل */
  {
    key: "styling",
    label: { ar: "كراسي تصفيف", en: "Styling chairs" },
    types: ["salon"],
    kind: "repeating",
    unit: 5.5,
    priority: 1,
    weight: 2,
    max: 24,
  },
  {
    key: "wash",
    label: { ar: "وحدات غسيل", en: "Wash units" },
    types: ["salon"],
    kind: "repeating",
    unit: 4,
    priority: 2,
    weight: 1,
    max: 10,
    note: {
      ar: "وحدات الغسيل تحتاج تغذية وتصريفاً قريبين من الجدار الرطب.",
      en: "Wash units need supply and drainage close to the wet wall.",
    },
  },
  {
    key: "nails",
    label: { ar: "محطات أظافر", en: "Nail stations" },
    types: ["salon"],
    kind: "repeating",
    unit: 3.5,
    priority: 3,
    weight: 1,
    max: 12,
    note: {
      ar: "محطات الأظافر تحتاج شفطاً موضعياً للأبخرة.",
      en: "Nail stations need local fume extraction.",
    },
  },
  {
    key: "bride",
    label: { ar: "قسم العرائس", en: "Bridal suite" },
    types: ["salon"],
    kind: "single",
    unit: 22,
    priority: 4,
  },
  {
    key: "skin",
    label: { ar: "غرف عناية بالبشرة", en: "Skincare rooms" },
    types: ["salon"],
    kind: "repeating",
    unit: 11,
    priority: 5,
    weight: 1,
    max: 8,
  },

  /* مطعم أو كافيه */
  {
    key: "seats",
    label: { ar: "مقاعد الصالة", en: "Dining seats" },
    types: ["fnb"],
    kind: "repeating",
    unit: 1.6,
    priority: 1,
    weight: 3,
    max: 220,
  },
  {
    key: "kitchen",
    label: { ar: "مطبخ وتحضير", en: "Kitchen & prep" },
    types: ["fnb"],
    kind: "single",
    unit: 40,
    priority: 1,
    note: {
      ar: "المطبخ يحتاج شفطاً ومصيدة شحوم ومساراً منفصلاً للتوريد والنفايات.",
      en: "A kitchen needs extraction, a grease trap and a separate supply and waste route.",
    },
  },
  {
    key: "bar",
    label: { ar: "بار تقديم", en: "Service bar" },
    types: ["fnb"],
    kind: "single",
    unit: 14,
    priority: 2,
  },
  {
    key: "outdoor",
    label: { ar: "جلسات خارجية", en: "Outdoor seating" },
    types: ["fnb"],
    kind: "repeating",
    unit: 2.2,
    priority: 4,
    weight: 1,
    max: 80,
  },
  {
    key: "private-dining",
    label: { ar: "غرف خاصة", en: "Private rooms" },
    types: ["fnb"],
    kind: "repeating",
    unit: 20,
    priority: 3,
    weight: 1,
    max: 6,
  },

  /* مكتب إداري */
  {
    key: "desks",
    label: { ar: "محطات عمل", en: "Workstations" },
    types: ["office"],
    kind: "repeating",
    unit: 6,
    priority: 1,
    weight: 3,
    max: 160,
  },
  {
    key: "meeting",
    label: { ar: "غرف اجتماعات", en: "Meeting rooms" },
    types: ["office"],
    kind: "repeating",
    unit: 18,
    priority: 2,
    weight: 1,
    max: 10,
    note: {
      ar: "غرف الاجتماعات تحتاج عزلاً صوتياً فعلياً لا جداراً جبسياً مفرداً.",
      en: "Meeting rooms need real acoustic separation, not a single plasterboard wall.",
    },
  },
  {
    key: "exec",
    label: { ar: "مكاتب تنفيذية", en: "Executive offices" },
    types: ["office"],
    kind: "repeating",
    unit: 20,
    priority: 3,
    weight: 1,
    max: 8,
  },
  {
    key: "pantry",
    label: { ar: "بانتري", en: "Pantry" },
    types: ["office"],
    kind: "single",
    unit: 12,
    priority: 2,
  },
  {
    key: "focus",
    label: { ar: "غرف تركيز", en: "Focus rooms" },
    types: ["office"],
    kind: "repeating",
    unit: 5,
    priority: 4,
    weight: 1,
    max: 10,
  },
];

/* ─── المؤشّرات ────────────────────────────────────────────────
   الطاقة اليومية = مجموع (عدد الوحدة × دورانها اليومي).
   النطاق يُبنى بهامش band حول الرقم، لأن المخرج توقّعي لا نهائي. */
export const TURNOVER: Record<string, number> = {
  massage: 5,
  hammam: 6,
  lounge: 10,
  steam: 8,
  sauna: 8,
  jacuzzi: 6,
  "salt-cave": 6,
  "ice-room": 8,
  styling: 7,
  wash: 9,
  nails: 5,
  bride: 2,
  skin: 4,
  seats: 3.2,
  outdoor: 2.4,
  "private-dining": 2.5,
  bar: 8,
  desks: 1,
  meeting: 4,
  exec: 1,
  focus: 4,
  kitchen: 0,
  pantry: 0,
};

/** هامش النطاق حول كل مؤشّر: ±18%. */
export const BAND = 0.18;

/* ─── الطابع ───────────────────────────────────────────────────
   كل صورة هنا صورة فوتوغرافية حقيقية من ملفات المشروع. لا توليد. */
export const CHARACTERS: {
  key: CharacterKey;
  label: Bi;
  blurb: Bi;
  palette: { name: Bi; swatch: string }[];
  images: { src: string; alt: Bi }[];
}[] = [
  {
    key: "dark-stone",
    label: { ar: "حجر داكن", en: "Dark stone" },
    blurb: {
      ar: "سطوح حجرية غامقة وإضاءة نقطية منخفضة. الهدوء يأتي من الظل لا من اللون.",
      en: "Deep stone surfaces and low pinpoint light. The quiet comes from shadow, not colour.",
    },
    palette: [
      { name: { ar: "بازلت مطفأ", en: "Matte basalt" }, swatch: "#2A2724" },
      { name: { ar: "ترافرتين رمادي", en: "Grey travertine" }, swatch: "#8C8578" },
      { name: { ar: "جوز داكن", en: "Dark walnut" }, swatch: "#4A382A" },
      { name: { ar: "برونز مصقول", en: "Brushed bronze" }, swatch: "#B08A57" },
    ],
    images: [
      {
        src: "spa-stone-basin",
        alt: { ar: "مغسلة حجرية منحوتة بإضاءة جانبية خافتة", en: "A carved stone basin under low side light" },
      },
      {
        src: "spa-corridor-stars",
        alt: { ar: "ممر سبا بسقف مرصّع بنقاط ضوء", en: "A spa corridor with a pinpoint-lit ceiling" },
      },
    ],
  },
  {
    key: "warm-moroccan",
    label: { ar: "مغربي دافئ", en: "Warm Moroccan" },
    blurb: {
      ar: "جصّ مصقول وأقواس وزليج. حرفة ظاهرة، وحرارة في كل سطح.",
      en: "Polished tadelakt, arches and zellige. Visible craft, warmth in every surface.",
    },
    palette: [
      { name: { ar: "جصّ تادلاكت", en: "Tadelakt plaster" }, swatch: "#C8B49A" },
      { name: { ar: "طين محروق", en: "Burnt clay" }, swatch: "#9C5F3C" },
      { name: { ar: "زليج أخضر", en: "Green zellige" }, swatch: "#4F6B52" },
      { name: { ar: "نحاس مطروق", en: "Hammered brass" }, swatch: "#B08A57" },
    ],
    images: [
      {
        src: "spa-hammam-room",
        alt: { ar: "غرفة حمّام مغربي بجصّ مصقول ومقعد حجري", en: "A hammam room in polished plaster with a stone bench" },
      },
      {
        src: "spa-entrance-arches",
        alt: { ar: "مدخل بأقواس وقباب جصّية وإضاءة جدارية دافئة", en: "An arched entrance with plaster domes and warm wall light" },
      },
    ],
  },
  {
    key: "calm-modern",
    label: { ar: "هادئ معاصر", en: "Calm contemporary" },
    blurb: {
      ar: "خطوط صافية وخشب فاتح وضوء منتشر. لا زخرفة تطلب الانتباه.",
      en: "Clean lines, pale timber, diffused light. No ornament asking for attention.",
    },
    palette: [
      { name: { ar: "جبس عاجي", en: "Ivory plaster" }, swatch: "#E9E2D6" },
      { name: { ar: "بلوط فاتح", en: "Pale oak" }, swatch: "#C4A98A" },
      { name: { ar: "رمادي حجري", en: "Stone grey" }, swatch: "#9A958D" },
      { name: { ar: "برونز خفيف", en: "Light bronze" }, swatch: "#B08A57" },
    ],
    images: [
      {
        src: "spa-lounge-cabanas",
        alt: { ar: "صالة استرخاء بمقاعد مستقلة وضوء منتشر", en: "A relaxation lounge with separate cabanas and diffused light" },
      },
      {
        src: "lobah-entry-lounge",
        alt: { ar: "صالة استقبال بخطوط صافية وخشب فاتح", en: "An entry lounge in clean lines and pale timber" },
      },
    ],
  },
];

/* ─── أنواع المشاريع ─────────────────────────────────────────── */
export const TYPES: {
  key: ProjectType;
  label: Bi;
  /** رحلة الضيف: مراحل بالترتيب */
  journey: Bi[];
  /** تنبيهات هندسية مبكّرة خاصة بالنوع */
  warnings: Bi[];
}[] = [
  {
    key: "spa-women",
    label: { ar: "سبا نسائي", en: "Women's spa" },
    journey: [
      { ar: "الوصول والخصوصية", en: "Arrival and privacy" },
      { ar: "الاستقبال والتسجيل", en: "Reception and check-in" },
      { ar: "التغيير والتحضير", en: "Changing and preparation" },
      { ar: "الجلسة الرطبة", en: "The wet circuit" },
      { ar: "الجلسة العلاجية", en: "The treatment" },
      { ar: "الاسترخاء والمغادرة", en: "Rest and departure" },
    ],
    warnings: [
      {
        ar: "الخصوصية تُحسم في المخطط لا في الديكور: مسار دخول لا يكشف الصالة الرطبة من الباب.",
        en: "Privacy is settled in the plan, not the finishes: an entry route that does not expose the wet hall from the door.",
      },
      {
        ar: "الأقسام الرطبة تحتاج عزلاً مائياً مقلوباً وميولاً فعلية نحو المصارف، لا ميولاً على الورق.",
        en: "Wet zones need inverted waterproofing and real falls to the drains, not falls on paper.",
      },
      {
        ar: "التهوية الميكانيكية تُحسب للأقسام الرطبة منفصلة عن الجاف، وإلا انتقلت الرطوبة إلى الصالة.",
        en: "Mechanical ventilation is sized for the wet zones separately, or humidity migrates into the lounge.",
      },
    ],
  },
  {
    key: "spa-men",
    label: { ar: "سبا رجالي", en: "Men's spa" },
    journey: [
      { ar: "الوصول", en: "Arrival" },
      { ar: "الاستقبال والتسجيل", en: "Reception and check-in" },
      { ar: "الخزائن والتغيير", en: "Lockers and changing" },
      { ar: "الجلسة الرطبة", en: "The wet circuit" },
      { ar: "الجلسة العلاجية", en: "The treatment" },
      { ar: "الاسترخاء والمغادرة", en: "Rest and departure" },
    ],
    warnings: [
      {
        ar: "قسم الخزائن يُحسب بعدد الذروة لا بعدد الغرف، وإلا صار عنق الزجاجة.",
        en: "The locker zone is sized on peak headcount, not room count, or it becomes the bottleneck.",
      },
      {
        ar: "الأقسام الرطبة تحتاج عزلاً مائياً مقلوباً وميولاً فعلية نحو المصارف.",
        en: "Wet zones need inverted waterproofing and real falls to the drains.",
      },
      {
        ar: "التهوية الميكانيكية تُحسب للأقسام الرطبة منفصلة عن الجاف.",
        en: "Mechanical ventilation is sized for wet zones separately from dry ones.",
      },
    ],
  },
  {
    key: "salon",
    label: { ar: "صالون تجميل", en: "Beauty salon" },
    journey: [
      { ar: "الوصول والاستقبال", en: "Arrival and reception" },
      { ar: "الانتظار", en: "Waiting" },
      { ar: "الغسيل", en: "Wash" },
      { ar: "التصفيف أو العناية", en: "Styling or care" },
      { ar: "المرآة الأخيرة والمغادرة", en: "The last mirror and departure" },
    ],
    warnings: [
      {
        ar: "إضاءة المرآة تُحسم بمصدر أمامي متوازن؛ الإضاءة السقفية وحدها تُسقط ظلاً على الوجه.",
        en: "Mirror lighting needs a balanced frontal source; ceiling light alone drops shadow on the face.",
      },
      {
        ar: "الجدار الرطب يُجمَّع في مكان واحد: تفريق وحدات الغسيل يضاعف مسارات التغذية والتصريف.",
        en: "Keep the wet wall in one place: scattering wash units doubles the supply and drainage routes.",
      },
      {
        ar: "شفط الأبخرة في قسم الأظافر مطلب صحي لا تفصيلة ديكور.",
        en: "Fume extraction in the nail zone is a health requirement, not a decorative detail.",
      },
    ],
  },
  {
    key: "fnb",
    label: { ar: "مطعم أو كافيه", en: "Restaurant or café" },
    journey: [
      { ar: "الوصول والواجهة", en: "Arrival and frontage" },
      { ar: "الاستقبال أو الطلب", en: "Host or order point" },
      { ar: "الجلوس", en: "Seating" },
      { ar: "التقديم", en: "Service" },
      { ar: "الدفع والمغادرة", en: "Payment and departure" },
    ],
    warnings: [
      {
        ar: "مسار النفايات والتوريد يُفصل عن مسار الضيف تماماً، وإلا التقيا في أسوأ لحظة.",
        en: "The waste and delivery route is fully separated from the guest route, or the two meet at the worst moment.",
      },
      {
        ar: "الشفط ومصيدة الشحوم يُحسمان قبل توزيع الصالة لا بعده.",
        en: "Extraction and the grease trap are settled before the dining layout, not after.",
      },
      {
        ar: "المعالجة الصوتية مطلوبة في الصالة الصلبة؛ بدونها يصير الضجيج هو التجربة.",
        en: "A hard dining hall needs acoustic treatment; without it the noise becomes the experience.",
      },
    ],
  },
  {
    key: "office",
    label: { ar: "مكتب إداري", en: "Corporate office" },
    journey: [
      { ar: "الوصول والاستقبال", en: "Arrival and reception" },
      { ar: "الانتظار أو الاجتماع", en: "Waiting or meeting" },
      { ar: "منطقة العمل", en: "The work floor" },
      { ar: "التركيز أو الخلوة", en: "Focus or retreat" },
      { ar: "الاستراحة والمغادرة", en: "Break and departure" },
    ],
    warnings: [
      {
        ar: "المساحة المفتوحة بلا غرف تركيز تدفع الاجتماعات إلى المكاتب، فيضيع الهدوء.",
        en: "An open floor without focus rooms pushes meetings onto the desks and the quiet is lost.",
      },
      {
        ar: "مسارات الكهرباء والشبكة تُحسم مع توزيع المحطات لا بعد تثبيت الأثاث.",
        en: "Power and data routes are settled with the station layout, not after the furniture lands.",
      },
      {
        ar: "الإضاءة تُقاس على سطح العمل؛ السقف المضيء لا يعني مكتباً مضيئاً.",
        en: "Lighting is measured at the work surface; a bright ceiling is not a bright desk.",
      },
    ],
  },
];

/* ─── المدن ───────────────────────────────────────────────────── */
export const CITIES: Bi[] = [
  { ar: "الرياض", en: "Riyadh" },
  { ar: "جدة", en: "Jeddah" },
  { ar: "الدمام", en: "Dammam" },
  { ar: "الخبر", en: "Khobar" },
  { ar: "مكة المكرمة", en: "Makkah" },
  { ar: "المدينة المنورة", en: "Madinah" },
  { ar: "القصيم", en: "Qassim" },
  { ar: "الطائف", en: "Taif" },
  { ar: "أبها", en: "Abha" },
  { ar: "تبوك", en: "Tabuk" },
  { ar: "حائل", en: "Hail" },
  { ar: "الجبيل", en: "Jubail" },
  { ar: "ينبع", en: "Yanbu" },
  { ar: "نجران", en: "Najran" },
  { ar: "مدينة أخرى", en: "Another city" },
];

export const GRADES: { key: Grade; label: Bi }[] = [
  { key: "economy", label: { ar: "اقتصادي", en: "Economy" } },
  { key: "mid", label: { ar: "متوسط", en: "Mid" } },
  { key: "luxury", label: { ar: "فاخر", en: "Luxury" } },
];

/* ─── منهجية لواء: أربع مراحل، كما هي في عمل الشركة ─────────── */
export const METHOD: { title: Bi; body: Bi }[] = [
  {
    title: { ar: "الاستكشاف", en: "Discovery" },
    body: {
      ar: "قراءة الموقع وقيوده ومتطلبات التشغيل، قبل أي خط.",
      en: "Reading the site, its constraints and the operating brief, before any line.",
    },
  },
  {
    title: { ar: "التصوّر", en: "Concept" },
    body: {
      ar: "توزيع المساحات ورحلة الضيف والطابع، ومراجعتها معكم.",
      en: "Zoning, the guest journey and the character, reviewed with you.",
    },
  },
  {
    title: { ar: "التصميم الفني", en: "Technical design" },
    body: {
      ar: "المخططات التنفيذية والتفاصيل والمواصفات والتنسيق بين التخصصات.",
      en: "Working drawings, details, specifications and coordination across disciplines.",
    },
  },
  {
    title: { ar: "التنفيذ والإشراف", en: "Delivery and supervision" },
    body: {
      ar: "تنفيذ ميداني وإشراف هندسي مباشر حتى التسليم.",
      en: "On-site delivery and direct engineering supervision through handover.",
    },
  },
];

/* ─── حدود استدعاء النموذج ──────────────────────────────────── */
export const AI = {
  /** عدد الطلبات المسموح بها للزائر في اليوم، ثم النص البديل. */
  perDay: 3,
  /** مهلة الانتظار قبل اللجوء إلى النص البديل. */
  timeoutMs: 6000,
} as const;

/* ─── كلمة الزائر: تختلف بحسب النوع ─────────────────────────── */
export const GUEST_WORD: Record<ProjectType, { one: Bi; peak: Bi }> = {
  "spa-women": { one: { ar: "ضيفة في اليوم", en: "guests a day" }, peak: { ar: "ضيفة في وقت الذروة", en: "guests at peak" } },
  "spa-men": { one: { ar: "ضيفاً في اليوم", en: "guests a day" }, peak: { ar: "ضيفاً في وقت الذروة", en: "guests at peak" } },
  salon: { one: { ar: "زائرة في اليوم", en: "visitors a day" }, peak: { ar: "زائرة في وقت الذروة", en: "visitors at peak" } },
  fnb: { one: { ar: "ضيفاً في اليوم", en: "guests a day" }, peak: { ar: "ضيفاً في وقت الذروة", en: "guests at peak" } },
  office: { one: { ar: "مستخدماً في اليوم", en: "users a day" }, peak: { ar: "مستخدماً في وقت الذروة", en: "users at peak" } },
};
