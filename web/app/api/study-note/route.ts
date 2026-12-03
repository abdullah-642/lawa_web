import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* ══════════════════════════════════════════════════════════════════
   «قراءة لواء» — فقرتان يكتبهما نموذج مجاني.

   المفتاح يُقرأ من بيئة الخادم ولا يظهر في كود المتصفّح أبداً:
   المتصفّح يرى هذا المسار فقط، ولا يرى OpenRouter ولا المفتاح.

   ما يُرسل إلى النموذج: النوع والمساحة والمدينة والفئة والطابع
   ونتائج الحساب. لا اسم مشروع، ولا أي بيانة شخصية — الحقول
   تُنتقى صراحةً أدناه، فما لم يُذكر هنا لا يخرج من الخادم.

   عند أي فشل أو 429 أو تأخّر: نُرجع ok:false، والمتصفّح يعرض
   النص القاعدي. لا يُعرض خطأ على الزائر.
   ══════════════════════════════════════════════════════════════════ */

/** نموذج مجاني بمعرّف حقيقي، وقابل للاستبدال من البيئة لأن
    قائمة المجاني عند المزوّد تتغيّر من وقت لآخر. */
/* المعرّفان السابقان («deepseek-chat-v3-0324:free» و«llama-3.3-70b-instruct:free»)
   لم يعودا موجودين في فهرس OpenRouter، فكان كل طلب يفشل بصمت وتُعرض
   القراءة القاعدية دائماً — وهذا سبب أن الدراسة بدت غير ذكية. المعرّفان
   أدناه مُتحقَّق من وجودهما في الفهرس، وكلاهما مدفوع بسعر زهيد لا
   بحصّة مجانية محدودة بخمسين طلباً في اليوم للحساب كله. */
const MODEL = process.env.STUDY_MODEL || "deepseek/deepseek-v4.1-flash-1017";
const FALLBACK = process.env.STUDY_FALLBACK_MODEL || "qwen/qwen3.7-flash";

const PER_DAY = 12;
const TIMEOUT_MS = 12000;

/* عدّادات في ذاكرة العملية: أرقام فقط، لا نصوص ولا شيء عن شخص.
   لا شيء يُكتب في أي قاعدة بيانات. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const seen = (hits.get(ip) ?? []).filter((x) => now - x < day);
  if (seen.length >= PER_DAY) {
    hits.set(ip, seen);
    return true;
  }
  seen.push(now);
  hits.set(ip, seen);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((x) => now - x < day)) hits.delete(k);
  }
  return false;
}

function ipOf(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : req.headers.get("x-real-ip"))?.trim() || "unknown";
}

const SYSTEM_AR = `أنت مهندس معماري أوّل في «لواء كونسبت»، شركة تصميم وتنفيذ داخلي في الرياض منذ 2017.
يصلك ملف JSON فيه نتائج حساب أوّلي لمشروع: النوع والمساحة والمدينة والفئة والطابع ولوحة مواده،
ورحلة الضيف المتوقّعة، وتوزيع الأقسام بمساحاتها وحصصها المئوية، والمؤشّرات بوحداتها،
وما لا تتسع له المساحة، وتنبيهات هندسية مبكّرة.

اكتب فقرتين تقرآن هذا المشروع بعينه.

الدقّة قبل كل شيء:
- كل جملة تستند إلى رقم أو اسم ورد في الملف. لا جملة عامّة تصلح لأي مشروع آخر.
- اذكر رقمين على الأقل من الملف نصّاً (حصّة مئوية، أو مساحة قسم، أو مؤشّراً بوحدته).
- ممنوع منعاً باتّاً اختراع أي رقم أو قسم أو مادة لم ترد في الملف.
- إن وُجد تنبيه هندسي أو قسم لا تتسع له المساحة، فهو أهم ما تقوله: اذكره صراحةً وقل ما يترتّب عليه.

الممنوع:
- أي سعر أو تكلفة أو ميزانية أو مدّة تنفيذ أو جدول زمني.
- الوعود والضمانات والمبالغة التسويقية وصيغ التفضيل («الأفضل»، «الأرقى»).
- العناوين والقوائم والرموز. نثرٌ فقط.

الشكل:
- فقرتان، بينهما سطر فارغ، كل فقرة ثلاثة أسطر على الأكثر.
- عربية فصحى مبسّطة، بصوت مهندس يقرأ مخطّطاً لا بصوت مُعلن.
- تنتهي الفقرة الثانية بأن هذا تصوّر تقريبي وليس دراسة هندسية.`;

const SYSTEM_EN = `You are a senior architect at Liwa Concept Design, an interior design and fit-out studio in Riyadh since 2017.
You receive a JSON file holding a preliminary calculation for a project: its type, area, city, class, character and
material palette, the expected guest journey, the zone distribution with areas and percentage shares, the indicators
with their units, whatever does not fit the area, and early engineering notes.

Write two paragraphs that read this project in particular.

Accuracy before anything else:
- Every sentence rests on a figure or a name that appears in the file. No sentence that would fit any other project.
- Quote at least two figures from the file verbatim (a percentage share, a zone's area, or an indicator with its unit).
- Never invent a figure, a zone or a material that is not in the file.
- If there is an engineering note or a zone that does not fit, that is the most important thing you have to say:
  state it plainly and say what follows from it.

Forbidden:
- Any price, cost, budget, timeline or delivery duration.
- Promises, guarantees, marketing hype and superlatives ("the best", "world-class").
- Headings, lists and symbols. Prose only.

Form:
- Two paragraphs separated by a blank line, at most three lines each.
- Plain formal English, in the voice of an architect reading a drawing, not an advertiser.
- The second paragraph ends by saying this is an approximate concept, not an engineering study.`;

/** الحقول كما تبنيها modelFacts. */
type Facts = {
  type: string;
  area: number;
  city: string;
  grade: string;
  character: string;
  characterNote: string;
  palette: string[];
  journey: string[];
  zones: { name: string; count: number; area: number; share: number }[];
  unfitted: string[];
  indicators: { name: string; lo: number; hi: number; unit: string }[];
  warnings: string[];
};

/** تنقية صريحة: ما ليس في هذه القائمة لا يُرسل، ولا يمرّ نصّ أطول
    من حدّه. الواجهة هي المصدر، لكن المسار لا يأتمنها. */
function pick(raw: unknown): Facts | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  const s = (v: unknown, max = 60) => (typeof v === "string" ? v.slice(0, max) : "");
  const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : 0);
  const arr = (v: unknown, cap: number) => (Array.isArray(v) ? v.slice(0, cap) : []);
  if (!s(b.type) || !n(b.area)) return null;

  return {
    type: s(b.type),
    area: n(b.area),
    city: s(b.city),
    grade: s(b.grade),
    character: s(b.character),
    characterNote: s(b.characterNote, 200),
    palette: arr(b.palette, 8).map((x) => s(x)),
    journey: arr(b.journey, 12).map((x) => s(x)),
    zones: arr(b.zones, 30).map((z) => {
      const o = (z ?? {}) as Record<string, unknown>;
      return { name: s(o.name), count: n(o.count), area: n(o.area), share: n(o.share) };
    }),
    unfitted: arr(b.unfitted, 20).map((x) => s(x)),
    indicators: arr(b.indicators, 12).map((i) => {
      const o = (i ?? {}) as Record<string, unknown>;
      return { name: s(o.name), lo: n(o.lo), hi: n(o.hi), unit: s(o.unit, 24) };
    }),
    warnings: arr(b.warnings, 12).map((x) => s(x, 220)),
  };
}

export async function POST(req: NextRequest) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return Response.json({ ok: false }, { status: 200 });
  if (limited(ipOf(req))) return Response.json({ ok: false }, { status: 200 });

  let facts: Facts | null = null;
  let lang: "ar" | "en" = "ar";
  try {
    const body = await req.json();
    facts = pick(body?.facts);
    lang = body?.lang === "en" ? "en" : "ar";
  } catch {
    return Response.json({ ok: false }, { status: 200 });
  }
  if (!facts) return Response.json({ ok: false }, { status: 200 });

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      signal: ctl.signal,
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // اسم عميل عام: لا اسم مستخدم ولا مشروع ولا بيانة اتصال تخرج من هنا
        "X-Title": "Liwa Site Study",
      },
      body: JSON.stringify({
        model: MODEL,
        models: [MODEL, FALLBACK],
        messages: [
          { role: "system", content: lang === "en" ? SYSTEM_EN : SYSTEM_AR },
          { role: "user", content: JSON.stringify(facts) },
        ],
        max_tokens: 700,
        temperature: 0.4,
        /* كلا النموذجين يُفكّر قبل أن يكتب. بدون إطفاء التفكير يبتلع
           التفكيرُ حدَّ الرموز كله ويعود المحتوى فارغاً — مُختبَر: ثلاثة
           من أربعة مرشّحين عادت بـ finish_reason: length ولا نصّ فيها. */
        reasoning: { enabled: false },
      }),
    });

    if (!res.ok) return Response.json({ ok: false }, { status: 200 });

    const j = await res.json();
    const txt: string = j?.choices?.[0]?.message?.content ?? "";
    const paras = txt
      .split(/\n{2,}/)
      .map((p) => p.replace(/^[#*\-\s]+/, "").trim())
      .filter(Boolean)
      .slice(0, 3);

    if (paras.length < 1) return Response.json({ ok: false }, { status: 200 });
    return Response.json(
      { ok: true, paras },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return Response.json({ ok: false }, { status: 200 });
  } finally {
    clearTimeout(timer);
  }
}
