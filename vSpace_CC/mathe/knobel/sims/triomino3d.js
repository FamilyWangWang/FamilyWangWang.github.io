/* Induction – lesson MK-B30, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'stein': twelve dominoes in a row; start (the first one is pushed), gap 0 … 10 (after this stone the distance is too large, 0 = nowhere)
   teil 'brett': board 2ⁿ × 2ⁿ, n 1 … 3, loch [x, y] the free field (tap a field), w 0 … n rounds of corner pieces already laid
   seen 's:<0|1>:<gap>' · 'voll:<n>' and 'loch:<n>:<x>,<y>' when the board is full · 'w:<n>:<w>'. Registers window.Sims.triomino3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const ist = x => s => s.teil === x, FA = [COL.red, COL.gold, COL.blue], FH = [0xd0664e, 0xe0b040, 0x4f8fd0], Z = 12;
const faellt = s => (s.start ? s.gap || Z : 0);
/** pieces { f: [[x, y] × 3], t: round 1 … n } for the square at (x0, y0) with the free field L */
const lege = (x0, y0, g, L, t, out) => { if (g === 1) return out; const h = g / 2, q = [[0, 0], [1, 0], [0, 1], [1, 1]], mein = q.findIndex(([a, b]) => (L[0] >= x0 + h ? 1 : 0) === a && (L[1] >= y0 + h ? 1 : 0) === b), f = []; const loch = q.map(([a, b], i) => { if (i === mein) return L; const p = [x0 + h - 1 + a, y0 + h - 1 + b]; f.push(p); return p; }); out.push({ f, t }); q.forEach(([a, b], i) => lege(x0 + a * h, y0 + b * h, h, loch[i], t + 1, out)); return out; };
const setz = (x, y) => s => { s.loch = [x, y]; };
const modell = {
  cam: [V(0.05, 1.75, 1.55), V(0, 0.05, 0.03)], init: { teil: 'stein', start: false, gap: 0, n: 2, loch: [0, 0], w: 0 },
  schem: s => (s.teil === 'stein' ? L3('Die Reihe von der Seite', '侧面看这一排', 'The row from the side') : L3('Das Brett von oben', '俯视棋盘', 'The board from above')), hint: L3('Ziehen: drehen · Feld antippen: freies Feld', '拖动：旋转 · 点一格：空格', 'Drag: rotate · tap a field: free field'),
  ctl: {
    start: { t: 'tog', label: L3('ersten Stein anstoßen', '推倒第一块', 'push the first stone'), vis: ist('stein') }, gap: { t: 'sl', min: 0, max: 10, step: 1, label: L3('Abstand zu groß nach Stein', '间距过大的位置（第几块之后）', 'Distance too large after stone'), fmt: v => (v ? String(v) : T(L3('nirgends', '没有', 'nowhere'))), vis: ist('stein') },
    n: { t: 'sl', min: 1, max: 3, step: 1, label: L3('n (Brett 2ⁿ × 2ⁿ)', 'n（棋盘 2ⁿ × 2ⁿ）', 'n (board 2ⁿ × 2ⁿ)'), vis: ist('brett'), on(s) { const g = 2 ** s.n; s.w = 0; s.loch = s.loch.map(v => Math.min(v, g - 1)); } }, w: { t: 'sl', min: 0, max: 3, step: 1, label: L3('Runden gelegt', '已铺的轮数', 'Rounds laid'), vis: ist('brett'), on(s) { s.w = Math.min(s.w, s.n); } }
  },
  see(s) { if (s.hide) return []; if (s.teil === 'stein') return [`s:${+s.start}:${s.gap}`]; return ['w:' + s.n + ':' + s.w, ...(s.w === s.n ? ['voll:' + s.n, `loch:${s.n}:${s.loch}`] : [])]; },
  ro(s) {
    if (s.teil === 'stein') return fill(L3('{a} von {z} Steinen sind gefallen', '{z} 块中倒了 {a} 块', '{a} of {z} stones have fallen'), { a: faellt(s), z: Z });
    const g = 2 ** s.n, all = (g * g - 1) / 3, da = (4 ** s.w - 1) / 3; return fill(L3('{g} × {g} Felder, eines frei · {d} von {a} Winkelsteinen', '{g} × {g} 格，空一格 · 已铺 {d} / {a} 块', '{g} × {g} fields, one free · {d} of {a} corner pieces'), { g, d: da, a: all }) + (s.w === s.n ? ' · ' + T(L3('lückenlos bedeckt', '铺满了', 'covered without gaps')) : '');
  },
  draw(s, g) {
    if (s.teil === 'stein') { const f = faellt(s); g.line(14, 130, 326, 130, 'stroke:var(--text);stroke-width:1.5'); let x = 24; for (let i = 1; i <= Z; i++) { const um = !s.hide && i <= f, frei = i === f && f < Z || i === Z; g.s.el('rect', { x: x - 3, y: 76, width: 6, height: 54, transform: um ? `rotate(${frei ? 86 : 62} ${x + 3} 130)` : '', style: `fill:${um ? COL.red : COL.blue};fill-opacity:.75` }); g.tx(x, 146, i, 9); x += s.gap === i ? 62 : 22; } return; }
    const G = 2 ** s.n, c = 160 / G, X = x => 90 + x * c, Y = y => 10 + y * c; for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const l = s.loch[0] === x && s.loch[1] === y; const e = g.rect(X(x), Y(y), c, c, `fill:${l ? '#22262b' : 'var(--surface)'};stroke:var(--line);stroke-width:1`); g.tap(e, setz(x, y), `${x + 1} ${y + 1}`); }
    if (!s.hide) lege(0, 0, G, s.loch, 1, []).filter(p => p.t <= s.w).forEach(p => { p.f.forEach(([x, y]) => { const e = g.rect(X(x), Y(y), c, c, `fill:${FA[p.t - 1]};fill-opacity:.7`); g.tap(e, setz(x, y)); [[0, -1, 0, 0, 1, 0], [0, 1, 0, 1, 1, 1], [-1, 0, 0, 0, 0, 1], [1, 0, 1, 0, 1, 1]].forEach(([a, b, u, v, m, n]) => p.f.some(h => h[0] === x + a && h[1] === y + b) || g.line(X(x + u), Y(y + v), X(x + m), Y(y + n), 'stroke:var(--text);stroke-width:1.6')); }); const m = [0, 1].map(j => { const v = p.f.map(q => q[j]); return Math.min(...v) + 1; }); g.dot(X(m[0]), Y(m[1]), 'var(--text)', 2.4); });
    const q = G / 2 ** Math.min(s.w, s.n); if (!s.hide && s.w < s.n) for (let i = 0; i <= G; i += q) { g.line(X(i), 10, X(i), 170, 'stroke:var(--text);stroke-width:1.8'); g.line(90, Y(i), 250, Y(i), 'stroke:var(--text);stroke-width:1.8'); }
  },
  build(s, k) {
    if (s.teil === 'stein') { k.box(2.4, 0.04, 0.8, 0xd9cfbd, 0, 0, 0); const f = faellt(s); let x = s.gap ? -0.9 : -0.78; for (let i = 1; i <= Z; i++) { const um = !s.hide && i <= f, frei = i === f && f < Z || i === Z, a = um ? (frei ? 1.5 : 1.06) : 0, b = k.box(0.04, 0.34, 0.22, um ? 0xd0664e : 0x4f8fd0, 0, 0, 0); b.rotation.z = -a; b.position.set(x + 0.02 + Math.sin(a) * 0.17 - Math.cos(a) * 0.02, 0.02 + Math.cos(a) * 0.17 + Math.sin(a) * 0.02, 0.1); x += s.gap === i ? 0.4 : 0.138; } return null; }
    const G = 2 ** s.n, c = 1.28 / G, X = x => (x - G / 2 + 0.5) * c; k.box(1.42, 0.04, 1.42, 0x8a7454, 0, 0, 0);
    for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const l = s.loch[0] === x && s.loch[1] === y; k.tap(k.box(c * 0.96, 0.03, c * 0.96, l ? 0x2b2f34 : 0xf0e9dc, X(x), 0.03, X(y)), setz(x, y)); }
    if (!s.hide) lege(0, 0, G, s.loch, 1, []).filter(p => p.t <= s.w).forEach(p => { const e = p.f.find(a => p.f.every(b => a[0] === b[0] || a[1] === b[1])); p.f.forEach(q => { const da = Math.abs(q[0] - e[0]), db = Math.abs(q[1] - e[1]); k.tap(k.box(c * (da ? 1 : 0.82), 0.08, c * (db ? 1 : 0.82), FH[p.t - 1], X(q[0]) - (q[0] - e[0]) * c * 0.09, 0.085, X(q[1]) - (q[1] - e[1]) * c * 0.09), setz(...q)); }); });
    const q = G / 2 ** Math.min(s.w, s.n); if (!s.hide && s.w < s.n) for (let i = q; i < G; i += q) { k.box(0.014, 0.1, 1.3, 0x22262b, (i - G / 2) * c, 0.07, 0); k.box(1.3, 0.1, 0.014, 0x22262b, 0, 0.07, (i - G / 2) * c); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.triomino3d = makeSim({ modell });
