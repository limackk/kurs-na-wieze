// Logika symulatora radaru, bez DOM, żeby dało się ją testować.
export const SIZE = 60;      // NM
export const RATE = 4;       // sekundy symulacji na sekundę gry
export const GATES = { N: { name: 'NOVIK', x: 30, y: 0 }, E: { name: 'ELTAR', x: 60, y: 30 }, S: { name: 'SOBUR', x: 30, y: 60 }, W: { name: 'WIDAK', x: 0, y: 30 } };
const GATE_WIDTH = 6;
const AIRLINES = [['LOT', 'LOT'], ['RYR', 'Ryanair'], ['WZZ', 'Wizzair'], ['DLH', 'Lufthansa'], ['SAS', 'Scandinavian'], ['BTI', 'Air Baltic']];

export const norm = (h) => ((Math.round(h) % 360) + 360) % 360;
export const hdg3 = (h) => String(norm(h) || 360).padStart(3, '0');
export const bearing = (a, b) => (Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI + 360) % 360;
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const turnDelta = (from, to) => ((to - from + 540) % 360) - 180;
const vel = (a) => ({ x: Math.sin(a.hdg * Math.PI / 180) * a.spd / 3600, y: -Math.cos(a.hdg * Math.PI / 180) * a.spd / 3600 });

export const lost = (a, b) => dist(a, b) < 5 && Math.abs(a.fl - b.fl) < 9.5;

// Czy w ciągu `ahead` sekund para straci separację przy obecnym ruchu?
export function predicts(a, b, ahead = 120) {
  const va = vel(a), vb = vel(b);
  const flAt = (p, t) => { const d = p.tFl - p.fl; return p.fl + Math.sign(d) * Math.min(Math.abs(d), t / 3); };
  for (let t = 0; t <= ahead; t += 5) {
    const dx = a.x + va.x * t - b.x - vb.x * t, dy = a.y + va.y * t - b.y - vb.y * t;
    if (Math.hypot(dx, dy) < 5 && Math.abs(flAt(a, t) - flAt(b, t)) < 9.5) return true;
  }
  return false;
}

export class Sim {
  constructor({ duration = 360, max = 6, random = Math.random } = {}) {
    Object.assign(this, { duration, max, random, time: 0, ac: [], score: 0, ok: 0, bad: 0, lossTime: 0, nextSpawn: 0, events: [], n: 0 });
  }
  r(a, b) { return a + Math.floor(this.random() * (b - a + 1)); }
  spawn() {
    const sides = Object.keys(GATES);
    for (let tries = 0; tries < 20; tries++) {
      const from = sides[this.r(0, 3)], to = sides.filter((s) => s !== from)[this.r(0, 2)];
      const off = this.r(-18, 18), g = GATES[from];
      const p = { x: g.x === 30 ? 30 + off : g.x, y: g.y === 30 ? 30 + off : g.y };
      if (this.ac.some((o) => dist(o, p) < 14)) continue;
      const [code, tel] = AIRLINES[this.r(0, AIRLINES.length - 1)];
      const num = `${this.r(1, 9)}${'ABCDEFGHJKLMNPRSTUWXYZ'[this.r(0, 21)]}${'ABCDEFGHJKLMNPRSTUWXYZ'[this.r(0, 21)]}`;
      const cs = code + num;
      if (this.ac.some((o) => o.cs === cs)) continue;
      const fl = 10 * this.r(29, 37), exitFl = 10 * this.r(29, 37), spd = 10 * this.r(40, 47);
      const hdg = Math.round(bearing(p, { x: 30 + this.r(-6, 6), y: 30 + this.r(-6, 6) }) / 5) * 5;
      const a = { cs, tel: `${tel} ${num}`, ...p, hdg, tHdg: norm(hdg), fl, tFl: fl, spd, tSpd: spd, exit: to, exitFl, direct: false, trail: [], alert: false, loss: false };
      this.ac.push(a); this.n++;
      return a;
    }
    return null;
  }
  step(real) {
    if (this.done) return;
    this.time += real;
    const dt = real * RATE;
    if (this.time >= this.nextSpawn && this.ac.length < this.max && this.time < this.duration - 45) { this.spawn(); this.nextSpawn = this.time + (this.n < 3 ? 6 : 22); }
    for (const a of this.ac) {
      if (a.direct) a.tHdg = bearing(a, GATES[a.exit]);
      const d = turnDelta(a.hdg, a.tHdg); a.hdg = (a.hdg + Math.sign(d) * Math.min(Math.abs(d), 2 * dt) + 360) % 360;
      const f = a.tFl - a.fl; a.fl += Math.sign(f) * Math.min(Math.abs(f), dt / 3);
      const s = a.tSpd - a.spd; a.spd += Math.sign(s) * Math.min(Math.abs(s), dt);
      const v = vel(a); a.x += v.x * dt; a.y += v.y * dt; a.alert = a.loss = false;
    }
    for (let i = 0; i < this.ac.length; i++) for (let j = i + 1; j < this.ac.length; j++) {
      const a = this.ac[i], b = this.ac[j];
      if (lost(a, b)) { a.loss = b.loss = true; this.lossTime += real; this.score -= real * 2; }
      else if (predicts(a, b)) a.alert = b.alert = true;
    }
    this.ac = this.ac.filter((a) => {
      if (a.x >= -0.5 && a.x <= SIZE + 0.5 && a.y >= -0.5 && a.y <= SIZE + 0.5) return true;
      const near = dist(a, GATES[a.exit]) <= GATE_WIDTH, level = Math.abs(a.fl - a.exitFl) < 1;
      if (near && level) { this.score += 10; this.ok++; } else { this.score -= 5; this.bad++; }
      this.events.push({ cs: a.cs, ok: near && level, why: near && level ? 'przekazany poprawnie' : near ? 'zły poziom na wyjściu' : 'wyleciał poza punktem wyjścia' });
      return false;
    });
    if (this.time >= this.duration) this.done = true;
  }
}
