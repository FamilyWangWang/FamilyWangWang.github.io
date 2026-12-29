/* Refractive index from the dark disc of total reflection – lesson O-C07, built on mathe/idee/sims/kit3d.js (ES module).
   A laser spot on wet white paper under a layer of liquid of height h: light beyond the critical angle comes back, so the bright region starts at radius 2 h tan(critical angle).
   keys h layer in mm 5…20, c sugar in % 0…50, x true = second dish with syrup of unknown content (40 %), plot 'h' | 'n'
   seen 'h:<h>:<c>' */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
const N = { 0: 1.333, 10: 1.348, 20: 1.364, 30: 1.381, 40: 1.400, 50: 1.420 }, X0 = 40;
const d = (h, c) => 4 * h / Math.sqrt(N[c] ** 2 - 1), krit = c => Math.asin(1 / N[c]) * 180 / Math.PI;
const schale = (k, x, h, D, text, hide) => {
  const M = 0.0075, R = 0.4, H = h * M; k.cyl(R + 0.02, 0.012, 0xf4f1e8, x, 0.2, 0, 64); const m = k.glass(0xbfe0ea, 0.3); m.side = THREE.FrontSide; k.cyl(R, H, m, x, 0.207 + H / 2, 0, 64).renderOrder = 2; k.add(new THREE.CylinderGeometry(R + 0.012, R + 0.012, 0.19, 64, 1, true), k.glass(GLAS, 0.25), x, 0.29, 0).renderOrder = 3;
  [[-0.3, 0.25], [0.3, 0.25], [-0.3, -0.25], [0.3, -0.25]].forEach(([a, b]) => k.box(0.04, 0.19, 0.04, 0x8a6a42, x + a, 0.095, b)); k.box(0.1, 0.05, 0.05, 0x33414a, x, 0.03, 0); k.rod(V(x, 0.055, 0), V(x, 0.195, 0), 0.004, 0xff3b30);
  const flach = (r0, r1, col, op, y) => { const o = k.add(new THREE.RingGeometry(r0, r1, 72), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false }), x, y, 0, false); o.rotation.x = -Math.PI / 2; o.renderOrder = 1; return o; };
  flach(0.0001, 0.018, 0xff2a20, 1, 0.2085); if (!hide) { const r = D / 2 * M; flach(0.02, r, 0x5c1a18, 0.42, 0.2075); flach(r, R - 0.004, 0xff4a3c, 0.5, 0.2075); k.rod(V(x - r, 0.225 + H, 0), V(x + r, 0.225 + H, 0), 0.004, 0xe0a91f); }
  k.label(V(x, 0.25 + H, 0), hide ? '? mm' : nz(D, 1) + ' mm'); k.label(V(x, 0.02, 0.42), text);
};
const modell = {
  cam: [V(0.35, 1.35, 1.6), V(0, 0.18, 0)],
  schem: s => (s.plot === 'n' ? L3('Brechzahl gegen Zuckergehalt', '折射率与含糖量', 'Refractive index against sugar content') : L3('Durchmesser der dunklen Scheibe gegen Schichthöhe', '暗圆直径与液层高度', 'Diameter of the dark disc against layer height')),
  init: { h: 10, c: 0, x: false, plot: 'h' },
  ctl: { h: { t: 'sl', min: 5, max: 20, step: 5, fmt: v => nz(v) + ' mm', label: L3('Höhe der Flüssigkeit', '液层高度', 'Height of the liquid') }, c: { t: 'sl', min: 0, max: 50, step: 10, fmt: v => nz(v) + ' %', label: L3('Zucker im Wasser', '水中的含糖量', 'Sugar in the water') } },
  flags: ['hx'],
  see: s => (s.hide ? [] : ['h:' + s.h + ':' + s.c]),
  ro: s => fill(L3('Höhe {h} mm · dunkle Scheibe {d} mm · Verhältnis {q}', '高 {h} mm · 暗圆 {d} mm · 比值 {q}', 'Height {h} mm · dark disc {d} mm · ratio {q}'), { h: nz(s.h), d: nz(d(s.h, s.c), 1), q: nz(d(s.h, s.c) / s.h, 2) }),
  draw(s, g) {
    if (s.plot === 'n') { const a = g.axes({ x0: 0, x1: 54, y0: 1.32, y1: 1.43, xs: [0, 10, 20, 30, 40, 50], ys: [1.32, 1.34, 1.36, 1.38, 1.4, 1.42], xl: T(L3('Zucker in %', '含糖 %', 'sugar in %')), yl: 'n' }); if (!s.hide) Object.keys(N).map(Number).filter(c => s.seen.some(q => q.endsWith(':' + c))).forEach(c => a.dot(c, N[c], COL.red, 4)); return; }
    const a = g.axes({ x0: 0, x1: 22, y0: 0, y1: 100, xs: [0, 5, 10, 15, 20], ys: [0, 20, 40, 60, 80, 100], xl: T(L3('Höhe in mm', '高度 mm', 'height in mm')), yl: 'mm' }); if (s.hide) return; const q = [5, 10, 15, 20].filter(h => s.seen.includes('h:' + h + ':' + s.c)); if (q.length > 1) a.fn(x => d(x, s.c), COL.blue, 1.6, 0, 22, '4 3'); q.forEach(h => a.dot(h, d(h, s.c), COL.red, 4));
  },
  build(s, k) {
    tisch(k, s.x ? 2.1 : 1.3, 1.05); const n = s.c ? fill(L3('{c} % Zucker', '含糖 {c} %', '{c} % sugar'), { c: s.c }) : T(L3('Wasser', '水', 'water'));
    if (s.x) { schale(k, -0.5, s.h, d(s.h, s.c), n, s.hide); schale(k, 0.5, s.h, d(s.h, X0), T(L3('Sirup', '糖浆', 'syrup')), false); } else schale(k, 0, s.h, d(s.h, s.c), n, s.hide);
  }
};
window.Sims = window.Sims || {};
window.Sims.brechzahl3d = makeSim({ modell });
