import { aiRequestAllowed } from "@/lib/diagnostic/ai-limit";
import { completeJson, hasOpenAIKey } from "@/lib/diagnostic/openai-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_SCORING_FIELD_LENGTH = 1024;

interface SpeechPayload {
  expectedHanzi: string;
  expectedPinyin: string;
  transcript: string;
}

interface SpeechEval {
  /** 0..1 — насколько близко произношение к эталону. */
  score: number;
  /** "native" | "understandable" | "needs-work" */
  verdict: "native" | "understandable" | "needs-work";
  /** Короткая ремарка. */
  note: string;
}

const SYSTEM_PROMPT = `Ты фонетист-китаист. Оцениваешь, насколько произношение ученика соответствует эталонной фразе.

Тебе дают:
- эталон: иероглифы + пиньинь
- то, что Web Speech распознал из произнесённого

Учти:
- транскрипт может быть на упрощённом китайском (без тонов) или сильно искажён;
- если транскрипт почти совпадает по слогам — это «понятно»;
- если совпадает почти полностью — «как у носителя»;
- если совпадает плохо или это другой язык — «нужна работа».

Верни строго JSON:
{
  "score": число 0..1 с одним знаком после запятой,
  "verdict": "native" | "understandable" | "needs-work",
  "note": одно предложение на русском, без эмодзи, без markdown
}`;

function localFallback(payload: SpeechPayload): SpeechEval {
  // Простой fallback: считаем долю совпадающих иероглифов
  const transcript = payload.transcript.trim();
  if (!transcript) {
    return { score: 0, verdict: "needs-work", note: "Не удалось распознать произношение." };
  }
  const expected = payload.expectedHanzi.replace(/\s+/g, "");
  let matches = 0;
  // Each heard character counts once: one «谢» is only half of «谢谢».
  const available = new Map<string, number>();
  for (const ch of transcript) available.set(ch, (available.get(ch) ?? 0) + 1);
  for (const ch of expected) {
    const count = available.get(ch) ?? 0;
    if (count === 0) continue;
    available.set(ch, count - 1);
    matches += 1;
  }
  const score = expected.length === 0 ? 0 : matches / expected.length;
  if (score >= 0.85) return { score: 1, verdict: "native", note: "Чисто и понятно." };
  if (score >= 0.5) return { score: 0.6, verdict: "understandable", note: "Понятно, но есть акцент." };
  return { score: 0.2, verdict: "needs-work", note: "Нужна работа над тонами и слогами." };
}

export async function POST(req: Request) {
  let payload: SpeechPayload | null;
  try {
    payload = (await req.json()) as SpeechPayload | null;
  } catch {
    return Response.json({ ok: false, error: "invalid payload" }, { status: 400 });
  }

  if (
    typeof payload?.expectedHanzi !== "string" ||
    typeof payload.transcript !== "string" ||
    payload.expectedHanzi.length > MAX_SCORING_FIELD_LENGTH ||
    payload.transcript.length > MAX_SCORING_FIELD_LENGTH
  ) {
    return Response.json({ ok: false, error: "invalid payload" }, { status: 400 });
  }

  if (!hasOpenAIKey() || !(await aiRequestAllowed(req))) {
    return Response.json({ ok: true, eval: localFallback(payload) });
  }

  try {
    const result = await completeJson<SpeechEval>({
      model: "reasoning",
      maxTokens: 200,
      temperature: 0.1,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify({
            expectedHanzi: payload.expectedHanzi,
            expectedPinyin: payload.expectedPinyin,
            transcript: payload.transcript.slice(0, 300),
          }),
        },
      ],
    });
    // An answer without a number would break the whole estimate of the level.
    if (!Number.isFinite(result.score) || result.score < 0 || result.score > 1) {
      throw new Error("score is not a number from 0 to 1");
    }
    return Response.json({ ok: true, eval: result });
  } catch (err) {
    console.error("[speech-eval] OpenAI failure", err);
    return Response.json({ ok: true, eval: localFallback(payload) });
  }
}
