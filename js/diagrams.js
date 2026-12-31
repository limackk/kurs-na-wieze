const plane = (x, y, rot = 0, s = 1, fill = 'var(--act)') =>
  `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${fill}" d="M0-13c2 0 2.6 3 2.6 6v3L13 4v3L2.6 4v5l3.6 3v2L0 12.500l-6.200 1.500v-2l3.600-3V4L-13 7V4L-2.600-4v-3c0-3 .6-6 2.600-6z"/>`;
const T = (x, y, t, cls = '', anchor = 'start') => `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${t}</text>`;
const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

export const DIAGRAMS = {
  airspace: () => svg(700, 330, 'Przekrój przestrzeni w Polsce: klasa C powyżej FL095, pod nią klasa G oraz TMA i CTR wokół lotniska', `
    <rect width="700" height="110" fill="var(--blue)"/>${T(20, 36, 'Klasa C')}${T(20, 56, 'cały FIR powyżej FL095', 's')}
    <line x1="0" x2="700" y1="110" y2="110" stroke="var(--ink)" stroke-width="2"/>${T(686, 103, 'FL095', 'm', 'end')}
    ${T(20, 180, 'Klasa G')}${T(20, 200, 'niekontrolowana, dostępny FIS', 's')}
    <path d="M270 110h350v70H520v50H380v-50H270z" fill="var(--buff)" stroke="var(--ink)" stroke-width="1.500"/>${T(445, 150, 'TMA', '', 'middle')}${T(445, 169, 'klasa C lub D, nie sięga ziemi', 's', 'middle')}
    <rect x="395" y="230" width="110" height="70" fill="var(--green)" stroke="var(--ink)" stroke-width="1.500"/>${T(450, 258, 'CTR', '', 'middle')}${T(450, 277, 'od ziemi', 's', 'middle')}
    <rect y="300" width="700" height="30" fill="var(--line)"/><rect x="415" y="300" width="70" height="6" fill="var(--ink)"/>
    ${plane(610, 60, 90, 1.2)}${plane(150, 250, 90, 0.9, 'var(--red)')}${T(150, 282, 'VFR', 's', 'middle')}${T(610, 92, 'IFR', 's', 'middle')}`),
  altimetry: () => svg(700, 330, 'Trzy nastawy wysokościomierza: QNH mierzy od poziomu morza, QFE od lotniska, 1013 od powierzchni standardowej', `
    <rect width="700" height="100" fill="var(--blue)"/><line x1="0" x2="700" y1="60" y2="60" stroke="var(--ink)" stroke-dasharray="8 5"/>${T(686, 52, 'poziom przejściowy FL80 / FL90', '', 'end')}
    <line x1="0" x2="700" y1="100" y2="100" stroke="var(--ink)" stroke-dasharray="8 5"/>${T(686, 92, 'wysokość przejściowa 6500 ft', '', 'end')}
    <path d="M0 290h240l70-40h220l60 40h110v40H0z" fill="var(--green)"/><line x1="0" x2="700" y1="290" y2="290" stroke="var(--act)" stroke-width="2"/>${T(12, 310, 'poziom morza', 's')}${T(420, 272, 'lotnisko', 's', 'middle')}
    <line x1="0" x2="700" y1="314" y2="314" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 4"/>${T(686, 308, 'tu jest 1013 hPa', 's', 'end')}
    ${plane(430, 150, 90, 1.200)}${plane(170, 40, 90, 1.200)}
    <g stroke="var(--ink)" stroke-width="2"><path d="M330 150v140M325 150h10M325 290h10"/><path d="M500 150v100M495 150h10M495 250h10"/><path d="M170 58v256M165 314h10"/></g>
    ${T(322, 212, 'QNH: altitude', '', 'end')}${T(510, 206, 'QFE: height')}${T(162, 180, '1013: FL', '', 'end')}`),
  separation: () => svg(700, 250, 'Separacja pionowa 1000 stóp i pozioma 5 mil morskich', `
    ${plane(90, 70, 270, 1.300)}${plane(150, 180, 90, 1.300, 'var(--red)')}<path d="M240 70v110M234 70h12M234 180h12" stroke="var(--ink)" stroke-width="2" fill="none"/>${T(254, 122, '1000 ft', 'm')}${T(254, 142, 'pionowo', 's')}${T(90, 42, 'FL340', 'm', 'middle')}${T(150, 214, 'FL330', 'm', 'middle')}
    <line x1="350" x2="350" y1="20" y2="230" stroke="var(--line)"/>
    <circle cx="450" cy="125" r="44" fill="none" stroke="var(--act)" stroke-dasharray="5 4"/><circle cx="600" cy="125" r="44" fill="none" stroke="var(--red)" stroke-dasharray="5 4"/>
    ${plane(450, 125, 45, 1.300)}${plane(600, 125, 0, 1.300, 'var(--red)')}<path d="M450 190h150M450 184v12M600 184v12" stroke="var(--ink)" stroke-width="2" fill="none"/>${T(525, 212, '5 NM w obszarze, 3 NM przy lotnisku', '', 'middle')}${T(525, 42, 'ten sam poziom', 's', 'middle')}`),
  clock: () => {
    let b = '<circle cx="350" cy="160" r="112" fill="none" stroke="var(--line)" stroke-width="2"/>';
    for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6; b += T(350 + 134 * Math.sin(a), 165 - 134 * Math.cos(a), h, 'm', 'middle'); }
    const a = Math.PI / 3;
    b += plane(350, 160, 0, 2) + `<line x1="350" y1="160" x2="${350 + 92 * Math.sin(a)}" y2="${160 - 92 * Math.cos(a)}" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 4"/>` + plane(350 + 105 * Math.sin(a), 160 - 105 * Math.cos(a), 270, 1.100, 'var(--red)');
    return svg(700, 320, 'Zegar wokół samolotu: ruch na drugiej godzinie', b + T(520, 90, 'Ruch na 2. godzinie') + T(520, 110, 'leci z prawej na lewą', 's') + T(24, 160, 'Nos samolotu to zawsze 12') + T(24, 180, 'niezależnie od kursu', 's'));
  },
  circuit: () => svg(700, 300, 'Lewy krąg nadlotniskowy do drogi 29: upwind, crosswind, downwind, base, final', `
    <rect x="230" y="58" width="240" height="26" fill="var(--soft)"/><path d="M245 71h170" stroke="var(--paper)" stroke-width="3" stroke-dasharray="14 10"/><text x="438" y="76" class="m" style="fill:var(--paper)">29</text>
    <path d="M230 71H130q-20 0-20 20v121q0 20 20 20h440q20 0 20-20V91q0-20-20-20H470" fill="none" stroke="var(--act)" stroke-width="3" stroke-dasharray="9 6"/>
    ${plane(530, 71, 270, 1.1, 'var(--red)')}${plane(170, 71, 270, 1.1)}${plane(110, 150, 180, 1.1)}${plane(350, 232, 90, 1.2)}${plane(590, 150, 0, 1.1)}
    ${T(530, 46, 'final', '', 'middle')}${T(170, 46, 'upwind', '', 'middle')}${T(92, 155, 'crosswind', '', 'end')}${T(350, 268, 'downwind (z wiatrem)', '', 'middle')}${T(608, 155, 'base')}
    <path d="M250 135h70M320 135l-10-6M320 135l-10 6" stroke="var(--red)" stroke-width="3" fill="none"/>${T(285, 160, 'wiatr z zachodu', 's', 'middle')}${T(440, 140, 'północ jest u góry', 's')}`),
  strip: () => {
    const c = [[0, 120, 'BTI2CT', 'znak wywoławczy'], [120, 90, 'BCS3 / M', 'typ i kategoria'], [210, 90, 'EPGD', 'skąd'], [300, 90, 'EPWA', 'dokąd'], [390, 90, 'FL280', 'poziom'], [480, 90, '4401', 'kod SSR'], [570, 130, '↓ 240  H090', 'wydane zezwolenia']];
    return svg(700, 120, 'Uproszczony pasek postępu lotu', `<rect x="1" y="12" width="698" height="58" fill="var(--blue)" stroke="var(--ink)"/>` + c.map(([x, w, t, l], i) => `${x ? `<path d="M${x} 12v58" stroke="var(--ink)"/>` : ''}<text x="${x + w / 2}" y="47" text-anchor="middle" class="m" style="font-size:15px${i === 6 ? ';fill:var(--red)' : ''}">${t}</text>${T(x + w / 2, 94, l, 's', 'middle')}`).join(''));
  },
};

export function hero(stages) {
  const pos = [[82, 318], [70, 232], [96, 138], [172, 70], [282, 62], [356, 128], [366, 214], [306, 282], [220, 200]];
  const lab = [[12, 5], [12, 5], [12, 14], [-16, 24], [2, 24], [-12, 14, 1], [-12, 5, 1], [4, 24]];
  const pts = pos.map((p) => p.join(' ')).join('L');
  return `<svg class="scope" viewBox="0 0 440 400" role="img" aria-label="Ekran radaru, na którym etapy drogi do licencji prowadzą do wieży">
  <defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#8fe0cf" stop-opacity="0"/><stop offset="1" stop-color="#8fe0cf" stop-opacity=".34"/></linearGradient></defs>
  <circle cx="220" cy="200" r="190" fill="#072023"/><g fill="none" stroke="#2f6463">${[48, 95, 142, 190].map((r) => `<circle cx="220" cy="200" r="${r}"/>`).join('')}<path d="M220 10v380M30 200h380"/></g>
  <path class="sweep" d="M220 200L220 10A190 190 0 0 0 100 53z" fill="url(#sw)"/>
  <path d="M${pts}" fill="none" stroke="#f5e6b3" stroke-width="2" stroke-dasharray="3 7"/>
  ${pos.map(([x, y], i) => { const done = stages[i].done; const last = i === 8; return last
    ? `<path d="M204 180h32l-5 13h-22zM213 193h14l4 25h-22z" fill="#f5e6b3"/><text x="220" y="238" text-anchor="middle">LICENCJA</text>`
    : `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="${done ? '#8fe0cf' : '#072023'}" stroke="${done ? '#8fe0cf' : '#f5e6b3'}" stroke-width="2"/><text x="${x + lab[i][0]}" y="${y + lab[i][1]}" text-anchor="${lab[i][2] ? 'end' : i === 4 || i === 7 ? 'middle' : 'start'}">${i + 1} ${stages[i].short}</text>`; }).join('')}</svg>`;
}

const jet = (x, y, s, c = '#f7f9f8') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M232-6l40-66h26l-14 72z" fill="#1c6f73"/><path d="M0 14C4-8 26-20 56-20h200c22 0 34 8 42 20-20 14-60 26-100 26H40C16 26 2 24 0 14z" fill="${c}"/><path d="M4 18c20 6 180 8 260-8-30 12-60 16-100 16H40C20 26 8 24 4 18z" fill="#c7d2ce"/><path d="M20-6l12-10h16v10z" fill="#1d3a42"/>${Array.from({ length: 15 }, (_, i) => `<rect x="${66 + i * 11}" y="-8" width="5" height="8" rx="2" fill="#1d3a42"/>`).join('')}<path d="M110 8h62l46 38h-22z" fill="#a9b8b3"/><rect x="122" y="22" width="44" height="18" rx="9" fill="#1c6f73"/><path d="M60 26v20M176 26v20" stroke="#4a5b57" stroke-width="4"/><circle cx="60" cy="50" r="7" fill="#1b2725"/><circle cx="172" cy="50" r="9" fill="#1b2725"/><circle cx="190" cy="50" r="9" fill="#1b2725"/></g>`;
const man = (x, y, c, extra = '') => `<g transform="translate(${x} ${y})"><circle cy="-34" r="6" fill="#e0b088"/><path d="M-7-27h14l2 18H-9z" fill="${c}"/><path d="M-6-9l-2 18M6-9l2 18" stroke="#22302e" stroke-width="5"/>${extra}</g>`;
const tower = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0l5-92H9L14 0z" fill="#8b9a95"/><path d="M0 0V-92H9L14 0z" fill="#6f7f7a"/><path d="M-30-122h60l-9 30h-42z" fill="#17383c"/><path d="M-34-130h68v8h-68z" fill="#5a6a66"/><path d="M0-130v-22" stroke="#5a6a66" stroke-width="3"/></g>`;
export const SCENES = {
  apron: () => `<svg class="scene" viewBox="0 0 800 420" role="img" aria-label="Płyta lotniska w deszczu"><rect width="800" height="260" fill="#8fa6ad"/><path d="M0 190h800v70H0z" fill="#6f858b"/><path d="M520 120h280v130H520z" fill="#516469"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${534 + i * 38}" y="140" width="28" height="56" fill="#f0d998"/>`).join('')}<rect y="250" width="800" height="170" fill="#59666a"/><path d="M0 350h800" stroke="#e7c64a" stroke-width="5"/>${tower(90, 250)}${jet(250, 268, 1.3)}
    <g transform="translate(560 318)"><rect width="120" height="44" rx="6" fill="#d2482c"/><rect x="120" y="8" width="38" height="36" rx="4" fill="#eceeed"/><rect x="134" y="13" width="18" height="15" fill="#1d3a42"/><circle cx="26" cy="48" r="11" fill="#1b2725"/><circle cx="134" cy="48" r="11" fill="#1b2725"/><text x="60" y="29" text-anchor="middle" font-family="Overpass,sans-serif" font-weight="800" font-size="19" fill="#fff">FUEL</text><path d="M20 0C0-26-30-20-44-26" stroke="#1b2725" stroke-width="4" fill="none"/></g>
    <path d="M300 262l-60 86h24l60-86z" fill="#dfe5e3"/><path d="M300 262l-60 86" stroke="#40504d" stroke-width="3"/>
    ${man(226, 372, '#27506b', '<path d="M-24-40q24-26 48 0z" fill="#b53a5b"/><path d="M0-52v24" stroke="#333" stroke-width="2"/>')}${man(180, 380, '#7a4c2c', '<rect x="12" y="-10" width="16" height="20" rx="2" fill="#2e6e55"/>')}${man(140, 370, '#444f6b', '<path d="M-22-40q22-24 44 0z" fill="#27506b"/>')}
    ${man(470, 392, '#e6e13a', '<path d="M-6-24l-20-14M6-24l20-14" stroke="#e6e13a" stroke-width="5"/><path d="M-26-38l-4-16M26-38l4-16" stroke="#ff5a2c" stroke-width="5"/>')}
    <g transform="translate(330 384)"><rect width="40" height="24" rx="3" fill="#8c3b2a" transform="rotate(-14)"/><path d="M36 8l22 6-6 10z" fill="#d9e3e0"/></g>
    <g stroke="#dce8ec" stroke-width="1.500" opacity=".55">${Array.from({ length: 60 }, (_, i) => { const x = (i * 137) % 800, y = (i * 83) % 400; return `<path d="M${x} ${y}l-7 20"/>`; }).join('')}</g></svg>`,
  storm: () => `<svg class="scene" viewBox="0 0 800 420" role="img" aria-label="Samolot podchodzi do lądowania pod burzową chmurą"><rect width="800" height="420" fill="#5a6b77"/><path d="M0 250h800v80H0z" fill="#b7a98a"/><path d="M0 0h800v120c-40 34-90 18-120 40-50 34-120 6-160 32-60 36-130-4-190 8-70 14-120-30-190-14C80 200 40 170 0 176z" fill="#2f3b46"/><path d="M0 0h800v50c-90 50-160 10-240 40S400 70 300 100 100 70 0 104z" fill="#222c35"/>
    <path d="M560 168l-34 60h22l-30 74 66-92h-24l28-42z" fill="#fff1a8"/><path d="M120 178l-18 46h14l-16 50 38-60h-14l16-36z" fill="#fff1a8" opacity=".8"/>
    <rect y="325" width="800" height="95" fill="#39453a"/><path d="M430 420l40-95h60l130 95z" fill="#4b5557"/><path d="M548 420l-44-95" stroke="#fff" stroke-width="5" stroke-dasharray="16 12"/>${[[455, 340], [445, 362], [432, 390], [545, 340], [578, 362], [618, 390]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff6c8"/>`).join('')}
    ${tower(690, 330)}<g transform="translate(120 330)"><path d="M0 0V-70" stroke="#ddd" stroke-width="4"/><path d="M0-70l58 6v14L0-50z" fill="#e2602f"/><path d="M20-68l14 1.500v18L20-52z" fill="#fff"/></g>
    <g transform="rotate(7 330 230)">${jet(230, 218, 0.8)}</g><g stroke="#cfdbe2" stroke-width="2" opacity=".5">${Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 97) % 520 + 200} ${190 + (i * 53) % 140}l-16 26"/>`).join('')}</g></svg>`,
  runway: () => `<svg class="scene" viewBox="0 0 800 420" role="img" aria-label="Pojazd służb na drodze startowej, samolot czeka"><rect width="800" height="190" fill="#a9d0e2"/><circle cx="660" cy="60" r="30" fill="#fff3c4"/><path d="M0 150q120-40 240-10t260-14 300 20v60H0z" fill="#6f9479"/><rect y="185" width="800" height="235" fill="#7d9a5e"/><path d="M0 262h800v104H0z" fill="#555f61"/><path d="M0 268h800M0 360h800" stroke="#fff" stroke-width="4"/><path d="M20 314h760" stroke="#fff" stroke-width="7" stroke-dasharray="60 36"/>
    <path d="M560 262l40-50h120l20 50z" fill="#6a7476"/><path d="M566 252h170" stroke="#d6341a" stroke-width="5" stroke-dasharray="10 8"/><path d="M572 244h160" stroke="#f1cf3a" stroke-width="4"/>
    ${jet(500, 190, 0.85)}<g transform="translate(740 236)"><rect width="52" height="26" fill="#bd2d16"/><text x="26" y="19" text-anchor="middle" font-family="Overpass,sans-serif" font-weight="800" font-size="15" fill="#fff">07-25</text></g>
    <g transform="translate(150 292)"><rect y="14" width="120" height="34" rx="5" fill="#f1cf3a"/><path d="M26 14l14-22h50l18 22z" fill="#f1cf3a"/><path d="M34 12l10-15h20v15zM68 12v-15h18l12 15z" fill="#1d3a42"/><rect x="50" y="-18" width="26" height="9" rx="3" fill="#ff7a1a"/><circle cx="28" cy="50" r="12" fill="#1b2725"/><circle cx="94" cy="50" r="12" fill="#1b2725"/><text x="60" y="38" text-anchor="middle" font-family="Overpass,sans-serif" font-weight="800" font-size="14">FOLLOW ME</text></g>
    ${man(330, 346, '#ff7a1a', '<path d="M6-24l16 22" stroke="#ff7a1a" stroke-width="5"/>')}<path d="M352 342q10-14 26-6t22-2l-6 14h-38z" fill="#1b2725"/><path d="M410 350l14-5 4 7z" fill="#1b2725"/>
    <g fill="none" stroke="#22302e" stroke-width="3">${[[90, 80], [130, 62], [170, 84], [214, 70], [124, 100]].map(([x, y]) => `<path d="M${x} ${y}q8-10 14 0q6-10 14 0"/>`).join('')}</g>${tower(330, 190)}</svg>`,
};
