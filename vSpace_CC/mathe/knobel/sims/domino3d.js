/* Dominoes on a chequered board – lesson MK-B03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'klein' (4 × 4 board, w ecken | bunt = which two squares are missing, d = laid dominoes 'a-b,…', m = marked square or −1)
        | 'gross' (8 × 8 board, r = list of up to two removed squares 'i,j'; the program lays as many dominoes as possible: maximum matching)
        | 'drei' (8 × 8 board, e = one removed square or −1, colouring (x+y) mod 3 and its mirror image; tiles 1 × 3)
   squares are numbered row by row, colour = (x+y) mod 2
   seen 'voll:<w>' · 'sechs' (six dominoes on w = ecken) · 'g:gleich' 'g:versch' · 'd:<e>' · 'd:ok' (both colourings balanced). Registers window.Sims.domino3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, LOCH = { ecken: [0, 15], bunt: [0, 3] }, nb = (a, b, n) => { const x = Math.abs(a % n - b % n), y = Math.abs(Math.floor(a / n) - Math.floor(b / n)); return x + y === 1; }, fb = (i, n) => (i % n + Math.floor(i / n)) % 2;
const steine = s => s.d.split(',').filter(Boolean).map(x => x.split('-').map(Number)), weg = s => s.r.split(',').filter(Boolean).map(Number);
const neu = s => { s.d = ''; s.m = -1; };
const tippK = i => s => { const D = steine(s), j = D.findIndex(p => p.includes(i)); if (j >= 0) { D.splice(j, 1); s.d = D.map(p => p.join('-')).join(','); s.m = -1; return; } if (s.m >= 0 && nb(s.m, i, 4)) { D.push([s.m, i]); s.d = D.map(p => p.join('-')).join(','); s.m = -1; } else s.m = s.m === i ? -1 : i; };
const tippG = i => s => { const R = weg(s), j = R.indexOf(i); if (j >= 0) R.splice(j, 1); else { if (R.length > 1) R.shift(); R.push(i); } s.r = R.join(','); };
const cache = {};
function paare(r) { if (cache[r]) return cache[r]; const X = new Set(r.split(',').filter(Boolean).map(Number)), mate = Array(64).fill(-1), N = i => [i % 8 < 7 && i + 1, i % 8 > 0 && i - 1, i < 56 && i + 8, i > 7 && i - 8].filter(j => j !== false && !X.has(j)); const go = (i, v) => { for (const j of N(i)) if (!v.has(j)) { v.add(j); if (mate[j] < 0 || go(mate[j], v)) { mate[j] = i; mate[i] = j; return true; } } return false; }; for (let i = 0; i < 64; i++) if (!X.has(i) && fb(i, 8) === 0 && mate[i] < 0) go(i, new Set()); return (cache[r] = mate.map((j, i) => (i < j ? [i, j] : null)).filter(Boolean)); }
const TRI = 'aaabbbcdeeefffcdgh.iiicdghjjjkkkghlllmmmnnnooopqrrrssspqtttuuupq', GUT = { 18: (x, y) => [x, y], 21: (x, y) => [7 - x, y], 42: (x, y) => [x, 7 - y], 45: (x, y) => [7 - x, 7 - y] };
const zahl3 = (e, sp) => { const c = [0, 0, 0]; for (let i = 0; i < 64; i++) if (i !== e) c[((sp ? 7 - i % 8 : i % 8) + (i >> 3)) % 3]++; return c; }, gut = c => c.every(x => x === 21);
const modell = {
  cam: [V(0.1, 1.95, 1.75), V(0, 0.05, 0)], schem: s => ({ klein: L3('Zwei Nachbarfelder antippen', '点两个相邻格子', 'Tap two neighbouring squares'), gross: L3('Felder antippen: herausnehmen', '点格子：拿掉', 'Tap squares: take them out'), drei: L3('Felder je Farbe', '每种颜色的格数', 'Squares of each colour') }[s.teil]),
  hint: L3('Ziehen: drehen · Felder: antippen', '拖动：旋转 · 格子：点击', 'Drag: rotate · squares: tap'), init: { teil: 'klein', w: 'bunt', d: '', m: -1, r: '', e: -1 }, act: { neu }, reset: neu,
  ctl: { w: { t: 'seg', label: L3('Es fehlen', '缺掉的是', 'Missing are'), opts: [['bunt', L3('zwei Ecken oben', '上边两个角', 'two corners at the top')], ['ecken', L3('zwei Ecken gegenüber', '对角两个角', 'two opposite corners')]], on: neu, vis: w('klein') }, neu: { t: 'btn', label: L3('abräumen', '清空', 'clear'), vis: w('klein') } },
  see(s) { if (s.hide) return []; if (s.teil === 'klein') { const n = steine(s).length; return [n === 7 && 'voll:' + s.w, n === 6 && s.w === 'ecken' && 'sechs'].filter(Boolean); } if (s.teil === 'gross') { const R = weg(s); return R.length === 2 ? ['g:' + (fb(R[0], 8) === fb(R[1], 8) ? 'gleich' : 'versch')] : []; } return s.e < 0 ? [] : ['d:' + s.e, gut(zahl3(s.e)) && gut(zahl3(s.e, 1)) && 'd:ok'].filter(Boolean); },
  ro(s) {
    if (s.teil === 'klein') { const n = steine(s).length, f = [0, 0]; for (let i = 0; i < 16; i++) if (!LOCH[s.w].includes(i) && !steine(s).some(p => p.includes(i))) f[fb(i, 4)]++; return fill(L3('{n} von 7 Steinen liegen. Frei: {a} dunkle, {b} helle Felder.', '已放 {n} 块，共需 7 块。空着：深色 {a} 格，浅色 {b} 格。', '{n} of 7 dominoes are down. Free: {a} dark, {b} light squares.'), { n, a: f[0], b: f[1] }); }
    if (s.teil === 'gross') { const R = weg(s), d = 32 - R.filter(i => !fb(i, 8)).length, h = 32 - R.filter(i => fb(i, 8)).length, p = paare(s.r).length, o = d + h - 2 * p; return fill(L3('{d} dunkle und {h} helle Felder. Höchstens {p} Steine, {o} Felder bleiben frei.', '深色 {d} 格，浅色 {h} 格。最多放 {p} 块，剩 {o} 格。', '{d} dark and {h} light squares. At most {p} dominoes, {o} squares stay free.'), { d, h, p, o }); }
    if (s.e < 0) return T(L3('Tippe ein Feld an, das du herausnehmen willst.', '点一个你想拿掉的格子。', 'Tap a square that you want to take out.')); const a = zahl3(s.e), b = zahl3(s.e, 1), j = T(L3('geht auf', '相等', 'balanced')), n = T(L3('geht nicht auf', '不相等', 'not balanced')); return fill(L3('Färbung 1: {a} ({x}). Färbung 2: {b} ({y}).', '染色 1：{a}（{x}）。染色 2：{b}（{y}）。', 'Colouring 1: {a} ({x}). Colouring 2: {b} ({y}).'), { a: a.join(' · '), b: b.join(' · '), x: gut(a) ? j : n, y: gut(b) ? j : n });
  },
  draw(s, g) {
    const feld = (x0, y0, n, q, f, X, fn) => { for (let i = 0; i < n * n; i++) { if (X.includes(i)) { if (fn) g.tap(g.rect(x0 + (i % n) * q, y0 + Math.floor(i / n) * q, q, q, 'fill:transparent;stroke:var(--line);stroke-width:.6;stroke-dasharray:2 2'), fn(i), String(i + 1)); continue; } const r = g.rect(x0 + (i % n) * q, y0 + Math.floor(i / n) * q, q - 0.6, q - 0.6, 'fill:' + f(i)); if (fn) g.tap(r, fn(i), String(i + 1)); } };
    const stein = (x0, y0, n, q, p, fn) => { const x = Math.min(p[0] % n, p[1] % n), y = Math.floor(Math.min(...p) / n), h = Math.abs(p[0] - p[1]) === 1, r = g.rect(x0 + x * q + 2.5, y0 + y * q + 2.5, (h ? 2 : 1) * q - 5.5, (h ? 1 : 2) * q - 5.5, `rx:3;fill:${COL.gold};opacity:.88`); if (fn) g.tap(r, fn(p[0])); };
    const hd = i => (i ? '#efe3c8' : '#6d4c33');
    if (s.teil === 'klein') { feld(94, 14, 4, 38, i => (s.m === i ? COL.red : hd(fb(i, 4))), LOCH[s.w], tippK); LOCH[s.w].forEach(i => { const r = g.rect(94 + (i % 4) * 38, 14 + Math.floor(i / 4) * 38, 38, 38, 'fill:var(--bg)'); r.style.pointerEvents = 'all'; }); steine(s).forEach(p => stein(94, 14, 4, 38, p, tippK)); return; }
    if (s.teil === 'gross') { feld(94, 12, 8, 19, i => hd(fb(i, 8)), weg(s), tippG); if (!s.hide) paare(s.r).forEach(p => { g.line(94 + (p[0] % 8 + 0.5) * 19, 12 + (Math.floor(p[0] / 8) + 0.5) * 19, 94 + (p[1] % 8 + 0.5) * 19, 12 + (Math.floor(p[1] / 8) + 0.5) * 19, `stroke:${COL.gold};stroke-width:9;stroke-linecap:round;pointer-events:none`); }); return; }
    const F3 = [COL.red, '#e0a030', COL.blue]; [0, 1].forEach(sp => { const x0 = 20 + sp * 166; feld(x0, 6, 8, 16, i => F3[((sp ? 7 - i % 8 : i % 8) + (i >> 3)) % 3], s.e < 0 ? [] : [s.e], i => t => { t.e = t.e === i ? -1 : i; }); zahl3(s.e, sp).forEach((z, i) => { g.rect(x0 + 2 + i * 44, 144, 11, 11, 'fill:' + F3[i]); g.tx(x0 + 17 + i * 44, 154, s.hide ? '?' : z, 13, 'start', z === 21 && !s.hide ? COL.green : 'var(--text)', 700); }); });
  },
  build(s, k) {
    const n = s.teil === 'klein' ? 4 : 8, q = s.teil === 'klein' ? 0.3 : 0.165, P = (i, y) => V((i % n - (n - 1) / 2) * q, y, (Math.floor(i / n) - (n - 1) / 2) * q); k.box(n * q + 0.1, 0.05, n * q + 0.1, 0x4a3323, 0, 0, 0);
    const F3 = [0xc44832, 0xe0a030, 0x2f6fae], X = s.teil === 'klein' ? LOCH[s.w] : s.teil === 'gross' ? weg(s) : s.e < 0 ? [] : [s.e], fn = s.teil === 'klein' ? tippK : s.teil === 'gross' ? tippG : i => t => { t.e = t.e === i ? -1 : i; };
    for (let i = 0; i < n * n; i++) { const p = P(i, 0.04), f = X.includes(i); const o = k.box(q * 0.97, f ? 0.006 : 0.03, q * 0.97, f ? 0x2b1d13 : s.teil === 'drei' ? F3[(i % 8 + (i >> 3)) % 3] : s.m === i && n === 4 ? 0xc44832 : fb(i, n) ? 0xefe3c8 : 0x7a5638, p.x, f ? 0.028 : p.y, p.z); if (!(f && n === 4)) k.tap(o, fn(i)); }
    const stein = (p, t) => { const a = P(p[0], 0.085), b = P(p.at(-1), 0.085), h = Math.abs(a.x - b.x) > 1e-6, L = a.distanceTo(b) + q * 0.84, o = k.box(h ? L : q * 0.84, 0.05, h ? q * 0.84 : L, 0xd99a3a, (a.x + b.x) / 2, 0.082, (a.z + b.z) / 2); if (p.length === 2) k.box(h ? 0.006 : q * 0.7, 0.002, h ? q * 0.7 : 0.006, 0x6d4c33, (a.x + b.x) / 2, 0.108, (a.z + b.z) / 2); if (t) k.tap(o, t); };
    if (s.teil === 'klein') steine(s).forEach(p => stein(p, tippK(p[0])));
    if (s.teil === 'gross' && !s.hide && s.r !== '') paare(s.r).forEach(p => stein(p));
    if (s.teil === 'drei' && !s.hide && GUT[s.e]) { const G = {}; [...TRI].forEach((c, i) => { if (c === '.') return; const [x, y] = GUT[s.e](i % 8, i >> 3); (G[c] = G[c] || []).push(y * 8 + x); }); Object.values(G).forEach(p => { p.sort((a, b) => a - b); const a = P(p[0], 0), b = P(p[2], 0), h = Math.abs(a.x - b.x) > 1e-6, L = a.distanceTo(b) + q * 0.75; k.box(h ? L : q * 0.45, 0.035, h ? q * 0.45 : L, 0xfbfaf4, (a.x + b.x) / 2, 0.075, (a.z + b.z) / 2); }); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.domino3d = makeSim({ modell });
