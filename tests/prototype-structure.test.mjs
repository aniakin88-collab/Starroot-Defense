import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("every JavaScript UI lookup resolves to an element in the page", () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const lookups = [...html.matchAll(/\$\(["']([^"']+)["']\)/g)].map((match) => match[1]);
  assert.ok(lookups.length > 0, "expected the game script to use UI lookups");
  const missing = [...new Set(lookups.filter((id) => !ids.has(id)))];
  assert.deepEqual(missing, [], "missing DOM elements would break initialization or gameplay");
});

test("plant card definitions have unique IDs and valid positive costs", () => {
  const block = html.match(/const defs=\[([\s\S]*?)\n\];/);
  assert.ok(block, "plant definitions must remain discoverable in the prototype");
  const entries = [...block[1].matchAll(/\{id:'([^']+)'[^}]*?cost:(\d+)/g)];
  assert.ok(entries.length >= 4, "starter roster unexpectedly shrank");
  const ids = entries.map((entry) => entry[1]);
  assert.equal(new Set(ids).size, ids.length, "duplicate plant IDs break card/placement lookup");
  for (const entry of entries) assert.ok(Number(entry[2]) > 0, `invalid cost for ${entry[1]}`);
});

test("wave count and spawn schedule remain aligned", () => {
  const count = Number(html.match(/const totalWaves=(\d+)/)?.[1]);
  const schedule = html.match(/const spawnCounts=\[([^\]]+)\]/)?.[1];
  assert.ok(Number.isInteger(count) && count > 0, "totalWaves must be a positive integer");
  assert.ok(schedule, "spawn schedule is required");
  const values = schedule.split(",").map((value) => Number(value.trim()));
  assert.equal(values.length, count, "each wave needs exactly one spawn count");
  assert.ok(values.every((value) => Number.isInteger(value) && value > 0), "every wave must spawn at least one enemy");
});

test("battlefield geometry fits inside the declared canvas", () => {
  const width = Number(html.match(/<canvas id="game" width="(\d+)"/)?.[1]);
  const height = Number(html.match(/<canvas id="game" width="\d+" height="(\d+)"/)?.[1]);
  const geometry = html.match(/const W=(\d+),H=(\d+),rows=(\d+),cols=(\d+),left=(\d+),top=(\d+),cw=(\d+),ch=(\d+)/);
  assert.ok(geometry, "expected canonical board geometry");
  const [, w, h, rows, cols, left, top, cw, ch] = geometry.map(Number);
  assert.equal(width, w);
  assert.equal(height, h);
  assert.ok(left + cols * cw <= w, "grid exceeds canvas width");
  assert.ok(top + rows * ch <= h, "grid exceeds canvas height");
});
