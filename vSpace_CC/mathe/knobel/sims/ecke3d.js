/* Add the missing corner: a·b + a + b becomes a product – lesson MK-C17, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'plus': rectangle a × b, a strip a and a strip b; with the red corner it is (a + 1)(b + 1); wanted: a·b + a + b = ziel
   teil 'bruch': 1/a + 1/b = 1/4, that is (a − 4)(b − 4) = 16; rectangle a × b with strips of width 4
   ecke = corner shown. seen 'p:<ziel>:<a>:<b>' (sum is right) · 'q:<a>:<b>' (fractions right) · 'ecke'. Registers window.Sims.ecke3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const P = s => s.teil === 'plus', wert = s => s.a * s.b + s.a + s.b, rest = s => (s.u - 4) * (s.v - 4);
const modell = {
  cam: [V(0.05, 1.95, 1.35), V(0, 0, 0.02)], init: { teil: 'plus', a: 4, b: 3, u: 10, v: 8, ziel: 23, ecke: false }, schem: s => (P(s) ? L3('Rechteck mit zwei Streifen', '长方形加两条边带', 'Rectangle with two strips') : L3('Rechteck a × b mit zwei Streifen der Breite 4', '长方形 a × b 与两条宽为 4 的带', 'Rectangle a × b with two strips of width 4')),
  ctl: { a: { t: 'sl', min: 1, max: 18, step: 1, label: L3('a', 'a', 'a'), vis: P }, b: { t: 'sl', min: 1, max: 18, step: 1, label: L3('b', 'b', 'b'), vis: P }, u: { t: 'sl', min: 5, max: 20, step: 1, label: L3('a', 'a', 'a'), vis: s => !P(s) }, v: { t: 'sl', min: 5, max: 20, step: 1, label: L3('b', 'b', 'b'), vis: s => !P(s) }, ecke: { t: 'tog', label: L3('Ecke ergänzen', '补上角', 'Add the corner'), vis: P } },
  see(s) { if (s.hide) return []; if (P(s)) return [wert(s) === s.ziel && `p:${s.ziel}:${s.a}:${s.b}`, s.ecke && 'ecke'].filter(Boolean); return rest(s) === 16 ? [`q:${s.u}:${s.v}`] : []; },
  ro(s) {
    if (P(s)) { const w = wert(s); return fill(L3('{a} · {b} + {a} + {b} = {w}', '{a} × {b} + {a} + {b} = {w}', '{a} · {b} + {a} + {b} = {w}'), { a: s.a, b: s.b, w }) + fill(w === s.ziel ? L3(' (gesucht {z} ✓)', '（目标 {z} ✓）', ' (wanted {z} ✓)') : L3(' (gesucht {z})', '（目标 {z}）', ' (wanted {z})'), { z: s.ziel }) + (s.ecke ? fill(L3(' · mit Ecke: {p} · {q} = {r}', ' · 补角后：{p} × {q} = {r}', ' · with the corner: {p} · {q} = {r}'), { p: s.a + 1, q: s.b + 1, r: w + 1 }) : ''); }
    const r = rest(s); return fill(L3('1/{u} + 1/{v} = {z}/{n} · blaue Fläche: {p} · {q} = {r}', '1/{u} + 1/{v} = {z}/{n} · 蓝色面积：{p} × {q} = {r}', '1/{u} + 1/{v} = {z}/{n} · blue area: {p} · {q} = {r}'), { u: s.u, v: s.v, z: s.u + s.v, n: s.u * s.v, p: s.u - 4, q: s.v - 4, r }) + (r === 16 ? ' · = 1/4 ✓' : '');
  },
  draw(s, g) {
    const [a, b] = P(s) ? [s.a + 1, s.b + 1] : [s.u, s.v], q = Math.min(300 / a, 140 / b), x0 = 170 - a * q / 2, y0 = 12, w = P(s) ? 1 : 4, R = (x, y, l, h, c, o) => g.rect(x0 + x * q, y0 + y * q, l * q - 0.8, h * q - 0.8, 'fill:' + c + ';fill-opacity:' + o);
    R(0, 0, a - w, b - w, COL.blue, 0.55); R(0, b - w, a - w, w, COL.gold, 0.7); R(a - w, 0, w, b - w, COL.gold, 0.7); if (!P(s) || s.ecke) R(a - w, b - w, w, w, COL.red, 0.75);
    if (!s.hide) { g.tx(x0 + (a - w) * q / 2, y0 + (b - w) * q / 2 + 4, (a - w) + ' · ' + (b - w), 12, 'middle', 'var(--text)', 700); } g.tx(170, 170, P(s) ? (s.hide ? '?' : s.ecke ? '(a + 1) · (b + 1) = ' + (wert(s) + 1) : 'a · b + a + b = ' + wert(s)) : (s.hide ? '?' : '(a − 4) · (b − 4) = ' + rest(s)), 13, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    k.box(2.5, 0.04, 1.5, 0xd9cfbd, 0, -0.02, 0); const pl = P(s), w = pl ? 1 : 4, a = pl ? s.a : s.u - 4, b = pl ? s.b : s.v - 4, q = Math.min(2.2 / (a + w), 1.25 / (b + w), 0.2), x0 = -(a + w) * q / 2, z0 = -(b + w) * q / 2;
    const F = (x, z, l, h, c, y = 0.05) => { k.box(l * q - 0.006, y, h * q - 0.006, c, x0 + (x + l / 2) * q, y / 2, z0 + (z + h / 2) * q); if (q > 0.035) { for (let i = 1; i < l; i++) k.box(0.004, 0.002, h * q - 0.01, 0x00000, x0 + (x + i) * q, y + 0.001, z0 + (z + h / 2) * q); for (let i = 1; i < h; i++) k.box(l * q - 0.01, 0.002, 0.004, 0x000000, x0 + (x + l / 2) * q, y + 0.001, z0 + (z + i) * q); } };
    F(0, 0, a, b, 0x4f8fd0); F(0, b, a, w, 0xe0b040); F(a, 0, w, b, 0xe0b040); if (!pl) F(a, b, w, w, 0xc44832); else if (s.ecke) F(a, b, 1, 1, 0xc44832, 0.09); if (s.hide) { k.label(V(0, 0.1, 0), '?'); return null; }
    k.label(V(x0 + a * q / 2, 0.06, z0 + b * q / 2), a * b); k.label(V(x0 + a * q / 2, 0.06, z0 + (b + w / 2) * q), a * w); k.label(V(x0 + (a + w / 2) * q, 0.06, z0 + b * q / 2), b * w); if (!pl) k.label(V(x0 + (a + 2) * q, 0.06, z0 + (b + 2) * q), 16); else if (s.ecke) k.label(V(x0 + (a + 0.5) * q, 0.1, z0 + (b + 0.5) * q), 1); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ecke3d = makeSim({ modell });
