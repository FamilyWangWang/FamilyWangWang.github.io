/* Two remainders at once – lesson MK-C14, built on mathe/idee/sims/kit3d.js (ES module).
   p, q 2 … 7 (fields of the two discs), x 0 … 42 (steps). Both discs turn one field per step; the board has p × q fields, x stands on the field (x mod p | x mod q).
   seen 'x:<p>:<q>:<x>' · 'voll:<p>:<q>' (every field has its number) · 'luecke:<p>:<q>' (the walk repeats, fields stay empty). Registers window.Sims.chinrest3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const ggt = (a, b) => (b ? ggt(b, a % b) : a), kgv = s => s.p * s.q / ggt(s.p, s.q), da = s => Array.from({ length: Math.min(s.x + 1, kgv(s)) }, (_, i) => i);
const modell = {
  cam: [V(0.05, 1.75, 1.5), V(0, 0.05, 0.03)], init: { p: 3, q: 5, x: 0 }, schem: s => ({ de: `Spalte: Rest bei ${s.p}, Zeile: Rest bei ${s.q}`, zh: `列：除以 ${s.p} 的余数，行：除以 ${s.q} 的余数`, en: `Column: remainder with ${s.p}, row: remainder with ${s.q}` }),
  ctl: { p: { t: 'sl', min: 2, max: 7, step: 1, label: L3('blaue Scheibe, Felder', '蓝盘的格数', 'blue disc, fields') }, q: { t: 'sl', min: 2, max: 7, step: 1, label: L3('rote Scheibe, Felder', '红盘的格数', 'red disc, fields') }, x: { t: 'sl', min: 0, max: 42, step: 1, label: L3('Schritte x', '步数 x', 'steps x') } },
  see(s) { if (s.hide) return []; const k = kgv(s); return [`x:${s.p}:${s.q}:${s.x}`, s.x >= k - 1 && (k === s.p * s.q ? 'voll' : 'luecke') + `:${s.p}:${s.q}`].filter(Boolean); },
  ro(s) { const k = kgv(s), n = da(s).length; return fill(L3('{x} lässt bei {p} den Rest {a} und bei {q} den Rest {b} · besuchte Felder: {n} von {g}', '{x} 除以 {p} 余 {a}，除以 {q} 余 {b} · 走过的格：{n} / {g}', '{x} leaves the remainder {a} with {p} and {b} with {q} · fields visited: {n} of {g}'), { x: s.x, p: s.p, q: s.q, a: s.x % s.p, b: s.x % s.q, n, g: s.p * s.q }) + (s.x >= k ? ' · ' + fill(L3('nach {k} Schritten geht es von vorn los', '走 {k} 步后重新开始', 'after {k} steps it starts again'), { k }) : ''); },
  draw(s, g) {
    const c = Math.min(140 / s.q, 250 / s.p, 30), x0 = 178 - s.p * c / 2, y0 = 24, X = i => x0 + i * c, Y = j => y0 + j * c; for (let i = 0; i < s.p; i++) g.tx(X(i) + c / 2, y0 - 6, i, 10, 'middle', COL.blue, 700); for (let j = 0; j < s.q; j++) g.tx(x0 - 8, Y(j) + c / 2 + 4, j, 10, 'middle', COL.red, 700);
    for (let j = 0; j < s.q; j++) for (let i = 0; i < s.p; i++) { const jetzt = !s.hide && s.x % s.p === i && s.x % s.q === j; g.rect(X(i), Y(j), c, c, `fill:${jetzt ? COL.gold : 'var(--surface)'};fill-opacity:${jetzt ? 0.6 : 1};stroke:var(--line)`); } if (!s.hide) da(s).forEach(n => g.tx(X(n % s.p) + c / 2, Y(n % s.q) + c / 2 + 4, n, 11, 'middle', 'var(--text)', 700));
  },
  build(s, k) {
    k.box(2.3, 0.04, 1.4, 0xd9cfbd, 0, 0, 0);
    [[s.p, 0x4f8fd0, 0xdbe8f6, -0.32], [s.q, 0xd0664e, 0xf6ded8, 0.34]].forEach(([n, f, h, z]) => { const r = 0.27; k.cyl(r, 0.05, h, -0.72, 0.045, z, 48); k.cyl(r + 0.012, 0.03, f, -0.72, 0.035, z, 48); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (s.hide ? 0 : s.x % n)) * 2 * Math.PI / n, an = !s.hide && s.x % n === i; if (an) k.cyl(0.055, 0.012, 0xf2c230, -0.72 + 0.19 * Math.cos(a), 0.076, z + 0.19 * Math.sin(a)); k.text(i, -0.72 + 0.19 * Math.cos(a), 0.085, z + 0.19 * Math.sin(a), 0.1, { color: '#22262b' }); } k.cyl(0.02, 0.06, 0x3b4046, -0.72, 0.08, z); const t = k.cyl(0.03, 0.05, 0x22262b, -0.72, 0.075, z - 0.315, 3); t.rotation.y = 0; });
    const c = Math.min(1.16 / s.q, 1.3 / s.p, 0.25), X = i => 0.37 + (i - (s.p - 1) / 2) * c, Z = j => 0.04 + (j - (s.q - 1) / 2) * c; for (let i = 0; i < s.p; i++) k.text(i, X(i), 0.025, Z(0) - c * 0.95, c * 0.5, { color: '#2f6fae' }); for (let j = 0; j < s.q; j++) k.text(j, X(0) - c * 0.78, 0.025, Z(j), c * 0.5, { color: '#c44832' });
    const B = s.hide ? [] : da(s), ort = {}; B.forEach(n => { ort[(n % s.p) + ',' + (n % s.q)] = n; }); for (let j = 0; j < s.q; j++) for (let i = 0; i < s.p; i++) { const n = ort[i + ',' + j], jetzt = !s.hide && s.x % s.p === i && s.x % s.q === j, h = n == null ? 0.02 : jetzt ? 0.11 : 0.06; k.box(c * 0.93, h, c * 0.93, n == null ? 0xf0e9dc : jetzt ? 0xf2c230 : 0x7fb9a2, X(i), 0.02 + h / 2, Z(j)); if (n != null) k.text(n, X(i), 0.024 + h, Z(j), c * 0.55, { color: '#22262b' }); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.chinrest3d = makeSim({ modell });
