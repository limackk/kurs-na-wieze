const KEY = 'kurs-na-wieze';
const EMPTY = { v: 1, lessons: {}, answers: {}, exams: [], todo: {}, cards: {}, best: {}, current: null };
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
function clean(raw) {
  const s = structuredClone(EMPTY);
  if (!isObj(raw)) return s;
  for (const k of ['lessons', 'answers', 'todo', 'cards', 'best']) if (isObj(raw[k])) s[k] = raw[k];
  if (Array.isArray(raw.exams)) s.exams = raw.exams.filter((e) => isObj(e) && typeof e.name === 'string' && Number.isFinite(e.pct)).slice(-60);
  if (isObj(raw.current) && Array.isArray(raw.current.items)) s.current = raw.current;
  return s;
}
let state;
try { state = clean(JSON.parse(localStorage.getItem(KEY))); } catch { state = clean(null); }
export const store = {
  get s() { return state; },
  save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* tryb prywatny: postęp tylko do zamknięcia karty */ } },
  answer(id, ok) { state.answers[id] = ok ? 1 : 0; this.save(); },
  wrong() { return Object.keys(state.answers).filter((id) => state.answers[id] === 0); },
  exam(e) { state.exams.push({ ...e, at: Date.now() }); state.exams = state.exams.slice(-60); this.save(); },
  lastExam(kind) { return state.exams.filter((e) => e.kind === kind).at(-1); },
  best(key, score) { if (!(state.best[key] >= score)) state.best[key] = score; this.save(); },
  export() { return JSON.stringify(state); },
  import(text) { const raw = JSON.parse(text); if (!isObj(raw) || raw.v !== 1) throw new Error('format'); state = clean(raw); this.save(); },
  reset() { state = clean(null); this.save(); },
};
