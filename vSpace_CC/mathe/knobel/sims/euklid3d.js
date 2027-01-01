/* The largest common tile: Euclid's algorithm – lesson MK-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys a × b (rectangle, units), teil 'fliesen' (square tiles of side f 1 … 12: do they fit without cutting?) | 'quadrate' (cut off the largest square z times; z 0 … all)
   seen 'f:<a>:<b>:<f>' (fits) · 'x:<a>:<b>:<f>' (does not fit) · 'e:<a>:<b>' (everything cut into squares). Registers window.Sims.euklid3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, FB = [0x2f6fae, 0xc44832, 0xe0a030, 0x2e8a6e, 0x7a4fa3, 0x5d6b78], FC = [COL.blue, COL.red, '#e0a030', COL.green, COL.violet, COL.grey];
/* squares { x, y, q (side), g (group) } */
const QUA = (a, b) => { const o = []; let x = 0, y = 0, u = a, v = b, g = 0; while (u > 0 && v > 0) { if (u >= v) { while (u >= v) { o.push({ x, y, q: v, g }); x += v; u -= v; } } else { while (v >= u) { o.push({ x, y, q: u, g }); y += u; v -= u; } } g++; } return o; };
const ZEI = (a, b) => { const o = []; let u = Math.max(a, b), v = Math.min(a, b); while (v) { o.push([u, Math.floor(u / v), v, u % v]); [u, v] = [v, u % v]; } return o; }, ggt = (a, b) => (b ? ggt(b, a % b) : a), Z = s => Math.min(s.z, QUA(s.a, s.b).length), z0 = s => { s.z = 0; };
const sl = (min, max, l, vis, on) => ({ t: 'sl', min, max, step: 1, label: l, vis, on });
const modell = {
  cam: [V(0.1, 1.5, 1.7), V(0, 0, 0)], schem: s => (s.teil === 'fliesen' ? L3('Passen die Fliesen?', '瓷砖铺得下吗？', 'Do the tiles fit?') : L3('Immer das größte Quadrat', '每次取最大的正方形', 'Always the largest square')), init: { teil: 'fliesen', a: 30, b: 18, f: 1, z: 0 }, reset: z0, act: { weiter: s => { s.z = Math.min(Z(s) + 1, QUA(s.a, s.b).length); }, neu: z0 },
  ctl: { a: sl(2, 40, L3('Länge', '长', 'Length'), null, z0), b: sl(2, 24, L3('Breite', '宽', 'Width'), null, z0), f: sl(1, 12, L3('Seite der Fliese', '瓷砖边长', 'Side of the tile'), w('fliesen')), weiter: { t: 'btn', label: L3('größtes Quadrat abschneiden', '切下最大的正方形', 'cut off the largest square'), vis: w('quadrate') }, neu: { t: 'btn', label: L3('von vorn', '重新开始', 'start again'), vis: w('quadrate') } },
  see(s) { if (s.hide) return []; if (s.teil === 'fliesen') return [`${s.a % s.f || s.b % s.f ? 'x' : 'f'}:${s.a}:${s.b}:${s.f}`]; return Z(s) === QUA(s.a, s.b).length ? [`e:${s.a}:${s.b}`] : []; },
  ro(s) {
    if (s.teil === 'fliesen') { const r = s.a % s.f, q = s.b % s.f; return r || q ? fill(L3('Länge: {r} übrig, Breite: {q} übrig. Man müsste schneiden.', '长边余 {r}，宽边余 {q}。得切割瓷砖。', 'Length: {r} left over, width: {q} left over. You would have to cut.'), { r, q }) : fill(L3('Es passt genau: {x} · {y} = {n} Fliesen.', '正好铺满：{x} × {y} = {n} 块。', 'It fits exactly: {x} · {y} = {n} tiles.'), { x: s.a / s.f, y: s.b / s.f, n: s.a * s.b / s.f / s.f }); }
    const Q = QUA(s.a, s.b), z = Z(s); return z === Q.length ? fill(L3('Fertig. Das kleinste Quadrat hat die Seite {g}: Das ist der ggT von {a} und {b}.', '完成。最小正方形的边长是 {g}：这就是 {a} 和 {b} 的最大公因数。', 'Done. The smallest square has side {g}: that is the gcd of {a} and {b}.'), { g: ggt(s.a, s.b), a: s.a, b: s.b }) : z ? fill(L3('{z} Quadrate abgeschnitten, das letzte mit Seite {q}.', '已切下 {z} 个正方形，最后一个边长 {q}。', '{z} squares cut off, the last one with side {q}.'), { z, q: Q[z - 1].q }) : T(L3('Noch nichts abgeschnitten.', '还没有切。', 'Nothing cut off yet.'));
  },
  draw(s, g) {
    if (s.teil === 'fliesen') { const q = Math.min(300 / s.a, 140 / s.b), x0 = 170 - s.a * q / 2, y0 = 14, f = s.f; g.rect(x0, y0, s.a * q, s.b * q, `fill:${s.hide ? COL.grey : COL.red};fill-opacity:${s.hide ? 0.4 : 0.55}`); if (!s.hide) for (let x = 0; x + f <= s.a; x += f) for (let y = 0; y + f <= s.b; y += f) g.rect(x0 + x * q + 0.4, y0 + y * q + 0.4, f * q - 0.8, f * q - 0.8, `fill:${COL.blue}`); g.tx(170, y0 + s.b * q + 15, `${s.a} × ${s.b}`, 12, 'middle', 'var(--text)', 700); return; }
    const E = ZEI(s.a, s.b), Q = QUA(s.a, s.b), z = Z(s), fertig = z ? Q[z - 1].g + (z === Q.length || Q[z].g > Q[z - 1].g ? 1 : 0) : 0; if (s.hide) { g.tx(170, 96, '?', 34, 'middle', COL.red, 700); return; } const h = Math.min(30, 160 / E.length); E.forEach(([a, q, b, r], i) => { const da = i < fertig; if (i > fertig) return; const t = da ? fill(L3('{a} = {q} · {b} + {r}', '{a} = {q} × {b} + {r}', '{a} = {q} · {b} + {r}'), { a, q, b, r }) : fill(L3('{a} = … · {b} + …', '{a} = … × {b} + …', '{a} = … · {b} + …'), { a, b }); g.rect(40, 12 + i * h, 9, h - 8, 'rx:2;fill:' + FC[i % 6]); g.tx(62, 12 + i * h + h / 2, t, Math.min(17, h * 0.62), 'start', da ? 'var(--text)' : 'var(--muted)', 700); });
  },
  build(s, k) {
    const q = Math.min(1.9 / s.a, 1.15 / s.b), x0 = -s.a * q / 2, z0 = -s.b * q / 2; k.box(2.3, 0.05, 1.5, 0x8a6a48, 0, 0, 0); k.box(s.a * q, 0.012, s.b * q, s.hide ? 0xb9b4a8 : s.teil === 'fliesen' ? 0xd98a7a : 0xf1ead9, 0, 0.032, 0); k.label(V(0, 0.04, -z0 + 0.07), String(s.a)); k.label(V(-x0 + 0.07, 0.04, 0), String(s.b));
    if (s.hide) { k.label(V(0, 0.15, 0), '?'); return null; }
    if (s.teil === 'fliesen') { const f = s.f, nx = Math.floor(s.a / f), ny = Math.floor(s.b / f); if (f === 1) { k.box(s.a * q, 0.03, s.b * q, 0x2f6fae, 0, 0.05, 0); for (let i = 1; i < s.a; i++) k.box(0.003, 0.004, s.b * q, 0xdfe8ef, x0 + i * q, 0.066, 0); for (let i = 1; i < s.b; i++) k.box(s.a * q, 0.004, 0.003, 0xdfe8ef, 0, 0.066, z0 + i * q); return null; } for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) k.box(f * q * 0.96, 0.03, f * q * 0.96, (x + y) % 2 ? 0x2f6fae : 0x5b93c9, x0 + (x + 0.5) * f * q, 0.05, z0 + (y + 0.5) * f * q); return null; }
    QUA(s.a, s.b).slice(0, Z(s)).forEach(e => { k.box(e.q * q - 0.008, 0.045, e.q * q - 0.008, FB[e.g % 6], x0 + (e.x + e.q / 2) * q, 0.06, z0 + (e.y + e.q / 2) * q); if (e.q * q > 0.1) k.label(V(x0 + (e.x + e.q / 2) * q, 0.085, z0 + (e.y + e.q / 2) * q), String(e.q)); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.euklid3d = makeSim({ modell });
