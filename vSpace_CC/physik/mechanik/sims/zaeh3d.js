/* Falling-ball viscometer – lesson M-C29, built on mathe/idee/sims/kit3d.js (ES module).
   keys oel 'rizinus' | 'glycerin' | 'x', r ball radius in mm 1 | 1.5 | 2, T 10 | 20 | 30 °C (castor oil), plot 'weg' | 'r2', tipp 0 | 0.5 | 1.4 | 4
   seen '<oel>:<r>:<T>'. Stokes law, wide vessel; castor oil 2.42 / 0.986 / 0.451 Pa·s, glycerol 1.41. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
const ETA = { rizinus: { 10: 2.42, 20: 0.986, 30: 0.451 }, glycerin: { 20: 1.41 }, x: { 20: 1.41 } }, RHO = { rizinus: 960, glycerin: 1260, x: 1260 }, STAHL = 7800;
const temp = s => (s.oel === 'rizinus' ? s.T : 20), eta = s => ETA[s.oel][temp(s)];
const v = (s, r = s.r) => 2 * (r / 1000) ** 2 * (STAHL - RHO[s.oel]) * 9.81 / (9 * eta(s)) * 1000;   // mm/s
const NAME = { rizinus: L3('Rizinusöl', '蓖麻油', 'Castor oil'), glycerin: L3('Glycerin', '甘油', 'Glycerol'), x: L3('unbekannt', '未知液体', 'unknown') };
const Y1 = 0.86, Y2 = 0.26, YB = 0.05;                          // marks 20 cm apart: 0.6 scene units
const modell = {
  cam: [V(0.75, 0.95, 2.35), V(0.05, 0.56, 0)],
  schem: s => (s.plot === 'r2' ? L3('Tempo gegen Radius im Quadrat', '速度与半径平方', 'Speed against radius squared') : L3('Weg gegen Zeit (ab der oberen Marke)', '路程与时间（从上标记算起）', 'Distance against time (from the upper mark)')),
  init: { oel: 'rizinus', r: 1, T: 20, plot: 'weg', tipp: 0 },
  ctl: {
    oel: { t: 'seg', label: L3('Flüssigkeit', '液体', 'Liquid'), opts: [['rizinus', NAME.rizinus], ['glycerin', NAME.glycerin]] },
    r: { t: 'seg', label: L3('Radius der Stahlkugel', '钢球半径', 'Radius of the steel ball'), opts: [[1, L3('1 mm', '1 mm', '1 mm')], [1.5, L3('1,5 mm', '1.5 mm', '1.5 mm')], [2, L3('2 mm', '2 mm', '2 mm')]] },
    T: { t: 'seg', label: L3('Temperatur des Öls', '油的温度', 'Temperature of the oil'), opts: [[10, '10 °C'], [20, '20 °C'], [30, '30 °C']], vis: s => s.oel === 'rizinus' },
    tipp: { t: 'seg', label: L3('Zähigkeit der Flüssigkeit', '这种液体的黏度', 'Viscosity of the liquid'), opts: [[0.5, L3('0,5 Pa·s', '0.5 Pa·s', '0.5 Pa·s')], [1.4, L3('1,4 Pa·s', '1.4 Pa·s', '1.4 Pa·s')], [4, L3('4 Pa·s', '4 Pa·s', '4 Pa·s')]], vis: s => s.oel === 'x' }
  },
  see: s => (s.hide ? [] : [s.oel + ':' + s.r + ':' + temp(s)]),
  ro: s => fill(L3('20 cm in {t} s · Tempo {v} mm/s', '20 cm 用时 {t} s · 速度 {v} mm/s', '20 cm in {t} s · speed {v} mm/s'), { t: nz(200 / v(s), 1), v: nz(v(s), 1) }),
  draw(s, g) {
    if (s.plot === 'r2') { const a = g.axes({ x0: 0, x1: 4.4, y0: 0, y1: 66, xs: [0, 1, 2.25, 4], ys: [0, 20, 40, 60], xl: 'r² / mm²', yl: 'mm/s' }); if (s.hide) return; const seen = [1, 1.5, 2].filter(r => s.seen.includes(s.oel + ':' + r + ':' + temp(s))); if (seen.length > 1) a.fn(x => v(s, Math.sqrt(x)), COL.blue, 1.5, 0, 4.4, '4 3'); seen.forEach(r => a.dot(r * r, v(s, r), COL.red, 4)); return; }
    const a = g.axes({ x0: 0, x1: 24, y0: 0, y1: 22, xs: [0, 5, 10, 15, 20], ys: [0, 5, 10, 15, 20], xl: T(L3('Zeit in s', '时间 s', 'time in s')), yl: 'cm' }); if (s.hide) return; const c = v(s) / 10, e = 20 / c; a.fn(x => c * x, COL.red, 2.2, 0, Math.min(24, e)); if (e <= 24) a.dot(e, 20, COL.red, 4);
  },
  build(s, k) {
    tisch(k, 1.5, 0.8); const R = 0.14, farbe = s.oel === 'rizinus' ? 0xe3c25a : 0xdfe9ea, m = k.glass(farbe, 0.4); m.side = THREE.FrontSide;
    k.cyl(R + 0.03, 0.02, k.glass(GLAS, 0.6), 0, 0.01, 0, 36); k.cyl(R - 0.008, 0.98, m, 0, 0.52, 0, 40).renderOrder = 2;
    k.add(new THREE.CylinderGeometry(R, R, 1.08, 40, 1, true), k.glass(GLAS, 0.25), 0, 0.56, 0).renderOrder = 3;
    [Y1, Y2].forEach(y => { const o = k.add(new THREE.TorusGeometry(R + 0.003, 0.005, 8, 48), 0xc44832, 0, y, 0); o.rotation.x = Math.PI / 2; });
    k.label(V(0.2, Y1 - 0.04, 0), '0 cm'); k.label(V(0.22, Y2 - 0.04, 0), '20 cm');
    k.box(0.05, 1, 0.012, 0xe6d9b0, -0.2, 0.52, 0.02); for (let i = 0; i <= 32; i++) k.box(i % 5 ? 0.018 : 0.034, 0.002, 0.002, 0x4a4030, -0.205, Y1 - i * 0.03 + 0.09, 0.028);
    const b = k.ball(0.012 + s.r * 0.008, 0x9aa3aa, 0, 1.0, 0);
    [1, 1.5, 2].forEach((r, i) => k.ball(0.012 + r * 0.008, 0x9aa3aa, 0.42 + i * 0.08, 0.012 + r * 0.008, 0.2));
    const uhr = k.cyl(0.075, 0.03, 0x33414a, 0.5, 0.09, -0.12, 32); uhr.rotation.x = Math.PI / 2; const face = k.cyl(0.062, 0.032, 0xf2efe6, 0.5, 0.09, -0.119, 32); face.rotation.x = Math.PI / 2;
    const zeiger = k.add(new THREE.BoxGeometry(0.006, 0.05, 0.004), 0xc44832, 0, 0, 0); zeiger.geometry.translate(0, 0.025, 0); zeiger.position.set(0.5, 0.09, -0.1);
    k.label(V(0.5, 0.19, -0.12), s.hide ? '? s' : nz(200 / v(s), 1) + ' s'); k.label(V(0, 1.12, 0), T(NAME[s.oel]) + (s.oel === 'rizinus' ? ', ' + s.T + ' °C' : ''));
    return { b, zeiger, y: 0.98, t: 0 };
  },
  frame(s, dt, f) { if (s.hide) { f.b.position.y = 0.98; return; } const c = v(s) / 200 * 0.6; f.y -= c * Math.min(dt, 0.05) * 2; if (f.y < YB - 0.12) { f.y = 0.98; } const y = Math.max(YB, f.y); f.b.position.y = y; const q = Math.min(1, Math.max(0, (Y1 - f.y) / 0.6)); f.zeiger.rotation.z = -q * 200 / v(s) / 60 * 2 * Math.PI; }
};
window.Sims = window.Sims || {};
window.Sims.zaeh3d = makeSim({ modell });
