import type { Zone } from "@/lib/study/calc.ts";
import type { Lang } from "@/lib/study/config.ts";

/* رسم المخطّط التوقّعي: تقسيم ثنائي متكرّر للمستطيل بنسب
   المساحات. خطوط رقيقة بلا ظلال ولا تدرّجات — لوح رسم معماري،
   لا رسماً توضيحياً. */

type Rect = { x: number; y: number; w: number; h: number; z: Zone };

function partition(zones: Zone[], x: number, y: number, w: number, h: number, out: Rect[]) {
  if (!zones.length) return;
  if (zones.length === 1) {
    out.push({ x, y, w, h, z: zones[0] });
    return;
  }
  const total = zones.reduce((a, z) => a + z.area, 0);
  let acc = 0;
  let cut = 1;
  for (let i = 0; i < zones.length - 1; i += 1) {
    acc += zones[i].area;
    cut = i + 1;
    if (acc >= total / 2) break;
  }
  const head = zones.slice(0, cut);
  const tail = zones.slice(cut);
  const frac = head.reduce((a, z) => a + z.area, 0) / total;

  if (w >= h) {
    const wa = w * frac;
    partition(head, x, y, wa, h, out);
    partition(tail, x + wa, y, w - wa, h, out);
  } else {
    const ha = h * frac;
    partition(head, x, y, w, ha, out);
    partition(tail, x, y + ha, w, h - ha, out);
  }
}

export function PlanSvg({ zones, lang }: { zones: Zone[]; lang: Lang }) {
  const W = 900;
  const H = 560;
  const sorted = [...zones].sort((a, b) => b.area - a.area);
  const rects: Rect[] = [];
  partition(sorted, 0, 0, W, H, rects);

  /* مفتاح يتغيّر بتغيّر التوزيع، فيُعاد تشغيل ظهور المخطّط */
  const sig = sorted.map((z) => `${z.key}:${z.area}`).join("|");

  return (
    <figure className="plan">
      <svg
        viewBox={`-1 -1 ${W + 2} ${H + 2}`}
        className="plan-svg"
        role="img"
        aria-label={
          lang === "ar"
            ? "رسم توقّعي لتوزيع المساحة على الأقسام"
            : "A predicted drawing of how the area is distributed across zones"
        }
      >
        <g key={sig} className="plan-g">
          {rects.map((r) => {
            const label = r.z.label[lang];
            /* الاسم يُكتب فقط إذا اتّسعت له الخانة فعلاً. القياس
               تقريبي (17px في وحدات viewBox ≈ 8.6 لكل حرف)، لكنه
               كافٍ: بدونه يتداخل «دورات المياه والتغيير» مع جاره. */
            const need = label.length * 8.6 + 24;
            const small = r.w < 92 || r.h < 56 || need > r.w;
            return (
              <g key={r.z.key}>
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.w}
                  height={r.h}
                  className={`plan-cell plan-${r.z.kind}`}
                />
                {!small && (
                  <>
                    <text
                      x={r.x + r.w / 2}
                      y={r.y + r.h / 2 - 6}
                      className="plan-label"
                      textAnchor="middle"
                    >
                      {label}
                      {r.z.count > 1 ? ` ×${r.z.count}` : ""}
                    </text>
                    <text
                      x={r.x + r.w / 2}
                      y={r.y + r.h / 2 + 16}
                      className="plan-figure"
                      textAnchor="middle"
                    >
                      {r.z.area} {lang === "ar" ? "م²" : "m²"}
                    </text>
                  </>
                )}
                {small && (
                  <text
                    x={r.x + r.w / 2}
                    y={r.y + r.h / 2 + 4}
                    className="plan-figure"
                    textAnchor="middle"
                  >
                    {r.z.area}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>
      <figcaption>
        {lang === "ar"
          ? "التوزيع أعلاه بالنِّسب لا بالأبعاد: يبيّن حصّة كل قسم من المساحة، لا شكل المخطّط النهائي."
          : "The drawing above is proportional, not dimensional: it shows each zone's share of the area, not the final plan."}
      </figcaption>
    </figure>
  );
}
