/* A pendulum meets a peg: back, over the top, or the string goes slack – lesson M-C44, built on mathe/idee/sims/kit3d.js (ES module).
   string 1 m, no friction, g 10. Start height H (m) above the lowest point, string tight, ball at rest; peg d below the pivot, so the small circle has r = 1 − d.
   H ≤ r: swings up to H again; H ≥ 2.5 r: full circle; in between the string goes slack where cos = −2 (H − r) / (3 r).
   keys teil 'start' (H 1, d) | 'hoehe' (d 0.8, H) | 'frei' (both). seen 'd:<d>' · 'h:<H>' · 'f:<art>'. Registers window.Sims.nagel3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), Hh = s => (s.teil === 'start' ? 1 : s.H), Dd = s => (s.teil === 'hoehe' ? 0.8 : s.d), m2 = v => nz(v, 2) + ' m';
const art = (H, d) => { const r = 1 - d; return H <= r + 1e-6 ? 'p' : H >= 2.5 * r - 1e-6 ? 'k' : 's'; };
const bahn = (H, d) => {
  const g = 10, r = 1 - d, A = art(H, d), P = [], dt = 0.002; let a = Math.acos(1 - H), o = 0, n = 0; const put = (x, y, f) => { if (n++ % 8 === 0) P.push([x, y, f]); };
  while (a > 0 && n < 4000) { o -= g * Math.sin(a) * dt; a += o * dt; put(Math.sin(a), -Math.cos(a), 1); }
  let b = 0; o = Math.sqrt(2 * g * H) / r; for (let i = 0; i < 4000; i++) { o -= g / r * Math.sin(b) * dt; b += o * dt; if (A === 'k' && b >= 2 * Math.PI || o <= 0) break; put(-r * Math.sin(b), -d - r * Math.cos(b), 2); if (A === 's' && o * o * r + g * Math.cos(b) < 0) { let x = -r * Math.sin(b), y = -d - r * Math.cos(b), vx = -o * r * Math.cos(b), vy = o * r * Math.sin(b); for (let j = 0; j < 800; j++) { vy -= g * dt; x += vx * dt; y += vy * dt; put(x, y, 3); if (j > 10 && Math.hypot(x, y + d) >= r) break; } break; } }
  return P;
};
const NAME = { p: L3('Die Kugel steigt wieder bis zur Starthöhe.', '球又升到出发时的高度。', 'The ball rises to its starting height again.'), k: L3('Die Kugel läuft ganz um den Nagel herum.', '球绕钉子转完整一圈。', 'The ball runs all the way round the peg.'), s: L3('Der Faden wird schlaff, die Kugel fällt aus dem Kreis.', '线松了，球从圆上掉下来。', 'The string goes slack, the ball drops out of the circle.') };
const modell = {
  cam: [V(0.35, 0.85, 2.75), V(0.05, 0.56, 0)], init: { teil: 'start', d: 0.4, H: 1 }, schem: L3('Höhen und Bahn', '高度与轨迹', 'Heights and path'),
  ctl: {
    d: { t: 'sl', min: 0.3, max: 0.9, step: 0.1, fmt: m2, label: L3('Nagel unter dem Aufhängepunkt', '钉子在悬点下方', 'Peg below the pivot'), vis: w('start', 'frei') },
    H: { t: 'sl', min: 0.2, max: 1, step: 0.1, fmt: m2, label: L3('Starthöhe', '出发高度', 'Starting height'), vis: w('hoehe', 'frei') }
  },
  see: s => (s.hide ? [] : [(s.teil === 'hoehe' ? 'h:' + s.H : 'd:' + s.d), 'f:' + art(Hh(s), Dd(s))]),
  ro: s => { const H = Hh(s), d = Dd(s); return T(NAME[art(H, d)]) + ' ' + fill(L3('Kleiner Kreis r = {r} m, 2,5 · r = {q} m, Starthöhe {h} m.', '小圆半径 r = {r} m，2.5 × r = {q} m，出发高度 {h} m。', 'Small circle r = {r} m, 2.5 · r = {q} m, starting height {h} m.'), { r: nz(1 - d), q: nz(2.5 * (1 - d)), h: nz(H) }); },
  draw(s, g) {
    const H = Hh(s), d = Dd(s), r = 1 - d, k = 136, X = x => 190 + x * k * 0.95, Y = y => 16 - y * k * 0.95 * 1.1, B = bahn(H, d), c = { p: COL.blue, k: COL.green, s: COL.red }[art(H, d)];
    const YY = y => Y(y); [[H, L3('Start', '出发', 'start'), COL.gold], ...(s.hide ? [] : [[2 * r, L3('oben im Kreis', '圆的顶端', 'top of circle'), 'var(--muted)'], [2.5 * r, L3('nötig', '所需', 'needed'), COL.violet]])].forEach(([h, n, q]) => { if (h > 1.02) return; g.line(70, YY(h - 1), 330, YY(h - 1), `stroke:${q};stroke-width:1.3;stroke-dasharray:5 4`); });
    const L = [[H, L3('Start', '出发', 'start'), COL.gold], ...(s.hide ? [] : [[2 * r, L3('oben im Kreis', '圆的顶端', 'top of circle'), 'var(--muted)'], [2.5 * r, L3('nötig', '所需', 'needed'), COL.violet]])].filter(x => x[0] <= 1.02).sort((a, b) => b[0] - a[0]); let last = -99; L.forEach(([h, n, q]) => { const y = Math.max(YY(h - 1) + 3, last + 11); last = y; g.tx(66, y, T(n), 9.5, 'end', q, 700); });
    g.line(X(-0.5), YY(-1), X(1), YY(-1), 'stroke:var(--muted);stroke-width:1'); g.dot(X(0), YY(0), 'var(--text)', 3.5); g.dot(X(0), YY(-d), COL.red, 3.5); const p = [Math.sqrt(1 - (1 - H) ** 2), H - 1]; g.line(X(0), YY(0), X(p[0]), YY(p[1]), 'stroke:var(--text);stroke-width:1'); g.dot(X(p[0]), YY(p[1]), COL.gold, 6);
    if (s.hide) return g.tx(X(-0.35), YY(-0.6), '?', 30, 'middle', COL.red, 700); g.path(B.map(q => [X(q[0]), YY(q[1])]), `stroke:${c};stroke-width:2.4`);
  },
  build(s, k) {
    const H = Hh(s), d = Dd(s), f = 0.85, top = 1.02, P = (x, y, z = 0) => V(x * f, top + y * f, z); k.box(2.3, 0.05, 0.6, 0xb98b5b, 0, -0.01, 0); k.box(0.05, 1.12, 0.05, 0x6d4c33, -0.95, 0.55, -0.2); k.box(1.1, 0.05, 0.05, 0x6d4c33, -0.45, 1.1, -0.2); k.box(0.05, 1.0, 0.03, 0x8a6a48, 0, 0.58, -0.2); k.rod(P(0, 0, -0.2), P(0, 0, 0.03), 0.011, 0x333333); k.rod(P(0, -d, -0.2), P(0, -d, 0.06), 0.016, 0xc44832); k.label(P(0, -d, 0.06).add(V(0.0, -0.1, 0)), nz(d) + ' m');
    const x0 = Math.sqrt(1 - (1 - H) ** 2), fad = [0, 1].map(() => k.cyl(0.0045, 1, 0xf4f4f4, 0, 0, 0, 6)), ball = k.ball(0.045, 0xe0b040, 0, 0, 0); k.label(P(x0, H - 1).add(V(0.05, 0.05, 0)), nz(H) + ' m'); k.rod(P(x0, -1, 0), P(x0, H - 1, 0), 0.003, 0xb8862b);
    const setz = (o, a, b) => { const e = b.clone().sub(a), L = e.length(); o.visible = L > 0.01; o.position.copy(a).addScaledVector(e, 0.5); o.scale.y = L; o.quaternion.setFromUnitVectors(V(0, 1, 0), e.normalize()); }; const zeig = q => { ball.position.copy(P(q[0], q[1])); if (q[2] === 1) { setz(fad[0], P(0, 0), P(q[0], q[1])); fad[1].visible = false; } else { setz(fad[0], P(0, 0), P(0, -d)); setz(fad[1], P(0, -d), P(q[0], q[1])); } }; zeig([x0, H - 1, 1]);
    if (s.hide) { k.label(P(-0.35, -0.6), '?'); return null; } const B = bahn(H, d), c = { p: 0x2f6fae, k: 0x2e8a6e, s: 0xc44832 }[art(H, d)]; B.forEach((q, i) => { if (i % 3 === 0 && q[2] > 1) k.ball(0.009, c, P(q[0], q[1]).x, P(q[0], q[1]).y, -0.02); }); return { B, zeig, t: 0 };
  },
  frame(st, dt, r) { r.t += Math.min(dt, 0.05) / 0.016 * 0.6; const n = r.B.length, i = Math.floor(r.t) % (n + 45); r.zeig(r.B[Math.min(i, n - 1)]); }
};
window.Sims = window.Sims || {};
window.Sims.nagel3d = makeSim({ modell });
