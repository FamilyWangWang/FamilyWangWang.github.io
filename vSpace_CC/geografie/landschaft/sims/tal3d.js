/* River valley and glacier valley – lesson D-B03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'fluss' | 'eis' (starts from the finished 500 m deep river valley)
   fluss 0…500 thousand years, step 50: the river cuts down 1 mm per year → depth = 1 m per thousand years; the slopes slide to 35° → V
   eis 0…100 thousand years, step 10: glacier cuts down 1 mm per year too and widens the valley → U; weg (toggle): ice melted
   profile: depth(x) = D·(1 − (|x|/W)^p), p = 1 (V) … 4 (U)          seen 'f:<fluss>', 'e:<eis>', 'w' (eis = 100 and melted)
   valley floor = width of the part that is less than 20 m above the lowest point. Registers window.Sims.tal3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
const TA = Math.tan(35 * Math.PI / 180), ei = s => s.teil === 'eis';
export const form = s => { const d = ei(s) ? 500 : s.fluss, e = ei(s) ? s.eis : 0; return { D: d + e, W: d / TA * (1 + 0.15 * e / 100), p: 1 + 3 * e / 100 }; };
export const boden = s => { const { D, W, p } = form(s); return D ? 2 * W * Math.min(1, (20 / D) ** (1 / p)) : 0; };
const tiefe = (f, x) => (f.D && Math.abs(x) < f.W ? f.D * (1 - (Math.abs(x) / f.W) ** f.p) : 0), rund = x => Math.round(x / 10) * 10;
const TJ = v => (v ? fill(L3('{v} 000 Jahre', '{v} 000 年', '{v},000 years'), { v }) : T(L3('0 Jahre', '0 年', '0 years')));
const modell = {
  cam: [V(0.55, 1.35, 1.95), V(0, 0.32, 0)], schem: L3('Querschnitt durch das Tal', '山谷的横剖面', 'Cross-section of the valley'),
  init: { teil: 'fluss', fluss: 0, eis: 0, weg: false },
  ctl: {
    fluss: { t: 'sl', min: 0, max: 500, step: 50, fmt: TJ, label: L3('Der Fluss arbeitet', '河流作用时间', 'The river works for'), vis: s => !ei(s) },
    eis: { t: 'sl', min: 0, max: 100, step: 10, fmt: TJ, label: L3('Der Gletscher arbeitet', '冰川作用时间', 'The glacier works for'), vis: ei },
    weg: { t: 'tog', label: L3('Eis geschmolzen', '冰已融化', 'Ice melted'), vis: ei }
  },
  see: s => (s.hide ? [] : ei(s) ? ['e:' + s.eis, ...(s.eis === 100 && s.weg ? ['w'] : [])] : ['f:' + s.fluss]),
  ro: s => { const f = form(s); return f.D ? fill(L3('Tal {d} m tief · Talboden etwa {b} m breit', '山谷深 {d} m · 谷底约 {b} m 宽', 'valley {d} m deep · valley floor about {b} m wide'), { d: sg(f.D), b: sg(rund(boden(s))) }) : T(L3('noch kein Tal', '还没有山谷', 'no valley yet')); },
  draw(s, g) {
    const q = s.hide ? { teil: s.teil, fluss: 0, eis: 0 } : s, f = form(q), X = x => 170 + x * 0.17, Y = d => 36 + d * 0.17, L = h => Array.from({ length: 121 }, (_, i) => { const x = -900 + 15 * i; return [X(x), Y(h(x))]; });
    [0, 200, 400, 600].forEach(d => { g.line(17, Y(d), 323, Y(d), 'stroke:var(--line);stroke-width:.6'); g.tx(14, Y(d) + 3, d + '', 7.5, 'end'); }); g.tx(8, 26, 'm', 8, 'start'); g.poly([...L(x => tiefe(f, x)), [323, 160], [17, 160]], 'fill:#b39a78;opacity:.75');
    if (ei(s)) { const v = { D: 500, W: 500 / TA, p: 1 }; if (!s.hide && s.eis) g.path(L(x => tiefe(v, x)), `stroke:${COL.blue};stroke-width:1.4;stroke-dasharray:4 3`); if (!s.weg || s.hide) { const o = f.D - 0.8 * f.D, b = f.W * 0.2 ** 0; const xs = f.W * (1 - o / f.D) ** (1 / f.p); g.poly([...Array.from({ length: 41 }, (_, i) => { const x = -xs + 2 * xs * i / 40; return [X(x), Y(o - 18 * (1 - (x / xs) ** 2))]; }), ...Array.from({ length: 41 }, (_, i) => { const x = xs - 2 * xs * i / 40; return [X(x), Y(tiefe(f, x))]; })], 'fill:#8fc3e6;opacity:.75'); } }
    g.path(L(x => tiefe(f, x)), 'stroke:var(--text);stroke-width:1.8'); g.line(253, 176, 253 + 68, 176, 'stroke:var(--text);stroke-width:2'); g.tx(287, 173, '400 m', 8);
    if (!s.hide && ei(s) && s.eis) g.tx(170, 24, T(L3('gestrichelt: das alte Flusstal', '虚线：原来的河谷', 'dashed: the old river valley')), 8.5, 'middle', COL.blue);
  },
  build(s, k) {
    const q = s.hide ? { teil: s.teil, fluss: 0, eis: 0 } : s, f = form(q), M = 0.00072, Y1 = 0.56, Z = 0.5, m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.85 }, o)), kr = z => (ei(s) ? 0.015 : 0.045) * Math.min(1, f.D / 300) * Math.sin(z * 7), rau = (x, z) => 0.008 * Math.sin(x * 23 + z * 11) * Math.sin(z * 19 - x * 7) * Math.min(1, Math.abs(x) / 0.2), H = (x, z) => Y1 - tiefe(f, (x - kr(z)) / M) * M + rau(x, z), u = q.eis / 100;
    relief(k, { x0: -0.82, x1: 0.82, z0: -Z, z1: Z, nx: 160, nz: 70, H, y0: 0.02, side: 0xb39a78, color: (x, z, y) => { const st = Math.abs(H(x + 0.01, z) - H(x - 0.01, z)) / 0.02; return st > 1.05 ? 0x8d8578 : st > 0.75 && u > 0.2 ? 0x9b927f : y < 0.2 && u > 0.5 ? 0x86ac58 : 0x76a052; } });
    [0.13, 0.27, 0.4].forEach((y, i) => { const w = 0.006; block(k, x => Math.min(y + w, H(x, Z)), x => Math.min(y - w, H(x, Z) - 0.001), -0.82, 0.82, Z, Z + 0.002, m([0x8a7458, 0x9a8260, 0x8a7458][i]), 120); });
    const eisda = ei(s) && !(s.weg && !s.hide), grund = z => H(kr(z), z);
    if (eisda) { const o = 0.2 * f.D * M, xs = (f.W * 0.8 ** (1 / f.p)) * M, P = []; const g = relief(k, { x0: -xs, x1: xs, z0: -Z, z1: Z + 0.004, nx: 60, nz: 60, y0: 0.02, side: 0x000000, H: (x, z) => Y1 - o + 0.022 * (1 - (x / xs) ** 2) + 0.004 * Math.sin(z * 60 + 8 * (x / xs) ** 2) * (1 - (x / xs) ** 2), color: (x, z) => (Math.abs(Math.abs(x) - xs * 0.86) < xs * 0.05 ? 0x8b8378 : Math.sin(z * 60 + 8 * (x / xs) ** 2) > 0.8 ? 0xa9d0ea : 0xeaf4fb) });
      const no = k.dyn.children.length; for (let i = 1; i <= 4; i++) k.dyn.children[no - i].visible = false; block(k, x => Y1 - o + 0.022 * (1 - (x / xs) ** 2), x => Math.min(Y1 - o, H(x, Z)), -xs, xs, Z, Z + 0.004, m(0xa9d3ee, { roughness: 0.3 }), 80); for (let i = 0; i < 7; i++) k.ball(0.012 + 0.006 * wuerfel(i), 0x5e564c, -xs * 0.7 + 1.4 * xs * i / 6, H((-xs * 0.7 + 1.4 * xs * i / 6), Z) + 0.016, Z + 0.004); k.label(V(0, Y1 - 0.02, 0.1), T(L3('Gletscher', '冰川', 'glacier'))); k.arrow(V(0, Y1 + 0.06, -0.3), V(0, Y1 + 0.06, -0.02), 0.01, 0xc0392b); }
    else { const n = 40, pts = Array.from({ length: n + 1 }, (_, i) => { const z = -Z + 2 * Z * i / n, x = kr(z) + (ei(s) ? 0.07 * Math.sin(z * 9) : 0) + (f.D ? 0 : 0.045 * Math.sin(z * 7)); return V(x, H(x, z) + 0.006, z); }); const tb = k.tube(pts, ei(s) ? 0.011 : 0.016, m(0x2f78bd, { roughness: 0.25 })); if (ei(s)) { for (let i = 0; i < 12; i++) k.add(new THREE.ConeGeometry(0.014, 0.05, 10), m(0x2f6b34), (wuerfel(i) - 0.5) * 0.34, grund(0) + 0.03, (wuerfel(i + 40) - 0.5) * 0.9); const st = k.add(new THREE.IcosahedronGeometry(0.035, 0), m(0x6f675c), -0.13, grund(0.25) + 0.028, 0.27); st.rotation.set(0.4, 0.7, 0.2); k.label(V(-0.13, grund(0.25) + 0.06, 0.27), T(L3('Granitblock', '花岗岩块', 'granite block'))); } else k.label(V(pts[30].x, pts[30].y + 0.01, pts[30].z), T(L3('Fluss', '河流', 'river'))); }
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.tal3d = makeSim({ modell });
