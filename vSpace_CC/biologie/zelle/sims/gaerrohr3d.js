/* Yeast in fermentation tubes – lesson L-C11, built on mathe/idee/sims/kit3d.js (ES module).
   keys z sugar 'ohne' | 'trauben' | 'haushalt' | 'milch' | 'laktase' (lactose + enzyme lactase) | 'staerke', T 5 | 20 | 35 | 50 | 65 °C, t minutes 0…60 step 5
   seen '<z>:<T>' at t ≥ 40. Volume = rate · max(0, t − 10); 6.0 mL after 40 min with glucose at 35 °C. Model values. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
const Z = { ohne: [0, L3('ohne Zucker', '不加糖', 'no sugar')], trauben: [1, L3('Traubenzucker', '葡萄糖', 'glucose')], haushalt: [0.9, L3('Haushaltszucker', '蔗糖（白糖）', 'household sugar')], milch: [0, L3('Milchzucker', '乳糖', 'lactose')], laktase: [0.75, L3('Milchzucker + Laktase', '乳糖 + 乳糖酶', 'lactose + lactase')], staerke: [0.05, L3('Stärke', '淀粉', 'starch')] }, FT = { 5: 0.05, 20: 0.35, 35: 1, 50: 0.3, 65: 0 };
const vol = (s, t = s.t) => Math.min(12, 0.2 * Z[s.z][0] * FT[s.T] * Math.max(0, t - 10));
const modell = {
  cam: [V(0.2, 0.6, 1.55), V(0, 0.36, 0)], schem: s => (s.reihe === 'T' ? L3('Gas nach 40 Minuten gegen Temperatur', '40 分钟后气体量与温度', 'Gas after 40 minutes against temperature') : L3('Gas nach 40 Minuten', '40 分钟后的气体量', 'Gas after 40 minutes')),
  init: { z: 'trauben', T: 35, t: 0, reihe: 'z' },
  ctl: { z: { t: 'seg', many: true, label: L3('Hefe und Wasser mit', '酵母和水，加上', 'Yeast and water with'), opts: Object.keys(Z).map(x => [x, Z[x][1]]), on: s => { s.t = 0; } }, T: { t: 'seg', label: L3('Wasserbad', '水浴', 'Water bath'), opts: [5, 20, 35, 50, 65].map(x => [x, x + ' °C']), on: s => { s.t = 0; } }, t: { t: 'sl', min: 0, max: 60, step: 5, fmt: v => nz(v) + ' min', label: L3('Zeit', '时间', 'Time') } },
  see: s => (s.hide || s.t < 40 ? [] : [s.z + ':' + s.T]),
  ro: s => fill(L3('Nach {t} min: {v} mL Gas', '{t} min 后：{v} mL 气体', 'After {t} min: {v} mL of gas'), { t: s.t, v: nz(vol(s), 1) }),
  draw(s, g) {
    if (s.reihe === 'T') { const a = g.axes({ x0: 0, x1: 70, y0: 0, y1: 7, xs: [5, 20, 35, 50, 65], ys: [0, 2, 4, 6], xl: T(L3('Temperatur in °C', '温度 °C', 'temperature in °C')), yl: 'mL' }); if (s.hide) return; const p = [5, 20, 35, 50, 65].filter(x => s.seen.includes(s.z + ':' + x)).map(x => [x, vol({ z: s.z, T: x }, 40)]); if (p.length > 1) g.path(p.map(([x, y]) => [a.X(x), a.Y(y)]), 'stroke:' + COL.blue + ';stroke-width:1.5'); p.forEach(([x, y]) => a.dot(x, y, COL.blue, 4)); return; }
    Object.keys(Z).forEach((z, i) => { const y = 16 + i * 27, v = vol({ z, T: s.T }, 40), da = !s.hide && s.seen.includes(z + ':' + s.T); g.tx(150, y + 11, T(Z[z][1]), 11, 'end', z === s.z ? COL.red : 'var(--text)', 600); if (da) { g.rect(158, y, Math.max(1.5, v * 20), 15, 'fill:' + COL.blue); g.tx(164 + v * 20, y + 12, nz(v, 1) + ' mL', 11, 'start', 'var(--text)', 700); } else g.tx(160, y + 12, '?', 12, 'start', 'var(--muted)', 700); });
  },
  build(s, k) {
    tisch(k, 1.5, 0.9); const v = s.hide ? 0 : vol(s), R = 0.07, H = 0.62, x0 = -0.12, x1 = 0.28, y0 = 0.09, brue = 0xd8c69a, lm = () => { const m = k.glass(brue, 0.82); m.side = THREE.FrontSide; return m; }; k.box(0.62, 0.03, 0.3, 0x59626a, 0.08, 0.018, 0);
    /* closed arm on the left, open bulb on the right, joined at the bottom */
    const gas = Math.min(H - 0.05, v * 0.045), fl = H - gas; k.cyl(R - 0.006, fl, lm(), x0, y0 + fl / 2, 0, 32).renderOrder = 1; k.add(new THREE.CylinderGeometry(R, R, H, 32, 1, true), k.glass(GLAS, 0.3), x0, y0 + H / 2, 0).renderOrder = 3; const d = k.add(new THREE.SphereGeometry(R, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), k.glass(GLAS, 0.35), x0, y0 + H, 0); d.scale.y = 0.5; d.renderOrder = 3;
    const rm = k.tube([V(x0, y0 + 0.01, 0), V(x0 + 0.02, y0 - 0.02, 0), V(0.08, y0 - 0.035, 0), V(x1 - 0.02, y0 - 0.02, 0), V(x1, y0 + 0.05, 0)], 0.035, 0xffffff); rm.material = k.glass(brue, 0.85); const hB = 0.12 + gas * 0.42, rB = 0.11; k.cyl(rB - 0.006, hB, lm(), x1, y0 + 0.02 + hB / 2, 0, 32).renderOrder = 1; k.add(new THREE.CylinderGeometry(rB, rB, 0.46, 32, 1, true), k.glass(GLAS, 0.3), x1, y0 + 0.25, 0).renderOrder = 3;
    for (let i = 0; i <= 12; i++) k.box(i % 5 ? 0.02 : 0.04, 0.003, 0.003, 0x26303a, x0, y0 + H - i * 0.045, R + 0.002); [0, 5, 10].forEach(m => k.label(V(x0 - 0.2, y0 + H - m * 0.045 - 0.035, 0), m + ' mL')); k.box(0.24, 0.12, 0.03, s.T > 40 ? 0xc4482c : s.T < 10 ? 0x4b9fd0 : 0x3b7f6f, 0.62, 0.08, 0.15); k.label(V(0.62, 0.16, 0.15), s.T + ' °C'); k.label(V(x1 + 0.12, y0 + 0.52, 0), T(Z[s.z][1]));
    const bl = []; for (let i = 0; i < 14; i++) bl.push([k.ball(0.007 + (i % 3) * 0.002, k.glass(0xffffff, 0.85), 0, 0, 0), i]); return { bl, t: 0, fl, y0, x0 };
  },
  frame(s, dt, f) { const r = s.hide || s.t < 10 ? 0 : Z[s.z][0] * FT[s.T]; f.t += Math.min(dt, 0.05); f.bl.forEach(([b, i]) => { b.visible = i < r * 14 - 0.2; const q = (f.t * 0.3 + i * 0.217) % 1; b.position.set(f.x0 + Math.sin(i * 5) * 0.045, f.y0 + q * f.fl, Math.cos(i * 7) * 0.045); }); }
};
window.Sims = window.Sims || {};
window.Sims.gaerrohr3d = makeSim({ modell });
