/* Sums of two squares – lesson MK-C15, built on mathe/idee/sims/kit3d.js (ES module).
   A post stands at every place (a | b); its height is a · a + b · b (up to 50). n 1 … 50 is the height of the glass plate; posts that end exactly there light up. rest: colour the posts by the remainder with 4.
   seen 'n:<n>' · 'ja:<n>' | 'nein:<n>' · 'rest'. Registers window.Sims.quadratsumme3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const MAX = 50, P = []; for (let a = 0; a <= 7; a++) for (let b = 0; b <= 7; b++) if (a * a + b * b <= MAX) P.push([a, b, a * a + b * b]);
const treffer = n => P.filter(([a, b, h]) => h === n && a >= b), FR = [0x8a8f94, 0x4f8fd0, 0xe0b040, 0xc44832];
const modell = {
  cam: [V(1.35, 1.4, 1.6), V(0, 0.2, 0)], init: { n: 5, rest: false }, schem: L3('Zahlen, nach ihrem Rest bei 4 sortiert', '按除以 4 的余数排列的数', 'Numbers sorted by their remainder with 4'),
  ctl: { n: { t: 'sl', min: 1, max: MAX, step: 1, label: L3('Höhe der Glasplatte n', '玻璃板的高度 n', 'height of the glass plate n') }, rest: { t: 'tog', label: L3('Stäbe nach Rest färben', '按余数给柱子上色', 'colour posts by remainder') } },
  see(s) { return s.hide ? [] : ['n:' + s.n, (treffer(s.n).length ? 'ja:' : 'nein:') + s.n, s.rest && 'rest'].filter(Boolean); },
  ro(s) { const t = treffer(s.n), r = s.n % 4; return (t.length ? t.map(([a, b]) => `${s.n} = ${a}² + ${b}²`).join(' · ') : fill(L3('{n} ist keine Summe aus zwei Quadraten', '{n} 不能写成两个平方数之和', '{n} is no sum of two squares'), { n: s.n })) + ' · ' + fill(L3('Rest bei 4: {r}', '除以 4 余 {r}', 'remainder with 4: {r}'), { r }); },
  draw(s, g) {
    [1, 2, 3, 0].forEach((r, i) => { const x = 22 + i * 78; g.tx(x + 33, 14, fill(L3('Rest {r}', '余 {r}', 'remainder {r}'), { r }), 10, 'middle', 'var(--muted)', 700); for (let j = 0; j < 13; j++) { const n = j * 4 + (r || 4); if (n > MAX) return; const da = s.seen.includes('n:' + n) || (!s.hide && n === s.n), ja = treffer(n).length > 0, y = 20 + j * 12, jetzt = n === s.n; g.rect(x, y, 66, 10.5, `fill:${!da || s.hide ? 'var(--surface)' : ja ? COL.green : COL.red};fill-opacity:${da && !s.hide ? 0.55 : 1};stroke:${jetzt && !s.hide ? 'var(--text)' : 'var(--line)'};stroke-width:${jetzt && !s.hide ? 1.6 : 0.7}`); g.tx(x + 33, y + 8.6, n, 9, 'middle', 'var(--text)', 600); } });
  },
  build(s, k) {
    const q = 0.155, f = 0.0115, X = a => (a - 3.5) * q; k.box(1.4, 0.04, 1.4, 0xd9cfbd, 0, 0, 0); for (let i = 0; i <= 7; i++) { k.text(i, X(i), 0.024, 0.64, 0.075, { color: '#2f6fae' }); k.text(i, 0.64, 0.024, -X(i), 0.075, { color: '#c44832' }); }
    P.forEach(([a, b, h]) => { const x = X(a), z = -X(b), an = !s.hide && h === s.n; k.cyl(an ? 0.034 : 0.02, Math.max(h * f, 0.006), an ? 0x2e8a6e : s.rest && !s.hide ? FR[h % 4] : 0xb9ad98, x, 0.02 + h * f / 2, z, 16); if (an) { k.ball(0.045, 0xf2c230, x, 0.02 + h * f, z); k.label(V(x, 0.05 + h * f, z), `${a}² + ${b}²`); } });
    if (!s.hide) k.box(1.3, 0.006, 1.3, k.glass(0x7fb4e0, 0.28), 0, 0.02 + s.n * f, 0); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.quadratsumme3d = makeSim({ modell });
