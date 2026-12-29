/* Fair test: two cars roll down ramps and out on the floor – lesson EX-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys hA mA fA · hB mB fB: start height 10…40 cm, mass 100 | 300 g, floor 'holz' | 'teppich'; seen 'A|B' with 'h,m,f' each.
   Registers window.Sims.fair3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as W from './werte.js';
import { gruppe, hinein } from '../../../technik/shared/teile.js';
const F = { holz: 0xc79a63, teppich: 0x5d7f9c }, M = 0.5, X0 = -0.85, w = (s, q) => W.weite(s['h' + q], s['f' + q]), code = (s, q) => [s['h' + q], s['m' + q], s['f' + q]].join();
const ctl = {}; for (const q of ['A', 'B']) { ctl['h' + q] = { t: 'sl', min: 10, max: 40, step: 10, fmt: v => nz(v) + ' cm', label: L3('Wagen ' + q + ': Starthöhe', '小车 ' + q + '：起始高度', 'Car ' + q + ': starting height') }; ctl['m' + q] = { t: 'seg', label: L3('Wagen ' + q + ': Masse', '小车 ' + q + '：质量', 'Car ' + q + ': mass'), opts: [[100, '100 g'], [300, '300 g']] }; ctl['f' + q] = { t: 'seg', label: L3('Wagen ' + q + ': Boden', '小车 ' + q + '：地面', 'Car ' + q + ': floor'), opts: [['holz', L3('Holz', '木板', 'wood')], ['teppich', L3('Teppich', '地毯', 'carpet')]] }; }
const modell = {
  cam: [V(-0.2, 1.5, 3.0), V(-0.22, 0.02, 0)], schem: L3('Rollweite in cm', '滚动距离（cm）', 'Rolling distance in cm'), init: { hA: 20, mA: 100, fA: 'holz', hB: 40, mB: 300, fB: 'holz' }, ctl,
  see: s => (s.hide ? [] : [code(s, 'A') + '|' + code(s, 'B')]),
  ro: s => fill(L3('Wagen A rollt {a} cm weit, Wagen B {b} cm.', '小车 A 滚了 {a} cm，小车 B 滚了 {b} cm。', 'Car A rolls {a} cm, car B {b} cm.'), { a: nz(w(s, 'A'), 0), b: nz(w(s, 'B'), 0) }),
  draw(s, g) { ['A', 'B'].forEach((q, i) => { const y = 34 + i * 66; g.tx(14, y + 20, q, 16, 'start', i ? COL.gold : COL.red, 700); g.rect(36, y, 240, 30, 'fill:var(--line);opacity:.45'); if (s.hide) { g.tx(156, y + 21, '?', 16, 'middle', 'var(--text)', 700); return; } g.rect(36, y, w(s, q) * 0.6, 30, 'fill:' + (i ? COL.gold : COL.red)); g.tx(42 + w(s, q) * 0.6, y + 20, nz(w(s, q), 0) + ' cm', 12, 'start', 'var(--text)', 700); }); },
  build(s, k) {
    const c = [];
    ['A', 'B'].forEach((q, i) => {
      const z = i ? 0.24 : -0.24, h = s['h' + q] * 0.008, al = 24 * Math.PI / 180, t = d => V(X0 - d * Math.cos(al), 0.012 + d * Math.sin(al), z); k.box(2.12, 0.012, 0.34, F[s['f' + q]], X0 + 1.06, 0.006, z); if (s['f' + q] === 'teppich') for (let j = 0; j < 20; j++) k.box(0.012, 0.006, 0.34, 0x4d6c87, X0 + 0.06 + j * 0.106, 0.014, z);
      const e = 0.36 / Math.sin(al), r = k.box(e, 0.012, 0.2, 0xe4d3b4, 0, 0, z); r.position.copy(t(e / 2)); r.rotation.z = -al; k.box(0.04, 0.35, 0.2, 0x9a7a4c, t(e).x, 0.175, z); for (let j = 1; j <= 4; j++) { k.box(0.006, 0.004, 0.34, 0x33302a, X0 + j * M, 0.018, z); if (i) k.label(V(X0 + j * M, 0.02, 0.45), nz(j * 100, 0) + ' cm'); }
      const G = gruppe(k), fb = i ? 0xd9a42c : 0xc44832; hinein(G, k.box(0.13, 0.03, 0.07, fb, 0, 0.032, 0)); [-0.04, 0.04].forEach(x => [-0.04, 0.04].forEach(y => { const o = k.cyl(0.016, 0.012, 0x2b2f33, x, 0.016, y, 14); o.rotation.x = Math.PI / 2; hinein(G, o); })); for (let j = 0; j < (s['m' + q] === 300 ? 3 : 1); j++) hinein(G, k.box(0.036, 0.034, 0.05, 0x59626a, -0.04 + j * 0.04, 0.064, 0));
      const d0 = h / Math.sin(al), x = w(s, q) / 100 * M; k.label(s.hide ? V(X0 - 0.1, 0.42, z) : V(X0 + w(s, q) / 100 * M, 0.1, z), q + (s.hide ? '' : ': ' + nz(w(s, q), 0) + ' cm')); c.push({ G, d0, al, z, x, v: 2 * x / 1.6 }); G.position.copy(t(d0)); G.rotation.z = -al;
    }); return { c, t: 0, hide: s.hide };
  },
  frame(s, dt, r) { if (r.hide) return; r.t += Math.min(dt, 0.05); const u = r.t - 0.5; if (u < 0) return; r.c.forEach(o => { const T1 = 2 * o.d0 / o.v; if (u < T1) { const d = o.d0 * (1 - (u / T1) ** 2); o.G.position.set(X0 - d * Math.cos(o.al), 0.012 + d * Math.sin(o.al), o.z); o.G.rotation.z = -o.al; } else { const e = Math.min(1, (u - T1) / (2 * o.x / o.v)); o.G.position.set(X0 + o.x * (2 * e - e * e), 0.012, o.z); o.G.rotation.z = 0; } }); }
};
window.Sims = window.Sims || {};
window.Sims.fair3d = makeSim({ modell });
