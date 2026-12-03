import { NextRequest } from "next/server";
import { SAUD_SYSTEM } from "@/lib/saud-prompt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* مُتحقَّق من وجود المعرّفين في فهرس OpenRouter. وكلاهما يُفكّر قبل
   أن يكتب، فيُطفأ التفكير أدناه: وإلا ابتلع حدَّ الرموز وعاد البثّ
   فارغاً فيرى الزائر فقاعة لا نصّ فيها. */
const MODEL = process.env.SAUD_MODEL || "deepseek/deepseek-v4.1-flash-1017";
const FALLBACK = process.env.SAUD_FALLBACK_MODEL || "qwen/qwen3.7-flash";

const MAX_MESSAGES = 20;
const MAX_CHARS = 600;
const RATE_PER_HOUR = 30;

/* Nothing is written to a database. This map lives in the server process and
   holds counts only, never message text, and never anything about a person. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const hour = 60 * 60 * 1000;
  const seen = (hits.get(ip) ?? []).filter((t) => now - t < hour);
  if (seen.length >= RATE_PER_HOUR) {
    hits.set(ip, seen);
    return true;
  }
  seen.push(now);
  hits.set(ip, seen);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < hour)) hits.delete(k);
  }
  return false;
}

function ipOf(req: NextRequest) {
  const fwd = req.headers.get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : req.headers.get("x-real-ip"))?.trim() || "unknown";
}

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) {
    return Response.json({ error: "المساعد غير مُفعَّل حالياً." }, { status: 503 });
  }

  if (limited(ipOf(req))) {
    return Response.json(
      { error: "تجاوزت عدد الرسائل المسموح بها هذه الساعة. أكمل معنا على واتساب." },
      { status: 429 }
    );
  }

  let msgs: Msg[];
  try {
    const b = await req.json();
    msgs = Array.isArray(b?.messages) ? b.messages : [];
  } catch {
    return Response.json({ error: "طلب غير صالح." }, { status: 400 });
  }

  const clean = msgs
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (!clean.length) {
    return Response.json({ error: "لا توجد رسالة." }, { status: 400 });
  }

  const payload = {
    model: MODEL,
    models: [MODEL, FALLBACK],
    provider: { sort: "price" as const },
    messages: [{ role: "system", content: SAUD_SYSTEM }, ...clean],
    max_tokens: 500,
    temperature: 0.6,
    reasoning: { enabled: false },
    stream: true,
  };

  let upstream: Response;
  try {
    upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        // a generic client name: no user, project or contact detail leaves here
        "X-Title": "Liwa Site Assistant",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return Response.json({ error: "تعذّر الوصول إلى المساعد. أكمل معنا على واتساب." }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    return Response.json({ error: "تعذّر الوصول إلى المساعد. أكمل معنا على واتساب." }, { status: 502 });
  }

  /* SSE in, plain text out: the browser gets tokens and nothing else. */
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      const dec = new TextDecoder();
      const enc = new TextEncoder();
      let buf = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          const lines = buf.split("\n");
          buf = lines.pop() ?? "";
          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (!data || data === "[DONE]") continue;
            try {
              const j = JSON.parse(data);
              const t = j?.choices?.[0]?.delta?.content;
              if (t) controller.enqueue(enc.encode(t));
            } catch {
              /* a keep-alive or a partial frame; ignore it */
            }
          }
        }
      } finally {
        controller.close();
        reader.releaseLock();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
