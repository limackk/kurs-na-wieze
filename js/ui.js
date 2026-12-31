export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// twarda spacja po jednoliterowych słowach i przed jednostkami oraz w tysiącach
export const nb = (html) => html
  .replace(/(\d) (?=000(?!\d))/g, '$1\u00a0')
  .replace(/(?<=[\s(>„])([aiouwzAIOUWZ]) (?=[^\s=])/g, '$1\u00a0')
  .replace(/(\d) (?=(NM|ft|hPa|kt|km|kg|m|min|MHz|dB|zł)(?![A-Za-zżźćńółęąś]))/g, '$1\u00a0');
export const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const pick = (list) => list[Math.floor(Math.random() * list.length)];
export const int = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
export const mmss = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
export const plural = (n, one, few, many) => (n === 1 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : many);
export const LETTERS = ['A', 'B', 'C', 'D'];
export const low = (name) => name.replace('Zestaw ', 'zestaw\u00a0');
