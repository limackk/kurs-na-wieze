import test from 'node:test';
import assert from 'node:assert/strict';
import { Sim, predicts, lost, bearing, turnDelta, hdg3 } from '../js/sim.js';
import { views, clock, sum, compare, memory, cube } from '../js/drills.js';

globalThis.localStorage = { getItem: () => null, setItem() {} };
const { buildExam, MOCK } = await import('../js/exam.js');
const { QUESTIONS } = await import('../data/questions.js');

test('pełny egzamin ma 60 różnych pytań', () => {
  const e = buildExam('pelny'); assert.equal(e.items.length, 60); assert.equal(new Set(e.items.map((i) => i.id)).size, 60);
  for (const [s, n] of Object.entries(MOCK)) assert.ok(QUESTIONS.filter((q) => q.subject === s).length >= n, s);
  assert.equal(buildExam('nie-ma'), null); assert.equal(buildExam('bledy'), null);
});
test('kostka: 24 widoki, żaden nie pokazuje przeciwległych ścian', () => {
  const v = views(); assert.equal(v.length, 24); assert.equal(new Set(v.map(String)).size, 24);
  for (const t of v) for (const p of ['UD', 'FB', 'LR']) assert.ok(!(t.includes(p[0]) && t.includes(p[1])));
  assert.ok(v.some((t) => t.join('') === 'UFR')); assert.ok(!v.some((t) => t.join('') === 'URF')); cube();
});
test('ćwiczenia dają poprawne zadania', () => {
  for (let i = 0; i < 2000; i++) {
    const s = sum(); assert.ok(Number.isInteger(s.num), s.q);
    const c = clock(); assert.equal(new Set(c.options).size, 4);
    const m = memory(); assert.equal(new Set(m.options).size, 4);
    const [a, b] = compare().html.match(/>([^<]+)</)[1].split('\n'); void a; void b;
    const k = compare(); const [x, y] = k.html.match(/>([^<]+)</)[1].split('\n'); assert.equal(k.options[0] === 'Takie same', x === y);
  }
});
test('radar: kierunki i separacja', () => {
  assert.equal(bearing({ x: 0, y: 0 }, { x: 1, y: 0 }), 90); assert.equal(turnDelta(350, 10), 20); assert.equal(turnDelta(10, 350), -20); assert.equal(hdg3(0), '360');
  const A = { x: 0, y: 30, hdg: 90, spd: 420, fl: 350, tFl: 350 }, B = { x: 12, y: 30, hdg: 270, spd: 420, fl: 350, tFl: 350 };
  assert.ok(!lost(A, B)); assert.ok(predicts(A, B)); assert.ok(!predicts(A, { ...B, fl: 360, tFl: 360 }));
});
test('radar: zmiana kończy się, a prowadzenie na punkt daje punkty', () => {
  const s = new Sim({ duration: 200 });
  for (let i = 0; i < 3000 && !s.done; i++) { s.step(0.1); s.ac.forEach((a) => { a.direct = true; a.tFl = a.exitFl; }); }
  assert.ok(s.done); assert.ok(s.ok > 0); assert.equal(s.bad, 0);
});
