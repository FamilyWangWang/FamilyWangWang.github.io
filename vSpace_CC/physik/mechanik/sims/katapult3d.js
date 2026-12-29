/* Rubber-band catapult: range against pull and angle – lesson M-B18, built on mathe/idee/sims/kit3d.js (ES module).
   keys w launch angle 15…75°, x pull in cm 2…8 (speed x m/s), wand wall 0.8 m high at 1 m, f fired
   seen 's:<w>:<x>' landed without wall · 'drueber:<w>:<x>' over the wall · 'wand:<w>:<x>' hit the wall. No air resistance. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const G = 9.81, R = s => s.x * s.x * Math.sin(2 * s.w * Math.PI / 180) / G, y = (s, x) => x * Math.tan(s.w * Math.PI / 180) - G * x * x / (2 * s.x * s.x * Math.cos(s.w * Math.PI / 180) ** 2), triff = s => s.wand && R(s) > 1 && y(s, 1) < 0.8, weit = s => (triff(s) ? 1 : s.wand && R(s) <= 1 ? R(s) : R(s)), neu = s => { s.f = false; };
const modell = {
  cam: [V(0.1, 1.0, 2.25), V(0, 0.36, 0)], schem: L3('Flugbahn (m)', '飞行轨迹（m）', 'Flight path (m)'),
  init: { w: 45, x: 4, wand: false, f: false },
  ctl: { w: { t: 'seg', many: true, label: L3('Abschusswinkel', '发射角', 'Launch angle'), opts: [15, 30, 45, 60, 75].map(a => [a, a + '°']), on: neu }, x: { t: 'seg', label: L3('Gummi gespannt um', '橡皮筋拉长', 'Rubber band pulled by'), opts: [2, 4, 6, 8].map(a => [a, a + ' cm']), on: neu }, wand: { t: 'tog', label: L3('Mauer, 0,8 m hoch, 1 m entfernt', '墙：高 0.8 m，距离 1 m', 'Wall, 0.8 m high, 1 m away'), on: neu }, los: { t: 'btn', label: L3('Abschießen', '发射', 'Fire') } },
  act: { los: s => { s.f = true; } },
  see: s => (s.hide || !s.f ? [] : [s.wand ? (triff(s) || R(s) <= 1 ? 'wand:' : 'drueber:') + s.w + ':' + s.x : 's:' + s.w + ':' + s.x]),
  ro: s => (!s.f ? T(L3('Bereit zum Abschuss.', '准备发射。', 'Ready to fire.')) : triff(s) ? T(L3('Die Kugel prallt an die Mauer.', '小球撞到墙上。', 'The ball hits the wall.')) : fill(L3('Weite: {r} m', '射程：{r} m', 'Range: {r} m'), { r: nz(R(s), 2) })),
  draw(s, g) { const a = g.axes({ x0: 0, x1: 7, y0: 0, y1: 3.3, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 1, 2, 3], xl: 'm', yl: 'm' }); if (s.wand) a.seg(1, 0, 1, 0.8, 'stroke:var(--text);stroke-width:4'); if (s.hide) return; s.seen.forEach(q => { const [t, w, x] = q.split(':'); if (t === 'wand' || (+w === s.w && +x === s.x)) return; const z = { w: +w, x: +x }; a.fn(v => y(z, v), COL.muted || 'var(--muted)', 1, 0, R(z)); a.dot(R(z), 0, 'var(--muted)', 3); }); if (s.f) { a.fn(v => y(s, v), COL.red, 2.2, 0, weit(s)); a.dot(weit(s), triff(s) ? y(s, 1) : 0, COL.red, 4.5); } },
  build(s, k) {
    const M = 0.28, x0 = -0.95, X = x => x0 + x * M; k.box(2.35, 0.03, 0.7, 0x7fa56b, 0.05, -0.011, 0); for (let i = 0; i <= 7; i++) { k.box(0.006, 0.004, 0.5, 0xf4f1e6, X(i), 0.006, 0); if (i % 2 === 0) k.label(V(X(i), 0.0, 0.42), i + ' m'); }
    const a = s.w * Math.PI / 180, d = V(Math.cos(a), Math.sin(a), 0), A = V(x0, 0.02, 0); k.box(0.2, 0.03, 0.16, 0x8a5a34, x0 - 0.06, 0.018, 0); const arm = k.rod(A.clone().addScaledVector(d, -0.06), A.clone().addScaledVector(d, 0.16), 0.016, 0xa87b48); [-0.045, 0.045].forEach(z => k.rod(V(x0, 0.03, z), V(x0 + d.x * 0.15, 0.03 + d.y * 0.15, z), 0.009, 0x6b4526)); const zug = s.f ? 0.13 : 0.13 - s.x * 0.016, Q = V(x0 + d.x * zug, 0.045 + d.y * zug, 0); [-0.045, 0.045].forEach(z => k.rod(V(x0 + d.x * 0.15, 0.03 + d.y * 0.15, z), Q, 0.005, 0xc0392b));
    if (s.wand) k.box(0.03, 0.8 * M, 0.42, 0xb5674a, X(1), 0.4 * M, 0); const p = []; if (s.f && !s.hide) { const e = weit(s); for (let i = 0; i <= 40; i++) { const x = e * i / 40; p.push(V(X(x), 0.03 + Math.max(0, y(s, x)) * M, 0)); } for (let i = 1; i < 40; i += 2) k.ball(0.007, 0xe8a020, p[i].x, p[i].y, 0); k.label(V(p[40].x, p[40].y + 0.05, 0), triff(s) ? T(L3('Mauer!', '撞墙！', 'wall!')) : nz(R(s), 2) + ' m'); }
    const b = k.ball(0.024, 0x33414a, Q.x, Q.y, 0); return { b, p, t: 0 };
  },
  frame(s, dt, f) { if (!f.p.length || f.t > 1) return; f.t += Math.min(dt, 0.05) * 1.2; const q = Math.min(1, f.t) * 40, i = Math.min(39, Math.floor(q)); f.b.position.lerpVectors(f.p[i], f.p[i + 1], q - i); }
};
window.Sims = window.Sims || {};
window.Sims.katapult3d = makeSim({ modell });
