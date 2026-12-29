/* Great Pyramid – lesson HA-B03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'rampe' (grad 3…12) | 'menge' (x 0…100 % of the height) | 'zeit' (jahre 10…30)
   seen 'r:<grad>' · 'm:<x>' · 'z:<jahre>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.pyramide3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, stumpf, keil } from '../../shared/figuren.js';
const w = x => s => s.teil === x, SAND = 0xdcc48f, KALK = 0xd8c7a0, stunde = j => Math.round(3600 / Z.takt(j));
const modell = {
  cam: [V(0.55, 1.15, 2.3), V(0, 0.2, 0)], schem: s => (s.teil === 'rampe' ? L3('Menschen pro Block', '每块石头要多少人', 'People per block') : s.teil === 'menge' ? L3('Anteil der Steine', '石料的比例', 'Share of the stones') : L3('Blöcke pro Stunde', '每小时多少块', 'Blocks per hour')),
  init: { teil: 'rampe', grad: 12, x: 0, jahre: 30 },
  ctl: { grad: { t: 'sl', min: 3, max: 12, step: 1, fmt: v => nz(v) + '°', label: L3('Steigung der Rampe', '坡道的坡度', 'Slope of the ramp'), vis: w('rampe') }, x: { t: 'sl', min: 0, max: 100, step: 10, fmt: v => nz(v) + ' %', label: L3('Erreichte Höhe', '已建成的高度', 'Height reached'), vis: w('menge') }, jahre: { t: 'sl', min: 10, max: 30, step: 5, fmt: v => nz(v), label: L3('Bauzeit in Jahren', '工期（年）', 'Years of building'), vis: w('zeit') } },
  see: s => (s.hide ? [] : s.teil === 'rampe' ? ['r:' + s.grad] : s.teil === 'menge' ? ['m:' + s.x] : ['z:' + s.jahre]),
  ro(s) {
    if (s.teil === 'rampe') return fill(L3('{n} Menschen ziehen einen Block. Bis in 60 m Höhe ist die Rampe {l} m lang.', '拉一块石头要 {n} 人。升到 60 m 高，坡道长 {l} m。', '{n} people pull one block. Up to a height of 60 m the ramp is {l} m long.'), { n: Z.leute(s.grad), l: nz(Math.round(Z.rampeL(s.grad, 60) / 10) * 10, 0) });
    if (s.teil === 'menge') return fill(L3('{x} % der Höhe: {v} % der Steine sind verbaut.', '高度的 {x} %：已用掉 {v} % 的石头。', '{x} % of the height: {v} % of the stones are in place.'), { x: nz(s.x), v: nz(Z.anteil(s.x / 100) * 100, 0) });
    return fill(L3('In {j} Jahren: alle {t} Sekunden ein Block, zehn Stunden am Tag.', '{j} 年建成：每天十小时，每 {t} 秒放一块。', 'In {j} years: one block every {t} seconds, ten hours a day.'), { j: nz(s.jahre), t: nz(Z.takt(s.jahre), 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'rampe') { const a = g.axes({ x0: 0, x1: 13, y0: 0, y1: 50, xs: [0, 3, 6, 9, 12], ys: [0, 10, 20, 30, 40, 50], xl: '°', yl: T(L3('Menschen', '人数', 'people')) }); a.fn(x => Z.zugkraft(x) / Z.PYR.zug, COL.red, 2.4, 0, 13); a.dot(s.grad, Z.zugkraft(s.grad) / Z.PYR.zug, COL.gold, 5.5); return; }
    if (s.teil === 'menge') { const a = g.axes({ x0: 0, x1: 100, y0: 0, y1: 105, xs: [0, 20, 40, 60, 80, 100], ys: [0, 25, 50, 75, 100], xl: T(L3('Höhe in %', '高度 %', 'height in %')), yl: T(L3('Steine in %', '石料 %', 'stones in %')) }); a.fn(x => Z.anteil(x / 100) * 100, COL.gold, 2.6); a.dot(s.x, Z.anteil(s.x / 100) * 100, COL.red, 5.5); return; }
    const a = g.axes({ x0: 5, x1: 32, y0: 0, y1: 100, xs: [10, 15, 20, 25, 30], ys: [0, 25, 50, 75, 100], xl: T(L3('Jahre', '年', 'years')), yl: T(L3('Blöcke pro Stunde', '块/小时', 'blocks per hour')) }); a.fn(j => 3600 / Z.takt(j), COL.blue, 2.4, 8, 32); a.dot(s.jahre, 3600 / Z.takt(s.jahre), COL.gold, 5.5);
  },
  build(s, k) {
    k.box(2.6, 0.02, 1.7, SAND, 0, -0.01, 0);
    if (s.teil === 'rampe') {
      const gr = s.hide ? 12 : s.grad, m = 0.00165, L = Z.rampeL(gr, 60) * m, px = 0.95, a = Z.PYR.a / 2 * m, h = 60 * m, b = a * (1 - 60 / 147); stumpf(k, a, b, h, KALK, px, 0, -0.55); stumpf(k, b, 0.0005, 87 * m, k.glass(0xd8c7a0, 0.25), px, h, -0.55); keil(k, px - b - L, px - b, h, -0.58, -0.52, 0xb98f55);
      const al = gr * Z.RAD, x0 = -1.0, ln = 1.75, pl = k.box(ln, 0.03, 0.42, 0xb98f55, 0, 0, 0); pl.rotation.z = al; pl.position.set(x0 + ln / 2 * Math.cos(al), ln / 2 * Math.sin(al) + 0.015, 0.25); const auf = (d, y) => V(x0 + d * Math.cos(al) - y * Math.sin(al), 0.03 + d * Math.sin(al) + y * Math.cos(al), 0.25);
      const p = auf(0.2, 0.085), bl = k.box(0.15, 0.13, 0.15, KALK, p.x, p.y, p.z); bl.rotation.z = al; const sl = auf(0.2, 0.01), sc = k.box(0.24, 0.02, 0.15, 0x6b4a2c, sl.x, sl.y, sl.z); sc.rotation.z = al; k.rod(auf(0.32, 0.03), auf(1.62, 0.05), 0.006, 0x8a6a40);
      if (!s.hide) { const n = Z.leute(gr); for (let i = 0; i < n; i++) { const q = auf(0.42 + Math.floor(i / 2) * 0.058, 0); mensch(k, q.x, q.y - 0.004, 0.25 + (i % 2 ? 0.045 : -0.045), 0.1, i % 3 ? 0xf0ead8 : 0xd9cbb0); } k.label(auf(1.0, 0.16), fill(L3('{n} Menschen', '{n} 人', '{n} people'), { n })); } k.label(V(px - b - L / 2, h * 0.55 + 0.03, -0.55), T(L3('Rampe im richtigen Maßstab', '按真实比例的坡道', 'ramp to scale'))); return;
    }
    if (s.teil === 'menge') { const a = 0.62, h = 0.79, x = (s.hide ? 20 : s.x) / 100, b = a * (1 - x); if (x > 0) stumpf(k, a, Math.max(b, 0.0005), h * x, KALK, 0, 0, 0); if (x < 1) { const o = stumpf(k, b, 0.0005, h * (1 - x), k.glass(0xd8c7a0, 0.22), 0, h * x, 0); o.renderOrder = 4; } if (x > 0 && x < 1) for (let i = 0; i < 8; i++) mensch(k, -b + 0.03 + (2 * b - 0.06) * i / 7, h * x, b - 0.03, 0.05, 0xf0ead8); if (!s.hide) k.label(V(0.42, h * x + 0.02, 0.42), nz(Z.anteil(x) * 100, 0) + ' %'); return; }
    stumpf(k, 0.42, 0.0005, 0.54, KALK, -0.7, 0, -0.35); if (s.hide) return; const n = stunde(s.jahre); for (let i = 0; i < n; i++) k.box(0.075, 0.07, 0.075, KALK, -0.35 + (i % 13) * 0.1, 0.035, -0.02 + Math.floor(i / 13) * 0.11); mensch(k, 1.05, 0, 0.1, 0.1, 0xf0ead8); k.label(V(0.3, 0.11, -0.05), fill(L3('eine Stunde: {n} Blöcke', '一小时：{n} 块', 'one hour: {n} blocks'), { n }));
  }
};
window.Sims = window.Sims || {};
window.Sims.pyramide3d = makeSim({ modell });
