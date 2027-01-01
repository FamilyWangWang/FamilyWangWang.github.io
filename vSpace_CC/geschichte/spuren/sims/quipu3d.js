/* The Inca quipu: numbers from knots – lesson HS-B07, built on mathe/idee/sims/kit3d.js (ES module).
   Units at the bottom (long knots 2 … 9 turns, figure-eight knot for 1), tens and hundreds above (groups of simple knots). Empty place = 0.
   keys teil 'lesen' (a 0 … 4 hundreds, b 0 … 9, c 0 … 9) | 'null' (z 47 | 407 | 470) | 'summe' (f 0 cord 3 has 204, 1 cord 3 has 214)
   seen 'n:<number>' · 'z:<z>' · 'f:<f>'. Registers window.Sims.quipu3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, Y0 = [0.78, 0.5, 0.2], FA = [0x9a6a3a, 0xd8c49a, 0x6f4a2c, 0xb5483a], SU = f => [120, 35, f ? 214 : 204];
function schnur(k, x, n, c, hoch = 1, neu = 0) {
  const Z = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10], y = h => (hoch > 0 ? h : 1.98 - h * 0.82), zz = hoch > 0 ? 0 : -0.02; k.rod(V(x, 1.0, zz), V(x, y(0.05), zz), 0.013, c);
  const ring = (yy, r, t = 0.012) => { const o = k.add(new THREE.TorusGeometry(r, t, 7, 16), c, x, yy, zz); o.rotation.x = Math.PI / 2 + 0.22; return o; };
  Z.forEach((z, p) => { const m = y(Y0[p]); if (p < 2 || !z) { for (let i = 0; i < z; i++) k.add(new THREE.SphereGeometry(0.0235, 14, 10), c, x, m + (i - (z - 1) / 2) * 0.041 * -1, zz).scale.y = 0.72; } else if (z === 1) { ring(m + 0.022, 0.02, 0.011).rotation.x = 0.3; ring(m - 0.022, 0.02, 0.011).rotation.x = -0.3; } else for (let i = 0; i < z; i++) ring(m + (i - (z - 1) / 2) * 0.024, 0.017); }); void neu;
}
const modell = {
  cam: [V(0.15, 0.85, 2.15), V(0, 0.62, 0)], schem: s => ({ lesen: L3('Stelle für Stelle', '一位一位地读', 'Place by place'), null: L3('Drei Schnüre', '三根绳', 'Three cords'), summe: L3('Rechnung auf Schnüren', '绳子上的账', 'Sums on cords') }[s.teil]), init: { teil: 'lesen', a: 2, b: 3, c: 4, z: '47', f: 0 },
  ctl: { a: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => nz(v), label: L3('oben', '上面', 'top'), vis: w('lesen') }, b: { t: 'sl', min: 0, max: 9, step: 1, fmt: v => nz(v), label: L3('Mitte', '中间', 'middle'), vis: w('lesen') }, c: { t: 'sl', min: 0, max: 9, step: 1, fmt: v => nz(v), label: L3('unten', '下面', 'bottom'), vis: w('lesen') }, z: { t: 'seg', label: L3('Schnur', '绳子', 'Cord'), opts: [['47', '47'], ['407', '407'], ['470', '470']], vis: w('null') }, f: { t: 'seg', label: L3('Die dritte Schnur', '第三根绳', 'The third cord'), opts: [[0, '204'], [1, '214']], vis: w('summe') } },
  see: s => (s.hide ? [] : [{ lesen: 'n:' + (s.a * 100 + s.b * 10 + s.c), null: 'z:' + s.z, summe: 'f:' + s.f }[s.teil]]),
  ro: s => (s.teil === 'lesen' ? fill(L3('{a} Hunderter, {b} Zehner, {c} Einer: {n}', '{a} 个百，{b} 个十，{c} 个一：{n}', '{a} hundreds, {b} tens, {c} ones: {n}'), { a: nz(s.a), b: nz(s.b), c: nz(s.c), n: nz(s.a * 100 + s.b * 10 + s.c) }) : s.teil === 'null' ? T({ 47: L3('47: Mitte 4, unten 7. Oben ist nichts.', '47：中间 4，下面 7，上面没有。', '47: middle 4, bottom 7. Nothing at the top.'), 407: L3('407: oben 4, unten 7. Die Mitte bleibt leer.', '407：上面 4，下面 7，中间空着。', '407: top 4, bottom 7. The middle stays empty.'), 470: L3('470: oben 4, Mitte 7. Unten bleibt es leer.', '470：上面 4，中间 7，下面空着。', '470: top 4, middle 7. The bottom stays empty.') }[s.z]) : fill(s.f ? L3('120 + 35 + 214 = 369. Die Summenschnur zeigt 359: Etwas stimmt nicht.', '120 + 35 + 214 = 369。总数绳上是 359：有地方错了。', '120 + 35 + 214 = 369. The top cord shows 359: something is wrong.') : L3('120 + 35 + 204 = 359. Die Summenschnur passt.', '120 + 35 + 204 = 359，与总数绳相符。', '120 + 35 + 204 = 359. The top cord matches.'), {})),
  draw(s, g) {
    const N = [L3('Hunderter', '百位', 'hundreds'), L3('Zehner', '十位', 'tens'), L3('Einer', '个位', 'ones')];
    if (s.teil === 'summe') { const A = SU(s.f); A.forEach((n, i) => { g.tx(60, 42 + i * 26, T(L3('Schnur', '绳', 'cord')) + ' ' + (i + 1), 11.5, 'start', 'var(--text)', 600); g.tx(230, 42 + i * 26, nz(n), 14, 'end', i === 2 && s.f ? COL.red : 'var(--text)', 700); }); g.line(56, 104, 240, 104, 'stroke:var(--text);stroke-width:1.4'); g.tx(60, 124, T(L3('zusammen', '合计', 'together')), 11.5, 'start', 'var(--text)', 600); g.tx(230, 124, s.hide ? '?' : nz(A[0] + A[1] + A[2]), 15, 'end', s.hide || s.f ? COL.red : COL.green, 800); g.tx(60, 152, T(L3('Summenschnur', '总数绳', 'top cord')), 11.5, 'start', 'var(--text)', 600); g.tx(230, 152, s.hide ? '?' : '359', 15, 'end', COL.gold, 800); return; }
    const z = s.teil === 'null' ? +s.z : s.a * 100 + s.b * 10 + s.c, Z = [Math.floor(z / 100), Math.floor(z / 10) % 10, z % 10]; N.forEach((n, i) => { const y = 42 + i * 42; g.tx(20, y + 4, T(n), 11.5, 'start', 'var(--text)', 700); g.line(96, y, 250, y, 'stroke:var(--line);stroke-width:1'); if (!s.hide) { for (let q = 0; q < Z[i]; q++) g.dot(104 + q * 16, y, FAR(i), 6); g.tx(290, y + 5, nz(Z[i]), 16, 'middle', Z[i] ? 'var(--text)' : COL.red, 800); } else { if (s.teil === 'lesen') for (let q = 0; q < Z[i]; q++) g.dot(104 + q * 16, y, FAR(i), 6); g.tx(290, y + 5, '?', 16, 'middle', COL.red, 800); } });
  },
  build(s, k) {
    k.box(2.3, 0.04, 0.9, 0x8a7a62, 0, 0.0, 0.05); [-0.95, 0.95].forEach(x => k.rod(V(x, 0.02, 0), V(x, 1.0, 0), 0.02, 0x6a4a2c)); k.rod(V(-1.0, 1.0, 0), V(1.0, 1.0, 0), 0.022, 0xc9a468);
    if (s.teil === 'lesen') { schnur(k, 0, s.a * 100 + s.b * 10 + s.c, 0xc98a48); if (!s.hide) [s.a, s.b, s.c].forEach((z, i) => k.label(V(0.3, Y0[i] - 0.03, 0), nz(z * [100, 10, 1][i]))); else k.label(V(0.35, 0.55, 0), '?'); return null; }
    if (s.teil === 'null') { ['47', '407', '470'].forEach((z, i) => { const x = (i - 1) * 0.5, an = z === s.z; schnur(k, x, +z, an && !s.hide ? 0xd08a3c : 0xb7a486); k.label(V(x, 0.0, 0.16), s.hide ? ['A', 'B', 'C'][i] : z); }); return null; }
    SU(s.f).forEach((n, i) => { const x = -0.55 + i * 0.36; schnur(k, x, n, FA[i]); k.label(V(x, 0.0, 0.16), nz(n)); }); schnur(k, 0.62, 359, FA[3]); k.label(V(0.62, 0.0, 0.16), s.hide ? '?' : '359'); return null;
  }
};
function FAR(i) { return [COL.red, COL.gold, COL.blue][i]; }
window.Sims = window.Sims || {};
window.Sims.quipu3d = makeSim({ modell });
