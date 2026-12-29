/* Cress and salt: dose and effect – lesson J-B18, built on mathe/idee/sims/kit3d.js (ES module).
   keys c salt in g/L 0…10 step 2, t days 0…5, spuel seeds rinsed with tap water after day 5 and left for 5 more days, tipp
   seen 'd:<c>' (day 5) · 's:<c>' (rinsed). 20 seeds per dish; GEKEIMT / LANG after 5 days, NACH after rinsing (model values). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const CS = [0, 2, 4, 6, 8, 10], G = { 0: 19, 2: 18, 4: 15, 6: 10, 8: 4, 10: 1 }, L = { 0: 45, 2: 40, 4: 31, 6: 19, 8: 8, 10: 3 }, NACH = { 0: 19, 2: 19, 4: 19, 6: 18, 8: 18, 10: 17 };
const zahl = s => (s.spuel ? NACH[s.c] : Math.round(G[s.c] * [0, 0.1, 0.55, 0.85, 0.95, 1][s.t])), lang = s => (s.spuel ? 45 - s.c * 0.5 : L[s.c] * [0, 0.05, 0.2, 0.45, 0.72, 1][s.t]);
const modell = {
  cam: [V(0.35, 0.75, 1.2), V(0, 0.08, 0)], schem: s => (s.spuel ? L3('Gekeimte Samen: vor und nach dem Spülen', '发芽数：冲洗前与冲洗后', 'Germinated seeds: before and after rinsing') : L3('Gekeimte Samen von 20 nach 5 Tagen', '5 天后 20 粒中发芽的粒数', 'Germinated seeds out of 20 after 5 days')),
  init: { c: 0, t: 5, spuel: false, tipp: 0 },
  ctl: {
    c: { t: 'sl', min: 0, max: 10, step: 2, fmt: v => nz(v) + ' g/L', label: L3('Salz im Gießwasser', '浇水中的盐', 'Salt in the water'), on: s => { s.spuel = false; } },
    t: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => nz(v), label: L3('Tag', '第几天', 'Day'), vis: s => !s.spuel },
    spuel: { t: 'tog', label: L3('Samen mit Leitungswasser spülen, 5 Tage warten', '用自来水冲洗种子，再等 5 天', 'Rinse the seeds with tap water, wait 5 days') },
    tipp: { t: 'seg', label: L3('Die Hälfte keimt nicht mehr bei etwa', '约在多少时一半不发芽', 'Half no longer germinate at about'), opts: [[2, '2 g/L'], [6, '6 g/L'], [10, '10 g/L']] }
  },
  see: s => (s.hide ? [] : s.spuel ? ['s:' + s.c] : s.t === 5 ? ['d:' + s.c] : []),
  ro: s => fill(L3('{n} von 20 Samen gekeimt · mittlere Länge {l} mm', '20 粒中发芽 {n} 粒 · 平均长度 {l} mm', '{n} of 20 seeds germinated · mean length {l} mm'), { n: zahl(s), l: nz(lang(s), 0) }),
  draw(s, g) { const a = g.axes({ x0: 0, x1: 11, y0: 0, y1: 22, xs: CS, ys: [0, 5, 10, 15, 20], xl: T(L3('Salz in g/L', '盐 g/L', 'salt in g/L')), yl: '' }); if (s.hide) return; const q = CS.filter(c => s.seen.includes('d:' + c)); if (q.length > 1) g.path(q.map(c => [a.X(c), a.Y(G[c])]), 'stroke:' + COL.green + ';stroke-width:1.6'); q.forEach(c => a.dot(c, G[c], COL.green, 4)); CS.filter(c => s.seen.includes('s:' + c)).forEach(c => a.dot(c, NACH[c], COL.blue, 4)); if (!s.spuel && s.t < 5) a.dot(s.c, zahl(s), COL.grey, 4); },
  build(s, k) {
    k.box(1.5, 0.03, 0.95, 0xd8c7a4, 0, -0.011, 0); k.cyl(0.36, 0.02, k.glass(0xcfe6ee, 0.6), 0, 0.014, 0, 64); k.add(new THREE.CylinderGeometry(0.37, 0.37, 0.07, 64, 1, true), k.glass(0xcfe6ee, 0.35), 0, 0.04, 0).renderOrder = 4; k.cyl(0.345, 0.012, 0xf7f7f2, 0, 0.03, 0, 64);
    const n = s.hide ? 0 : zahl(s), l = s.hide ? 0 : lang(s) * 0.0052; for (let i = 0; i < 20; i++) { const r = 0.3 * Math.sqrt((i + 0.5) / 20), a = i * 2.39996, x = Math.cos(a) * r, z = Math.sin(a) * r, o = k.ball(0.014, 0x9a4f22, x, 0.044, z); o.scale.set(1.3, 0.7, 0.8); o.rotation.y = i; if ((i * 7) % 20 >= n) continue; const h = l * (0.86 + 0.28 * ((i * 0.618) % 1)), dx = Math.cos(i * 1.7) * h * 0.12, dz = Math.sin(i * 1.7) * h * 0.12, t = V(x + dx, 0.042 + h, z + dz); if (h < 0.004) continue; k.tube([V(x, 0.042, z), V(x + dx * 0.3, 0.042 + h * 0.55, z + dz * 0.3), t], 0.0045, 0xdfe8c4); if (h > 0.03) [-1, 1].forEach(d => { const b = k.ball(0.017, 0x4f9a3a, t.x + d * 0.015, t.y, t.z); b.scale.set(1, 0.3, 0.6); }); }
    k.label(V(0, 0.02, 0.45), s.spuel ? T(L3('nach dem Spülen', '冲洗以后', 'after rinsing')) : s.c + ' g/L'); k.cyl(0.055, 0.14, k.glass(0x9cc7dc, 0.6), 0.55, 0.075, -0.15, 32); k.label(V(0.55, 0.17, -0.15), s.c && !s.spuel ? T(L3('Salzwasser', '盐水', 'salt water')) : T(L3('Leitungswasser', '自来水', 'tap water')));
  }
};
window.Sims = window.Sims || {};
window.Sims.kresse3d = makeSim({ modell });
