/* Meeting on a circular track – lesson M-C31, built on mathe/idee/sims/kit3d.js (ES module).
   lap 400 m, A runs 5 m/s, B runs v (3 m/s in the lesson), constant speeds, common start at t = 0.
   keys teil 'gegen' (B runs the other way) | 'gleich' (same way); v 1 … 4 step 0,5; t 0 … 400 s step 10
   seen '<teil>:<v>:<t>'. Registers window.Sims.rundbahn3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const U = 400, VA = 5, mod = x => ((x % U) + U) % U, ort = (s, wer, t = s.t) => mod(wer === 'A' ? VA * t : (s.teil === 'gegen' ? -1 : 1) * s.v * t), rel = s => (s.teil === 'gegen' ? VA + s.v : VA - s.v);
const nah = x => Math.min(mod(x), U - mod(x)) < 1e-6, treffen = s => s.t > 0 && nah(rel(s) * s.t), linie = s => treffen(s) && nah(VA * s.t);
const R = 0.78;
const pos = (m, y, r = R) => { const f = 2 * Math.PI * m / U; return V(r * Math.sin(f), y, r * Math.cos(f)); };
function person(k, m, r, c, n) { const p = pos(m, 0, r); k.cyl(0.035, 0.16, c, p.x, 0.1, p.z, 18); k.ball(0.04, 0xe8c39e, p.x, 0.22, p.z); k.label(V(p.x, 0.27, p.z), n); }
const modell = {
  cam: [V(0.1, 1.85, 2.15), V(0, 0.06, 0.03)], schem: () => L3('Ort auf der Bahn (m) nach der Zeit (s)', '跑道上的位置（m）随时间（s）的变化', 'Place on the track (m) against time (s)'), init: { teil: 'gegen', v: 3, t: 0 },
  ctl: { t: { t: 'sl', min: 0, max: 400, step: 10, fmt: v => nz(v) + ' s', label: L3('Zeit', '时间', 'Time') }, teil: { t: 'seg', label: L3('B läuft', 'B 的方向', 'B runs'), opts: [['gegen', L3('entgegen', '反向', 'the other way')], ['gleich', L3('gleiche Richtung', '同向', 'the same way')]] }, v: { t: 'sl', min: 1, max: 4, step: 0.5, fmt: v => nz(v, 1) + ' m/s', label: L3('Tempo von B', 'B 的速度', 'Speed of B') } },
  see: s => (s.hide ? [] : [[s.teil, s.v, s.t].join(':')]),
  ro: s => fill(L3('A: {a} m gelaufen. B: {b} m gelaufen. {x}', 'A 跑了 {a} m。B 跑了 {b} m。{x}', 'A has run {a} m. B has run {b} m. {x}'), { a: nz(VA * s.t), b: nz(s.v * s.t), x: s.t === 0 ? T(L3('Start!', '起跑！', 'Start!')) : linie(s) ? T(L3('Treffen genau an der Startlinie!', '正好在起跑线相遇！', 'They meet exactly at the starting line!')) : treffen(s) ? fill(L3('Treffen bei {m} m!', '在 {m} m 处相遇！', 'They meet at {m} m!'), { m: nz(ort(s, 'A'), 0) }) : '' }),
  draw(s, g) {
    const ax = g.axes({ x0: 0, x1: 420, y0: 0, y1: 430, xs: [0, 100, 200, 300, 400], ys: [0, 100, 200, 300, 400], xl: 's', yl: 'm' }); if (s.hide) { g.tx(190, 90, '?', 30, 'middle', COL.red, 700); return; }
    [['A', VA, COL.red], ['B', (s.teil === 'gegen' ? -1 : 1) * s.v, COL.blue]].forEach(([, v, c]) => { let t = 0, x = v > 0 ? 0 : U; while (t < s.t - 1e-9) { const dt = Math.min(s.t - t, (v > 0 ? U - x : x) / Math.abs(v)), y = x + v * dt; ax.seg(t, x, t + dt, y, `stroke:${c};stroke-width:2.2`); t += dt; x = v > 0 ? 0 : U; if (t >= s.t - 1e-9) break; } });
    [['A', COL.red], ['B', COL.blue]].forEach(([n, c]) => ax.dot(s.t, ort(s, n), c, 4)); const T0 = U / rel(s); for (let i = 1; i * T0 <= s.t + 1e-6; i++) { const m = ort(s, 'A', i * T0); ax.dot(i * T0, m, COL.gold, 5); if (nah(m)) ax.dot(i * T0, U, COL.gold, 5); }
  },
  build(s, k) {
    k.cyl(R + 0.13, 0.02, 0xb5533c, 0, 0.01, 0, 72); k.cyl(R - 0.13, 0.022, 0x6f9e5a, 0, 0.0115, 0, 72); const ln = []; for (let i = 0; i <= 80; i++) ln.push(pos(i * 5, 0.024)); k.tube(ln, 0.005, 0xf4efe2);
    k.rod(pos(0, 0.026, R - 0.13), pos(0, 0.026, R + 0.13), 0.012, 0xffffff); k.label(pos(12, 0.02, R + 0.24), '0 m'); [100, 200, 300].forEach(m => { k.rod(pos(m, 0.024, R - 0.13), pos(m, 0.024, R + 0.13), 0.006, 0xf4efe2); k.label(pos(m, 0.02, R + 0.25), m + ' m'); });
    if (s.hide) { person(k, 0, R + 0.06, 0xb0472f, 'A'); person(k, 0, R - 0.06, 0x2f6fae, 'B'); k.label(V(0, 0.2, 0), '?'); return; }
    person(k, ort(s, 'A'), R + 0.06, 0xb0472f, 'A'); person(k, ort(s, 'B'), R - 0.06, 0x2f6fae, 'B'); if (treffen(s)) { const p = pos(ort(s, 'A'), 0.4); k.ball(0.05, 0xe3b23c, p.x, 0.42, p.z); }
  }
};
window.Sims = window.Sims || {};
window.Sims.rundbahn3d = makeSim({ modell });
