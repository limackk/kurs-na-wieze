// Generatory zadań rozgrzewkowych. Każde zadanie: {q, html?, options: [poprawna, ...], svg?} albo {q, num}.
import { int, pick, shuffle } from './ui.js';
import { hdg3, norm } from './sim.js';

/* ---------- kostka ---------- */
const SYM = {
  kropka: (c) => `<circle cx="50" cy="50" r="20" class="g"/>`,
  ring: () => `<circle cx="50" cy="50" r="24" class="h" stroke-width="9"/>`,
  kwadrat: () => `<rect x="29" y="29" width="42" height="42" class="g"/>`,
  ramka: () => `<rect x="27" y="27" width="46" height="46" class="h" stroke-width="8"/>`,
  plus: () => `<path d="M50 20v60M20 50h60" class="h" stroke-width="13"/>`,
  iks: () => `<path d="M27 27l46 46M73 27L27 73" class="h" stroke-width="12"/>`,
};
const face = (s, m) => `<g transform="matrix(${m.join(' ')})"><rect width="100" height="100" class="f"/>${SYM[s]()}</g>`;
const C = 0.6928, S = 0.4; // rzut izometryczny ścianek o boku 80
export const cubeSvg = ([t, f, r]) => `<svg viewBox="-75 -5 150 170" aria-hidden="true">${face(t, [C, S, -C, S, 0, 0])}${face(f, [C, S, 0, 0.8, -100 * C, 100 * S])}${face(r, [C, -S, 0, 0.8, 0, 200 * S])}</svg>`;
export const netSvg = (n) => `<svg class="fig" viewBox="-2 -2 404 304" role="img" aria-label="Siatka sześcianu">${[['U', 100, 0], ['L', 0, 100], ['F', 100, 100], ['R', 200, 100], ['B', 300, 100], ['D', 100, 200]].map(([k, x, y]) => face(n[k], [1, 0, 0, 1, x, y])).join('')}</svg>`;

// 24 obroty sześcianu; stan to [U,F,R,B,L,D]
export function views() {
  const seen = new Map(), todo = [['U', 'F', 'R', 'B', 'L', 'D']];
  while (todo.length) {
    const s = todo.pop(), k = s.join('');
    if (seen.has(k)) continue;
    seen.set(k, s);
    const [U, F, R, B, L, D] = s;
    todo.push([U, R, B, L, F, D], [F, D, R, U, L, B]);
  }
  return [...seen.values()].map(([U, F, R]) => [U, F, R]);
}
const VIEWS = views();
const VALID = new Set(VIEWS.map((v) => v.join('')));
export function cube() {
  const names = shuffle(Object.keys(SYM)), n = Object.fromEntries('UFRBLD'.split('').map((k, i) => [k, names[i]]));
  const good = pick(VIEWS), wrong = [], seen = new Set();
  while (wrong.length < 3) {
    const v = shuffle('UFRBLD'.split('')).slice(0, 3), id = [...v].sort().join('');
    if (!VALID.has(v.join('')) && !seen.has(id)) { seen.add(id); wrong.push(v); }
  }
  const draw = (v) => cubeSvg(v.map((k) => n[k]));
  return { q: 'Która kostka powstanie z tej siatki? Znaki są na zewnątrz.', html: netSvg(n), options: [good, ...wrong].map(draw), svg: true };
}

/* ---------- kierunki ---------- */
const plane = (x, y, rot, c) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(1.5)" fill="${c}" d="M0-13c2 0 2.6 3 2.6 6v3L13 4v3L2.600 4v5l3.600 3v2L0 12.500l-6.200 1.500v-2l3.600-3V4L-13 7V4L-2.600-4v-3c0-3 .6-6 2.600-6z"/>`;
export function clock() {
  const h = 30 * int(1, 12), rel = int(1, 12), brg = (h + rel * 30) * Math.PI / 180;
  const others = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((x) => x !== rel)).slice(0, 3);
  const mirror = 12 - rel || 12;
  if (mirror !== rel && !others.includes(mirror)) others[0] = mirror;
  return { q: 'Na której godzinie pilot szarego samolotu zobaczy czerwony?', html: `<svg class="fig" viewBox="0 0 300 300" role="img" aria-label="Szary samolot leci kursem ${hdg3(h)}, czerwony jest w kierunku ${hdg3(h + rel * 30)}"><circle cx="150" cy="150" r="140" class="h" stroke-width="1" opacity=".3"/><text x="150" y="28" text-anchor="middle">N</text>${plane(150, 150, h, 'var(--soft)')}${plane(150 + 100 * Math.sin(brg), 150 - 100 * Math.cos(brg), 30 * int(0, 11), 'var(--red)')}</svg>`, options: [rel, ...others].map(String) };
}

/* ---------- rachunki ---------- */
const SUMS = [
  () => { const h = 10 * int(1, 36); return [`Kurs przeciwny do ${hdg3(h)}?`, norm(h + 180) || 360]; },
  () => { const h = 10 * int(1, 36), t = 10 * int(3, 12), left = Math.random() < .5; return [`Lecisz kursem ${hdg3(h)} i skręcasz o ${t}° w ${left ? 'lewo' : 'prawo'}. Nowy kurs?`, norm(h + (left ? -t : t)) || 360]; },
  () => { const v = pick([120, 180, 240, 300, 360, 420, 480]), m = int(2, 9); return [`${v} kt przez ${m} min. Ile mil?`, v / 60 * m]; },
  () => { const v = pick([180, 240, 300, 360, 420, 480]), m = int(2, 9); return [`${v / 60 * m} NM przy prędkości ${v} kt. Ile minut?`, m]; },
  () => { const a = int(4, 9), d = 10 * int(9, 18); return [`Z FL${d + a * 10} do FL${d}. Ile stóp w dół?`, a * 1000]; },
  () => { const t = int(3, 12); return [`Do zniżenia ${t} 000 ft według reguły 3:1. Ile mil?`, t * 3]; },
  () => { const h = int(6, 20), m = int(20, 55), p = int(12, 58), s = h * 60 + m + p; return [`Odlot ${String(h).padStart(2, '0')}:${m}, lot trwa ${p} min. Przylot? Wpisz cztery cyfry.`, Math.floor(s / 60) * 100 + s % 60]; },
  () => { const a = int(23, 78), b = int(14, 69); return [`${a} + ${b}?`, a + b]; },
  () => { const a = int(3, 9), b = int(12, 29); return [`${a} × ${b}?`, a * b]; },
];
export const sum = () => { const [q, num] = pick(SUMS)(); return { q, num }; };

/* ---------- porównywanie ---------- */
const AZ = 'ABCDEFGHJKLMNPRSTUWXYZ';
export function compare() {
  const word = `${pick(['LOT', 'RYR', 'WZZ', 'DLH', 'SPKLM', 'BTI', 'ENT'])}${int(1, 9)}${int(0, 9)}${pick(AZ)}${pick(AZ)}  ${pick(['EPWA', 'EPGD', 'EPKK', 'EPMO', 'EPPO'])}  ${int(0, 7)}${int(0, 7)}${int(0, 7)}${int(0, 7)}`;
  let other = word; const same = Math.random() < .5;
  while (!same && other === word) {
    const c = other.split(''), i = pick(c.map((_, k) => k).filter((k) => c[k] !== ' ' && c[k + 1] && c[k + 1] !== ' '));
    if (Math.random() < .6) [c[i], c[i + 1]] = [c[i + 1], c[i]]; else c[i] = /\d/.test(c[i]) ? String(int(0, 7)) : pick(AZ);
    other = c.join('');
  }
  return { q: 'Czy oba wiersze są takie same?', html: `<p class="code" style="font-size:clamp(17px,4.500vw,24px);white-space:pre-wrap">${word}\n${other}</p>`, options: same ? ['Takie same', 'Różne'] : ['Różne', 'Takie same'], fixed: true };
}

/* ---------- pamięć pasków ---------- */
export function memory() {
  const cs = shuffle(['LOT3KA', 'RYR81F', 'WZZ7NP', 'DLH5TC', 'SAS92M', 'BTI4RL', 'ENT6GS']).slice(0, 4);
  const fl = shuffle([80, 90, 100, 110, 120, 130, 140]).slice(0, 4), to = shuffle(['EPGD', 'EPKK', 'EPPO', 'EPWR', 'EPKT', 'EPRZ']).slice(0, 4);
  const i = int(0, 3), html = cs.map((c, k) => `<div class="strip"><span>${c}</span><span><b>FL${fl[k]}</b></span><span class="cell">${to[k]}</span></div>`).join('');
  const rest = (a) => shuffle(a.filter((_, k) => k !== i));
  const ask = pick([
    [`Na jakim poziomie był ${cs[i]}?`, [fl[i], ...rest(fl)].map((x) => `FL${x}`)],
    [`Dokąd leciał ${cs[i]}?`, [to[i], ...rest(to)]],
    [`Kto był na FL${fl[i]}?`, [cs[i], ...rest(cs)]],
  ]);
  return { show: `<div class="bay">${html}</div>`, seconds: 9, q: ask[0], options: ask[1] };
}

export const DRILLS = {
  rachunki: { name: 'Rachunki kontrolera', what: 'Kursy, czas, zniżanie. Wpisujesz wynik.', n: 12, limit: 240, make: sum },
  kierunki: { name: 'Na której godzinie', what: 'Obracasz obraz w głowie tak, jak widzi go pilot.', n: 12, limit: 120, make: clock },
  kostka: { name: 'Składanie kostki', what: 'Wyobraźnia przestrzenna.', n: 8, limit: 240, make: cube },
  pamiec: { name: 'Pamięć pasków', what: 'Dziewięć sekund na cztery paski, potem pytanie.', n: 6, limit: 180, make: memory },
  porownania: { name: 'Porównywanie znaków', what: 'Szybkie wyłapywanie zamienionych liter i cyfr.', n: 20, limit: 90, make: compare },
};
