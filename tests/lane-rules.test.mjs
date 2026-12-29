import test from "node:test";
import assert from "node:assert/strict";
import { laneForSpawn } from "../src/lane-rules.mjs";

test("a five-lane wave visits every lane before repeating", () => {
  const lanes = Array.from({ length: 5 }, (_, index) => laneForSpawn(1, index));
  assert.deepEqual([...lanes].sort((a, b) => a - b), [0, 1, 2, 3, 4]);
  assert.equal(laneForSpawn(1, 5), laneForSpawn(1, 0));
});

test("each wave starts at a deterministic shifted lane", () => {
  for (let wave = 1; wave <= 25; wave += 1) assert.equal(laneForSpawn(wave, 0), ((wave - 1) * 3) % 5);
  assert.notEqual(laneForSpawn(1, 0), laneForSpawn(2, 0));
});

test("spawn ordering is repeatable and always remains in bounds", () => {
  const sequence = wave => Array.from({ length: 17 }, (_, i) => laneForSpawn(wave, i));
  assert.deepEqual(sequence(4), sequence(4));
  assert.ok(sequence(4).every(lane => lane >= 0 && lane < 5));
});

test("invalid wave, spawn index, or lane count is rejected", () => {
  assert.throws(() => laneForSpawn(0, 0), RangeError);
  assert.throws(() => laneForSpawn(1, -1), RangeError);
  assert.throws(() => laneForSpawn(1, 0, 0), RangeError);
});
