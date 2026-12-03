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
const MODEL = process.env.STUDY_MODEL || "deepseek/deepseek-chat-v3-0324:free";
const FALLBACK = process.env.STUDY_FALLBACK_MODEL || "meta-llama/llama-3.3-70b-instruct:free";

const PER_DAY = 3;
const TIMEOUT_MS = 6000;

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

const SYSTEM_AR = `أنت كاتب معماري في «لواء كونسبت»، شركة تصميم وتنفيذ داخلي في الرياض.
تكتب فقرتين قصيرتين فقط عن تصوّر مبدئي لمشروع، بناءً على أرقام تُعطى لك.
القواعد:
- العربية الفصحى المبسّطة. لا عامية. لا مبالغة.
- فقرتان، كل واحدة من ثلاثة أسطر على الأكثر.
- ممنوع ذكر أي سعر أو تكلفة أو ميزانية أو مدّة تنفيذ أو جدول زمني.
- ممنوع الوعود والضمانات والمبالغات التسويقية.
- ممنوع اختراع أرقام لم تُعطَ لك.
- اذكر في الفقرة الثانية أن التصوّر تقريبي وليس دراسة هندسية.
- لا تكتب عنواناً ولا قائمة. نصّاً فقط، والفقرتان مفصولتان بسطر فارغ.`;

const SYSTEM_EN = `You are an architectural writer at Liwa Concept Design, an interior design and fit-out studio in Riyadh.
You write exactly two short paragraphs about a preliminary concept for a project, based on figures given to you.
Rules:
- Plain, formal English. No hype.
- Two paragraphs, at most three lines each.
- Never mention any price, cost, budget, timeline or delivery duration.
- No promises, guarantees or marketing claims.
- Never invent a figure that was not given to you.
- State in the second paragraph that the concept is approximate and not an engineering study.
- No heading, no list. Prose only, the two paragraphs separated by a blank line.`;

type Facts = {
  type: string;
  area: number;
  city: string;
  grade: string;
  character: string;
  zones: { key: string; count: number; area: number }[];
  unfitted: string[];
  indicators: { key: string; lo: number; hi: number }[];
};

/** تنقية صريحة: ما ليس في هذه القائمة لا يُرسل. */
function pick(raw: unknown): Facts | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  const s = (v: unknown) => (typeof v === "string" ? v.slice(0, 40) : "");
  const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? Math.round(v) : 0);
  if (!s(b.type) || !n(b.area)) return null;
  return {
    type: s(b.type),
    area: n(b.area),
    city: s(b.city),
    grade: s(b.grade),
    character: s(b.character),
    zones: Array.isArray(b.zones)
      ? b.zones.slice(0, 30).map((z) => {
          const o = (z ?? {}) as Record<string, unknown>;
          return { key: s(o.key), count: n(o.count), area: n(o.area) };
        })
      : [],
    unfitted: Array.isArray(b.unfitted) ? b.unfitted.slice(0, 20).map(s) : [],
    indicators: Array.isArray(b.indicators)
      ? b.indicators.slice(0, 10).map((i) => {
          const o = (i ?? {}) as Record<string, unknown>;
          return { key: s(o.key), lo: n(o.lo), hi: n(o.hi) };
        })
      : [],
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
        max_tokens: 320,
        temperature: 0.5,
      }),
    });

    if (!res.ok) return Response.json({ ok: false }, { status: 200 });

    const j = await res.json();
    const txt: string = j?.choices?.[0]?.message?.content ?? "";
    const paras = txt
      .split(/\n{2,}/)
      .map((p) => p.replace(/^[#*\-\s]+/, "").trim())
      .filter(Boolean)
      .slice(0, 2);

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
