import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, SUBJECTS } from '../data/questions.js';
import { LESSONS, MODULES } from '../data/lessons.js';
import { SOURCES, STAGES, DECKS } from '../data/path.js';
import { LISTENING, SPEAKING, CRITERIA, listeningLevel } from '../data/ksej.js';
import { DIAGRAMS, SCENES } from '../js/diagrams.js';

test('pytania: cztery różne odpowiedzi, wyjaśnienie, istniejąca lekcja', () => {
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, QUESTIONS.length);
  for (const q of QUESTIONS) {
    assert.equal(new Set(q.options).size, 4, q.id); assert.ok(q.why && q.q, q.id);
    assert.ok(SUBJECTS[q.subject], q.id); assert.ok(LESSONS.some((l) => l.id === q.lesson), `${q.id} ${q.lesson}`);
  }
});
test('poprawna odpowiedź nie zdradza się długością', () => {
  const longest = QUESTIONS.filter((q) => q.options.slice(1).every((o) => o.length < q.options[0].length)).length;
  assert.ok(longest / QUESTIONS.length < 0.5, `${longest} z ${QUESTIONS.length}`);
});
test('lekcje: źródła, moduły i ilustracje istnieją', () => {
  for (const l of LESSONS) {
    assert.ok(MODULES.some((m) => m.id === l.module)); l.src.forEach((s) => assert.ok(SOURCES[s], `${l.id} ${s}`)); assert.ok(l.key.length);
    for (const m of l.body.matchAll(/data-diagram="(\w+)"/g)) assert.ok(DIAGRAMS[m[1]], m[1]);
  }
  STAGES.forEach((s) => s.src.forEach((k) => assert.ok(SOURCES[k], k))); DECKS.forEach((d) => assert.ok(d.cards.every((c) => c.length === 2)));
});
test('KSEJ Listening ma format S-ATCL', () => {
  for (const s of LISTENING) { assert.equal(s.tracks.length, 6); for (const t of s.tracks) { assert.equal(t.q.length, 4); for (const [, o] of t.q) assert.equal(new Set(o).size, 3); } }
  for (const s of SPEAKING) { assert.ok(SCENES[s.scene]); for (const c of [...s.t1.cues, ...s.t2.cues]) assert.match(c, /“.+”/); }
  assert.equal(CRITERIA.length, 6);
});
test('KSEJ Listening: tabela punktów i powtórek', () => {
  const table = { 24: [4, 4, 4, 4, 4, 3], 23: [4, 4, 4, 4, 3, 3], 22: [4, 4, 4, 3, 3, 3], 21: [4, 4, 3, 3, 3, 3], 20: [3, 3, 3, 3, 3, 3] };
  for (const [p, row] of Object.entries(table)) row.forEach((lv, r) => assert.equal(listeningLevel(Number(p), r), lv, `${p}/${r}`));
});
