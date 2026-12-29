/* Ants – lesson J-B16, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'strasse' (min 0…30) | 'neu' (min 0…60, verdunst: the short way opens after 20 minutes) | 'last' (gr 1 | 10 | 20 | 200 times enlarged)
   seen 'm:<min>' · 'n:<verdunst 0|1>:<min>' · 'g:<gr>'      numbers from leben.js
   Registers window.Sims.ameise3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../../technik/shared/teile.js';
import { inst } from '../../zelle/sims/bio.js';
import * as W from '../../natur/sims/leben.js';
const w = x => s => s.teil === x, uhr = { t: 0 }, PI = Math.PI;
const KURZ = u => V(-0.75 + 1.5 * u, 0, -0.12 * Math.sin(PI * u)), LANG = u => V(-0.75 + 1.5 * u + 0.12 * Math.sin(2 * PI * u) * -1, 0, 0.78 * Math.sin(PI * u));
const anteil = s => (s.teil === 'neu' ? W.ameisen(s.min, { neu: true, verdunst: s.verdunst }) : W.ameisen(s.min)), zu = s => s.teil === 'neu' && s.min < 20;
function ameise(k, sc, c = 0x4a2a1c) { const g = gruppe(k, 0, 0, 0), a = k.ball(0.1, c, -0.17, 0.12, 0); a.scale.set(1.35, 0.9, 0.95); hinein(g, a, k.ball(0.055, c, 0, 0.11, 0), k.ball(0.075, c, 0.13, 0.13, 0), [1, -1].flatMap(q => [...[-0.05, 0, 0.05].flatMap((x, i) => [k.rod(V(x, 0.11, q * 0.03), V(x * 2.2, 0.17, q * 0.13), 0.009, c), k.rod(V(x * 2.2, 0.17, q * 0.13), V(x * 3.6 + (i - 1) * 0.02, 0, q * 0.21), 0.007, c)]), k.rod(V(0.17, 0.17, q * 0.03), V(0.24, 0.22, q * 0.08), 0.006, c), k.rod(V(0.24, 0.22, q * 0.08), V(0.32, 0.17, q * 0.1), 0.005, c)])); g.scale.setScalar(sc); return g; }
const modell = {
  cam: [V(0, 1.5, 1.75), V(0, 0.12, 0.1)], schem: s => (s.teil === 'last' ? L3('Kraft und Gewicht', '力与重量', 'Force and weight') : L3('Anteil auf dem kurzen Weg', '走短路的比例', 'Share on the short way')),
  init: { teil: 'strasse', min: 0, verdunst: true, gr: 1 },
  ctl: { min: { t: 'sl', min: 0, max: 60, step: 1, fmt: v => `${v} min`, label: L3('Zeit', '时间', 'Time'), vis: s => s.teil !== 'last' }, verdunst: { t: 'tog', label: L3('Duft verfliegt', '气味会消散', 'Scent evaporates'), vis: w('neu') }, gr: { t: 'seg', many: true, label: L3('Vergrößerung der Ameise', '蚂蚁放大倍数', 'Enlargement of the ant'), opts: [[1, '1 ×'], [10, '10 ×'], [20, '20 ×'], [200, '200 ×']], vis: w('last') } },
  see: s => (s.hide ? [] : s.teil === 'last' ? ['g:' + s.gr] : s.teil === 'neu' ? [`n:${s.verdunst ? 1 : 0}:${s.min}`] : ['m:' + s.min]),
  ro(s) { if (s.teil === 'last') return T({ 1: L3('5 mm lang: trägt das 20-Fache ihres Gewichts.', '长 5 mm：能搬起自身体重的 20 倍。', '5 mm long: carries 20 times its own weight.'), 10: L3('5 cm lang: trägt nur noch das Doppelte ihres Gewichts.', '长 5 cm：只能搬起自身体重的 2 倍。', '5 cm long: carries only twice its own weight.'), 20: L3('10 cm lang: trägt gerade noch ihr eigenes Gewicht dazu.', '长 10 cm：刚好还能搬起和自己一样重的东西。', '10 cm long: just manages a load of its own weight.'), 200: L3('1 m lang: trägt nur ein Zehntel ihres Gewichts.', '长 1 m：只能搬起自身体重的十分之一。', '1 m long: carries only a tenth of its own weight.') }[s.gr]); if (zu(s)) return T(L3('Nur der lange Weg ist offen.', '只有长路是通的。', 'Only the long way is open.')); return fill(L3('{p} % der Ameisen nehmen den kurzen Weg.', '{p} % 的蚂蚁走短路。', '{p} % of the ants take the short way.'), { p: nz(100 * anteil(s), 0) }); },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'last') { const v = W.tragen(s.gr); [[L3('Muskelkraft wächst', '肌肉力量变为', 'muscle force grows'), `${nz(s.gr ** 2, 0)} ×`, COL.green], [L3('Gewicht wächst', '体重变为', 'weight grows'), `${nz(s.gr ** 3, 0)} ×`, COL.red], [L3('trägt', '能搬起体重的', 'carries'), `${nz(v, 1)} ×`, COL.gold]].forEach(([a, b, c], i) => { g.tx(20, 42 + i * 48, T(a), 12, 'start', 'var(--text)', 600); g.tx(320, 44 + i * 48, b, 17, 'end', c, 700); }); return; }
    const m1 = s.teil === 'neu' ? 60 : 30, a = g.axes({ x0: 0, x1: m1, y0: 0, y1: 105, xs: m1 === 60 ? [0, 20, 40, 60] : [0, 10, 20, 30], ys: [0, 50, 100], xl: 'min', yl: '%' }), P = []; for (let i = 0; i <= Math.min(s.min, m1); i++) P.push([a.X(i), a.Y(100 * anteil(Object.assign({}, s, { min: i })))]); g.path(P, `stroke:${COL.gold};stroke-width:2.6`); a.dot(Math.min(s.min, m1), 100 * anteil(s), COL.red, 5);
  },
  build(s, k) {
    uhr.t = 0; k.box(2.3, 0.03, 1.7, 0xc9ab78, 0, 0.0, 0.15);
    if (s.teil === 'last') { const v = W.tragen(s.gr), sc = { 1: 0.9, 10: 1.2, 20: 1.5, 200: 2.4 }[s.gr], platt = v < 1 && !s.hide, g = ameise(k, sc); g.position.set(platt ? 0 : -0.3, 0.02, 0.1); if (platt) g.scale.y = sc * 0.35; if (!s.hide) { const l = Math.min(0.5, 0.18 * Math.cbrt(v) * sc); k.box(l, l, l, 0x7fa05a, platt ? 0.65 : -0.3 + 0.24 * sc + l / 2, platt ? l / 2 + 0.02 : 0.1 * sc + l / 2, 0.1); k.label(V(platt ? 0.65 : -0.3 + 0.24 * sc + l / 2, platt ? 0.45 : 0.14 * sc + l + 0.05, 0.1), `${nz(v, 1)} ×`); } else k.label(V(0, 0.85, 0), '?'); return null; }
    const hue = k.add(new THREE.SphereGeometry(0.2, 30, 14, 0, 2 * PI, 0, PI / 2), 0x8a6238, -0.9, 0.01, 0); hue.scale.y = 0.7; k.ball(0.04, 0x1c120a, -0.76, 0.06, 0); k.box(0.16, 0.05, 0.16, 0xf4e9c8, 0.88, 0.04, 0); k.ball(0.05, 0xc0392b, 0.88, 0.1, 0); k.label(V(-0.9, 0.26, 0), T(L3('Nest', '蚁巢', 'nest'))); k.label(V(0.9, 0.22, 0), T(L3('Futter', '食物', 'food')));
    const band = (f, d, c, y) => { const P = [...Array(31)].map((_, i) => f(i / 30)); const o = k.tube(P.map(p => V(p.x, y, p.z)), d, c); if (o) o.scale.y = 1; return o; }; const p = anteil(s), Z = zu(s); band(KURZ, 0.05, 0xe4cfa2, -0.015); band(LANG, 0.05, 0xe4cfa2, -0.015); if (!s.hide && s.min > 0) { if (!Z) band(KURZ, 0.012 + 0.03 * p, 0xe09a3a, 0.012); band(LANG, 0.012 + 0.03 * (1 - p), 0xe09a3a, 0.012); }
    if (Z) { k.box(0.12, 0.2, 0.3, 0x7d858c, 0, 0.1, -0.12); } if (s.hide) { k.label(V(0, 0.4, 0.3), '?'); }
    const n = 34, nk = s.hide ? 17 : Math.round(n * p), A = []; for (let i = 0; i < n; i++) { const g = ameise(k, 0.16); A.push({ g, f: i < nk ? KURZ : LANG, l: i < nk ? 1 : 2, ph: i * 0.618 % 1, r: i % 2 }); } return { A };
  },
  frame(s, dt, r) { if (!r || !r.A) return; uhr.t += Math.min(dt, 0.05); r.A.forEach(a => { const u0 = (uhr.t * 0.16 / a.l + a.ph) % 1, u = a.r ? 1 - u0 : u0, p = a.f(u), q = a.f(Math.min(1, u + 0.01)), o = a.r ? 0.03 : -0.03; a.g.position.set(p.x, 0.03, p.z + o); a.g.rotation.y = Math.atan2(-(q.z - p.z), q.x - p.x) + (a.r ? PI : 0); }); }
};
window.Sims = window.Sims || {};
window.Sims.ameise3d = makeSim({ modell });
