import { $, $$, esc, nb, low, shuffle, mmss, plural, LETTERS } from './ui.js';
import { store } from './store.js';
import { QUESTIONS, SUBJECTS, byId } from '../data/questions.js';
import { MODULES, LESSONS, lessonById } from '../data/lessons.js';
import { STAGES, SOURCES, UNKNOWN, DECKS, CHECKED } from '../data/path.js';
import { LISTENING, SPEAKING } from '../data/ksej.js';
import { DIAGRAMS, hero } from './diagrams.js';
import { examView, quiz, buildExam, MOCK } from './exam.js';
import { listeningView, speakingView } from './ksej.js';
import { radarView } from './radar.js';
import { DRILLS } from './drills.js';

const main = $('#main');
let cleanup = null;
const strip = (href, code, title, sub, c3, c4, cls = '') => `<li><a class="strip ${cls}" href="${href}"><span>${code}</span><span><b>${nb(title)}</b><small>${nb(sub)}</small></span><span class="cell">${nb(c3)}</span><span class="cell">${nb(c4)}</span></a></li>`;
const page = (title, lead, body) => { main.innerHTML = `<div class="wrap"><div class="head"><h1>${nb(title)}</h1>${lead ? `<p class="lead">${nb(lead)}</p>` : ''}</div>${body}</div>`; };
const link = (k) => `<a href="${esc(SOURCES[k].url)}" target="_blank" rel="noopener">${nb(esc(SOURCES[k].name))}</a>`;
const last = (kind) => { const e = store.lastExam(kind); return e ? `${e.pct}% ${e.pass ? 'zdane' : 'niezdane'}` : 'przed Tobą'; };
const code = (l) => { const m = MODULES.findIndex((x) => x.id === l.module); return `${m}.${LESSONS.filter((x) => x.module === l.module).indexOf(l) + 1}`; };
const SHORT = ['CV', 'FEAST', 'RADAR', 'ROZMOWA', 'BADANIA', 'KURS', 'PRAKTYKANT', 'STANOWISKO', ''];
const isDone = (l) => !!store.s.lessons[l.id];
const lessonStrip = (l) => strip(`#/lekcja/${l.id}`, code(l), l.title, MODULES.find((m) => m.id === l.module).name, `${l.min} min`, isDone(l) ? 'gotowe' : 'do nauki', isDone(l) ? 'done' : '');

function home() {
  const s = store.s, done = LESSONS.filter(isDone).length, next = LESSONS.find((l) => !isDone(l));
  const known = QUESTIONS.filter((q) => s.answers[q.id] === 1).length, wrong = store.wrong().filter((id) => byId.has(id)).length;
  const stages = STAGES.map((x, i) => ({ short: SHORT[i], done: x.todo.length > 0 && x.todo.every((_, k) => s.todo[`${x.id}-${k}`]) }));
  const cta = next ? [`#/lekcja/${next.id}`, done ? `Dalej: ${next.title}` : 'Zacznij pierwszą lekcję'] : ['#/egzamin/pelny', 'Podejdź do pełnego egzaminu'];
  main.innerHTML = `<section class="hero"><div><div><h1>Od pierwszej lekcji do pracy na wieży</h1><p>${nb('Nauka do zawodu kontrolera ruchu lotniczego w Polsce: co po kolei zrobić, czego się nauczyć i jak wygląda egzamin.')}</p><div class="row"><a class="btn warm" href="${cta[0]}">${nb(cta[1])}</a></div></div>${hero(stages)}</div></section>
  <div class="wrap"><div class="bayhead"><h2>Teraz na tablicy</h2></div><ul class="bay">
    ${s.current ? strip(`#/egzamin/${s.current.kind}`, 'W TOKU', s.current.name, 'Zegar nadal odlicza', 'egzamin', 'wróć', 'exam') : ''}
    ${next ? lessonStrip(next) : ''}
    ${wrong ? strip('#/egzamin/bledy', 'BŁĘDY', 'Powtórka błędów', 'Pytania, na które ostatnio padła zła odpowiedź', `${wrong} ${plural(wrong, 'pytanie', 'pytania', 'pytań')}`, 'powtórz', 'exam') : ''}
    ${strip('#/listening/l1', 'KSEJ', 'Angielski, Listening', 'Sprawdź poziom na starcie, bo angielski ćwiczy się najdłużej', '15 min', last('ksej-l1'), 'exam')}
    ${strip('#/droga', 'DROGA', 'Droga do licencji', 'Dziewięć etapów od aplikacji do pracy', `${stages.filter((x) => x.done).length} z ${STAGES.length}`, 'etapy')}</ul>
  <div class="stats"><div><b>${done}/${LESSONS.length}</b><span>lekcji</span></div><div><b>${known}/${QUESTIONS.length}</b><span>opanowanych pytań</span></div><div><b>${store.lastExam('pelny')?.pct ?? '–'}${store.lastExam('pelny') ? '%' : ''}</b><span>ostatni pełny egzamin</span></div></div>
  <details><summary>Przenieś albo wyczyść postęp</summary><p>${nb('Postęp zapisuje się tylko w tej przeglądarce. Żeby uczyć się też na telefonie, zapisz plik i wczytaj go tam.')}</p><div class="row"><button class="btn ghost" id="exp">Zapisz plik</button><label class="btn ghost" for="imp" id="impl">Wczytaj plik</label><input type="file" id="imp" accept="application/json" style="position:absolute;opacity:0;width:1px"><button class="btn ghost" id="res">Wyczyść postęp</button></div><p id="msg" aria-live="polite" style="margin-top:12px"></p></details></div>`;
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([store.export()], { type: 'application/json' })); a.download = 'kurs-na-wieze-postep.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('#imp').onchange = async (e) => { try { store.import(await e.target.files[0].text()); home(); $('details').open = true; $('#msg').textContent = 'Postęp wczytany.'; } catch { $('#msg').textContent = 'To nie jest plik z postępem tego kursu.'; } };
  let sure = false; $('#res').onclick = (e) => { if (!sure) { sure = true; e.target.textContent = 'Na pewno wyczyścić wszystko?'; return; } store.reset(); home(); };
}

function road() {
  page('Droga do licencji', 'Dziewięć etapów. Odhaczaj, co już masz za sobą.', STAGES.map((s, i) => `<section class="stage"><b>${i + 1}</b><div><h2>${nb(s.name)}</h2><p class="who">${nb(s.who)}</p><div class="in"><div><p>${nb(s.text)}</p><p class="srcs">Źródło: ${s.src.map(link).join(', ')}</p></div><div>${s.todo.map((t, k) => `<label class="check"><input type="checkbox" data-k="${s.id}-${k}" ${store.s.todo[`${s.id}-${k}`] ? 'checked' : ''}><span>${nb(t)}</span></label>`).join('')}</div></div></div></section>`).join('') + `<p class="note">${nb(`Stan na ${CHECKED}. Terminy, kwoty i wymagania potwierdź w aktualnym ogłoszeniu.`)}</p>`);
  $$('[data-k]').forEach((c) => c.onchange = () => { if (c.checked) store.s.todo[c.dataset.k] = 1; else delete store.s.todo[c.dataset.k]; store.save(); });
}

const lessons = () => page('Lekcje', 'Kolejność odpowiada przedmiotom szkolenia podstawowego z rozporządzenia 2015/340. Na końcu moduł uprawnienia ADC, czyli praca na wieży.', MODULES.map((m) => { const list = LESSONS.filter((l) => l.module === m.id); return `<section><div class="bayhead"><h2>${m.name}</h2><span>${list.filter(isDone).length}/${list.length} ${m.note}</span></div><ul class="bay">${list.map(lessonStrip).join('')}</ul></section>`; }).join(''));

function lesson(id) {
  const l = lessonById.get ? lessonById.get(id) : lessonById(id); if (!l) return missing();
  const qs = QUESTIONS.filter((q) => q.lesson === id), i = LESSONS.indexOf(l), next = LESSONS[i + 1];
  main.innerHTML = `<div class="wrap"><div class="head"><p><a href="#/lekcje">Lekcje</a> / ${MODULES.find((m) => m.id === l.module).name}</p><h1>${nb(l.title)}</h1></div>
    <div class="lesson"><article>${nb(l.body)}</article><aside class="aside"><div class="key"><h2 style="font-size:20px">Zapamiętaj</h2><ul>${l.key.map((k) => `<li>${nb(k)}</li>`).join('')}</ul></div><p class="srcs">Źródła: ${l.src.map(link).join(', ')}</p></aside></div>
    ${qs.length ? `<section style="max-width:70ch;margin-top:40px"><h2 style="margin-bottom:20px">Sprawdź się</h2><div id="quiz"></div></section>` : ''}
    <div class="row" style="margin-top:20px"><button class="btn" id="mark">${isDone(l) ? 'Przerobiona' : 'Oznacz jako przerobioną'}</button>${next ? `<a class="btn ghost" href="#/lekcja/${next.id}">Następna: ${nb(next.title)}</a>` : '<a class="btn ghost" href="#/egzaminy">Przejdź do egzaminów</a>'}</div><p id="qr" aria-live="polite" style="margin-top:14px"></p></div>`;
  $$('[data-diagram]').forEach((f) => { f.insertAdjacentHTML('afterbegin', DIAGRAMS[f.dataset.diagram]()); f.tabIndex = 0; });
  const mark = () => { store.s.lessons[id] = 1; store.save(); $('#mark').textContent = 'Przerobiona'; $('#mark').disabled = true; };
  $('#mark').disabled = isDone(l); $('#mark').onclick = mark;
  if (qs.length) quiz($('#quiz'), qs, (g, n) => { mark(); $('#qr').textContent = `Wynik: ${g} z ${n}. Lekcja oznaczona jako przerobiona.`; });
}

function exams() {
  const wrong = store.wrong().filter((id) => byId.has(id)).length, hist = [...store.s.exams].reverse().slice(0, 10);
  page('Egzaminy', '', `
  <section><div class="bayhead"><h2>Angielski KSEJ dla kontrolerów</h2><span>forma oficjalna</span></div><p style="max-width:70ch">${nb(`Przebieg, liczba zadań i czasy pochodzą z procedury ULC (${link('ksejproc')}). Nagrania i pytania są autorskie.`)}</p>
  <ul class="bay">${LISTENING.map((l) => strip(`#/listening/${l.id}`, 'LISTEN', `Listening, ${low(l.name)}`, '6 nagrań, 24 pytania', '15 min', last(`ksej-${l.id}`), 'exam')).join('')}${SPEAKING.map((l) => strip(`#/speaking/${l.id}`, 'SPEAK', `Speaking, ${low(l.name)}`, '3 zadania, 6 kryteriów, samoocena', '20 min', store.lastExam(`speak-${l.id}`) ? 'zrobione' : 'przed Tobą', 'exam')).join('')}</ul></section>
  <section><div class="bayhead"><h2>Teoria, szkolenie podstawowe</h2><span>forma przyjęta</span></div><p style="max-width:70ch">${nb('Program i próg 75% są oficjalne. Liczba pytań, czas i cztery odpowiedzi to nasze założenie, bo organizacje szkolące ich nie publikują.')}</p>
  <ul class="bay">${strip('#/egzamin/pelny', 'PEŁNY', 'Pełny egzamin', 'Osiem przedmiotów, 60 pytań', '75 min', last('pelny'), 'exam')}${wrong ? strip('#/egzamin/bledy', 'BŁĘDY', 'Powtórka błędów', `${wrong} ${plural(wrong, 'pytanie', 'pytania', 'pytań')} w kolejce`, '', 'powtórz', 'exam') : ''}
  ${Object.entries(SUBJECTS).map(([k, s]) => { const n = Math.min(15, QUESTIONS.filter((q) => q.subject === k).length); return strip(`#/egzamin/${k}`, s.code, s.name, `${n} ${plural(n, 'pytanie', 'pytania', 'pytań')}`, `${Math.ceil(n * 1.25)} min`, last(k), 'exam'); }).join('')}</ul></section>
  ${hist.length ? `<section><h2 style="margin-bottom:12px">Ostatnie podejścia</h2><div class="scroll"><table><thead><tr><th>Data</th><th>Egzamin</th><th>Wynik</th></tr></thead><tbody>${hist.map((e) => `<tr><td>${new Date(e.at).toLocaleDateString('pl-PL')}</td><td>${esc(e.name)}</td><td class="${e.pass ? 'ok' : 'no'}">${e.pct}%, ${e.pass ? 'zdane' : 'niezdane'}</td></tr>`).join('')}</tbody></table></div></section>` : ''}`);
}

function exam(kind) {
  const cur = store.s.current;
  if (cur?.kind === kind && cur.deadline > Date.now()) return examView(main, kind);
  if (cur && cur.kind === kind) { store.s.current = null; store.save(); }
  const e = buildExam(kind); if (!e) return kind === 'bledy' ? page('Powtórka błędów', 'Nie masz teraz żadnych błędów do powtórki.', '<a class="btn" href="#/egzaminy">Wróć do egzaminów</a>') : missing();
  const n = e.items.length, other = store.s.current;
  page(e.name, '', `<div class="panel" style="max-width:640px"><ul><li>${n} ${plural(n, 'pytanie', 'pytania', 'pytań')}, ${e.minutes} minut, jedna poprawna odpowiedź.</li><li>Próg to 75%, czyli ${Math.ceil(n * .75)}.</li><li>Wyjaśnienia zobaczysz dopiero po zakończeniu.</li><li>Możesz wracać do pytań i je oznaczać. Zegar działa także po zamknięciu strony.</li></ul>${other ? `<p class="note">${nb(`Masz w toku: ${esc(other.name)}. Nowy egzamin go przerwie, bez zapisania wyniku.`)}</p>` : ''}<button class="btn" id="go">Zacznij egzamin</button></div>`);
  $('#go').onclick = () => { store.s.current = null; cleanup = examView(main, kind); };
  return null;
}

const training = () => page('Trening', 'Rozgrzewka umiejętności, których wymaga selekcja: uwaga, pamięć, wyobraźnia, szybkie liczenie.', `<p class="note" style="max-width:72ch">${nb(`To nie są zadania z testu FEAST. EUROCONTROL ich nie ujawnia i udostępnia własną, bezpłatną platformę: ${link('feasttrain')}. Jej używaj przed testem.`)}</p>
  <ul class="bay" style="margin-top:22px">${strip('#/radar', 'RADAR', 'Symulator radaru', 'Prowadzisz sześć samolotów i jednocześnie liczysz', '6 min', store.s.best.radar !== undefined ? `rekord ${store.s.best.radar}` : 'przed Tobą')}${Object.entries(DRILLS).map(([k, d]) => strip(`#/trening/${k}`, `${d.n} ZAD.`, d.name, d.what, `${mmss(d.limit)} min`, store.s.best[k] !== undefined ? `rekord ${store.s.best[k]}/${d.n}` : 'przed Tobą')).join('')}</ul>`);

function drill(id) {
  const d = DRILLS[id]; if (!d) return missing();
  let n = 0, good = 0, deadline = 0, timer = null, wait = null, over = false;
  const intro = () => { page(d.name, d.what, `<div class="panel" style="max-width:560px"><p>${d.n} zadań, ${mmss(d.limit)} na całość. Klawisze 1–4 działają jak przyciski.</p><button class="btn" id="go">Zacznij</button></div>`); $('#go').onclick = begin; };
  const begin = () => { n = good = 0; over = false; deadline = Date.now() + d.limit * 1000; clearInterval(timer); timer = setInterval(tick, 250); next(); };
  const tick = () => { const s = Math.max(0, (deadline - Date.now()) / 1000), c = $('#clock'); if (c) { c.textContent = mmss(s); c.classList.toggle('low', s < 15); } if (s <= 0) end(); };
  const frame = (body) => { main.innerHTML = `<div class="wrap" style="max-width:760px"><div class="bar"><h1 style="font-size:25px">${d.name}, ${n + 1} z ${d.n}</h1><div class="clock" id="clock"></div></div>${body}</div>`; const s = Math.max(0, (deadline - Date.now()) / 1000); $('#clock').textContent = mmss(s); };
  const next = () => {
    if (over) return; if (n >= d.n) return end();
    const t = d.make();
    if (t.show) { frame(`<p>Zapamiętaj.</p>${t.show}`); wait = setTimeout(() => ask(t), t.seconds * 1000); } else ask(t);
  };
  const ask = (t) => {
    if (over) return;
    const num = t.num !== undefined;
    const order = num ? [] : t.fixed ? t.options.map((_, i) => i).sort((a, b) => (t.options[a] < t.options[b] ? 1 : -1)) : shuffle(t.options.map((_, i) => i));
    frame(`<h2 style="margin-bottom:18px">${nb(t.q)}</h2>${t.html ?? ''}${num ? '<form id="f" class="row" autocomplete="off"><input id="n" type="text" inputmode="numeric" aria-label="Odpowiedź" style="width:150px;font-size:22px"><button class="btn">Sprawdź</button></form>' : `<div class="${t.svg ? 'figs' : ''}">${order.map((o, i) => `<button type="button" class="opt" data-o="${o}" ${t.svg ? `aria-label="Kostka ${LETTERS[i]}"` : ''}><i>${LETTERS[i]}</i>${t.svg ? t.options[o] : `<span>${t.options[o]}</span>`}</button>`).join('')}</div>`}<p id="fb" aria-live="polite" style="margin-top:14px;font-weight:600"></p>`);
    const settle = (ok, msg) => { good += ok; n++; $('#fb').innerHTML = ok ? '<span class="ok">Dobrze</span>' : `<span class="no">${msg}</span>`; wait = setTimeout(next, ok ? 450 : 1700); };
    if (num) { $('#n').focus(); $('#f').onsubmit = (e) => { e.preventDefault(); const v = $('#n').value.trim(); if (!v || $('#n').disabled) return; $('#n').disabled = $('#f button').disabled = true; settle(Number(v) === t.num, `Poprawnie: ${t.num}`); }; }
    else $$('.opt').forEach((b) => b.onclick = () => { const ok = b.dataset.o === '0'; $$('.opt').forEach((x) => { x.disabled = true; if (x.dataset.o === '0') x.classList.add('good'); else if (x === b) x.classList.add('bad'); }); settle(ok, 'Poprawna jest zielona'); });
  };
  const keys = (e) => { if (e.target.matches('input')) return; const i = '1234'.indexOf(e.key); if (i >= 0 && e.key.length === 1) $$('.opt')[i]?.click(); };
  const end = () => { over = true; clearInterval(timer); clearTimeout(wait); store.best(id, good); page(`${good} z ${d.n}`, `${n < d.n ? 'Czas się skończył. ' : ''}Rekord: ${store.s.best[id]} z ${d.n}.`, '<div class="row"><button class="btn" id="go">Jeszcze raz</button><a class="btn ghost" href="#/trening">Wróć do treningu</a></div>'); $('#go').onclick = begin; };
  addEventListener('keydown', keys); intro();
  return () => { over = true; clearInterval(timer); clearTimeout(wait); removeEventListener('keydown', keys); };
}

const cards = () => page('Fiszki', 'Karty, których nie umiesz, wracają pierwsze.', `<ul class="bay">${DECKS.map((d) => strip(`#/fiszki/${d.id}`, d.id.toUpperCase(), d.name, `${d.cards[0][0]} i kolejne`, `${d.cards.length} ${plural(d.cards.length, 'karta', 'karty', 'kart')}`, `umiesz ${d.cards.filter((_, i) => store.s.cards[`${d.id}-${i}`] >= 1).length}`)).join('')}</ul>`);
function deck(id) {
  const d = DECKS.find((x) => x.id === id); if (!d) return missing();
  const lvl = (i) => store.s.cards[`${id}-${i}`] ?? 0;
  const queue = shuffle(d.cards.map((_, i) => i)).sort((a, b) => lvl(a) - lvl(b)); let back = false, count = 0;
  const draw = () => {
    if (!queue.length) { page('Talia skończona', `Przejrzane karty: ${count}.`, `<div class="row"><button class="btn" id="again">Jeszcze raz</button><a class="btn ghost" href="#/fiszki">Inne talie</a></div>`); $('#again').onclick = () => { cleanup = deck(id); }; return; }
    const i = queue[0];
    main.innerHTML = `<div class="wrap" style="max-width:720px"><div class="bar"><h1 style="font-size:25px">${d.name}</h1><span style="font:500 16px var(--mono)">zostało ${queue.length}</span></div><button class="card ${back ? 'back' : ''}" id="card" aria-live="polite"><b>${nb(esc(d.cards[i][back ? 1 : 0]))}</b>${back ? '' : '<span>Pokaż odpowiedź</span>'}</button><div class="row" style="margin-top:18px;min-height:50px">${back ? '<button class="btn" id="yes">Umiem</button><button class="btn ghost" id="no">Jeszcze nie</button>' : ''}</div></div>`;
    $('#card').onclick = () => { back = !back; draw(); }; (back ? $('#yes') : $('#card')).focus({ preventScroll: true });
    if (back) { $('#yes').onclick = () => { store.s.cards[`${id}-${i}`] = Math.min(3, lvl(i) + 1); store.save(); queue.shift(); count++; back = false; draw(); }; $('#no').onclick = () => { store.s.cards[`${id}-${i}`] = 0; store.save(); queue.splice(Math.min(queue.length, 5), 0, i); queue.shift(); back = false; draw(); }; }
  };
  draw(); return null;
}

const sources = () => page('Źródła', `Sprawdzone ${CHECKED}. Gdy przepis i ta strona mówią co innego, rację ma przepis.`, `<div class="cols">${[...new Set(Object.values(SOURCES).map((s) => s.group))].map((g) => `<section class="panel"><h2 style="margin-bottom:12px">${g}</h2>${Object.entries(SOURCES).filter(([, s]) => s.group === g).map(([k, s]) => `<p>${link(k)}<br><span class="srcs">${nb(s.note ?? '')}</span></p>`).join('')}</section>`).join('')}</div>
  <section style="margin-top:36px;max-width:72ch"><h2 style="margin-bottom:14px">Czego nie da się znaleźć publicznie</h2>${UNKNOWN.map(([a, b]) => `<h3>${nb(a)}</h3><p>${nb(b)}</p>`).join('')}</section>`);

function missing() { page('Nie ma takiej strony', 'Sprawdź adres albo wróć na start.', '<a class="btn" href="#/">Start</a>'); return null; }
const ROUTES = { '': home, droga: road, lekcje: lessons, lekcja: lesson, egzaminy: exams, egzamin: exam, listening: (id) => listeningView(main, id) ?? missing(), speaking: (id) => speakingView(main, id) ?? missing(), trening: (id) => (id ? drill(id) : training()), radar: () => radarView(main), fiszki: (id) => (id ? deck(id) : cards()), zrodla: sources };
const PARENT = { lekcja: 'lekcje', egzamin: 'egzaminy', listening: 'egzaminy', speaking: 'egzaminy', radar: 'trening' };

function route(first) {
  if (typeof cleanup === 'function') cleanup();
  cleanup = null;
  const [name = '', id] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const r = (Object.hasOwn(ROUTES, name) ? ROUTES[name] : missing)(id);
  if (typeof r === 'function') cleanup = r;
  $$('#nav a').forEach((a) => { if (a.hash === `#/${PARENT[name] ?? name}`) { a.setAttribute('aria-current', 'page'); a.scrollIntoView({ block: 'nearest', inline: 'center' }); } else a.removeAttribute('aria-current'); });
  const h = $('h1', main)?.textContent; document.title = name && h ? `${h} | Kurs na wieżę` : 'Kurs na wieżę';
  if (first !== true) { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
$('.skip').onclick = (e) => { e.preventDefault(); main.focus(); };
addEventListener('hashchange', route);
route(true);
