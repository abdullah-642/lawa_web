/* اختبارات منطق دراسة لواء.
   تُشغَّل بـ: npm test   (node --test، بلا مكتبة اختبار جديدة) */

import { test } from "node:test";
import assert from "node:assert/strict";

import { computeStudy, defaultServices, servicesFor, type StudyInput } from "./calc.ts";
import { AREA, GRADES, TYPES, type Grade, type ProjectType } from "./config.ts";

const base = (type: ProjectType, area: number, grade: Grade = "mid"): StudyInput => ({
  type,
  area,
  grade,
  services: servicesFor(type).map((s) => s.key), // كل الخدمات، أقسى حالة
  character: "dark-stone",
  city: "الرياض",
});

/** الضمانتان المفروضتان على كل ناتج. */
function invariants(input: StudyInput, label: string) {
  const r = computeStudy(input);
  assert.equal(
    r.total,
    r.area,
    `${label}: المجموع ${r.total} لا يساوي المساحة ${r.area}`
  );
  for (const z of r.zones) {
    assert.ok(z.area > 0, `${label}: القسم ${z.key} بمساحة ${z.area}`);
    assert.ok(Number.isInteger(z.area), `${label}: القسم ${z.key} بمساحة غير صحيحة`);
  }
  const sum = r.zones.reduce((a, z) => a + z.share, 0);
  assert.ok(Math.abs(sum - 1) < 1e-9, `${label}: مجموع الحصص ${sum}`);
  return r;
}

/* ── 1–10: أصغر مساحة وأكبرها لكل نوع ─────────────────────── */
for (const t of TYPES) {
  test(`${t.key} — أصغر مساحة (${AREA.min} م²)`, () => {
    const r = invariants(base(t.key, AREA.min), `${t.key} min`);
    // عند 60 م² مع كل الخدمات لا بد أن يسقط بعضها
    assert.ok(r.unfitted.length > 0, "يُتوقَّع قائمة «لا تتسع له المساحة» عند أصغر مساحة");
  });

  test(`${t.key} — أكبر مساحة (${AREA.max} م²)`, () => {
    const r = invariants(base(t.key, AREA.max), `${t.key} max`);
    assert.equal(r.unfitted.length, 0, "عند 1200 م² يُتوقَّع أن تتسع كل الخدمات");
    assert.ok(r.indicators[0].hi > r.indicators[0].lo, "المؤشّر الأول يجب أن يكون نطاقاً");
  });
}

/* ── 11: المساحة المبدئية بالاختيار الافتراضي ─────────────── */
test("المدخل المبدئي: سبا نسائي 250 م² فاخر بالرياض", () => {
  const r = invariants(
    {
      type: "spa-women",
      area: AREA.preset,
      grade: "luxury",
      services: defaultServices("spa-women"),
      character: "warm-moroccan",
      city: "الرياض",
    },
    "preset"
  );
  assert.ok(r.zones.some((z) => z.key === "massage" && z.count >= 1), "غرف مساج موجودة");
  assert.ok(r.indicators.length === 3, "ثلاثة مؤشّرات");
});

/* ── 12: المساحة خارج الحدود تُقصّ ولا تُسقط الضمانة ──────── */
test("المساحة خارج الحدود تُقصّ إلى النطاق", () => {
  assert.equal(computeStudy(base("salon", 5)).area, AREA.min);
  assert.equal(computeStudy(base("salon", 9000)).area, AREA.max);
  invariants(base("salon", 9000), "clamped max");
});

/* ── 13: بلا خدمات، الأقسام الثابتة وحدها تستهلك المساحة ─── */
test("بلا خدمات مختارة، المجموع ما زال يساوي المساحة", () => {
  const r = invariants({ ...base("office", 300), services: [] }, "no services");
  assert.ok(r.zones.every((z) => z.kind === "fixed"), "الأقسام الثابتة وحدها");
  assert.equal(r.indicators[1].lo, 0, "صفر نقاط خدمة");
});

/* ── 14: كل الفئات على كل الأنواع ─────────────────────────── */
test("كل تقاطعات النوع × الفئة تحفظ الضمانتين", () => {
  for (const t of TYPES) {
    for (const g of GRADES) {
      for (const a of [60, 95, 140, 250, 480, 700, 1200]) {
        invariants(base(t.key, a, g.key), `${t.key}/${g.key}/${a}`);
      }
    }
  }
});

/* ── 15: الفئة الفاخرة توسّع الاستقبال ───────────────────── */
test("نسبة الاستقبال ترتفع مع الفئة", () => {
  const at = (g: Grade) =>
    computeStudy(base("spa-women", 400, g)).zones.find((z) => z.key === "reception")!.area;
  assert.ok(at("economy") < at("mid"), "الاقتصادي أقل من المتوسط");
  assert.ok(at("mid") < at("luxury"), "المتوسط أقل من الفاخر");
});

/* ── 16: الحدّ الأقصى المنطقي للعدد يُحترم ─────────────────── */
test("لا يتجاوز العدد الحدّ الأقصى المنطقي", () => {
  const r = computeStudy(base("fnb", AREA.max));
  for (const z of r.zones.filter((x) => x.kind === "repeating")) {
    const def = servicesFor("fnb").find((s) => s.key === z.key)!;
    assert.ok(z.count <= (def.max ?? Infinity), `${z.key} تجاوز الحدّ`);
  }
});

/* ── 17: اسم المشروع لا يؤثّر في أي رقم ───────────────────── */
test("اسم المشروع لا يغيّر الحساب", () => {
  const a = computeStudy(base("spa-men", 320));
  const b = computeStudy({ ...base("spa-men", 320), name: "مشروع تجريبي" });
  assert.deepEqual(
    a.zones.map((z) => [z.key, z.area]),
    b.zones.map((z) => [z.key, z.area])
  );
});
