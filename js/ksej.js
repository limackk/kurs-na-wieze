// Egzamin KSEJ: Listening (format S-ATCL) i Speaking.
import { $, $$, esc, nb, low, shuffle, mmss } from './ui.js';
import { store } from './store.js';
import { LISTENING, SPEAKING, CRITERIA, listeningLevel } from '../data/ksej.js';
import { SCENES } from './diagrams.js';

const synth = window.speechSynthesis;
const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|wobble|fred|good news|jester|junior|kathy|organ|superstar|ralph|trinoids|whisper|zarvox|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/i;
const voicesReady = () => new Promise((ok) => {
  if (!synth) return ok([]);
  const get = () => synth.getVoices().filter((v) => /^en/i.test(v.lang) && !NOVELTY.test(v.name));
  if (get().length) return ok(get());
  const t = setTimeout(() => ok(get()), 2500);
  synth.addEventListener('voiceschanged', () => { clearTimeout(t); ok(get()); }, { once: true });
});
function cast(voices) {
  const uniq = [], langs = new Set();
  for (const v of [...voices].sort((a, b) => /natural|enhanced|premium|google/i.test(b.name) - /natural|enhanced|premium|google/i.test(a.name))) if (!langs.has(v.lang)) { langs.add(v.lang); uniq.push(v); }
  const pool = uniq.length >= 3 ? uniq : [...uniq, ...voices.filter((v) => !uniq.includes(v))];
  const at = (i) => pool[i % pool.length];
  return { c: at(0), p: at(1), q: at(2), a: at(0) };
}

class Radio {
  constructor() { this.run = 0; }
  noiseOn() {
    try {
      this.ctx ??= new AudioContext(); this.ctx.resume();
      const len = this.ctx.sampleRate * 2, buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
      src.buffer = buf; src.loop = true; f.type = 'bandpass'; f.frequency.value = 1700; g.gain.value = 0.012;
      src.connect(f).connect(g).connect(this.ctx.destination); src.start(); this.noise = src;
    } catch { this.noise = null; }
  }
  noiseOff() { try { this.noise?.stop(); } catch { /* już zatrzymany */ } this.noise = null; }
  say(text, voice, pitch = 1, rate = 1) {
    return new Promise((ok) => {
      const u = new SpeechSynthesisUtterance(text); u.voice = voice; u.lang = voice?.lang || 'en-GB'; u.rate = rate; u.pitch = pitch;
      this.u = u; const guard = setTimeout(ok, 4000 + text.length * 130);
      u.onend = u.onerror = () => { clearTimeout(guard); ok(); };
      synth.speak(u);
    });
  }
  async play(lines, roles) {
    const id = ++this.run; synth.cancel(); this.noiseOff(); this.noiseOn();
    const pitch = { c: 1, p: 0.85, q: 1.12, a: 1 };
    for (const [who, text] of lines) {
      for (const part of text.match(/[^.?!]+[.?!]*/g)) { if (id !== this.run) return false; await this.say(part.trim(), roles[who], pitch[who], 0.96); }
      if (id !== this.run) return false;
      await new Promise((r) => setTimeout(r, 350));
    }
    if (id === this.run) this.noiseOff();
    return id === this.run;
  }
  stop() { this.run++; synth?.cancel(); this.noiseOff(); }
}

export function listeningView(main, id) {
  const set = LISTENING.find((s) => s.id === id);
  if (!set) return null;
  const radio = new Radio();
  let timer = null, roles = null, alive = true, repeats = 0;
  const answers = set.tracks.map((t) => t.q.map(() => null));
  const orders = set.tracks.map((t) => t.q.map(() => shuffle([0, 1, 2])));
  const count = (sec, step, end) => { clearInterval(timer); const until = Date.now() + sec * 1000; const f = () => { const left = Math.max(0, Math.ceil((until - Date.now()) / 1000)); step(left); if (left <= 0) { clearInterval(timer); end(); } }; f(); if (until > Date.now()) timer = setInterval(f, 250); };

  main.innerHTML = `<div class="wrap"><div class="head"><h1>KSEJ Listening, ${esc(low(set.name))}</h1><p class="lead">Format egzaminu dla kandydatów na praktykantów-kontrolerów (S-ATCL).</p></div>
    <div class="cols"><div class="panel"><h2>Przebieg</h2><ul><li>6 nagrań, po 4 pytania, 3 odpowiedzi do wyboru.</li><li>30 sekund na przeczytanie pytań.</li><li>Nagranie leci raz. W ciągu 10 sekund po nim możesz wybrać REPEAT.</li><li>40 sekund na odpowiedzi. NEXT skraca czekanie.</li></ul><p>Więcej niż jedna powtórka obniża wynik. Całość trwa około 15 minut.</p></div>
    <div class="panel"><h2>Dźwięk</h2><p>Nagrania czyta głos z Twojego urządzenia. Na prawdziwym egzaminie są to nagrania ludzi, z różnymi akcentami.</p><p id="v" class="srcs">Szukam angielskich głosów…</p><div class="row"><button class="btn ghost" id="test" disabled>Sprawdź dźwięk</button><button class="btn" id="go" disabled>Zacznij egzamin</button></div></div></div></div>`;
  voicesReady().then((v) => {
    if (!alive) return;
    if (!v.length) { $('#v').innerHTML = '<strong class="no">Ta przeglądarka nie ma angielskiego głosu.</strong> Dodaj głos angielski w ustawieniach mowy systemu albo otwórz stronę w Chrome, Edge lub Safari.'; return; }
    roles = cast(v); $('#v').textContent = `Głosy: ${[...new Set([roles.c, roles.p, roles.q].map((x) => x.name))].join(', ')}.`; $('#test').disabled = $('#go').disabled = false;
  });
  $('#test').onclick = () => radio.play([['c', 'Radio check. How do you read?'], ['p', 'Reading you five.']], roles);
  $('#go').onclick = () => { radio.stop(); track(0); };

  function track(n) {
    const t = set.tracks[n]; let repeated = false;
    main.innerHTML = `<div class="wrap"><div class="bar"><h1 style="font-size:25px">Recording ${n + 1} of ${set.tracks.length}</h1><div class="clock" id="clock" role="timer"></div></div>
      <div class="bar panel" style="padding:12px 18px"><span class="track" id="st" aria-live="polite"></span><div class="row"><button class="btn ghost" id="rep" disabled>REPEAT</button><button class="btn" id="nxt" disabled>NEXT</button></div></div><div id="qs" lang="en"></div></div>`;
    $('#qs').innerHTML = t.q.map(([q, o], i) => `<fieldset class="q" data-i="${i}"><legend>${i + 1}. ${esc(q)}</legend>${orders[n][i].map((k, j) => `<button type="button" class="opt" data-o="${k}" aria-pressed="false"><i>${'abc'[j]}</i><span>${esc(o[k])}</span></button>`).join('')}</fieldset>`).join('');
    $$('#qs fieldset').forEach((f) => $$('.opt', f).forEach((b) => b.onclick = () => { answers[n][f.dataset.i] = Number(b.dataset.o); $$('.opt', f).forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
    window.scrollTo(0, 0);
    const state = (txt, on) => { const s = $('#st'); s.textContent = txt; s.classList.toggle('on', !!on); };
    const next = () => { clearInterval(timer); radio.stop(); if (n + 1 < set.tracks.length) track(n + 1); else end(); };
    const play = async () => { $('#clock').textContent = ''; $('#rep').disabled = $('#nxt').disabled = true; state('Nagranie', true); const ok = await radio.play(t.lines, roles); if (ok && alive) reply(); };
    const reply = () => {
      state('Czas na odpowiedzi'); $('#nxt').disabled = false; $('#rep').disabled = repeated; const from = Date.now();
      count(40, (l) => { $('#clock').textContent = mmss(l); if (Date.now() - from > 10000) $('#rep').disabled = true; }, next);
    };
    $('#nxt').onclick = next;
    $('#rep').onclick = () => { repeated = true; repeats++; clearInterval(timer); play(); };
    state('Przeczytaj pytania'); count(30, (l) => { $('#clock').textContent = mmss(l); }, play);
  }
  function end() {
    const total = set.tracks.length * 4, good = answers.flat().filter((a) => a === 0).length, level = listeningLevel(good, repeats), pass = level >= 4;
    radio.play([['c', 'That is the end of the test.']], roles);
    store.exam({ kind: `ksej-${id}`, name: `KSEJ Listening, ${set.name}`, pct: Math.floor(good / total * 100), pass });
    main.innerHTML = `<div class="wrap"><div class="head"><h1>Poziom ${level}${pass ? '' : ', czyli jeszcze poniżej progu'}</h1><p class="big ${pass ? 'ok' : 'no'}">${good}/${total}</p><p class="lead">Powtórki: ${repeats}. Do poziomu 4 potrzeba co najmniej 21 punktów przy najwyżej jednej powtórce. ${!pass && good >= 14 && repeats <= 1 ? 'Według progu podanego na stronie ULC (14/24) ten wynik byłby pozytywny.' : ''}</p></div><div class="row" style="margin-bottom:30px"><a class="btn" href="#/egzaminy">Wróć do egzaminów</a></div>
      ${set.tracks.map((t, n) => `<div class="panel" style="margin-bottom:18px"><h2 style="margin-bottom:12px">${n + 1}. ${esc(t.title)}</h2><details><summary>Transkrypcja</summary><div lang="en">${t.lines.map(([w, x]) => `<p><strong>${{ c: 'Controller', p: 'Pilot', q: 'Other', a: 'ATIS' }[w]}:</strong> ${esc(x)}</p>`).join('')}</div></details><div lang="en">${t.q.map(([q, o], i) => { const a = answers[n][i]; return `<p>${esc(q)}<br><strong class="ok">${esc(o[0])}</strong>${a === 0 ? '' : `<br><span class="no">${a === null ? 'No answer' : esc(o[a])}</span>`}</p>`; }).join('')}</div></div>`).join('')}</div>`;
    window.scrollTo(0, 0);
  }
  return () => { alive = false; clearInterval(timer); radio.stop(); };
}

export function speakingView(main, id) {
  const set = SPEAKING.find((s) => s.id === id);
  if (!set) return null;
  const radio = new Radio(); let roles = null, rec = null, stream = null, alive = true, timer = null, started = 0; const urls = [];
  voicesReady().then((v) => { if (v.length) roles = cast(v); });
  const cues = (list) => `<ol lang="en">${list.map((c, i) => `<li style="margin-bottom:10px">${esc(c.replace(/ \(błąd.*$/, ''))} <button class="btn ghost" style="min-height:44px;padding:4px 14px" data-say="${i}">Odsłuchaj</button></li>`).join('')}</ol>`;
  const facts = (t) => `<p><strong>${nb(esc(t.role))}</strong></p><ul>${t.facts.map((f) => `<li>${nb(esc(f))}</li>`).join('')}</ul>`;
  main.innerHTML = `<div class="wrap"><div class="head"><h1>KSEJ Speaking, ${esc(low(set.name))}</h1><p class="lead">Trzy zadania, około 20 minut. Mów na głos, najlepiej z kimś, kto zagra pilota. Nagranie zostaje tylko w tej karcie i nigdzie nie jest wysyłane.</p></div>
    <div class="bar panel" style="padding:12px 18px"><span class="track" id="st" aria-live="polite">Nagrywanie wyłączone</span><span class="clock" id="clock">00:00</span><button class="btn" id="rec">Zacznij nagrywać</button></div><div id="au"></div>
    <section class="panel" style="margin-bottom:18px"><h2>Rozgrzewka, bez oceny</h2><ul lang="en">${set.warm.map((w) => `<li>${esc(w)}</li>`).join('')}</ul></section>
    <section class="panel" style="margin-bottom:18px" data-t="t1"><h2>Zadanie 1. Sytuacja rutynowa</h2>${facts(set.t1)}<p>Użyj frazeologii. Uważaj: jedno powtórzenie pilota jest błędne.</p>${cues(set.t1.cues)}<details><summary>Przykładowe odpowiedzi</summary><ol lang="en">${set.t1.model.map((m) => `<li>${esc(m)}</li>`).join('')}</ol></details></section>
    <section class="panel" style="margin-bottom:18px" data-t="t2"><h2>Zadanie 2. Coś idzie nie tak</h2>${facts(set.t2)}<p>Tu frazeologia nie wystarczy. Mów pełnymi zdaniami, dopytuj i streszczaj ustalenia.</p>${cues(set.t2.cues)}<details><summary>Co powinno się pojawić</summary><ul>${set.t2.points.map((m) => `<li>${nb(esc(m))}</li>`).join('')}</ul></details></section>
    <section class="panel" style="margin-bottom:18px"><h2 style="margin-bottom:14px">Zadanie 3. Opis obrazu i rozmowa</h2>${SCENES[set.scene]()}<ol lang="en">${set.t3.map((m) => `<li>${esc(m)}</li>`).join('')}</ol><p class="srcs">Na egzaminie jest to fotografia. Tutaj ćwiczysz na ilustracji.</p></section>
    <section class="panel"><h2 style="margin-bottom:8px">Samoocena</h2><p>Odsłuchaj nagranie i oceń każde zadanie w skali 1–6. Poziom 4 to minimum. Średnią z zadań się zaokrągla, a wynikiem jest najniższe kryterium.</p>
    <div class="scroll"><table><thead><tr><th>Kryterium</th><th>Zad. 1</th><th>Zad. 2</th><th>Zad. 3</th></tr></thead><tbody>${CRITERIA.map(([n, d], i) => `<tr><td><strong>${n}</strong><br><small>${nb(d)}</small></td>${[1, 2, 3].map((k) => `<td><select id="s${i}${k}" aria-label="${n}, zadanie ${k}">${[6, 5, 4, 3, 2, 1].map((x) => `<option ${x === 4 ? 'selected' : ''}>${x}</option>`).join('')}</select></td>`).join('')}</tr>`).join('')}</tbody></table></div><button class="btn" id="score">Oblicz wynik</button><p id="out" class="lead" aria-live="polite" style="margin-top:16px"></p></section></div>`;
  $$('[data-say]').forEach((b) => b.onclick = () => { if (!roles) { b.textContent = 'Brak głosu'; b.disabled = true; return; } const t = b.closest('[data-t]').dataset.t; const m = set[t].cues[b.dataset.say].match(/“(.+)”/); radio.play([['p', m[1]]], roles); });
  const release = () => { stream?.getTracks().forEach((t) => t.stop()); stream = null; };
  $('#rec').onclick = async () => {
    if (rec?.state === 'recording') { rec.stop(); return; }
    $('#rec').disabled = true;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { if (alive) { $('#st').textContent = 'Brak dostępu do mikrofonu. Możesz ćwiczyć bez nagrywania.'; $('#rec').disabled = false; } return; }
    if (!alive) return release();
    const parts = []; rec = new MediaRecorder(stream); rec.ondataavailable = (e) => parts.push(e.data);
    rec.onstop = () => { clearInterval(timer); release(); if (!alive) return; const url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); urls.push(url); $('#au').insertAdjacentHTML('beforeend', `<p><audio controls src="${url}"></audio></p>`); $('#st').textContent = 'Nagranie gotowe'; $('#st').classList.remove('on'); $('#rec').textContent = 'Nagraj ponownie'; };
    rec.start(); started = Date.now(); timer = setInterval(() => { $('#clock').textContent = mmss((Date.now() - started) / 1000); }, 500);
    $('#st').textContent = 'Nagrywanie'; $('#st').classList.add('on'); $('#rec').textContent = 'Zatrzymaj'; $('#rec').disabled = false;
  };
  $('#score').onclick = () => {
    const avg = CRITERIA.map(([n], i) => [n, Math.round([1, 2, 3].reduce((s, k) => s + Number($(`#s${i}${k}`).value), 0) / 3)]);
    const min = Math.min(...avg.map((a) => a[1])), weak = avg.filter((a) => a[1] === min).map((a) => a[0].toLowerCase());
    $('#out').innerHTML = `<strong class="${min >= 4 ? 'ok' : 'no'}">Poziom ${min}.</strong> Najniżej: ${weak.join(', ')}. ${min >= 4 ? 'To wynik pozytywny.' : 'Od tego zacznij ćwiczenia.'}`;
    store.exam({ kind: `speak-${id}`, name: `KSEJ Speaking, ${set.name} (samoocena)`, pct: Math.round(min / 6 * 100), pass: min >= 4 });
  };
  return () => { alive = false; clearInterval(timer); radio.stop(); if (rec?.state === 'recording') rec.stop(); release(); urls.forEach((u) => URL.revokeObjectURL(u)); };
}
