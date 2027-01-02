/* Pythagorean triples – lesson MK-C13, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'rahmen': a square of b × b tiles (b 1 … 24) gets a frame of 2b + 1 tiles and becomes (b + 1)²; on the right the frame tiles are relaid as a square, if that works
   teil 'mn': m 2 … 6, n 1 … m − 1: sides m² − n², 2mn, m² + n² of a right-angled triangle with the squares on its sides
   seen 'b:<b>' · 'q:<b>' (2b + 1 is a square) · 'mn:<m>:<n>' · 'prim' | 'viel' (sides without | with a common divisor). Registers window.Sims.tripel3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const ist = x => s => s.teil === x, ggt = (a, b) => (b ? ggt(b, a % b) : a), wurz = n => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; };
const tri = s => { const { m, n } = s; return [m * m - n * n, 2 * m * n, m * m + n * n]; };
const modell = {
  cam: [V(0.05, 1.95, 1.4), V(0, 0.02, 0.03)], init: { teil: 'rahmen', b: 2, m: 2, n: 1 }, schem: s => (s.teil === 'rahmen' ? L3('Quadrat mit Rahmen, rechts der Rahmen neu gelegt', '正方形加边框，右边把边框重新摆放', 'Square with frame, on the right the frame relaid') : L3('Das Dreieck mit seinen drei Quadraten', '三角形与三个正方形', 'The triangle with its three squares')),
  ctl: { b: { t: 'sl', min: 1, max: 24, step: 1, label: L3('Seite b des inneren Quadrats', '里面正方形的边长 b', 'side b of the inner square'), vis: ist('rahmen') }, m: { t: 'sl', min: 2, max: 6, step: 1, label: L3('m', 'm', 'm'), vis: ist('mn'), on(s) { s.n = Math.min(s.n, s.m - 1); } }, n: { t: 'sl', min: 1, max: 5, step: 1, label: L3('n (kleiner als m)', 'n（小于 m）', 'n (smaller than m)'), vis: ist('mn'), on(s) { s.n = Math.min(s.n, s.m - 1); } } },
  see(s) { if (s.hide) return []; if (s.teil === 'rahmen') return ['b:' + s.b, wurz(2 * s.b + 1) && 'q:' + s.b].filter(Boolean); const [a, b] = tri(s); return [`mn:${s.m}:${s.n}`, ggt(a, b) === 1 ? 'prim' : 'viel']; },
  ro(s) {
    if (s.teil === 'rahmen') { const r = 2 * s.b + 1, a = wurz(r); return fill(L3('{b}² + {r} = {c}²', '{b}² + {r} = {c}²', '{b}² + {r} = {c}²'), { b: s.b, r, c: s.b + 1 }) + ' · ' + (a ? fill(L3('{r} = {a}², also {a}² + {b}² = {c}²', '{r} = {a}²，所以 {a}² + {b}² = {c}²', '{r} = {a}², so {a}² + {b}² = {c}²'), { r, a, b: s.b, c: s.b + 1 }) : fill(L3('{r} ist keine Quadratzahl', '{r} 不是平方数', '{r} is not a square number'), { r })); }
    const [a, b, c] = tri(s), g = ggt(a, b); return `${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c} = ${c}²` + (g > 1 ? ' · ' + fill(L3('alle Seiten sind durch {g} teilbar', '三边都能被 {g} 整除', 'all sides are divisible by {g}'), { g }) : '');
  },
  draw(s, g) {
    if (s.teil === 'rahmen') {
      const c = s.b + 1, q = 150 / Math.max(c, 4), X = x => 14 + x * q, Y = y => 166 - y * q, r = 2 * s.b + 1, a = Math.ceil(Math.sqrt(r)), ok = wurz(r), e = Math.min(q, 110 / a);
      for (let y = 0; y < c; y++) for (let x = 0; x < c; x++) { const f = x === s.b || y === s.b; g.rect(X(x), Y(y + 1), q - 0.7, q - 0.7, `fill:${f ? COL.gold : COL.blue};fill-opacity:${f ? 0.85 : 0.45}`); } if (s.hide) return;
      for (let i = 0; i < r; i++) g.rect(200 + (i % a) * e, 166 - (Math.floor(i / a) + 1) * e, e - 0.7, e - 0.7, `fill:${ok ? COL.green : COL.gold};fill-opacity:.85`); g.tx(200, 30, (ok ? '✓ ' : '') + r + (ok ? ` = ${ok}²` : ''), 13, 'start', ok ? COL.green : 'var(--muted)', 700); return;
    }
    const [a, b, c] = tri(s), M = Math.min(160 / (2 * b + a + 0.001), 300 / (2 * a + b)), m = Math.min(M, 118 / c), o = [170 + (a - b) * m / 2 - 10, 92 + (a - b) * m / 2], P = [o, [o[0] + b * m, o[1]], [o[0], o[1] - a * m]];
    g.poly(P, 'fill:var(--accent-soft);stroke:var(--text);stroke-width:1.8'); g.tx(o[0] + b * m / 2, o[1] + 13, b, 11, 'middle', COL.gold, 700); g.tx(o[0] - 7, o[1] - a * m / 2 + 4, a, 11, 'end', COL.blue, 700); if (!s.hide) g.tx(o[0] + b * m / 2 + 8, o[1] - a * m / 2 - 5, c, 11, 'start', COL.red, 700); else g.tx(o[0] + b * m / 2 + 8, o[1] - a * m / 2 - 5, '?', 11, 'start', COL.red, 700);
  },
  build(s, k) {
    k.box(2.2, 0.04, 1.5, 0xd9cfbd, 0, 0, 0);
    if (s.teil === 'rahmen') {
      const c = s.b + 1, q = 1.16 / Math.max(c, 4), r = 2 * s.b + 1, a = Math.ceil(Math.sqrt(r)), ok = wurz(r), e = Math.min(q, 0.72 / a), X = x => -0.98 + (x + 0.5) * q, Z = y => 0.6 - (y + 0.5) * q;
      k.box(s.b * q, 0.05, s.b * q, 0x4f8fd0, -0.98 + s.b * q / 2, 0.045, 0.6 - s.b * q / 2); if (s.b < 25) for (let i = 1; i < s.b; i++) { k.box(0.004, 0.002, s.b * q, 0x2c5f93, -0.98 + i * q, 0.071, 0.6 - s.b * q / 2); k.box(s.b * q, 0.002, 0.004, 0x2c5f93, -0.98 + s.b * q / 2, 0.071, 0.6 - i * q); }
      for (let i = 0; i <= s.b; i++) { k.box(q * 0.93, 0.08, q * 0.93, 0xe0b040, X(s.b), 0.06, Z(i)); if (i < s.b) k.box(q * 0.93, 0.08, q * 0.93, 0xe0b040, X(i), 0.06, Z(s.b)); }
      if (!s.hide) for (let i = 0; i < r; i++) k.box(e * 0.93, 0.08, e * 0.93, ok ? 0x2e8a6e : 0xe0b040, 0.27 + (i % a + 0.5) * e, 0.06, 0.6 - (Math.floor(i / a) + 0.5) * e); return null;
    }
    const [a, b, c] = tri(s), W = 2 * a + b, H = 2 * b + a, m = Math.min(2.0 / W, 1.34 / H, 1.9 / (a + b + c)), ox = (a - b) * m / 2 - (a * m) / 4, oz = (a - b) * m / 2 * 0.6, flach = (P, h, f) => { const sh = new THREE.Shape(); P.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath(); const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }), f, 0, 0.021, 0); o.rotation.x = -Math.PI / 2; };
    const A = [ox, -oz], B = [ox + b * m, -oz], C = [ox, -oz + a * m]; flach([A, B, C], 0.05, 0xf0e9dc); flach([A, B, [B[0], B[1] - b * m], [A[0], A[1] - b * m]], 0.07, 0xe0b040); flach([A, C, [C[0] - a * m, C[1]], [A[0] - a * m, A[1]]], 0.07, 0x4f8fd0); if (!s.hide) flach([B, C, [C[0] + a * m, C[1] + b * m], [B[0] + a * m, B[1] + b * m]], 0.07, 0xd0664e);
    k.label(V(ox + b * m / 2, 0.1, oz + b * m / 2), String(b * b)); k.label(V(ox - a * m / 2, 0.1, oz - a * m / 2), String(a * a)); k.label(V(ox + (a + b) * m / 2, 0.1, oz - (a + b) * m / 2), s.hide ? '?' : String(c * c)); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.tripel3d = makeSim({ modell });
