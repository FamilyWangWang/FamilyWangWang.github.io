/* Glacier balance – lesson D-B10, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'stein' (a stone on the snow travels through the glacier) | 'klima' (warmer or colder climate, new length)
   stein: zeit 0…160 years, step 20                                       seen 'z:<zeit>', 'unten' (160)
   klima: plus −1…4 °C, step 0.5; equilibrium line 2800 m + 150 m per °C; top 3600 m, tongue at 2 · line − 3600; slope 1 : 5
          → length (3600 − tongue)/0.2                                    seen 'k:<plus>'
   Registers window.Sims.gletscher3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const TOP = 3600, linie = p => 2800 + 150 * p, zunge = p => 2 * linie(p) - TOP, laenge = p => (TOP - zunge(p)) / 200;
const w = x => s => s.teil === x, MX = 1.5 / 10.2, X = km => -0.74 + km * MX, FELS = x => 0.82 - 0.4 * (x + 0.74); // km along the slope → scene
const dicke = (x, L) => { const u = (x + 0.74) / (L * MX); return u < 0 || u > 1 ? 0 : 0.15 * Math.sqrt(L / 8) * (Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.14)) ** 0.55); };
const steinweg = z => { const u = z / 160; return [0.8 + 7.0 * u, 1 - 0.78 * Math.sin(Math.PI * u) ** 0.9]; };
let uhr = 0;
const modell = {
  cam: [V(0.25, 1.25, 1.95), V(0, 0.45, 0)], schem: L3('Schnitt durch den Gletscher', '冰川剖面', 'Section through the glacier'),
  init: { teil: 'stein', zeit: 0, plus: 0 },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 160, step: 20, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Vergangene Zeit', '经过的时间', 'Time passed'), vis: w('stein') },
    plus: { t: 'sl', min: -1, max: 4, step: 0.5, fmt: v => (v > 0 ? '+' : '') + nz(v, 1) + ' °C', label: L3('Klima wärmer um', '气候变暖', 'Climate warmer by'), vis: w('klima') }
  },
  see: s => (s.hide ? [] : s.teil === 'stein' ? ['z:' + s.zeit, ...(s.zeit === 160 ? ['unten'] : [])] : ['k:' + s.plus]),
  ro: s => { if (s.teil === 'stein') return s.zeit === 0 ? T(L3('Der Stein liegt oben auf dem Schnee.', '石头在上部的雪面上。', 'The stone lies on the snow at the top.')) : s.zeit === 160 ? T(L3('Der Stein schmilzt an der Zunge heraus.', '石头在冰舌处融化出来。', 'The stone melts out at the tongue.')) : fill(L3('Der Stein ist {k} km gewandert und steckt im Eis.', '石头移动了 {k} km，埋在冰里。', 'The stone has travelled {k} km and is inside the ice.'), { k: nz(7 * s.zeit / 160, 1) });
    return fill(L3('Gleichgewichtslinie {g} m · Zunge endet bei {z} m · Gletscher {l} km lang', '平衡线 {g} m · 冰舌末端在 {z} m · 冰川长 {l} km', 'equilibrium line {g} m · tongue ends at {z} m · glacier {l} km long'), { g: sg(linie(s.plus)), z: sg(zunge(s.plus)), l: nz(laenge(s.plus), 1) }); },
  draw(s, g) {
    if (s.teil === 'klima') { const A = g.axes({ x0: -1, x1: 4, y0: 0, y1: 10, xs: [-1, 0, 1, 2, 3, 4], ys: [0, 2, 4, 6, 8, 10], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Länge des Gletschers in km', '冰川长度（km）', 'Length of the glacier in km')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Änderung der Temperatur in °C', '气温变化（°C）', 'change of temperature in °C')), 9, 'end'); if (!s.hide) { s.seen.filter(x => x[0] === 'k').forEach(x => A.dot(+x.slice(2), laenge(+x.slice(2)), COL.blue, 3)); A.dot(s.plus, laenge(s.plus), COL.red, 5); } return; }
    const PX = x => 20 + (x + 0.74) * 200, Y = y => 172 - y * 150, L = 8, xs = Array.from({ length: 81 }, (_, i) => -0.74 + 1.5 * i / 80); g.poly([...xs.map(x => [PX(x), Y(FELS(x))]), [PX(0.76), 174], [PX(-0.74), 174]], 'fill:#9a8f80;opacity:.8'); g.poly([...xs.map(x => [PX(x), Y(FELS(x) + dicke(x, L))]), ...xs.slice().reverse().map(x => [PX(x), Y(FELS(x))])], 'fill:#a9d3ee'); const xm = X(4); g.line(PX(xm), Y(FELS(xm) + 0.26), PX(xm), Y(FELS(xm)), `stroke:${COL.red};stroke-width:1.4;stroke-dasharray:4 3`); g.tx(PX(xm) + 5, Y(FELS(xm) + 0.24), T(L3('Gleichgewichtslinie', '平衡线', 'equilibrium line')), 8.5, 'start', COL.red, 700); g.tx(24, 16, T(L3('mehr Schnee als Schmelze', '降雪多于融化', 'more snow than melting')), 8.5, 'start', COL.blue, 700); g.tx(326, 92, T(L3('mehr Schmelze', '融化更多', 'more melting')), 8.5, 'end', COL.gold, 700); if (s.hide) return; const P = z => { const [km, f] = steinweg(z), x = X(km); return [PX(x), Y(FELS(x) + dicke(x, L) * f)]; }; g.path(Array.from({ length: Math.round(s.zeit / 4) + 1 }, (_, i) => P(i * 4)), `stroke:${COL.red};stroke-width:1.6`); const p = P(s.zeit); g.dot(p[0], p[1], COL.red, 4.5);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o)), Z = 0.42, kl = s.teil === 'klima', p = s.hide || !kl ? 0 : s.plus, L = laenge(p), ye = L * MX - 0.74, xg = X(L / 2), Hf = (x, z) => FELS(x) + 0.34 * Math.max(0, (Math.abs(z + 0.18) - 0.24) / 0.3) ** 1.4 * (z < -0.18 ? 1 : 0) + 0.008 * Math.sin(x * 31 + z * 19);
    relief(k, { x0: -0.85, x1: 0.85, z0: -0.55, z1: Z, nx: 170, nz: 80, H: Hf, y0: 0.02, side: 0x9a8f80, color: (x, z, y) => (y > 0.98 - 0.0 ? 0xeef3f6 : z < -0.42 ? 0x8d857a : x > ye - 0.02 && x < X(8) + 0.02 && kl && p > 0 ? 0xb3a796 : x > ye ? 0x8aa766 : 0x9a9184) });
    const xs = -0.74, H = (x, z) => FELS(x) + dicke(x, L) * Math.max(0, 1 - ((z + 0.18) < 0 ? ((z + 0.18) / 0.3) ** 2 : 0)) + 0.003 * Math.sin(x * 70 + 5 * z * z * 4); block(k, x => FELS(x) + dicke(x, L), x => FELS(x) - 0.002, xs, ye - 0.002, Z, Z + 0.004, m(0x9fcdea, { roughness: 0.35 }), 120);
    const nx = 120, nz = 40, Q = [], C = [], I = [], c = new THREE.Color(); for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = xs + (ye - xs) * i / nx, z = -0.46 + (Z + 0.46) * j / nz; Q.push(x, Math.max(H(x, z), FELS(x) - 0.01), z); const sp = x > xg && Math.sin(x * 95 + 6 * z * z * 3) > 0.86; c.set(x < xg ? 0xf7fafc : sp ? 0x86b7d8 : 0xcfe3ef); C.push(c.r, c.g, c.b); } for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); k.add(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }), 0, 0, 0);
    k.rod(V(xg, FELS(xg) + dicke(xg, L) + 0.006, Z), V(xg, FELS(xg) + dicke(xg, L) + 0.006, -0.4), 0.006, 0xc0392b); k.label(V(xg, FELS(xg) + dicke(xg, L) + 0.03, -0.15), T(L3('Gleichgewichtslinie', '平衡线', 'equilibrium line'))); if (kl && p > 0) { for (let i = 0; i < 16; i++) k.add(new THREE.IcosahedronGeometry(0.014 + 0.014 * wuerfel(i), 0), m(0x7d7468), X(8) + 0.015 * (wuerfel(i + 9) - 0.5), FELS(X(8)) + 0.012, -0.4 + 0.8 * i / 15); k.label(V(X(8), FELS(X(8)) + 0.04, 0.2), T(L3('alte Endmoräne', '旧的终碛', 'old end moraine'))); }
    const ba = k.tube([V(ye, FELS(ye) + 0.008, 0.05), V((ye + 0.85) / 2, FELS((ye + 0.85) / 2) + 0.008, 0.1), V(0.84, FELS(0.84) + 0.008, 0.06)], 0.009, m(0x2f78bd, { roughness: 0.3 }));
    if (!kl) { const [km, f] = steinweg(s.hide ? 0 : s.zeit), x = X(km); const st = k.add(new THREE.IcosahedronGeometry(0.026, 0), m(0xc0392b), x, FELS(x) + dicke(x, L) * f + (s.zeit === 0 || s.hide ? 0.012 : 0), Z + 0.008); st.castShadow = false; k.label(V(x, FELS(x) + dicke(x, L) * f + 0.02, Z + 0.01), T(L3('Stein', '石头', 'stone'))); if (!s.hide && s.zeit) k.tube(Array.from({ length: s.zeit / 10 + 1 }, (_, i) => { const [a, b] = steinweg(i * 10), q = X(a); return V(q, FELS(q) + dicke(q, L) * b, Z + 0.006); }), 0.004, m(0xc0392b)); }
    const fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.007, 7, 6), m(0xffffff), 70); fl.frustumCulled = false; k.dyn.add(fl); return { fl, xg, L };
  },
  frame(s, dt, r) { if (!r.fl) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); for (let i = 0; i < 70; i++) { const v = (uhr * 0.18 + wuerfel(i)) % 1, x = -0.82 + (r.xg + 0.82) * wuerfel(i + 100), y = FELS(x) + dicke(x, r.L); O.position.set(x + 0.02 * Math.sin(v * 9 + i), y + (1 - v) * 0.42, (wuerfel(i + 200) - 0.5) * 0.8); O.updateMatrix(); r.fl.setMatrixAt(i, O.matrix); } r.fl.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.gletscher3d = makeSim({ modell });
