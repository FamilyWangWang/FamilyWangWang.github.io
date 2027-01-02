/* A ruler on a rolling can: why it goes twice as far – lesson M-B21, built on mathe/idee/sims/kit3d.js (ES module).
   rolling without slipping everywhere. The axis moves s, the top of the can 2 s. stepped roller: the axle (radius r) rolls on rails, the board lies on the disc (radius R): board s (1 + R / r).
   keys teil 'dose' (s 0 … 30 cm) | 'stufe' (s 0 … 20 cm, q = R/r 0.5 | 1 | 2 | 3) | 'bau' (p 0 … 8: board pushed 20 cm per step over rollers; the rollers fall back by half)
   seen 'd:<s>' · 'q:<q>:<s>' · 'p:<p>'. Registers window.Sims.lineal3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), cm = v => nz(v) + ' cm';
const fak = s => (s.teil === 'stufe' ? 1 + s.q : 2);
const modell = {
  cam: [V(0.1, 0.85, 2.1), V(0.05, 0.2, 0)], init: { teil: 'dose', s: 0, q: 1, p: 0 }, schem: L3('Wege im Vergleich', '路程比较', 'Distances compared'),
  ctl: {
    s: { t: 'sl', min: 0, max: 30, step: 5, fmt: cm, label: L3('Weg der Rollenachse', '滚筒轴心的路程', 'Distance of the roller axis'), vis: w('dose', 'stufe') },
    q: { t: 'seg', label: L3('Scheibe : Achse', '圆盘半径 ÷ 轴半径', 'Disc : axle'), opts: [[0.5, '0.5'], [1, '1'], [2, '2']].map(([v]) => [v, L3(nz(v).replace('.', ','), String(v), String(v))]), vis: w('stufe') },
    p: { t: 'sl', min: 0, max: 60, step: 10, fmt: cm, label: L3('Weg der Kiste', '箱子的路程', 'Distance of the crate'), vis: w('bau') }
  },
  see: s => (s.hide ? [] : [s.teil === 'dose' ? 'd:' + s.s : s.teil === 'stufe' ? 'q:' + s.q + ':' + s.s : 'p:' + s.p]),
  ro: s => (s.teil === 'bau' ? fill(L3('Kiste {a} cm, Rollen {b} cm vorwärts. Die Rollen bleiben {b} cm zurück.', '箱子前进 {a} cm，滚木前进 {b} cm。滚木落后 {b} cm。', 'Crate {a} cm, rollers {b} cm forward. The rollers fall back by {b} cm.'), { a: nz(s.p), b: nz(s.p / 2) }) : fill(L3('Achse: {s} cm. Brett: {b} cm.', '轴心：{s} cm。木板：{b} cm。', 'Axis: {s} cm. Board: {b} cm.'), { s: nz(s.s), b: nz(s.s * fak(s), 1) })),
  draw(s, g) {
    const bau = s.teil === 'bau', a = bau ? s.p / 2 : s.s, b = bau ? s.p : s.s * fak(s), X = v => 92 + v / 90 * 225; [0, 30, 60, 90].forEach(v => { g.line(X(v), 22, X(v), 84, 'stroke:var(--muted);stroke-width:0.5;opacity:0.5'); g.tx(X(v), 97, nz(v), 10); }); g.tx(X(90) + 4, 110, 'cm', 10, 'end');
    [[26, a, COL.gold, L3('Rolle', '滚筒', 'roller')], [56, b, COL.blue, bau ? L3('Kiste', '箱子', 'crate') : L3('Brett', '木板', 'board')]].forEach(([y, v, c, n], i) => { g.tx(86, y + 15, T(n), 11, 'end', 'var(--text)', 700); if (s.hide && i === (bau ? 0 : 1)) return g.tx(X(6), y + 17, '?', 18, 'start', COL.red, 700); g.rect(X(0), y, Math.max(1, X(v) - X(0)), 22, 'fill:' + c); });
    const cx = 120, cy = 146, r = 22, f = s.teil === 'stufe' ? s.q : 1; if (bau) return; const R = Math.min(30, 14 * Math.max(1, f) + 2), rk = R / Math.max(1, f); g.s.el('circle', { cx, cy, r: f >= 1 ? R : rk * 1, style: `fill:none;stroke:${COL.gold};stroke-width:2` }); if (f !== 1) g.s.el('circle', { cx, cy, r: f >= 1 ? rk : R * f, style: `fill:none;stroke:${COL.gold};stroke-width:2` });
    if (s.hide) return; const un = f >= 1 ? cy + rk : cy + rk, ob = cy - (f >= 1 ? R : R * f), k = 34; [[un, 0], [cy, 1], [ob, 1 + f]].forEach(([y, v]) => { if (v) { g.line(cx, y, cx + v * k, y, `stroke:${COL.green};stroke-width:2.5`); g.poly([[cx + v * k + 7, y], [cx + v * k, y - 4], [cx + v * k, y + 4]], 'fill:' + COL.green); g.tx(cx + v * k + 12, y + 4, nz(v) + ' v', 10.5, 'start', 'var(--text)', 700); } else g.dot(cx, y, COL.red, 4); }); g.tx(cx - 42, un + 4, T(L3('in Ruhe', '静止', 'at rest')), 10, 'end', COL.red, 700); g.line(cx - 38, un, cx - 5, un, `stroke:${COL.red};stroke-width:1`);
  },
  build(s, k) {
    const f = 0.02, x0 = -0.75; if (s.teil === 'bau') {
      const fx = 0.014, a = s.p * fx, r = 0.055, K = V(-0.55 + a, 0, 0); k.box(2.9, 0.02, 1, 0xd9c49a, 0.05, -0.01, 0); k.box(0.95, 0.04, 0.42, 0x8a6a48, K.x, 2 * r + 0.02, 0); k.box(0.72, 0.3, 0.36, 0xc9a36a, K.x, 2 * r + 0.19, 0); for (let i = 0; i < 4; i++) { const x = -0.55 - 0.4 + i * 0.27 + (s.hide ? 0 : a / 2), c = k.cyl(r, 0.6, 0xa9773f, x, r, 0); c.rotation.x = Math.PI / 2; const d = k.cyl(0.012, 0.005, 0x4a2f16, x + 0.03 * Math.sin((s.hide ? 0 : a / 2) / r), r + 0.03 * Math.cos((s.hide ? 0 : a / 2) / r), 0.302); d.rotation.x = Math.PI / 2; } k.box(0.008, 0.03, 0.9, 0x2f6fae, -0.55 + 0.475, 0.005, 0); k.arrow(V(K.x + 0.5, 0.3, 0), V(K.x + 0.72, 0.3, 0), 0.014, 0xc44832); k.label(V(K.x, 0.47, 0), nz(s.p) + ' cm'); if (s.hide) k.label(V(0, 0.12, 0.35), '?'); return;
    }
    k.box(2.9, 0.02, 1.1, 0xd9c49a, 0.05, -0.01, 0); for (let c = 0; c <= 90; c += 10) { k.box(0.005, 0.004, c % 30 ? 0.06 : 0.1, 0x3b3128, x0 + c * f, 0.002, 0.44); if (c % 30 === 0) k.text(nz(c), x0 + c * f, 0.003, 0.52, 0.075, { color: '#3b3128' }); }
    const st = s.teil === 'stufe', q = st ? s.q : 1, r = st ? 0.09 : 0.14, R = r * q, y0 = st ? 0.12 : 0, sx = x0 + s.s * f, dr = s.s * f / r, top = y0 + r + R, bx = s.hide ? 0 : s.s * fak(s) * f;
    if (st) { [-0.22, 0.22].forEach(z => { k.box(1.5, y0, 0.05, 0x8a8f94, x0 + 0.55, y0 / 2, z); }); }
    const walz = (rad, h, c, z = 0) => { const o = k.cyl(rad, h, c, sx, y0 + r, z, 32); o.rotation.x = Math.PI / 2; return o; }; if (st) { walz(r, 0.56, 0x9aa4ab); walz(R === r ? r * 1.001 : R, 0.3, 0xe0b040); } else walz(r, 0.4, 0xe0b040);
    const z1 = st ? 0.155 : 0.205, rm = st ? Math.max(R, 0.03) : r; k.rod(V(sx, y0 + r, z1 + (st && R < r ? 0.13 : 0)), V(sx + Math.sin(dr) * rm * 0.92, y0 + r + Math.cos(dr) * rm * 0.92, z1 + (st && R < r ? 0.13 : 0)), 0.008, 0x4a2f16);
    k.box(1.0, 0.025, 0.16, 0x2f6fae, x0 - 0.3 + 0.3 + bx, top + 0.0125, 0); k.box(0.012, 0.028, 0.165, 0xffffff, x0 + bx, top + 0.014, 0); k.rod(V(x0 + bx, top, 0.09), V(x0 + bx, 0.01, 0.44), 0.003, 0x2f6fae); k.ball(0.014, 0x2f6fae, x0 + bx, 0.012, 0.44); k.ball(0.014, 0xb8862b, sx, 0.012, 0.4); k.label(V(x0 + bx, top + 0.04, 0), s.hide ? '?' : nz(s.s * fak(s), 1) + ' cm'); if (!s.hide || s.s) k.label(V(sx, y0 + r - 0.06, z1 + 0.1), nz(s.s) + ' cm');
  }
};
window.Sims = window.Sims || {};
window.Sims.lineal3d = makeSim({ modell });
