/* A point between three villages – lesson MK-C08, built on mathe/idee/sims/kit3d.js (ES module).
   keys v 0 … 2 (three sets of villages; 0 general, 1 equilateral, 2 one angle above 120°), x, y (the meeting point P, km, steps of 0.1), teil 'suche' (roads and their sum) | 'dreh' (triangle ABP turned by 60° around B, away from C: the path C – P – P′ – A′)
   Three strings run from P through holes at the villages; equal weights pull on them (the system comes to rest at the best point).
   seen 's:<v>:<sum − best, rounded up to tenths>' · 'dreh:<v>' (path straight to within 0.05 km). Registers window.Sims.doerfer3d(init). */
import { T, L3, V, COL, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const DO = [[[1, 1], [9, 2], [4, 7]], [[1, 1], [9, 1], [5, 1 + 4 * Math.sqrt(3)]], [[1, 2], [9, 2], [5, 3.6]]], d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), sum = (v, p) => DO[v].reduce((n, q) => n + d(p, q), 0), dreh = (p, c, a) => { const x = p[0] - c[0], y = p[1] - c[1], k = Math.cos(a), s = Math.sin(a); return [c[0] + x * k - y * s, c[1] + x * s + y * k]; };
const BEST = DO.map((D, v) => { let p = D.reduce((a, q) => [a[0] + q[0] / 3, a[1] + q[1] / 3], [0, 0]), h = 1, b = sum(v, p); D.forEach(q => { if (sum(v, q) < b) { b = sum(v, q); p = q.slice(); } }); while (h > 1e-9) { let ok = false; for (let i = 0; i < 8; i++) { const q = [p[0] + h * Math.cos(i * Math.PI / 4), p[1] + h * Math.sin(i * Math.PI / 4)], n = sum(v, q); if (n < b - 1e-13) { b = n; p = q; ok = true; } } if (!ok) h /= 2; } return { p, b }; });
const wink = (p, a, b) => { const x = [a[0] - p[0], a[1] - p[1]], y = [b[0] - p[0], b[1] - p[1]], n = Math.hypot(...x) * Math.hypot(...y); return n < 1e-9 ? NaN : Math.acos(Math.max(-1, Math.min(1, (x[0] * y[0] + x[1] * y[1]) / n))) * 180 / Math.PI; };
const bild = s => { const [A, B, C] = DO[s.v], P = [s.x, s.y], a = Math.PI / 3; return { A, B, C, P, Q: dreh(P, B, a), Z: dreh(A, B, a) }; };
const mehr = s => sum(s.v, [s.x, s.y]) - BEST[s.v].b;
const modell = {
  cam: [V(0.05, 2.1, 1.95), V(0, 0.3, -0.1)], schem: s => (s.teil === 'dreh' ? L3('Das Dreieck ABP, um 60° um B gedreht', '三角形 ABP 绕 B 旋转 60°', 'The triangle ABP turned by 60° around B') : L3('Karte: drei Straßen zum Treffpunkt P', '地图：通往集合点 P 的三条路', 'Map: three roads to the meeting point P')), init: { v: 0, teil: 'suche', x: 7, y: 5, zeig: false },
  ctl: { x: { t: 'sl', min: 1, max: 9, step: 0.1, label: L3('P nach Osten (km)', 'P 向东（km）', 'P to the east (km)'), fmt: x => nz(x, 1) }, y: { t: 'sl', min: 1, max: 8, step: 0.1, label: L3('P nach Norden (km)', 'P 向北（km）', 'P to the north (km)'), fmt: x => nz(x, 1) } },
  see: s => (s.hide ? [] : [`s:${s.v}:${Math.ceil(mehr(s) * 10 - 1e-6)}`, s.teil === 'dreh' && mehr(s) < 0.05 && 'dreh:' + s.v].filter(Boolean)),
  ro(s) {
    const { A, B, C, P, Q, Z } = bild(s), S = [A, B, C].map(q => d(P, q)); if (s.teil === 'dreh') return fill(L3('CP + PP′ + P′A′ = {n} km · gerade Strecke CA′ = {g} km', 'CP + PP′ + P′A′ = {n} km · 直线 CA′ = {g} km', 'CP + PP′ + P′A′ = {n} km · straight line CA′ = {g} km'), { n: sg(S[0] + S[1] + S[2], 2), g: sg(d(C, Z), 2) });
    const W = [wink(P, A, B), wink(P, B, C), wink(P, C, A)].map(x => (isNaN(x) ? '–' : Math.round(x) + '°')); return fill(L3('{a} + {b} + {c} = {n} km · Winkel bei P: {w}', '{a} + {b} + {c} = {n} km · P 处的角：{w}', '{a} + {b} + {c} = {n} km · angles at P: {w}'), { a: sg(S[0], 2), b: sg(S[1], 2), c: sg(S[2], 2), n: sg(S[0] + S[1] + S[2], 2), w: W.join(', ') });
  },
  draw(s, g) {
    const D = bild(s), dr = s.teil === 'dreh', X = ([x, y]) => (dr ? [170 - (y - 0.8) * 20, 92 - (x - 5) * 18] : [60 + x * 22, 182 - y * 19]), dick = (a, b, c, w = 3) => g.line(...X(a), ...X(b), `stroke:${c};stroke-width:${w}`), punkt = (p, n, c, r = 5) => { g.dot(...X(p), c, r); g.tx(X(p)[0] + 9, X(p)[1] - 6, n, 11, 'middle', 'var(--text)', 700); };
    g.poly([D.A, D.B, D.C].map(X), 'fill:none;stroke:var(--muted);stroke-width:1.2;stroke-dasharray:4 4'); if (dr && !s.hide) { g.poly([D.Z, D.B, D.Q].map(X), `fill:${COL.gold};fill-opacity:.25;stroke:none`); g.poly([D.A, D.B, D.P].map(X), `fill:${COL.gold};fill-opacity:.25;stroke:none`); g.line(...X(D.C), ...X(D.Z), 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4'); dick(D.A, D.P, COL.blue, 1.5); dick(D.B, D.P, COL.green, 1.5); dick(D.P, D.Q, COL.green); dick(D.Q, D.Z, COL.blue); dick(D.C, D.P, COL.red); punkt(D.Q, 'P′', COL.gold, 4); punkt(D.Z, 'A′', COL.blue); } else { dick(D.A, D.P, COL.blue); dick(D.B, D.P, COL.green); dick(D.C, D.P, COL.red); }
    punkt(D.A, 'A', COL.blue); punkt(D.B, 'B', COL.green); punkt(D.C, 'C', COL.red); punkt(D.P, 'P', '#e0a030', 5);
  },
  build(s, k) {
    const D = bild(s), dr = s.teil === 'dreh', q = dr ? 0.14 : 0.18, y0 = dr ? 0.06 : 0.55, X = ([x, y], h = 0) => (dr ? V((0.8 - y) * q, y0 + h, (5 - x) * q) : V((x - 5) * q, y0 + h, (4.2 - y) * q)), F = [0x2f6fae, 0x2e8a6e, 0xc44832], N = ['A', 'B', 'C']; k.box(dr ? 2.1 : 1.9, 0.04, 1.5, 0xcfe0c2, 0, y0 - 0.03, 0);
    if (!dr) [[-0.9, -0.7], [0.9, -0.7], [-0.9, 0.7], [0.9, 0.7]].forEach(([x, z]) => k.box(0.05, y0 - 0.05, 0.05, 0x9c8f78, x, (y0 - 0.05) / 2, z));
    [D.A, D.B, D.C].forEach((p, i) => { const a = X(p); k.ball(0.03, F[i], a.x, a.y + 0.02, a.z); k.box(0.07, 0.06, 0.07, F[i], a.x + 0.07, a.y + 0.02, a.z - 0.05); k.label(V(a.x, a.y + 0.05, a.z), N[i]); if (!dr) { k.rod(X(D.P, 0.02), X(p, 0.02), 0.009, F[i]); const L = 0.44 - d(D.P, p) * 0.03; k.rod(V(a.x, y0, a.z), V(a.x, y0 - L, a.z), 0.005, 0x3b4046); k.cyl(0.045, 0.08, 0x8a8f94, a.x, y0 - L - 0.03, a.z); } });
    if (dr && !s.hide) { const Y = 0.02; k.rod(X(D.A, Y), X(D.P, Y), 0.006, F[0]); k.rod(X(D.B, Y), X(D.P, Y), 0.006, F[1]); k.rod(X(D.C, Y), X(D.P, Y), 0.014, F[2]); k.rod(X(D.P, Y), X(D.Q, Y), 0.014, F[1]); k.rod(X(D.Q, Y), X(D.Z, Y), 0.014, F[0]); k.rod(X(D.B, Y), X(D.Q, Y), 0.006, F[1]); k.ball(0.028, 0xe0a030, ...X(D.Q, Y).toArray()); k.label(X(D.Q, 0.05), 'P′'); k.ball(0.03, F[0], ...X(D.Z, Y).toArray()); k.label(X(D.Z, 0.05), 'A′'); }
    k.ball(0.036, 0xe0a030, ...X(D.P, 0.025).toArray()); k.label(X(D.P, 0.05), 'P'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.doerfer3d = makeSim({ modell });
