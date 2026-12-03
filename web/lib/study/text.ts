/* ══════════════════════════════════════════════════════════════════
   نصوص الدراسة: «قراءة لواء» القاعدية، ورسالة واتساب.

   النص القاعدي هو ما يراه الزائر دائماً إذا تعذّر النموذج أو
   تأخّر أو تجاوز الزائر حدّه اليومي. لا يُعرض خطأ أبداً.
   لا أسعار، لا تكاليف، لا مدد تنفيذ، ولا وعود.
   ══════════════════════════════════════════════════════════════════ */

import { CHARACTERS, GRADES, TYPES, type Bi, type Lang } from "./config.ts";
import type { StudyResult } from "./calc.ts";

const t = (lang: Lang, ar: string, en: string) => (lang === "ar" ? ar : en);

/** وصف الكثافة: متر لكل نقطة خدمة. */
function density(r: StudyResult): "roomy" | "balanced" | "tight" {
  const points = r.zones.filter((z) => z.kind !== "fixed").reduce((a, z) => a + z.count, 0);
  if (!points) return "roomy";
  const per = r.area / points;
  if (per >= 22) return "roomy";
  if (per >= 11) return "balanced";
  return "tight";
}

/** «قراءة لواء» القاعدية: فقرتان، مبنيّتان من نتائج الحساب وحدها. */
export function fallbackReading(r: StudyResult, lang: Lang): string[] {
  const type = TYPES.find((x) => x.key === r.input.type)!;
  const ch = CHARACTERS.find((c) => c.key === r.input.character)!;
  const d = density(r);
  const typeName = type.label[lang];
  const chName = ch.label[lang];
  const biggest = [...r.zones].sort((a, b) => b.area - a.area)[0];
  const pct = Math.round((biggest?.share ?? 0) * 100);

  const one = t(
    lang,
    `على ${r.area} م² يتّسع ${typeName} بطابع ${chName} لتوزيع متدرّج يبدأ من الاستقبال ` +
      `وينتهي عند الأقسام الأكثر خصوصية. أكبر حصّة في هذا التصوّر هي ${biggest?.label.ar ?? "الممرات"} ` +
      `بنحو ${pct}% من المساحة، وهذا ما يحدّد إيقاع التجربة أكثر من أي تفصيلة تشطيب.`,
    `At ${r.area} m² a ${typeName.toLowerCase()} in a ${chName.toLowerCase()} character can hold a graded ` +
      `sequence that begins at reception and ends in the most private rooms. The largest share in this ` +
      `concept is ${biggest?.label.en ?? "circulation"} at about ${pct}% of the area, and that sets the ` +
      `rhythm of the experience more than any finish does.`
  );

  const twoByDensity = {
    roomy: t(
      lang,
      "المساحة سخيّة بالنسبة لعدد الأقسام، وهذا يفتح الباب لصالة أوسع أو لفواصل بصرية تمنح كل قسم هدوءه.",
      "The area is generous relative to the number of rooms, which opens room for a wider lounge or visual separations that give each zone its own quiet."
    ),
    balanced: t(
      lang,
      "التوزيع متوازن: لكل قسم مساحته دون ضغط على الممرات، وهذه أفضل نقطة يبدأ منها التصميم الفني.",
      "The distribution is balanced: each zone has its area without squeezing circulation, and that is the best point from which technical design begins."
    ),
    tight: t(
      lang,
      "الكثافة مرتفعة بالنسبة للمساحة، وهنا تحسم تفاصيل الحركة والتهوية جودة التجربة أكثر من المواد.",
      "Density is high for the area, and here the movement and ventilation details decide the quality of the experience more than the materials do."
    ),
  }[d];

  const unfit = r.unfitted.length
    ? t(
        lang,
        ` كما أن ${r.unfitted.map((u) => u.label.ar).join("، ")} لا تتسع له المساحة الحالية بوضعه المعتاد، ` +
          "ويحتاج إما مساحة أكبر أو إعادة توزيع تُدرس على الموقع.",
        ` Note too that ${r.unfitted.map((u) => u.label.en.toLowerCase()).join(", ")} does not fit the current ` +
          "area at its usual size, and needs either more area or a redistribution studied on site."
      )
    : "";

  const two =
    twoByDensity +
    unfit +
    t(
      lang,
      " وهذا كله تصوّر تقريبي لتقريب الصورة، لا دراسة هندسية.",
      " All of this is an approximate concept to bring the picture closer, not an engineering study."
    );

  return [one, two];
}

/** ما يُرسل إلى النموذج.
 *
 * كان يُرسَل مفاتيح مجرّدة («spa-women»، «circulation»)، فيقرؤها النموذج
 * ولا يعرف ماذا تعني، فيكتب كلاماً عامّاً يصلح لأي مشروع. هنا تُرسَل
 * الأسماء كما يراها الزائر، ومعها الحصص المئوية والمؤشّرات بوحداتها
 * والتنبيهات الهندسية التي حسبتها الأداة أصلاً — وهي ما يصنع قراءة
 * تخصّ هذا المشروع وحده.
 *
 * ما لا يخرج من الخادم: اسم المشروع. لم يكن يخرج ولا يخرج. */
export function modelFacts(r: StudyResult, lang: Lang) {
  const L = (b: Bi) => b[lang];
  const type = TYPES.find((x) => x.key === r.input.type)!;
  const ch = CHARACTERS.find((c) => c.key === r.input.character)!;
  const grade = GRADES.find((g) => g.key === r.input.grade)!;

  return {
    type: L(type.label),
    area: r.area,
    city: r.input.city,
    grade: L(grade.label),
    character: L(ch.label),
    characterNote: L(ch.blurb),
    palette: ch.palette.map((p) => L(p.name)),
    journey: type.journey.map(L),
    zones: r.zones.map((z) => ({
      name: L(z.label),
      count: z.count,
      area: z.area,
      share: Math.round(z.share * 100),
    })),
    unfitted: r.unfitted.map((u) => L(u.label)),
    indicators: r.indicators.map((i) => ({
      name: L(i.label),
      lo: i.lo,
      hi: i.hi,
      unit: L(i.unit),
    })),
    warnings: [...r.warnings, ...r.notes].map(L),
  };
}

export type ModelFacts = ReturnType<typeof modelFacts>;

/** ملخّص واتساب: المدخلات والنتائج، بلا رقم لم يُحسب. */
export function whatsappText(r: StudyResult, lang: Lang): string {
  const type = TYPES.find((x) => x.key === r.input.type)!;
  const ch = CHARACTERS.find((c) => c.key === r.input.character)!;
  const L = (b: { ar: string; en: string }) => b[lang];

  const head = t(
    lang,
    "السلام عليكم، جرّبت «دراسة لواء الفورية» وأريد الدراسة الدقيقة لمشروعي.",
    "Hello, I used the Liwa Instant Study and would like the precise study for my project."
  );

  const lines = [
    head,
    "",
    ...(r.input.name ? [`${t(lang, "المشروع", "Project")}: ${r.input.name}`] : []),
    `${t(lang, "النوع", "Type")}: ${L(type.label)}`,
    `${t(lang, "المساحة", "Area")}: ${r.area} ${t(lang, "م²", "m²")}`,
    `${t(lang, "المدينة", "City")}: ${r.input.city}`,
    `${t(lang, "الطابع", "Character")}: ${L(ch.label)}`,
    "",
    `${t(lang, "التوزيع التقريبي", "Approximate distribution")}:`,
    ...r.zones.map(
      (z) =>
        `• ${L(z.label)}${z.count > 1 ? ` ×${z.count}` : ""} — ${z.area} ${t(lang, "م²", "m²")}`
    ),
    "",
    ...r.indicators.map(
      (i) =>
        `• ${L(i.label)}: ${i.lo === i.hi ? i.lo : `${i.lo} – ${i.hi}`} ${L(i.unit)}`
    ),
    ...(r.unfitted.length
      ? [
          "",
          `${t(lang, "لا تتسع له المساحة", "Does not fit the area")}: ${r.unfitted
            .map((u) => L(u.label))
            .join("، ")}`,
        ]
      : []),
    "",
    t(
      lang,
      "علماً أن هذه الأرقام تقديرية من الأداة وليست دراسة هندسية.",
      "These figures are the tool's estimates, not an engineering study."
    ),
  ];

  return lines.join("\n");
}
