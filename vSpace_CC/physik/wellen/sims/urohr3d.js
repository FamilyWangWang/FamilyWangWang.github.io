/* Water swinging in a U-tube – lesson S-C08, built on mathe/idee/sims/kit3d.js (ES module).
   ideal liquid without friction: T = 2π·√(L / (2 g)), g = 9,81 m/s², L = length of the liquid column in m; x(t) = A·cos(2πt/T), A in cm.
   keys teil 'hub' (A 3 | 6 | 9 cm, L 0,5) | 'stoff' (oel | wasser | salz, L 0,5, A 6) | 'laenge' (L 0,5 … 2 m, A 6); t 0 … 4 s step 0,25
   seen 'h:<A>' · 's:<stoff>' · 'L:<L>'. Registers window.Sims.urohr3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, ST = { oel: [0.9, 0xd9b23c, L3('Öl (0,9 g/cm³)', '油（0.9 g/cm³）', 'oil (0.9 g/cm³)')], wasser: [1, 0x3f8fc4, L3('Wasser (1,0 g/cm³)', '水（1.0 g/cm³）', 'water (1.0 g/cm³)')], salz: [1.2, 0x4aa890, L3('Salzwasser (1,2 g/cm³)', '盐水（1.2 g/cm³）', 'salt water (1.2 g/cm³)')] };
const dauer = L => 2 * Math.PI * Math.sqrt(L / (2 * 9.81)), lang = s => (s.teil === 'laenge' ? s.L : 0.5), hub = s => (s.teil === 'hub' ? s.A : 6), hoch = (s, t = s.t) => hub(s) * Math.cos(2 * Math.PI * t / dauer(lang(s)));
const E = 0.95, B = 0.2;
const modell = {
  cam: [V(0.4, 0.75, 2.5), V(0, 0.46, 0)], schem: () => L3('Höhe im rechten Rohr (cm) nach der Zeit (s)', '右管水位（cm）随时间（s）的变化', 'Level in the right tube (cm) against time (s)'), init: { teil: 'hub', A: 3, stoff: 'wasser', L: 0.5, t: 0 },
  ctl: { A: { t: 'seg', label: L3('Ausschlag am Anfang', '开始时的偏离', 'Displacement at the start'), opts: [3, 6, 9].map(a => [a, a + ' cm']), vis: w('hub') }, stoff: { t: 'seg', label: L3('Flüssigkeit', '液体', 'Liquid'), opts: Object.entries(ST).map(([a, b]) => [a, b[2]]), vis: w('stoff') }, L: { t: 'sl', min: 0.5, max: 2, step: 0.5, fmt: v => nz(v, 1) + ' m', label: L3('Länge der Wassersäule', '水柱长度', 'Length of the water column'), vis: w('laenge') }, t: { t: 'sl', min: 0, max: 4, step: 0.25, fmt: v => nz(v, 2) + ' s', label: L3('Zeit', '时间', 'Time') } },
  see: s => (s.hide ? [] : [s.teil === 'hub' ? 'h:' + s.A : s.teil === 'stoff' ? 's:' + s.stoff : 'L:' + s.L]),
  ro: s => fill(L3('Eine volle Schwingung dauert {T} s. Jetzt steht die Flüssigkeit rechts {x} cm {o} der Ruhelage.', '一次完整的振荡用时 {T} s。现在右管液面在平衡位置{o} {x} cm。', 'One full oscillation takes {T} s. Now the liquid on the right is {x} cm {o} the rest level.'), { T: nz(dauer(lang(s)), 2), x: nz(Math.abs(hoch(s)), 1), o: T(hoch(s) >= -0.04 ? L3('über', '之上', 'above') : L3('unter', '之下', 'below')) }),
  draw(s, g) {
    const ax = g.axes({ x0: 0, x1: 4.1, y0: -10, y1: 10, xs: [0, 1, 2, 3, 4], ys: [-9, -6, -3, 0, 3, 6, 9], xl: 's', yl: 'cm' }); if (s.hide) { g.tx(190, 60, '?', 30, 'middle', COL.red, 700); return; }
    const D = dauer(lang(s)); if (s.teil !== 'stoff' && (s.teil === 'hub' ? s.A !== 3 : s.L !== 0.5)) ax.fn(t => (s.teil === 'hub' ? 3 : 6) * Math.cos(2 * Math.PI * t / dauer(0.5)), COL.grey, 1.6, 0, 4, '5 3'); ax.fn(t => hoch(s, t), COL.blue, 2.4, 0, 4); ax.seg(0, -9.4, D, -9.4, `stroke:${COL.red};stroke-width:3`); ax.txt(D, -9.4, nz(D, 2) + ' s', COL.red, 11, 'start', 5, 4); ax.dot(s.t, hoch(s), COL.gold, 5);
  },
  build(s, k) {
    const L = lang(s), h0 = (L - B) / 2, x = s.hide ? 0 : hoch(s) / 100, xr = B / 2 * E + 0.09, y0 = 0.14, r = 0.045, ro = 0.056, H = Math.max(0.28, h0 + 0.12) * E, c = s.teil === 'stoff' ? ST[s.stoff][1] : ST.wasser[1], bogen = []; for (let i = 0; i <= 24; i++) { const f = Math.PI + Math.PI * i / 24; bogen.push(V(Math.cos(f) * xr, y0 + Math.sin(f) * xr * 0.55, 0)); }
    k.box(1.1, 0.03, 0.5, 0xb98d5c, 0, -0.03, 0); k.box(0.9, H + 0.2, 0.03, 0xe6dfd0, 0, 0.02 + (H + 0.2) / 2, -0.12); k.tube(bogen, r, c); k.tube(bogen, ro, k.glass(0xcfe6ee, 0.3));
    [[-1, h0 - x], [1, h0 + x]].forEach(([q, h]) => { k.rod(V(q * xr, y0, 0), V(q * xr, y0 + h * E, 0), r, c); k.rod(V(q * xr, y0, 0), V(q * xr, y0 + H, 0), ro, k.glass(0xcfe6ee, 0.3)); }); const y = y0 + h0 * E; k.rod(V(-0.36, y, -0.1), V(0.36, y, -0.1), 0.005, 0xb0472f); k.label(V(-0.5, y - 0.03, -0.1), T(L3('Ruhelage', '平衡位置', 'rest level'))); k.label(V(0.44, y + (s.hide ? 0 : x * E) - 0.03, 0), s.hide ? '?' : nz(hoch(s), 1) + ' cm');
  }
};
window.Sims = window.Sims || {};
window.Sims.urohr3d = makeSim({ modell });
