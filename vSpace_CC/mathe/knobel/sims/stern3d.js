/* Hunting angles in a five-pointed star – lesson MK-B15, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'dreieck' (triangle, top corner at c −4 … 6: the three angles laid side by side) | 'stern' (star, shape v 0 … 4; zeig: off | 'aussen' = the small triangle that holds all five)
        | 'vieleck' (polygon with n 3 … 9 corners cut into n − 2 triangles)
   seen 'c:<c>' · 'v:<v>' · 'n:<n>'. Angles are rounded so that they add up exactly. Registers window.Sims.stern3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, FB = [0x2f6fae, 0xc44832, 0xe0a030, 0x2e8a6e, 0x7a4fa3], FC = [COL.blue, COL.red, '#e0a030', COL.green, COL.violet];
/* five corners in order around the star; star edges join i and i + 2 */
const FORM = [0, 1, 2, 3, 4].map(v => [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + (i + [[0, 0, 0, 0, 0], [0.18, -0.15, 0.1, -0.12, 0.1], [-0.2, 0.1, 0.2, -0.05, -0.15], [0.05, 0.25, -0.1, 0.2, -0.2], [0.1, 0.1, -0.22, 0.2, 0.05]][v][i]) * 2 * Math.PI / 5, r = [[1, 1, 1, 1, 1], [1, 0.75, 1, 0.9, 0.8], [0.7, 1, 0.9, 1, 1], [1, 0.8, 1, 0.7, 1], [0.85, 1, 0.75, 1, 0.9]][v][i]; return [r * Math.cos(a), r * Math.sin(a)]; }));
const win = (p, a, b) => { const d = Math.abs(Math.atan2(a[1] - p[1], a[0] - p[0]) - Math.atan2(b[1] - p[1], b[0] - p[0])); return (d > Math.PI ? 2 * Math.PI - d : d) * 180 / Math.PI; };
const rund = (A, S) => { const R = A.map(Math.floor); A.map((x, i) => [x - R[i], i]).sort((a, b) => b[0] - a[0]).slice(0, S - R.reduce((a, b) => a + b, 0)).forEach(([, i]) => R[i]++); return R; };
const DR = c => { const P = [[-1, 0.6], [1, 0.6], [c / 5, -0.75]], W = rund([win(P[0], P[1], P[2]), win(P[1], P[0], P[2]), win(P[2], P[0], P[1])], 180); return { P, W }; };
const ST = v => { const P = FORM[v], W = rund(P.map((p, i) => win(p, P[(i + 2) % 5], P[(i + 3) % 5])), 180); return { P, W }; };
const EX = (a, b, c, d) => { const x = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), p = a[0] * b[1] - a[1] * b[0], q = c[0] * d[1] - c[1] * d[0]; return [(p * (c[0] - d[0]) - (a[0] - b[0]) * q) / x, (p * (c[1] - d[1]) - (a[1] - b[1]) * q) / x]; };
const VE = n => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [Math.cos(a), Math.sin(a)]; });
const sektor = (p, a, b, r) => { const u = Math.atan2(a[1] - p[1], a[0] - p[0]); let d = Math.atan2(b[1] - p[1], b[0] - p[0]) - u; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return [p, ...Array.from({ length: 17 }, (_, i) => [p[0] + r * Math.cos(u + d * i / 16), p[1] + r * Math.sin(u + d * i / 16)])]; };
/* corner triangle of the star: tip 0, points where its edges meet edge 1–3 … used for the proof: triangle (0, A, B) with A on 1–4 … */
const INN = P => { const A = EX(P[0], P[2], P[1], P[4]), B = EX(P[0], P[3], P[1], P[4]); return [A, B]; };
const modell = {
  cam: [V(0.05, 1.9, 1.28), V(0, 0, -0.07)], schem: s => ({ dreieck: L3('Die drei Winkel aneinandergelegt', '把三个角拼在一起', 'The three angles side by side'), stern: L3('Die fünf Spitzen aneinandergelegt', '把五个尖角拼在一起', 'The five tips side by side'), vieleck: L3('In Dreiecke zerlegt', '分成三角形', 'Cut into triangles') }[s.teil]), init: { teil: 'dreieck', c: 0, v: 0, n: 5, aussen: false },
  ctl: { c: { t: 'sl', min: -4, max: 6, step: 1, label: L3('Ecke verschieben', '移动顶点', 'Move the corner'), vis: w('dreieck') }, v: { t: 'seg', label: L3('Form des Sterns', '星的形状', 'Shape of the star'), opts: [0, 1, 2, 3, 4].map(i => [i, String(i + 1)]), vis: w('stern') }, aussen: { t: 'tog', label: L3('Beweis zeigen', '显示证明', 'Show the proof'), vis: w('stern') }, n: { t: 'sl', min: 3, max: 9, step: 1, label: L3('Ecken', '顶点数', 'Corners'), vis: w('vieleck') } },
  see: s => (s.hide ? [] : s.teil === 'dreieck' ? ['c:' + s.c] : s.teil === 'stern' ? ['v:' + s.v, s.aussen && 'aussen'].filter(Boolean) : ['n:' + s.n]),
  ro(s) {
    if (s.teil === 'vieleck') return fill(L3('{n}-Eck: {k} Dreiecke, Winkelsumme {k} · 180° = {w}°', '{n} 边形：{k} 个三角形，内角和 {k} × 180° = {w}°', '{n} corners: {k} triangles, sum of angles {k} · 180° = {w}°'), { n: s.n, k: s.n - 2, w: (s.n - 2) * 180 });
    const W = (s.teil === 'dreieck' ? DR(s.c) : ST(s.v)).W; return W.map(x => x + '°').join(' + ') + ' = ' + W.reduce((a, b) => a + b, 0) + '°';
  },
  draw(s, g) {
    if (s.teil === 'vieleck') { const P = VE(s.n), X = p => [170 + 76 * p[0], 90 + 76 * p[1]]; for (let i = 1; i < s.n - 1; i++) g.poly([P[0], P[i], P[i + 1]].map(X), `fill:${s.hide ? 'none' : FC[(i - 1) % 5]};fill-opacity:.55;stroke:var(--text);stroke-width:${s.hide ? 0 : 1.2}`); g.poly(P.map(X), 'fill:none;stroke:var(--text);stroke-width:2.5'); if (s.hide) g.tx(170, 98, '?', 26, 'middle', COL.red, 700); return; }
    const W = (s.teil === 'dreieck' ? DR(s.c) : ST(s.v)).W; if (s.hide) { g.tx(170, 100, '?', 34, 'middle', COL.red, 700); return; } let a = Math.PI; W.forEach((x, i) => { const d = x * Math.PI / 180, R = 120, M = [170, 150], pts = [M]; for (let j = 0; j <= 14; j++) { const u = a - d * j / 14; pts.push([M[0] + R * Math.cos(u), M[1] - R * Math.sin(u)]); } g.poly(pts, `fill:${FC[i]};fill-opacity:.85;stroke:var(--bg);stroke-width:1.5`); const m = a - d / 2; g.tx(170 + 86 * Math.cos(m), 154 - 86 * Math.sin(m), x + '°', 12, 'middle', '#fff', 700); a -= d; }); g.line(30, 150, 310, 150, 'stroke:var(--text);stroke-width:2');
  },
  build(s, k) {
    const S = 0.68, Q = p => V(p[0] * S, 0.05, p[1] * S); k.box(2.3, 0.05, 1.5, 0xf1ead9, 0, 0, 0); const pl = (pts, c, y, h = 0.02, o = 1) => { const sh = new THREE.Shape(); pts.forEach((p, i) => (i ? sh.lineTo(p[0] * S, -p[1] * S) : sh.moveTo(p[0] * S, -p[1] * S))); sh.closePath(); const m = k.add(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }), o < 1 ? k.glass(c, o) : c, 0, y, 0); m.rotation.x = -Math.PI / 2; return m; }, kante = (a, b, c = 0x3b4046, r = 0.012) => k.rod(Q(a), Q(b), r, c);
    if (s.teil === 'vieleck') { const P = VE(s.n); if (s.hide) pl(P, 0xb9b4a8, 0.027); else for (let i = 1; i < s.n - 1; i++) pl([P[0], P[i], P[i + 1]], FB[(i - 1) % 5], 0.027); P.forEach((p, i) => { kante(p, P[(i + 1) % s.n]); if (!s.hide && i > 1 && i < s.n - 1) kante(P[0], p, 0xffffff, 0.006); }); return null; }
    if (s.teil === 'dreieck') { const { P, W } = DR(s.c); pl(P, 0xdfe5ea, 0.026, 0.008); P.forEach((p, i) => { const a = P[(i + 1) % 3], b = P[(i + 2) % 3]; kante(p, a); pl(sektor(p, a, b, 0.3), FB[i], 0.036); k.label(V(p[0] * S, 0.07, p[1] * S + (i < 2 ? 0.08 : -0.1)), s.hide ? '?' : W[i] + '°'); }); return null; }
    const { P, W } = ST(s.v); P.forEach((p, i) => { kante(p, P[(i + 2) % 5]); pl(sektor(p, P[(i + 2) % 5], P[(i + 3) % 5], 0.3), FB[i], 0.03); k.label(V(p[0] * S * 1.12, 0.06, p[1] * S * 1.12), s.hide ? '?' : W[i] + '°'); });
    if (s.aussen && !s.hide) { const [A, B] = INN(P); pl([P[0], A, B], 0xf3e6a8, 0.028, 0.012); pl(sektor(P[0], P[2], P[3], 0.3), FB[0], 0.036); const r = 0.17; pl(sektor(A, P[0], B, r), 0x8a8f94, 0.042); pl(sektor(B, P[0], A, r), 0x3b4046, 0.042); k.label(V(A[0] * S, 0.08, A[1] * S), (W[4] + W[2]) + '°'); k.label(V(B[0] * S, 0.08, B[1] * S), (W[1] + W[3]) + '°'); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.stern3d = makeSim({ modell });
