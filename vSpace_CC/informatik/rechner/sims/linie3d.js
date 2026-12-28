/* Line-following robot – lesson IR-B04, built on mathe/idee/sims/kit3d.js (ES module).
   keys regel 'blind' (drives a stored plan, one wheel slightly too small) | 'hart' (left of the line: hard right, right of it: hard left) | 'weich' (the further off, the harder); traege 'kurz' (0.1 s) | 'lang' (0.28 s); weg 0…100 % of the time
   seen 'w:<regel>:<traege>' at 100 %      window: distance from the line against time
   Registers window.Sims.linie3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { spur, linie, abstand } from '../../shared/algo.js';
const TR = { kurz: 6, lang: 14 }, mem = {}, lauf = s => { const k = s.regel + ':' + (s.regel === 'blind' ? 'kurz' : s.traege); return (mem[k] ??= (() => { const L = linie(s.regel, TR[s.regel === 'blind' ? 'kurz' : s.traege]), D = L.map(p => { const o = abstand(p); return p[1] > spur(p[0]) ? o : -o; }); return { L, D }; })()); }, bis = s => Math.round(s.weg / 100 * 420), P = (x, y, h) => V(-0.86 + x * 0.34, h, 0.02 - y * 0.42);
const modell = {
  cam: [V(0, 1.5, 1.32), V(0, 0, 0.02)], schem: L3('Abstand von der Linie', '离线的距离', 'Distance from the line'),
  init: { regel: 'blind', traege: 'kurz', weg: 0 },
  ctl: { regel: { t: 'seg', many: true, label: L3('Regel', '规则', 'Rule'), opts: [['blind', L3('nach Plan', '按计划', 'by plan')], ['hart', L3('ganz links / ganz rechts', '全左 / 全右', 'hard left / hard right')], ['weich', L3('je weiter weg, desto stärker', '偏得越远转得越多', 'the further off, the harder')]], on: s => { s.weg = 0; } }, traege: { t: 'seg', label: L3('Reaktion nach', '反应时间', 'Reacts after'), opts: [['kurz', '0,1 s'], ['lang', '0,3 s']], vis: s => s.regel !== 'blind', on: s => { s.weg = 0; } }, weg: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => `${v} %`, label: L3('Fahren', '行驶', 'Drive') } },
  see: s => (!s.hide && s.weg === 100 ? [`w:${s.regel}:${s.regel === 'blind' ? 'kurz' : s.traege}`] : []),
  ro: s => { const { D } = lauf(s), m = Math.max(...D.slice(0, bis(s) + 1).map(Math.abs)); return fill(L3('Größter Abstand bisher: {m} cm', '目前最大偏离：{m} cm', 'Largest distance so far: {m} cm'), { m: nz(m * 100, 0) }); },
  draw(s, g) { const a = g.axes({ x0: 0, x1: 8.4, y0: -60, y1: 60, xs: [0, 2, 4, 6, 8], ys: [-50, 0, 50], xl: 's', yl: 'cm', l: 34, t: 14, b: 152 }); if (s.hide) { g.tx(185, 60, '?', 22, 'middle', COL.red, 700); return; } const { D } = lauf(s); g.path(D.slice(0, bis(s) + 1).map((d, i) => [a.X(i * 0.02), a.Y(Math.max(-60, Math.min(60, d * 100)))]), `stroke:${COL.red};stroke-width:2`); },
  build(s, k) {
    k.box(1.86, 0.03, 1.2, 0xf4f1e6, 0, 0.015, 0.04); k.tube([...Array(121).keys()].map(i => { const x = i * 0.043; return P(x, spur(x), 0.026); }), 0.014, 0x1c1c1c); const { L } = lauf(s), n = s.hide ? 0 : bis(s), Q = L.slice(0, n + 1).filter((_, i) => i % 3 === 0 || i === n); if (Q.length > 2) k.tube(Q.map(p => P(p[0], p[1], 0.045)), 0.007, 0xd23b2a); const [x, y, h] = L[n], c = P(x, y, 0.075), d = V(Math.cos(h) * 0.34, 0, -Math.sin(h) * 0.42).normalize(), q = V(-d.z, 0, d.x); k.cyl(0.05, 0.045, 0x2f6fae, c.x, c.y, c.z); [-1, 1].forEach(e => { const r = c.clone().addScaledVector(q, e * 0.055).setY(0.06); k.rod(r.clone().addScaledVector(q, -0.01), r.clone().addScaledVector(q, 0.01), 0.028, 0x222222); }); const f = c.clone().addScaledVector(d, 0.065); k.ball(0.016, 0xf2b02a, f.x, 0.07, f.z); if (s.hide) k.label(V(0.2, 0.2, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.linie3d = makeSim({ modell });
