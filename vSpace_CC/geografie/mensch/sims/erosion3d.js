/* Soil erosion – lesson GM-B02, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'hang' (plant cover and slope) | 'schutz' (farming a 20 % slope with four methods)
   hang:   decke wald 0.1 | wiese 0.5 | acker 20 t per hectare and year at 10 %; neigung 5 (·0.5) | 10 (·1) | 20 (·3) %   seen 'h:<decke>:<neigung>'
   schutz: art ab (up and down) 60 | quer 30 | hecken 15 | terrassen 5 t                                       seen 'm:<art>'
   15 t per hectare = 1 mm of soil; 30 cm of soil last 300·15/loss years.   Registers window.Sims.erosion3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, wuerfel as W } from '../../shared/relief.js';
import { baum, regen, haus } from '../../shared/orte.js';
const DE = { wald: [0.1, L3('Wald', '森林', 'forest')], wiese: [0.5, L3('Wiese', '草地', 'meadow')], acker: [20, L3('nackter Acker', '裸露的耕地', 'bare field')] }, NF = { 5: 0.5, 10: 1, 20: 3 };
const AR = { ab: [60, L3('hangabwärts pflügen', '顺坡耕作', 'ploughing downhill')], quer: [30, L3('quer pflügen', '横坡耕作', 'ploughing across')], hecken: [15, L3('quer mit Hecken', '横坡加树篱', 'across with hedges')], terrassen: [5, L3('Terrassen', '梯田', 'terraces')] };
export const verlust = s => (s.teil === 'hang' ? DE[s.decke][0] * NF[s.neigung] : AR[s.art][0]), dauer = t => 4500 / t;
const w = x => s => s.teil === x, t1 = x => nz(x, 2); let uhr = 0;
const modell = {
  cam: [V(0.75, 1.15, 1.75), V(0, 0.28, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'hang', decke: 'wald', neigung: 10, art: 'ab' },
  ctl: {
    decke: { t: 'seg', label: L3('Was wächst am Hang?', '坡上长着什么？', 'What grows on the slope?'), opts: Object.keys(DE).map(x => [x, DE[x][1]]), vis: w('hang') },
    neigung: { t: 'seg', label: L3('Gefälle', '坡度', 'Gradient'), opts: [5, 10, 20].map(x => [x, L3(x + ' %', x + ' %', x + ' %')]), vis: w('hang') },
    art: { t: 'seg', many: true, label: L3('Wie wird der Hang bewirtschaftet?', '怎样耕种这个坡？', 'How is the slope farmed?'), opts: Object.keys(AR).map(x => [x, AR[x][1]]), vis: w('schutz') }
  },
  see: s => (s.hide ? [] : s.teil === 'hang' ? [`h:${s.decke}:${s.neigung}`] : ['m:' + s.art]),
  ro: s => fill(L3('Verlust: {v} t Boden pro Hektar und Jahr', '流失：每公顷每年 {v} t 土壤', 'loss: {v} t of soil per hectare and year'), { v: t1(verlust(s)) }),
  draw(s, g) {
    if (s.teil === 'hang') { g.tx(170, 16, T(L3('Bodenverlust in t pro Hektar und Jahr', '土壤流失（t / 公顷 / 年）', 'Soil loss in t per hectare and year')), 9.5, 'middle', 'var(--text)', 700); [5, 10, 20].forEach((n, j) => g.tx(150 + j * 68, 38, n + ' %', 9.5, 'middle', 'var(--text)', 700)); Object.keys(DE).forEach((d, i) => { const y = 48 + i * 36; g.tx(14, y + 20, T(DE[d][1]), 9, 'start', 'var(--text)', 600); [5, 10, 20].forEach((n, j) => { const k = !s.hide && s.seen.includes(`h:${d}:${n}`), v = DE[d][0] * NF[n]; g.rect(118 + j * 68, y, 64, 31, `fill:${k ? (v > 5 ? COL.red : COL.green) : 'none'};opacity:.85;stroke:${d === s.decke && n === s.neigung ? 'var(--text)' : 'var(--line)'}`); g.tx(150 + j * 68, y + 20, k ? t1(v) : '?', 11, 'middle', k ? '#fff' : 'var(--muted)', 700); }); }); return; }
    g.tx(170, 14, T(L3('So lange reichen 30 cm Boden', '30 cm 厚的土能维持多久', 'How long 30 cm of soil will last')), 9.5, 'middle', 'var(--text)', 700); Object.keys(AR).forEach((a, i) => { const y = 24 + i * 36, k = !s.hide && s.seen.includes('m:' + a), j = dauer(AR[a][0]); g.tx(16, y + 10, T(AR[a][1]), 9, 'start', 'var(--text)', a === s.art ? 700 : 500); if (k) { g.rect(16, y + 14, j * 0.26, 12, 'fill:' + (j < 200 ? COL.red : COL.green)); g.tx(22 + j * 0.26, y + 24, fill(L3('{j} Jahre', '{j} 年', '{j} years'), { j: sg(j) }), 9.5, 'start', 'var(--text)', 700); } else g.tx(16, y + 25, '?', 11, 'start'); });
  },
  build(s, k) {
    const h = s.hide, sch = s.teil === 'schutz', st = sch ? 20 : s.neigung, G = { 5: 0.12, 10: 0.24, 20: 0.42 }[st], a = sch ? (h ? 'ab' : s.art) : s.decke, Z = 0.46, X = x => (x + 0.85) / 1.5, tr = a === 'terrassen', ho = u => 0.16 + G * (1 - Math.min(1, Math.max(0, u))), v = h ? 0 : verlust(s), N = 7;
    const rin = z => { let r = 0; if (!h && v > 9) for (let i = 0; i < 7; i++) { const q = Math.abs(z + 0.4 - i * 0.133 - 0.03 * W(i)); r = Math.max(r, 1 - q / 0.018); } return Math.max(0, r) * Math.min(0.05, v * 0.0008); };
    const H = (x, z) => { const u = X(x); if (u > 1) return 0.16 - (u > 1.06 ? 0.05 : 0); if (tr) { const n = Math.floor(u * N), f = u * N - n; return ho((n + 0.5) / N) + (f > 0.86 ? 0.014 : 0); } let y = ho(u); if (a === 'ab') y += 0.007 * Math.sin(z * 90); if (a === 'quer' || a === 'hecken') y += 0.007 * Math.sin(u * 130); if (u > 0.12) y -= rin(z + 0.02 * Math.sin(u * 6)) * Math.min(1, (u - 0.12) * 2) * (a === 'quer' ? 0.6 : 1); return y; };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 300, nz: 150, H, y0: 0.02, side: 0x8d7a60, color: (x, z) => { const u = X(x); if (u > 1.06) return 0xb9a27a; if (u > 1) return 0x9bb77a; if (a === 'wald') return 0x5d7f45; if (a === 'wiese') return 0x86b257; if (tr) return (u * N) % 1 > 0.86 ? 0x8d857a : 0x8fbf6a; return rin(z + 0.02 * Math.sin(u * 6)) > 0.004 && u > 0.12 ? 0xb58a55 : 0x7a5636; } });
    const br = Math.min(1, v / 20), fl = k.box(0.13, 0.03, 2 * Z - 0.002, k.glass(new THREE.Color(0x3f86c4).lerp(new THREE.Color(0x9a6a3a), h ? 0 : br), 0.8), 0.785, 0.13, 0); fl.castShadow = false;
    if (a === 'wald') for (let i = 0; i < 46; i++) { const x = -0.8 + 1.38 * W(i), z = (W(i + 90) - 0.5) * 0.86; baum(k, x, H(x, z), z, 1.5 + 0.7 * W(i + 50), i % 3 ? 0x3f7a3a : 0x5b9148); }
    if (a === 'hecken') [0.22, 0.45, 0.68, 0.9].forEach(u => { for (let i = 0; i < 17; i++) { const x = u * 1.5 - 0.85, z = -0.43 + i * 0.054; k.ball(0.03, 0x4c8a42, x, H(x, z) + 0.018, z); } });
    if (tr) { const im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.007, 0.035, 5), k.mat(0x3f8a3a), N * 36), O = new THREE.Object3D(); let c = 0; for (let n = 0; n < N; n++) for (let i = 0; i < 36; i++) { const u = (n + 0.12 + 0.3 * (i % 3)) / N, x = u * 1.5 - 0.85, z = -0.43 + Math.floor(i / 3) * 0.078; O.position.set(x, ho((n + 0.5) / N) + 0.016, z); O.updateMatrix(); im.setMatrixAt(c++, O.matrix); } k.dyn.add(im); }
    haus(k, 0.69, 0.16, -0.36, 0.8); k.label(V(0.79, 0.16, 0.36), T(L3('Bach', '小溪', 'stream'))); k.label(V(-0.7, H(-0.7, 0) + (a === 'wald' ? 0.2 : 0.09), 0), sch && h ? '?' : T((sch ? AR : DE)[a][1]));
    const r = regen(k, 130, -0.84, 0.84, 0.2, 1, Z - 0.02), nb = h ? 0 : Math.min(60, Math.round(v * 2)); let im = null; if (nb) { im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 8, 6), k.mat(0x9a5a2c), nb); im.frustumCulled = false; k.dyn.add(im); } return { r, im, nb, H, tr };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); o.r.step(uhr); if (!o.im) return; const O = new THREE.Object3D(); for (let i = 0; i < o.nb; i++) { const u = (uhr * 0.16 + W(i)) % 1, x = -0.7 + 1.46 * u, z = -0.4 + (i % 7) * 0.133 + 0.03 * W(i % 7); O.position.set(x, o.H(x, z) + 0.008, Math.max(-0.44, Math.min(0.44, z - 0.02 * Math.sin((x + 0.85) / 1.5 * 6)))); O.updateMatrix(); o.im.setMatrixAt(i, O.matrix); } o.im.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.erosion3d = makeSim({ modell });
