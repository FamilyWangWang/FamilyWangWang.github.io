/* Thin-layer chromatography of leaf pigments – lesson T-C10, built on mathe/idee/sims/kit3d.js (ES module).
   keys lauf distance of the solvent front in mm 0…80, tief true = start line below the solvent, probe 'spinat' | 'herbst' | 'x', tipp '' | 'a' | 'b' | 'c', tupf true = marks at pigment centres
   seen '<probe>:<lauf>:<tief>'. Rf values of our solvent: carotene 0.95, chlorophyll a 0.65, chlorophyll b 0.45, xanthophyll 0.25. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
const F = { car: [0.95, 0xe89b1c, '#e89b1c', L3('Carotin', '胡萝卜素', 'carotene')], a: [0.65, 0x1f8f6a, '#1f8f6a', L3('Chlorophyll a', '叶绿素 a', 'chlorophyll a')], b: [0.45, 0x86a92c, '#86a92c', L3('Chlorophyll b', '叶绿素 b', 'chlorophyll b')], xan: [0.25, 0xe6cf2e, '#c9b31a', L3('Xanthophyll', '叶黄素', 'xanthophyll')] };
const IN = { spinat: ['car', 'a', 'b', 'xan'], herbst: ['car', 'xan'], x: ['car', 'b'] }, NAME = { spinat: L3('Spinat', '菠菜', 'spinach'), herbst: L3('gelbes Herbstblatt', '秋天的黄叶', 'yellow autumn leaf'), x: L3('unbekannt', '未知样品', 'unknown') };
const nix = s => s.lauf === 0 || s.tief;
const modell = {
  cam: [V(0.25, 0.8, 2.3), V(0.05, 0.55, 0)], schem: L3('Die Platte (Startlinie unten, Front oben)', '薄层板（下为起点线，上为溶剂前沿）', 'The plate (start line below, front above)'),
  init: { lauf: 0, tief: false, probe: 'spinat', tipp: '' },
  ctl: {
    probe: { t: 'seg', label: L3('Probe', '样品', 'Sample'), opts: ['spinat', 'herbst'].map(p => [p, NAME[p]]) },
    lauf: { t: 'sl', min: 0, max: 80, step: 20, fmt: v => nz(v) + ' mm', label: L3('Laufmittel gestiegen', '展开剂上升', 'Solvent has risen') },
    tief: { t: 'tog', label: L3('Startlinie unter dem Laufmittel', '起点线浸在展开剂里', 'Start line below the solvent') },
    tipp: { t: 'seg', many: true, label: L3('Welche Farbstoffe sind drin?', '含有哪些色素？', 'Which pigments are in it?'), opts: [['a', L3('Carotin und Chlorophyll a', '胡萝卜素和叶绿素 a', 'carotene and chlorophyll a')], ['b', L3('Carotin und Chlorophyll b', '胡萝卜素和叶绿素 b', 'carotene and chlorophyll b')], ['c', L3('Xanthophyll und Chlorophyll b', '叶黄素和叶绿素 b', 'xanthophyll and chlorophyll b')]], vis: s => s.probe === 'x' }
  },
  see: s => (s.hide ? [] : [s.probe + ':' + s.lauf + ':' + Number(s.tief)]),
  ro: s => (s.tief ? T(L3('Die Farbe löst sich ins Laufmittel. Auf der Platte läuft nichts.', '颜色溶进了展开剂，板上什么也没走。', 'The colour dissolves into the solvent. Nothing runs on the plate.')) : s.lauf === 0 ? T(L3('Noch nicht gestartet', '还没开始', 'Not started yet')) : fill(L3('Front {f} mm · Flecken bei {q} mm', '前沿 {f} mm · 斑点在 {q} mm', 'Front {f} mm · spots at {q} mm'), { f: s.lauf, q: IN[s.probe].map(i => nz(F[i][0] * s.lauf, 0)).join(' · ') })),
  draw(s, g) {
    const Y = v => 158 - v * 1.72; g.rect(20, 10, 90, 162, 'fill:none;stroke:var(--muted)'); g.line(20, Y(0), 110, Y(0), 'stroke:var(--muted);stroke-dasharray:3 2'); g.tx(116, Y(0) + 3, T(L3('Start', '起点', 'start')), 10, 'start', 'var(--text)', 600); if (s.hide) return;
    if (nix(s)) { g.s.el('ellipse', { cx: 65, cy: Y(0), rx: 13, ry: s.tief ? 2 : 5, style: 'fill:' + (s.probe === 'herbst' ? '#d9b21f' : '#4c7f35') + (s.tief ? ';opacity:.4' : '') }); return; }
    g.line(20, Y(s.lauf), 110, Y(s.lauf), 'stroke:' + COL.blue + ';stroke-width:1.5'); g.tx(210, 14, T(L3('Front', '前沿', 'front')) + ' ' + s.lauf + ' mm', 10, 'start', COL.blue, 700);
    IN[s.probe].forEach(i => { const [r, , c, n] = F[i], y = Y(r * s.lauf); g.s.el('ellipse', { cx: 65, cy: y, rx: 14, ry: Math.min(6, 1 + s.lauf * 0.06), style: 'fill:' + c }); if (s.lauf >= 40) g.tx(116, y + 4, nz(r * s.lauf, 0) + ' mm' + (s.probe === 'x' ? '' : '  ' + T(n)), 10, 'start', 'var(--text)', 600); });
  },
  build(s, k) {
    tisch(k, 1.6, 0.8); const M = 0.0082, y0 = 0.17, H = 0.82, b = 0.34; k.cyl(0.36, 0.015, k.glass(GLAS, 0.5), 0, 0.012, 0, 48); const m = k.glass(s.tief && !s.hide ? 0xa9bd55 : 0xe4ecd6, 0.5); m.side = THREE.FrontSide; const h = s.tief ? 0.2 : 0.1; k.cyl(0.352, h, m, 0, 0.02 + h / 2, 0, 48).renderOrder = 2; k.add(new THREE.CylinderGeometry(0.36, 0.36, 1.02, 48, 1, true), k.glass(GLAS, 0.16), 0, 0.51, 0).renderOrder = 4; k.cyl(0.375, 0.02, k.glass(GLAS, 0.45), 0, 1.03, 0, 48).renderOrder = 4;
    k.box(b, H, 0.012, 0xfbfaf4, 0, 0.03 + H / 2, 0); const z = 0.0075, linie = (y, c) => k.box(b - 0.02, 0.004, 0.002, c, 0, y, z); linie(y0, 0x8a8f94);
    const fleck = (y, c, rx, ry, op = 0.9) => { const o = k.add(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op }), 0, y, z + 0.001, false); o.scale.set(rx, ry, 1); };
    if (s.hide || nix(s)) fleck(y0, s.probe === 'herbst' ? 0xd9b21f : 0x4c7f35, 0.045, s.tief && !s.hide ? 0.006 : 0.016, s.tief && !s.hide ? 0.35 : 0.95);
    else { const yf = y0 + s.lauf * M; k.box(b - 0.004, yf - 0.03, 0.001, k.glass(0xc9d6b4, 0.3), 0, (yf + 0.03) / 2, z - 0.0005); linie(yf, 0x2f6fae); IN[s.probe].forEach(i => { const [r, c, , n] = F[i]; fleck(y0 + r * s.lauf * M, c, 0.055, 0.006 + s.lauf * 0.00025); if (s.lauf >= 60 && s.probe !== 'x') k.label(V(0.36, y0 + r * s.lauf * M - 0.03, 0.1), T(n)); }); }
    k.label(V(0, 1.06, 0), T(NAME[s.probe]));
  }
};
window.Sims = window.Sims || {};
window.Sims.blattfarben3d = makeSim({ modell });
