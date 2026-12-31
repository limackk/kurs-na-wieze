// Próbny egzamin teoretyczny: bez podpowiedzi, z limitem czasu, próg 75%.
import { $, $$, esc, nb, shuffle, mmss, LETTERS } from './ui.js';
import { store } from './store.js';
import { QUESTIONS, SUBJECTS, byId } from '../data/questions.js';

export const PASS = 75;
export const MOCK = { law: 10, atm: 14, met: 8, nav: 8, acft: 7, hum: 5, eqps: 6, pen: 2 };

export function buildExam(kind) {
  let ids, name, minutes;
  if (kind === 'pelny') {
    ids = Object.entries(MOCK).flatMap(([s, n]) => shuffle(QUESTIONS.filter((q) => q.subject === s)).slice(0, n).map((q) => q.id));
    name = 'Szkolenie podstawowe, pełny egzamin'; minutes = 75;
  } else if (kind === 'bledy') {
    ids = shuffle(store.wrong().filter((id) => byId.has(id))).slice(0, 30);
    name = 'Powtórka błędów'; minutes = Math.max(5, Math.ceil(ids.length * 1.25));
  } else if (SUBJECTS[kind]) {
    ids = shuffle(QUESTIONS.filter((q) => q.subject === kind)).slice(0, 15).map((q) => q.id);
    name = SUBJECTS[kind].name; minutes = Math.ceil(ids.length * 1.25);
  } else return null;
  if (!ids.length) return null;
  return { kind, name, minutes, at: 0, deadline: Date.now() + minutes * 60000, items: ids.map((id) => ({ id, order: shuffle([0, 1, 2, 3]), a: null, flag: false })) };
}

export function optionButtons(q, order, chosen, { review = false } = {}) {
  return order.map((o, i) => {
    const cls = review ? (o === 0 ? ' good' : o === chosen ? ' bad' : '') : '';
    const mark = review && o === 0 ? ' <small>(poprawna)</small>' : review && o === chosen ? ' <small>(Twoja)</small>' : '';
    return `<button type="button" class="opt${cls}" data-o="${o}" ${review ? 'disabled' : `aria-pressed="${o === chosen}"`}><i>${LETTERS[i]}</i><span>${nb(esc(q.options[o]))}${mark}</span></button>`;
  }).join('');
}

export function examView(main, kind) {
  let cur = store.s.current;
  const valid = cur && cur.kind === kind && cur.items.every((it) => byId.has(it.id) && Array.isArray(it.order));
  if (!valid) { cur = buildExam(kind); store.s.current = cur; store.save(); }
  if (!cur) { main.innerHTML = `<div class="wrap"><h1>Brak pytań</h1><p class="lead">${kind === 'bledy' ? 'Nie masz teraz żadnych błędów do powtórki.' : 'Nie ma takiego egzaminu.'}</p><a class="btn" href="#/egzaminy">Wróć do egzaminów</a></div>`; return null; }
  let timer = null, confirming = false;

  const draw = () => {
    const it = cur.items[cur.at], q = byId.get(it.id), left = cur.items.filter((x) => x.a === null).length;
    main.innerHTML = `<div class="wrap"><div class="bar"><h1 style="font-size:25px">${esc(cur.name)}</h1><div class="clock" id="clock" role="timer"></div></div>
    <div class="sheet"><div>
      <fieldset class="q"><legend><span style="font:500 15px var(--mono);display:block;margin-bottom:6px">Pytanie ${cur.at + 1} z ${cur.items.length}</span>${nb(esc(q.q))}</legend>${optionButtons(q, it.order, it.a)}</fieldset>
      <div class="row"><button class="btn ghost" id="prev" ${cur.at ? '' : 'disabled'}>Wstecz</button><button class="btn" id="next" ${cur.at < cur.items.length - 1 ? '' : 'disabled'}>Dalej</button><button class="btn ghost" id="flag" aria-pressed="${it.flag}">${it.flag ? 'Usuń znacznik' : 'Oznacz do sprawdzenia'}</button></div></div>
      <aside class="side panel"><h2 style="font-size:19px">Arkusz</h2><div class="grid">${cur.items.map((x, i) => `<button data-i="${i}" class="${x.a !== null ? 'has' : ''} ${x.flag ? 'flag' : ''}" ${i === cur.at ? 'aria-current="true"' : ''} aria-label="Pytanie ${i + 1}${x.a !== null ? ', z odpowiedzią' : ''}${x.flag ? ', oznaczone' : ''}">${i + 1}</button>`).join('')}</div>
      <p>Bez odpowiedzi: <strong>${left}</strong></p>${confirming ? `<p><strong>Zakończyć egzamin?</strong> ${left ? 'Puste pytania liczą się jako błędne.' : ''}</p><div class="row"><button class="btn" id="yes">Zakończ</button><button class="btn ghost" id="no">Wróć</button></div>` : '<button class="btn" id="finish" style="width:100%">Zakończ egzamin</button>'}</aside></div></div>`;
    $$('.opt', main).forEach((b) => b.onclick = () => { it.a = Number(b.dataset.o); store.save(); $$('.opt', main).forEach((x) => x.setAttribute('aria-pressed', x === b)); $(`[data-i="${cur.at}"]`, main).classList.add('has'); $('.side p strong', main).textContent = cur.items.filter((x) => x.a === null).length; });
    $$('[data-i]', main).forEach((b) => b.onclick = () => go(Number(b.dataset.i)));
    $('#prev').onclick = () => go(cur.at - 1); $('#next').onclick = () => go(cur.at + 1);
    $('#flag').onclick = () => { it.flag = !it.flag; store.save(); draw(); $('#flag').focus(); };
    if (confirming) { $('#yes').onclick = finish; $('#no').onclick = () => { confirming = false; draw(); }; $('#yes').focus(); }
    else $('#finish').onclick = () => { confirming = true; draw(); };
    tick();
  };
  const go = (i) => { cur.at = i; confirming = false; store.save(); draw(); window.scrollTo(0, 0); };
  const tick = () => {
    const s = Math.max(0, (cur.deadline - Date.now()) / 1000), el = $('#clock');
    if (el) { el.textContent = mmss(s); el.classList.toggle('low', s < 300); }
    if (s <= 0) finish();
  };
  const keys = (e) => {
    if (e.target.matches('input,select,textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
    const n = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
    if (n >= 0 && e.key.length === 1) $$('.opt', main)[n]?.click();
    if (e.key === 'ArrowRight' && cur.at < cur.items.length - 1) go(cur.at + 1);
    if (e.key === 'ArrowLeft' && cur.at > 0) go(cur.at - 1);
  };
  const stop = () => { clearInterval(timer); removeEventListener('keydown', keys); };
  const finish = () => {
    stop();
    const bySub = {};
    let good = 0;
    for (const it of cur.items) {
      const q = byId.get(it.id), ok = it.a === 0; good += ok;
      (bySub[q.subject] ??= [0, 0])[1]++; if (ok) bySub[q.subject][0]++;
      if (it.a !== null) store.answer(it.id, ok);
    }
    const n = cur.items.length, exact = good / n * 100, pct = Math.floor(exact), pass = exact >= PASS;
    store.s.current = null; store.exam({ kind: cur.kind, name: cur.name, pct, pass });
    main.innerHTML = `<div class="wrap"><div class="head"><h1>${pass ? 'Zdane' : 'Jeszcze nie tym razem'}</h1><p class="big ${pass ? 'ok' : 'no'}">${pct}%</p><p class="lead">${good} z ${n} punktów. Próg to ${PASS}%, czyli ${Math.ceil(n * PASS / 100)}.</p></div>
      <div class="panel" style="margin-bottom:28px"><h2 style="margin-bottom:16px">Wynik według przedmiotów</h2>${Object.entries(bySub).map(([s, [g, t]]) => `<div class="res"><span>${SUBJECTS[s].name}</span><div class="meter ${g / t < .75 ? 'low' : ''}"><i style="width:${g / t * 100}%"></i></div><span>${g}/${t}</span></div>`).join('')}<p class="srcs">Pionowa kreska to próg 75%.</p></div>
      <div class="row" style="margin-bottom:32px"><a class="btn" href="#/egzaminy">Wróć do egzaminów</a><button class="btn ghost" id="all">Pokaż także poprawne</button></div><div id="rev"></div></div>`;
    const review = (all) => {
      const list = cur.items.map((it, i) => [it, i]).filter(([it]) => all || it.a !== 0);
      $('#rev').innerHTML = `<h2 style="margin-bottom:18px">${all ? 'Wszystkie pytania' : list.length ? 'Pytania do poprawy' : 'Bezbłędnie'}</h2>` + list.map(([it, i]) => { const q = byId.get(it.id); return `<div class="q"><h3 style="margin-bottom:12px">${i + 1}. ${nb(esc(q.q))}</h3>${optionButtons(q, it.order, it.a, { review: true })}<div class="why">${it.a === null ? '<b>Brak odpowiedzi.</b>' : ''}${nb(esc(q.why))} <a href="#/lekcja/${q.lesson}">Przejdź do lekcji</a></div></div>`; }).join('');
    };
    review(false); $('#all').onclick = (e) => { review(true); e.target.disabled = true; };
    window.scrollTo(0, 0); main.focus();
  };
  addEventListener('keydown', keys);
  draw(); if (store.s.current) timer = setInterval(tick, 500);
  return stop;
}

// Sprawdzian po lekcji: odpowiedź od razu z wyjaśnieniem.
export function quiz(root, questions, onDone) {
  let done = 0, good = 0;
  root.innerHTML = questions.map((q, i) => `<fieldset class="q" data-q="${q.id}"><legend>${i + 1}. ${nb(esc(q.q))}</legend>${optionButtons(q, shuffle([0, 1, 2, 3]), null)}<div class="fb" aria-live="polite"></div></fieldset>`).join('');
  $$('fieldset', root).forEach((f) => {
    const q = byId.get(f.dataset.q);
    $$('.opt', f).forEach((b) => b.onclick = () => {
      const o = Number(b.dataset.o), ok = o === 0;
      $$('.opt', f).forEach((x) => { x.disabled = true; if (x.dataset.o === '0') x.classList.add('good'); else if (x === b) x.classList.add('bad'); });
      $('.fb', f).innerHTML = `<div class="why"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Dobrze' : 'Nie, poprawna odpowiedź jest zaznaczona na zielono'}</b>${nb(esc(q.why))}</div>`;
      store.answer(q.id, ok); done++; good += ok;
      if (done === questions.length) onDone(good, done);
    });
  });
}
