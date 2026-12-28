/* Impact craters – lesson X-B04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'einschlag' (one impact, step by step, three angles) | 'groesse' (asteroid size → crater size) | 'alter' (Earth and Moon)
   einschlag: winkel 90 | 60 | 30 (degrees to the ground), phase 0…4 (approach, contact, hollow, collapse, lake)   seen 'e:<winkel>' (phase ≥ 3), 'p:<phase>'
   groesse:   d 100…2000 m, step 100; crater diameter ≈ 20 · d (rule of thumb at about 20 km/s)                  seen 'g:<d>'
   alter:     alter 0…100 million years, step 10; Earth: erosion lowers the rim, sediment fills the bowl           seen 'a:<alter>'
   Registers window.Sims.krater3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const krater = d => 20 * d / 1000;            // km
const w = x => s => s.teil === x, PH = [L3('Anflug mit 20 km/s', '以 20 km/s 飞来', 'approach at 20 km/s'), L3('Aufprall: der Asteroid verdampft', '撞击：小行星汽化', 'impact: the asteroid vaporises'), L3('Druckwelle schleudert Gestein heraus', '冲击波把岩石抛出', 'the shock wave throws rock out'), L3('der Kraterrand rutscht nach', '坑缘向内滑塌', 'the crater rim slumps inwards'), L3('ein See füllt den Krater', '湖水充满陨石坑', 'a lake fills the crater')], ZE = [L3('0 s', '0 秒', '0 s'), L3('nach 0,1 s', '0.1 秒后', 'after 0.1 s'), L3('nach 20 s', '20 秒后', 'after 20 s'), L3('nach 10 min', '10 分钟后', 'after 10 min'), L3('nach vielen Jahren', '许多年后', 'after many years')];
/* crater profile, r in units of the crater radius, D depth, rim height R */
const profil = (r, D, R) => (r < 0.72 ? -D : r < 1 ? -D + (D + R) * Math.sin((r - 0.72) / 0.28 * Math.PI / 2) ** 1.4 : R * Math.exp(-(r - 1) / 0.28));
const hohl = (r, D, R) => (r < 1 ? -D + (D + R) * r * r : R * Math.exp(-(r - 1) / 0.28));
let uhr = 0;
const modell = {
  cam: [V(0.3, 1.5, 1.85), V(0, 0.34, 0)], schem: L3('Ansicht von oben und Daten', '俯视图和数据', 'View from above and data'),
  init: { teil: 'einschlag', winkel: 60, phase: 0, d: 200, alter: 0 },
  ctl: {
    winkel: { t: 'seg', label: L3('Winkel zum Boden', '与地面的夹角', 'Angle to the ground'), opts: [[90, '90°'], [60, '60°'], [30, '30°']], vis: w('einschlag') },
    phase: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(ZE[v]), label: L3('Zeit', '时间', 'Time'), vis: w('einschlag') },
    d: { t: 'sl', min: 100, max: 2000, step: 100, fmt: v => sg(v) + ' m', label: L3('Durchmesser des Asteroiden', '小行星直径', 'Diameter of the asteroid'), vis: w('groesse') },
    alter: { t: 'sl', min: 0, max: 100, step: 10, fmt: v => (v === 100 ? T(L3('100 Mio. Jahre', '1 亿年', '100 million years')) : v ? fill(L3('{v} Mio. Jahre', '{z} 万年', '{v} million years'), { v, z: v * 100 }) : T(L3('0 Jahre', '0 年', '0 years'))), label: L3('Alter der Krater', '陨石坑的年龄', 'Age of the craters'), vis: w('alter') }
  },
  see: s => (s.hide ? [] : s.teil === 'einschlag' ? ['p:' + s.phase, ...(s.phase >= 3 ? ['e:' + s.winkel] : [])] : s.teil === 'groesse' ? ['g:' + s.d] : ['a:' + s.alter]),
  ro: s => { if (s.teil === 'einschlag') return T(ZE[s.phase]) + T(L3(': ', '：', ': ')) + T(PH[s.phase]);
    if (s.teil === 'groesse') return fill(L3('Asteroid {d} m → Krater etwa {k} km breit', '小行星 {d} m → 陨石坑约 {k} km 宽', 'asteroid {d} m → crater about {k} km wide'), { d: sg(s.d), k: nz(krater(s.d), 0) });
    return s.alter === 0 ? T(L3('beide Krater sind frisch', '两个陨石坑都是新的', 'both craters are fresh')) : s.alter < 60 ? T(L3('Erde: Rand abgetragen, Mulde füllt sich · Mond: fast unverändert', '地球：坑缘被侵蚀，坑底被填 · 月球：几乎没变', 'Earth: rim worn down, bowl fills up · Moon: almost unchanged')) : T(L3('Erde: kaum noch zu sehen · Mond: fast unverändert', '地球：几乎看不出来了 · 月球：几乎没变', 'Earth: hardly visible any more · Moon: almost unchanged')); },
  draw(s, g) {
    if (s.teil === 'einschlag') { [90, 60, 30].forEach((q, i) => { const x = 62 + i * 108, k = !s.hide && s.seen.includes('e:' + q); g.tx(x, 20, q + '°', 10, 'middle', 'var(--text)', q === s.winkel ? 700 : 500); if (q === s.winkel) g.rect(x - 50, 28, 100, 100, 'fill:var(--line);opacity:.45'); if (k) { g.s.el('circle', { cx: x, cy: 78, r: 34, style: `fill:#c9b28c;stroke:${COL.red};stroke-width:2.4` }); g.s.el('circle', { cx: x, cy: 78, r: 24, style: 'fill:#a58d68' }); } else g.tx(x, 84, '?', 20); }); g.tx(170, 150, T(L3('Krater von oben, je nach Einschlagwinkel', '不同撞击角度的陨石坑俯视图', 'Craters from above for each impact angle')), 9.5, 'middle'); g.tx(170, 166, T(L3('Der Asteroid kam von links.', '小行星从左边飞来。', 'The asteroid came from the left.')), 9, 'middle'); return; }
    if (s.teil === 'groesse') { const A = g.axes({ x0: 0, x1: 2000, y0: 0, y1: 40, xs: [0, 500, 1000, 1500, 2000], ys: [0, 10, 20, 30, 40], xl: '', t: 26, b: 146 }); g.tx(180, 14, T(L3('Kraterdurchmesser in km', '陨石坑直径（km）', 'Crater diameter in km')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Asteroid in m', '小行星（m）', 'asteroid in m')), 9, 'end'); A.seg(0, 24, 2000, 24, `stroke:${COL.gold};stroke-width:1.4;stroke-dasharray:4 3`); A.txt(4, 24, T(L3('Nördlinger Ries', '诺德林格里斯陨石坑', 'Nördlinger Ries')), COL.gold, 9); if (!s.hide) { s.seen.filter(x => x[0] === 'g').forEach(x => A.dot(+x.slice(2), krater(+x.slice(2)), COL.grey, 2.4)); A.dot(s.d, krater(s.d), COL.red, 5); } return; }
    const a = s.hide ? 0 : s.alter, P = (f, y, c) => { const pts = Array.from({ length: 121 }, (_, i) => [20 + i * 2.5, y - 26 * f(Math.abs(i - 60) / 38)]); g.poly([...pts, [320, y + 34], [20, y + 34]], `fill:${c};opacity:.75`); g.path(pts, 'stroke:var(--text);stroke-width:1.4'); }; g.tx(20, 18, T(L3('Erde', '地球', 'Earth')), 10, 'start', 'var(--text)', 700); const [, R, F] = form(a); P(r => profil(r, 0.9, 1 * R), 46, '#a58c6a'); if (F > 0) { const b = Array.from({ length: 81 }, (_, i) => { const r = Math.abs(i - 40) / 40; return [170 + (i - 40) * 2.375, 46 + 26 * Math.max(-9, -Math.max(profil(r, 0.9, R), -0.9 + 0.9 * F))]; }); g.poly([...b, ...Array.from({ length: 81 }, (_, i) => { const r = Math.abs(40 - i) / 40; return [170 + (40 - i) * 2.375, 46 - 26 * profil(r, 0.9, R)]; })], 'fill:#7da356;opacity:.9'); } g.tx(20, 106, T(L3('Mond', '月球', 'Moon')), 10, 'start', 'var(--text)', 700); P(r => profil(r, 0.9, 0.32), 134, '#9a9a9c');
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.9 }, o)), rau = (x, z, a = 0.006) => a * Math.sin(x * 31 + z * 13) * Math.sin(z * 27 - x * 9), O = new THREE.Object3D();
    if (s.teil === 'einschlag') {
      const p = s.hide ? 0 : s.phase, y1 = 0.42, RR = [0, 0.05, 0.26, 0.4, 0.4][p], D = [0, 0.03, 0.2, 0.11, 0.11][p], R = [0, 0.012, 0.06, 0.035, 0.028][p], f = p === 2 ? hohl : profil, H = (x, z) => y1 + (RR ? f(Math.hypot(x, z) / RR, D, R) : 0) + rau(x, z, p < 2 ? 0.004 : 0.007);
      relief(k, { x0: -0.85, x1: 0.85, z0: -0.55, z1: 0.55, nx: 150, nz: 100, H, y0: 0.02, side: 0xa58c6a, color: (x, z, y) => { const r = RR ? Math.hypot(x, z) / RR : 9; return p === 4 ? (r < 1 ? 0xb9a37c : 0x7da356) : r < 1 ? 0xb39c78 : r < 1.6 && p > 1 ? (wuerfel(Math.floor(x * 60) + 99 * Math.floor(z * 60)) > 0.45 ? 0xc4b08c : 0x93a56a) : 0x7da356; } });
      if (p === 4) k.cyl(0.37, 0.004, k.glass(0x2f78bd, 0.75), 0, y1 - 0.045, 0, 64);
      const a = s.winkel * Math.PI / 180, dir = V(-Math.cos(a), Math.sin(a), 0); if (p === 0) { const L = 0.5, q = dir.clone().multiplyScalar(L).add(V(0, y1, 0)); k.add(new THREE.IcosahedronGeometry(0.035, 1), m(0x5a5048), q.x, q.y, q.z); const st = k.rod(q.clone().addScaledVector(dir, 0.03), q.clone().addScaledVector(dir, 0.3), 0.022, new THREE.MeshStandardMaterial({ color: 0xffb347, emissive: 0xff8a1a, emissiveIntensity: 0.9, transparent: true, opacity: 0.85 })); st.castShadow = false; k.arrow(q.clone().addScaledVector(dir, -0.07), V(0, y1 + 0.02, 0).addScaledVector(dir, 0.06), 0.006, 0xc0392b); k.label(q.clone().add(V(0.06, 0.03, 0)), T(L3('Asteroid', '小行星', 'asteroid'))); }
      if (p === 1) { const b = k.ball(0.14, new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0xffd060, emissiveIntensity: 1.1 }), 0, y1 + 0.02, 0); b.castShadow = false; }
      if (p >= 3) k.label(V(0.38, y1 + 0.04, 0.12), T(L3('Kraterrand', '坑缘', 'crater rim'))); if (p === 4) k.label(V(0, y1 - 0.03, 0.05), T(L3('See', '湖', 'lake')));
      if (p === 2) { const n = 170, im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), m(0x9a8464), n); im.frustumCulled = false; k.dyn.add(im); return { im, y1 }; } return null;
    }
    if (s.teil === 'groesse') {
      const d = s.hide ? 100 : s.d, M = 0.036, rk = krater(d) / 2 * M, y1 = 0.24, D = Math.min(0.07, 0.03 + rk * 0.08) * (rk > 0.05 ? 1 : rk / 0.05), H = (x, z) => y1 + profil(Math.hypot(x + 0.0, z) / rk, D, D * 0.35) + rau(x, z, 0.003);
      relief(k, { x0: -0.85, x1: 0.85, z0: -0.8, z1: 0.72, nx: 190, nz: 170, H, y0: 0.02, side: 0xa58c6a, color: (x, z) => { const r = Math.hypot(x, z) / rk; return r < 1 ? 0xb39c78 : r < 1.25 ? 0xa9a070 : 0x7da356; } }); if (s.hide) return null;
      const da = d / 1000 * M; k.ball(Math.max(0.004, da / 2), m(0x4a423c), 0, y1 + 0.2, 0); k.label(V(0, y1 + 0.21, 0), T(L3('Asteroid', '小行星', 'asteroid'))); const zz = 0.6; k.rod(V(-rk, y1 + 0.02, zz), V(rk, y1 + 0.02, zz), 0.006, 0xc0392b); [-rk, rk].forEach(x => k.box(0.007, 0.05, 0.007, 0xc0392b, x, y1 + 0.02, zz)); k.label(V(0, y1 + 0.03, zz + 0.02), nz(krater(d), 0) + ' km');
      for (let i = 0; i < 26; i++) { const x = -0.72 + 0.024 * (i % 6), z = -0.62 + 0.026 * Math.floor(i / 6); k.box(0.014, 0.012 + 0.018 * wuerfel(i), 0.014, 0xd8d2c4, x, y1 + 0.008, z); } k.label(V(-0.66, y1 + 0.04, -0.56), T(L3('Stadt, 4 km breit', '城市，宽 4 km', 'town, 4 km wide'))); return null;
    }
    const a = s.hide ? 0 : s.alter, [D, R, F] = form(a), y1 = 0.3; [-0.45, 0.45].forEach((xm, i) => { const e = i === 0, c = 0.13, q = e ? R : 0.32, H = (x, z) => { const r = Math.hypot(x - xm, z) / 0.27, h = profil(r, 0.9, q), v = e && r < 1 ? Math.max(h, -0.9 + 0.9 * F) : h; return y1 + c * v + rau(x, z, 0.005); };
      relief(k, { x0: xm - 0.41, x1: xm + 0.41, z0: -0.45, z1: 0.45, nx: 90, nz: 100, H, y0: 0.02, side: e ? 0xa58c6a : 0x85868a, color: (x, z, y) => { const r = Math.hypot(x - xm, z) / 0.27; if (!e) return wuerfel(Math.floor(x * 80) + 57 * Math.floor(z * 80)) > 0.5 ? 0x9b9b9e : 0xa6a6a9; return r > 1.1 || a > 20 || F > 0.3 ? 0x7da356 : 0xb39c78; } });
      if (e && a >= 20) for (let j = 0; j < 14; j++) { const x = xm + (wuerfel(j) - 0.5) * 0.7, z = (wuerfel(j + 60) - 0.5) * 0.75; k.add(new THREE.ConeGeometry(0.014, 0.05, 9), m(0x3a7a3c), x, H(x, z) + 0.024, z); } if (!e) [[0.24, 0.33, 0.04], [-0.3, -0.33, 0.05], [0.3, -0.3, 0.03]].forEach(([x, z, r]) => { const t = k.add(new THREE.TorusGeometry(r, 0.006, 8, 28), m(0xb4b4b7), xm + x, H(xm + x, z), z); t.rotation.x = Math.PI / 2; });
      k.label(V(xm, y1 + 0.1, -0.4), T(e ? L3('Erde', '地球', 'Earth') : L3('Mond', '月球', 'Moon'))); }); return null;
  },
  frame(s, dt, r) { if (!r.im) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(), tm = 1.25; for (let i = 0; i < r.im.count; i++) { const t = (uhr * 0.55 + wuerfel(i) * tm) % tm, a = wuerfel(i + 400) * 2 * Math.PI, v = 0.28 + 0.24 * wuerfel(i + 800), x = 0.14 + v * t; O.position.set(Math.cos(a) * x, Math.max(r.y1 + 0.01, r.y1 + 0.95 * v / 0.5 * t - 0.8 * t * t), Math.sin(a) * x); O.scale.setScalar(0.006 + 0.009 * wuerfel(i + 77)); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = true; }
};
/** Earth crater after a million years: [depth, rim, share of the bowl that is filled] */
function form(a) { return [0.9, 0.32 * Math.exp(-a / 25), Math.min(1, 1 - Math.exp(-a / 22))]; }
window.Sims = window.Sims || {};
window.Sims.krater3d = makeSim({ modell });
