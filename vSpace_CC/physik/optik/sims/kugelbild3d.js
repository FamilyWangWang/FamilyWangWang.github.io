/* A tower upside down in a glass ball – lesson O-C09, built on mathe/idee/sims/kit3d.js (ES module).
   model: rays near the axis; focal length from the centre f = n R / (2 (n − 1)); tower 40 m; image height B = 40 m · f / (g − f), g from the centre.
   keys teil 'weit' (g 100 … 500 m, glass, R 4 cm) | 'kugel' (R 2 … 8 cm, g 200 m) | 'stoff' (m 1 water-filled 1,33 | 2 glass 1,5 | 3 sapphire 1,77; R 4 cm, g 200 m)
   seen 'g:<g>' · 'R:<R>' · 'm:<m>'. Distances to the tower not to scale. Registers window.Sims.kugelbild3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, N = { 1: 1.33, 2: 1.5, 3: 1.77 }, MN = { 1: L3('Wasser', '水', 'water'), 2: L3('Glas', '玻璃', 'glass'), 3: L3('Saphir', '蓝宝石', 'sapphire') };
const gg = s => (s.teil === 'weit' ? s.g : 200), RR = s => (s.teil === 'kugel' ? s.R : 4), nn = s => (s.teil === 'stoff' ? N[s.m] : 1.5), ff = s => nn(s) * RR(s) / (2 * (nn(s) - 1)), bild = s => 40000 * ff(s) / 100 / (gg(s) - ff(s) / 100);
const modell = {
  cam: [V(1.15, 0.95, 1.75), V(0.05, 0.38, 0)], schem: () => L3('Strahlen durch die Kugel (von der Seite)', '穿过球的光线（侧视）', 'Rays through the ball (from the side)'), init: { teil: 'weit', g: 100, R: 4, m: 2 },
  ctl: { g: { t: 'sl', min: 100, max: 500, step: 50, fmt: v => nz(v) + ' m', label: L3('Abstand des Turms', '塔的距离', 'Distance of the tower'), vis: w('weit') }, R: { t: 'sl', min: 2, max: 8, step: 1, fmt: v => nz(v) + ' cm', label: L3('Radius der Kugel', '球的半径', 'Radius of the ball'), vis: w('kugel') }, m: { t: 'seg', label: L3('Kugel aus', '球的材料', 'Ball of'), opts: [1, 2, 3].map(x => [x, MN[x]]), vis: w('stoff') } },
  see: s => (s.hide ? [] : [s.teil === 'weit' ? 'g:' + s.g : s.teil === 'kugel' ? 'R:' + s.R : 'm:' + s.m]),
  ro: s => fill(L3('Brennweite {f} cm ab der Kugelmitte. Das Bild des 40-m-Turms ist {b} mm hoch und steht {a} cm hinter der Kugel.', '焦距 {f} cm（从球心算起）。40 m 高的塔，像高 {b} mm，位于球后 {a} cm 处。', 'Focal length {f} cm from the centre of the ball. The image of the 40 m tower is {b} mm high and stands {a} cm behind the ball.'), { f: nz(ff(s), 1), b: nz(bild(s), 1), a: nz(ff(s) - RR(s), 1) }),
  draw(s, g) {
    const e = 9.6, X = 128, Yy = 84, R = RR(s) * e * (s.teil === 'kugel' ? 0.7 : 1), f = ff(s) * e * (s.teil === 'kugel' ? 0.7 : 1), B = Math.min(60, bild(s) / 10 * e * 1.8); g.line(8, Yy, 332, Yy, 'stroke:var(--muted);stroke-width:1;stroke-dasharray:4 4'); g.s.el('circle', { cx: X, cy: Yy, r: R, style: 'fill:#8fc3dd;opacity:0.45;stroke:var(--text);stroke-width:1.2' });
    if (s.hide) { g.tx(270, 60, '?', 30, 'middle', COL.red, 700); return; }
    const st = `stroke:${COL.gold};stroke-width:1.7`, sl = B / f; [-0.45, 0, 0.45].forEach(u => { const h = u * R, xi = X - Math.sqrt(R * R - h * h), xo = X + Math.sqrt(R * R - h * h) * 0.96, y = x => Yy - h + (x - X) * sl, ye = Yy + B, yo = u ? y(xi) + (ye - y(xi)) * (xo - xi) / (X + f - xi) * (0.86) : Yy + (xo - X) * sl; g.path([[8, y(8)], [xi, y(xi)], [xo, yo], [X + f, ye]], st); });
    g.arrow ? g.arrow(X + f, Yy, X + f, Yy + B) : g.line(X + f, Yy, X + f, Yy + B, `stroke:${COL.red};stroke-width:4`); g.tx(X + f + 8, Yy + B / 2 + 4, nz(bild(s), 1) + ' mm', 12, 'start', 'var(--text)', 700); g.tx(X + f, Yy - 7, T(L3('Bild', '像', 'image')), 11, 'middle', COL.red, 700); g.tx(8, 157, T(L3('Licht von der Turmspitze', '来自塔尖的光', 'light from the top of the tower')), 11, 'start', 'var(--text)');
  },
  build(s, k) {
    const e = 0.052, R = RR(s) * e, f = ff(s) * e, y = 0.46, x = 0.25, B = bild(s) / 10 * e * 1.8, tw = 0.62 * Math.pow(100 / gg(s), 0.45); k.box(1.9, 0.04, 1.0, 0x9db58a, 0.05, -0.02, 0);
    const turm = (px, py, pz, h, um, c1, c2) => { const d = um ? -1 : 1; k.box(h * 0.2, h * 0.7, h * 0.2, c1, px, py + d * h * 0.35, pz); k.box(h * 0.26, h * 0.06, h * 0.26, c2, px, py + d * h * 0.73, pz); const o = k.cyl(h * 0.11, h * 0.24, c2, px, py + d * h * 0.88, pz, 4); o.scale.set(1, 1, 1); k.box(h * 0.02, h * 0.1, h * 0.12, 0x3a4a55, px + h * 0.1, py + d * h * 0.5, pz); };
    turm(-0.72, 0, 0, tw, false, 0xd8c3a0, 0xb0412f); k.label(V(-0.72, tw + 0.05, 0), '40 m · ' + nz(gg(s)) + ' m'); k.cyl(0.09, 0.03, 0x59636b, x, 0.015, 0); k.rod(V(x, 0, 0), V(x, y - R, 0), 0.014, 0x59636b); k.ball(R, k.glass(s.teil === 'stoff' && s.m === 1 ? 0x7fb9dd : s.teil === 'stoff' && s.m === 3 ? 0xb9c4ea : 0xcfe6ee, 0.42), x, y, 0);
    k.box(0.006, 0.42, 0.42, k.glass(0xffffff, 0.35), x + f + 0.012, y, 0); if (s.hide) { k.label(V(x + f + 0.1, y + 0.05, 0), '?'); return; } turm(x + f, y, 0, B, true, 0xd8c3a0, 0xb0412f); [0, 0.45, -0.45].forEach(u => { k.rod(V(-0.62, tw * 0.95 + u * 0.05, 0), V(x - R * Math.sqrt(1 - u * u), y + u * R, 0), 0.0035, 0xf2c14e); k.rod(V(x + R * Math.sqrt(1 - u * u) * 0.96, y + u * R * 0.42 - B * 0.35, 0), V(x + f, y - B, 0), 0.0035, 0xf2c14e); }); k.label(V(x + f + 0.06, y - B - 0.09, 0), nz(bild(s), 1) + ' mm');
  }
};
window.Sims = window.Sims || {};
window.Sims.kugelbild3d = makeSim({ modell });
