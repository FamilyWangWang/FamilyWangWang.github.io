/* Does a sock keep warm or cold? – lesson W-B07, built on mathe/idee/sims/kit3d.js (ES module).
   keys start 5 | 25 | 65 °C, h 'ohne' | 'socke' | 'nass', t min 0…120 step 10. Room 25 °C, time constants 60 / 120 / 50 min, wet sock tends to 19 °C.
   seen '<h>:<start>' at t ≥ 60. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS, misch } from '../../../shared/labor3.js';
const TAU = { ohne: 60, socke: 120, nass: 50 }, U = h => (h === 'nass' ? 19 : 25), tem = (h, a, t) => U(h) + (a - U(h)) * Math.exp(-t / TAU[h]), C = { ohne: COL.blue, socke: COL.red, nass: COL.green }, NH = { ohne: L3('ohne Socke', '不套袜子', 'no sock'), socke: L3('trockene Socke', '干袜子', 'dry sock'), nass: L3('nasse Socke', '湿袜子', 'wet sock') };
const modell = {
  cam: [V(0.35, 0.75, 1.7), V(0, 0.33, 0)], schem: L3('Temperatur des Wassers', '水的温度', 'Temperature of the water'), init: { start: 5, h: 'ohne', t: 0 },
  ctl: { start: { t: 'seg', label: L3('Wasser am Anfang', '水的初温', 'Water at the start'), opts: [5, 25, 65].map(a => [a, a + ' °C']), on: s => { s.t = 0; } }, h: { t: 'seg', many: true, label: L3('Flasche', '瓶子', 'Bottle'), opts: Object.keys(NH).map(h => [h, NH[h]]), on: s => { s.t = 0; } }, t: { t: 'sl', min: 0, max: 120, step: 10, fmt: v => nz(v) + ' min', label: L3('Zeit', '时间', 'Time') } },
  see: s => (s.hide || s.t < 60 ? [] : [s.h + ':' + s.start]), ro: s => fill(L3('Nach {t} min: {x} °C, Raum 25 °C', '{t} min 后：{x} °C，室温 25 °C', 'After {t} min: {x} °C, room 25 °C'), { t: s.t, x: nz(tem(s.h, s.start, s.t), 1) }),
  draw(s, g) {
    const hot = s.start === 65, y0 = hot ? 20 : 0, y1 = hot ? 70 : 30, a = g.axes({ x0: 0, x1: 126, y0, y1, xs: [0, 30, 60, 90, 120], ys: hot ? [20, 30, 40, 50, 60] : [0, 5, 10, 15, 20, 25], xl: T(L3('Zeit in min', '时间 min', 'time in min')), yl: '°C' }); a.seg(0, 25, 126, 25, 'stroke:' + COL.gold + ';stroke-width:1.4;stroke-dasharray:5 3'); a.txt(72, 25, T(L3('Raum', '室温', 'room')), COL.gold, 10, 'start', 0, hot ? 12 : -5);
    if (s.hide) return; Object.keys(NH).forEach((h, i) => { const da = s.seen.includes(h + ':' + s.start), nun = h === s.h; if (da || nun) a.fn(t => tem(h, s.start, t), C[h], nun ? 2.4 : 1.4, 0, da && !nun ? 120 : Math.max(0.5, s.t)); if (da || nun) g.tx(326, (hot ? 26 : 118) + i * 13, T(NH[h]), 10, 'end', C[h], 700); }); a.dot(s.t, tem(s.h, s.start, s.t), C[s.h], 4.5);
  },
  build(s, k) {
    tisch(k, 1.5, 0.9); const x = -0.12, q = s.hide ? s.start : tem(s.h, s.start, s.t), c = misch(0x4f9fd8, 0xe0603a, Math.min(1, q / 65)), m = k.glass(c, 0.75); m.side = THREE.FrontSide; k.cyl(0.13, 0.36, m, x, 0.2, 0, 40).renderOrder = 1;
    const p = [[0.001, 0], [0.14, 0], [0.145, 0.02], [0.145, 0.42], [0.12, 0.5], [0.05, 0.58], [0.05, 0.66]].map(([r, y]) => new THREE.Vector2(r, y)); k.add(new THREE.LatheGeometry(p, 40), k.glass(GLAS, 0.3), x, 0.005, 0).renderOrder = 4;
    if (s.h !== 'ohne') { const nass = s.h === 'nass', w = [[0.001, -0.002], [0.15, -0.002], [0.165, 0.03], [0.162, 0.2], [0.168, 0.3], [0.158, 0.44], [0.165, 0.455]].map(([r, y]) => new THREE.Vector2(r, y)), o = k.add(new THREE.LatheGeometry(w, 40, -0.9, Math.PI * 1.55), k.mat(nass ? 0x5d6f86 : 0x9db4cf, { side: THREE.DoubleSide, roughness: nass ? 0.35 : 0.95 }), x, 0.006, 0); o.renderOrder = 0; if (nass) for (let i = 0; i < 7; i++) { const a = i * 0.9; k.ball(0.009, k.glass(0x6fb4dc, 0.9), x + Math.cos(a) * 0.172, 0.08 + (i * 0.13) % 0.3, Math.sin(a) * 0.172); } }
    k.rod(V(x, 0.16, 0), V(x, 0.9, 0), 0.011, k.glass(0xeaf2f5, 0.75)); k.ball(0.018, 0xc0392b, x, 0.15, 0); k.rod(V(x, 0.15, 0), V(x, 0.18 + q * 0.0095, 0), 0.006, 0xc0392b); k.label(V(x + 0.24, 0.78, 0), s.hide ? '? °C' : nz(q, 1) + ' °C'); k.label(V(x - 0.28, 0.12, 0.1), T(NH[s.h]));
    k.box(0.08, 0.36, 0.04, 0xf2efe6, 0.52, 0.2, -0.1); k.rod(V(0.52, 0.06, -0.075), V(0.52, 0.22, -0.075), 0.007, 0xc0392b); k.label(V(0.52, 0.4, -0.1), T(L3('Raum 25 °C', '室温 25 °C', 'room 25 °C')));
  }
};
window.Sims = window.Sims || {};
window.Sims.socke3d = makeSim({ modell });
