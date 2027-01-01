/* Note of a bottle blown across its mouth (Helmholtz resonance) and the speed of sound – lesson S-C09, built on mathe/idee/sims/kit3d.js (ES module).
   model: f = c / (2π) · √(A / (V · L)); body holds 800 cm³, neck opening A = 3 cm², effective neck length L = 10 cm (8.5 cm glass and 1.5 cm of air swinging along outside), c = 343 m/s, no friction.
   keys teil 'voll' (v air volume 200 … 800 cm³) | 'hals' (A 0.75 | 1.5 | 3 | 6 cm², v 400) | 'mess' (c 290 … 360 m/s and L 8.5 | 10 cm are fitted to seven measured points, scatter below 0.5 %)
   seen 'v:<v>' · 'A:<A>' · 'm:<L>' when the mean deviation is below 1 %. Registers window.Sims.flaschenton3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), ton = (v, A = 3, L = 10, c = 343) => c / (2 * Math.PI) * Math.sqrt(A / (v * L)) * 100;
const vol = s => (s.teil === 'voll' ? s.v : 400), hals = s => (s.teil === 'hals' ? s.A : 3), f = s => ton(vol(s), hals(s));
const MESS = [[200, 1.004], [300, 0.997], [400, 1.003], [500, 0.996], [600, 1.002], [700, 0.998], [800, 1.001]].map(([v, x]) => [v, Math.round(ton(v) * x)]);
const abw = s => MESS.reduce((a, [v, m]) => a + Math.abs(ton(v, 3, s.L, s.c) / m - 1), 0) / MESS.length * 100;
const modell = {
  cam: [V(0.2, 1.15, 2.7), V(0, 0.78, 0)], schem: s => (s.teil === 'hals' ? L3('Tonhöhe bei verschiedenen Hälsen', '不同瓶颈的音高', 'Pitch with different necks') : s.teil === 'mess' ? L3('Messpunkte und berechnete Kurve', '测量点与计算曲线', 'Measured points and calculated curve') : L3('Tonhöhe und Luft in der Flasche', '音高与瓶中空气', 'Pitch and air in the bottle')), init: { teil: 'voll', v: 800, A: 3, c: 300, L: 10 },
  ctl: {
    v: { t: 'sl', min: 200, max: 800, step: 100, fmt: v => nz(v) + ' cm³', label: L3('Luft in der Flasche', '瓶中的空气', 'Air in the bottle'), vis: w('voll') },
    A: { t: 'seg', label: L3('Öffnung des Halses', '瓶颈的截面积', 'Opening of the neck'), opts: [0.75, 1.5, 3, 6].map(a => [a, L3(String(a).replace('.', ',') + ' cm²', a + ' cm²', a + ' cm²')]), vis: w('hals') },
    L: { t: 'seg', label: L3('Länge in der Rechnung', '计算所用的长度', 'Length in the calculation'), opts: [[10, L3('10 cm (mit Luft außen)', '10 cm（含外面的空气）', '10 cm (with air outside)')], [8.5, L3('8,5 cm (nur Glas)', '8.5 cm（只算玻璃）', '8.5 cm (glass only)')]], vis: w('mess') },
    c: { t: 'sl', min: 290, max: 360, step: 5, fmt: v => nz(v) + ' m/s', label: L3('Schallgeschwindigkeit in der Rechnung', '计算所用的声速', 'Speed of sound in the calculation'), vis: w('mess') }
  },
  see: s => (s.hide ? [] : s.teil === 'voll' ? ['v:' + s.v] : s.teil === 'hals' ? ['A:' + s.A] : abw(s) < 1 ? ['m:' + s.L] : []),
  ro: s => (s.teil === 'mess' ? fill(abw(s) < 1 ? L3('Die Kurve trifft die Messpunkte (mittlere Abweichung {d} %).', '曲线与测量点吻合（平均偏差 {d}%）。', 'The curve meets the measured points (mean deviation {d}%).') : L3('Mittlere Abweichung von den Messpunkten: {d} %.', '与测量点的平均偏差：{d}%。', 'Mean deviation from the measured points: {d}%.'), { d: nz(abw(s), 1) }) : fill(L3('Der Ton hat {f} Hz.', '音的频率是 {f} Hz。', 'The note has {f} Hz.'), { f: nz(f(s), 0) })),
  draw(s, g) {
    const X = v => 40 + (v - 100) / 750 * 270, Y = y => 146 - y / 250 * 126; [0, 50, 100, 150, 200, 250].forEach(y => { g.line(40, Y(y), 310, Y(y), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(35, Y(y) + 3, nz(y), 9.5, 'end'); }); [200, 400, 600, 800].forEach(v => { g.line(X(v), Y(0), X(v), Y(250), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(X(v), 158, nz(v), 9.5); });
    g.line(40, Y(0), 316, Y(0), 'stroke:var(--text);stroke-width:1.4'); g.line(40, Y(0), 40, 14, 'stroke:var(--text);stroke-width:1.4'); g.tx(44, 13, 'f/Hz', 10, 'start', 'var(--text)', 700); g.tx(310, 173, T(L3('Luft in cm³', '空气，cm³', 'air in cm³')), 10, 'end', 'var(--text)', 700);
    const kurve = (A, L, c, st) => { const q = []; for (let v = 130; v <= 830; v += 10) { const y = ton(v, A, L, c); if (y <= 250) q.push([X(v), Y(y)]); } g.path(q, st); };
    if (s.teil === 'mess') { kurve(3, s.L, s.c, `stroke:${COL.blue};stroke-width:2.4`); MESS.forEach(([v, m]) => g.dot(X(v), Y(m), COL.red, 3.6)); return; }
    if (s.hide) { const a = s.teil === 'voll' ? [800, ton(800)] : [400, ton(400)]; g.dot(X(a[0]), Y(a[1]), 'var(--muted)', 5); g.tx(X(s.teil === 'voll' ? 200 : 500), Y(s.teil === 'voll' ? 120 : 190), '?', 28, 'middle', COL.red, 700); return; }
    if (s.teil === 'voll') { kurve(3, 10, 343, `stroke:${COL.blue};stroke-width:2.2`); MESS.forEach(([v]) => { if (s.seen.includes('v:' + v)) g.dot(X(v), Y(ton(v)), 'var(--muted)', 3.5); }); } else [0.75, 1.5, 3, 6].forEach(A => { kurve(A, 10, 343, A === s.A ? `stroke:${COL.blue};stroke-width:2.4` : 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 3'); g.tx(X(780), Y(ton(780, A)) + (A < 1 ? 12 : -3), nz(A) + ' cm²', 9.5, 'middle', A === s.A ? COL.blue : 'var(--muted)', 700); });
    g.dot(X(vol(s)), Y(f(s)), COL.red, 5); g.tx(306, 30, nz(f(s), 0) + ' Hz', 14, 'end', COL.red, 700);
  },
  build(s, k) {
    const R = 0.34, h = 0.9, luft = vol(s) / 800, r = 0.085 * Math.sqrt(hals(s) / 3), y0 = 0.05, hw = h * (1 - luft), gl = k.glass(0x7fc8a0, 0.22);
    k.box(2.2, 0.04, 1.2, 0xb98d5c, 0, -0.02, 0); k.cyl(R, 0.04, k.glass(0x7fc8a0, 0.5), 0, 0.03, 0, 40); k.cyl(R, h, gl, 0, y0 + h / 2, 0, 40); k.add(new (k.ball(0.001, gl, 0, 0, 0).geometry.constructor)(R, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2), gl, 0, y0 + h, 0).scale.set(1, 0.3, 1);
    if (hw > 0.01) k.cyl(R - 0.015, hw, k.glass(0x2f86c9, 0.5), 0, y0 + hw / 2, 0, 40);
    const yh = y0 + h + 0.09, lh = 0.36; k.cyl(r + 0.015, lh, k.glass(0x7fc8a0, 0.3), 0, yh + lh / 2, 0, 32); const p = k.cyl(r, lh * 0.8, k.glass(0xff9a3c, 0.75), 0, yh + lh / 2, 0, 32);
    k.arrow(V(-0.75, yh + lh + 0.05, 0), V(-0.12, yh + lh + 0.03, 0), 0.016, 0x2f6fe0); k.label(V(-0.62, yh + lh + 0.07, 0), T(L3('pusten', '吹气', 'blow')));
    k.label(V(0.62, y0 + hw + (h - hw) / 2, 0), nz(vol(s)) + ' cm³'); k.label(V(0.5, yh + lh / 2 - 0.02, 0), nz(hals(s)) + ' cm²'); return { p, y: yh + lh / 2, t: 0, om: s.hide ? 6 : f(s) / 18 };
  },
  frame(s, dt, r) { r.t += Math.min(dt, 0.1); r.p.position.y = r.y + 0.06 * Math.sin(r.om * r.t); }
};
window.Sims = window.Sims || {};
window.Sims.flaschenton3d = makeSim({ modell });
