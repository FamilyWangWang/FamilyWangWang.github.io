/* Effervescent tablet: collecting gas over water – lesson R-B14, built on mathe/idee/sims/kit3d.js (ES module).
   keys m tablet in g 0.5 | 1 | 1.5, T water temperature 10 | 25 | 40 °C, pulver, satt (water already saturated with CO₂), t time in s 0…240
   seen 'e:<m>:<T>:<pulver>:<satt>' when the reaction is over (t ≥ 5 τ) · 'h:<T>:<pulver>' half time passed. Gas 100 mL per g; 30 mL dissolve in fresh water. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, kolben, GLAS } from '../../../shared/labor3.js';
const TAU = { 10: 48, 25: 24, 40: 12 }, tau = s => TAU[s.T] * (s.pulver ? 0.3 : 1), Vmax = s => 100 * s.m - (s.satt ? 0 : 30), vol = (s, t = s.t) => Math.max(0, Vmax(s) * (1 - Math.exp(-t / tau(s))));
const KEY = s => [s.m, s.T, Number(s.pulver), Number(s.satt)].join(':');
const modell = {
  cam: [V(0.35, 0.85, 2.0), V(0.05, 0.36, 0)], schem: L3('Gasvolumen gegen Zeit', '气体体积与时间', 'Gas volume against time'),
  init: { m: 1, T: 25, pulver: false, satt: false, t: 0 },
  ctl: {
    m: { t: 'seg', label: L3('Stück der Tablette', '泡腾片的量', 'Piece of the tablet'), opts: [[0.5, L3('0,5 g', '0.5 g', '0.5 g')], [1, '1 g'], [1.5, L3('1,5 g', '1.5 g', '1.5 g')]], on: s => { s.t = 0; } },
    T: { t: 'seg', label: L3('Wasser', '水温', 'Water'), opts: [[10, '10 °C'], [25, '25 °C'], [40, '40 °C']], on: s => { s.t = 0; } },
    pulver: { t: 'tog', label: L3('Tablette zerstoßen', '把药片捣碎', 'Crush the tablet'), on: s => { s.t = 0; } },
    satt: { t: 'tog', label: L3('Wasser vorher mit CO₂ sättigen', '事先让水溶满 CO₂', 'Saturate the water with CO₂ first'), on: s => { s.t = 0; } },
    t: { t: 'sl', min: 0, max: 240, step: 5, fmt: v => nz(v) + ' s', label: L3('Zeit', '时间', 'Time') }
  },
  see: s => (s.hide ? [] : [s.t >= 5 * tau(s) && 'e:' + KEY(s), s.t >= 5 && 'l:' + KEY(s)].filter(Boolean)),
  ro: s => fill(L3('Nach {t} s: {v} mL Gas im Messzylinder', '{t} s 后：量筒里有 {v} mL 气体', 'After {t} s: {v} mL of gas in the cylinder'), { t: s.t, v: nz(vol(s), 0) }),
  draw(s, g) { const a = g.axes({ x0: 0, x1: 240, y0: 0, y1: 160, xs: [0, 60, 120, 180, 240], ys: [0, 50, 100, 150], xl: T(L3('Zeit in s', '时间 s', 'time in s')), yl: 'mL' }); if (s.hide) return; const alt = s.seen.filter(x => x.startsWith('e:') && x !== 'e:' + KEY(s)); alt.slice(-3).forEach(x => { const [m, Te, p, q] = x.slice(2).split(':').map(Number); a.fn(t => vol({ m, T: Te, pulver: !!p, satt: !!q }, t), COL.grey, 1.3, 0, 240, '4 3'); }); if (s.t) a.fn(t => vol(s, t), COL.red, 2.4, 0, s.t); a.dot(s.t, vol(s), COL.red, 4); },
  build(s, k) {
    tisch(k, 1.9, 0.95); const v = s.hide ? 0 : vol(s); kolben(k, -0.55, 0.01, 0, 0.17, 0.36, 0.45, s.T === 10 ? 0x9cc9de : s.T === 40 ? 0xe0b7a0 : 0xb9d5df, 0.7); k.cyl(0.058, 0.06, 0x7a4a2c, -0.55, 0.39, 0, 24);
    const rest = s.hide ? 1 : Math.exp(-s.t / tau(s)); if (s.pulver) { for (let i = 0; i < 26 * rest; i++) k.ball(0.007, 0xf6e7c0, -0.55 + Math.cos(i * 2.4) * 0.11 * Math.sqrt(i / 26), 0.026, Math.sin(i * 2.4) * 0.11 * Math.sqrt(i / 26)); } else if (rest > 0.02) k.cyl(0.06 * Math.cbrt(s.m * rest) + 0.004, 0.022 * Math.cbrt(rest), 0xf6e7c0, -0.55, 0.028, 0, 28);
    k.tube([V(-0.55, 0.36, 0), V(-0.55, 0.52, 0), V(-0.42, 0.58, 0), V(-0.2, 0.5, 0), V(-0.02, 0.3, 0), V(0.12, 0.09, 0), V(0.28, 0.055, 0), V(0.36, 0.09, 0)], 0.012, 0xd9d2c0);
    k.box(0.86, 0.02, 0.44, k.glass(GLAS, 0.5), 0.42, 0.012, 0); [[0.42, 0.22, 0.86, 0.008], [0.42, -0.22, 0.86, 0.008], [-0.01, 0, 0.008, 0.44], [0.85, 0, 0.008, 0.44]].forEach(([x, z, b, d]) => { k.box(b, 0.26, d, k.glass(GLAS, 0.25), x, 0.14, z).renderOrder = 5; }); const m = k.glass(0x86bfda, 0.4); m.side = THREE.FrontSide; k.box(0.84, 0.18, 0.42, m, 0.42, 0.11, 0).renderOrder = 2;
    const yu = 0.1, Hz = 0.68, R = 0.085, leer = Hz * v / 170; k.add(new THREE.CylinderGeometry(R, R, Hz, 32, 1, true), k.glass(GLAS, 0.35), 0.36, yu + Hz / 2, 0).renderOrder = 6; k.cyl(R, 0.012, k.glass(GLAS, 0.6), 0.36, yu + Hz, 0, 32); const wm = k.glass(0x6fb0d2, 0.6); wm.side = THREE.FrontSide; k.cyl(R - 0.006, Hz - leer - 0.01, wm, 0.36, yu + (Hz - leer) / 2, 0, 32).renderOrder = 3; for (let i = 1; i <= 16; i++) k.box(i % 5 ? 0.03 : 0.055, 0.003, 0.003, 0x26303a, 0.36, yu + Hz - Hz * i * 10 / 170, R + 0.002); [50, 100, 150].forEach(x => k.label(V(0.52, yu + Hz - Hz * x / 170 - 0.035, 0.05), x + ' mL'));
    const bl = []; for (let i = 0; i < 16; i++) bl.push([k.ball(0.008 + (i % 3) * 0.003, k.glass(0xffffff, 0.75), 0, 0, 0), i % 2, i]); return { bl, t: 0 };
  },
  frame(s, dt, f) { const r = s.hide || !s.t ? 0 : Math.exp(-s.t / tau(s)) * Math.min(2, 24 / tau(s)); f.t += Math.min(dt, 0.05); f.bl.forEach(([b, art, i]) => { b.visible = r > 0.03 && i < 16 * Math.min(1, r * 1.4 + 0.1); const q = (f.t * (0.5 + (i % 4) * 0.12) + i * 0.37) % 1; if (art) b.position.set(-0.55 + Math.sin(i * 5) * 0.06 * (1 - q * 0.4), 0.05 + q * 0.12, Math.cos(i * 7) * 0.06); else b.position.set(0.36 + Math.sin(i * 3 + q * 4) * 0.02, 0.12 + q * 0.3, Math.cos(i * 3) * 0.02); }); }
};
window.Sims = window.Sims || {};
window.Sims.brause3d = makeSim({ modell });
