import test from "node:test";
import assert from "node:assert/strict";
import { validatePlacement, purchaseResult } from "../src/placement-rules.mjs";

test("accepts an empty in-bounds tile", () => {
  assert.deepEqual(validatePlacement({ row: 4, col: 8, rows: 5, cols: 9 }), { ok: true, reason: null });
});
test("rejects occupied and out-of-bounds tiles", () => {
  assert.equal(validatePlacement({ row: 0, col: 0, rows: 5, cols: 9, occupied: true }).reason, "occupied");
  assert.equal(validatePlacement({ row: 5, col: 0, rows: 5, cols: 9 }).reason, "out-of-bounds");
  assert.equal(validatePlacement({ row: 0, col: -1, rows: 5, cols: 9 }).reason, "out-of-bounds");
});
test("rejects malformed coordinates and dimensions", () => {
  assert.equal(validatePlacement({ row: 1.5, col: 0, rows: 5, cols: 9 }).reason, "invalid-coordinate");
  assert.equal(validatePlacement({ row: 0, col: 0, rows: 0, cols: 9 }).reason, "invalid-coordinate");
});
test("allows exact-cost purchases and deducts once", () => {
  assert.deepEqual(purchaseResult(50, 50), { ok: true, balance: 0, reason: null });
});
test("rejects unaffordable and invalid purchases without spending", () => {
  assert.deepEqual(purchaseResult(49, 50), { ok: false, balance: 49, reason: "insufficient-resources" });
  assert.equal(purchaseResult(-1, 10).reason, "invalid-amount");
  assert.equal(purchaseResult(10, NaN).reason, "invalid-amount");
});
