/* Trade winds and the tropical rain belt – lesson D-C03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'zelle' (section 30° S … 30° N, air circulates) | 'jahr' (globe, the rain belt follows the Sun)
   zelle: ort 0 | 15 | 30 (degrees)                                        seen 'o:<ort>'
   jahr:  monat 1…12, stadt 'kisangani' | 'kano' | 'lusaka'; belt centre mitte(m) = −10° (January) … +10° (July);
          rain regen(lat, m) = 250·exp(−((lat − mitte)/10)²) mm             seen 'm:<stadt>:<monat>'
   Registers window.Sims.passat3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { wuerfel } from '../../shared/relief.js';
import { karte, kugel, ort3, ring } from '../../shared/welt.js';
export const STADT = { kisangani: [0, 25, L3('Kisangani, 0°', '基桑加尼，0°', 'Kisangani, 0°')], kano: [12, 8.5, L3('Kano, 12° Nord', '卡诺，北纬 12°', 'Kano, 12° north')], lusaka: [-15, 28, L3('Lusaka, 15° Süd', '卢萨卡，南纬 15°', 'Lusaka, 15° south')] };
export const mitte = m => -10 * Math.cos(2 * Math.PI * (m - 1) / 12), regen = (lat, m) => 250 * Math.exp(-(((lat - mitte(m)) / 10) ** 2));
export const MON = L3('Januar Februar März April Mai Juni Juli August September Oktober November Dezember', '1月 2月 3月 4月 5月 6月 7月 8月 9月 10月 11月 12月', 'January February March April May June July August September October November December'), mon = m => T(MON).split(' ')[m - 1], kurz = m => (T(MON)[0] === '1' ? String(m) : mon(m)[0]);
const w = x => s => s.teil === x, rd = x => Math.round(x / 10) * 10, OR = { 0: L3('Am Äquator: Luft steigt auf, kühlt ab, es regnet stark.', '赤道：空气上升、变冷，雨很多。', 'At the equator: air rises and cools, it rains heavily.'), 15: L3('Bei 15°: Unten weht der Passat zum Äquator, oben strömt Luft zurück.', '15°：下面信风吹向赤道，高空空气流回去。', 'At 15°: below, the trade wind blows to the equator; above, air flows back.'), 30: L3('Bei 30°: Luft sinkt ab und wird wärmer, Wolken lösen sich auf: Wüste.', '30°：空气下沉、变暖，云消散：沙漠。', 'At 30°: air sinks and gets warmer, clouds dissolve: desert.') };
let uhr = 0; const XB = b => b / 30 * 0.72;
const zelle = u => { const U = [[0.02, 0.2], [0.02, 0.72], [0.1, 0.8], [0.64, 0.8], [0.72, 0.72], [0.72, 0.2], [0.64, 0.13], [0.1, 0.13]], n = U.length, q = u * n, i = Math.floor(q) % n, f = q - Math.floor(q), a = U[i], b = U[(i + 1) % n]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
const modell = {
  cam: [V(0.2, 1.25, 2.35), V(0, 0.5, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'zelle', ort: 15, monat: 1, stadt: 'kano' },
  ctl: {
    ort: { t: 'seg', label: L3('Ort', '地点', 'Place'), opts: [[0, L3('Äquator', '赤道', 'equator')], [15, L3('15° Breite', '纬度 15°', '15° latitude')], [30, L3('30° Breite', '纬度 30°', '30° latitude')]], vis: w('zelle') },
    stadt: { t: 'seg', many: true, label: L3('Stadt', '城市', 'City'), opts: Object.keys(STADT).map(x => [x, STADT[x][2]]), vis: w('jahr') },
    monat: { t: 'sl', min: 1, max: 12, step: 1, fmt: mon, label: L3('Monat', '月份', 'Month'), vis: w('jahr') }
  },
  see: s => (s.hide ? [] : s.teil === 'zelle' ? ['o:' + s.ort] : [`m:${s.stadt}:${s.monat}`]),
  ro: s => (s.teil === 'zelle' ? T(OR[s.ort]) : fill(L3('{m}: Mitte des Regengürtels bei {b} · {o}: etwa {r} mm Regen', '{m}：雨带中心在{b} · {o}：约 {r} mm 雨', '{m}: centre of the rain belt at {b} · {o}: about {r} mm of rain'), { m: mon(s.monat), b: breite(mitte(s.monat)), o: T(STADT[s.stadt][2]), r: sg(rd(regen(STADT[s.stadt][0], s.monat))) })),
  draw(s, g) {
    if (s.teil === 'zelle') { const X = b => 170 + b * 4.7; g.tx(170, 14, T(L3('Regen im Jahr nach Breite (vereinfacht)', '不同纬度的年降水量（简化）', 'Rain per year by latitude (simplified)')), 9.5, 'middle', 'var(--text)', 700); g.line(24, 150, 316, 150, 'stroke:var(--text)'); [-30, -15, 0, 15, 30].forEach(b => { const k = !s.hide && s.seen.includes('o:' + Math.abs(b)), h = { 0: 100, 15: 45, 30: 4 }[Math.abs(b)]; if (k) g.rect(X(b) - 13, 150 - h, 26, h, 'fill:' + COL.blue); else g.tx(X(b), 142, '?', 12); g.tx(X(b), 163, breite(b), 8.5, 'middle', 'var(--text)', Math.abs(b) === s.ort ? 700 : 500); }); return; }
    const A = g.axes({ x0: 0.5, x1: 12.5, y0: 0, y1: 260, xs: [], ys: [0, 50, 100, 150, 200, 250], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(STADT[s.stadt][2]) + T(L3(': Regen in mm', '：降水（mm）', ': rain in mm')), 9.5, 'middle', 'var(--text)', 700); for (let m = 1; m <= 12; m++) { g.tx(A.X(m), 158, kurz(m), 8.5, 'middle', 'var(--text)', m === s.monat ? 700 : 500); const k = !s.hide && s.seen.includes(`m:${s.stadt}:${m}`), y = A.Y(regen(STADT[s.stadt][0], m)); if (k) g.rect(A.X(m) - 9, y, 18, 146 - y, `fill:${m === s.monat ? COL.red : COL.blue}`); }
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o));
    if (s.teil === 'zelle') {
      const F = [[-34, -22, 0xe3c98a], [-22, -10, 0xc2b765], [-10, 10, 0x3f8a48], [10, 22, 0xc2b765], [22, 34, 0xe3c98a]], Z = 0.3; F.forEach(([a, b, c]) => k.box(XB(b) - XB(a), 0.08, 2 * Z, m(c), XB((a + b) / 2), 0.04, 0));
      for (let i = 0; i < 46; i++) { const x = (wuerfel(i) - 0.5) * 2 * XB(9.5), z = (wuerfel(i + 60) - 0.5) * 0.54; k.cyl(0.005, 0.04, 0x6b4a2c, x, 0.1, z); k.ball(0.022, m(0x2f7a3c), x, 0.13, z); } for (let i = 0; i < 12; i++) { const x = (i % 2 ? 1 : -1) * (XB(11) + 0.26 * wuerfel(i)), z = (wuerfel(i + 30) - 0.5) * 0.5; k.cyl(0.004, 0.05, 0x6b4a2c, x, 0.1, z); k.cyl(0.026, 0.01, m(0x6f9440), x, 0.13, z); } for (let i = 0; i < 6; i++) { const q = k.add(new THREE.ConeGeometry(0.06, 0.035, 18), m(0xdcbc72), (i % 2 ? 1 : -1) * (XB(26) + 0.1 * wuerfel(i)), 0.095, (wuerfel(i + 8) - 0.5) * 0.45); q.scale.z = 1.5; }
      [[-30, '30° S'], [0, L3('Äquator', '赤道', 'equator')], [30, '30° N']].forEach(([b, t]) => k.label(V(XB(b), 0.015, Z), typeof t === 'string' ? (T(L3('d', 'z', 'e')) === 'z' ? (b < 0 ? '南纬 30°' : '北纬 30°') : t) : T(t)));
      if (s.hide) return null; for (let i = 0; i < 26; i++) { const o = k.ball(0.05 + 0.035 * wuerfel(i), m(0xf2f5f8, { transparent: true, opacity: 0.9 }), (wuerfel(i + 9) - 0.5) * 0.26, 0.5 + 0.24 * wuerfel(i + 20), (wuerfel(i + 40) - 0.5) * 0.4); o.castShadow = false; }
      [-1, 1].forEach(d => { const a = (x1, y1, x2, y2, c) => k.arrow(V(d * x1, y1, Z), V(d * x2, y2, Z), 0.009, c); a(0.56, 0.15, 0.2, 0.15, 0xc44832); a(0.2, 0.86, 0.56, 0.86, 0x3f7fb5); a(0.74, 0.68, 0.74, 0.3, 0x3f7fb5); a(0.05, 0.22, 0.05, 0.42, 0xc44832); }); k.label(V(0.38, 0.17, Z), T(L3('Passat', '信风', 'trade wind'))); k.label(V(-0.38, 0.17, Z), T(L3('Passat', '信风', 'trade wind')));
      const x = XB(s.ort); k.rod(V(x, 0.08, 0.2), V(x, 0.2, 0.2), 0.006, 0xc0392b); k.ball(0.02, 0xc0392b, x, 0.21, 0.2); const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 8, 6), m(0xffffff), 90), dr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.03, 5), m(0x2f6fae), 70); [im, dr].forEach(q => { q.frustumCulled = false; k.dyn.add(q); }); return { im, dr };
    }
    const Y = 0.62, R = 0.58, L0 = 18, b = s.hide ? 0 : mitte(s.monat), sonne = 23.4 * Math.sin(2 * Math.PI * (s.monat - 3.2) / 12), tex = karte((g, X, Yy) => { if (!s.hide) { g.fillStyle = 'rgba(38,92,170,.42)'; g.fillRect(0, Yy(b + 8), 1024, Yy(b - 8) - Yy(b + 8)); } }); kugel(k, R, L0, tex, Y); ring(k, R * 1.004, 0, L0, 0.003, m(0x333333), Y); k.label(ort3(R, 0, L0 - 62, L0, Y), T(L3('Äquator', '赤道', 'equator')));
    if (!s.hide) { for (let i = 0; i < 60; i++) { const p = ort3(R + 0.03 + 0.012 * wuerfel(i), b + 9 * (wuerfel(i + 70) - 0.5), i * 6 + 5 * wuerfel(i + 5), L0, Y), o = k.ball(0.022 + 0.014 * wuerfel(i + 30), m(0xf4f7fa), p.x, p.y, p.z); o.castShadow = false; } [-40, 0, 40].forEach(d => [1, -1].forEach(v => { const a = ort3(R + 0.03, b + v * 24, L0 + d + 9, L0, Y), e = ort3(R + 0.03, b + v * 12, L0 + d - 3, L0, Y); k.arrow(a, e, 0.007, 0xc44832); })); const p = ort3(R + 0.62, sonne, L0 + 62, L0, Y), q = ort3(R + 0.06, sonne, L0 + 62, L0, Y); k.arrow(p, q, 0.012, 0xf0b429); const so = k.ball(0.07, new THREE.MeshStandardMaterial({ color: 0xffc83d, emissive: 0xffb020, emissiveIntensity: 0.9 }), p.x, p.y, p.z); so.castShadow = false; }
    Object.keys(STADT).forEach(x => { const [la, lo, n] = STADT[x], p = ort3(R + 0.005, la, lo, L0, Y); k.ball(x === s.stadt ? 0.018 : 0.011, 0xc0392b, p.x, p.y, p.z); if (x === s.stadt) k.label(ort3(R + 0.02, la, lo, L0, Y), T(n).split(/[,，]/)[0]); }); k.cyl(0.02, 0.06, 0x7a5a3a, 0, 0.03, 0); k.cyl(0.24, 0.02, 0x7a5a3a, 0, 0.01, 0); return null;
  },
  frame(s, dt, r) { if (!r.im) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); for (let i = 0; i < 90; i++) { const [x, y] = zelle((uhr * 0.035 + wuerfel(i)) % 1); O.position.set((i % 2 ? 1 : -1) * (x + 0.03 * (wuerfel(i + 7) - 0.5)), y + 0.03 * (wuerfel(i + 17) - 0.5), (wuerfel(i + 27) - 0.5) * 0.5); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } for (let i = 0; i < 70; i++) { O.position.set((wuerfel(i) - 0.5) * 0.3, 0.5 - 0.38 * ((uhr * 0.9 + wuerfel(i + 3)) % 1), (wuerfel(i + 33) - 0.5) * 0.45); O.updateMatrix(); r.dr.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = r.dr.instanceMatrix.needsUpdate = true; }
};
const breite = b => { const a = nz(Math.abs(b), 0); return Math.round(b) === 0 ? '0°' : fill(b > 0 ? L3('{a}° N', '北纬 {a}°', '{a}° N') : L3('{a}° S', '南纬 {a}°', '{a}° S'), { a }); };
window.Sims = window.Sims || {};
window.Sims.passat3d = makeSim({ modell });
