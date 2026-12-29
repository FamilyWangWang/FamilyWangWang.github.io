/* Greek trireme – lesson HT-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'reihen' (k rows '1' | '2' | '3') | 'tempo' (ru rowers 20…170) | 'ramm' (v 1…5 m/s, wi angle 0…90°)
   seen 'r:<k>' · 't:<ru>' · 's:<v>:<wi>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.triere3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, HOLZ = 0x9a6b40, knoten = v => v * 1.944, WAGEN = 0.5 * 1.5 * (50 / 3.6) ** 2;
/** hull of length L (scene units) along x, bow at +x with a bronze ram; returns the meshes */
function schiff(k, L, c = HOLZ, segel = false) {
  const n = 40, m = 12, B = L * 0.075, P = [], I = [], f = u => Math.pow(1 - Math.pow(Math.abs(u), 3.2), 0.7), o = [];
  for (let i = 0; i <= n; i++) { const u = -1 + 2 * i / n, b = B * f(u), top = 0.065 * L * (1 + 0.55 * Math.pow(Math.abs(u), 5)); for (let j = 0; j <= m; j++) { const a = Math.PI * j / m; P.push(u * L / 2, top - (top + 0.03 * L) * Math.pow(Math.sin(a), 0.6), b * Math.cos(a) * (0.75 + 0.25 * Math.abs(Math.cos(a)))); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); o.push(k.add(g, new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, side: THREE.DoubleSide }), 0, 0, 0));
  o.push(k.box(L * 0.72, 0.006 * L, B * 1.25, 0xc49a63, 0, 0.062 * L, 0)); const r = k.add(new THREE.ConeGeometry(0.014 * L, 0.07 * L, 12), k.mat(0xc08a3a, { metalness: 0.6, roughness: 0.35 }), L / 2 + 0.02 * L, 0.004 * L, 0); r.rotation.z = -Math.PI / 2; o.push(r);
  o.push(k.tube([V(-L * 0.485, 0.1 * L, 0), V(-L * 0.51, 0.14 * L, 0), V(-L * 0.49, 0.175 * L, 0), V(-L * 0.455, 0.185 * L, 0)], 0.008 * L, c)); [1, -1].forEach(q => o.push(k.ball(0.009 * L, 0xf5f1e6, L * 0.462, 0.062 * L, q * B * 0.4))); if (segel) o.push(k.cyl(0.004 * L, 0.3 * L, 0x7a5230, 0, 0.21 * L, 0, 8)); return o;
}
const meer = (k, x = 2.4, z = 1.5) => { const m = k.box(x, 0.05, z, k.glass(0x3f8fc4, 0.72), 0, -0.02, 0); m.renderOrder = 3; };
const modell = {
  cam: [V(0.65, 1.0, 2.1), V(0, 0.08, 0)], schem: s => (s.teil === 'reihen' ? L3('Länge für 170 Ruderer', '170 名桨手需要的长度', 'Length for 170 rowers') : s.teil === 'tempo' ? L3('Tempo und Ruderer', '速度与桨手人数', 'Speed and rowers') : L3('Energie quer zur Bordwand', '垂直于船舷的能量', 'Energy across the side')),
  init: { teil: 'reihen', k: '1', ru: 20, v: 1, wi: 90 },
  ctl: { k: { t: 'seg', label: L3('Reihen übereinander', '上下几排', 'Rows above each other'), opts: ['1', '2', '3'].map(v => [v, v]), vis: w('reihen') }, ru: { t: 'sl', min: 20, max: 170, step: 10, fmt: v => nz(v), label: L3('Ruderer', '桨手人数', 'Rowers'), vis: w('tempo') }, v: { t: 'sl', min: 1, max: 5, step: 1, fmt: v => nz(v) + ' m/s', label: L3('Tempo beim Stoß', '撞击速度', 'Speed at the impact'), vis: w('ramm') }, wi: { t: 'sl', min: 0, max: 90, step: 15, fmt: v => nz(v) + '°', label: L3('Winkel zur Bordwand', '与船舷的夹角', 'Angle to the side'), vis: w('ramm') } },
  see: s => (s.hide ? [] : s.teil === 'reihen' ? ['r:' + s.k] : s.teil === 'tempo' ? ['t:' + s.ru] : [`s:${s.v}:${s.wi}`]),
  ro(s) {
    if (s.teil === 'reihen') return fill(L3('{k} Reihe(n) auf jeder Seite: Der Ruderraum ist {l} m lang.', '每侧 {k} 排：划桨区长 {l} m。', '{k} row(s) on each side: the rowing space is {l} m long.'), { k: s.k, l: nz(Z.rumpf(+s.k), 0) });
    if (s.teil === 'tempo') return fill(L3('{n} Ruderer: {v} m/s, das sind {h} km/h.', '{n} 名桨手：{v} m/s，即 {h} km/h。', '{n} rowers: {v} m/s, that is {h} km/h.'), { n: s.ru, v: nz(Z.tempo(s.ru), 1), h: nz(Z.tempo(s.ru) * 3.6, 0) });
    return fill(L3('{e} kJ quer zur Bordwand. Ein Auto mit 50 km/h hat {a} kJ.', '垂直于船舷 {e} kJ。50 km/h 的汽车是 {a} kJ。', '{e} kJ across the side. A car at 50 km/h has {a} kJ.'), { e: nz(Z.stoss(s.v, s.wi), 0), a: nz(WAGEN, 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'reihen') { [1, 2, 3].forEach(k => { const y = 28 + (k - 1) * 48, l = Z.rumpf(k); g.rect(30, y, l * 3.3, 20, `fill:${+s.k === k ? COL.gold : 'var(--line)'}`); g.tx(20, y + 15, String(k), 12, 'middle', 'var(--text)', 700); if (+s.k >= k) g.tx(38 + l * 3.3, y + 15, nz(l, 0) + ' m', 11, 'start', 'var(--text)', 700); }); return; }
    if (s.teil === 'tempo') { const a = g.axes({ x0: 0, x1: 175, y0: 0, y1: 5, xs: [0, 50, 100, 150], ys: [0, 1, 2, 3, 4, 5], xl: T(L3('Ruderer', '桨手', 'rowers')), yl: 'm/s' }); a.fn(Z.tempo, COL.blue, 2.6, 0, 172); a.dot(s.ru, Z.tempo(s.ru), COL.gold, 5.5); return; }
    const a = g.axes({ x0: 0, x1: 5.3, y0: 0, y1: 620, xs: [0, 1, 2, 3, 4, 5], ys: [0, 200, 400, 600], xl: 'm/s', yl: 'kJ' }); a.fn(v => Z.stoss(v, s.wi), COL.red, 2.6, 0, 5.2); a.seg(0, WAGEN, 5.3, WAGEN, `stroke:${COL.blue};stroke-width:1.3;stroke-dasharray:4 4`); a.txt(0.1, WAGEN, T(L3('Auto mit 50 km/h', '50 km/h 的汽车', 'car at 50 km/h')), COL.blue, 9); a.dot(s.v, Z.stoss(s.v, s.wi), COL.gold, 5.5);
  },
  build(s, k) {
    if (s.teil === 'reihen') {
      const m = 0.027, r = s.hide ? 1 : +s.k, L = Z.rumpf(r) * m, per = Math.ceil(85 / r), F = [0xa33a2a, 0x3f5f8f, 0x4d7a4a]; meer(k, 2.5, 1.3); k.box(L + 0.1, 0.05, 0.1, HOLZ, 0, 0.03, 0); [-1, 1].forEach(q => { const p = k.add(new THREE.ConeGeometry(0.05, 0.12, 4), HOLZ, q * (L / 2 + 0.1), 0.03, 0); p.rotation.z = -q * Math.PI / 2; });
      let n = 0; [-1, 1].forEach(q => { n = 0; for (let e = 0; e < r; e++) for (let i = 0; i < per && n < 85; i++, n++) { const x = -L / 2 + (i + 0.5 + (e - (r - 1) / 2) * 0.33) * L / per, y = 0.07 + e * 0.034, z = q * (0.045 + e * 0.022); k.ball(0.0115, F[e], x, y, z); k.rod(V(x, y - 0.004, z), V(x + 0.012, 0.004, q * (0.2 + e * 0.012)), 0.0022, 0xd8b98a); } });
      if (!s.hide) { k.arrow(V(-L / 2, 0.02, 0.42), V(L / 2, 0.02, 0.42), 0.006, 0x333333); k.label(V(0, 0.03, 0.46), nz(Z.rumpf(r), 0) + ' m'); } return;
    }
    const riemen = (L, n, lift) => { const o = [], je = Math.round(n / 2), sp = Math.max(1, Math.ceil(je / 3) - 1) || 1; [-1, 1].forEach(q => { for (let i = 0; i < je; i++) { const e = i % 3, c = Math.floor(i / 3), x = -L * 0.33 + (c + e * 0.33) * L * 0.66 / sp, z0 = q * L * (0.052 + e * 0.004); o.push(k.rod(V(x, L * (0.022 + e * 0.013), z0), V(x + 0.02 * L, lift, q * L * (0.15 + e * 0.004)), 0.0014 * L, 0xd8b98a)); } }); return o; };
    if (s.teil === 'tempo') { meer(k); const L = 1.75, n = s.hide ? 170 : s.ru; schiff(k, L, HOLZ, true); riemen(L, n, 0.0); if (!s.hide) { const v = Z.tempo(n); k.arrow(V(-0.5, 0.02, 0.55), V(-0.5 + v * 0.27, 0.02, 0.55), 0.012, 0xc44832); k.label(V(-0.5 + v * 0.135, 0.05, 0.55), nz(v, 1) + ' m/s'); } return; }
    meer(k, 2.6, 2.0); schiff(k, 1.15, 0x7d5a3a).forEach(o => { o.position.z -= 0.42; }); const G = new THREE.Group(); [...schiff(k, 1.15, HOLZ), ...riemen(1.15, 170, 0.0)].forEach(o => G.add(o)); k.dyn.add(G); const wi = (s.hide ? 90 : s.wi) * Z.RAD, spitz = 1.15 * 0.55, rand = -0.42 + 0.075 * 1.15 * 0.85 + 0.1 * Math.cos(wi); G.rotation.y = wi; G.position.set(0.1 - spitz * Math.cos(wi), 0, rand + spitz * Math.sin(wi));
    if (!s.hide) { const E = Z.stoss(s.v, s.wi); if (s.wi) { const b = k.ball(0.025 + 0.07 * Math.cbrt(E / 560), k.glass(0xc44832, 0.6), 0.1, 0.03, rand - 0.02); b.renderOrder = 6; } k.label(V(0.1, 0.14, rand - 0.05), nz(E, 0) + ' kJ'); k.label(V(-0.45, 0.12, -0.42), T(L3('gegnerisches Schiff', '敌方战船', 'enemy ship'))); }
  }
};
window.Sims = window.Sims || {};
window.Sims.triere3d = makeSim({ modell });
