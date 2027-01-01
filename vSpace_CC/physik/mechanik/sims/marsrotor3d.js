/* Why a Mars helicopter has to spin so fast – lesson M-C40, built on mathe/idee/sims/kit3d.js (ES module).
   model: helicopter of 1.8 kg, blade radius 60 cm; lift = 18 N · (ρ / 1.2 kg/m³) · (n / 500 rpm)² · (r / 60 cm)⁴ (same shape scaled in all dimensions), so it hovers on Earth at 500 rpm.
   places: Earth 1.2 kg/m³, 10 N/kg · Mars 0.02 kg/m³, 3.7 N/kg · Titan 5.4 kg/m³, 1.35 N/kg · Moon no air, 1.6 N/kg. Sound on Mars 240 m/s (model value).
   keys teil 'mars' (n 400 … 3000 rpm, on Mars) | 'blatt' (r 30 … 90 cm on Mars, n always just enough to hover) | 'ort' (o 0 Earth, 1 Mars, 2 Titan, 3 Moon; n just enough to hover)
   seen 'n:<n>' · 'r:<r>' · 'o:<o>'. Registers window.Sims.marsrotor3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), ORT = [{ n: L3('Erde', '地球', 'Earth'), rho: 1.2, g: 10, c: 0x7ca35e }, { n: L3('Mars', '火星', 'Mars'), rho: 0.02, g: 3.7, c: 0xc1683c }, { n: L3('Titan', '土卫六', 'Titan'), rho: 5.4, g: 1.35, c: 0xc79a3a }, { n: L3('Mond', '月球', 'Moon'), rho: 0, g: 1.6, c: 0x9a9a9a }];
const o = s => ORT[s.teil === 'ort' ? s.o : 1], rad = s => (s.teil === 'blatt' ? s.r : 60), G = p => 1.8 * p.g, auf = (p, n, r) => 18 * p.rho / 1.2 * (n / 500) ** 2 * (r / 60) ** 4, noetig = (p, r) => (p.rho ? 500 * Math.sqrt(G(p) / 18 * 1.2 / p.rho) * (60 / r) ** 2 : Infinity), spitze = (n, r) => 2 * Math.PI * r / 100 * n / 60, r10 = x => Math.round(x / 10) * 10;
const modell = {
  cam: [V(0.1, 1.15, 2.2), V(0, 0.52, 0)], schem: s => (s.teil === 'mars' ? L3('Auftrieb und Gewicht auf dem Mars', '火星上的升力与重力', 'Lift and weight on Mars') : s.teil === 'blatt' ? L3('Tempo der Blattspitzen beim Schweben', '悬停时桨尖的速度', 'Speed of the blade tips when hovering') : L3('Drehzahl zum Schweben', '悬停所需的转速', 'Rotation needed to hover')), init: { teil: 'mars', n: 500, r: 60, o: 0 },
  ctl: {
    n: { t: 'sl', min: 400, max: 3000, step: 100, fmt: v => nz(v) + L3(' je min', ' 转/分', ' rpm')[window.CC.I18N.lang], label: L3('Drehzahl', '转速', 'Rotation rate'), vis: w('mars') },
    r: { t: 'sl', min: 30, max: 90, step: 15, fmt: v => nz(v) + ' cm', label: L3('Länge eines Blattes', '桨叶长度', 'Length of a blade'), vis: w('blatt') },
    o: { t: 'seg', label: L3('Ort', '地点', 'Place'), opts: ORT.map((p, i) => [i, p.n]), vis: w('ort') }
  },
  see: s => (s.hide ? [] : [s.teil === 'mars' ? 'n:' + s.n : s.teil === 'blatt' ? 'r:' + s.r : 'o:' + s.o]),
  ro: s => { const p = o(s), n = noetig(p, rad(s)); if (s.teil === 'mars') { const a = auf(p, s.n, 60), ok = a >= G(p); return fill(ok ? L3('Auftrieb {a} N, Gewicht {g} N: Er hebt ab.', '升力 {a} N，重力 {g} N：起飞了。', 'Lift {a} N, weight {g} N: it takes off.') : L3('Auftrieb {a} N, Gewicht {g} N: Er bleibt stehen.', '升力 {a} N，重力 {g} N：飞不起来。', 'Lift {a} N, weight {g} N: it stays on the ground.'), { a: nz(a, 1), g: nz(G(p), 1) }); } if (!p.rho) return T(L3('Keine Luft, kein Auftrieb: Schweben ist bei keiner Drehzahl möglich.', '没有空气，就没有升力：转得多快都不能悬停。', 'No air, no lift: hovering is impossible at any rotation rate.')); return s.teil === 'blatt' ? fill(L3('Zum Schweben nötig: etwa {n} Umdrehungen je Minute. Die Spitzen sind {v} m/s schnell.', '悬停需要每分钟约 {n} 转。桨尖速度 {v} m/s。', 'Needed to hover: about {n} revolutions per minute. The tips move at {v} m/s.'), { n: nz(r10(n)), v: nz(spitze(n, s.r), 0) }) : fill(L3('Gewicht {g} N. Zum Schweben nötig: etwa {n} Umdrehungen je Minute.', '重力 {g} N。悬停需要每分钟约 {n} 转。', 'Weight {g} N. Needed to hover: about {n} revolutions per minute.'), { g: nz(G(p), 1), n: nz(r10(n)) }); },
  draw(s, g) {
    if (s.teil === 'mars') {
      const X = n => 44 + n / 3000 * 268, Y = f => 146 - f / 11 * 124; [0, 2, 4, 6, 8, 10].forEach(f => { g.line(44, Y(f), 312, Y(f), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(39, Y(f) + 3, nz(f), 9.5, 'end'); }); [0, 1000, 2000, 3000].forEach(n => g.tx(X(n), 158, nz(n), 9.5)); g.line(44, 146, 318, 146, 'stroke:var(--text);stroke-width:1.4'); g.line(44, 146, 44, 16, 'stroke:var(--text);stroke-width:1.4'); g.tx(48, 14, T(L3('Kraft in N', '力，N', 'force in N')), 10, 'start', 'var(--text)', 700); g.tx(312, 173, T(L3('Umdrehungen je Minute', '每分钟转数', 'revolutions per minute')), 10, 'end', 'var(--text)', 700);
      g.line(44, Y(G(o(s))), 312, Y(G(o(s))), `stroke:${COL.red};stroke-width:1.8;stroke-dasharray:6 4`); g.tx(50, Y(G(o(s))) - 5, T(L3('Gewicht', '重力', 'weight')), 10.5, 'start', COL.red, 700); if (s.hide) { g.tx(190, 110, '?', 28, 'middle', COL.red, 700); return; }
      const q = []; for (let n = 0; n <= 3000; n += 50) { const f = auf(o(s), n, 60); if (f <= 11) q.push([X(n), Y(f)]); } g.path(q, `stroke:${COL.blue};stroke-width:2.4`); g.tx(X(1500), Y(auf(o(s), 1500, 60)) - 9, T(L3('Auftrieb', '升力', 'lift')), 10.5, 'end', COL.blue, 700); g.dot(X(s.n), Y(auf(o(s), s.n, 60)), COL.blue, 5); return;
    }
    if (s.teil === 'blatt') {
      const Y = v => 146 - v / 320 * 126; g.line(40, 146, 320, 146, 'stroke:var(--text);stroke-width:1.4'); g.tx(44, 12, 'm/s', 10, 'start', 'var(--text)', 700); [0, 100, 200, 300].forEach(v => { g.line(40, Y(v), 320, Y(v), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(35, Y(v) + 3, nz(v), 9.5, 'end'); });
      [30, 45, 60, 75, 90].forEach((r, i) => { const x = 54 + i * 54, v = spitze(noetig(ORT[1], r), r), da = s.r === r; g.tx(x + 16, 159, r + ' cm', 10, 'middle', 'var(--text)', da ? 700 : 500); if (s.hide && da) { g.tx(x + 16, 120, '?', 26, 'middle', COL.red, 700); return; } if (!(da || s.seen.includes('r:' + r) || (s.hide && r === 60))) return; g.rect(x, Y(v), 32, 146 - Y(v), `fill:${v > 240 ? COL.red : COL.blue};opacity:${da ? 1 : 0.4};stroke:var(--text);stroke-width:0.8`); g.tx(x + 16, Y(v) + 14, nz(v, 0), 11, 'middle', da ? '#ffffff' : 'var(--text)', 700); });
      g.line(40, Y(240), 320, Y(240), `stroke:${COL.red};stroke-width:1.6;stroke-dasharray:6 4`); g.tx(320, Y(240) - 5, T(L3('Schall auf dem Mars', '火星上的声速', 'sound on Mars')), 10.5, 'end', COL.red, 700); return;
    }
    const X = n => 92 + n / 2600 * 190; ORT.forEach((p, i) => { const y = 24 + i * 34, da = s.o === i, n = noetig(p, 60); g.tx(84, y + 14, T(p.n), 11.5, 'end', 'var(--text)', da ? 700 : 500); if (s.hide && da) { g.tx(112, y + 17, '?', 20, 'middle', COL.red, 700); return; } if (!(da || s.seen.includes('o:' + i) || (s.hide && i === 0))) return; if (!p.rho) { g.tx(98, y + 14, T(L3('geht nicht', '不可能', 'impossible')), 11.5, 'start', COL.red, 700); return; } g.rect(92, y, X(n) - 92, 20, `fill:${COL.blue};opacity:${da ? 1 : 0.4};stroke:var(--text);stroke-width:0.8`); g.tx(X(n) + 6, y + 14, nz(r10(n)), 11.5, 'start', 'var(--text)', 700); });
    g.line(92, 18, 92, 156, 'stroke:var(--text);stroke-width:1.4'); g.tx(318, 172, T(L3('Umdrehungen je Minute', '每分钟转数', 'revolutions per minute')), 10, 'end', 'var(--text)', 700);
  },
  build(s, k) {
    const p = o(s), n = s.teil === 'mars' ? s.n : noetig(p, rad(s)), R = rad(s) / 60 * 0.62, fl = !s.hide && p.rho > 0 && (s.teil !== 'mars' || auf(p, s.n, 60) >= G(p)), y0 = fl ? 0.17 : 0.04, P = new THREE.Group(), q = x => { P.add(x); return x; };
    k.cyl(1.5, 0.05, p.c, 0, -0.012, 0, 64); [[-0.9, 0.35, 0.05], [0.8, 0.6, 0.07], [0.95, -0.4, 0.04], [-0.6, -0.8, 0.06], [-0.35, 0.85, 0.035]].forEach(([x, z, r]) => { const b = k.ball(r, new THREE.Color(p.c).multiplyScalar(0.75).getHex(), x, r * 0.4, z); b.scale.y = 0.7; });
    k.dyn.add(P); P.position.y = y0; q(k.box(0.2, 0.17, 0.2, 0xc9ced3, 0, 0.3, 0)); q(k.box(0.14, 0.09, 0.005, 0x37474f, 0, 0.3, 0.102)); q(k.cyl(0.014, 0.42, 0x8d979e, 0, 0.58, 0)); q(k.box(0.24, 0.012, 0.17, 0x1a3a6b, 0, 0.82, 0)); [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { q(k.rod(V(a * 0.09, 0.24, b * 0.09), V(a * 0.3, 0.0, b * 0.3), 0.009, 0x333333)); q(k.ball(0.018, 0x333333, a * 0.3, 0.0, b * 0.3)); });
    const rot = [0.56, 0.68].map((y, i) => { const g = new THREE.Group(); P.add(g); g.position.y = y; const b = k.box(2 * R, 0.008, 0.075 * R / 0.62, 0x2b2f33, 0, 0, 0); g.add(b); g.rotation.y = i ? 1.2 : 0.3; return g; });
    k.label(V(-0.95, 0.95, 0), T(p.n)); if (s.hide) { k.label(V(0.75, 1.0, 0), '?'); return null; }
    if (p.rho) { const a = s.teil === 'mars' ? auf(p, s.n, 60) : G(p), f = 0.24 / G(p); if (a * f > 0.02) k.arrow(V(0.72, y0 + 0.46, 0.25), V(0.72, y0 + 0.46 + a * f, 0.25), 0.014, 0x2f6fe0); k.arrow(V(0.72, y0 + 0.42, 0.25), V(0.72, y0 + 0.18, 0.25), 0.014, 0xd32f2f); k.label(V(0.93, y0 + 0.22, 0.2), nz(G(p), 1) + ' N'); k.label(V(0.93, y0 + 0.52, 0.2), nz(a, 1) + ' N'); }
    return { rot, om: isFinite(n) ? Math.max(2, n / 160) : 12 };
  },
  frame(s, dt, r) { const d = Math.min(dt, 0.1) * r.om; r.rot[0].rotation.y += d; r.rot[1].rotation.y -= d; }
};
window.Sims = window.Sims || {};
window.Sims.marsrotor3d = makeSim({ modell });
