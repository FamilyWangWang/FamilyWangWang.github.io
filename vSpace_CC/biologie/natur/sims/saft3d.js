/* How water rises in a tree – lesson J-C08, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'zug' (which drive reaches how high?) | 'tag' (flow and trunk through the day)
   zug: antrieb 'kapillar' 0.7 m | 'pumpe' 10 m | 'blatt' 130 m; baum 'apfel' 5 m | 'buche' 30 m | 'mammut' 115 m      seen 'z:<antrieb>:<baum>'
   tag: uhr 0…24, wetter 'sonne' | 'regen'; fluss(uhr, wetter) in litres per hour, the trunk shrinks by up to 0.2 mm    seen 'u:<uhr>:<wetter>'
   Registers window.Sims.saft3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x; let uhr = 0;
export const GRENZE = { kapillar: 0.7, pumpe: 10, blatt: 130 }, BAUM = { apfel: 5, buche: 30, mammut: 115 };
export const fluss = (t, wet) => (t > 5 && t < 21 ? 40 * Math.sin(Math.PI * (t - 5) / 16) * (wet === 'regen' ? 0.1 : 1) : 0), schwund = (t, wet) => 0.2 * fluss(t, wet) / 40;
const AN = { kapillar: L3('nur enge Röhren', '只靠细管', 'narrow tubes only'), pumpe: L3('Vakuumpumpe oben', '顶上装真空泵', 'vacuum pump on top'), blatt: L3('Blätter verdunsten', '叶子蒸腾', 'leaves evaporate') }, BN = { apfel: L3('Apfelbaum 5 m', '苹果树 5 m', 'apple tree 5 m'), buche: L3('Buche 30 m', '山毛榉 30 m', 'beech 30 m'), mammut: L3('Mammutbaum 115 m', '巨杉 115 m', 'redwood 115 m') };
const hoch = s => Math.min(GRENZE[s.antrieb], BAUM[s.baum]), zf = (r, i, a) => { const q = Math.sin(i * 73.1 + a) * 9173.13; return q - Math.floor(q); };
const modell = {
  cam: [V(0.35, 0.95, 2.25), V(0, 0.58, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'zug', antrieb: 'kapillar', baum: 'apfel', uhr: 0, wetter: 'sonne' },
  ctl: {
    baum: { t: 'seg', many: true, label: L3('Baum', '树', 'Tree'), opts: Object.keys(BAUM).map(x => [x, BN[x]]), vis: w('zug') },
    antrieb: { t: 'seg', many: true, label: L3('Was hebt das Wasser?', '什么把水提上去？', 'What lifts the water?'), opts: Object.keys(GRENZE).map(x => [x, AN[x]]), vis: w('zug') },
    uhr: { t: 'sl', min: 0, max: 24, step: 1, fmt: v => v + ' h', label: L3('Uhrzeit', '时刻', 'Time of day'), vis: w('tag') },
    wetter: { t: 'seg', label: L3('Wetter', '天气', 'Weather'), opts: [['sonne', L3('Sonne', '晴', 'sun')], ['regen', L3('Regen', '雨', 'rain')]], vis: w('tag') }
  },
  see: s => (s.hide ? [] : s.teil === 'zug' ? [`z:${s.antrieb}:${s.baum}`] : [`u:${s.uhr}:${s.wetter}`]),
  ro: s => { if (s.teil === 'zug') { const h = hoch(s), H = BAUM[s.baum]; return fill(L3('Wasser steigt {h} m hoch. ', '水上升 {h} m。', 'The water rises {h} m. '), { h: nz(h, 1) }) + T(h >= H ? L3('Der Wipfel wird versorgt.', '树梢有水了。', 'The top is supplied.') : L3('Der Wipfel bleibt trocken.', '树梢还是干的。', 'The top stays dry.')); } const d = schwund(s.uhr, s.wetter); return fill(L3('Wasserstrom {q} Liter pro Stunde · Stamm {d} mm', '水流每小时 {q} 升 · 树干 {d} mm', 'water flow {q} litres per hour · trunk {d} mm'), { q: nz(fluss(s.uhr, s.wetter), 0), d: d < 0.005 ? '±0' : sg(-d, 2) }); },
  draw(s, g) {
    if (s.teil === 'zug') { const H = BAUM[s.baum], Y = v => 158 - v / H * 128; g.line(20, 158, 326, 158, 'stroke:var(--text);stroke-width:1'); g.line(20, Y(H), 326, Y(H), `stroke:${COL.green};stroke-width:1.5;stroke-dasharray:5 4`); g.tx(326, Y(H) - 6, fill(L3('Wipfel {h} m', '树梢 {h} m', 'top {h} m'), { h: H }), 9.5, 'end', COL.green, 700);
      Object.keys(GRENZE).forEach((a, i) => { const x = 38 + i * 100, da = !s.hide && (s.seen.includes(`z:${a}:${s.baum}`) || s.antrieb === a), v = Math.min(H, GRENZE[a]); if (da) { g.rect(x, Y(v), 56, Math.max(1.5, 158 - Y(v)), `fill:${COL.blue};opacity:${a === s.antrieb ? 1 : 0.5}`); g.tx(x + 28, Y(v) + (v / H > 0.8 ? 16 : -5), nz(v, 1) + ' m', 10.5, 'middle', v / H > 0.8 ? '#fff' : 'var(--text)', 700); } else g.tx(x + 28, 148, '?', 14, 'middle', COL.red, 700); g.tx(x + 28, 172, T(AN[a]), 8.5, 'middle', a === s.antrieb ? COL.red : 'var(--text)', 600); }); return; }
    const X = t => 36 + t * 12, Y1 = q => 76 - q * 1.35, Y2 = d => 112 + d * 210; g.tx(36, 14, T(L3('Wasserstrom in Liter pro Stunde', '水流（升/小时）', 'water flow in litres per hour')), 9.5, 'start', COL.blue, 700); g.tx(36, 102, T(L3('Dicke des Stamms in mm', '树干粗细的变化（mm）', 'thickness of the trunk in mm')), 9.5, 'start', COL.gold, 700); [0, 6, 12, 18, 24].forEach(t => { g.line(X(t), 22, X(t), 156, 'stroke:var(--line);stroke-width:.7'); g.tx(X(t), 170, t, 8.5); }); [0, 20, 40].forEach(q => g.tx(31, Y1(q) + 3, q, 8.5, 'end')); [0, 0.1, 0.2].forEach(d => g.tx(31, Y2(d) + 3, d ? sg(-d, 1) : 0, 8.5, 'end')); g.line(36, 76, 324, 76, 'stroke:var(--text);stroke-width:.8');
    if (s.hide) { g.tx(180, 60, '?', 20, 'middle', COL.red, 700); g.tx(180, 142, '?', 20, 'middle', COL.red, 700); return; }
    const t = [...Array(49).keys()].map(i => i / 2); g.path(t.map(x => [X(x), Y1(fluss(x, s.wetter))]), `stroke:${COL.blue};stroke-width:2`); g.path(t.map(x => [X(x), Y2(schwund(x, s.wetter))]), `stroke:${COL.gold};stroke-width:2`); g.dot(X(s.uhr), Y1(fluss(s.uhr, s.wetter)), COL.blue, 5); g.dot(X(s.uhr), Y2(schwund(s.uhr, s.wetter)), COL.gold, 5);
  },
  build(s, k) {
    const h = s.hide, zug = s.teil === 'zug', H = zug ? BAUM[s.baum] : 30, S = 1.1 / H, y0 = 0.1, Q = zug ? (s.antrieb === 'blatt' ? 25 : 0) : fluss(s.uhr, s.wetter), nadel = zug && s.baum === 'mammut', nacht = !zug && !h && (s.uhr < 6 || s.uhr > 20), R = 0.062 * (zug || h ? 1 : 1 - 1.3 * schwund(s.uhr, s.wetter));
    k.box(2.0, y0, 0.8, k.mat(0x8a6a48, { roughness: 1 }), 0, y0 / 2, 0); k.box(2.0, 0.012, 0.8, k.mat(0x7fa85c, { roughness: 1 }), 0, y0 + 0.006, 0); for (let i = 0; i < 7; i++) { const a = i * 0.9; k.tube([V(0, y0 + 0.05, 0), V(0.12 * Math.cos(a), y0 + 0.012, 0.12 * Math.sin(a)), V(0.3 * Math.cos(a), y0 - 0.02, 0.26 * Math.sin(a))], 0.014, 0x7a5a3c); }
    const top = y0 + 1.1, holz = k.glass(nadel ? 0x9a5a3a : 0x8f7355, 0.42); k.cyl(R, 1.0, holz, 0, y0 + 0.5, 0, 40); k.cyl(R * 1.02, 0.95, k.mat(nadel ? 0x8a4f35 : 0x8f8272, { roughness: 1 }), 0, y0 + 0.475, -0.03).scale.set(1, 1, 0.55);
    const auf = zug ? hoch(s) * S : 1.1, bl = [], A = []; const laub = k.glass(nadel ? 0x3f7048 : 0x5e9a46, 0.62), n = nadel ? 26 : 30; for (let i = 0; i < n; i++) { const t = i / n, a = i * 2.4, hh = nadel ? 0.42 + 0.66 * t : 0.62 + 0.42 * zf(0, i, 1), r = nadel ? 0.24 * (1 - t) + 0.03 : 0.34 * Math.sqrt(zf(0, i, 5)) * (hh > 0.95 ? 0.6 : 1), p = V(r * Math.cos(a), y0 + hh, r * Math.sin(a) - 0.04); const b = k.add(new THREE.IcosahedronGeometry(nadel ? 0.075 - 0.03 * t : 0.125, 1), laub, p.x, p.y, p.z); if (nadel) b.scale.y = 0.6; bl.push(p); if (i % 3 === 0) { const st = V(0, y0 + hh - (nadel ? 0 : 0.18), 0); k.rod(st, p, 0.01, 0x7a624a); A.push([st, p]); } }
    if (!h || !zug) { k.cyl(0.026, auf >= 1.05 ? 1.0 : Math.max(0.006, auf), 0x2f7fd0, 0, y0 + 0.01 + (auf >= 1.05 ? 1.0 : Math.max(0.006, auf)) / 2, 0.012, 20); if (auf >= 1.05) A.forEach(([a, b]) => k.rod(a, b, 0.0125, 0x2f7fd0)); }
    k.rod(V(-0.62, y0, 0.1), V(-0.62, top, 0.1), 0.006, 0x333a40); [0, 0.5, 1].forEach(t => { k.rod(V(-0.65, y0 + 1.1 * t, 0.1), V(-0.59, y0 + 1.1 * t, 0.1), 0.005, 0x333a40); k.label(V(-0.74, y0 + 1.1 * t - 0.035, 0.1), nz(H * t, 1) + ' m'); });
    const m = 1.7 * S; k.cyl(m * 0.13, m * 0.8, 0xc0504a, -0.42, y0 + 0.012 + m * 0.4, 0.2); k.ball(m * 0.11, 0xe3b592, -0.42, y0 + 0.012 + m * 0.9, 0.2);
    if (zug && s.antrieb === 'pumpe') { k.box(0.16, 0.1, 0.12, 0x5f6b76, 0, top + 0.02, 0.05); k.cyl(0.03, 0.05, 0xc44832, 0, top + 0.095, 0.05); k.label(V(0, top + 0.12, 0.05), T(L3('Pumpe', '泵', 'pump'))); }
    if (zug && !h) k.label(V(0.2, y0 + Math.min(1.0, auf) - 0.02, 0.12), nz(hoch(s), 1) + ' m'); if (!zug && !h) { const so = s.uhr >= 5 && s.uhr <= 21, a = Math.PI * (s.uhr - 5) / 16; if (so && s.wetter === 'sonne') k.ball(0.06, new THREE.MeshBasicMaterial({ color: 0xffc83d }), -0.9 * Math.cos(a), 0.9 + 0.5 * Math.sin(a), -0.5); if (s.wetter === 'regen') for (let i = 0; i < 60; i++) { const x = zf(0, i, 2) * 1.8 - 0.9, y = 0.3 + zf(0, i, 3) * 1.1, z = zf(0, i, 4) * 0.7 - 0.35; k.rod(V(x, y, z), V(x, y - 0.05, z), 0.002, 0x7aa7d0); } if (nacht) k.ball(0.045, 0xe8ecef, 0.75, 1.3, -0.5); k.label(V(0.34, y0 + 0.12, 0.1), T(L3('Stamm (Schrumpfen stark übertrieben)', '树干（收缩大大夸张）', 'trunk (shrinking greatly exaggerated)'))); }
    const da = []; if (!h && Q > 0.5) { const nn = Math.round(8 + Q * 0.9); for (let i = 0; i < nn; i++) { const p = bl[i % bl.length]; da.push([k.ball(0.009, k.glass(0x9fd0f5, 0.9), 0, 0, 0), p, i / nn, zf(0, i, 8) - 0.5]); } } const tr = []; if (!h && Q > 0.5) for (let i = 0; i < 6; i++) tr.push([k.ball(0.017, 0xd6ecff, 0, 0, 0.034), i / 6]);
    return { da, tr, Q, y0 };
  },
  frame(s, dt, o) { const d = Math.min(dt, 0.1); uhr += d; o.da.forEach(e => { const t = (uhr * 0.35 + e[2]) % 1; e[0].position.set(e[1].x * (1 + 0.3 * t) + e[3] * 0.1, e[1].y + 0.05 + 0.28 * t, e[1].z + 0.12); }); o.tr.forEach(e => { e[1] = (e[1] + d * o.Q / 90) % 1; e[0].position.y = o.y0 + 0.03 + 0.95 * e[1]; }); }
};
window.Sims = window.Sims || {};
window.Sims.saft3d = makeSim({ modell });
