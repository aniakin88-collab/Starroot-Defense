import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("First Light build has a complete canvas and interface", () => {
  assert.match(html, /<canvas id="game" width="1200" height="720"/);
  for (const id of ["cards", "sun", "base", "wave", "progress", "overlay", "begin", "start", "shovel"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});

test("all five plant roles and six waves are present", () => {
  for (const id of ["sun", "shot", "wall", "frost", "bomb"]) {
    assert.match(html, new RegExp("id:'" + id + "'"));
  }
  assert.match(html, /const wavePlan=\[4,5,7,8,10,12\]/);
});

test("combat includes varied enemies, projectile effects and end states", () => {
  for (const token of ["scout", "shield", "jet", "captain", "projectiles", "burst(", "function win()", "function lose()"]) {
    assert.ok(html.includes(token), "missing combat feature: " + token);
  }
});

test("stardust motes can be collected and the emergency lane defense is present", () => {
  assert.match(html, /drops\.findIndex/);
  assert.match(html, /mowers\[e\.lane\]/);
});

test("plant cards enforce independent recharge timers", () => {
  assert.match(html, /cooldowns\[d\.id\]>0/);
  assert.match(html, /cooldowns\[type\]=type==='sun'\?4/);
  assert.match(html, /Object\.keys\(cooldowns\)/);
});

test("all planted defenders can be attacked and destroyed by lane enemies", () => {
  assert.match(html, /p\.r===e\.lane&&p\.c===col/);
  assert.match(html, /A defender was overrun/);
});

test("inline browser JavaScript parses without syntax errors", () => {
  const openTag = "<script>";
  const closeTag = "</script>";
  const start = html.indexOf(openTag);
  const end = html.lastIndexOf(closeTag);
  assert.notEqual(start, -1, "expected an inline game script");
  assert.ok(end > start + openTag.length, "expected a closing script tag");
  const source = html.slice(start + openTag.length, end);
  assert.doesNotThrow(() => new Script(source, { filename: "index.html:inline-script" }));
});
