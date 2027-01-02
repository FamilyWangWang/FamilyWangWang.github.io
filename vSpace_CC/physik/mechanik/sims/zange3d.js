/* Two fingers hold a ball: self-locking – lesson M-C46, built on mathe/idee/sims/kit3d.js (ES module).
   squeezing (weight left out, the ball lies on a slippery table): both fingers push along the line between the contact points; b = angle between this line and the direction to the centre.
   along the surface F sin b, friction at most mu F cos b: holds if tan b ≤ mu, whatever F is. lifting: ball of 240 g between two fingers opposite each other: 2 mu N ≥ 2.4 N.
   keys teil 'druck' (b 0 … 60°, mu, F 1 … 10 N) | 'heben' (N 1 … 8 N, mu). seen 'b:<mu>:<b>' · 'F:<F>' · 'n:<mu>:<N>'. Registers window.Sims.zange3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), rad = Math.PI / 180, N1 = v => nz(v, 1) + ' N';
const haelt = s => (s.teil === 'heben' ? 2 * s.mu * s.N >= 2.4 - 1e-9 : Math.tan(s.b * rad) <= s.mu + 1e-9);
const modell = {
  cam: [V(0.1, 1.7, 1.9), V(0, 0.22, -0.1)], init: { teil: 'druck', b: 15, mu: 0.6, F: 4, N: 1 },
  schem: s => (s.teil === 'druck' ? L3('Von oben: Kraft und Reibungswinkel', '俯视：力与摩擦角', 'From above: force and friction angle') : L3('Reibung trägt das Gewicht', '摩擦力托住重量', 'Friction carries the weight')),
  ctl: {
    b: { t: 'sl', min: 0, max: 60, step: 5, fmt: v => nz(v) + '°', label: L3('Winkel b', '角 b', 'Angle b'), vis: w('druck') },
    F: { t: 'sl', min: 1, max: 10, step: 1, fmt: N1, label: L3('Druck der Finger', '手指的压力', 'Push of the fingers'), vis: w('druck') },
    N: { t: 'sl', min: 1, max: 8, step: 1, fmt: N1, label: L3('Druck jedes Fingers', '每根手指的压力', 'Push of each finger'), vis: w('heben') },
    mu: { t: 'seg', label: L3('Haftung', '附着情况', 'Grip'), opts: [[0.2, L3('nass 0,2', '湿 0.2', 'wet 0.2')], [0.6, L3('trocken 0,6', '干 0.6', 'dry 0.6')], [0.9, L3('Gummi 0,9', '橡胶 0.9', 'rubber 0.9')]] }
  },
  see: s => (s.hide ? [] : s.teil === 'druck' ? ['b:' + s.mu + ':' + s.b, 'F:' + s.F] : ['n:' + s.mu + ':' + s.N]),
  ro: s => {
    const e = T(haelt(s) ? L3('Die Kugel bleibt.', '球留在手里。', 'The ball stays.') : s.teil === 'druck' ? L3('Die Kugel rutscht weg.', '球滑走了。', 'The ball slips away.') : L3('Die Kugel rutscht nach unten.', '球往下滑。', 'The ball slips down.')); if (s.teil === 'heben') return e + ' ' + fill(L3('Reibung höchstens {r} N, Gewicht 2,4 N.', '摩擦力最多 {r} N，重量 2.4 N。', 'Friction at most {r} N, weight 2.4 N.'), { r: nz(2 * s.mu * s.N, 1) });
    return e + ' ' + fill(L3('Entlang der Oberfläche: {q} N. Reibung höchstens: {r} N.', '沿表面的分力：{q} N。最大摩擦力：{r} N。', 'Along the surface: {q} N. Friction at most: {r} N.'), { q: nz(s.F * Math.sin(s.b * rad), 1), r: nz(s.mu * s.F * Math.cos(s.b * rad), 1) });
  },
  draw(s, g) {
    const pf = (p, q, col, W = 2.6) => { const d = [q[0] - p[0], q[1] - p[1]], n = Math.hypot(...d); if (n < 3) return; const u = [d[0] / n, d[1] / n], e = [q[0] - u[0] * 8, q[1] - u[1] * 8]; g.line(...p, ...e, `stroke:${col};stroke-width:${W}`); g.poly([q, [e[0] - u[1] * 4.5, e[1] + u[0] * 4.5], [e[0] + u[1] * 4.5, e[1] - u[0] * 4.5]], 'fill:' + col); }, M = [170, 90], R = 62;
    if (s.teil === 'heben') { const r = 2 * s.mu * s.N, h = v => v * 14; g.line(40, 160, 300, 160, 'stroke:var(--text);stroke-width:1.2'); g.rect(80, 160 - h(2.4), 50, h(2.4), 'fill:' + COL.gold); g.tx(105, 173, T(L3('Gewicht', '重量', 'weight')), 11); g.tx(105, 154 - h(2.4), '2' + T(L3(',', '.', '.')) + '4 N', 11, 'middle', 'var(--text)', 700); if (s.hide) return g.tx(225, 130, '?', 30, 'middle', COL.red, 700); g.rect(200, 160 - Math.min(140, h(r)), 50, Math.min(140, h(r)), `fill:${haelt(s) ? COL.green : COL.red}`); g.tx(225, 173, T(L3('Reibung, höchstens', '最大摩擦力', 'friction, at most')), 11); g.tx(225, 154 - Math.min(132, h(r)), nz(r, 1) + ' N', 11, 'middle', 'var(--text)', 700); return; }
    g.s.el('circle', { cx: M[0], cy: M[1], r: R, style: `fill:${COL.gold};opacity:0.35;stroke:${COL.gold};stroke-width:2` }); g.dot(...M, 'var(--text)', 3); const b = s.b * rad; [1, -1].forEach(d => { const K = [M[0] + d * R * Math.cos(b), M[1] + R * Math.sin(b)], gr = Math.atan(s.mu); if (!s.hide) { const q = a => [K[0] - d * 58 * Math.cos(a), K[1] - 58 * Math.sin(a)]; g.poly([K, q(b - gr), q(b + gr)], `fill:${COL.green};opacity:0.3`); } g.line(...K, ...M, 'stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'); pf([K[0] + d * 48, K[1]], K, COL.red, 3); g.line(...K, K[0] - d * 50, K[1], `stroke:${COL.red};stroke-width:1.6;stroke-dasharray:4 3`); });
    if (s.b) g.tx(M[0] + R * Math.cos(b) - 34, M[1] + R * Math.sin(b) - 6 - s.b * 0.1, 'b', 12, 'middle', COL.red, 700); g.tx(8, 14, s.hide ? '?' : nz(s.b) + '° : ' + nz(Math.atan(s.mu) / rad, 0) + '°', 11, 'start', s.hide ? COL.red : haelt(s) ? COL.green : COL.red, 700);
  },
  build(s, k) {
    const R = 0.24, finger = (K, d, y) => { const a = K.clone().add(V(d * 0.075, 0, 0)), e = a.clone().add(V(d * 0.32, 0.03, 0.1)), h = e.clone().add(V(d * 0.3, 0.1, 0.35)); k.rod(a, e, 0.07, 0xe8b894); k.ball(0.07, 0xe8b894, a.x, a.y, a.z); k.ball(0.07, 0xe8b894, e.x, e.y, e.z); k.rod(e, h, 0.07, 0xe8b894); const n = k.ball(0.04, 0xf6ddcc, a.x + d * 0.03, a.y + 0.055, a.z); n.scale.set(1.2, 0.35, 0.9); }; k.box(2.6, 0.03, 1.9, 0x7f9fb3, 0, -0.016, 0);
    const ok = haelt(s), farbe = s.mu < 0.3 ? 0x62b6d9 : s.mu > 0.8 ? 0xc44832 : 0xe0b040, rau = s.mu < 0.3 ? 0.1 : 0.7, mt = k.mat(farbe, { roughness: rau });
    if (s.teil === 'heben') { const y = 0.5, yb = s.hide || ok ? y : R; finger(V(-R, y, 0), -1); finger(V(R, y, 0), 1); k.ball(R, mt, 0, yb, 0); k.arrow(V(-R - 0.5, y + 0.12, 0), V(-R - 0.14, y + 0.12, 0), 0.012, 0xc44832); k.arrow(V(R + 0.5, y + 0.12, 0), V(R + 0.14, y + 0.12, 0), 0.012, 0xc44832); k.label(V(R + 0.35, y + 0.14, 0), nz(s.N) + ' N'); k.label(V(0, yb + R, 0), s.hide ? '?' : '240 g'); return; }
    const b = s.b * rad, K = d => V(d * R * Math.cos(b), R, R * Math.sin(b)), weg = s.hide || ok ? 0 : -0.55; finger(K(-1), -1); finger(K(1), 1); k.ball(R, mt, 0, R, weg); if (weg) { const q = k.ball(R, k.glass(farbe, 0.25), 0, R, 0); q.castShadow = false; k.arrow(V(0, 0.02, -0.02), V(0, 0.02, -0.34), 0.012, 0xffffff); } [-1, 1].forEach(d => k.arrow(K(d).add(V(d * 0.52, 0.17, 0)), K(d).add(V(d * (0.3 - s.F * 0.02), 0.17, 0)), 0.013, 0xc44832)); k.label(K(1).add(V(0.45, 0.2, 0)), nz(s.F) + ' N'); if (s.hide) k.label(V(0, 2 * R, 0), '?');
  }
};
window.Sims = window.Sims || {};
window.Sims.zange3d = makeSim({ modell });
