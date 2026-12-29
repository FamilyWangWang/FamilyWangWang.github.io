/* Planning an experiment: where to put six measurements – lesson EX-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys art 'feder' | 'gummi', plan 'eng' (4…6 cm) | 'weit' (0…10 cm) | 'enden' (3 at 0, 3 at 10 cm), zahl 1 | 20 repetitions of the whole experiment
   seen '<art>:<plan>:<zahl>'. Registers window.Sims.plan3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as W from './werte.js';
const L = s => W.faecher(s.art, s.plan).slice(0, s.zahl), von = s => { const m = L(s).map(l => l.m); return [Math.min(...m), Math.max(...m)]; };
const modell = {
  cam: [V(1.05, 0.95, 1.85), V(0, 0.32, 0)], schem: L3('Kraft in N gegen Verlängerung in cm', '力（N）随伸长量（cm）变化', 'Force in N against stretch in cm'), init: { art: 'feder', plan: 'eng', zahl: 1 },
  ctl: { art: { t: 'seg', label: L3('Untersucht wird', '研究对象', 'Examined is'), opts: [['feder', L3('Feder', '弹簧', 'a spring')], ['gummi', L3('Gummiband', '橡皮筋', 'a rubber band')]] }, plan: { t: 'seg', many: true, label: L3('Sechs Messungen', '六次测量', 'Six measurements'), opts: [['eng', L3('eng beieinander', '挤在一起', 'close together')], ['weit', L3('weit verteilt', '分散开', 'spread out')], ['enden', L3('nur an den Enden', '只在两端', 'only at the ends')]] }, zahl: { t: 'seg', label: L3('Ganzer Versuch', '整个实验做', 'Whole experiment'), opts: [[1, L3('1-mal', '1 次', 'once')], [20, L3('20-mal', '20 次', '20 times')]] } },
  see: s => (s.hide ? [] : [s.art + ':' + s.plan + ':' + s.zahl]),
  ro(s) { const [a, b] = von(s); return s.zahl === 1 ? fill(L3('Steigung der Geraden: {a} N/cm', '直线的斜率：{a} N/cm', 'Slope of the line: {a} N/cm'), { a: nz(a, 2) }) : fill(L3('Steigungen aus 20 Versuchen: {a} bis {b} N/cm', '20 次实验的斜率：{a} 到 {b} N/cm', 'Slopes from 20 experiments: {a} to {b} N/cm'), { a: nz(a, 2), b: nz(b, 2) }); },
  draw(s, g) { const a = g.axes({ x0: 0, x1: 10.8, y0: 0, y1: 5.8, xs: [0, 2, 4, 6, 8, 10], ys: [0, 1, 2, 3, 4, 5], xl: 'cm', yl: 'N' }), l = L(s); if (s.hide) { W.PLAN[s.plan].forEach(x => a.dot(x, 0, COL.red, 4)); return; } l.forEach(q => a.fn(x => q.m * x + q.b, COL.blue, s.zahl === 1 ? 2 : 0.8, 0, 10)); l[0].x.forEach((x, i) => a.dot(x, l[0].y[i], COL.red, 4)); },
  build(s, k) {
    const X = x => -0.75 + x * 0.15, Y = y => 0.03 + y * 0.13, l = s.hide ? [] : L(s), n = l.length; k.box(1.9, 0.03, 1.1, 0xe9e2d0, 0, -0.015, 0); for (let i = 0; i <= 10; i += 2) { k.box(0.004, 0.004, 1.0, 0xa9a294, X(i), 0.002, 0); k.label(V(X(i), -0.05, 0.56), nz(i)); } k.label(V(0.98, -0.05, 0.5), 'cm'); k.rod(V(X(0), 0, 0.5), V(X(0), Y(5.4), 0.5), 0.006, 0x33302a); [1, 3, 5].forEach(v => k.label(V(X(0) - 0.06, Y(v) - 0.035, 0.5), nz(v) + ' N'));
    l.forEach((q, i) => { const z = n === 1 ? 0.4 : 0.45 - i * 0.047, c = new THREE.Color().setHSL(0.58 - 0.02 * (i % 3), 0.5, 0.45 + 0.012 * i); k.rod(V(X(0), Y(q.b), z), V(X(10), Y(q.m * 10 + q.b), z), n === 1 ? 0.01 : 0.007, c); q.x.forEach((x, j) => k.ball(n === 1 ? 0.024 : 0.013, 0xc44832, X(x), Y(q.y[j]), z)); }); if (s.hide) W.PLAN[s.plan].forEach(x => k.ball(0.024, 0xc44832, X(x), 0.024, 0.4));
  }
};
window.Sims = window.Sims || {};
window.Sims.plan3d = makeSim({ modell });
