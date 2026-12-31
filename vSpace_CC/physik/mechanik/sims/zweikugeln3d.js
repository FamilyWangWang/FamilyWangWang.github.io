/* Two balls on a thread sinking in water – lesson M-C35, built on mathe/idee/sims/kit3d.js (ES module).
   model: both balls 100 cm³, lower ball 180 g, g = 10 N/kg, thread without mass and volume, drag 0.6 · v² N on each ball (v in m/s), balls do not disturb each other, constant speed reached.
   on the thread: 2 D = G1 + G2 − 2 A, thread T = G1 − A − D = (G1 − G2) / 2; cut: every ball D = |G − A|.
   keys teil 'faden' (m upper ball 40 … 180 g) | 'dicht' (rho 100 … 130 = density in 0.01 g/cm³, m 100) | 'schnitt' (m 80, 100, 140, c 1 = cut)
   seen 'm:<m>' · 'r:<rho>' · 's:<m>:<c>'. Registers window.Sims.zweikugeln3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), G1 = 1.8, M = s => (s.teil === 'dicht' ? 100 : s.m), rh = s => (s.teil === 'dicht' ? s.rho : 100), C = s => s.teil === 'schnitt' && s.c === 1;
const kraft = s => { const a = rh(s) / 100, g = M(s) / 100; if (C(s)) return { a, g, t: 0, d1: G1 - a, d2: g - a }; const d = (G1 + g - 2 * a) / 2; return { a, g, t: G1 - a - d, d1: d, d2: d }; }, tempo = d => Math.sign(d) * Math.sqrt(Math.abs(d) / 0.6), r1 = x => Math.round(x * 100) / 100;
const modell = {
  cam: [V(0.15, 1.05, 2.55), V(0.08, 0.72, 0)], schem: () => L3('Kräfte in Newton: links nach unten, rechts nach oben', '力（牛顿）：左边向下，右边向上', 'Forces in newtons: left downwards, right upwards'), init: { teil: 'faden', m: 100, rho: 100, c: 0 },
  ctl: { m: { t: 'sl', min: 40, max: 180, step: 20, fmt: v => nz(v) + ' g', label: L3('Masse der oberen Kugel', '上面小球的质量', 'Mass of the upper ball'), vis: w('faden', 'schnitt') }, rho: { t: 'sl', min: 100, max: 130, step: 10, fmt: v => nz(v / 100, 1) + ' g/cm³', label: L3('Dichte der Flüssigkeit', '液体的密度', 'Density of the liquid'), vis: w('dicht') }, c: { t: 'seg', label: L3('Faden', '细线', 'Thread'), opts: [[0, L3('ganz', '完好', 'intact')], [1, L3('durchgeschnitten', '剪断', 'cut')]], vis: w('schnitt') } },
  see: s => (s.hide ? [] : [s.teil === 'faden' ? 'm:' + s.m : s.teil === 'dicht' ? 'r:' + s.rho : 's:' + s.m + ':' + s.c]),
  ro: s => { const k = kraft(s), v = tempo(k.d2); return C(s) ? fill(v < -0.01 ? L3('Untere Kugel: {a} m/s nach unten. Obere Kugel: {b} m/s nach oben.', '下球：向下 {a} m/s。上球：向上 {b} m/s。', 'Lower ball: {a} m/s down. Upper ball: {b} m/s up.') : v < 0.01 ? L3('Untere Kugel: {a} m/s nach unten. Obere Kugel: schwebt.', '下球：向下 {a} m/s。上球：悬浮。', 'Lower ball: {a} m/s down. Upper ball: hovers.') : L3('Untere Kugel: {a} m/s nach unten. Obere Kugel: {b} m/s nach unten.', '下球：向下 {a} m/s。上球：向下 {b} m/s。', 'Lower ball: {a} m/s down. Upper ball: {b} m/s down.'), { a: nz(tempo(k.d1), 2), b: nz(Math.abs(v), 2) }) : fill(L3('Beide sinken mit {v} m/s. Der Faden zieht mit {t} N.', '两球以 {v} m/s 下沉。细线的拉力是 {t} N。', 'Both sink at {v} m/s. The thread pulls with {t} N.'), { v: nz(tempo(k.d1), 2), t: nz(r1(k.t), 2) }); },
  draw(s, g) {
    const k = kraft(s), Y = 148, S = 68, F = { G: COL.red, A: COL.blue, D: COL.gold, T: '#3a9d5d' }, N = { G: L3('Gewicht', '重力', 'weight'), A: L3('Auftrieb', '浮力', 'buoyancy'), D: L3('Widerstand', '阻力', 'drag'), T: L3('Faden', '细线', 'thread') };
    const bar = (x, l, unten) => { let y = Y; l.forEach(([n, f]) => { if (f < 0.005) return; const h = f * S, un = s.hide && (n === 'D' || n === 'T'); if (un) return; g.rect(x, y - h, 15, h, `fill:${F[n]};stroke:var(--text);stroke-width:0.8`); g.tx(x + 18, y - h / 2 + 3.5, T(N[n]) + ' ' + nz(r1(f), 2), 8.7, 'start', 'var(--text)', 600); y -= h; }); if (s.hide && !unten) g.tx(x + 9, y - 14, '?', 18, 'middle', COL.red, 700); };
    [[4, k.g, k.d2, L3('obere Kugel', '上球', 'upper ball'), false], [172, G1, k.d1, L3('untere Kugel', '下球', 'lower ball'), true]].forEach(([x, G, d, n, u]) => { g.tx(x + 76, 12, T(n), 10.5, 'middle', 'var(--text)', 700); bar(x, [['G', G], ...(u ? [] : [['T', k.t]]), ...(d < 0 ? [['D', -d]] : [])], true); bar(x + (u ? 78 : 84), [['A', k.a], ...(d > 0 ? [['D', d]] : []), ...(u ? [['T', k.t]] : [])], false); g.line(x - 2, Y, x + 156, Y, 'stroke:var(--text);stroke-width:1.2'); });
  },
  build(s, k) {
    const f = kraft(s), c = C(s) && !s.hide, v2 = tempo(f.d2), v1 = tempo(f.d1), y2 = c ? (v2 < -0.01 ? 1.2 : v2 < 0.01 ? 0.95 : 0.72) : 0.98, y1 = c ? 0.36 : 0.5, blau = [0x9fd3ee, 0x7fc3e4, 0x62b0d8, 0x489bc8][Math.round((rh(s) - 100) / 10)];
    k.cyl(0.62, 0.04, 0x55606a, 0, 0.022, 0, 48); k.cyl(0.42, 1.4, k.glass(blau, 0.26), 0, 0.75, 0, 48); k.cyl(0.44, 1.6, k.glass(0xffffff, 0.1), 0, 0.85, 0, 48);
    k.ball(0.115, 0x4f5b66, 0, y1, 0); k.ball(0.115, 0xf28c28, 0, y2, 0); if (!c) k.rod(V(0, y1 + 0.11, 0), V(0, y2 - 0.11, 0), 0.007, 0x222222); else { k.rod(V(0, y1 + 0.11, 0), V(0.03, y1 + 0.24, 0), 0.007, 0x222222); k.rod(V(0, y2 - 0.11, 0), V(0.02, y2 - 0.22, 0), 0.007, 0x222222); }
    k.label(V(-0.24, y1, 0.1), '180 g'); k.label(V(-0.24, y2, 0.1), nz(M(s)) + ' g'); if (s.hide) { k.label(V(0.62, 0.74, 0), '?'); return; }
    [[y1, v1], [y2, v2]].forEach(([y, v]) => { if (Math.abs(v) > 0.01) k.arrow(V(0.24, y, 0.05), V(0.24, y - 0.24 * v, 0.05), 0.012, 0xd84315); k.label(V(0.6, y - 0.06, 0), Math.abs(v) > 0.01 ? nz(Math.abs(v), 2) + ' m/s' : '0 m/s'); });
  }
};
window.Sims = window.Sims || {};
window.Sims.zweikugeln3d = makeSim({ modell });
