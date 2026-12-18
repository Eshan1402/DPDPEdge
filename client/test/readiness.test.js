import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreReadiness, QUESTIONS, MAX_SCORE } from "../src/data/readiness.js";

const all = v => QUESTIONS.map(() => v);

test("12 questions worth 2 each, as in the brief", () => {
  assert.equal(QUESTIONS.length, 12);
  assert.equal(MAX_SCORE, 24);
});

test("all Yes scores 24, Switched on, no gaps", () => {
  const r = scoreReadiness(all(2));
  assert.deepEqual([r.score, r.band.name, r.gaps], [24, "Switched on", []]);
});

test("all No scores 0, Switched off, three gaps", () => {
  const r = scoreReadiness(all(0));
  assert.deepEqual([r.score, r.band.name, r.gaps.length], [0, "Switched off", 3]);
});

test("band edges follow the brief: 0-5 off, 6-12 flickering, 13-19 warming, 20-24 on", () => {
  const score = n => scoreReadiness(QUESTIONS.map((_, i) => (i < n ? 1 : 0))).band.name; // n Partly answers = n points
  assert.equal(score(5), "Switched off");
  assert.equal(score(6), "Flickering");
  assert.equal(score(12), "Flickering");
  const yes = n => scoreReadiness(QUESTIONS.map((_, i) => (i < n ? 2 : 1))).band.name; // 12 + n points
  assert.equal(yes(1), "Warming up");
  assert.equal(yes(7), "Warming up");
  assert.equal(yes(8), "Switched on");
});

test("gaps rank No before Partly, then by penalty weight", () => {
  const a = all(2);
  a[8] = 0;   // training: weight 1
  a[9] = 0;   // encryption: weight 3
  a[0] = 1;   // inventory: partly, weight 3
  a[3] = 0;   // retention: weight 1
  assert.deepEqual(scoreReadiness(a).gaps, [9, 3, 8]);
});
