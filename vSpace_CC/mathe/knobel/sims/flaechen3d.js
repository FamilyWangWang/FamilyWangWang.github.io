/* Ratios of areas – lesson MK-B27, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'eins' (triangle ABC of area 144, D after d twelfths of BC; x moves the tip A parallel to BC) | 'zwei' (also E after e twelfths of AD from A: four pieces d·e, (12 − d)·e, d·(12 − e), (12 − d)·(12 − e))
        | 'vier' (quadrilateral cut by its diagonals: AS = p, CS = q, BS = u, DS = v: areas p·u, q·u, q·v, p·v in units)
   Every piece is a plate; the tower on it is as high as its area. leer: index of the area shown as ? ('vier' only).
   seen 'd:<d>' · 'x:<x>' · 'e:<d>:<e>' · 'v:<p><q><u><v>'. Registers window.Sims.flaechen3d(init). */
import { T, L3, V, COL, THREE, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, FA = ['#2f6fae', '#c44832', '#2e8a6e', '#b8862b'], FH = [0x4f8fd0, 0xd0664e, 0x4aa78a, 0xe0b040], hin = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
const fehlt = s => (s.teil === 'vier' ? s.leer : -1);
/* plan coordinates: x 0 … 12, y 0 … 8 (y upwards) */
const teile = s => {
  if (s.teil === 'vier') { const S = [0, 0], r = 0.62, n = ([x, y], l) => [x * l * r, y * l * r], a = [-0.94, 0.34], b = [0.25, 0.97], A = n(a, s.p), C = n(a, -s.q), B = n(b, -s.u), D = n(b, s.v); return { E: { A, B, C, D, S }, F: [['ABS', s.p * s.u], ['BCS', s.q * s.u], ['CDS', s.q * s.v], ['DAS', s.p * s.v]] }; }
  const A = [s.x, 7.6], B = [0, 0], C = [12, 0], D = [s.d, 0], E = hin(A, D, s.e / 12); if (s.teil === 'eins') return { E: { A, B, C, D }, F: [['ABD', 12 * s.d], ['ADC', 12 * (12 - s.d)]] };
  return { E: { A, B, C, D, E }, F: [['ABE', s.d * s.e], ['AEC', (12 - s.d) * s.e], ['BDE', s.d * (12 - s.e)], ['DCE', (12 - s.d) * (12 - s.e)]] };
};
const sl = (min, max, label, teil) => ({ t: 'sl', min, max, step: 1, label, vis: w(teil) });
const modell = {
  cam: [V(0.05, 2.1, 1.85), V(0, 0.18, 0)], schem: L3('Von oben, mit den Flächen der Teile', '俯视图，标出各块面积', 'From above, with the areas of the parts'), init: { teil: 'eins', d: 6, x: 4, e: 6, p: 3, q: 4, u: 2, v: 3, leer: -1 }, flags: [],
  ctl: { d: { t: 'sl', min: 1, max: 11, step: 1, label: L3('BD (von 12)', 'BD（共 12）', 'BD (out of 12)'), vis: s => s.teil !== 'vier' }, x: sl(0, 12, L3('Spitze A verschieben', '移动顶点 A', 'Move the tip A'), 'eins'), e: sl(1, 11, L3('AE (von AD in Zwölfteln)', 'AE（AD 的十二分之几）', 'AE (in twelfths of AD)'), 'zwei'), p: sl(1, 6, 'AS', 'vier'), q: sl(1, 6, 'CS', 'vier'), u: sl(1, 5, 'BS', 'vier'), v: sl(1, 5, 'DS', 'vier') },
  see: s => (s.hide ? [] : s.teil === 'eins' ? ['d:' + s.d, 'x:' + s.x] : s.teil === 'zwei' ? [`e:${s.d}:${s.e}`] : [`v:${s.p}${s.q}${s.u}${s.v}`]),
  ro(s) { const F = teile(s).F, t = F.map(([n, a], i) => `${n} = ${i === fehlt(s) ? '?' : a}`).join(' · '); if (s.teil === 'eins') return `BD : DC = ${s.d} : ${12 - s.d} · ` + t; return t; },
  draw(s, g) {
    const { E, F } = teile(s), v = s.teil === 'vier', X = ([x, y]) => (v ? [170 + x * 26, 92 - y * 22] : [44 + x * 21, 160 - y * 18]);
    F.forEach(([n, a], i) => { const P = [...n].map(c => X(E[c])), m = [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3); g.poly(P, `fill:${FA[i]};fill-opacity:.3;stroke:var(--text);stroke-width:1.6`); g.tx(m[0], m[1] + 4, s.hide || i === fehlt(s) ? '?' : a, 12, 'middle', 'var(--text)', 700); });
    const off = { A: [0, -6], B: [-9, 9], C: [9, 9], D: [0, 14], E: [9, -3], S: [9, -4] }; if (v) { off.A = [-10, 0]; off.C = [10, 8]; off.B = [-3, 14]; off.D = [3, -6]; } for (const c in E) g.tx(X(E[c])[0] + off[c][0], X(E[c])[1] + off[c][1], c, 11, 'middle', 'var(--muted)', 700);
  },
  build(s, k) {
    const { E, F } = teile(s), v = s.teil === 'vier', X = ([x, y]) => (v ? [x * 0.26, -y * 0.22] : [(x - 6) * 0.14, (3.6 - y) * 0.14]), mx = Math.max(...F.map(f => f[1])); k.box(2, 0.05, 1.5, 0xd9cfbd, 0, 0, 0);
    F.forEach(([n, a], i) => {
      const P = [...n].map(c => X(E[c])), c = [0, 1].map(j => (P[0][j] + P[1][j] + P[2][j]) / 3), sh = new THREE.Shape(); P.forEach(([x, z], j) => { const q = [c[0] + (x - c[0]) * 0.95, -(c[1] + (z - c[1]) * 0.95)]; j ? sh.lineTo(...q) : sh.moveTo(...q); }); sh.closePath();
      const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: false }), FH[i], 0, 0.025, 0); o.rotation.x = -Math.PI / 2; if (!s.hide && i !== fehlt(s)) { const h = a * (v ? 0.016 : 0.0042); k.cyl(0.045, h, 0xf4f1ea, c[0], 0.095 + h / 2, c[1]); k.label(V(c[0], 0.1 + h, c[1]), String(a)); } else k.label(V(c[0], 0.12, c[1]), '?');
    });
    for (const c in E) { const [x, z] = X(E[c]), h = c === 'E' || c === 'S' ? 0.1 : 0.05; k.ball(0.022, 0x22262b, x, h + 0.02, z); } const aus = { A: [0, -1], B: [-1, 0.5], C: [1, 0.5], D: [0, 1] }; if (v) { aus.A = [-1, 0]; aus.B = [0, 1]; aus.D = [0, -1]; } for (const c in aus) { const [x, z] = X(E[c]); k.text(c, x + aus[c][0] * 0.08, 0.03, z + aus[c][1] * 0.08, 0.1, { color: '#3b4046' }); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.flaechen3d = makeSim({ modell });
