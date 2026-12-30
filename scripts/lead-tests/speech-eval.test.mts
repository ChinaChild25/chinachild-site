import assert from "node:assert/strict";
// @ts-expect-error Runtime is Node 24; this repository retains Node 20 type declarations.
import { registerHooks } from "node:module";
import test from "node:test";

const hooks = registerHooks({
  resolve(specifier: string, context: { parentURL?: string }, next: (specifier: string, context: { parentURL?: string }) => unknown) {
    if (specifier === "server-only") return { url: "data:text/javascript,export {}", shortCircuit: true };
    if (specifier === "@/lib/diagnostic/ai-limit") {
      return { url: "data:text/javascript,export const aiRequestAllowed = () => true", shortCircuit: true };
    }
    if (specifier === "@/lib/diagnostic/openai-server") {
      return next(new URL("../../lib/diagnostic/openai-server.ts", import.meta.url).href, context);
    }
    return next(specifier, context);
  },
});
const { POST } = await import("../../app/api/speech-eval/route.ts");
hooks.deregister();

async function evaluate(expectedHanzi: string, transcript: string) {
  const response = await POST(new Request("https://example.test/api/speech-eval", {
    method: "POST",
    body: JSON.stringify({ expectedHanzi, transcript, expectedPinyin: "xièxie" }),
  }));
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.ok, true);
  return result.eval;
}

test("fallback counts each recognized character at most once", async (t) => {
  t.mock.method(console, "error", () => {});
  const fetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("unexpected provider request");
  });
  const previousKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;
  t.after(() => {
    if (previousKey !== undefined) process.env.OPENAI_API_KEY = previousKey;
  });

  for (const [expected, heard, score, verdict] of [
    ["谢 谢", "谢", 0.6, "understandable"],
    ["谢 谢", " 谢谢 ", 1, "native"],
    ["谢谢你", "谢", 0.2, "needs-work"],
    ["谢谢", "  ", 0, "needs-work"],
  ] as const) {
    const result = await evaluate(expected, heard);
    assert.deepEqual([result.score, result.verdict], [score, verdict], `${expected} / ${heard}`);
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("provider scores at 0 and 1 are accepted; invalid scores use local scoring", async (t) => {
  const previousKey = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = "local-fixture-only";
  t.after(() => {
    if (previousKey === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = previousKey;
  });

  let completion: string;
  const fetch = t.mock.method(globalThis, "fetch", async (url: string) => {
    assert.equal(url, "https://api.openai.com/v1/chat/completions");
    return Response.json({ choices: [{ message: { content: completion } }] });
  });
  t.mock.method(console, "error", () => {});

  const reply = { verdict: "understandable", note: "Ответ провайдера." };
  for (const score of [0, 0.75, 1]) {
    completion = JSON.stringify({ score, ...reply });
    assert.deepEqual(await evaluate("谢谢", "谢"), { score, ...reply });
  }
  for (const scoreJson of ["-0.01", "1.01", "1e400", '"0.8"', "null"]) {
    completion = `{"score":${scoreJson},"verdict":"native","note":"Ответ провайдера."}`;
    const result = await evaluate("谢谢", "谢");
    assert.deepEqual([result.score, result.verdict], [0.6, "understandable"], scoreJson);
    assert.notEqual(result.note, reply.note);
  }
  assert.equal(fetch.mock.callCount(), 8);
});
