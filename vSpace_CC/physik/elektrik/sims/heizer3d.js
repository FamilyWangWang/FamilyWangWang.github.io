/* A heater from three coils – lesson E-C19, built on mathe/idee/sims/kit3d.js (ES module).
   model: three equal coils, 12 Ω each, constant resistance, ideal supply; P = U²/R.
   circuits k: 1 all in series 36 Ω | 2 three in parallel 4 Ω | 3 one in series with two in parallel 18 Ω | 4 two in parallel, third unused 6 Ω | 5 one only 12 Ω | 6 two in series, one in parallel with them 8 Ω
   keys teil 'frei' (k, 12 V) | 'sich' (k, 12 V, fuse 2,5 A blows above) | 'volt' (U 2 … 12 V, circuit 2)
   seen '<teil>:<k>' · 'U:<U>'. Registers window.Sims.heizer3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), R0 = 12, IMAX = 2.5;
/* per circuit: resistance, name, coils [u, v, share of the total power], wires as polylines in u 0…1, v −1…1 */
const K = {
  1: { R: 36, n: L3('alle drei in Reihe', '三个串联', 'all three in series'), c: [[0.18, 0, 1 / 3], [0.5, 0, 1 / 3], [0.82, 0, 1 / 3]], d: [[[0, 0], [1, 0]]] },
  2: { R: 4, n: L3('alle drei parallel', '三个并联', 'all three in parallel'), c: [[0.5, -1, 1 / 3], [0.5, 0, 1 / 3], [0.5, 1, 1 / 3]], d: [[[0, 0], [1, 0]], [[0.15, 0], [0.15, -1], [0.85, -1], [0.85, 0]], [[0.15, 0], [0.15, 1], [0.85, 1], [0.85, 0]]] },
  3: { R: 18, n: L3('einer in Reihe mit zwei parallelen', '一个与两个并联的再串联', 'one in series with two in parallel'), c: [[0.22, 0, 2 / 3], [0.7, -0.8, 1 / 6], [0.7, 0.8, 1 / 6]], d: [[[0, 0], [0.46, 0]], [[0.46, 0], [0.46, -0.8], [0.94, -0.8], [0.94, 0]], [[0.46, 0], [0.46, 0.8], [0.94, 0.8], [0.94, 0]], [[0.94, 0], [1, 0]]] },
  4: { R: 6, n: L3('zwei parallel, der dritte bleibt liegen', '两个并联，第三个不接', 'two in parallel, the third unused'), c: [[0.5, -0.8, 1 / 2], [0.5, 0.8, 1 / 2]], d: [[[0, 0], [0.15, 0], [0.15, -0.8], [0.85, -0.8], [0.85, 0], [1, 0]], [[0.15, 0], [0.15, 0.8], [0.85, 0.8], [0.85, 0]]] },
  5: { R: 12, n: L3('nur einer', '只接一个', 'only one'), c: [[0.5, 0, 1]], d: [[[0, 0], [1, 0]]] },
  6: { R: 8, n: L3('zwei in Reihe, der dritte parallel dazu', '两个串联，第三个与它们并联', 'two in series, the third in parallel with them'), c: [[0.5, -0.8, 2 / 3], [0.33, 0.8, 1 / 6], [0.67, 0.8, 1 / 6]], d: [[[0, 0], [0.12, 0], [0.12, -0.8], [0.88, -0.8], [0.88, 0], [1, 0]], [[0.12, 0], [0.12, 0.8], [0.88, 0.8], [0.88, 0]]] }
};
const kk = s => (s.teil === 'volt' ? 2 : s.k), uu = s => (s.teil === 'volt' ? s.U : 12), strom = s => uu(s) / K[kk(s)].R, durch = s => s.teil === 'sich' && strom(s) > IMAX, leist = s => (durch(s) ? 0 : uu(s) * strom(s));
const farbe = p => new THREE.Color(0x6d747a).lerp(new THREE.Color(0xff4a14), Math.min(1, Math.sqrt(p / 12)));
const modell = {
  cam: [V(0.25, 1.45, 1.75), V(0, 0.02, 0.06)], schem: () => L3('Schaltplan und Heizleistung', '电路图与发热功率', 'Circuit diagram and heating power'), init: { teil: 'frei', k: 1, U: 12 },
  ctl: { k: { t: 'sl', min: 1, max: 6, step: 1, fmt: v => v + ': ' + T(K[v].n), label: L3('Schaltung', '接法', 'Circuit'), vis: w('frei', 'sich') }, U: { t: 'sl', min: 2, max: 12, step: 2, fmt: v => nz(v) + ' V', label: L3('Spannung', '电压', 'Voltage'), vis: w('volt') } },
  see: s => (s.hide ? [] : [s.teil === 'volt' ? 'U:' + s.U : s.teil + ':' + s.k]),
  ro: s => (durch(s) ? fill(L3('Die Sicherung ist durchgebrannt: {i} A wären geflossen, erlaubt sind 2,5 A. Heizleistung 0 W.', '保险丝烧断了：电流会达到 {i} A，只允许 2.5 A。发热功率为 0 W。', 'The fuse has blown: {i} A would have flowed, 2.5 A are allowed. Heating power 0 W.'), { i: nz(strom(s), 2) }) : fill(L3('Gesamtwiderstand {r} Ω, Strom {i} A, Heizleistung {p} W.', '总电阻 {r} Ω，电流 {i} A，发热功率 {p} W。', 'Total resistance {r} Ω, current {i} A, heating power {p} W.'), { r: nz(K[kk(s)].R), i: nz(strom(s), 2), p: nz(leist(s), 1) })),
  draw(s, g) {
    const c = K[kk(s)], X = u => 24 + u * 186, Y = v => 50 + v * 32, st = 'stroke:var(--text);stroke-width:1.6', P = leist(s);
    c.d.forEach(l => g.path(l.map(([u, v]) => [X(u), Y(v)]), st)); g.path([[X(0), Y(0)], [X(0), 136], [108, 136]], st); g.path([[126, 136], [X(1), 136], [X(1), Y(0)]], st);
    g.line(108, 124, 108, 148, 'stroke:var(--text);stroke-width:2'); g.line(126, 130, 126, 142, 'stroke:var(--text);stroke-width:4'); g.tx(117, 118, nz(uu(s)) + ' V', 11.5, 'middle', 'var(--text)', 700);
    if (s.teil === 'sich') { g.rect(46, 130, 34, 12, `fill:${durch(s) && !s.hide ? '#f3c9c0' : '#ffffff'};stroke:${COL.red};stroke-width:1.6`); g.tx(63, 157, '2,5 A'.replace(',', nz(0.5, 1).charAt(1)), 10.5, 'middle', COL.red, 700); }
    c.c.forEach(([u, v, q]) => { g.rect(X(u) - 17, Y(v) - 8, 34, 16, `fill:${s.hide ? '#d5dade' : '#' + farbe(P * q).getHexString()};stroke:var(--text);stroke-width:1.4`); g.tx(X(u), Y(v) + 4, s.hide ? '12 Ω' : nz(P * q, 1) + ' W', 9, 'middle', s.hide || P * q < 5 ? (s.hide ? '#222' : '#fff') : '#fff', 700); });
    g.line(262, 136, 322, 136, 'stroke:var(--text);stroke-width:1.4'); g.tx(292, 153, T(L3('Leistung', '功率', 'power')), 11, 'middle', 'var(--text)'); if (s.hide) { g.tx(292, 90, '?', 30, 'middle', COL.red, 700); return; }
    const h = P / 36 * 104; if (h) g.rect(272, 136 - h, 40, h, `fill:${COL.red};opacity:0.9`); g.tx(292, 128 - h, nz(P, 1) + ' W', 12.5, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    const c = K[kk(s)], X = u => -0.62 + 1.24 * u, Z = v => -0.2 + v * 0.27, y = 0.09, draht = l => l.slice(1).forEach((p, i) => k.rod(V(...l[i]), V(...p), 0.012, 0xb8722c)), P = s.hide ? 0 : leist(s);
    k.box(1.9, 0.04, 1.4, 0xb98d5c, 0, -0.02, 0.02);
    const spule = (x, z, p) => { const f = farbe(p), m = k.mat(f, { emissive: f, emissiveIntensity: p > 0 ? 0.25 + p / 16 : 0 }), q = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * 16 * Math.PI; q.push(V(x - 0.14 + 0.28 * i / 96, y + 0.052 * Math.cos(a), z + 0.052 * Math.sin(a))); } k.tube(q, 0.011, m); k.rod(V(x - 0.17, y, z), V(x + 0.17, y, z), 0.026, 0xf0ece0); };
    c.d.forEach(l => draht(l.map(([u, v]) => [X(u), y, Z(v)]))); c.c.forEach(([u, v, q]) => spule(X(u), Z(v), P * q)); for (let i = c.c.length; i < 3; i++) spule(0.68 - 0.42 * (i - c.c.length), -0.6, 0);
    draht([[X(0), y, Z(0)], [X(0), y, 0.45], [-0.18, y, 0.45]]); draht([[X(1), y, Z(0)], [X(1), y, 0.45], [0.18, y, 0.45]]); k.box(0.42, 0.2, 0.26, 0x2f4858, 0, 0.1, 0.45); k.box(0.2, 0.09, 0.01, 0xe9f3ea, 0, 0.12, 0.585); k.label(V(0, 0.22, 0.45), nz(uu(s)) + ' V');
    if (s.teil === 'sich') { const aus = durch(s) && !s.hide; k.cyl(0.036, 0.16, k.glass(aus ? 0x3b2a22 : 0xdff0f4, aus ? 0.75 : 0.45), -0.42, y, 0.45).rotation.z = Math.PI / 2; k.label(V(-0.45, 0.16, 0.5), aus ? T(L3('durchgebrannt', '已烧断', 'blown')) : T(L3('Sicherung', '保险丝', 'fuse'))); }
    k.label(V(0.05, 0.2, -0.45), s.hide ? '?' : nz(leist(s), 1) + ' W');
  }
};
window.Sims = window.Sims || {};
window.Sims.heizer3d = makeSim({ modell });
