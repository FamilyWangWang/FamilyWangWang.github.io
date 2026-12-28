/* Reservoir and dam – lesson GM-C01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'strom' (water height, flow → power, drowned villages) | 'schlamm' (the lake fills with mud)
   strom:   hoehe 0…100 m step 25, fluss 50|100|200 m³/s; leistung = 0.008·fluss·hoehe MW; DORF = heights of the villages   seen 'p:<hoehe>:<fluss>'
   schlamm: jahre 0…200 step 50; 500 million m³, 2.5 million m³ of mud per year                                        seen 't:<jahre>'
   Registers window.Sims.stausee3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block } from '../../shared/relief.js';
import { haus, baum } from '../../shared/orte.js';
export const leistung = (h, q) => 0.008 * q * h, DORF = [10, 40, 65, 90], weg = h => DORF.filter(d => d < h).length, rest = j => 500 - 2.5 * j;
const w = x => s => s.teil === x, M = 0.0042, Y0 = 0.1; let uhr = 0;
const modell = {
  cam: [V(0.45, 1.0, 1.85), V(0, 0.28, -0.1)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'strom', hoehe: 0, fluss: 100, jahre: 0 },
  ctl: {
    hoehe: { t: 'sl', min: 0, max: 100, step: 25, fmt: v => v + ' m', label: L3('Stauhöhe', '蓄水高度', 'Height of the water'), vis: w('strom') },
    fluss: { t: 'seg', label: L3('Wasser durch die Turbine', '流过水轮机的水', 'Water through the turbine'), opts: [50, 100, 200].map(x => [x, L3(x + ' m³/s', x + ' m³/s', x + ' m³/s')]), vis: w('strom') },
    jahre: { t: 'sl', min: 0, max: 200, step: 50, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Alter des Stausees', '水库年龄', 'Age of the reservoir'), vis: w('schlamm') }
  },
  see: s => (s.hide ? [] : s.teil === 'strom' ? [`p:${s.hoehe}:${s.fluss}`] : ['t:' + s.jahre]),
  ro: s => (s.teil === 'strom' ? fill(L3('Leistung {p} MW · {n} von 4 Dörfern überflutet', '功率 {p} MW · 4 个村庄中有 {n} 个被淹', 'power {p} MW · {n} of 4 villages flooded'), { p: nz(leistung(s.hoehe, s.fluss), 0), n: weg(s.hoehe) }) : fill(L3('Platz für Wasser: {r} von 500 Millionen m³', '还能蓄水 {r} 万 m³（原来 50 000 万 m³）', 'room for water: {r} of 500 million m³'), { r: window.CC.I18N.lang === 'zh' ? sg(rest(s.jahre) * 100) : nz(rest(s.jahre), 0) })),
  draw(s, g) {
    if (s.teil === 'strom') { const A = g.axes({ x0: 0, x1: 100, y0: 0, y1: 160, xs: [25, 50, 75, 100], ys: [0, 40, 80, 120, 160], xl: '', l: 40, t: 28, b: 148 }); g.tx(180, 14, T(L3('Leistung in MW', '功率（MW）', 'Power in MW')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 170, T(L3('Stauhöhe in m', '蓄水高度（m）', 'height of the water in m')), 9, 'end'); if (s.hide) return; const C = { 50: COL.gold, 100: COL.blue, 200: COL.red }; [50, 100, 200].forEach((q, i) => g.tx(52, 38 + i * 12, q + ' m³/s', 8.5, 'start', C[q], 700)); s.seen.filter(x => x[0] === 'p').forEach(x => { const [, h, q] = x.split(':'); A.dot(+h, leistung(+h, +q), C[q], 4); }); return; }
    const A = g.axes({ x0: 0, x1: 200, y0: 0, y1: 500, xs: [50, 100, 150, 200], ys: [0, 100, 200, 300, 400, 500], xl: '', l: 42, t: 28, b: 148 }); g.tx(180, 14, T(L3('Platz für Wasser in Millionen m³', '可蓄水量（百万 m³）', 'Room for water in million m³')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 170, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 't').forEach(x => A.dot(+x.slice(2), rest(+x.slice(2)), COL.red, 4));
  },
  build(s, k) {
    const h = s.hide, sl = s.teil === 'schlamm', hm = sl ? 100 : h ? 0 : s.hoehe, f = sl && !h ? s.jahre / 200 : 0, Z = 0.48, ZV = 0.14, XD = 0.32, mitte = x => 0.06 * Math.sin(x * 4), so = x => (x < XD ? 8 * (XD - x) / 1.17 : 0) , Hm = (x, z) => { const q = Math.max(0, mitte(x) - z), b = 0.06; return so(x) + (q < b ? 0 : 132 * Math.min(1, (q - b) / 0.34) ** 1.15) + 4 * Math.sin(x * 9) * Math.min(1, Math.max(0, q - 0.03) * 3); };
    const sm = x => { const u = (XD - x) / 1.17; return Math.max(0, Math.min(96, 100 * f * (0.62 + 0.6 * u) * (f > 0.99 ? 1.6 : 1))); }, H = (x, z) => { let y = Hm(x, z); if (f && x < XD) y = Math.max(y, sm(x)); return Y0 + M * y; };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: ZV, nx: 170, nz: 90, H, y0: 0.02, side: 0x8d7a60, color: (x, z) => { const a = Hm(x, z); if (f && x < XD && sm(x) > a) return 0x8a6a45; if (Math.abs(z - mitte(x)) < 0.028) return 0x3f86c4; return a < 12 ? 0x9cc063 : a < 95 ? 0x6f9a4f : 0x587f42; } });
    const ym = Y0 + M * 104, dm = k.mat(0xc9c6bf, { roughness: 0.7 }), sh = new THREE.Shape(), D = 0.05; { const P = [], n = 40; for (let i = 0; i <= n; i++) { const z = -0.4 + 0.54 * i / n; P.push([z, Math.min(ym, Y0 + M * Hm(XD, z)) - 0.02]); } sh.moveTo(P[0][0], ym); P.forEach(p => sh.lineTo(p[0], p[1])); sh.lineTo(P[n][0], ym); sh.closePath(); const g = k.add(new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false }), dm, XD + D, 0, 0); g.rotation.y = -Math.PI / 2; }
    if (hm) { const yw = Y0 + M * hm, wa = k.glass(0x2f78bd, 0.68), b = k.box(XD + 0.85 - 0.002, 0.002, Z + ZV - 0.002, wa, (XD - 0.85) / 2, yw, (ZV - Z) / 2); block(k, () => yw, x => Math.min(yw, H(x, ZV)), -0.85, XD, ZV, ZV + 0.003, k.glass(0x2f78bd, 0.6), 90); b.castShadow = false; const zz = []; const n = 60, lo = z => Math.min(yw, H(-0.85, z)); const S = new THREE.Shape(); S.moveTo(-Z, yw); for (let i = 0; i <= n; i++) { const z = -Z + (Z + ZV) * i / n; S.lineTo(z, lo(z)); } S.lineTo(ZV, yw); S.closePath(); const o = k.add(new THREE.ShapeGeometry(S), k.glass(0x2f78bd, 0.55), -0.853, 0, 0); o.material.side = THREE.DoubleSide; o.rotation.y = -Math.PI / 2; }
    if (!sl) DORF.forEach((d, i) => { const x = [0.0, -0.4, -0.1, -0.68][i]; for (let j = 0; j < 4; j++) { const xx = x + j * 0.072; let q = 0.02; while (Hm(xx, mitte(xx) - q) < d && q < 0.42) q += 0.004; const zz = mitte(xx) - q; haus(k, xx, H(xx, zz) - 0.006, zz, 0.75); } });
    [[-0.7, -0.45], [-0.35, -0.44], [0.55, -0.36], [0.7, -0.36], [0.62, -0.43], [-0.15, -0.45], [-0.55, -0.46], [0.75, -0.22]].forEach(([x, z], i) => baum(k, x, H(x, z), z, 1.1 + 0.1 * (i % 3), 0x3f7a3a));
    const zt = mitte(XD + 0.1); k.box(0.1, 0.06, 0.09, 0xd9d2c2, XD + 0.13, Y0 + 0.03, zt + 0.075); k.label(V(XD + 0.13, Y0 + 0.1, zt + 0.1), T(L3('Kraftwerk', '发电站', 'power station'))); k.label(V(XD, ym + 0.03, -0.25), T(L3('Staumauer', '大坝', 'dam')));
    if (f) block(k, x => H(x, ZV), x => Y0 + M * so(x), -0.85, XD, ZV, ZV + 0.0025, k.mat(0x6d4f30, { roughness: 0.9 }), 90), k.label(V(-0.5, Y0 + M * sm(-0.5) * 0.6, ZV), T(L3('Schlamm', '泥沙', 'mud'))); const n = sl ? 24 : h || !s.hoehe ? 0 : s.fluss * 0.3; let im = null; if (n) { im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.01, 8, 6), k.mat(0xeaf6fb), n); im.frustumCulled = false; k.dyn.add(im); } return { im, n, mitte, X: XD + D };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (!o.im) return; const O = new THREE.Object3D(); for (let i = 0; i < o.n; i++) { const u = (uhr * 0.35 + i / o.n) % 1, x = o.X + 0.02 + u * (0.82 - o.X); O.position.set(x, Y0 + 0.012, o.mitte(x) + 0.022 * Math.sin(i * 7.3)); O.updateMatrix(); o.im.setMatrixAt(i, O.matrix); } o.im.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.stausee3d = makeSim({ modell });
