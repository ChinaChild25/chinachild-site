import assert from "node:assert/strict";
import test from "node:test";

import { predictMonthsToNextLevel } from "../../lib/diagnostic/cat-engine.ts";
import { hskTestQuestions } from "../../lib/hsk-test/questions.ts";
import { isAnswerCorrect } from "../../lib/hsk-test/scoring.ts";
import type { HskTestQuestion } from "../../lib/hsk-test/types.ts";

const all: HskTestQuestion[] = Object.values(hskTestQuestions).flat();
const ordered = all.flatMap((question) => (question.type === "sentence_order" ? [question] : []));

test("every sentence can be built from its tiles, each used once", () => {
  assert.ok(ordered.length >= 18);
  for (const question of ordered) {
    for (const order of [question.correctOrder, ...(question.alsoCorrect ?? [])]) {
      assert.deepEqual([...order].sort((a, b) => a - b), question.tiles.map((_, index) => index), question.id);
      assert.equal(isAnswerCorrect(question, order).correct, true, question.id);
    }
  }
});

test("two identical tiles are interchangeable, another order is still wrong", () => {
  const question = ordered.find((item) => item.id === "hsk3_q12");
  assert.ok(question);
  assert.equal(isAnswerCorrect(question, [2, 1, 3, 0, 4]).correct, true);
  assert.equal(isAnswerCorrect(question, [2, 0, 4, 1, 3]).correct, false);
});

test("the forecast is shorter for a visitor close to the next level", () => {
  const months = (ability: number) => predictMonthsToNextLevel({ ability, currentHsk: 2, minutesPerDay: 15 });
  assert.ok(months(0.4) < months(-0.5));
});
