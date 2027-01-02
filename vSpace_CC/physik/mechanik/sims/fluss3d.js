/* Crossing a river: where to point the bow – lesson M-C41, built on mathe/idee/sims/kit3d.js (ES module).
   model: river 60 m wide, the same current c everywhere, boat speed v through the water; a = heading in degrees upstream of straight across.
   across v cos a, downstream c − v sin a. keys teil 'boot' (v 5, c 2.5) | 'schnell' (v 2.5, c 5) | 'runde' (v 5, c 0 … 4: across and back against along and back)
   seen 'b:<a>' · 's:<a>' · 'r:<c>'. Registers window.Sims.fluss3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), W = 60, rad = Math.PI / 180;
const vc = s => (s.teil === 'schnell' ? [2.5, 5] : s.teil === 'runde' ? [5, s.c] : [5, 2.5]);
const fahrt = (v, c, a) => { const t = W / (v * Math.cos(a * rad)); return { t, d: (c - v * Math.sin(a * rad)) * t }; };
const runde = c => ({ q: 2 * W / Math.sqrt(25 - c * c), l: W / (5 - c) + W / (5 + c) });
const modell = {
  cam: [V(0.1, 1.9, 1.75), V(0.05, 0, 0.02)], init: { teil: 'boot', a: 0, c: 2.5 },
  schem: s => (s.teil === 'runde' ? L3('Zeit hin und zurück, je 60 m', '往返时间，单程 60 m', 'Time there and back, 60 m each way') : L3('Geschwindigkeiten addieren', '速度相加', 'Adding the velocities')),
  ctl: {
    a: { t: 'sl', min: 0, max: 60, step: 5, fmt: v => nz(v) + '°', label: L3('Bug stromaufwärts gedreht um', '船头向上游偏转', 'Bow turned upstream by'), vis: w('boot', 'schnell') },
    c: { t: 'sl', min: 0, max: 4, step: 0.5, fmt: v => nz(v) + ' m/s', label: L3('Strömung', '水流速度', 'Current'), vis: w('runde') }
  },
  see: s => (s.hide ? [] : [s.teil === 'boot' ? 'b:' + s.a : s.teil === 'schnell' ? 's:' + s.a : 'r:' + s.c]),
  ro: s => {
    if (s.teil === 'runde') { const r = runde(s.c); return fill(L3('Quer hin und zurück: {q} s. Längs hin und zurück: {l} s.', '横渡往返：{q} s。顺流逆流往返：{l} s。', 'Across and back: {q} s. Along and back: {l} s.'), { q: nz(r.q, 1), l: nz(r.l, 1) }); }
    const f = fahrt(...vc(s), s.a); return fill(L3('Überfahrt: {t} s. Abdrift: {d} m {r}.', '过河时间：{t} s。漂移：{d} m，{r}。', 'Crossing: {t} s. Drift: {d} m {r}.'), { t: nz(f.t, 1), d: nz(Math.abs(f.d), 1), r: T(Math.abs(f.d) < 0.05 ? L3('(genau gegenüber)', '正对岸', '(exactly opposite)') : f.d > 0 ? L3('flussabwärts', '向下游', 'downstream') : L3('flussaufwärts', '向上游', 'upstream')) });
  },
  draw(s, g) {
    if (s.teil === 'runde') {
      const r = runde(s.c), X = t => 92 + t / 70 * 220; [0, 20, 40, 60].forEach(t => { g.line(X(t), 30, X(t), 140, 'stroke:var(--muted);stroke-width:0.5;opacity:0.5'); g.tx(X(t), 154, nz(t), 10); }); g.tx(X(66), 154, 's', 10);
      [[48, r.q, COL.green, L3('quer', '横渡', 'across')], [100, r.l, COL.red, L3('längs', '顺逆流', 'along')]].forEach(([y, t, c, n]) => { g.tx(86, y + 16, T(n), 11, 'end', 'var(--text)', 700); if (s.hide) return g.tx(X(8), y + 18, '?', 20, 'start', c, 700); g.rect(X(0), y, X(t) - X(0), 24, `fill:${c}`); g.tx(Math.min(X(t) + 5, 300), y + 16, nz(t, 1), 11, 'start', 'var(--text)', 700); }); return;
    }
    const [v, c] = vc(s), k = 24, ox = 130, oy = 160, a = s.a * rad, P = (x, y) => [ox + x * k, oy - y * k], pf = (p, q, col, W = 2.6) => { const d = [q[0] - p[0], q[1] - p[1]], n = Math.hypot(...d); if (n < 2) return; const u = [d[0] / n, d[1] / n], e = [q[0] - u[0] * 8, q[1] - u[1] * 8]; g.line(...p, ...e, `stroke:${col};stroke-width:${W}`); g.poly([q, [e[0] - u[1] * 4.5, e[1] + u[0] * 4.5], [e[0] + u[1] * 4.5, e[1] - u[0] * 4.5]], 'fill:' + col); };
    g.line(20, oy, 320, oy, 'stroke:var(--muted);stroke-width:1'); g.line(ox, oy, ox, 20, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4');
    const b = P(-v * Math.sin(a), v * Math.cos(a)), e = P(c - v * Math.sin(a), v * Math.cos(a)); pf(P(0, 0), b, COL.green); g.tx(b[0] - 6, (b[1] + oy) / 2, T(L3('Boot', '船', 'boat')), 11, 'end', COL.green, 700); pf(b, e, COL.blue); g.tx((b[0] + e[0]) / 2, b[1] - 7, T(L3('Strömung', '水流', 'current')), 11, 'middle', COL.blue, 700);
    if (s.hide) return g.tx(ox + 40, oy - 30, '?', 24, 'middle', COL.red, 700);
    pf(P(0, 0), e, COL.red, 3); g.tx(322, 24, T(L3('über Grund', '相对河岸', 'over ground')), 11, 'end', COL.red, 700); g.tx(322, 40, nz(Math.hypot(c - v * Math.sin(a), v * Math.cos(a)), 1) + ' m/s', 11, 'end', COL.red, 700); g.tx(322, 62, T(L3('quer', '横向', 'across')), 11, 'end', 'var(--muted)', 600); g.tx(322, 78, nz(v * Math.cos(a), 1) + ' m/s', 11, 'end', 'var(--muted)', 600);
  },
  build(s, k) {
    const f = s.teil === 'schnell' ? 0.0125 : 0.0155, zu = 30 * f, x0 = s.teil === 'schnell' ? -0.8 : -0.35, [v, c] = vc(s); k.box(2.9, 0.05, 0.42, 0x7ca35e, 0.1, 0, zu + 0.21); k.box(2.9, 0.05, 0.42, 0x7ca35e, 0.1, 0, -zu - 0.21); k.box(2.9, 0.02, 2 * zu, 0x4f9cc9, 0.1, 0, 0);
    for (let i = 0; i < 9; i++) if (c) k.arrow(V(-1.2 + (i % 5) * 0.56, 0.014, (i < 5 ? -0.5 : 0.5) * zu), V(-1.2 + (i % 5) * 0.56 + c * 0.035, 0.014, (i < 5 ? -0.5 : 0.5) * zu), 0.006, 0xd8eef9);
    for (let m = -20; m <= 120; m += 20) { const x = x0 + m * f; if (x < 1.45 && x > -1.3) { k.box(0.012, 0.09, 0.012, 0xf4f4f4, x, 0.06, -zu - 0.03); if (m >= 0) k.text(nz(m), x, 0.03, -zu - 0.14, 0.085, { color: '#173a17' }); } }
    const boot = (x, z, r) => { const G = new THREE.Group(), q = o => { G.add(o); return o; }; const h = q(k.box(0.2, 0.05, 0.085, 0xd84315, 0, 0.02, 0)); q(k.box(0.13, 0.02, 0.06, 0xf3dfc1, -0.01, 0.045, 0)); const n = q(k.add(new THREE.ConeGeometry(0.05, 0.11, 4), 0xd84315, 0.15, 0.02, 0)); n.rotation.set(0, 0, -Math.PI / 2); n.scale.z = 0.9; G.position.set(x, 0.015, z); G.rotation.y = r; k.dyn.add(G); return h; };
    if (s.teil === 'runde') { const L = W * f; boot(x0, zu - 0.08, Math.PI / 2); boot(0.35, zu * 0.25, Math.PI); k.arrow(V(x0 - 0.06, 0.03, zu - 0.2), V(x0 - 0.06, 0.03, -zu + 0.04), 0.01, 0x2e8a6e); k.arrow(V(x0 + 0.06, 0.03, -zu + 0.04), V(x0 + 0.06, 0.03, zu - 0.2), 0.01, 0x2e8a6e); k.arrow(V(0.2, 0.03, zu * 0.42), V(0.2 + L, 0.03, zu * 0.42), 0.01, 0xc44832); k.arrow(V(0.2 + L, 0.03, zu * 0.05), V(0.48, 0.03, zu * 0.05), 0.01, 0xc44832); if (!s.hide) { const r = runde(s.c); k.label(V(x0, 0.05, -0.1), nz(r.q, 1) + ' s'); k.label(V(0.75, 0.05, zu * 0.2), nz(r.l, 1) + ' s'); } return; }
    const a = s.a * rad, F = fahrt(v, c, s.a), A = V(x0, 0.03, zu), B = V(x0 + F.d * f, 0.03, -zu); k.rod(V(x0, 0.02, zu), V(x0, 0.02, -zu), 0.003, 0xffffff); k.ball(0.022, 0xf0c419, x0, 0.05, -zu);
    if (s.hide) { boot(x0, zu, Math.PI / 2 + a); k.label(V(x0 + 0.3, 0.05, 0), '?'); return; }
    for (let i = 0; i <= 3; i++) { const p = A.clone().lerp(B, i / 3.3); boot(p.x, p.z, Math.PI / 2 + a); } k.rod(A, B, 0.007, 0xc44832); k.label(V(Math.min(1.3, B.x), 0.05, B.z), nz(F.d, 1) + ' m · ' + nz(F.t, 1) + ' s');
  }
};
window.Sims = window.Sims || {};
window.Sims.fluss3d = makeSim({ modell });
