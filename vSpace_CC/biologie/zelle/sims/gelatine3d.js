/* Enzymes digest gelatine – lesson L-C10, built on mathe/idee/sims/kit3d.js (ES module).
   keys saft 'wasser' | 'ananas', vor preheating of the juice in °C 20…80 step 10 (10 minutes, then cooled), ph 2…10 step 2, bad 20 | 40 °C (temperature of the rack), t hours 0…12
   seen '<saft>:<vor>:<ph>:<bad>' at t = 12. Fresh juice at pH 6 liquefies 12 mm in 12 h; at 40 °C gelatine melts by itself. Model values. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, rohr, gestell, misch } from '../../../shared/labor3.js';
export const WARM = { 20: 1, 30: 1, 40: 1, 50: 0.92, 60: 0.67, 70: 0.17, 80: 0 }, PH = { 2: 0.08, 4: 0.67, 6: 1, 8: 0.75, 10: 0.17 };
const tiefe = (s, t = s.t) => (s.bad === 40 ? (t > 0 ? 40 : 0) : s.saft === 'wasser' ? 0 : t * WARM[s.vor] * PH[s.ph]), KEY = s => [s.saft, s.vor, s.ph, s.bad].join(':');
const modell = {
  cam: [V(0.25, 0.7, 1.6), V(0, 0.34, 0)], schem: s => (s.reihe === 'ph' ? L3('Verflüssigt nach 12 Stunden gegen pH', '12 小时后液化的深度与 pH', 'Liquefied after 12 hours against pH') : L3('Verflüssigt nach 12 Stunden gegen Vorwärmen', '12 小时后液化的深度与预热温度', 'Liquefied after 12 hours against preheating')),
  init: { saft: 'ananas', vor: 20, ph: 6, bad: 20, t: 0, reihe: 'warm' },
  ctl: {
    saft: { t: 'seg', label: L3('Oben auf die Gelatine', '倒在明胶上的液体', 'On top of the gelatine'), opts: [['wasser', L3('Wasser', '水', 'water')], ['ananas', L3('frischer Ananassaft', '鲜菠萝汁', 'fresh pineapple juice')]], on: s => { s.t = 0; } },
    vor: { t: 'sl', min: 20, max: 80, step: 10, fmt: v => nz(v) + ' °C', label: L3('Saft vorher 10 min erwärmt auf', '果汁事先加热 10 分钟到', 'Juice heated beforehand for 10 min to'), on: s => { s.t = 0; } },
    ph: { t: 'sl', min: 2, max: 10, step: 2, fmt: v => 'pH ' + nz(v), label: L3('pH-Wert des Safts', '果汁的 pH', 'pH of the juice'), on: s => { s.t = 0; } },
    bad: { t: 'seg', label: L3('Das Gestell steht bei', '试管架放在', 'The rack stands at'), opts: [[20, '20 °C'], [40, '40 °C']], on: s => { s.t = 0; } },
    t: { t: 'sl', min: 0, max: 12, step: 2, fmt: v => nz(v) + ' h', label: L3('Zeit', '时间', 'Time') }
  },
  see: s => (s.hide || s.t < 12 ? [] : [KEY(s)]),
  ro: s => fill(L3('Nach {t} h: {d} mm Gelatine sind flüssig', '{t} h 后：{d} mm 明胶变成液体', 'After {t} h: {d} mm of gelatine are liquid'), { t: s.t, d: nz(tiefe(s), 0) }),
  draw(s, g) {
    const p = s.reihe === 'ph', a = g.axes({ x0: p ? 0 : 10, x1: p ? 11 : 86, y0: 0, y1: 14, xs: p ? [2, 4, 6, 8, 10] : [20, 40, 60, 80], ys: [0, 4, 8, 12], xl: p ? 'pH' : T(L3('Vorwärmen in °C', '预热 °C', 'preheating in °C')), yl: 'mm' }); if (s.hide) return;
    const pk = Object.keys(p ? PH : WARM).map(Number).filter(x => s.seen.includes(p ? `ananas:20:${x}:20` : `ananas:${x}:6:20`)).map(x => [x, tiefe({ saft: 'ananas', vor: p ? 20 : x, ph: p ? x : 6, bad: 20, t: 12 })]); if (pk.length > 1) g.path(pk.map(([x, y]) => [a.X(x), a.Y(y)]), 'stroke:' + COL.blue + ';stroke-width:1.5'); pk.forEach(([x, y]) => a.dot(x, y, COL.blue, 4)); if (s.saft === 'ananas' && s.bad === 20 && s.t && s.t < 12) a.dot(p ? s.ph : s.vor, tiefe(s), COL.red, 4);
  },
  build(s, k) {
    tisch(k, 1.5, 0.9, s.bad === 40 ? 0xb98a6a : 0xc79a63); gestell(k, [-0.3, 0.3], 0, 0.13); const c = s.saft === 'ananas' ? 0xf0cf3a : 0xbfe0ee, d = s.hide ? 0 : tiefe(s), M = 0.0095, G = 40 * M, R = 0.085;
    const eins = (x, dd, cc, n) => { k.cyl(R, 0.012, k.glass(0xcfe6ee, 0.5), x, 0.006 + 0.03, 0, 32); const fest = G - dd * M; if (fest > 0.004) k.cyl(R - 0.006, fest, k.mat ? new THREE.MeshStandardMaterial({ color: 0xd97a5a, roughness: 0.35, transparent: true, opacity: 0.88 }) : 0xd97a5a, x, 0.044 + fest / 2, 0, 32).renderOrder = 1; const lm = k.glass(dd ? misch(cc, 0xd97a5a, Math.min(0.45, dd / 40)) : cc, 0.6); lm.side = THREE.FrontSide; k.cyl(R - 0.006, 0.12 + dd * M, lm, x, 0.044 + fest + (0.12 + dd * M) / 2, 0, 32).renderOrder = 1; k.add(new THREE.CylinderGeometry(R, R, 0.6, 32, 1, true), k.glass(0xcfe6ee, 0.28), x, 0.34, 0).renderOrder = 3; k.label(V(x, 0.68, 0), T(n)); };
    eins(-0.3, s.hide ? 0 : (s.bad === 40 && s.t ? 40 : 0), 0xbfe0ee, L3('Kontrolle: Wasser', '对照：水', 'control: water')); eins(0.3, d, c, s.saft === 'ananas' ? L3('Ananassaft', '菠萝汁', 'pineapple juice') : L3('Wasser', '水', 'water'));
    for (let i = 0; i <= 4; i++) k.box(i % 2 ? 0.02 : 0.035, 0.003, 0.003, 0x26303a, 0.3, 0.044 + G - i * 10 * M, R + 0.002); const y0 = 0.044 + G; k.label(V(0.52, y0 - 0.03, 0), '0 mm'); k.label(V(0.52, y0 - 20 * M - 0.03, 0), '20 mm'); k.box(0.24, 0.12, 0.03, s.bad === 40 ? 0xc4482c : 0x3b7f9f, -0.62, 0.08, 0.2); k.label(V(-0.62, 0.16, 0.2), s.bad + ' °C');
  }
};
window.Sims = window.Sims || {};
window.Sims.gelatine3d = makeSim({ modell });
