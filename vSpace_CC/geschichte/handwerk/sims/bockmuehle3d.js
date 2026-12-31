/* The post mill – lesson HT-B09, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'drehen' (m direction of the mill 0…180° step 15, the wind comes from 120°) | 'steert' (r 2…8 m) | 'rad' (n bars of the pinion '24' '18' '12' '9' '6') | 'segel' (v 4…16 m/s step 2, tuch 'voll' | 'halb' | 'leer')
   seen 'm:<m>' · 'r:<r>' · 'n:<n>' · 'v:<v>:<tuch>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.bockmuehle3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, gruppe } from '../../shared/figuren.js';
const w = x => s => s.teil === x, PI = Math.PI, HOLZ = 0x8a6238, DUNKEL = 0x5f4227, WIND = 120;
const TUCH = { voll: L3('ganz bespannt', '全部挂满', 'fully covered'), halb: L3('halb bespannt', '挂一半', 'half covered'), leer: L3('ohne Tuch', '不挂布', 'without cloth') };
const URT = [L3('Zu schwach: Der Stein bleibt stehen.', '太弱：磨石转不动。', 'Too weak: the stone stands still.'), L3('Gut zum Mahlen.', '适合磨面。', 'Good for grinding.'), L3('Zu stark: Tuch wegnehmen oder bremsen!', '太强：快收布或刹车！', 'Too strong: take off cloth or brake!')];
/** four sails in the y-z plane, turning about x */
function fluegel(k, R, tuch) {
  const o = []; for (let i = 0; i < 4; i++) {
    const A = new THREE.Group(), put = (...a) => { const b = k.box(...a); A.add(b); return b; }; put(0.022, R, 0.03, DUNKEL, 0, R / 2, 0);
    for (let j = 0; j < 9; j++) put(0.008, 0.008, 0.15, HOLZ, 0, R * (0.24 + j * 0.092), 0.075); put(0.008, R * 0.76, 0.008, HOLZ, 0, R * 0.61, 0.15);
    const h = { voll: 0.76, halb: 0.38, leer: 0 }[tuch]; if (h) put(0.005, R * h, 0.135, 0xefe6d0, 0.01, R * (0.23 + h / 2), 0.08);
    A.rotation.x = i * PI / 2; o.push(A);
  }
  const n = k.cyl(0.04, 0.1, DUNKEL, 0, 0, 0, 12); n.rotation.z = PI / 2; o.push(n); return gruppe(k, o);
}
const modell = {
  cam: [V(0.75, 1.2, 3.75), V(0, 0.76, 0)], schem: s => ({ drehen: L3('Die Mühle von oben', '从上往下看风车', 'The mill from above'), steert: L3('Kraft am Balken', '推杆需要的力', 'Force at the beam'), rad: L3('Vom Flügel zum Stein', '从风叶到磨石', 'From the sail to the stone'), segel: L3('Leistung bei jedem Wind', '不同风速下的功率', 'Power in every wind') })[s.teil],
  init: { teil: 'drehen', m: 30, r: 2, n: '24', v: 6, tuch: 'voll' },
  ctl: {
    m: { t: 'sl', min: 0, max: 180, step: 15, fmt: v => v + '°', label: L3('Richtung der Mühle', '风车的朝向', 'Direction of the mill'), vis: w('drehen') },
    r: { t: 'sl', min: 2, max: 8, step: 1, fmt: v => v + ' m', label: L3('Abstand vom Hausbaum', '离中心柱的距离', 'Distance from the post'), vis: w('steert') },
    n: { t: 'seg', label: L3('Stäbe am kleinen Rad', '小轮的齿棒数', 'Bars of the small wheel'), opts: ['24', '18', '12', '9', '6'].map(x => [x, L3(x, x, x)]), vis: w('rad') },
    v: { t: 'sl', min: 4, max: 16, step: 2, fmt: v => v + ' m/s', label: L3('Wind', '风速', 'Wind'), vis: w('segel') },
    tuch: { t: 'seg', label: L3('Segeltuch auf den Flügeln', '风叶上的帆布', 'Cloth on the sails'), opts: Object.entries(TUCH), vis: w('segel') }
  },
  see: s => (s.hide ? [] : s.teil === 'drehen' ? ['m:' + s.m] : s.teil === 'steert' ? ['r:' + s.r] : s.teil === 'rad' ? ['n:' + s.n] : [`v:${s.v}:${s.tuch}`]),
  ro(s) {
    if (s.teil === 'drehen') return fill(L3('Der Wind kommt aus {w}°. Abweichung: {d}°. Von der möglichen Leistung bleiben {p} % (Modell).', '风从 {w}° 方向吹来，偏差 {d}°。可用功率剩下 {p} %（模型）。', 'The wind comes from {w}°. Deviation: {d}°. {p} % of the possible power is left (model).'), { w: WIND, d: Math.abs(s.m - WIND), p: nz(100 * Z.windAnteil(s.m - WIND), 0) });
    if (s.teil === 'steert') return fill(L3('In {r} m Abstand braucht man {f} N (Modell).', '在 {r} m 处需要 {f} N（模型）。', 'At a distance of {r} m you need {f} N (model).'), { r: s.r, f: nz(Z.steertKraft(s.r), 0) });
    if (s.teil === 'rad') return fill(L3('72 Kämme treiben {n} Stäbe. Flügel: 15 Umdrehungen pro Minute, Mahlstein: {u}.', '72 个木齿带动 {n} 根齿棒。风叶每分钟 15 转，磨石每分钟 {u} 转。', '72 cogs drive {n} bars. Sails: 15 turns per minute, millstone: {u}.'), { n: s.n, u: nz(Z.steinDreh(+s.n), 0) });
    const p = Z.muehleP(s.v, s.tuch); return fill(L3('{p} kW (Modell). {u}', '{p} kW（模型）。{u}', '{p} kW (model). {u}'), { p: nz(p, 1), u: T(URT[Z.muehleUrteil(p)]) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'drehen') {
      const c = [170, 92], P = (a, r, q = 0) => { const t = a * Z.RAD; return [c[0] + r * Math.cos(t) - q * Math.sin(t), c[1] + r * Math.sin(t) + q * Math.cos(t)]; }, L = (a, b, st) => g.line(...a, ...b, st);
      [-22, 0, 22].forEach(q => { const a = P(WIND, 76, q), b = P(WIND, 48, q); L(a, b, `stroke:${COL.blue};stroke-width:2.4`); const d = P(WIND, 48, q); g.poly([P(WIND, 42, q), P(WIND, 50, q - 4), P(WIND, 50, q + 4)], `fill:${COL.blue}`); });
      g.poly([P(s.m, 18, -15), P(s.m, 18, 15), P(s.m, -18, 15), P(s.m, -18, -15)], 'fill:#a97c4c;stroke:#5f4227'); L(P(s.m, 25, -38), P(s.m, 25, 38), 'stroke:#5f4227;stroke-width:4'); L(P(s.m, -18), P(s.m, -56), 'stroke:#5f4227;stroke-width:3'); g.dot(...c, '#2a2018', 4);
      g.tx(330, 24, T(L3('Wind', '风', 'wind')), 12, 'end', COL.blue, 700); g.tx(330, 40, WIND + '°', 12, 'end', COL.blue, 700); g.tx(10, 24, T(L3('Flügel', '风叶', 'sails')), 12, 'start', '#8a6238', 700); g.tx(10, 40, s.m + '°', 12, 'start', '#8a6238', 700); return;
    }
    if (s.teil === 'steert') { const a = g.axes({ x0: 0, x1: 9, y0: 0, y1: 1300, xs: [2, 4, 6, 8], ys: [0, 400, 800, 1200], xl: 'm', yl: 'N' }); a.area(() => 400, () => 0, 0, 9, `fill:${COL.green};opacity:.16`); a.fn(Z.steertKraft, COL.red, 2.6, 1.9, 9); a.dot(s.r, Z.steertKraft(s.r), Z.steertKraft(s.r) <= 400 ? COL.green : COL.red, 6); a.txt(0.2, 400, T(L3('schafft eine Person', '一个人推得动', 'one person can do it')), COL.green, 10, 'start', 0, 14); return; }
    if (s.teil === 'rad') { const f = 1.9, y = 88; g.s.el('circle', { cx: 100, cy: y, r: 72 * f / 2, style: 'fill:none;stroke:#8a6238;stroke-width:6' }); g.s.el('circle', { cx: 100 + 72 * f / 2 + s.n * f / 2 + 5, cy: y, r: s.n * f / 2, style: `fill:none;stroke:${COL.red};stroke-width:5` }); g.tx(100, y - 4, T(L3('72 Kämme', '72 个木齿', '72 cogs')), 12, 'middle', 'var(--text)', 700); g.tx(100, y + 14, '15 /min', 12, 'middle', 'var(--text)', 700); g.tx(334, y - 6, s.n + ' : 72', 12, 'end', COL.red, 700); g.tx(334, y + 12, nz(Z.steinDreh(+s.n), 0) + ' /min', 12, 'end', COL.red, 700); return; }
    const a = g.axes({ x0: 2, x1: 17, y0: 0, y1: 16, xs: [4, 6, 8, 10, 12, 14, 16], ys: [0, 2, 8, 12], xl: 'm/s', yl: 'kW' }); a.area(() => Z.MUEHLE.max, () => Z.MUEHLE.min, 2, 17, `fill:${COL.green};opacity:.18`); a.fn(v => Z.muehleP(v, s.tuch), COL.red, 2.6); const p = Z.muehleP(s.v, s.tuch); a.dot(s.v, Math.min(p, 16), Z.muehleUrteil(p) === 1 ? COL.green : COL.red, 6); if (p > 16) a.txt(s.v, 16, nz(p, 0) + ' kW ↑', COL.red, 11, s.v > 12 ? 'end' : 'start', s.v > 12 ? -8 : 8, 12);
  },
  build(s, k) {
    if (s.teil === 'rad') {
      const R = 0.5, n = +s.n, r = R * n / 72, X = 0.05, Y = 1.0; k.box(2.0, 0.04, 1.1, 0xb08a5a, 0, 0.0, 0);
      const W = k.rod(V(-0.95, Y, 0), V(0.35, Y, 0), 0.055, DUNKEL), fl = fluegel(k, 0.45, 'voll'); fl.position.set(-0.95, Y, 0);
      const o = [], ring = k.add(new THREE.TorusGeometry(R, 0.04, 10, 60), HOLZ, 0, 0, 0); ring.rotation.y = PI / 2; o.push(ring); for (let i = 0; i < 4; i++) o.push(k.rod(V(0, 0, 0), V(0, R * Math.cos(i * PI / 2), R * Math.sin(i * PI / 2)), 0.024, HOLZ)); for (let i = 0; i < 72; i++) { const a = i / 72 * 2 * PI, b = k.box(0.06, 0.03, 0.016, 0xd9b27c, 0.06, R * Math.cos(a), R * Math.sin(a)); b.rotation.x = a; b.castShadow = false; o.push(b); } const rot = k.box(0.09, 0.07, 0.07, 0xc44832, 0, R, 0); o.push(rot); const big = gruppe(k, o); big.position.set(X, Y, 0);
      const px = X + 0.08 + r, py = Y - R, q = []; [-0.09, 0.09].forEach(y => q.push(k.cyl(r + 0.02, 0.025, DUNKEL, 0, y, 0, 28))); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; q.push(k.cyl(0.009, 0.18, 0xd9b27c, r * Math.cos(a), 0, r * Math.sin(a), 8)); } q.push(k.cyl(0.02, 0.4, 0x4a4f55, 0, -0.2, 0, 12)); q.push(k.cyl(0.3, 0.09, 0xb7b2a6, 0, -0.32, 0, 40)); q.push(k.box(0.1, 0.02, 0.05, 0xc44832, 0.22, -0.27, 0)); const pin = gruppe(k, q); pin.position.set(px, py, 0); k.cyl(0.31, 0.09, 0x8e897d, px, 0.075, 0, 40);
      k.label(V(X - 0.42, Y + 0.34, 0), T(L3('Kammrad: 72 Kämme', '大齿轮：72 个木齿', 'brake wheel: 72 cogs'))); k.label(V(px + 0.32, py + 0.12, 0.1), s.hide ? '?' : T(L3('Stockrad: ' + n, '小齿轮：' + n, 'pinion: ' + n))); k.label(V(px + 0.2, 0.12, 0.42), T(L3('Mahlstein', '磨石', 'millstone'))); return { fl, big, pin, n };
    }
    k.cyl(1.35, 0.03, 0x93a468, 0, -0.015, 0, 48);
    // trestle: two crossed beams on stone blocks, four slanting struts, the post
    [0, 1].forEach(i => { const b = k.box(0.95, 0.045, 0.05, DUNKEL, 0, 0.08 + i * 0.045, 0); b.rotation.y = PI / 4 + i * PI / 2; }); for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, c = Math.cos(a), d = Math.sin(a); k.box(0.1, 0.06, 0.1, 0x9a958a, 0.43 * c, 0.03, 0.43 * d); k.rod(V(0.42 * c, 0.11, 0.42 * d), V(0.03 * c, 0.42, 0.03 * d), 0.022, DUNKEL); } k.cyl(0.035, 0.6, 0x3e2b18, 0, 0.4, 0, 16);
    const m = s.teil === 'drehen' ? s.m : 40, a = m * Z.RAD, tuch = s.teil === 'segel' ? s.tuch : 'voll', G = gruppe(k), put = o => (G.add(o), o);
    put(k.box(0.4, 0.5, 0.36, 0xa97c4c, 0, 0.7, 0)); for (let i = -3; i <= 3; i++) { [-1, 1].forEach(e => put(k.box(0.006, 0.5, 0.004, DUNKEL, i * 0.058, 0.7, e * 0.182))); }
    const sh = new THREE.Shape(); sh.moveTo(-0.21, 0); sh.lineTo(0.21, 0); sh.lineTo(0, 0.24); sh.closePath(); const d = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.46, bevelEnabled: false }), 0x6d4b30, 0, 0, 0); d.rotation.y = PI / 2; d.position.set(-0.23, 0.95, 0); put(d);
    const ax = k.rod(V(0, 0.93, 0), V(0.32, 0.93, 0), 0.03, DUNKEL); put(ax); const fl = fluegel(k, 0.72, tuch); fl.position.set(0.32, 0.93, 0); put(fl);
    put(k.rod(V(-0.18, 0.46, 0), V(-0.78, 0.09, 0), 0.022, HOLZ)); [-1, 1].forEach(e => put(k.rod(V(-0.2, 0.47, e * 0.12), V(-0.56, 0.02, e * 0.12), 0.012, DUNKEL))); for (let i = 1; i < 9; i++) { const x = -0.2 - i * 0.04; put(k.box(0.03, 0.008, 0.24, HOLZ, x, 0.47 - i * 0.05, 0)); }
    G.rotation.y = -a; const D = (r, q = 0, y = 0) => V(r * Math.cos(a) - q * Math.sin(a), y, r * Math.sin(a) + q * Math.cos(a));
    const e = s.teil === 'drehen' ? WIND * Z.RAD : a; if (!(s.hide && s.teil === 'segel')) [-0.3, 0, 0.3].forEach(q => { const f = r => V(r * Math.cos(e) - q * Math.sin(e), 0.75, r * Math.sin(e) + q * Math.cos(e)); const len = s.teil === 'segel' ? 0.1 + s.v * 0.022 : 0.3; if (s.teil !== 'steert') k.arrow(f(0.95 + len), f(0.95), 0.013, 0x2f6fae); });
    if (s.teil === 'steert') { const q = 0.2 + (s.r - 2) * 0.096, P = D(-q, 0.12), h = 0.2; mensch(k, P.x, 0, P.z, h, 0xc44832); k.label(V(P.x, 0.33, P.z), s.hide ? '?' : s.r + ' m · ' + nz(Z.steertKraft(s.r), 0) + ' N'); k.label(V(0.55, 0.3, -0.4), T(L3('Hausbaum', '中心柱', 'post'))); } else { const P = D(-0.8, 0.12); mensch(k, P.x, 0, P.z, 0.13, 0xc44832); }
    if (s.teil === 'drehen') { const t = D(-0.98); k.label(V(t.x, 0.25, t.z), T(L3('Steert', '尾杆', 'tail pole'))); k.label(V(1.25 * Math.cos(e), 1.02, 1.25 * Math.sin(e)), T(L3('Wind', '风', 'wind'))); }
    return { fl };
  },
  frame(s, dt, o) {
    if (!o || !o.fl || s.hide) return; const q = Math.min(dt, 0.1), v = s.teil === 'rad' ? 0.35 : s.teil === 'drehen' ? 1.6 * Math.cbrt(Z.windAnteil(s.m - WIND)) : s.teil === 'segel' ? [0, 1.5, 4][Z.muehleUrteil(Z.muehleP(s.v, s.tuch))] : 0; o.fl.rotation.x += v * q; if (o.big) { o.big.rotation.x += v * q; o.pin.rotation.y -= v * q * 72 / o.n; }
  }
};
window.Sims = window.Sims || {};
window.Sims.bockmuehle3d = makeSim({ modell });
