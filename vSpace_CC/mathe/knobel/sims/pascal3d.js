/* Patterns in Pascal's triangle – lesson MK-C07, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'zahlen' (rows 0 … z ≤ 8; tap a stone: r, c = row and place; sum = show the sums of the rows) | 'reste' (coloured by the remainder on division by m 2 | 3 | 5, rows 0 … z ≤ 15)
        | 'stock' (d 1 … 3 = diagonal, L 2 … 6 = number of stones added up; the stone at the end shows the sum)
   seen 'c:<r>:<c>' · 'sum:<z>' · 'm:<m>:<z>' · 'h:<d>:<L>'. Registers window.Sims.pascal3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, P = []; for (let r = 0; r <= 16; r++) P.push(Array.from({ length: r + 1 }, (_, c) => (c && c < r ? P[r - 1][c - 1] + P[r - 1][c] : 1)));
const FB = [0xf0eadc, 0x2f6fae, 0xc44832, 0x2e8a6e, 0xe0a030], FC = ['none', COL.blue, COL.red, COL.green, '#d08f1f'], zeilen = s => (s.teil === 'stock' ? 8 : Math.min(s.z, s.teil === 'zahlen' ? 8 : 15));
const rolle = (s, r, c) => { if (s.teil === 'stock') return c === s.d && r >= s.d && r < s.d + s.L ? 'a' : r === s.d + s.L && c === s.d + 1 ? 'b' : ''; if (s.teil === 'zahlen' && s.r >= 0) return r === s.r && c === s.c ? 'b' : r === s.r - 1 && (c === s.c || c === s.c - 1) ? 'a' : ''; return ''; };
const tipp = (r, c) => s => { if (s.teil === 'zahlen') { s.r = r; s.c = c; } };
const modell = {
  cam: [V(0.05, 1.95, 1.55), V(0, 0.02, -0.02)], schem: s => ({ zahlen: L3('Jede Zahl ist die Summe der zwei darüber', '每个数是上面两个数之和', 'Every number is the sum of the two above'), reste: L3('Gefärbt nach dem Rest', '按余数涂色', 'Coloured by the remainder'), stock: L3('Der Hockeyschläger', '曲棍球棒', 'The hockey stick') }[s.teil]), hint: L3('Ziehen: drehen · Stein antippen', '拖动：旋转 · 点击石块', 'Drag: rotate · tap a stone'),
  init: { teil: 'zahlen', z: 6, r: -1, c: 0, sum: false, m: 2, d: 1, L: 3 }, reset: s => { s.r = -1; },
  ctl: { z: { t: 'sl', min: 1, max: 15, step: 1, label: L3('Zeilen bis Nummer', '行号到', 'Rows up to number'), vis: w('reste') }, m: { t: 'seg', label: L3('Teilen durch', '除以', 'Divide by'), opts: [[2, '2'], [3, '3'], [5, '5']], vis: w('reste') }, sum: { t: 'tog', label: L3('Summe jeder Zeile zeigen', '显示每行的和', 'Show the sum of each row'), vis: w('zahlen') }, d: { t: 'sl', min: 1, max: 3, step: 1, label: L3('Schräge Reihe', '斜列', 'Diagonal'), vis: w('stock') }, L: { t: 'sl', min: 2, max: 5, step: 1, label: L3('So viele Steine addieren', '相加的石块数', 'Add this many stones'), vis: w('stock') } },
  see: s => (s.hide ? [] : s.teil === 'zahlen' ? [s.r >= 0 && `c:${s.r}:${s.c}`, s.sum && 'sum:' + s.z].filter(Boolean) : s.teil === 'reste' ? [`m:${s.m}:${s.z}`] : [`h:${s.d}:${s.L}`]),
  ro(s) {
    if (s.teil === 'stock') { const A = Array.from({ length: s.L }, (_, i) => P[s.d + i][s.d]); return A.join(' + ') + ' = ' + P[s.d + s.L][s.d + 1]; }
    if (s.teil === 'reste') { let a = 0, n = 0; for (let r = 0; r <= zeilen(s); r++) P[r].forEach(x => { n++; if (x % s.m) a++; }); return fill(s.m === 2 ? L3('{n} Steine, davon {a} ungerade', '共 {n} 块，其中 {a} 块是奇数', '{n} stones, {a} of them odd') : L3('{n} Steine, davon {a} nicht durch {m} teilbar', '共 {n} 块，其中 {a} 块不能被 {m} 整除', '{n} stones, {a} of them not divisible by {m}'), { n, a, m: s.m }); }
    if (s.r < 0) return T(L3('Tippe einen Stein an.', '点一块石块。', 'Tap a stone.')); const x = P[s.r][s.c]; return s.c && s.c < s.r ? `${P[s.r - 1][s.c - 1]} + ${P[s.r - 1][s.c]} = ${x}` : T(L3('Am Rand steht immer 1.', '边上总是 1。', 'At the edge there is always 1.'));
  },
  draw(s, g) {
    const Z = zeilen(s), h = Math.min(20, 168 / (Z + 1)), b = s.teil === 'reste' ? Math.min(30, 300 / (Z + 1)) : 30, mx = s.teil === 'zahlen' && s.sum ? 140 : 170;
    for (let r = 0; r <= Z; r++) { P[r].forEach((x, c) => { const X = mx + (c - r / 2) * b, y = 8 + r * h, q = rolle(s, r, c), v = x % s.m, hide = s.hide; if (s.teil === 'reste') g.rect(X - b / 2 + 0.5, y, b - 1, h - 1, `rx:2;fill:${hide ? 'none' : FC[v]};stroke:var(--line);stroke-width:.8`); else if (q && !hide) g.rect(X - b / 2 + 1, y, b - 2, h - 2, `rx:4;fill:${q === 'b' ? COL.red : COL.gold}`); if (s.teil !== 'reste' || b > 22) g.tx(X, y + h / 2 + 4, hide && q === 'b' ? '?' : x, 11, 'middle', s.teil === 'reste' ? (v && !hide ? '#fff' : 'var(--muted)') : q && !hide ? '#fff' : 'var(--text)', q ? 700 : 600); }); if (s.teil === 'zahlen' && s.sum) g.tx(322, 8 + r * h + h / 2 + 4, '= ' + (s.hide ? '?' : 2 ** r), 12, 'end', COL.green, 700); }
  },
  build(s, k) {
    const Z = zeilen(s), q = Math.min(0.2, 1.5 / (Z + 1)), b = s.teil === 'reste' ? Math.min(0.24, 2.3 / (Z + 1)) : 0.24; k.box(2.5, 0.05, 1.62, 0xd9cfbd, 0, 0, 0);
    for (let r = 0; r <= Z; r++) P[r].forEach((x, c) => { const X = (c - r / 2) * b, zz = (r - Z / 2) * q, ro = s.hide ? '' : rolle(s, r, c), v = x % s.m, h = s.teil === 'reste' ? (v && !s.hide ? 0.06 : 0.02) : 0.05, f = s.teil === 'reste' ? (s.hide ? 0xcfc6b4 : FB[v]) : ro === 'b' ? 0xc44832 : ro === 'a' ? 0xe0a030 : 0x4a6b86; const o = k.box(b * 0.92, h, q * 0.88, f, X, 0.026 + h / 2, zz); if (s.teil === 'zahlen' && !s.hide) k.tap(o, tipp(r, c)); if (s.teil !== 'reste' || Z <= 9) k.text(s.hide && rolle(s, r, c) === 'b' ? '?' : x, X, 0.029 + h, zz, Math.min(0.12, q * 0.7), { color: s.teil === 'reste' && (!v || s.hide) ? '#3b4046' : '#ffffff' }); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.pascal3d = makeSim({ modell });
