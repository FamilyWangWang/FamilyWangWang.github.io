/* Contractile vacuole of Paramecium, counted – lesson L-C12, built on mathe/idee/sims/kit3d.js (ES module).
   keys salz 0 | 0.1 | 0.2 | 0.3 %, zelle 1 | 2 | 3 (individuals differ by 10 %), Te 10 | 20 | 30 °C, t stopwatch 0…60 s, f guess (strokes per minute)
   seen '<salz>:<zelle>:<Te>' at t = 60. Strokes per minute (6 − 20·salt)·person·temperature as in L-B02; diameter before a stroke 12 µm → 905 µm³. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const PERS = { 1: 1, 2: 1.1, 3: 0.9 }, FT = { 10: 0.5, 20: 1, 30: 1.6 }, hub = s => Math.max(0, 6 - 20 * s.salz) * PERS[s.zelle] * FT[s.Te], per = s => (hub(s) > 0.01 ? 60 / hub(s) : 1e9), phase = (s, t) => { const p = per(s); if (p > 1e6) return 0.35; const q = (t / p) % 1; return q < 0.92 ? Math.cbrt(q / 0.92) : 1 - (q - 0.92) / 0.08; }, zahl = s => Math.floor(s.t / per(s) + 1e-6);
const modell = {
  cam: [V(0.15, 0.95, 1.5), V(0, 0.05, 0)], schem: L3('Durchmesser des vorderen Bläschens gegen Zeit', '前伸缩泡的直径与时间', 'Diameter of the front vacuole against time'),
  init: { salz: 0, zelle: 1, Te: 20, t: 0, f: 0 },
  ctl: {
    salz: { t: 'seg', label: L3('Salz im Wasser', '水中的盐', 'Salt in the water'), opts: [0, 0.1, 0.2, 0.3].map(x => [x, L3(String(x).replace('.', ',') + ' %', x + ' %', x + ' %')]), on: s => { s.t = 0; } }, zelle: { t: 'seg', label: L3('Zelle Nr.', '第几个细胞', 'Cell no.'), opts: [1, 2, 3].map(x => [x, String(x)]), on: s => { s.t = 0; } }, Te: { t: 'seg', label: L3('Temperatur', '温度', 'Temperature'), opts: [10, 20, 30].map(x => [x, x + ' °C']), on: s => { s.t = 0; } },
    t: { t: 'sl', min: 0, max: 60, step: 1, fmt: v => nz(v) + ' s', label: L3('Stoppuhr', '秒表', 'Stopwatch') }, f: { t: 'sl', min: 0, max: 10, step: 1, fmt: v => nz(v), label: L3('Deine Zählung: Stöße in 60 s', '你数到：60 s 内收缩次数', 'Your count: strokes in 60 s') }
  },
  see: s => (s.hide || s.t < 60 ? [] : [[s.salz, s.zelle, s.Te].join(':')]),
  ro: s => fill(L3('{t} s: Durchmesser {d} µm', '{t} s：直径 {d} µm', '{t} s: diameter {d} µm'), { t: s.t, d: nz(12 * phase(s, s.t), 1) }),
  draw(s, g) { const a = g.axes({ x0: 0, x1: 62, y0: 0, y1: 14, xs: [0, 10, 20, 30, 40, 50, 60], ys: [0, 4, 8, 12], xl: T(L3('Zeit in s', '时间 s', 'time in s')), yl: 'µm' }); if (s.hide) return; if (s.t) a.fn(t => 12 * phase(s, t), COL.blue, 1.8, 0, s.t); a.dot(s.t, 12 * phase(s, s.t), COL.red, 4); },
  build(s, k) {
    k.box(2.2, 0.03, 1.2, 0xcfe3e8, 0, -0.17, 0, false); const zk = k.ball(1, k.glass(0xb9d9c0, 0.45), 0, 0, 0); zk.scale.set(0.72, 0.2, 0.25); zk.renderOrder = 2; zk.rotation.z = 0.02;
    const im = []; for (let i = 0; i < 150; i++) { const y = 1 - (i + 0.5) / 150 * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996, n = V(y, Math.cos(a) * r, Math.sin(a) * r), p = V(n.x * 0.72, n.y * 0.2, n.z * 0.25), d = V(n.x / 0.72, n.y / 0.2, n.z / 0.25).normalize(); im.push([k.rod(p, p.clone().addScaledVector(d, 0.055), 0.0025, 0x6f9a82), a]); }
    const kern = k.ball(0.11, 0x7a5aa0, 0.02, 0, 0.02); kern.scale.set(1.5, 0.7, 0.8); k.ball(0.035, 0x9a7ac0, 0.17, 0.02, 0.08); [[-0.2, 0.1, 0.05], [-0.26, -0.09, 0.045], [0.25, -0.1, 0.05], [0.32, 0.05, 0.04]].forEach(([x, z, r]) => k.ball(r, 0x9c7a3a, x, 0.02, z)); const mund = k.ball(0.07, k.glass(0x4a7a5a, 0.6), -0.02, 0.02, 0.2); mund.scale.set(1.8, 0.5, 0.5);
    const mach = x => { const c = V(x, 0.07, 0), st = []; for (let i = 0; i < 7; i++) { const a = i * Math.PI * 2 / 7; st.push(k.rod(c.clone().add(V(Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05)), c.clone().add(V(Math.cos(a) * 0.14, -0.015, Math.sin(a) * 0.1)), 0.008, 0x4f9ccc)); } const b = k.ball(0.075, k.glass(0x2f8fd0, 0.9), c.x, c.y, c.z); b.renderOrder = 4; return b; };
    const v = mach(-0.44), h = mach(0.44); k.label(V(-0.44, 0.27, 0), T(L3('vorderes Bläschen', '前伸缩泡', 'front vacuole'))); k.label(V(0.44, 0.27, 0), T(L3('hinteres Bläschen', '后伸缩泡', 'rear vacuole'))); k.label(V(0.05, -0.12, 0.42), T(L3('Zellkern', '细胞核', 'nucleus')) + ' · 200 µm');
    const q = Math.max(0.08, s.hide ? 0.5 : phase(s, s.t)), q2 = Math.max(0.08, s.hide ? 0.5 : phase(s, s.t + per(s) / 2 % 1e6)); v.scale.setScalar(q); h.scale.setScalar(q2); return {};
  }
};
window.Sims = window.Sims || {};
window.Sims.vakuole3d = makeSim({ modell });
