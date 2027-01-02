/* Reading the wind from smoke and rain – lesson M-C42, built on mathe/idee/sims/kit3d.js (ES module).
   smoke: a ship moves with u, the wind with w; the puffs lie along w − u. rain: drops fall 8 m/s; seen from the train they move with (wind − train) sideways.
   keys teil 'rauch' (ships go 4 m/s east and 4 m/s west; wx, wy = wind towards east / north in m/s) | 'regen' (u 0 … 30 train, w −10 … 10 wind along the track, + = same direction as the train)
   seen 'w:<wx>:<wy>' · 'r:<u>:<w>'. Registers window.Sims.wind3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), deg = 180 / Math.PI, U = 4, VF = 8;
const modell = {
  cam: [V(0, 1.75, 1.75), V(0, 0.08, 0.05)], init: { teil: 'rauch', wx: 0, wy: 0, u: 0, w: 0, b: 2 },
  schem: s => (s.teil === 'rauch' ? L3('Von oben: Wind (blau) und Rauchfahnen (grau)', '俯视图：风（蓝）和烟迹（灰）', 'From above: wind (blue) and smoke trails (grey)') : L3('Blick aus dem Seitenfenster', '从侧窗向外看', 'View through the side window')),
  ctl: {
    b: { t: 'seg', label: L3('Schiffe', '船', 'Ships'), opts: [[1, L3('nur rot', '只有红船', 'only red')], [2, L3('beide', '两艘', 'both')]], vis: w('rauch') },
    wx: { t: 'sl', min: -8, max: 8, step: 2, fmt: v => nz(v) + ' m/s', label: L3('Wind nach Osten', '风向东的分量', 'Wind towards the east'), vis: w('rauch') },
    wy: { t: 'sl', min: -8, max: 8, step: 2, fmt: v => nz(v) + ' m/s', label: L3('Wind nach Norden', '风向北的分量', 'Wind towards the north'), vis: w('rauch') },
    u: { t: 'sl', min: 0, max: 20, step: 2, fmt: v => nz(v) + ' m/s', label: L3('Zug', '火车速度', 'Train'), vis: w('regen') },
    w: { t: 'sl', min: -12, max: 12, step: 2, fmt: v => nz(v) + ' m/s', label: L3('Wind in Fahrtrichtung', '沿行驶方向的风', 'Wind in the direction of travel'), vis: w('regen') }
  },
  see: s => (s.hide ? [] : [s.teil === 'rauch' ? 'w:' + s.wx + ':' + s.wy : 'r:' + s.u + ':' + s.w]),
  ro: s => {
    if (s.teil === 'rauch') return s.wx === U && !s.wy ? T(L3('Der Wind ist so schnell wie das rote Schiff: Sein Rauch steigt senkrecht.', '风和红船一样快：红船的烟笔直上升。', 'The wind is as fast as the red ship: its smoke rises straight up.')) : s.wx === -U && !s.wy ? T(L3('Der Wind ist so schnell wie das gelbe Schiff: Sein Rauch steigt senkrecht.', '风和黄船一样快：黄船的烟笔直上升。', 'The wind is as fast as the yellow ship: its smoke rises straight up.')) : fill(L3('Windstärke: {w} m/s.', '风速：{w} m/s。', 'Wind speed: {w} m/s.'), { w: nz(Math.hypot(s.wx, s.wy), 1) });
    const d = s.u - s.w; return fill(L3('Die Spuren sind um {a}° gegen die Senkrechte geneigt{r}.', '雨痕与竖直方向成 {a}°{r}。', 'The streaks are tilted by {a}° from the vertical{r}.'), { a: nz(Math.abs(Math.atan(d / VF) * deg), 0), r: d ? T(d > 0 ? L3(', unten nach hinten', '，下端偏向后方', ', bottom towards the back') : L3(', unten nach vorn', '，下端偏向前方', ', bottom towards the front')) : '' });
  },
  draw(s, g) {
    const pf = (p, q, col, W = 2.6) => { const d = [q[0] - p[0], q[1] - p[1]], n = Math.hypot(...d); if (n < 3) return; const u = [d[0] / n, d[1] / n], e = [q[0] - u[0] * 7, q[1] - u[1] * 7]; g.line(...p, ...e, `stroke:${col};stroke-width:${W}`); g.poly([q, [e[0] - u[1] * 4, e[1] + u[0] * 4], [e[0] + u[1] * 4, e[1] - u[0] * 4]], 'fill:' + col); };
    if (s.teil === 'regen') {
      g.rect(60, 24, 220, 132, 'fill:#8fb4cc;stroke:var(--text);stroke-width:3;opacity:0.9'); g.tx(70, 172, T(L3('hinten', '后', 'back')), 11, 'start'); g.tx(270, 172, T(L3('vorn', '前', 'front')), 11, 'end'); pf([140, 168], [200, 168], 'var(--text)', 2);
      if (s.hide) return g.tx(170, 102, '?', 34, 'middle', COL.red, 700); const t = (s.u - s.w) / VF; for (let i = 0; i < 26; i++) { const x = 66 + (i * 83 % 212), y = 32 + (i * 47 % 84), L = 26 / Math.hypot(1, t); g.line(x, y, Math.max(61, Math.min(279, x - t * L)), y + L, 'stroke:#16324a;stroke-width:1.8'); } return;
    }
    const m = 7.5, O = [170, 94], sch = (x, y, d, c) => { g.poly([[x + d * 13, y], [x + d * 5, y - 5], [x - d * 11, y - 5], [x - d * 11, y + 5], [x + d * 5, y + 5]], 'fill:' + c); }; g.tx(326, 98, T(L3('Ost', '东', 'E')), 11, 'end'); g.tx(170, 14, T(L3('Nord', '北', 'N')), 11);
    const paar = s.b === 2 ? [[100, 128, 1, COL.red], [240, 128, -1, COL.gold]] : [[150, 128, 1, COL.red]]; paar.forEach(([x, y, d, c]) => { if (!s.hide) { const r = [s.wx - d * U, s.wy]; g.line(x, y, x + r[0] * m * 1.1, y - r[1] * m * 1.1, 'stroke:#9aa4ab;stroke-width:7;stroke-linecap:round;opacity:0.85'); } else g.tx(x - d * 30, y - 24, '?', 22, 'middle', COL.red, 700); sch(x, y, d, c); });
    if (s.wx || s.wy) pf([40, 50], [40 + s.wx * 3.6, 50 - s.wy * 3.6], COL.blue, 3); else g.dot(40, 50, COL.blue, 3); g.tx(40, 92, T(L3('Wind', '风', 'wind')), 11, 'middle', COL.blue, 700);
  },
  build(s, k) {
    if (s.teil === 'regen') {
      k.box(3, 0.02, 1.9, 0x7ca35e, 0, -0.01, 0); [-0.1, 0.1].forEach(z => k.box(3, 0.02, 0.02, 0x777777, 0, 0.02, 0.1 + z)); for (let i = 0; i < 16; i++) k.box(0.05, 0.012, 0.34, 0x8a6a48, -1.4 + i * 0.187, 0.01, 0.1); const t = (s.u - s.w) / VF;
      k.box(1.5, 0.12, 0.3, 0xc44832, 0, 0.12, 0.1); k.box(1.5, 0.1, 0.3, 0xc44832, 0, 0.5, 0.1); k.box(1.5, 0.3, 0.02, 0x26404f, 0, 0.3, 0.02); for (let i = 0; i < 5; i++) k.box(0.05, 0.3, 0.3, 0xc44832, -0.725 + i * 0.3625, 0.3, 0.1); [-0.55, -0.35, 0.35, 0.55].forEach(x => { const c = k.cyl(0.05, 0.03, 0x333333, x, 0.06, 0.25); c.rotation.x = Math.PI / 2; }); k.arrow(V(0.85, 0.3, 0.1), V(0.85 + 0.1 + s.u * 0.018, 0.3, 0.1), 0.014, 0xc44832); k.label(V(1, 0.34, 0.1), nz(s.u) + ' m/s');
      if (s.w) k.arrow(V(-s.w * 0.02, 0.85, -0.3), V(s.w * 0.02, 0.85, -0.3), 0.014, 0x2f6fae); k.label(V(0, 0.87, -0.3), T(L3('Wind', '风', 'wind')) + ' ' + nz(s.w) + ' m/s'); if (s.hide) return;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { const L = 0.1 / Math.hypot(1, t), x = -0.54 + i * 0.3625 + ((j * 5 % 7) - 3) * 0.032, y = 0.42 - (j % 3) * 0.075; k.rod(V(Math.min(x + t * L / 2, -0.4 + i * 0.3625), y, 0.255), V(Math.max(x - t * L / 2, -0.69 + i * 0.3625), y - L, 0.255), 0.004, 0xd8f0ff); } return;
    }
    k.box(3, 0.02, 1.9, 0x3f86b0, 0, -0.01, 0); const f = 0.085, schiff = (x, z, d, c) => { const G = new THREE.Group(), q = o => { G.add(o); return o; }; q(k.box(0.3, 0.07, 0.11, c, 0, 0.03, 0)); const n = q(k.add(new THREE.ConeGeometry(0.075, 0.12, 4), c, 0.2, 0.03, 0)); n.rotation.z = -Math.PI / 2; n.scale.y = 1; q(k.box(0.13, 0.06, 0.08, 0xf4f4f4, -0.03, 0.095, 0)); q(k.cyl(0.02, 0.1, 0x333333, -0.03, 0.17, 0)); G.position.set(x, 0, z); G.rotation.y = d > 0 ? 0 : Math.PI; k.dyn.add(G); };
    const paar = s.b === 2 ? [[-0.55, 0.45, 1, 0xc44832], [0.55, 0.45, -1, 0xe0b040]] : [[-0.1, 0.4, 1, 0xc44832]]; paar.forEach(([x, z, d, c]) => { schiff(x, z, d, c); if (s.hide) { k.label(V(x - d * 0.25, 0.25, z - 0.2), '?'); return; } const r = [s.wx - d * U, s.wy], ruhe = Math.hypot(...r) < 0.1; for (let i = 0; i < 14; i++) { const o = k.ball(0.022 + i * 0.0035, k.glass(0xe8ebee, 0.85 - i * 0.045), x - d * 0.03 + r[0] * f * i / 13, 0.24 + i * (ruhe ? 0.045 : 0.012), z - r[1] * f * i / 13); o.castShadow = false; } });
    if (s.wx || s.wy) k.arrow(V(-0.85 - s.wx * 0.02, 0.05, -0.3 + s.wy * 0.02), V(-0.85 + s.wx * 0.02, 0.05, -0.3 - s.wy * 0.02), 0.014, 0x1e4f8a); k.label(V(-1.0, 0.07, -0.16), T(L3('Wind', '风', 'wind')) + (s.wx || s.wy ? '' : ' 0')); k.text('N', 0.12, 0.01, -0.56, 0.13); k.arrow(V(0.12, 0.01, -0.2), V(0.12, 0.01, -0.46), 0.008, 0xffffff);
  }
};
window.Sims = window.Sims || {};
window.Sims.wind3d = makeSim({ modell });
