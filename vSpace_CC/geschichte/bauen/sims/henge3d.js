/* Stonehenge: hauling, raising and lifting the stones – lesson HA-B09, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'zug' (stein 'blau' | 'sarsen', bo 'gras' | 'holz' | 'fett') | 'heben' (wi tilt 0…75 step 15) | 'sturz' (arm long lever arm 1…4 m)
   seen 'z:<stein>:<bo>' · 'h:<wi>' · 's:<arm>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.henge3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, gruppe, keil } from '../../shared/figuren.js';
const w = x => s => s.teil === x, PI = Math.PI;
const STEIN = 0xa9a79c, BO = { gras: L3('Gras', '草地', 'grass'), holz: L3('Holzbahn', '木轨道', 'wooden track'), fett: L3('Holzbahn mit Fett', '抹了油脂的木轨道', 'greased wooden track') }, ST = { blau: L3('Blaustein, 3 t', '蓝砂岩，3 t', 'bluestone, 3 t'), sarsen: L3('Sarsenstein, 25 t', '砂岩漂砾，25 t', 'sarsen, 25 t') };
const kraft = s => (s.teil === 'zug' ? Z.reibZug(Z.HENGE.stein[s.stein], Z.HENGE.mu[s.bo]) : s.teil === 'heben' ? Z.kippkraft(s.wi) : Z.hebelkraft(s.arm));
const modell = {
  cam: [V(0.5, 1.0, 2.1), V(0, 0.22, 0)], schem: L3('Nötige Kraft', '需要的力', 'Force needed'),
  init: { teil: 'zug', stein: 'blau', bo: 'gras', wi: 0, arm: 1 },
  ctl: { stein: { t: 'seg', label: L3('Stein', '石头', 'Stone'), opts: Object.entries(ST), vis: w('zug') }, bo: { t: 'seg', label: L3('Untergrund', '地面', 'Ground'), opts: Object.entries(BO), vis: w('zug') }, wi: { t: 'sl', min: 0, max: 75, step: 15, fmt: v => v + '°', label: L3('So weit steht der Stein schon', '石头已经立起的角度', 'How far the stone is already up'), vis: w('heben') }, arm: { t: 'sl', min: 1, max: 4, step: 1, fmt: v => v + ' m', label: L3('Langer Arm des Hebels', '杠杆的长臂', 'Long arm of the lever'), vis: w('sturz') } },
  see: s => (s.hide ? [] : s.teil === 'zug' ? [`z:${s.stein}:${s.bo}`] : s.teil === 'heben' ? ['h:' + s.wi] : ['s:' + s.arm]),
  ro: s => fill(L3('Kraft: {f} kN. Das schaffen {n} Menschen.', '力：{f} kN，需要 {n} 个人。', 'Force: {f} kN. That takes {n} people.'), { f: nz(kraft(s) / 1000, 1), n: Z.helfer(kraft(s)) }),
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; } const bar = (B, max) => B.forEach(([n, f, an], i) => { const y = 24 + i * (150 / B.length); g.tx(16, y, T(n), 10, 'start', 'var(--text)', an ? 700 : 500); g.rect(16, y + 5, f / max * 230, 12, `fill:${an ? COL.blue : 'var(--line)'}`); g.tx(22 + f / max * 230, y + 15, Z.helfer(f) + T(L3(' Menschen', ' 人', ' people')), 10, 'start', 'var(--text)', an ? 700 : 500); });
    if (s.teil === 'zug') { const t = Z.HENGE.stein[s.stein]; bar(Object.keys(BO).map(b => [BO[b], Z.reibZug(t, Z.HENGE.mu[b]), b === s.bo]), t * 5000); return; } if (s.teil === 'sturz') { bar([1, 2, 3, 4].map(a => [a + ' m', Z.hebelkraft(a), a === s.arm]), 8750); return; }
    const a = g.axes({ x0: 0, x1: 90, y0: 0, y1: 140, xs: [0, 15, 30, 45, 60, 75, 90], ys: [0, 50, 100], xl: '°', yl: 'kN' }); a.fn(x => Z.kippkraft(x) / 1000, COL.blue, 2.6); a.dot(s.wi, Z.kippkraft(s.wi) / 1000, COL.red, 5);
  },
  build(s, k) {
    k.box(2.6, 0.02, 1.4, 0x9db27a, 0, -0.01, 0); const reihe = (n, x0, z0) => { const m = Math.min(n, 120), sp = m > 40 ? 6 : 3, d = m > 40 ? 0.052 : 0.075; for (let i = 0; i < m; i++) mensch(k, x0 + Math.floor(i / sp) * d, 0, z0 + (i % sp - (sp - 1) / 2) * 0.075, 0.085, [0x7a5a3a, 0x5f6f4a, 0x8a4f3a][i % 3]); };
    if (s.teil === 'zug') {
      const g = s.stein === 'sarsen', L = g ? 0.56 : 0.24, H = g ? 0.1 : 0.06, B = g ? 0.17 : 0.09, x = -0.8; if (s.bo !== 'gras') { [-0.07, 0.07].forEach(z => k.box(2.4, 0.014, 0.03, s.bo === 'fett' ? 0xb88a4a : 0x8a6238, 0, 0.007, z)); for (let q = -1.15; q < 1.2; q += 0.1) k.box(0.03, 0.008, 0.24, 0x6f4e2c, q, 0.003, 0); }
      [-0.06, 0.06].forEach(z => k.box(L * 1.15, 0.03, 0.028, 0x5e3f22, x, 0.03, z)); k.box(L, H, B, STEIN, x, 0.045 + H / 2, 0); k.rod(V(x + L / 2, 0.05, 0), V(1.1, 0.05, 0), 0.006, 0xc9b27a); k.label(V(x, H + 0.13, 0), T(ST[s.stein])); if (!s.hide) { const n = Z.helfer(kraft(s)); reihe(n, x + L / 2 + 0.14, 0); if (n > 120) k.label(V(0.75, 0.2, 0), fill(L3('{n} Menschen (hier 120)', '{n} 人（图中画了 120 人）', '{n} people (120 shown)'), { n })); }
      return;
    }
    if (s.teil === 'heben') {
      const wi = (s.hide ? 0 : s.wi) * Z.RAD, L = 0.82, px = -0.35; k.box(0.2, 0.012, 0.24, 0x4a3522, px + 0.02, 0.004, 0); keil(k, 0, 0.18, 0.06, -0.12, 0.12, 0x7a5a36).position.set(px - 0.33, -0.05, -0.12); const S = k.box(L, 0.1, 0.17, STEIN, L / 2 - 0.1, 0.05, 0), G = gruppe(k, S); G.position.set(px, 0.015, 0); G.rotation.z = PI - wi; const sp = V(px - (L - 0.1) * Math.cos(wi), 0.015 + (L - 0.1) * Math.sin(wi), 0);
      S.position.y = -0.05; const bock = V(0.12, 0.62, 0); [-0.14, 0.14].forEach(z => k.rod(V(0.12, 0, z), bock, 0.012, 0x6a4527)); k.rod(sp, bock, 0.006, 0xc9b27a); k.rod(bock, V(0.55, 0.06, 0), 0.006, 0xc9b27a); if (!s.hide) { const n = Z.helfer(kraft(s)); reihe(n, 0.5, 0); if (n > 120) k.label(V(0.9, 0.2, 0), fill(L3('{n} Menschen (hier 120)', '{n} 人（图中画了 120 人）', '{n} people (120 shown)'), { n })); k.label(V(px - 0.1, 0.92, 0), s.wi + '°'); } return;
    }
    const y0 = 0.3; [-0.42, 0.18].forEach(x => { k.box(0.17, 0.62, 0.13, STEIN, x, 0.31, -0.3); k.ball(0.028, 0x8f8d83, x, 0.63, -0.3); }); for (let i = 0; i < 6; i++) for (let q = 0; q < 5; q++) { const o = i % 2 ? k.box(0.95, 0.045, 0.04, 0x8a6238, -0.12, 0.025 + i * 0.045, -0.1 + q * 0.1) : k.box(0.04, 0.045, 0.45, 0x7a5430, -0.55 + q * 0.215, 0.025 + i * 0.045, 0.1); o.castShadow = false; }
    k.box(0.78, 0.09, 0.14, STEIN, -0.12, y0 + 0.02, 0.05); k.label(V(-0.12, y0 + 0.16, 0.05), '7 t'); const f = 0.2, a = s.hide ? 1 : s.arm, d = V(0.27 + 0.05, y0 - 0.02, 0.05); k.box(0.05, 0.05, 0.12, 0x5e3f22, d.x, 0.275, 0.05); k.rod(V(d.x - 0.07, y0 - 0.02, 0.05), V(d.x + a * f, y0 + 0.02 + a * 0.02, 0.05), 0.014, 0xb98a5a); if (!s.hide) { const n = Z.helfer(kraft(s)); for (let i = 0; i < n; i++) mensch(k, d.x + a * f - 0.02 + (i % 4) * 0.075, 0, 0.0 + Math.floor(i / 4) * 0.075, 0.13, 0x5f6f4a); }
  }
};
window.Sims = window.Sims || {};
window.Sims.henge3d = makeSim({ modell });
