/* A filament lamp with a series resistor: the operating point in the U-I diagram – lesson E-C21, built on mathe/idee/sims/kit3d.js (ES module).
   model: lamp 6 V / 0.5 A with I = 0.5 A · (U / 6 V)^0.55, ideal source 12 V; line of source and resistor I = (12 V − U) / R; the operating point solves both.
   keys teil 'wahl' (R 6 … 48 ohm) | 'fest' (R 6 … 48, comparison with a lamp of fixed 12 ohm) | 'fehler' (z 1 lamp ok, 2 burnt out, 3 bridged by a wire; R 12)
   seen 'R:<R>' · 'F:<R>' · 'z:<z>'. Registers window.Sims.arbeitspunkt3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), Ur = 12, lampe = u => 0.5 * (u / 6) ** 0.55, Rv = s => (s.teil === 'fehler' ? 12 : s.R), Z = s => (s.teil === 'fehler' ? s.z : 1);
const punkt = R => { let a = 0, b = Ur; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (lampe(m) < (Ur - m) / R) a = m; else b = m; } return (a + b) / 2; };
const U = s => (Z(s) === 1 ? punkt(Rv(s)) : Z(s) === 2 ? Ur : 0), I = s => (Ur - U(s)) / Rv(s), P = s => (Z(s) === 1 ? U(s) * I(s) : 0);
const FARBE = [0x222222, 0x7a4a21, 0xc62828, 0xf57c00, 0xfdd835, 0x2e7d32, 0x1e88e5, 0x8e24aa, 0x8a8f94, 0xf5f5f5]; /* colour code of the resistor rings */
const modell = {
  cam: [V(0.05, 1.3, 1.7), V(0, 0.04, 0.02)], schem: () => L3('Strom und Spannung an der Lampe', '灯泡上的电流与电压', 'Current and voltage at the lamp'), init: { teil: 'wahl', R: 48, z: 1 },
  ctl: { R: { t: 'sl', min: 6, max: 48, step: 6, fmt: v => nz(v) + ' Ω', label: L3('Vorwiderstand', '串联电阻', 'Series resistor'), vis: w('wahl', 'fest') }, z: { t: 'seg', label: L3('Lampe', '灯泡', 'Lamp'), opts: [[1, L3('heil', '完好', 'intact')], [2, L3('durchgebrannt', '烧断', 'burnt out')], [3, L3('mit Draht überbrückt', '被导线短接', 'bridged by a wire')]], vis: w('fehler') } },
  see: s => (s.hide ? [] : [s.teil === 'wahl' ? 'R:' + s.R : s.teil === 'fest' ? 'F:' + s.R : 'z:' + s.z]),
  ro: s => fill(L3('An der Lampe liegen {u} V, es fließen {i} A. Sie nimmt {p} % ihrer normalen Leistung auf.', '灯泡上的电压是 {u} V，电流 {i} A，消耗正常功率的 {p}%。', 'There are {u} V across the lamp and {i} A flow. It takes {p}% of its normal power.'), { u: nz(U(s), 1), i: nz(I(s), 2), p: nz(P(s) / 3 * 100, 0) }),
  draw(s, g) {
    const X = u => 38 + u * 22, Y = i => 146 - i * 120, st = 'stroke:var(--text);stroke-width:1.4'; for (let u = 0; u <= 12; u += 2) { g.line(X(u), Y(0), X(u), Y(1.06), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(X(u), 158, nz(u), 9.5, 'middle', 'var(--muted)'); } [0.25, 0.5, 0.75, 1].forEach(i => { g.line(X(0), Y(i), X(12), Y(i), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(32, Y(i) + 3, nz(i, 2), 9.5, 'end', 'var(--muted)'); });
    g.line(X(0), Y(0), X(12.4), Y(0), st); g.line(X(0), Y(0), X(0), Y(1.1), st); g.tx(X(12.4) + 6, 150, 'U/V', 10, 'start', 'var(--text)', 700); g.tx(X(0) + 5, 16, 'I/A', 10, 'start', 'var(--text)', 700);
    const q = []; for (let k = 0; k <= 80; k++) { const u = 11.2 * (k / 80) ** 1.6; q.push([X(u), Y(lampe(u))]); } if (Z(s) === 1 || s.hide) { g.path(q, `stroke:${COL.gold};stroke-width:2.6`); g.tx(X(10.7), Y(lampe(11)) - 7, T(L3('Lampe', '灯泡', 'lamp')), 10.5, 'middle', 'var(--text)', 700); }
    if (s.hide) { g.tx(X(5), Y(0.2), '?', 26, 'middle', COL.red, 700); return; }
    const R = Rv(s), u0 = Math.max(0, Ur - 1.06 * R); g.line(X(u0), Y((Ur - u0) / R), X(12), Y(0), `stroke:${COL.blue};stroke-width:2.4`);
    if (s.teil === 'fest') { g.line(X(0), Y(0), X(12), Y(1), 'stroke:var(--muted);stroke-width:1.6;stroke-dasharray:5 4'); g.tx(X(9.3), Y(0.94), T(L3('fest 12 Ω', '固定 12 Ω', 'fixed 12 Ω')), 10, 'end', 'var(--muted)', 700); g.dot(X(Ur * 12 / (R + 12)), Y(Ur / (R + 12)), 'var(--muted)', 4); }
    const x = X(U(s)), y = Y(I(s)); g.line(x, y, x, Y(0), `stroke:${COL.red};stroke-width:1.2;stroke-dasharray:3 3`); g.dot(x, y, COL.red, 5); g.tx(X(12), 13, nz(U(s), 1) + ' V, ' + nz(I(s), 2) + ' A', 12.5, 'end', COL.red, 700);
  },
  build(s, k) {
    const y = 0.05, dr = l => l.slice(1).forEach((p, i) => k.rod(V(l[i][0], y, l[i][1]), V(p[0], y, p[1]), 0.012, 0xb8722c)), h = s.hide ? 0 : P(s) / 3, L = Math.min(1.3, h) ** 1.5, z = -0.28; k.box(2.0, 0.04, 1.2, 0xb98d5c, 0, -0.02, 0);
    dr([[-0.75, 0.14], [-0.75, z], [-0.42, z]]); dr([[-0.1, z], [0.45, z]]); dr([[0.55, z], [0.8, z], [0.8, 0.34], [-0.75, 0.34], [-0.75, 0.3]]); k.box(0.26, 0.18, 0.32, 0x37474f, -0.75, 0.09, 0.18); k.label(V(-0.75, 0.25, 0.18), '12 V');
    k.rod(V(-0.42, 0.07, z), V(-0.1, 0.07, z), 0.045, 0xd8c08a); [-0.36, -0.29, -0.22].forEach((x, i) => k.rod(V(x, 0.07, z), V(x + 0.025, 0.07, z), 0.047, [FARBE[Math.floor(Rv(s) / 10)], FARBE[Rv(s) % 10], FARBE[0]][i])); k.label(V(-0.26, 0.2, z), nz(Rv(s)) + ' Ω');
    const c = new THREE.Color(0xd9e0e4).lerp(new THREE.Color(0xffc21f), h > 0 ? Math.min(1, 0.25 + 0.75 * L) : 0); k.cyl(0.05, 0.08, 0x8d979e, 0.5, 0.06, z); k.ball(0.09, k.mat(c, { emissive: h > 0 ? 0xffb000 : 0x000000, emissiveIntensity: L, transparent: true, opacity: 0.6 }), 0.5, 0.18, z); if (h > 0) k.ball(0.09 + 0.09 * L, k.glass(0xffe07a, 0.22), 0.5, 0.18, z);
    if (Z(s) === 2 && !s.hide) { k.rod(V(0.46, 0.12, z), V(0.475, 0.2, z), 0.006, 0x222222); k.rod(V(0.54, 0.12, z), V(0.525, 0.2, z), 0.006, 0x222222); } else k.tube([V(0.46, 0.12, z), V(0.475, 0.2, z), V(0.5, 0.18, z), V(0.525, 0.2, z), V(0.54, 0.12, z)], 0.006, h > 0 ? 0xffe08a : 0x444444); if (Z(s) === 3) k.tube([V(0.36, y, z), V(0.36, 0.1, -0.1), V(0.5, 0.1, -0.04), V(0.64, 0.1, -0.1), V(0.64, y, z)], 0.014, 0x2f6fe0);
    k.box(0.26, 0.05, 0.2, 0x2b2f33, 0.5, 0.03, 0.12); k.box(0.2, 0.01, 0.1, 0xcfe0c8, 0.5, 0.06, 0.1); k.tube([V(0.42, 0.05, 0.02), V(0.38, 0.06, -0.12), V(0.4, y, z)], 0.007, 0xc62828); k.tube([V(0.58, 0.05, 0.02), V(0.62, 0.06, -0.12), V(0.6, y, z)], 0.007, 0x222222); k.label(V(0.5, 0.13, 0.16), s.hide ? '? V' : nz(U(s), 1) + ' V');
  }
};
window.Sims = window.Sims || {};
window.Sims.arbeitspunkt3d = makeSim({ modell });
