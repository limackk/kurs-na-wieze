import { $, $$, esc, int, pick, mmss } from './ui.js';
import { store } from './store.js';
import { Sim, SIZE, GATES, norm, hdg3, turnDelta, bearing } from './sim.js';

const level100 = (fl) => (fl % 100 ? digits(fl) : `${digits(fl / 100)} hundred`); // AIP Polska GEN 1.7: pełne setki jako „hundred”
const digits = (s) => String(s).split('').map((d) => ({ 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'niner' })[d]).join(' ');
const sums = [
  () => { const a = 10 * int(29, 37), b = 10 * int(1, 9); return [`FL${a} minus ${b}`, a - b]; },
  () => { const v = pick([240, 300, 360, 420, 480]), m = int(2, 6); return [`${v} kt przez ${m} min, ile NM`, v / 60 * m]; },
  () => { const h = 10 * int(1, 36); return [`Kurs przeciwny do ${hdg3(h)}`, norm(h + 180) || 360]; },
  () => { const a = int(12, 48), b = int(13, 39); return [`${a} + ${b}`, a + b]; },
];

export function radarView(main) {
  let sim = null, sel = null, raf = 0, last = 0, sum = null, sumAt = 0, sumOk = 0, paused = false, lastUi = 0;
  main.innerHTML = `<div class="wrap"><div class="head"><h1>Symulator radaru</h1><p class="lead">Sektor 60 na 60 mil, do sześciu samolotów, sześć minut. Czas płynie cztery razy szybciej niż w rzeczywistości.</p></div>
    <div class="cols"><div class="panel"><h2>Zadanie</h2><ul><li>Doprowadź każdy samolot do jego punktu wyjścia na zadanym poziomie.</li><li>Utrzymuj 5 NM albo 1000 ft.</li><li>Co jakiś czas pojawi się rachunek. Odpowiadaj, nie gubiąc ruchu.</li></ul></div>
    <div class="panel"><h2>Punkty</h2><ul><li>Poprawne przekazanie: +10</li><li>Zły punkt lub poziom: −5</li><li>Każda sekunda bez separacji: −2</li><li>Rachunek: +2</li></ul><button class="btn" id="go">Zacznij zmianę</button></div></div>
    <p class="srcs" style="margin-top:18px">To uproszczony trening podzielności uwagi, a nie kopia testu FEAST ani systemu operacyjnego. Punkty i ruch są zmyślone.</p></div>`;
  $('#go').onclick = start;

  function start() {
    sim = new Sim(); sum = null; sumAt = 20; sumOk = 0; paused = false;
    main.innerHTML = `<div class="wrap" style="padding-top:20px"><div class="bar"><h1 style="font-size:25px">Sektor</h1><div class="row"><span id="pts" style="font:700 18px var(--mono)"></span><span class="clock" id="clock"></span><button class="btn ghost" id="pause">Pauza</button></div></div>
      <div class="sim"><canvas id="cv" width="900" height="900" role="img" aria-label="Ekran radaru. Samoloty wybierzesz też przyciskami obok."></canvas>
      <div style="display:grid;gap:14px"><div class="pick" id="pick" aria-label="Samoloty"></div>
      <div class="panel" style="padding:14px"><p id="info" style="margin-bottom:10px">Wybierz samolot.</p><div class="ctl" id="ctl">
        <button class="btn ghost" data-c="h-30">◀ 30°</button><button class="btn" data-c="dct">Na punkt</button><button class="btn ghost" data-c="h30">30° ▶</button>
        <button class="btn ghost" data-c="h-10">◀ 10°</button><button class="btn" data-c="xfl">Poziom wyjścia</button><button class="btn ghost" data-c="h10">10° ▶</button>
        <button class="btn ghost" data-c="f-10">FL −10</button><button class="btn ghost" data-c="f10">FL +10</button><button class="btn ghost" data-c="s-20">−20 kt</button><button class="btn ghost" data-c="s20">+20 kt</button></div></div>
      <form class="panel" id="sum" style="padding:14px" autocomplete="off"><label for="ans" id="sumq">Rachunek pojawi się za chwilę.</label><div class="row" style="margin-top:8px;flex-wrap:nowrap"><input id="ans" type="text" inputmode="numeric" disabled style="width:110px"><button class="btn" disabled>OK</button></div></form>
      <p class="log panel" id="log" lang="en" tabindex="0" aria-label="Korespondencja" style="padding:10px 12px"></p></div></div></div>`;
    $('#cv').onclick = (e) => { const r = e.target.getBoundingClientRect(), p = { x: (e.clientX - r.left) / r.width * SIZE, y: (e.clientY - r.top) / r.height * SIZE }; const near = sim.ac.map((a) => [Math.hypot(a.x - p.x, a.y - p.y), a]).sort((a, b) => a[0] - b[0])[0]; if (near && near[0] < 6) { sel = near[1]; ui(true); } };
    $$('#ctl button').forEach((b) => b.onclick = () => command(b.dataset.c));
    $('#pause').onclick = (e) => { paused = !paused; e.target.textContent = paused ? 'Wznów' : 'Pauza'; };
    $('#sum').onsubmit = (e) => {
      e.preventDefault(); if (!sum) return;
      const ok = Number($('#ans').value) === sum[1];
      if (ok) { sim.score += 2; sumOk++; }
      $('#sumq').textContent = ok ? 'Dobrze.' : `Poprawnie: ${sum[1]}.`;
      sum = null; sumAt = sim.time + 22; $('#ans').value = ''; $('#ans').disabled = $('#sum button').disabled = true;
    };
    last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); window.scrollTo(0, 0);
  }

  const say = (text) => { const l = $('#log'); l.insertAdjacentHTML('afterbegin', `${esc(text)}<br>`); while (l.childNodes.length > 40) l.lastChild.remove(); };
  function command(c) {
    if (!sel || !sim.ac.includes(sel) || paused) return;
    const a = sel, n = Number(c.slice(1));
    if (c === 'dct') { say(`${a.tel}, ${a.direct ? 'proceed' : 'resume own navigation'} direct ${GATES[a.exit].name}.`); a.direct = true; }
    else if (c === 'xfl') level(a, a.exitFl);
    else if (c[0] === 'h') { a.direct = false; const t = norm(Math.round((norm(a.tHdg) + n) / 5) * 5); a.tHdg = t; say(`${a.tel}, turn ${turnDelta(a.hdg, t) < 0 ? 'left' : 'right'} heading ${digits(hdg3(t))}.`); }
    else if (c[0] === 'f') level(a, Math.min(410, Math.max(250, a.tFl + n)));
    else { a.tSpd = Math.min(500, Math.max(360, a.tSpd + n)); say(`${a.tel}, ${a.tSpd < a.spd ? 'reduce' : 'increase'} speed ${digits(a.tSpd)} knots.`); }
    ui(true);
  }
  function level(a, fl) {
    if (fl === a.tFl) return;
    a.tFl = fl; say(`${a.tel}, ${fl > a.fl ? 'climb' : 'descend'} flight level ${level100(fl)}.`);
  }

  function ui(force) {
    if (!force && performance.now() - lastUi < 300) return;
    lastUi = performance.now();
    $('#clock').textContent = mmss(Math.max(0, sim.duration - sim.time)); $('#pts').textContent = `${Math.round(sim.score)} pkt`;
    const list = sim.ac.map((a) => a.cs).join();
    const p = $('#pick');
    if (p.dataset.l !== list) { p.dataset.l = list; p.innerHTML = sim.ac.map((a) => `<button data-cs="${a.cs}">${a.cs}</button>`).join(''); $$('button', p).forEach((b) => b.onclick = () => { sel = sim.ac.find((a) => a.cs === b.dataset.cs); ui(true); }); }
    $$('button', p).forEach((b) => { const a = sim.ac.find((x) => x.cs === b.dataset.cs); b.setAttribute('aria-pressed', a === sel); b.textContent = `${a.cs}${a.loss ? ' !!' : a.alert ? ' !' : ''}`; });
    if (sel && !sim.ac.includes(sel)) sel = null;
    $$('#ctl button').forEach((b) => { b.disabled = !sel; });
    $('#info').innerHTML = sel ? `<strong>${sel.cs}</strong> do <strong>${GATES[sel.exit].name}</strong> na <strong>FL${sel.exitFl}</strong><br><span style="font:500 14px var(--mono)">kurs ${hdg3(sel.hdg)} FL${Math.round(sel.fl)}${Math.abs(sel.tFl - sel.fl) > .5 ? `→${sel.tFl}` : ''} ${Math.round(sel.spd)} kt</span>` : 'Wybierz samolot na ekranie albo z listy.';
  }

  function draw() {
    const cv = $('#cv'), g = cv.getContext('2d'), k = cv.width / SIZE; const small = cv.clientWidth < 480, fs = small ? 31 : 18;
    g.fillStyle = '#0b2527'; g.fillRect(0, 0, 900, 900); g.strokeStyle = '#1b4346'; g.lineWidth = 1.5;
    for (const r of [10, 20, 30]) { g.beginPath(); g.arc(450, 450, r * k, 0, 7); g.stroke(); }
    g.font = `700 ${fs}px "Overpass Mono", monospace`; g.textAlign = 'center';
    for (const [s, p] of Object.entries(GATES)) {
      const on = sel?.exit === s; g.fillStyle = g.strokeStyle = on ? '#f5e6b3' : '#7fa9a5'; g.lineWidth = on ? 8 : 5; g.beginPath();
      if (p.y === 30) { g.moveTo(p.x * k, 24 * k); g.lineTo(p.x * k, 36 * k); } else { g.moveTo(24 * k, p.y * k); g.lineTo(36 * k, p.y * k); } g.stroke();
      g.fillText(p.name, s === 'E' ? 900 - fs * 2.2 : s === 'W' ? fs * 2.2 : 450, s === 'N' ? fs + 8 : s === 'S' ? 884 : 456);
    }
    g.textAlign = 'left';
    for (const a of sim.ac) {
      const x = a.x * k, y = a.y * k, c = a.loss ? '#ff7a5c' : a.alert ? '#ffd166' : a === sel ? '#ffffff' : '#a8e6d5';
      g.fillStyle = '#4f8580'; a.trail.forEach((t) => g.fillRect(t[0] * k - 2, t[1] * k - 2, 4, 4));
      g.strokeStyle = g.fillStyle = c; g.lineWidth = 2;
      const v = a.spd / 60, r = a.hdg * Math.PI / 180; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(r) * v * k, y - Math.cos(r) * v * k); g.stroke();
      g.fillRect(x - 6, y - 6, 12, 12); if (a === sel) g.strokeRect(x - 13, y - 13, 26, 26);
      if (a.loss || a.alert) { g.beginPath(); g.arc(x, y, 2.5 * k, 0, 7); g.stroke(); }
      const w = fs * 6.6, lx = x > 900 - w - 20 ? x - w - 14 : x + 18, ly = y < fs * 4 ? y + fs + 14 : y - fs - 14;
      const arrow = a.tFl - a.fl > .5 ? '↑' : a.tFl - a.fl < -.5 ? '↓' : ' ';
      g.fillText(a.cs, lx, ly); g.fillText(`${Math.round(a.fl)}${arrow}${a.exitFl}`, lx, ly + fs); g.fillText(GATES[a.exit].name, lx, ly + 2 * fs);
    }
    if (paused) { g.fillStyle = '#eaf4f1'; g.textAlign = 'center'; g.fillText('PAUZA', 450, 440); }
  }

  let trailAt = 0;
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (!paused) {
      sim.step(dt);
      if (sim.time - trailAt > 1.5 || sim.time < trailAt) { trailAt = sim.time; sim.ac.forEach((a) => { a.trail.push([a.x, a.y]); if (a.trail.length > 5) a.trail.shift(); }); }
      sim.events.splice(0).forEach((e) => say(`${e.cs}: ${e.why}`));
      if (!sum && sim.time > sumAt && sim.time < sim.duration - 15) { sum = pick(sums)(); $('#sumq').textContent = `${sum[0]}?`; $('#ans').disabled = $('#sum button').disabled = false; }
    }
    if (sim.done) return end();
    draw(); ui(); raf = requestAnimationFrame(loop);
  }
  function end() {
    const s = Math.round(sim.score); const prev = store.s.best.radar; store.best('radar', s);
    main.innerHTML = `<div class="wrap"><div class="head"><h1>Koniec zmiany</h1><p class="big">${s} pkt</p><p class="lead">${prev === undefined ? 'Pierwszy wynik zapisany.' : s > prev ? `Lepiej niż dotychczasowe ${prev}.` : `Twój najlepszy wynik to ${Math.max(prev, s)}.`}</p></div><div class="stats"><div><b>${sim.ok}</b><span>poprawnie przekazane</span></div><div><b>${Math.round(sim.lossTime)} s</b><span>bez separacji</span></div><div><b>${sumOk}</b><span>dobre rachunki</span></div></div><div class="row"><button class="btn" id="again">Jeszcze raz</button><a class="btn ghost" href="#/trening">Wróć do treningu</a></div></div>`;
    $('#again').onclick = start; window.scrollTo(0, 0);
  }
  return () => cancelAnimationFrame(raf);
}
