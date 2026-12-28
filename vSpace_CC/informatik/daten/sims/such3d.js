/* Searching – lesson IN-B03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'suche' (31 boxes in ascending order, wanted number in box 23) | 'viele' (how many boxes must be opened at most)
   suche: verf 'r' one after the other | 'h' halving; schritt 0…31 opened boxes (found after 23 or 5)      seen '<verf>:<schritt>'
   viele: n 7 | 31 | 1023 | 1048575 boxes → at most 3, 5, 10, 20 questions      seen 'n:<n>'
   Registers window.Sims.such3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { WERTE, ZIEL, halbieren, maxFragen } from '../../shared/algo.js';
const w = x => s => s.teil === x, H = halbieren(31, ZIEL), Z = WERTE[ZIEL - 1], NN = [7, 31, 1023, 1048575], ende = v => (v === 'h' ? H.length : ZIEL), st = s => Math.min(s.schritt, ende(s.verf));
const offen = s => (s.verf === 'h' ? H.slice(0, st(s)).map(x => x.m) : Array.from({ length: st(s) }, (_, i) => i + 1));
/** boxes that can still hold the number after the opened ones */
const rest = s => { const n = st(s); if (s.verf === 'r') return n >= ZIEL ? [ZIEL, ZIEL] : [n + 1, 31]; if (!n) return [1, 31]; const x = H[n - 1]; return x.m === ZIEL ? [ZIEL, ZIEL] : x.m < ZIEL ? [x.m + 1, x.hi] : [x.lo, x.m - 1]; };
const modell = {
  cam: [V(0.1, 1.0, 1.85), V(0, 0.12, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'suche', verf: 'r', schritt: 0, n: 7 },
  ctl: { verf: { t: 'seg', label: L3('Verfahren', '方法', 'Method'), opts: [['r', L3('der Reihe nach', '一个接一个', 'one by one')], ['h', L3('halbieren', '折半', 'halving')]], vis: w('suche'), on: s => { s.schritt = 0; } }, schritt: { t: 'sl', min: 0, max: 31, step: 1, fmt: v => String(v), label: L3('Geöffnete Kisten', '打开的箱子', 'Opened boxes'), vis: w('suche'), on: s => { s.schritt = st(s); } }, n: { t: 'seg', many: true, label: L3('Zahl der Kisten', '箱子数量', 'Number of boxes'), opts: NN.map(v => [v, { de: nz(v, 0), zh: nz(v, 0), en: nz(v, 0) }]), vis: w('viele') } },
  see: s => (s.hide ? [] : [s.teil === 'suche' ? `${s.verf}:${st(s)}` : 'n:' + s.n]),
  ro: s => { if (s.teil === 'viele') return fill(L3('{n} Kisten: beim Halbieren höchstens {q} öffnen, der Reihe nach bis zu {n}', '{n} 个箱子：折半最多打开 {q} 个，一个接一个最多 {n} 个', '{n} boxes: open at most {q} by halving, up to {n} one by one'), { n: nz(s.n, 0), q: maxFragen(s.n) }); const n = st(s), o = offen(s).at(-1); if (!n) return fill(L3('Gesucht: die Zahl {z}. Noch keine Kiste offen.', '要找的数：{z}。还没有打开箱子。', 'Wanted: the number {z}. No box open yet.'), { z: Z }); const x = WERTE[o - 1]; return fill(x === Z ? L3('Kiste {o}: {x}. Gefunden nach {n} Kisten!', '第 {o} 个箱子：{x}。打开 {n} 个后找到了！', 'Box {o}: {x}. Found after {n} boxes!') : x < Z ? L3('Kiste {o}: {x} ist zu klein. Gesucht: {z}', '第 {o} 个箱子：{x} 太小。要找 {z}', 'Box {o}: {x} is too small. Wanted: {z}') : L3('Kiste {o}: {x} ist zu groß. Gesucht: {z}', '第 {o} 个箱子：{x} 太大。要找 {z}', 'Box {o}: {x} is too large. Wanted: {z}'), { o, x, n, z: Z }); },
  draw(s, g) {
    if (s.teil === 'viele') { g.tx(170, 16, T(L3('Höchstens zu öffnen, beim Halbieren', '折半时最多要打开', 'At most to be opened, by halving')), 9.5, 'middle', 'var(--text)', 700); NN.forEach((n, i) => { const y = 30 + i * 35, da = !s.hide && s.seen.includes('n:' + n), q = maxFragen(n); g.tx(100, y + 16, nz(n, 0), 10, 'end', n === s.n ? COL.red : 'var(--text)', 600); if (da) { g.rect(108, y, q * 9, 22, 'fill:' + (n === s.n ? COL.gold : COL.blue)); g.tx(114 + q * 9, y + 16, q, 11, 'start', 'var(--text)', 700); } else g.tx(116, y + 17, '?', 12, 'middle', COL.red, 700); }); return; }
    g.tx(170, 14, T(L3('Wo kann die Zahl noch sein?', '这个数还可能在哪里？', 'Where can the number still be?')), 9.5, 'middle', 'var(--text)', 700); const n = s.hide ? 0 : st(s), X = i => 14 + i * 10, Z2 = s.verf === 'h' ? Array.from({ length: n + 1 }, (_, i) => i) : [n];
    Z2.forEach((q, j) => { const [a, b] = rest({ ...s, schritt: q }), y = 26 + j * 25; g.rect(X(0), y, 312, 16, 'fill:var(--line);opacity:.5'); g.rect(X(a - 1), y, (b - a + 1) * 10, 16, 'fill:' + (a === b ? COL.green : COL.gold)); if (q) { const o = offen({ ...s, schritt: q }).at(-1); g.rect(X(o - 1), y, 9, 16, 'fill:' + (o === ZIEL ? COL.green : COL.red)); } g.tx(334, y + 12, b - a + 1, 9, 'end', 'var(--text)', 700); });
  },
  build(s, k) {
    if (s.teil === 'viele') { k.box(1.7, 0.04, 0.8, 0x5a636b, 0, 0.02, 0); NN.forEach((n, i) => { const x = -0.6 + i * 0.4, da = !s.hide && s.seen.includes('n:' + n) || (!s.hide && n === s.n), q = maxFragen(n); k.box(0.26, 0.03, 0.26, n === s.n ? 0xb8862b : 0x7d8890, x, 0.055, 0.1); k.label(V(x, 0.03, 0.34), nz(n, 0)); for (let j = 0; j < (da ? q : 0); j++) k.box(0.1, 0.03, 0.1, n === s.n ? (j % 2 ? 0xf2b53a : 0xd9962a) : j % 2 ? 0x4a86c4 : 0x2f6fae, x, 0.086 + j * 0.033, 0.1); k.label(V(x, 0.09 + (da ? q : 0) * 0.033, 0.1), da ? String(q) : '?'); }); return null; }
    const o = s.hide ? [] : offen(s), [a, b] = s.hide ? [1, 31] : rest(s), l = o.at(-1); k.box(1.95, 0.03, 0.5, 0x4d5a63, 0, 0.015, 0);
    for (let i = 1; i <= 31; i++) { const x = (i - 16) * 0.06, auf = o.includes(i), drin = i >= a && i <= b, ziel = i === ZIEL && auf; const c = ziel ? 0x2e9a5e : auf ? 0xc44832 : drin ? 0xd9a441 : 0x7f8a91; k.box(0.05, auf ? 0.05 : 0.1, 0.16, c, x, 0.03 + (auf ? 0.025 : 0.05), 0); if (auf) { const d = k.box(0.05, 0.008, 0.16, c, x, 0.14, -0.1); d.rotation.x = -1.1; k.box(0.036, 0.004, 0.13, 0xf4efe2, x, 0.083, 0); } else k.box(0.053, 0.012, 0.165, drin ? 0xb27f28 : 0x68737a, x, 0.133, 0); }
    [1, 31].forEach(i => { if (i !== l) k.label(V((i - 16) * 0.06, 0.02, 0.2), String(i)); }); if (l) { k.label(V((l - 16) * 0.06, 0.2, 0), String(WERTE[l - 1])); k.label(V((l - 16) * 0.06, 0.02, 0.2), String(l)); } k.box(0.34, 0.2, 0.02, 0x2b3a44, 0, 0.42, -0.42); k.rod(V(0, 0, -0.42), V(0, 0.34, -0.42), 0.012, 0x2b3a44); k.label(V(0, 0.4, -0.4), T(L3('gesucht: ', '要找：', 'wanted: ')) + Z); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.such3d = makeSim({ modell });
