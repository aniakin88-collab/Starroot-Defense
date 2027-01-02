import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const scriptStart = html.indexOf("<script>") + "<script>".length;
const scriptEnd = html.lastIndexOf("</script>");
assert.ok(scriptStart >= "<script>".length && scriptEnd > scriptStart, "inline game script must exist");
const script = html.slice(scriptStart, scriptEnd);
const helperStart = script.indexOf("function defenderAtEnemyColumn(");
const helperEnd = script.indexOf("function plant(", helperStart);
assert.ok(helperStart >= 0 && helperEnd > helperStart, "combat helpers must remain in the game script");
const context = {};
runInNewContext(script.slice(helperStart, helperEnd) +
  "\nglobalThis.rules = { defenderAtEnemyColumn, enemyAdvanceDistance };", context);
const { defenderAtEnemyColumn, enemyAdvanceDistance } = context.rules;

test("enemy blocking selects only a defender in the same lane and current column", () => {
  const defenders = [
    { id: "other-lane", r: 1, c: 3 },
    { id: "other-column", r: 2, c: 2 },
    { id: "blocker", r: 2, c: 3 }
  ];
  assert.equal(defenderAtEnemyColumn(defenders, 2, 3).id, "blocker");
  assert.equal(defenderAtEnemyColumn(defenders, 4, 3), null);
  assert.equal(defenderAtEnemyColumn(defenders, 2, 8), null);
});

test("enemy movement uses full speed without a slow effect", () => {
  assert.equal(enemyAdvanceDistance(20, 0, 0.5), 10);
});

test("enemy movement is consistently reduced while slowed", () => {
  assert.equal(enemyAdvanceDistance(20, 1.2, 0.5), 4.8);
});

test("slow movement expires at zero and negative time steps do not advance backwards", () => {
  assert.equal(enemyAdvanceDistance(20, 0, 0), 0);
  assert.equal(enemyAdvanceDistance(20, -0.1, 0.5), 10);
  assert.equal(enemyAdvanceDistance(20, 2, -0.5), -4.8);
});
