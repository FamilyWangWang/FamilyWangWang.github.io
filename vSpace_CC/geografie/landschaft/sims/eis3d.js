/* Melting ice and sea level – lesson D-C07, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'glas' (two tanks: floating ice, ice on a rock) | 'kueste' (which ice melts → coast under water)
   glas:   schmelze 0…100 % step 25; level left stays 20.0 cm, right 20 + 5·schmelze/100 cm      seen 's:<schmelze>'
   kueste: quelle in QU (rise in m)                                          seen 'q:<quelle>'
   Registers window.Sims.eis3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const QU = { heute: [0, L3('heute', '今天', 'today')], meereis: [0, L3('Meereis am Nordpol', '北极海冰', 'sea ice at the North Pole')], gletscher: [0.3, L3('alle Gebirgsgletscher', '所有高山冰川', 'all mountain glaciers')], groenland: [7, L3('Eisschild von Grönland', '格陵兰冰盖', 'Greenland ice sheet')], antarktis: [58, L3('Eisschild der Antarktis', '南极冰盖', 'Antarctic ice sheet')] };
export const rechts = s => 20 + 5 * s / 100; const w = x => s => s.teil === x;
const modell = {
  cam: [V(0.25, 1.2, 2.0), V(0, 0.32, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'glas', schmelze: 0, quelle: 'heute' },
  ctl: {
    schmelze: { t: 'sl', min: 0, max: 100, step: 25, fmt: v => v + ' %', label: L3('geschmolzenes Eis', '已融化的冰', 'melted ice'), vis: w('glas') },
    quelle: { t: 'seg', many: true, label: L3('Was schmilzt ganz?', '哪里的冰全部融化？', 'What melts completely?'), opts: Object.keys(QU).map(x => [x, QU[x][1]]), vis: w('kueste') }
  },
  see: s => (s.hide ? [] : s.teil === 'glas' ? ['s:' + s.schmelze] : ['q:' + s.quelle]),
  ro: s => (s.teil === 'glas' ? fill(L3('Wasserstand links: 20 cm · rechts: {r} cm', '左边水位：20 cm · 右边：{r} cm', 'water level on the left: 20 cm · on the right: {r} cm'), { r: nz(rechts(s.schmelze), 2) }) : T(QU[s.quelle][1]) + fill(L3(': Meer {h} m höher', '：海面升高 {h} m', ': sea {h} m higher'), { h: nz(QU[s.quelle][0], 1) })),
  draw(s, g) {
    if (s.teil === 'glas') { const A = g.axes({ x0: 0, x1: 100, y0: 18, y1: 26, xs: [0, 25, 50, 75, 100], ys: [18, 20, 22, 24, 26], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Wasserstand in cm', '水位（cm）', 'Water level in cm')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('geschmolzen in %', '已融化（%）', 'melted in %')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 's').forEach(x => { const v = +x.slice(2); A.dot(v, 20, COL.blue, 3.5); A.dot(v, rechts(v), COL.red, 3.5); }); g.tx(46, 26, T(L3('blau: schwimmendes Eis', '蓝：漂浮的冰', 'blue: floating ice')), 8.5, 'start', COL.blue, 700); g.tx(326, 26, T(L3('rot: Eis auf Fels', '红：岩石上的冰', 'red: ice on rock')), 8.5, 'end', COL.red, 700); return; }
    g.tx(170, 14, T(L3('Anstieg des Meeres, wenn das Eis ganz schmilzt', '冰全部融化时海面的上升', 'Rise of the sea if the ice melts completely')), 9.5, 'middle', 'var(--text)', 700); ['meereis', 'gletscher', 'groenland', 'antarktis'].forEach((q, i) => { const y = 32 + i * 34, k = !s.hide && s.seen.includes('q:' + q), h = QU[q][0]; g.tx(18, y + 5, T(QU[q][1]), 9, 'start', 'var(--text)', q === s.quelle ? 700 : 500); g.line(18, y + 24, 322, y + 24, 'stroke:var(--line)'); if (k) { g.rect(18, y + 10, h * 4.4, 13, 'fill:' + COL.blue); g.tx(24 + h * 4.4, y + 21, nz(h, 1) + ' m', 9.5, 'start', 'var(--text)', 700); } else g.tx(24, y + 21, '?', 11, 'start'); });
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o)), W = wuerfel;
    if (s.teil === 'glas') {
      const f = s.hide ? 0 : s.schmelze / 100, B = 0.32, eis = o => m(0xe6f4fc, { roughness: 0.2, transparent: true, opacity: 0.92 }), c = Math.cbrt(1 - f); [-0.43, 0.43].forEach((x, i) => {
        const h = (i ? rechts(f * 100) : 20) * 0.0165; k.box(2 * B, 0.012, 2 * B * 0.8, m(0x8aa0ad), x, 0.006, 0); if (i) { const r = k.add(new THREE.CylinderGeometry(0.16, 0.24, 0.42, 9), m(0x8d857a), x, 0.222, 0); r.rotation.y = 0.4; } k.box(2 * B - 0.012, h, 1.6 * B - 0.012, k.glass(0x2f78bd, 0.55), x, 0.012 + h / 2, 0); [[-B, 0, 0.006, 1.6 * B], [B, 0, 0.006, 1.6 * B], [0, -0.8 * B, 2 * B, 0.006], [0, 0.8 * B, 2 * B, 0.006]].forEach(([dx, dz, a, b]) => { const g = k.box(a, 0.56, b, k.glass(0xcfe6f2, 0.22), x + dx, 0.29, dz); g.castShadow = false; });
        if (c > 0.02) { const e = 0.24 * c; if (i) k.box(e, e, e, eis(), x, 0.432 + e / 2, 0); else k.box(e, e, e, eis(), x, 0.012 + h - 0.9 * e + e / 2, 0); } k.rod(V(x - B, 0.012 + 20 * 0.0165, 0.8 * B + 0.004), V(x + B, 0.012 + 20 * 0.0165, 0.8 * B + 0.004), 0.0035, 0xc0392b); });
      k.label(V(-0.43, 0.6, 0), T(L3('Eis schwimmt', '冰漂在水上', 'ice floats'))); k.label(V(0.43, 0.74, 0), T(L3('Eis liegt auf Fels', '冰在岩石上', 'ice lies on rock'))); return null;
    }
    const M = 0.0062, y0 = 0.14, h = s.hide ? 0 : QU[s.quelle][0], Hm = (x, z) => { const q = x + 0.05 * Math.sin(z * 7), a = q < -0.5 ? (q + 0.5) * 60 : q < 0.25 ? (q + 0.5) * 11 : 8.2 + 95 * ((q - 0.25) / 0.6) ** 1.3; return a + (q > 0.25 ? 6 * Math.sin(x * 14) * Math.sin(z * 9) * Math.min(1, (q - 0.25) * 4) : 0); }, H = (x, z) => Math.max(0.03, y0 + M * Hm(x, z));
    relief(k, { x0: -0.85, x1: 0.85, z0: -0.45, z1: 0.45, nx: 180, nz: 80, H, y0: 0.02, side: 0x9a7b58, color: (x, z, y) => { const a = Hm(x, z); return a < 1 ? 0xe2d2a0 : a < 30 ? 0x8fb564 : 0x5f8f4c; } }); const yw = y0 + M * h + 0.001; block(k, () => yw, x => Math.min(yw, H(x, 0.45)), -0.85, 0.84, 0.45, 0.453, k.glass(0x2f78bd, 0.6), 160); const wa = k.box(1.698, 0.002, 0.898, k.glass(0x2f78bd, 0.66), 0, yw, 0); wa.castShadow = false;
    let n = 0; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) { const x = -0.38 + i * 0.1 + 0.03 * W(n), z = -0.34 + j * 0.16 + 0.03 * W(n + 40); n++; const y = H(x, z); k.box(0.045, 0.05, 0.04, [0xe8d9bc, 0xd8d2c4, 0xe3c7a8][n % 3], x, y + 0.022, z); const r = k.add(new THREE.ConeGeometry(0.036, 0.028, 4), m(0xa8492c), x, y + 0.06, z); r.rotation.y = Math.PI / 4; } const kx = -0.03, kz = 0.05, ky = H(kx, kz); k.box(0.06, 0.24, 0.06, 0xcdbfa6, kx, ky + 0.12, kz); const sp = k.add(new THREE.ConeGeometry(0.045, 0.16, 4), m(0x4f6b5a), kx, ky + 0.32, kz); sp.rotation.y = Math.PI / 4; k.label(V(kx, ky + 0.41, kz), T(L3('Kirchturm, 65 m', '教堂塔楼，65 m', 'church tower, 65 m')));
    k.label(V(0.7, H(0.7, 0.2) + 0.02, 0.2), T(L3('Hügel', '山丘', 'hills'))); k.label(V(-0.7, 0.17, 0.3), T(L3('Meer', '海', 'sea'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.eis3d = makeSim({ modell });
