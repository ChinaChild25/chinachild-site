import assert from "node:assert/strict";
import test from "node:test";

import { updateAbility, type EngineState } from "../../lib/diagnostic/cat-engine.ts";

const after = (difficulty: number, correct: boolean): number => {
  const state = { ability: 0, standardError: 1.5, asked: new Set(), history: [], lastType: null, consecutiveSameType: 0 } as unknown as EngineState;
  updateAbility(state, { id: "q", type: "A", hsk: 2, difficulty } as never, correct, 10_000);
  return state.ability;
};

test("a hard question answered right raises the level more, a simple one answered wrong lowers it more", () => {
  assert.ok(after(1, true) > after(-1, true));
  assert.ok(after(-1, false) < after(1, false));
});
