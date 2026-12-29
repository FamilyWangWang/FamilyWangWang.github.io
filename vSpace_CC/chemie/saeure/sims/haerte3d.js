/* Water hardness by EDTA titration – lesson H-C07, built on mathe/idee/sims/kit3d.js (ES module).
   keys pr sample 'regen' | 'leitung' | 'gekocht' | 'x', v EDTA added in mL 0…25 step 0.5, d guess °dH, zeig particles magnified
   seen 'u:<pr>' when the colour has changed (v ≥ equivalence, ≤ +1 mL) · 'zuviel:<pr>'. Sample 50 mL, EDTA 0.0100 mol/L: c = V·0.01/50; 1 mmol/L = 5.6 °dH. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, kolben, buerette, misch } from '../../../shared/labor3.js';
const AEQ = { regen: 0.5, leitung: 15, gekocht: 5, x: 10 }, NAME = { regen: L3('Regenwasser', '雨水', 'rainwater'), leitung: L3('Leitungswasser', '自来水', 'tap water'), gekocht: L3('Leitungswasser, abgekocht', '煮沸过的自来水', 'tap water, boiled'), x: L3('Probe X', '样品 X', 'sample X') };
const um = s => s.v >= AEQ[s.pr], farbe = s => { const r = AEQ[s.pr] - s.v; return um(s) ? 0x2f5fd0 : r <= 0.5 ? 0x7a4fb0 : 0xc0305a; };
const modell = {
  cam: [V(0.3, 0.85, 1.95), V(0.05, 0.46, 0)], schem: L3('Calcium-Teilchen und EDTA', '钙离子与 EDTA', 'Calcium particles and EDTA'),
  init: { pr: 'leitung', v: 0, d: 0 },
  ctl: { pr: { t: 'seg', many: true, label: L3('Probe (50 mL)', '样品（50 mL）', 'Sample (50 mL)'), opts: ['regen', 'leitung', 'gekocht'].map(x => [x, NAME[x]]), vis: s => s.pr !== 'x', on: s => { s.v = 0; } }, v: { t: 'sl', min: 0, max: 25, step: 0.5, fmt: v => nz(v, 1) + ' mL', label: L3('EDTA-Lösung zugegeben', '加入的 EDTA 溶液', 'EDTA solution added') }, d: { t: 'seg', label: L3('Die Härte ist etwa', '硬度约为', 'The hardness is about'), opts: [[5.6, '5,6'], [11.2, '11,2'], [16.8, '16,8']].map(([x, l]) => [x, L3(l + ' °dH', l.replace(',', '.') + ' °dH', l.replace(',', '.') + ' °dH')]) } },
  see: s => (s.hide ? [] : [um(s) && s.v <= AEQ[s.pr] + 1 && 'u:' + s.pr, s.v > AEQ[s.pr] + 1 && 'zuviel:' + s.pr].filter(Boolean)),
  ro: s => fill(L3('{v} mL EDTA: Die Lösung ist {f}', '{v} mL EDTA：溶液呈{f}', '{v} mL EDTA: the solution is {f}'), { v: nz(s.v, 1), f: T(um(s) ? L3('blau', '蓝色', 'blue') : AEQ[s.pr] - s.v <= 0.5 ? L3('violett', '紫色', 'violet') : L3('weinrot', '酒红色', 'wine red')) }),
  draw(s, g) { g.rect(14, 12, 312, 128, 'fill:none;stroke:var(--line)'); if (s.hide) { g.tx(170, 84, '?', 26, 'middle', COL.red, 700); return; } const n = Math.round(AEQ[s.pr] * 2), e = Math.round(s.v * 2), m = Math.max(n, e); for (let i = 0; i < Math.min(50, m); i++) { const x = 34 + (i % 10) * 30, y = 28 + Math.floor(i / 10) * 24; if (i < e) g.path([[x - 9, y - 7], [x - 9, y + 7], [x + 9, y + 7], [x + 9, y - 7]], 'stroke:' + COL.blue + ';stroke-width:2.5'); if (i < n) g.s.el('circle', { cx: x, cy: y, r: 5, style: 'fill:' + (i < e ? '#8a97a0' : COL.red) }); } g.dot(28, 156, COL.red, 5); g.tx(38, 160, T(L3('Calcium, frei', '游离的钙', 'calcium, free')), 10, 'start', 'var(--text)', 600); g.path([[178, 149], [178, 162], [194, 162], [194, 149]], 'stroke:' + COL.blue + ';stroke-width:2.5'); g.tx(202, 160, 'EDTA', 10, 'start', 'var(--text)', 600); },
  build(s, k) {
    tisch(k, 1.7, 0.95); kolben(k, 0, 0.01, 0, 0.2, 0.4, 0.42 + s.v * 0.003, s.hide ? 0xc0305a : farbe(s), 0.85); buerette(k, 0, 0.56, 0, 1 - s.v / 26); k.box(0.42, 0.006, 0.42, 0xf7f7f4, 0, 0.007, 0); k.label(V(-0.4, 0.2, 0.1), T(NAME[s.pr])); k.label(V(0.42, 1.02, -0.1), 'EDTA 0' + T(L3(',', '.', '.')) + '01 mol/L');
    const x0 = 0.62; k.cyl(0.05, 0.11, 0xd9d2c0, x0, 0.06, 0.2, 24); k.cyl(0.035, 0.03, 0x2f3b44, x0, 0.13, 0.2, 24); k.label(V(x0, 0.17, 0.2), T(L3('Puffer pH 10', '缓冲液 pH 10', 'buffer pH 10'))); const tr = k.ball(0.009, 0xdfeaf0, 0, 0.42, 0); return { tr, t: 0 };
  },
  frame(s, dt, f) { f.t += Math.min(dt, 0.05); const q = (f.t * 0.9) % 1; f.tr.visible = !s.hide && s.v > 0 && s.v < 25; f.tr.position.y = 0.46 - q * q * 0.26; }
};
window.Sims = window.Sims || {};
window.Sims.haerte3d = makeSim({ modell });
