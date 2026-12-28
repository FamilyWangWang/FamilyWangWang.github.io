/* Aral Sea – lesson GM-C04, built on mathe/idee/sims/kit3d.js (ES module). Shape of the basin simplified, heights exaggerated.
   key teil: 'jahre' (the lake 1960 … 2020) | 'bilanz' (inflow = evaporation)
   jahre:  jahr 1960|1980|2000|2020; SEE = [area km², salt g/l, level m] rounded          seen 'j:<jahr>'
   bilanz: zufluss 0…56 km³ per year step 8; area where evaporation (0.8 m per year net) uses it up = 1250·zufluss km²   seen 'q:<zufluss>'
   Registers window.Sims.aralsee3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel as W } from '../../shared/relief.js';
export const SEE = { 1960: [68000, 10, 53], 1980: [52000, 17, 46], 2000: [26000, 60, 33], 2020: [8000, 120, 26] }, flaeche = q => 1250 * q;
const w = x => s => s.teil === x, JA = [1960, 1980, 2000, 2020]; let uhr = 0;
const F = (x, z) => { const a = Math.hypot((x - 0.02) / 0.62, (z - 0.06) / 0.38), b = Math.hypot((x + 0.42) / 0.1, (z - 0.02) / 0.34), c = Math.hypot((x - 0.18) / 0.26, (z + 0.36) / 0.13); return Math.min(1.35, Math.min(a ** 1.6, 0.05 + b ** 1.5, 0.35 + 0.65 * c ** 1.6) + 0.03 * Math.sin(x * 19) * Math.sin(z * 17)); };
const LIST = (() => { const L = []; for (let i = 0; i < 160; i++) for (let j = 0; j < 90; j++) L.push(F(-0.85 + 1.7 * (i + 0.5) / 160, -0.5 + (j + 0.5) / 90)); return L.sort((a, b) => a - b); })(), voll = LIST.filter(v => v < 1).length, pegel = km => (km < 1 ? -1 : LIST[Math.min(LIST.length - 1, Math.max(0, Math.round(voll * km / 68000) - 1))]);
const Hf = f => 0.12 + 0.2 * Math.min(1.12, f), H = (x, z) => Hf(F(x, z));
const modell = {
  cam: [V(0.1, 1.55, 1.6), V(0, 0.18, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'jahre', jahr: 1960, zufluss: 56 },
  ctl: {
    jahr: { t: 'seg', label: L3('Jahr', '年份', 'Year'), opts: JA.map(x => [x, L3('' + x, '' + x, '' + x)]), vis: w('jahre') },
    zufluss: { t: 'sl', min: 0, max: 56, step: 8, fmt: v => v + ' km³', label: L3('Zufluss pro Jahr', '每年流入的水', 'Inflow per year'), vis: w('bilanz') }
  },
  see: s => (s.hide ? [] : s.teil === 'jahre' ? ['j:' + s.jahr] : ['q:' + s.zufluss]),
  ro: s => (s.teil === 'jahre' ? fill(L3('{j}: rund {a} km², Salz {s} g pro Liter', '{j} 年：约 {a} km²，盐分每升 {s} g', '{j}: about {a} km², {s} g of salt per litre'), { j: s.jahr, a: sg(SEE[s.jahr][0]), s: SEE[s.jahr][1] }) : fill(L3('Der See kommt bei {a} km² zur Ruhe.', '湖面最终稳定在 {a} km²。', 'The lake settles at {a} km².'), { a: sg(flaeche(s.zufluss)) })),
  draw(s, g) {
    if (s.teil === 'jahre') { g.tx(170, 14, T(L3('Fläche in 1000 km² und Salz in g pro Liter', '面积（千 km²）和盐分（g/L）', 'Area in 1000 km² and salt in g per litre')), 9.5, 'middle', 'var(--text)', 700); JA.forEach((j, i) => { const x = 60 + i * 74, k = !s.hide && s.seen.includes('j:' + j), [a, c] = SEE[j]; g.tx(x, 164, j, 9.5, 'middle', 'var(--text)', j === s.jahr ? 700 : 500); if (!k) { g.tx(x, 100, '?', 14); return; } const A = a / 1000 * 1.55, C = c * 0.88; g.rect(x - 24, 150 - A, 20, A, 'fill:' + COL.blue); g.tx(x - 14, 146 - A, nz(a / 1000, 0), 9, 'middle', COL.blue, 700); g.rect(x + 2, 150 - C, 20, C, 'fill:' + COL.gold); g.tx(x + 12, 146 - C, c, 9, 'middle', COL.gold, 700); }); g.line(24, 150, 326, 150, 'stroke:var(--text)'); return; }
    const A = g.axes({ x0: 0, x1: 56, y0: 0, y1: 70, xs: [8, 16, 24, 32, 40, 48, 56], ys: [0, 10, 20, 30, 40, 50, 60, 70], xl: '', l: 36, t: 28, b: 148 }); g.tx(180, 14, T(L3('Fläche des Sees in 1000 km²', '湖面积（千 km²）', 'Area of the lake in 1000 km²')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 170, T(L3('Zufluss in km³ pro Jahr', '每年流入量（km³）', 'inflow in km³ per year')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 'q').forEach(x => A.dot(+x.slice(2), flaeche(+x.slice(2)) / 1000, COL.red, 4));
  },
  build(s, k) {
    const h = s.hide, km = s.teil === 'jahre' ? SEE[h ? 1960 : s.jahr][0] : h ? 68000 : Math.min(69000, flaeche(s.zufluss)), p = pegel(km), Z = 0.5; relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 170, nz: 100, H, y0: 0.02, side: 0xb9a27a, color: (x, z) => { const f = F(x, z); if (f > 1.0) return x > 0.55 || (z > 0.36 && x > -0.2) ? (Math.floor(x * 24) + Math.floor(z * 24)) % 2 ? 0x8fb564 : 0xa9bf6d : 0xd9c08c; return f > p ? (f > p + 0.12 ? 0xe6dcc0 : 0xf4efe2) : 0xcbb98f; } });
    if (km > 1) { const y = Hf(p), b = k.box(1.698, 0.002, 2 * Z - 0.002, k.glass(0x2f78bd, 0.75), 0, y, 0); b.castShadow = false; }
    const fl = s.teil === 'jahre' ? { 1960: 1, 1980: 0.5, 2000: 0.25, 2020: 0.15 }[h ? 1960 : s.jahr] : (h ? 56 : s.zufluss) / 56, arm = P => { if (fl > 0.01) k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.map(([x, z]) => V(x, H(x, z) + 0.002, z))), 60, 0.004 + 0.012 * fl, 6), k.mat(0x3f86c4), 0, 0, 0); }; arm([[0.84, -0.3], [0.7, -0.24], [0.6, -0.2], [0.5, -0.16]]); arm([[0.5, 0.49], [0.42, 0.42], [0.3, 0.38], [0.2, 0.36]]);
    const sx = 0.3, sz = 0.24, yb = Math.max(H(sx, sz), F(sx, sz) < p ? Hf(p) : 0), tr = F(sx, sz) >= p, sf = new THREE.Group(), add = (g, c, x, y, z) => { const o = new THREE.Mesh(g, k.mat(c)); o.position.set(x, y, z); o.castShadow = true; sf.add(o); }; add(new THREE.BoxGeometry(0.13, 0.03, 0.04), tr ? 0x8a5a3a : 0x2f4a63, 0, 0.012, 0); add(new THREE.BoxGeometry(0.04, 0.035, 0.03), tr ? 0xa88a70 : 0xf2ead8, -0.03, 0.042, 0); add(new THREE.CylinderGeometry(0.003, 0.003, 0.07, 6), 0x4a3a2c, 0.03, 0.06, 0); sf.position.set(sx, yb, sz); if (tr) sf.rotation.set(0.25, 0.5, 0.06); k.dyn.add(sf);
    k.label(V(0.0, 0.36, 0.45), T(tr ? L3('Schiff auf dem Trockenen', '搁浅的船', 'ship on dry land') : L3('Fischkutter', '渔船', 'fishing boat'))); k.label(V(0.74, 0.4, -0.3), T(L3('Syrdarja', '锡尔河', 'Syr Darya'))); k.label(V(0.64, 0.36, 0.44), T(L3('Amudarja', '阿姆河', 'Amu Darya'))); if (s.teil === 'jahre' && !h && s.jahr > 1960) k.label(V(0.72, 0.38, 0.1), T(L3('Baumwollfelder', '棉花田', 'cotton fields'))); if (s.teil === 'jahre' && !h && s.jahr === 2020) { const y = Hf(0.56), b = k.box(0.56, 0.002, 0.255, k.glass(0x2f78bd, 0.8), 0.18, y, -0.37); b.castShadow = false; k.box(0.3, 0.018, 0.012, 0x6d5a44, 0.18, y + 0.004, -0.236); k.label(V(0.18, y + 0.06, -0.4), T(L3('Nördlicher Aralsee, Damm', '北咸海和堤坝', 'North Aral Sea, dam'))); } const n = km > 1 ? 40 : 0; if (!n || s.teil === 'jahre') return null; const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.007, 8, 6), k.mat(0xeaf6fb), n); im.frustumCulled = false; im.castShadow = false; k.dyn.add(im); const P = []; for (let i = 0; P.length < n && i < 9000; i++) { const x = -0.7 + 1.4 * W(i), z = -0.45 + 0.9 * W(i + 9000); if (F(x, z) < p) P.push([x, z]); } return { im, P, y: Hf(p) };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (!o || !o.im) return; const O = new THREE.Object3D(); for (let i = 0; i < o.im.count; i++) { const q = o.P[i % o.P.length], u = (uhr * 0.2 + W(i)) % 1; O.position.set(q[0], o.y + 0.3 * u, q[1]); O.scale.setScalar(1 - 0.8 * u); O.updateMatrix(); o.im.setMatrixAt(i, O.matrix); } o.im.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.aralsee3d = makeSim({ modell });
