/* A power line made of seven strands: parallel resistances – lesson E-C22, built on mathe/idee/sims/kit3d.js (ES module).
   model: every aluminium strand 0.7 Ω/km, strands joined only at the ends, total current 700 A (direct-current picture); a steel core has 6 times the resistance of an aluminium strand; 110 000 V to the neighbouring cable.
   keys teil 'riss' (n 1 … 7 intact strands) | 'stahl' (k 0 aluminium core, 1 steel core) | 'vogel' (d 5 … 50 cm between the feet, b 0 both feet on one cable, 1 touching the second cable)
   seen 'n:<n>' · 'k:<k>' · 'd:<d>' (b 0) · 'b:1'. Registers window.Sims.siebendraht3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), R1 = 0.7, I0 = 700;
const leit = s => { const g = []; for (let i = 0; i < 7; i++) g.push(s.teil === 'riss' ? (i < s.n ? 1 / R1 : 0) : i === 0 && (s.teil === 'vogel' || s.k === 1) && s.teil === 'stahl' ? 1 / (6 * R1) : 1 / R1); const G = g.reduce((a, b) => a + b, 0); return { R: 1 / G, I: g.map(x => I0 * x / G) }; };
const spg = s => (s.b ? 110000 : I0 * 0.1 / 1000 * s.d / 100), volt = u => (u < 1 ? nz(u * 1000, 1) + ' mV' : nz(u) + ' V'), P7 = [[0, 0], ...[0, 1, 2, 3, 4, 5].map(i => [2 * Math.cos(Math.PI / 6 + i * Math.PI / 3), 2 * Math.sin(Math.PI / 6 + i * Math.PI / 3)])];
const modell = {
  cam: [V(0.25, 0.95, 2.0), V(0, 0.48, 0)], schem: s => (s.teil === 'vogel' ? L3('Spannung am Vogel (jeder Strich: mal 10)', '鸟身上的电压（每一格：十倍）', 'Voltage across the bird (each mark: times 10)') : L3('Querschnitt: Strom in jedem Draht', '横截面：每根线中的电流', 'Cross-section: current in each strand')), init: { teil: 'riss', n: 7, k: 0, d: 5, b: 0 },
  ctl: {
    n: { t: 'sl', min: 1, max: 7, step: 1, fmt: v => nz(v), label: L3('Heile Drähte', '完好的导线', 'Intact strands'), vis: w('riss') },
    k: { t: 'seg', label: L3('Draht in der Mitte', '中间的导线', 'Strand in the middle'), opts: [[0, L3('Aluminium', '铝', 'aluminium')], [1, L3('Stahl', '钢', 'steel')]], vis: w('stahl') },
    d: { t: 'sl', min: 5, max: 50, step: 5, fmt: v => nz(v) + ' cm', label: L3('Abstand der Füße', '两脚的距离', 'Distance between the feet'), vis: s => s.teil === 'vogel' && !s.b },
    b: { t: 'seg', label: L3('Der Vogel berührt', '鸟接触', 'The bird touches'), opts: [[0, L3('nur ein Seil', '只有一根电缆', 'only one cable')], [1, L3('auch das Nachbarseil', '还有相邻的电缆', 'the neighbouring cable too')]], vis: w('vogel') }
  },
  see: s => (s.hide ? [] : [s.teil === 'riss' ? 'n:' + s.n : s.teil === 'stahl' ? 'k:' + s.k : s.b ? 'b:1' : 'd:' + s.d]),
  ro: s => { const z = leit(s); return s.teil === 'vogel' ? fill(L3('Zwischen den Berührungsstellen liegen {u}.', '两个接触点之间的电压是 {u}。', 'There are {u} between the points of contact.'), { u: volt(spg(s)) }) : s.teil === 'stahl' ? fill(L3('Seil: {r} Ω je Kilometer. Durch die Mitte fließen {p} % des Stroms.', '电缆：每千米 {r} Ω。中间的导线通过 {p}% 的电流。', 'Cable: {r} Ω per kilometre. {p}% of the current flows through the middle.'), { r: nz(z.R, 3), p: nz(z.I[0] / 7, 1) }) : fill(L3('Seil: {r} Ω je Kilometer. Jeder heile Draht: {i} A. Wärme im Seil: {p} kW je Kilometer.', '电缆：每千米 {r} Ω。每根完好的导线：{i} A。电缆发热：每千米 {p} kW。', 'Cable: {r} Ω per kilometre. Each intact strand: {i} A. Heat in the cable: {p} kW per kilometre.'), { r: nz(z.R, 3), i: nz(z.I[0], 0), p: nz(I0 * I0 * z.R / 1000, 0) }); },
  draw(s, g) {
    if (s.teil === 'vogel') {
      const X = u => 24 + (Math.log10(u) + 3) / 9 * 292, y = 104; g.line(24, y, 316, y, 'stroke:var(--text);stroke-width:1.4'); for (let e = -3; e <= 6; e++) g.line(X(10 ** e), y - 4, X(10 ** e), y + 4, 'stroke:var(--text);stroke-width:1.1'); [[0.001, '1 mV'], [1, '1 V'], [1000, '1000 V']].forEach(([u, t]) => g.tx(X(u), y + 17, t, 10)); [[1.5, L3('Batterie', '电池', 'battery')], [230, L3('Steckdose', '插座', 'wall socket')]].forEach(([u, t]) => { g.line(X(u), y, X(u), y - 20, 'stroke:var(--muted);stroke-width:1.2'); g.tx(X(u), y - 25, T(t), 10); });
      if (s.hide) { g.tx(170, 45, '?', 28, 'middle', COL.red, 700); return; } const x = X(spg(s)); g.line(x, y, x, 50, `stroke:${COL.red};stroke-width:2`); g.dot(x, y, COL.red, 5); g.tx(Math.min(284, Math.max(40, x)), 40, volt(spg(s)), 13, 'middle', COL.red, 700); return;
    }
    const z = leit(s), a = 24; P7.forEach(([x, y], i) => { const I = z.I[i], st = s.teil === 'stahl' && s.k === 1 && i === 0, X = 100 + x * a, Y = 90 - y * a, h = s.hide ? 0 : Math.min(1, Math.max(0, (I - 90) / 150)); g.s.el('circle', { cx: X, cy: Y, r: a - 1, style: `fill:${I < 1 ? 'none' : st ? '#8a8f94' : `rgb(${Math.round(244 - 20 * h)},${Math.round(190 - 110 * h)},${Math.round(110 - 70 * h)})`};stroke:var(--text);stroke-width:1` + (I < 1 ? ';stroke-dasharray:3 3' : '') }); g.tx(X, Y + 4, I < 1 ? '0 A' : s.hide ? '?' : nz(I, 0) + ' A', 10.5, 'middle', I < 1 ? 'var(--muted)' : '#1c2430', 700); });
    g.tx(262, 50, T(L3('ganzes Seil', '整根电缆', 'whole cable')), 10.5, 'middle', 'var(--muted)', 600); g.tx(262, 70, nz(I0) + ' A', 15, 'middle', 'var(--text)', 700); g.tx(262, 104, T(L3('Widerstand', '电阻', 'resistance')), 10.5, 'middle', 'var(--muted)', 600); g.tx(262, 124, s.hide ? '?' : nz(z.R, 3) + ' Ω/km', 15, 'middle', s.hide ? COL.red : COL.blue, 700);
  },
  build(s, k) {
    const r = s.teil === 'vogel' ? 0.024 : 0.05, zg = leit(s), seil = (y, z, kern) => P7.forEach(([a, b], i) => { const Y = y + b * r, Z = z + a * r, aus = s.teil === 'riss' && i >= s.n, c = kern && i === 0 ? 0x59636a : 0xcfd6dc, h = s.hide || s.teil !== 'riss' || aus ? 0 : Math.min(1, Math.max(0, (zg.I[i] - 100) / 200)), m = k.mat(new THREE.Color(c).lerp(new THREE.Color(0xff6a2a), h), { roughness: 0.35 }), e = s.teil === 'vogel' ? 1.9 : 0.84 - (i ? 0.16 : 0); if (aus) { k.rod(V(-1.9, Y, Z), V(-0.12 - 0.05 * i, Y, Z), r, m); k.rod(V(0.1 + 0.03 * i, Y, Z), V(e, Y, Z), r, m); } else k.rod(V(-1.9, Y, Z), V(e, Y, Z), r, m); });
    if (s.teil !== 'vogel') { seil(0.5, 0, s.teil === 'stahl' && s.k === 1); k.arrow(V(-0.9, 0.85, 0), V(-0.35, 0.85, 0), 0.016, 0xd84315); k.label(V(-0.62, 0.9, 0), nz(I0) + ' A'); if (s.teil === 'stahl') k.label(V(0.78, 0.55, 0), T(s.k ? L3('Stahl', '钢', 'steel') : L3('Aluminium', '铝', 'aluminium'))); return; }
    seil(0.24, 0, 0); seil(0.24, -0.95, 0); const D = s.hide ? 0.05 : s.d / 100, f = Math.max(0.05, D) * 1.1, yB = 0.6; /* bird */
    const b = k.ball(0.17, 0x3b4a57, 0, yB, 0); b.scale.set(1.35, 1, 1); k.ball(0.1, 0x3b4a57, 0.22, yB + 0.17, 0); const c = k.add(new THREE.ConeGeometry(0.03, 0.1, 12), 0xf9a825, 0.35, yB + 0.17, 0); c.rotation.z = -Math.PI / 2; k.ball(0.014, 0xffffff, 0.28, yB + 0.2, 0.07); const t = k.box(0.24, 0.03, 0.12, 0x2c3944, -0.31, yB - 0.02, 0); t.rotation.z = 0.25;
    [-1, 1].forEach(v => k.rod(V(v * Math.min(0.08, f / 2), yB - 0.13, 0), V(v * f / 2, 0.24 + 3 * r, 0), 0.012, 0xf9a825)); if (s.b && !s.hide) { k.rod(V(0.05, yB + 0.08, -0.1), V(0.5, 0.31, -0.92), 0.03, 0x2c3944); k.ball(0.06, k.glass(0xffd54f, 0.7), 0.5, 0.33, -0.92); k.label(V(1.0, 0.38, -0.95), T(L3('Nachbarseil', '相邻的电缆', 'neighbouring cable'))); } k.label(V(-0.62, 0.62, 0), s.hide ? '?' : volt(spg(s)));
  }
};
window.Sims = window.Sims || {};
window.Sims.siebendraht3d = makeSim({ modell });
