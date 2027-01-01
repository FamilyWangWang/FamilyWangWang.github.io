/* Calculating with remainders – lesson MK-B12, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'woche' (ring of 7 weekdays, start Friday, d 0 … 100 days later) | 'ziffer' (last digit of b^n, b 2 | 3 | 7, n 1 … 12) | 'quadrat' (n² cubes in packets of four, n 1 … 10)
   seen 'd:<d>' · 'z:<b>:<n>' · 'q:<n>'. Registers window.Sims.reste3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, TAG = [L3('Fr', '周五', 'Fri'), L3('Sa', '周六', 'Sat'), L3('So', '周日', 'Sun'), L3('Mo', '周一', 'Mon'), L3('Di', '周二', 'Tue'), L3('Mi', '周三', 'Wed'), L3('Do', '周四', 'Thu')], letzte = (b, n) => { let x = 1; for (let i = 0; i < n; i++) x = x * b % 10; return x; }, KR = { 2: [2, 4, 8, 6], 3: [3, 9, 7, 1], 7: [7, 9, 3, 1] };
const modell = {
  cam: [V(0.1, 1.45, 1.85), V(0, 0.08, 0)], schem: s => ({ woche: L3('Der Kreis der Wochentage', '星期的循环', 'The circle of weekdays'), ziffer: L3('Letzte Ziffern', '末位数字', 'Last digits'), quadrat: L3('Viererpakete in einem Quadrat', '正方形里四个一包', 'Packets of four in a square') }[s.teil]), init: { teil: 'woche', d: 0, b: 7, n: 1 },
  ctl: { d: { t: 'sl', min: 0, max: 100, step: 1, label: L3('Tage später', '过了几天', 'Days later'), vis: w('woche') }, b: { t: 'seg', label: L3('Grundzahl', '底数', 'Base'), opts: [[2, '2'], [3, '3'], [7, '7']], vis: w('ziffer') }, n: { t: 'sl', min: 1, max: 12, step: 1, label: s => s, vis: s => s.teil !== 'woche' } },
  see: s => (s.hide ? [] : [s.teil === 'woche' ? 'd:' + s.d : s.teil === 'ziffer' ? `z:${s.b}:${s.n}` : 'q:' + s.n]),
  ro(s) {
    if (s.teil === 'woche') return fill(L3('{d} = {q} · 7 + {r}: {t}', '{d} = {q} × 7 + {r}：{t}', '{d} = {q} · 7 + {r}: {t}'), { d: s.d, q: Math.floor(s.d / 7), r: s.d % 7, t: T(TAG[s.d % 7]) });
    if (s.teil === 'ziffer') return fill(L3('{b} hoch {n} endet auf {z}.', '{b} 的 {n} 次方，末位是 {z}。', '{b} to the power of {n} ends in {z}.'), { b: s.b, n: s.n, z: letzte(s.b, s.n) });
    return fill(L3('{n} · {n} = {q} = {a} · 4 + {r}', '{n} × {n} = {q} = {a} × 4 + {r}', '{n} · {n} = {q} = {a} · 4 + {r}'), { n: s.n, q: s.n * s.n, a: Math.floor(s.n * s.n / 4), r: s.n * s.n % 4 });
  },
  draw(s, g) {
    const ring = (T2, j, R) => T2.forEach((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / T2.length, x = 170 + R * Math.cos(a), y = 92 + R * Math.sin(a), an = i === j && !s.hide; g.dot(x, y, an ? COL.gold : 'var(--line)', 17); g.tx(x, y + 4.5, t, 12.5, 'middle', an ? '#fff' : 'var(--text)', 700); });
    if (s.teil === 'woche') { ring(TAG.map(T), s.d % 7, 66); g.tx(170, 98, s.hide ? '?' : fill(L3('Rest {r}', '余 {r}', 'rem. {r}'), { r: s.d % 7 }), 15, 'middle', COL.violet, 700); return; }
    if (s.teil === 'ziffer') { const K = KR[s.b]; ring(K, (s.n - 1) % 4, 58); g.tx(170, 97, s.hide ? '?' : `${s.b}ⁿ`, 17, 'middle', COL.violet, 700); [0, 1, 2, 3].forEach(i => { const a = -Math.PI / 2 + (i + 0.5) * Math.PI / 2; g.tx(170 + 62 * Math.cos(a), 97 + 62 * Math.sin(a), ['↘', '↙', '↖', '↗'][i], 15, 'middle', 'var(--muted)', 700); }); if (!s.hide) for (let i = 1; i <= s.n; i++) g.tx(12 + ((i - 1) % 2) * 40, 22 + Math.floor((i - 1) / 2) * 26, letzte(s.b, i), 13, 'start', i === s.n ? COL.gold : 'var(--muted)', 700); return; }
    const n = s.n, q = Math.min(15.5, 158 / n), x0 = 170 - n * q / 2, F4 = [COL.blue, COL.green]; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = farbe(n, x, y); g.rect(x0 + x * q, 11 + y * q, q - 1, q - 1, `rx:1.5;fill:${s.hide ? COL.grey : c < 0 ? COL.red : F4[c % 2]}`); }
  },
  build(s, k) {
    k.box(2.3, 0.05, 1.6, 0xd9cfbd, 0, 0, 0); const ring = (T2, j, R) => { T2.forEach((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / T2.length, an = i === j && !s.hide, x = R * Math.cos(a), z = R * Math.sin(a); k.cyl(0.13, an ? 0.09 : 0.04, an ? 0xe0a030 : 0xf1ead9, x, an ? 0.07 : 0.045, z, 36); k.label(V(x, an ? 0.12 : 0.07, z), String(t)); }); };
    if (s.teil === 'woche') { ring(TAG.map(T), s.d % 7, 0.58); const q = Math.floor(s.d / 7); if (s.hide) { k.label(V(0, 0.15, 0), '?'); return null; } const pts = [], m = Math.min(s.d, 7 * 3 + s.d % 7); for (let i = 0; i <= m * 6; i++) { const a = -Math.PI / 2 + i / 6 * 2 * Math.PI / 7; pts.push(V(0.34 * Math.cos(a), 0.06 + 0.035 * i / 42, 0.34 * Math.sin(a))); } if (pts.length > 2) k.tube(pts, 0.011, 0x7a4fa3); const b = -Math.PI / 2 + (s.d % 7) * 2 * Math.PI / 7; k.ball(0.04, 0x7a4fa3, 0.34 * Math.cos(b), pts.at(-1).y, 0.34 * Math.sin(b)); k.label(V(0, 0.05, 0), fill(L3('{q} volle Wochen', '{q} 个整周', '{q} full weeks'), { q })); return null; }
    if (s.teil === 'ziffer') { ring(KR[s.b], (s.n - 1) % 4, 0.5); if (!s.hide) { const a = -Math.PI / 2 + ((s.n - 1) % 4) * Math.PI / 2; k.arrow(V(0, 0.08, 0), V(0.33 * Math.cos(a), 0.08, 0.33 * Math.sin(a)), 0.013, 0x7a4fa3); } k.cyl(0.05, 0.1, 0x7a4fa3, 0, 0.07, 0); k.label(V(0, 0.16, 0), s.hide ? '?' : s.b + String(s.n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])); return null; }
    const n = s.n, e = Math.min(0.13, 1.3 / n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = farbe(n, x, y); k.box(e * 0.9, e * 0.6, e * 0.9, s.hide ? 0x8a8f94 : c < 0 ? 0xc44832 : c % 2 ? 0x2e8a6e : 0x2f6fae, (x - (n - 1) / 2) * e, 0.027 + e * 0.3, (y - (n - 1) / 2) * e); } return null;
  }
};
/* square with n = 2m + (0 or 1): blocks of four (2 × 2); odd n: one red corner, the two border strips (each 2m cubes) are cut into pairs that make packets of four together */
function farbe(n, x, y) { const u = n % 2; if (!u) return (x >> 1) + (y >> 1); if (!x && !y) return -1; if (!y) return ((x - 1) >> 1) + 1; if (!x) return ((y - 1) >> 1) + 1; return ((x - 1) >> 1) + ((y - 1) >> 1); }
modell.ctl.n.label = L3('Zahl n', '数 n', 'Number n');
window.Sims = window.Sims || {};
window.Sims.reste3d = makeSim({ modell });
