/* Cutting and relaying – lesson MK-B28, built on mathe/idee/sims/kit3d.js (ES module).
   keys fig 'p' (parallelogram 8 × 5 → rectangle) | 'd' (triangle, base 10, height 6, cut parallel to the base at s tenths of the height; the tip is turned by 180°) | 't' (trapezium a 8, c 4, height 5, cut at half height)
        | 'z' (two squares with sides a and b → one square; two triangles are turned by 90°); w 0 … 10 how far the pieces have moved
   seen '<fig>:<w>' (d: 'd:<s>:<w>', z: 'z:<a><b>:<w>'). Registers window.Sims.zerlegen3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../idee/sims/kit3d.js';
const ist = x => s => s.fig === x, dreh = ([x, y], [cx, cy], a) => { const c = Math.cos(a), q = Math.sin(a); return [cx + (x - cx) * c - (y - cy) * q, cy + (x - cx) * q + (y - cy) * c]; };
/* pieces: [corner list, colour, motion(t) → corner map]; u = outline wanted at the end */
const stuecke = s => {
  const t = s.w / 10, fest = p => p;
  if (s.fig === 'p') return [[[[3, 0], [8, 0], [11, 5], [3, 5]], 0, fest], [[[0, 0], [3, 0], [3, 5]], 1, ([x, y]) => [x + 8 * t, y]]];
  if (s.fig === 'd') { const h = 6, y = h * s.s / 10, A = [3, 6], l = [3 * y / h, y], r = [10 - 7 * y / h, y], m = [(10 + r[0]) / 2, y / 2]; return [[[[0, 0], [10, 0], r, l], 0, fest], [[l, r, A], 1, p => dreh(p, [r[0], r[1]], -Math.PI * t)]]; }
  if (s.fig === 't') { const l = [1, 2.5], r = [7, 2.5]; return [[[[0, 0], [8, 0], r, l], 0, fest], [[l, r, [6, 5], [2, 5]], 1, p => dreh(p, r, -Math.PI * t)]]; }
  const { a, b } = s; /* squares [0,a]² and [a,a+b] × [0,b]; cut from (b,0) to (0,a) and to (a+b,b) */
  return [[[[b, 0], [a + b, b], [a, b], [a, a], [0, a]].filter((p, i, P) => !i || p[0] !== P[i - 1][0] || p[1] !== P[i - 1][1]), 0, fest], [[[0, 0], [b, 0], [0, a]], 1, p => dreh(p, [0, a], Math.PI / 2 * t)], [[[b, 0], [a + b, 0], [a + b, b]], 2, p => dreh(p, [a + b, b], -Math.PI / 2 * t)]];
};
const FA = [COL.blue, COL.gold, COL.red], FH = [0x4f8fd0, 0xe0b040, 0xd0664e];
const fl = P => Math.abs(P.reduce((n, p, i) => { const q = P[(i + 1) % P.length]; return n + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
const rahmen = s => { if (s.fig === 'p') return [0, 11, 0, 5]; if (s.fig === 't') return [0, 13, 0, 8.5]; if (s.fig === 'z') return [0, s.a + s.b, 0, s.a + s.b]; const y = 0.6 * s.s, r = 10 - 7 * y / 6, R = Math.max(r - y / 2, Math.hypot(r - 3, 6 - y)); return [0, r + R, Math.min(0, 2 * y - 6), y + R]; };
const txt = s => {
  if (s.fig === 'p') return [L3('Fläche 8 · 5 = {f}', '面积 8 × 5 = {f}', 'area 8 · 5 = {f}'), { f: 40 }, s.w === 10 ? L3('Es ist ein Rechteck geworden.', '变成了长方形。', 'It has become a rectangle.') : s.w === 0 ? L3('ein Parallelogramm', '平行四边形', 'a parallelogram') : null];
  if (s.fig === 'd') return [L3('Fläche {f} · Schnitt bei {s} Zehnteln der Höhe', '面积 {f} · 在高的十分之 {s} 处切开', 'area {f} · cut at {s} tenths of the height'), { f: 30, s: s.s }, s.w < 10 ? null : s.s === 5 ? L3('Passt genau: ein Parallelogramm, 10 · 3', '正好吻合：平行四边形，10 × 3', 'Fits exactly: a parallelogram, 10 · 3') : L3('Passt nicht.', '不吻合。', 'Does not fit.')];
  if (s.fig === 't') return [L3('Fläche {f}', '面积 {f}', 'area {f}'), { f: 30 }, s.w === 10 ? L3('Es ist ein Parallelogramm geworden: (8 + 4) · 2,5', '变成了平行四边形：(8 + 4) × 2.5', 'It has become a parallelogram: (8 + 4) · 2.5') : s.w === 0 ? L3('ein Trapez', '梯形', 'a trapezium') : null];
  return [L3('Fläche {a} · {a} + {b} · {b} = {f}', '面积 {a} × {a} + {b} × {b} = {f}', 'area {a} · {a} + {b} · {b} = {f}'), { a: s.a, b: s.b, f: s.a ** 2 + s.b ** 2 }, s.w === 10 ? L3('ein einziges Quadrat', '一个正方形', 'a single square') : s.w === 0 ? L3('zwei Quadrate', '两个正方形', 'two squares') : null];
};
const modell = {
  cam: [V(0.05, 2.0, 1.5), V(0, 0.04, 0.02)], schem: L3('Die Stücke von oben', '俯视各块', 'The pieces from above'), init: { fig: 'p', w: 0, s: 3, a: 4, b: 3 },
  ctl: { s: { t: 'sl', min: 2, max: 8, step: 1, label: L3('Schnitthöhe in Zehnteln', '切口高度（十分之几）', 'Height of the cut in tenths'), vis: ist('d') }, a: { t: 'sl', min: 1, max: 5, step: 1, label: L3('linkes Quadrat, Seite', '左边正方形的边长', 'left square, side'), vis: ist('z') }, b: { t: 'sl', min: 1, max: 5, step: 1, label: L3('rechtes Quadrat, Seite', '右边正方形的边长', 'right square, side'), vis: ist('z') }, w: { t: 'sl', min: 0, max: 10, step: 1, label: L3('Stücke umlegen', '移动各块', 'Relay the pieces') } },
  see: s => (s.hide ? [] : [s.fig === 'd' ? `d:${s.s}:${s.w}` : s.fig === 'z' ? `z:${s.a}${s.b}:${s.w}` : `${s.fig}:${s.w}`]),
  ro(s) { const [t, o, e] = txt(s); return fill(t, o) + (e ? ' · ' + T(e) : ''); },
  draw(s, g) { const [x0, x1, y0, y1] = rahmen(s), m = Math.min(300 / (x1 - x0), 156 / (y1 - y0)), X = ([x, y]) => [170 + (x - (x0 + x1) / 2) * m, 90 - (y - (y0 + y1) / 2) * m]; stuecke(s).forEach(([p, c, f]) => g.poly(p.map(f).map(X), `fill:${FA[c]};fill-opacity:.4;stroke:var(--text);stroke-width:1.6`)); stuecke(s).forEach(([p], i) => i && s.w && g.poly(p.map(X), 'fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4')); },
  build(s, k) {
    const [x0, x1, y0, y1] = rahmen(s), m = Math.min(1.75 / (x1 - x0), 1.15 / (y1 - y0)), X = ([x, y]) => [(x - (x0 + x1) / 2) * m, (y - (y0 + y1) / 2) * m]; k.box(2.1, 0.04, 1.5, 0xd9cfbd, 0, 0, 0); const t = s.w / 10, hoch = s.hide ? 0 : Math.sin(Math.PI * t) * 0.16;
    stuecke(s).forEach(([p, c, f], i) => { const P = p.map(f).map(X), M = [0, 1].map(j => P.reduce((n, q) => n + q[j], 0) / P.length), sh = new THREE.Shape(); P.forEach((q, j) => { const r = q.map((v, h) => M[h] + (v - M[h]) * 0.992); j ? sh.lineTo(...r) : sh.moveTo(...r); }); sh.closePath(); const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: false }), FH[c], 0, 0.021 + (i ? hoch * (1 + i * 0.25) : 0), 0); o.rotation.x = -Math.PI / 2; }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.zerlegen3d = makeSim({ modell });
