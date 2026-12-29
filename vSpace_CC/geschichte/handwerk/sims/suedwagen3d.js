/* South-pointing chariot – lesson HT-B04, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'kurve' (g angle turned to the left 0…360°) | 'raeder' (R radius of the bend 3…10 m, quarter turn) | 'fehler' (p '0' | '0.1' | '1' per cent, weg 0…1000 m)
   seen 'k:<g>' · 'r:<R>' · 'f:<p>:<weg>'
   South is +z (towards the viewer). numbers from geschichte/shared/zahlen.js. Registers window.Sims.suedwagen3d(init). */
import { T, L3, V, THREE, COL, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { gruppe, speichenrad } from '../../shared/figuren.js';
const w = x => s => s.teil === x, ROT = 0x9a3524, HOLZ = 0xa8713c, SP = Z.WAGEN.spur;
/** chariot driving towards +x at the origin, axle at height r; returns { wagen, figur } (figure pointing to +z) */
function wagen(k, z = 1) {
  const r = 0.19 * z, b = 0.2 * z, o = []; [-1, 1].forEach(q => { const R = speichenrad(k, r, 0.03 * z, ROT, 12, 0.14); R.position.set(0, r, q * b); o.push(R); }); const ax = k.cyl(0.012 * z, 2 * b, 0x5b4630, 0, r, 0, 12); ax.rotation.x = Math.PI / 2; o.push(ax);
  o.push(k.box(0.36 * z, 0.02 * z, 0.3 * z, HOLZ, 0, r + 0.07 * z, 0)); [-1, 1].forEach(q => { o.push(k.box(0.36 * z, 0.05 * z, 0.01 * z, ROT, 0, r + 0.105 * z, q * 0.145 * z)); o.push(k.rod(V(0.15 * z, r + 0.05 * z, q * 0.08 * z), V(0.52 * z, r - 0.01 * z, q * 0.08 * z), 0.008 * z, HOLZ)); });
  [-1, 1].forEach(q => { const g = k.cyl(0.075 * z, 0.014 * z, 0xc9a24a, 0, r, q * 0.12 * z, 24); g.rotation.x = Math.PI / 2; o.push(g); }); const g = k.cyl(0.085 * z, 0.014 * z, 0xc9a24a, 0, r + 0.045 * z, 0, 28); o.push(g);
  const f = r + 0.08 * z, F = [k.cyl(0.008 * z, 0.08 * z, 0x5b4630, 0, f + 0.0, 0, 10), k.add(new THREE.ConeGeometry(0.055 * z, 0.19 * z, 20), 0x2f6fae, 0, f + 0.1 * z, 0), k.ball(0.032 * z, 0xd9a987, 0, f + 0.215 * z, 0), k.box(0.05 * z, 0.018 * z, 0.05 * z, 0x2a2420, 0, f + 0.245 * z, 0), k.rod(V(0, f + 0.155 * z, 0.01 * z), V(0, f + 0.165 * z, 0.19 * z), 0.013 * z, 0x2f6fae), k.ball(0.016 * z, 0xd9a987, 0, f + 0.166 * z, 0.2 * z)];
  const W = gruppe(k, o), G = gruppe(k, F); const all = new THREE.Group(); all.add(W); all.add(G); k.dyn.add(all); return { all, wagen: W, figur: G };
}
const sued = (k, x = -0.95) => { k.arrow(V(x, 0.02, 0.05), V(x, 0.02, 0.55), 0.014, 0xc44832); k.label(V(x, 0.04, 0.6), T(L3('Süden', '南', 'South'))); };
const modell = {
  cam: [V(0.7, 1.35, 2.0), V(0, 0.12, 0)], schem: s => (s.teil === 'fehler' ? L3('Fahrt geradeaus, von oben', '直行，俯视图', 'Driving straight on, from above') : L3('Von oben', '俯视图', 'From above')),
  init: { teil: 'kurve', g: 0, R: 3, p: '0', weg: 0 },
  ctl: { g: { t: 'sl', min: 0, max: 360, step: 30, fmt: v => nz(v) + '°', label: L3('Der Wagen dreht nach links um', '车向左转过', 'The chariot turns left by'), vis: w('kurve') }, R: { t: 'sl', min: 3, max: 10, step: 1, fmt: v => nz(v) + ' m', label: L3('Radius der Kurve', '弯道半径', 'Radius of the bend'), vis: w('raeder') }, p: { t: 'seg', label: L3('Ein Rad ist zu groß um', '一个轮子大了', 'One wheel is too large by'), opts: [['0', '0 %'], ['0.1', L3('0,1 %', '0.1 %', '0.1%')], ['1', '1 %']], vis: w('fehler') }, weg: { t: 'sl', min: 0, max: 1000, step: 100, fmt: v => nz(v) + ' m', label: L3('Gefahrene Strecke', '行驶距离', 'Distance driven'), vis: w('fehler') } },
  see: s => (s.hide ? [] : s.teil === 'kurve' ? ['k:' + s.g] : s.teil === 'raeder' ? ['r:' + s.R] : [`f:${s.p}:${s.weg}`]),
  ro(s) {
    if (s.teil === 'kurve') return fill(L3('Der Wagen hat sich um {g}° gedreht. Die Figur zeigt weiter nach Süden.', '车转了 {g}°。木人仍然指着南方。', 'The chariot has turned by {g}°. The figure still points south.'), { g: s.g });
    if (s.teil === 'raeder') { const a = Z.wegAussen(s.R, 90), i = Z.wegInnen(s.R, 90); return fill(L3('Äußeres Rad {a} m, inneres Rad {i} m. Unterschied: {d} m.', '外轮 {a} m，内轮 {i} m。相差 {d} m。', 'Outer wheel {a} m, inner wheel {i} m. Difference: {d} m.'), { a: nz(a, 2), i: nz(i, 2), d: nz(a - i, 2) }); }
    return fill(L3('Nach {s} m geradeaus zeigt die Figur {f}° falsch.', '直行 {s} m 后，木人偏了 {f}°。', 'After {s} m straight on the figure is wrong by {f}°.'), { s: s.weg, f: nz(Z.drift(s.weg, +s.p), 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    const pfeil = (x, y, a, l, c) => { const X = x + l * Math.sin(a), Y = y + l * Math.cos(a); g.line(x, y, X, Y, `stroke:${c};stroke-width:2.6`); g.poly([[X + 6 * Math.sin(a), Y + 6 * Math.cos(a)], [X + 4 * Math.cos(a), Y - 4 * Math.sin(a)], [X - 4 * Math.cos(a), Y + 4 * Math.sin(a)]], 'fill:' + c); };
    if (s.teil === 'kurve') { const a = s.g * Z.RAD, x = 170 + 55 * Math.sin(a), y = 90 + 55 * Math.cos(a); g.s.el('circle', { cx: 170, cy: 90, r: 55, style: 'fill:none;stroke:var(--line);stroke-width:14' }); const c = Math.cos(a), q = Math.sin(a), e = (u, v) => [x + u * c + v * q, y - u * q + v * c]; g.poly([e(-14, -9), e(12, -9), e(20, 0), e(12, 9), e(-14, 9)], 'fill:#a8713c'); pfeil(x, y, 0, 22, COL.blue); pfeil(24, 60, 0, 40, COL.red); g.tx(24, 122, T(L3('Süden', '南', 'South')), 10, 'middle', COL.red, 700); return; }
    if (s.teil === 'raeder') { const m = 13, cx = 90, cy = 160, bog = (R, c) => { const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI / 2; p.push([cx + R * m * Math.cos(a), cy - R * m * Math.sin(a)]); } g.path(p, `stroke:${c};stroke-width:3`); }; bog(s.R + 1, COL.red); bog(s.R - 1, COL.blue); g.tx(326, 20, nz(Z.wegAussen(s.R, 90), 2) + ' m', 11, 'end', COL.red, 700); g.tx(326, 36, nz(Z.wegInnen(s.R, 90), 2) + ' m', 11, 'end', COL.blue, 700); g.tx(326, 56, '= ' + nz(SP * Math.PI / 2, 2) + ' m', 12, 'end', 'var(--text)', 700); g.line(270, 41, 326, 41, 'stroke:var(--text)'); return; }
    g.line(20, 60, 320, 60, 'stroke:var(--line);stroke-width:12'); for (let q = 0; q <= s.weg; q += 100) pfeil(26 + q * 0.28, 60, Z.drift(q, +s.p) * Z.RAD, 24, COL.blue); g.tx(26, 130, '0 m', 9); g.tx(306, 130, '1000 m', 9); g.tx(170, 164, T(L3('Pfeil: Richtung der Figur, sollte nach unten zeigen', '箭头：木人所指方向，应当朝下', 'arrow: direction of the figure, should point down')), 9);
  },
  build(s, k) {
    k.box(2.4, 0.02, 1.7, 0xb9b08a, 0, -0.01, 0); sued(k, -1.0);
    if (s.teil === 'kurve') { const a = (s.hide ? 0 : s.g) * Z.RAD, r = 0.5, sp = 0.2; [-1, 1].forEach(q => { const t = k.add(new THREE.TorusGeometry(r + q * sp, 0.008, 6, 80), 0x8a7c58, 0.05, 0.003, 0); t.rotation.x = Math.PI / 2; }); const W = wagen(k), x = 0.05 + r * Math.sin(a), z = r * Math.cos(a); W.all.position.set(x, 0, z); W.wagen.rotation.y = a; k.label(V(x, 0.55, z), T(L3('zeigt nach Süden', '指向南方', 'points south'))); return; }
    if (s.teil === 'raeder') { const m = 0.1, R = s.hide ? 6 : s.R, cx = -0.55, cz = 0.62, bog = (q, c) => { const p = []; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI / 2; p.push(V(cx + q * m * Math.cos(a), 0.008, cz - q * m * Math.sin(a))); } k.tube(p, 0.01, c); }; bog(R + SP / 2, 0xc44832); bog(R - SP / 2, 0x2f6fae); const a = Math.PI / 4, W = wagen(k, 0.5), x = cx + R * m * Math.cos(a), z = cz - R * m * Math.sin(a); W.all.position.set(x, 0, z); W.wagen.rotation.y = a + Math.PI / 2; if (!s.hide) { k.label(V(cx + (R + 1) * m, 0.02, cz + 0.05), nz(Z.wegAussen(R, 90), 2) + ' m'); k.label(V(cx + 0.02, 0.02, cz - (R - 1) * m + 0.06), nz(Z.wegInnen(R, 90), 2) + ' m'); } return; }
    k.box(2.0, 0.006, 0.34, 0xa89d74, 0.15, 0.003, 0); const q = s.hide ? 0 : s.weg, W = wagen(k, 0.9); W.all.position.set(-0.72 + q * 0.0016, 0, 0); W.figur.rotation.y = s.hide ? 0 : Z.drift(q, +s.p) * Z.RAD; if (!s.hide) k.label(V(-0.72 + q * 0.0016, 0.52, 0), fill(L3('{f}° falsch', '偏 {f}°', '{f}° wrong'), { f: nz(Z.drift(q, +s.p), 0) })); k.label(V(0.88, 0.02, 0.24), '1000 m');
  }
};
window.Sims = window.Sims || {};
window.Sims.suedwagen3d = makeSim({ modell });
