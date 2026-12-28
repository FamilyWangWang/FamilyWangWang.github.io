/* Hotspot and island chains – lesson X-C01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'insel' (cut through the Pacific plate, volcanoes are born over a fixed hotspot) | 'tempo' (real ages, find the plate speed) | 'knick' (Hawaii–Emperor bend)
   insel: zeit 0…10 million years, step 0.5; plate 9 cm per year = 90 km per million years; a new volcano every 1.25 million years
          height above sea level: grows for 1.25 million years to 3.5 km, then loses 0.5 km per million years          seen 'z:<zeit>', 'weg' (first island below sea level)
   tempo: v 3…15 cm per year; distance = 10 · v · age; INS = [name, age in million years, distance in km] (rounded)    seen 'v:<v>', 'passt' (v = 9)
   knick: lauf 0…80 million years, step 5; until 47 million years ago the chain grew towards the north, then towards the west-north-west   seen 'l:<lauf>'
   Registers window.Sims.hotspot3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const TAKT = 1.25, hoehe = a => (a <= 0 ? -5 : a < TAKT ? -5 + 8.5 * a / TAKT : 3.5 - 0.5 * (a - TAKT));
export const INS = [['Maui', 0.8, 180], ['Oahu', 2.6, 340], ['Kauai', 5.1, 520], ['Nihoa', 7.2, 780], ['Necker', 10.3, 1060], ['Laysan', 19.9, 1820], ['Midway', 27.7, 2430]];
export const VK = 75, VE = 65, KN = 47;
/** position in km of a volcano of age a (million years before the end of the chain), when the clock shows lauf: east = x, north = −z */
const kette = (geb, jetzt) => { let x = 0, z = 0; const alt = Math.max(0, Math.min(jetzt, 80 - KN) - geb), neu = Math.max(0, jetzt - Math.max(geb, 80 - KN)); x -= alt * VE * 0.17; z -= alt * VE * 0.985; x -= neu * VK * 0.92; z -= neu * VK * 0.39; return [x, z]; };
const w = x => s => s.teil === x, ZT = v => (v ? fill(L3('{v} Mio. Jahre', '{z} 万年', '{v} million years'), { v: nz(v, 1), z: sg(v * 100) }) : T(L3('0 Jahre', '0 年', '0 years')));
const HS = L3('Hotspot', '热点', 'hotspot');
const modell = {
  cam: [V(0.3, 1.35, 1.95), V(0, 0.4, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'insel', zeit: 0, v: 4, lauf: 0 },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 10, step: 0.5, fmt: ZT, label: L3('Vergangene Zeit', '经过的时间', 'Time passed'), vis: w('insel') },
    v: { t: 'sl', min: 3, max: 15, step: 1, fmt: v => fill(L3('{v} cm pro Jahr', '每年 {v} cm', '{v} cm per year'), { v }), label: L3('Tempo der Platte', '板块的速度', 'Speed of the plate'), vis: w('tempo') },
    lauf: { t: 'sl', min: 0, max: 80, step: 5, fmt: v => (v === 80 ? T(L3('heute', '今天', 'today')) : fill(L3('vor {v} Mio. Jahren', '{z} 万年前', '{v} million years ago'), { v: 80 - v, z: sg((80 - v) * 100) })), label: L3('Zeitpunkt', '时间点', 'Point in time'), vis: w('knick') }
  },
  see: s => (s.hide ? [] : s.teil === 'insel' ? ['z:' + s.zeit, ...(hoehe(s.zeit) < 0 && s.zeit > TAKT ? ['weg'] : [])] : s.teil === 'tempo' ? ['v:' + s.v, ...(s.v === 9 ? ['passt'] : [])] : ['l:' + s.lauf]),
  ro: s => {
    if (s.teil === 'insel') { const h = hoehe(s.zeit); return !s.zeit ? T(L3('Der erste Vulkan entsteht am Meeresboden.', '第一座火山在海底诞生。', 'The first volcano is born on the sea floor.')) : fill(h > 0 ? L3('Vulkan 1: {k} km gewandert, {q} km hoch über dem Meer', '火山 1：移动了 {k} km，高出海面 {q} km', 'volcano 1: moved {k} km, {q} km high above the sea') : L3('Vulkan 1: {k} km gewandert, unter dem Meeresspiegel', '火山 1：移动了 {k} km，在海面以下', 'volcano 1: moved {k} km, below sea level'), { k: sg(90 * s.zeit), q: nz(h, 1) }); }
    if (s.teil === 'tempo') { const r = 277 * s.v, d = r - 2430; return fill(L3('Midway wäre {r} km weit gekommen, gemessen sind {m} km: {u}', '按此速度中途岛应移动 {r} km，实测 {m} km：{u}', 'Midway would have travelled {r} km, measured are {m} km: {u}'), { r: sg(r), m: sg(2430), u: T(Math.abs(d) < 150 ? L3('passt', '吻合', 'fits') : d < 0 ? L3('zu langsam', '太慢', 'too slow') : L3('zu schnell', '太快', 'too fast')) }); }
    return T(s.lauf <= 80 - KN ? L3('Die Kette wächst nach Norden.', '岛链向北延伸。', 'The chain grows towards the north.') : L3('Die Kette wächst jetzt nach Westnordwesten.', '岛链现在向西北偏西延伸。', 'The chain now grows towards the west-north-west.')); },
  draw(s, g) {
    if (s.teil === 'insel') { const A = g.axes({ x0: 0, x1: 10, y0: -5, y1: 4, xs: [0, 2, 4, 6, 8, 10], ys: [-4, -2, 0, 2, 4], xl: '', t: 28, b: 146 }); g.tx(180, 14, T(L3('Höhe von Vulkan 1 über dem Meer in km', '火山 1 高出海面的高度（km）', 'Height of volcano 1 above the sea in km')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Zeit in Mio. Jahren', '时间（百万年）', 'time in million years')), 9, 'end'); if (!s.hide) { if (s.zeit) A.fn(hoehe, COL.red, 2, 0, s.zeit); A.dot(s.zeit, hoehe(s.zeit), COL.red, 4.5); } return; }
    if (s.teil === 'tempo') { const A = g.axes({ x0: 0, x1: 30, y0: 0, y1: 3000, xs: [0, 5, 10, 15, 20, 25, 30], ys: [0, 1000, 2000, 3000], xl: '', l: 40, t: 28, b: 146 }); g.tx(180, 14, T(L3('Entfernung vom Hotspot in km', '到热点的距离（km）', 'Distance from the hotspot in km')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Alter in Mio. Jahren', '年龄（百万年）', 'age in million years')), 9, 'end'); if (!s.hide) A.fn(x => 10 * s.v * x, COL.red, 1.8); INS.forEach(([n, a, d], i) => { A.dot(a, d, COL.blue, 3.4); if (i !== 1 && i !== 3) A.txt(a, d, n, COL.blue, 8.5, 'start', 5, 10); }); return; }
    const X = x => 268 + x * 0.052, Y = z => 164 + z * 0.0335; g.tx(16, 16, T(L3('Karte: Norden ist oben', '地图：上方是北', 'Map: north is at the top')), 9, 'start'); const t = s.hide ? 80 : s.lauf; for (let q = 0; q <= t; q += 3) { const [x, z] = kette(q, t); g.dot(X(x), Y(z), COL.blue, 2.6); } g.dot(X(0), Y(0), COL.red, 5); g.tx(X(0) + 10, Y(0) - 6, T(HS), 9, 'start', COL.red, 700);
    if (t === 80) { const [a, b] = kette(33, 80), [c, d] = kette(0, 80); g.tx(X(a) - 6, Y(b) + 14, s.hide ? '' : T(L3('Knick: 47 Mio. Jahre alt', '转折处：4700 万年', 'bend: 47 million years old')), 8.5, 'middle', 'var(--text)', 700); g.tx(X(c) + 8, Y(d) + 6, s.hide ? '' : T(L3('80 Mio. Jahre alt', '8000 万年', '80 million years old')), 8.5, 'start', 'var(--text)', 700); }
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o)), heiss = (i = 0.7) => new THREE.MeshStandardMaterial({ color: 0xff7a2a, emissive: 0xf05a14, emissiveIntensity: i });
    if (s.teil === 'insel') {
      const Z = 0.3, xh = 0.62, M = 0.00155, yl = 0.52, KM = 0.04, yb = yl - 5 * KM, t = s.hide ? 0 : s.zeit; k.box(1.7, 0.16, 2 * Z, m(0xa8593a), 0, 0.1, 0); k.box(1.7, yb - 0.18, 2 * Z, m(0x5c6066), 0, (yb + 0.18) / 2, 0);
      for (let i = -14; i < 16; i++) { const x = xh - (90 * t + i * 120) * M; if (Math.abs(x) < 0.84) k.box(0.006, yb - 0.18, 0.004, 0x83888e, x, (yb + 0.18) / 2, Z + 0.002); }
      const pl = k.cyl(0.05, 0.16, heiss(0.7), xh, 0.1, Z - 0.02); pl.castShadow = false; const sl = k.box(0.02, yb - 0.18, 0.006, heiss(0.7), xh, (yb + 0.18) / 2, Z + 0.004); sl.castShadow = false;
      const n = Math.floor(t / TAKT); for (let i = 0; i <= n; i++) { const a = t - i * TAKT, h = Math.max(-4.6, hoehe(a)), x = xh - 90 * a * M, H = (h + 5) * KM, r = 0.045 + 0.4 * H; if (x < -0.95) continue; const jung = a < TAKT; const dick = h < 0 && !jung; k.add(new THREE.CylinderGeometry(dick ? 0.045 : 0.012, r, H, 40), m(jung ? 0x453c3a : 0x6d5c50), x, yb + H / 2, 0); if (h > 0 && !jung) { const u = (h * KM) / H; k.add(new THREE.CylinderGeometry(0.013, 0.012 + (r - 0.012) * u * 0.98 + 0.002, h * KM, 40), m(0x5f8f4a), x, yl + h * KM / 2 + 0.001, 0); } if (i === 0) k.label(V(x, yb + H + 0.02, 0), T(L3('Vulkan 1', '火山 1', 'volcano 1'))); if (jung) { const q = k.ball(0.016, heiss(0.95), x, yb + H, 0); q.castShadow = false; } }
      k.box(1.7, 5 * KM, 2 * Z - 0.002, k.glass(0x2f78bd, 0.32), 0, yb + 2.5 * KM, 0); k.label(V(xh, 0.1, Z + 0.03), T(HS)); k.arrow(V(-0.05, 0.25, Z + 0.03), V(-0.4, 0.25, Z + 0.03), 0.009, 0xf4f4f0); k.label(V(-0.62, 0.2, Z + 0.04), T(L3('Pazifische Platte', '太平洋板块', 'Pacific Plate'))); return null;
    }
    const inseln = (P, M, x0, z0, y) => P.forEach(([x, z, a]) => { const h = hoehe(a), q = Math.max(0.006, 0.03 * Math.min(1, (h + 4) / 7)); const X = x0 + x * M, Z = z0 + z * M; if (h > 0) k.add(new THREE.ConeGeometry(0.034, 0.02 + 0.016 * h, 24), m(a < 1.3 ? 0x5a4a44 : 0x6f9c4c), X, y + 0.01 + 0.008 * h, Z); else { const t = k.add(new THREE.TorusGeometry(0.017, 0.005, 8, 24), m(a < 31 ? 0xeadfb8 : 0x9fc4dd), X, y + (a < 31 ? 0.004 : 0.0), Z); t.rotation.x = Math.PI / 2; } });
    if (s.teil === 'tempo') {
      const M = 0.00055, x0 = 0.72, z0 = 0.34, y = 0.24, r = [-0.92, -0.39], W = r.map(q => q / Math.hypot(...r)), P = d => V(x0 + W[0] * d * M, y, z0 + W[1] * d * M); k.box(1.76, 0.2, 1.06, m(0x2f6f9f, { roughness: 0.4 }), 0, 0.12, 0); k.box(1.76, 0.04, 1.062, m(0x5c6066), 0, 0.02, 0);
      k.add(new THREE.ConeGeometry(0.06, 0.09, 30), m(0x5a4a44), x0, y + 0.03, z0); const q = k.ball(0.014, heiss(0.95), x0, y + 0.075, z0); q.castShadow = false; k.label(V(x0, y + 0.09, z0), 'Hawaii'); inseln(INS.map(([n, a, d]) => [W[0] * d, W[1] * d, a]), M, x0, z0, y); INS.forEach(([n, a, d], i) => { if (i === 2 || i === 5 || i === 6) k.label(P(d).add(V(0, 0.03, 0)), n); });
      if (!s.hide) { const e = P(277 * s.v); if (e.x > -0.86) { const t = k.add(new THREE.TorusGeometry(0.04, 0.007, 10, 36), new THREE.MeshStandardMaterial({ color: 0xff4030, emissive: 0xd02010, emissiveIntensity: 0.5 }), e.x, y + 0.012, e.z); t.rotation.x = Math.PI / 2; } k.arrow(P(0).add(V(0, 0.02, 0.12)), P(Math.min(2700, 277 * s.v)).add(V(0, 0.02, 0.12)), 0.008, 0xf4f4f0); } return null;
    }
    const M = 0.000245, y = 0.2, t = s.hide ? 80 : s.lauf, x0 = 0.55, z0 = 0.42; k.box(1.76, 0.18, 1.16, m(0x2f6f9f, { roughness: 0.4 }), 0, 0.11, 0); for (let i = 0; i * 3 <= t; i++) { const [x, z] = kette(i * 3, t), a = t - i * 3; inseln([[x, z, a]], M, x0, z0, y); }
    const q = k.cyl(0.03, 0.02, heiss(0.95), x0, y + 0.006, z0); q.castShadow = false; k.label(V(x0, y + 0.05, z0), T(HS)); const n = t <= 33 && !s.hide ? [-0.17, -0.985] : [-0.92, -0.39]; if (!s.hide) k.arrow(V(0.05, y + 0.02, 0.3), V(0.05 + n[0] * 0.26, y + 0.02, 0.3 + n[1] * 0.26), 0.009, 0xf4f4f0); k.arrow(V(0.78, y + 0.01, -0.3), V(0.78, y + 0.01, -0.48), 0.006, 0x20262a); k.label(V(0.78, y + 0.02, -0.48), 'N'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.hotspot3d = makeSim({ modell });
