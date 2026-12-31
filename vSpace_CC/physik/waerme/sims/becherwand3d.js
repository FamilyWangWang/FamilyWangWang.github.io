/* How hot does the outside of a cup get? – lesson W-C18, built on mathe/idee/sims/kit3d.js (ES module).
   model: steady state, water kept at 80 °C, room 20 °C, flat wall. Thermal resistances in m²K/W: water to wall 0,002 · wall d/λ · wall to air 0,1.
   λ: steel 15, porcelain 1,5, glass 1, foam 0,035 W/(m K); double glass 3 mm + 8 mm air (0,108) + 3 mm.
   keys teil 'stoff' (m 1 … 5) | 'porz' (d 2 … 10 mm) | 'schaum' (e 1 … 9 mm)
   seen 'm:<m>' · 'd:<d>' · 'e:<e>'. Wall drawn eight times too thick. Registers window.Sims.becherwand3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, RI = 0.002, RA = 0.1;
const M = { 1: [L3('Edelstahl, 1 mm', '不锈钢，1 mm', 'steel, 1 mm'), 0.001 / 15, 1, 0xb4bdc4], 2: [L3('Porzellan, 3 mm', '瓷，3 mm', 'porcelain, 3 mm'), 0.003 / 1.5, 3, 0xf3efe6], 3: [L3('Glas, 3 mm', '玻璃，3 mm', 'glass, 3 mm'), 0.003, 3, 0xcfe6ee], 4: [L3('Schaumstoff, 3 mm', '泡沫塑料，3 mm', 'foam, 3 mm'), 0.003 / 0.035, 3, 0xfbfbf7], 5: [L3('Doppelglas mit Luft', '中间有空气的双层玻璃', 'double glass with air'), 0.114, 14, 0xcfe6ee] };
const wand = s => (s.teil === 'stoff' ? { R: M[s.m][1], d: M[s.m][2], c: M[s.m][3], n: M[s.m][0], doppel: s.m === 5 } : s.teil === 'porz' ? { R: s.d / 1500, d: s.d, c: M[2][3], n: L3('Porzellan', '瓷', 'porcelain') } : { R: s.e / 35, d: s.e, c: M[4][3], n: L3('Schaumstoff', '泡沫塑料', 'foam') });
const innen = s => 80 - 60 * RI / (RI + wand(s).R + RA), aussen = s => 20 + 60 * RA / (RI + wand(s).R + RA), farbe = t => new THREE.Color(0x3f8fc4).lerp(new THREE.Color(0xf2c14e), Math.min(1, (t - 20) / 30)).lerp(new THREE.Color(0xdb3a26), Math.max(0, Math.min(1, (t - 45) / 33)));
const modell = {
  cam: [V(0.55, 1.05, 1.75), V(0, 0.36, 0)], schem: () => L3('Temperatur vom Wasser durch die Wand bis zur Luft', '从水经过杯壁到空气的温度', 'Temperature from the water through the wall to the air'), init: { teil: 'stoff', m: 2, d: 2, e: 1 },
  ctl: { m: { t: 'sl', min: 1, max: 5, step: 1, fmt: v => T(M[v][0]), label: L3('Becher', '杯子', 'Cup'), vis: w('stoff') }, d: { t: 'sl', min: 2, max: 10, step: 2, fmt: v => nz(v) + ' mm', label: L3('Dicke der Porzellanwand', '瓷壁的厚度', 'Thickness of the porcelain wall'), vis: w('porz') }, e: { t: 'sl', min: 1, max: 9, step: 2, fmt: v => nz(v) + ' mm', label: L3('Dicke der Schaumstoffwand', '泡沫塑料壁的厚度', 'Thickness of the foam wall'), vis: w('schaum') } },
  see: s => (s.hide ? [] : [s.teil === 'stoff' ? 'm:' + s.m : s.teil === 'porz' ? 'd:' + s.d : 'e:' + s.e]),
  ro: s => fill(L3('Wasser 80 °C, Wand innen {i} °C, Wand außen {a} °C, Luft 20 °C.', '水 80 °C，内壁 {i} °C，外壁 {a} °C，空气 20 °C。', 'Water 80 °C, wall inside {i} °C, wall outside {a} °C, air 20 °C.'), { i: nz(innen(s), 1), a: nz(aussen(s), 1) }),
  draw(s, g) {
    const q = wand(s), b = 14 + q.d * 6.5, x1 = 150 - b / 2, x2 = 150 + b / 2, Y = t => 140 - (t - 10) * 1.62; g.rect(24, 14, x1 - 24, 126, 'fill:#3f8fc4;opacity:0.22'); g.rect(x1, 14, b, 126, `fill:#${new THREE.Color(q.c).getHexString()};opacity:0.9;stroke:var(--muted);stroke-width:1`); g.line(24, 140, 326, 140, 'stroke:var(--text);stroke-width:1.2');
    if (q.doppel) g.rect(x1 + b * 3 / 14, 14, b * 8 / 14, 126, 'fill:#ffffff;opacity:0.85'); [20, 40, 60, 80].forEach(t => { g.line(20, Y(t), 24, Y(t), 'stroke:var(--text);stroke-width:1'); g.tx(18, Y(t) + 4, t + '°', 10, 'end', 'var(--muted)'); });
    g.tx((24 + x1) / 2, 156, T(L3('Wasser', '水', 'water')), 11, 'middle', 'var(--text)'); g.tx(150, 156, T(L3('Wand', '壁', 'wall')), 11, 'middle', 'var(--text)'); g.tx((x2 + 326) / 2, 156, T(L3('Luft', '空气', 'air')), 11, 'middle', 'var(--text)'); if (s.hide) { g.tx(270, 80, '?', 30, 'middle', COL.red, 700); return; }
    const p = [[24, Y(80)], [x1 - 12, Y(80)], [x1, Y(innen(s))]]; if (q.doppel) { const j = 60 / (RI + q.R + RA) * 0.003; p.push([x1 + b * 3 / 14, Y(innen(s) - j)], [x1 + b * 11 / 14, Y(aussen(s) + j)]); } p.push([x2, Y(aussen(s))]); for (let i = 1; i <= 16; i++) p.push([x2 + i * 2.6, Y(20 + (aussen(s) - 20) * Math.pow(1 - i / 16, 2))]); p.push([326, Y(20)]); g.path(p, `stroke:${COL.red};stroke-width:2.6`); g.dot(x2, Y(aussen(s)), COL.gold, 5); g.tx(x2 + 10, Y(aussen(s)) - 4, nz(aussen(s), 1) + ' °C', 12.5, 'start', 'var(--text)', 700);
  },
  build(s, k) {
    const q = wand(s), r = 0.27, D = q.d * 0.008, ra = r + D, h = 0.7, A = 0.35, B = Math.PI * 1.5, f = s.hide ? new THREE.Color(0xaab2b8) : farbe(aussen(s)), m = (c, o) => k.mat(c, { side: THREE.DoubleSide, ...o }), schale = (R, c, o) => k.add(new THREE.CylinderGeometry(R, R, h, 64, 1, true, A, B), m(c, o), 0, h / 2 + 0.02, 0);
    k.box(1.7, 0.04, 1.2, 0xb98d5c, 0, -0.02, 0); k.cyl(ra, 0.03, q.c, 0, 0.015, 0, 64); schale(ra, f); schale(r, q.c); [A, A + B].forEach(a => { const o = k.box(D, h, 0.004, q.c, Math.sin(a) * (r + D / 2), h / 2 + 0.02, Math.cos(a) * (r + D / 2)); o.rotation.y = a - Math.PI / 2; if (q.doppel) { const i = k.box(D * 8 / 14, h * 0.96, 0.008, 0xffffff, Math.sin(a) * (r + D / 2), h / 2 + 0.03, Math.cos(a) * (r + D / 2)); i.rotation.y = a - Math.PI / 2; } });
    k.add(new THREE.RingGeometry(r, ra, 64, 1, A - Math.PI / 2, B), m(q.c), 0, h + 0.021, 0).rotation.x = -Math.PI / 2; k.cyl(r - 0.006, h - 0.1, k.glass(0xc8643a, 0.55), 0, (h - 0.1) / 2 + 0.03, 0, 56); k.label(V(0, h + 0.02, 0), '80 °C'); k.label(V(-ra - 0.12, 0.42, 0.1), s.hide ? '?' : nz(aussen(s), 1) + ' °C');
  }
};
window.Sims = window.Sims || {};
window.Sims.becherwand3d = makeSim({ modell });
