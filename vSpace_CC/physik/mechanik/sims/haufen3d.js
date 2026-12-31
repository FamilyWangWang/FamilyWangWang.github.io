/* The angle of repose – lesson M-B20, built on mathe/idee/sims/kit3d.js (ES module).
   ideal cone with a fixed slope angle (model): lentils 25°, dry sand 34°, flour 45°; V in cm³, lengths in cm.
   keys teil 'kegel' (sand, v) | 'teller' (sand on a round plate with radius 10 cm, v poured) | 'stoff' (400 cm³, stoff linsen | sand | mehl)
   seen 'v:<v>' · 't:<v>' · 's:<stoff>'. Registers window.Sims.haufen3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const lathe = (k, p, m) => k.add(new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 64), m, 0, 0, 0);
const w = x => s => s.teil === x, tan = g => Math.tan(g * Math.PI / 180), ST = { linsen: [25, 0x9a6a3c, L3('Linsen', '扁豆', 'lentils')], sand: [34, 0xd8b26a, L3('trockener Sand', '干沙', 'dry sand')], mehl: [45, 0xf4efe2, L3('Mehl', '面粉', 'flour')] }, R0 = 10, VMAX = Math.PI * R0 ** 3 * tan(34) / 3;
const kegel = (v, g) => { const r = Math.cbrt(3 * v / (Math.PI * tan(g))); return { r, h: r * tan(g), g, v }; };
const haufen = s => (s.teil === 'stoff' ? kegel(400, ST[s.stoff][0]) : kegel(s.teil === 'teller' ? Math.min(s.v, VMAX) : s.v, 34)), voll = s => s.teil === 'teller' && s.v > VMAX;
const E = 1 / 18, modell = {
  cam: [V(0.35, 0.95, 2.2), V(0, 0.14, 0)], schem: () => L3('Schnitt durch die Mitte (cm)', '过中心的剖面（cm）', 'Section through the middle (cm)'), init: { teil: 'kegel', v: 100, stoff: 'sand' },
  ctl: { v: { t: 'sl', min: 100, max: 1200, step: 100, fmt: v => nz(v) + ' cm³', label: L3('Sand', '沙量', 'Sand'), vis: s => s.teil !== 'stoff' }, stoff: { t: 'seg', label: L3('Stoff', '材料', 'Material'), opts: Object.entries(ST).map(([a, b]) => [a, b[2]]), vis: w('stoff') } },
  see: s => (s.hide ? [] : [s.teil === 'stoff' ? 's:' + s.stoff : (s.teil === 'teller' ? 't:' : 'v:') + s.v]),
  ro(s) { const c = haufen(s); return fill(L3('Höhe {h} cm, Radius {r} cm, Böschungswinkel {g}°.{x}', '高 {h} cm，半径 {r} cm，坡角 {g}°。{x}', 'Height {h} cm, radius {r} cm, slope angle {g}°.{x}'), { h: nz(c.h, 1), r: nz(c.r, 1), g: c.g, x: voll(s) ? fill(L3(' Vom Teller gerutscht: {a} cm³.', '从盘子上滑落：{a} cm³。', ' Slid off the plate: {a} cm³.'), { a: nz(s.v - VMAX, 0) }) : '' }); },
  draw(s, g) {
    const e = 10.4, y0 = 138, x0 = 170; g.line(10, y0, 330, y0, 'stroke:var(--text);stroke-width:1.4'); if (s.teil === 'teller') g.rect(x0 - R0 * e, y0, 2 * R0 * e, 5, `fill:${COL.blue}`); if (s.hide) { g.tx(170, 90, '?', 30, 'middle', COL.red, 700); return; }
    const c = haufen(s); if (s.teil === 'kegel' && s.v !== 100) { const b = kegel(100, 34); g.path([[x0 - b.r * e, y0], [x0, y0 - b.h * e], [x0 + b.r * e, y0]], `stroke:${COL.grey};stroke-width:1.6;stroke-dasharray:5 3`); }
    g.poly([[x0 - c.r * e, y0], [x0, y0 - c.h * e], [x0 + c.r * e, y0]], `fill:${COL.gold};opacity:.55;stroke:${COL.gold};stroke-width:2`); g.line(x0, y0, x0, y0 - c.h * e, `stroke:${COL.red};stroke-width:2;stroke-dasharray:4 3`); g.tx(x0, y0 - c.h * e - 7, nz(c.h, 1), 12, 'middle', COL.red, 700); g.tx(x0 + c.r * e / 2, y0 + 17, nz(c.r, 1), 12, 'middle', COL.blue, 700); g.tx(x0 - c.r * e + 26 + c.r, y0 - 5, c.g + '°', 11, 'start', 'var(--text)', 700);
  },
  build(s, k) {
    k.box(2.1, 0.04, 1.6, 0xb98d5c, 0, -0.02, 0); const c = haufen(s), t = s.teil === 'teller', y = t ? 0.1 : 0, col = s.teil === 'stoff' ? ST[s.stoff][1] : ST.sand[1]; if (t) { k.cyl(R0 * E * 0.45, 0.06, 0x5c7f9e, 0, 0.03, 0, 40); k.cyl(R0 * E, 0.04, 0x7fa3c2, 0, 0.08, 0, 56); }
    if (s.hide) { k.label(V(0, 0.45, 0), '?'); return; }
    const hc = c.h * E, rc = c.r * E, P = [], N = 40; for (let i = 0; i <= N; i++) { const q = 1 - i / N; P.push([rc * q, y + hc * (1 - q)]); } lathe(k, P, k.mat(col, { roughness: 1, side: THREE.DoubleSide }));
    let z = 7; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647, gr = s.teil === 'stoff' && s.stoff === 'linsen' ? 0.016 : 0.007; for (let i = 0; i < (s.teil === 'stoff' && s.stoff === 'mehl' ? 0 : 150); i++) { const q = Math.sqrt(rnd()), f = rnd() * 6.283; k.ball(gr, i % 2 ? 0x7d5a30 : 0xe9cf97, Math.cos(f) * rc * q, y + hc * (1 - q), Math.sin(f) * rc * q); }
    if (voll(s)) for (let i = 0; i < Math.min(220, (s.v - VMAX) / 2.2); i++) { const q = R0 * E + 0.03 + rnd() * 0.18, f = rnd() * 6.283; k.ball(0.011, i % 2 ? 0xc79f58 : 0xe9cf97, Math.cos(f) * q, 0.008, Math.sin(f) * q); }
    k.label(V(0, y + hc + 0.1, 0), nz(c.h, 1) + ' cm');
  }
};
window.Sims = window.Sims || {};
window.Sims.haufen3d = makeSim({ modell });
