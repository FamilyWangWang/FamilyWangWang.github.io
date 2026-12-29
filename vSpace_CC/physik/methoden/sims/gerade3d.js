/* Turning a curve into a straight line – lesson EX-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'fall' (way s in m against time t in s) | 'pendel' (period T against length l) | 'druck' (pressure p in kPa against volume V in mL), p exponent of the x axis: −1 | 0.5 | 1 | 2 | 3
   seen '<teil>:<p>'. Registers window.Sims.gerade3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as W from './werte.js';
const D = { fall: { x: 't', u: 's', y: 's in m', f: 1.02 }, pendel: { x: 'l', u: 'm', y: 'T in s' }, druck: { x: 'V', u: 'mL', y: 'p in kPa' } }, achse = (t, p) => (p === -1 ? '1 : ' + t : p === 0.5 ? '√' + t : p === 1 ? t : t + (p === 2 ? '²' : '³')), schoen = m => { const e = 10 ** Math.floor(Math.log10(m)), r = m / e; return (r > 5 ? 2 : r > 2 ? 1 : 0.5) * e; };
const modell = {
  cam: [V(0.3, 0.8, 2.1), V(0, 0.42, 0)], schem: s => ({ de: 'Senkrecht: ' + D[s.teil].y + ', waagerecht: ' + achse(D[s.teil].x, s.p), zh: '纵轴：' + D[s.teil].y.replace(' in ', '（') + '），横轴：' + achse(D[s.teil].x, s.p), en: 'Upwards: ' + D[s.teil].y + ', across: ' + achse(D[s.teil].x, s.p) }),
  init: { teil: 'fall', p: 1 }, ctl: { p: { t: 'seg', many: true, label: L3('Auf der waagerechten Achse', '横轴上放', 'On the horizontal axis'), opts: [[-1, '1 : x'], [0.5, '√x'], [1, 'x'], [2, 'x²'], [3, 'x³']] } },
  see: s => (s.hide ? [] : [s.teil + ':' + s.p]),
  ro(s) { const f = W.fit(s.teil, s.p); return fill(L3('Steigung der Geraden: {m} · Die Punkte liegen im Mittel {a} % daneben.', '直线的斜率：{m} · 各点平均偏离 {a} %。', 'Slope of the line: {m} · on average the points are off by {a} %.'), { m: nz(f.m, Math.abs(f.m) > 100 ? 0 : 2), a: nz(f.abw, 1) }); },
  draw(s, g) {
    const f = W.fit(s.teil, s.p), xm = Math.max(...f.X) * 1.08, ym = Math.max(...f.y) * 1.12, dx = schoen(xm), dy = schoen(ym), xs = [], ys = []; for (let v = 0; v <= xm; v += dx) xs.push(v); for (let v = 0; v <= ym; v += dy) ys.push(v); const a = g.axes({ x0: 0, x1: xm, y0: 0, y1: ym, xs, ys, xl: achse(D[s.teil].x, s.p), yl: D[s.teil].y, dx: 3, dy: 2 }); if (!s.hide) a.fn(x => f.m * x + f.b, f.abw < 1 ? COL.green : COL.blue, 2, 0, xm); f.X.forEach((x, i) => a.dot(x, f.y[i], COL.red, 4));
  },
  build(s, k) {
    k.box(2.1, 0.03, 0.8, 0xc79a63, 0, -0.015, 0); const R = W.REIHE[s.teil];
    if (s.teil === 'fall') { const m = 0.5, H = 0.95; k.box(0.08, 1.0, 0.04, 0xf1e2b8, 0.28, 0.5, -0.06); for (let v = 0; v <= 1.8; v += 0.2) k.box(0.08, 0.004, 0.044, 0x33302a, 0.28, H - v * m, -0.058); k.ball(0.028, 0xe0a91f, 0, H, 0); k.label(V(-0.14, H - 0.035, 0), '0 s'); R.x.forEach((t, i) => { k.ball(0.028, 0xc44832, 0, H - R.y[i] * m, 0); k.label(V(-0.16, H - R.y[i] * m - 0.035, 0), nz(t, 1) + ' s'); if (i > 0) k.label(V(0.46, H - R.y[i] * m - 0.035, 0), nz(R.y[i], 2) + ' m'); }); return; }
    if (s.teil === 'pendel') { k.rod(V(-0.95, 0.95, 0), V(0.95, 0.95, 0), 0.014, 0x6b4a2c); [-0.95, 0.95].forEach(x => k.rod(V(x, 0, 0), V(x, 0.95, 0), 0.014, 0x6b4a2c)); R.x.forEach((l, i) => { const x = -0.75 + i * 0.3, y = 0.95 - l * 0.55; k.rod(V(x, 0.95, 0), V(x, y, 0), 0.004, 0x33302a); k.ball(0.035, 0xc44832, x, y, 0); k.label(V(x, y - 0.14, 0), nz(R.y[i], 2) + ' s'); k.label(V(x, 0.97, 0), nz(l, 2) + ' m'); }); return; }
    R.x.forEach((v, i) => { const x = -0.8 + i * 0.32, h = v * 0.0095; k.cyl(0.075, h, k.mat(new THREE.Color().setHSL(0.58, 0.55, 0.78 - 0.4 * Math.min(1, 15 / v))), x, 0.05 + h / 2, 0); k.cyl(0.085, 0.68, k.glass(0xdfeef2, 0.25), x, 0.38, 0).renderOrder = 3; k.cyl(0.076, 0.03, 0x2b2f33, x, 0.065 + h, 0); k.rod(V(x, 0.07 + h, 0), V(x, 0.2 + h, 0), 0.012, 0x59626a); k.cyl(0.05, 0.012, 0x59626a, x, 0.2 + h, 0); k.label(V(x, 0.24 + h, 0), nz(R.y[i], 0) + ' kPa'); k.label(V(x, -0.03, 0.2), nz(v, 0) + ' mL'); });
  }
};
window.Sims = window.Sims || {};
window.Sims.gerade3d = makeSim({ modell });
