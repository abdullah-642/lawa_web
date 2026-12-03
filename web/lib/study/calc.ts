/* ══════════════════════════════════════════════════════════════════
   دراسة لواء الفورية — منطق الحساب.

   دالة نقية واحدة: لا تعرف شيئاً عن الواجهة، ولا تقرأ متصفّحاً،
   ولا تكتب شيئاً. تأخذ المدخلات وتُرجع النتيجة. كل رقم قابل
   للتعديل يسكن في config.ts وحده.

   ضمانتان يفرضهما الاختبار:
   · مجموع مساحات الأقسام = المساحة المدخلة بالضبط.
   · لا قسم بمساحة صفر أو سالبة.
   ══════════════════════════════════════════════════════════════════ */

import {
  AREA,
  BAND,
  FIXED_ZONES,
  GRADE_FACTOR,
  GUEST_WORD,
  SERVICES,
  TURNOVER,
  TYPES,
  sizeFactor,
  type Bi,
  type CharacterKey,
  type Grade,
  type ProjectType,
  type ServiceDef,
} from "./config.ts";

export type StudyInput = {
  type: ProjectType;
  /** م²، يُقصّ إلى حدود config.AREA */
  area: number;
  grade: Grade;
  /** مفاتيح الخدمات المختارة */
  services: string[];
  character: CharacterKey;
  /** اسم المدينة كما يختاره الزائر */
  city: string;
  /** اسم المشروع — لا يُرسل إلى أي نموذج ولا يخرج من المتصفّح */
  name?: string;
};

export type Zone = {
  key: string;
  label: Bi;
  /** 1 للأقسام المفردة، والعدد للمتكرّرة */
  count: number;
  /** م²، عدد صحيح */
  area: number;
  /** الحصة من المساحة الكلية، 0–1 */
  share: number;
  kind: "fixed" | "single" | "repeating";
};

export type Indicator = { key: string; label: Bi; lo: number; hi: number; unit: Bi };

export type StudyResult = {
  input: StudyInput;
  /** المساحة بعد القصّ إلى الحدود */
  area: number;
  zones: Zone[];
  /** مجموع مساحات الأقسام — يساوي area دائماً */
  total: number;
  /** ما لا تتسع له المساحة */
  unfitted: { key: string; label: Bi }[];
  indicators: Indicator[];
  /** تنبيهات النوع */
  warnings: Bi[];
  /** تنبيهات الخدمات المختارة */
  notes: Bi[];
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** الخدمات المتاحة لنوع مشروع، مرتّبة بالأولوية. */
export function servicesFor(type: ProjectType): ServiceDef[] {
  return SERVICES.filter((s) => s.types.includes(type)).sort((a, b) => a.priority - b.priority);
}

/** الاختيار الافتراضي: الخدمات ذات الأولوية العليا، لا صفحة فارغة. */
export function defaultServices(type: ProjectType): string[] {
  return servicesFor(type)
    .filter((s) => s.priority <= 3)
    .map((s) => s.key);
}

/**
 * توزيع عدد صحيح على حصص عشرية بحيث يبقى المجموع مساوياً للهدف
 * تماماً (طريقة أكبر البواقي). هذه هي النقطة التي يضيع عندها
 * متر أو اثنان في الحسابات التقريبية، فتُحسم هنا مرة واحدة.
 */
function roundToTotal(parts: number[], target: number): number[] {
  const floors = parts.map((p) => Math.floor(p));
  let short = target - floors.reduce((a, b) => a + b, 0);
  const order = parts
    .map((p, i) => ({ i, frac: p - Math.floor(p) }))
    .sort((a, b) => b.frac - a.frac);
  const out = [...floors];
  let k = 0;
  while (short > 0 && order.length) {
    out[order[k % order.length].i] += 1;
    short -= 1;
    k += 1;
  }
  /* عجز موجب مستحيل هنا لأن المجموع العشري = الهدف، لكن إن حدث
     بسبب خطأ عشري فنأخذ من أكبر قسم لا من أصغره. */
  while (short < 0) {
    const biggest = out.indexOf(Math.max(...out));
    out[biggest] -= 1;
    short += 1;
  }
  return out;
}

export function computeStudy(input: StudyInput): StudyResult {
  const area = clamp(Math.round(input.area), AREA.min, AREA.max);
  const gf = GRADE_FACTOR[input.grade];
  const sf = sizeFactor(area);
  const unitOf = (d: ServiceDef) => d.unit * gf * sf;

  /* ── 1. المناطق الثابتة: نسب من المساحة ────────────────────── */
  type Draft = { key: string; label: Bi; count: number; raw: number; kind: Zone["kind"] };
  const draft: Draft[] = [];
  let absorbIndex = 0;

  for (const z of FIXED_ZONES) {
    const ratio = typeof z.ratio === "number" ? z.ratio : z.ratio[input.grade];
    if (z.absorbs) absorbIndex = draft.length;
    draft.push({ key: z.key, label: z.label, count: 1, raw: area * ratio, kind: "fixed" });
  }

  const fixedTotal = draft.reduce((a, d) => a + d.raw, 0);
  let pool = area - fixedTotal;

  /* ── 2. الخدمات المختارة ───────────────────────────────────── */
  const chosen = servicesFor(input.type).filter((s) => input.services.includes(s.key));
  const unfitted: { key: string; label: Bi }[] = [];

  /* المفردة أولاً: إمّا تتسع كاملة أو لا تُرسم. */
  for (const d of chosen.filter((s) => s.kind === "single")) {
    const need = unitOf(d);
    if (need <= pool) {
      pool -= need;
      draft.push({ key: d.key, label: d.label, count: 1, raw: need, kind: "single" });
    } else {
      unfitted.push({ key: d.key, label: d.label });
    }
  }

  /* المتكرّرة: تتقاسم البقية بالأوزان، ثم جولة ثانية تملأ ما تبقّى. */
  const reps = chosen.filter((s) => s.kind === "repeating");
  const weightSum = reps.reduce((a, d) => a + (d.weight ?? 1), 0) || 1;
  const counts = new Map<string, number>();

  for (const d of reps) {
    const share = (pool * (d.weight ?? 1)) / weightSum;
    const u = unitOf(d);
    const n = clamp(Math.floor(share / u), 0, d.max ?? 999);
    counts.set(d.key, n);
  }

  let left = pool - reps.reduce((a, d) => a + (counts.get(d.key) ?? 0) * unitOf(d), 0);

  /* جولة ثانية: الوزن الأعلى يأخذ الوحدة التالية، ما دام تحت حدّه.
     بلا هذه الجولة تبقى بقية كبيرة في الممرات بلا سبب. */
  for (let guard = 0; guard < 400; guard += 1) {
    const next = reps
      .filter((d) => (counts.get(d.key) ?? 0) < (d.max ?? 999) && unitOf(d) <= left)
      .sort((a, b) => (b.weight ?? 1) - (a.weight ?? 1))[0];
    if (!next) break;
    counts.set(next.key, (counts.get(next.key) ?? 0) + 1);
    left -= unitOf(next);
  }

  for (const d of reps) {
    const n = counts.get(d.key) ?? 0;
    if (n > 0) {
      draft.push({ key: d.key, label: d.label, count: n, raw: n * unitOf(d), kind: "repeating" });
    } else {
      unfitted.push({ key: d.key, label: d.label });
    }
  }

  /* ── 3. البقية تعود إلى الممرات، فيبقى المجموع = المساحة ──── */
  draft[absorbIndex].raw += left;

  /* ── 4. التدوير إلى أعداد صحيحة بلا ضياع متر ───────────────── */
  const rounded = roundToTotal(
    draft.map((d) => d.raw),
    area
  );

  const zones: Zone[] = draft
    .map((d, i) => ({
      key: d.key,
      label: d.label,
      count: d.count,
      area: rounded[i],
      share: rounded[i] / area,
      kind: d.kind,
    }))
    /* لا قسم بصفر: قسم بلا مساحة ليس قسماً، والأصفار تُعاد للممرات */
    .filter((z) => z.area > 0);

  const lost = area - zones.reduce((a, z) => a + z.area, 0);
  if (lost !== 0) {
    const absorb = zones.find((z) => z.key === FIXED_ZONES[absorbIndex].key) ?? zones[0];
    absorb.area += lost;
    for (const z of zones) z.share = z.area / area;
  }

  /* ── 5. المؤشّرات، نطاقات لا أرقاماً نهائية ───────────────── */
  const daily = zones
    .filter((z) => z.kind !== "fixed")
    .reduce((a, z) => a + z.count * (TURNOVER[z.key] ?? 0), 0);
  const points = zones.filter((z) => z.kind !== "fixed").reduce((a, z) => a + z.count, 0);
  const peak = daily > 0 ? daily / 3.2 : points * 0.8;

  const words = GUEST_WORD[input.type];
  const band = (n: number): [number, number] => [
    Math.max(1, Math.round(n * (1 - BAND))),
    Math.max(1, Math.round(n * (1 + BAND))),
  ];

  const [dLo, dHi] = band(daily);
  const [pLo, pHi] = band(peak);

  const indicators: Indicator[] = [
    {
      key: "daily",
      label: { ar: "الطاقة اليومية التقريبية", en: "Approximate daily capacity" },
      lo: dLo,
      hi: dHi,
      unit: words.one,
    },
    {
      key: "points",
      label: { ar: "نقاط الخدمة", en: "Service points" },
      lo: points,
      hi: points,
      unit: { ar: "نقطة", en: "points" },
    },
    {
      key: "peak",
      label: { ar: "الحضور المتزامن في الذروة", en: "Concurrent presence at peak" },
      lo: pLo,
      hi: pHi,
      unit: words.peak,
    },
  ];

  const def = TYPES.find((t) => t.key === input.type)!;
  const notes = chosen
    .filter((s) => s.note && !unfitted.some((u) => u.key === s.key))
    .map((s) => s.note!);

  return {
    input,
    area,
    zones,
    total: zones.reduce((a, z) => a + z.area, 0),
    unfitted,
    indicators,
    warnings: def.warnings,
    notes,
  };
}
