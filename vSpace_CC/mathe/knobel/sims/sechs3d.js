/* Three digits, six numbers – lesson MK-B35, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'drei' (digits a b c, all different, 1 … 9: the six numbers and their sum 222 · (a + b + c)) | 'zwei' (digits a b: two numbers, sum 11 · (a + b)) | 'spanne' (largest minus smallest number = 99 · (largest − smallest digit))
   seen 's:<digits sorted>' ('drei', all different) · 't:<digits sorted>' ('zwei') · 'u:<difference>' ('spanne'). Registers window.Sims.sechs3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const zif = s => (s.teil === 'zwei' ? [s.a, s.b] : [s.a, s.b, s.c]), gut = s => new Set(zif(s)).size === zif(s).length, zahl = z => z.reduce((n, d) => n * 10 + d, 0), sort = z => z.slice().sort((a, b) => a - b), sum = z => z.reduce((a, b) => a + b, 0);
const alle = s => { const z = zif(s); if (z.length === 2) return [[z[0], z[1]], [z[1], z[0]]]; const [a, b, c] = z; return [[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a]]; };
const FA = [0x2f6fae, 0xe0a030, 0xc44832], F2 = [COL.blue, COL.gold, COL.red], zi = (l, v) => ({ t: 'sl', min: 1, max: 9, step: 1, label: l, vis: v });
const modell = {
  cam: [V(0.05, 1.3, 2.3), V(0, 0.3, 0)], init: { teil: 'drei', a: 1, b: 2, c: 4 }, schem: s => (s.teil === 'spanne' ? L3('Größte und kleinste Zahl', '最大数与最小数', 'Largest and smallest number') : L3('Jede Spalte enthält jede Ziffer gleich oft', '每一列里各数字出现的次数相同', 'Every column contains each digit equally often')),
  ctl: { a: zi(L3('Ziffer a', '数字 a', 'digit a')), b: zi(L3('Ziffer b', '数字 b', 'digit b')), c: zi(L3('Ziffer c', '数字 c', 'digit c'), s => s.teil !== 'zwei') },
  see(s) { if (s.hide || !gut(s)) return []; const q = sort(zif(s)); return s.teil === 'zwei' ? ['t:' + q.join('')] : s.teil === 'drei' ? ['s:' + q.join('')] : ['u:' + 99 * (q[2] - q[0])]; },
  ro(s) { const z = zif(s), q = sort(z); if (!gut(s)) return T(L3('Die Ziffern müssen verschieden sein.', '数字必须互不相同。', 'The digits must be different.')); if (s.teil === 'spanne') return zahl(q.slice().reverse()) + ' − ' + zahl(q) + ' = ' + 99 * (q[2] - q[0]); const t = alle(s).reduce((a, x) => a + zahl(x), 0), m = z.length === 2 ? 11 : 222; return fill(L3('Summe: {t} = {m} · ({z})', '和：{t} = {m} × ({z})', 'Sum: {t} = {m} · ({z})'), { t, m, z: z.join(' + ') }); },
  draw(s, g) {
    const z = zif(s), F = d => F2[z.indexOf(d)], q = sort(z), R = s.teil === 'spanne' ? [q.slice().reverse(), q] : alle(s), n = z.length, h = R.length > 2 ? 20 : 30, L = n === 3 ? ['100', '10', '1'] : ['10', '1'];
    L.forEach((t, i) => g.tx(90 + i * 34, 16, t, 10)); if (!gut(s)) { g.tx(170, 90, '≠', 40, 'middle', COL.red, 700); return; }
    R.forEach((r, j) => r.forEach((d, i) => g.tx(90 + i * 34, 36 + j * h, d, 17, 'middle', F(d), 700))); const y = 36 + R.length * h; g.line(64, y - 13, 190, y - 13, 'stroke:var(--text);stroke-width:1.2'); const t = s.teil === 'spanne' ? 99 * (q[2] - q[0]) : R.reduce((a, x) => a + zahl(x), 0); g.tx(90 + (n - 1) * 34 + 6, y + 6, s.hide ? '?' : t, 17, 'end', 'var(--text)', 700); if (s.teil === 'spanne') g.tx(60, 36 + h, '−', 17); else g.tx(60, y + 6, '+', 15);
    if (!s.hide && s.teil !== 'spanne') { g.tx(260, 60, T(L3('je Spalte', '每列', 'each column')), 10); g.tx(260, 80, n === 3 ? '2 · ' + sum(z) + ' = ' + 2 * sum(z) : sum(z), 15, 'middle', COL.green, 700); g.tx(260, 110, n === 3 ? '· (100 + 10 + 1)' : '· (10 + 1)', 12, 'middle', 'var(--text)', 600); }
  },
  build(s, k) {
    k.box(2.6, 0.05, 1.4, 0xd9cfbd, 0, -0.025, 0); const z = zif(s), q = sort(z), n = z.length, F = d => FA[z.indexOf(d)]; if (!gut(s)) { k.label(V(0, 0.2, 0), '≠'); return null; } const R = s.teil === 'spanne' ? [q.slice().reverse(), q] : alle(s), L = n === 3 ? ['100', '10', '1'] : ['10', '1'];
    /* left: the numbers as rows of digit tiles */ R.forEach((r, j) => r.forEach((d, i) => { const x = -1.0 + i * 0.155, zz = -0.5 + j * (R.length > 2 ? 0.19 : 0.3); k.box(0.145, 0.05, 0.16, F(d), x, 0.025, zz); k.text(d, x, 0.053, zz, 0.13); }));
    if (s.hide) { k.label(V(0.5, 0.3, 0), '?'); return null; }
    if (s.teil === 'spanne') { const D = [q[2] - q[0], 0, q[0] - q[2]]; D.forEach((d, i) => { const x = -0.05 + i * 0.5, h = Math.abs(d) * 0.07; k.cyl(0.13, 0.02, 0xbfae93, x, 0.01, 0); if (h) k.box(0.16, h, 0.16, d > 0 ? 0x2e8a6e : 0xc44832, x, 0.02 + h / 2, 0); k.label(V(x, 0.05 + h, 0), sg(d) + ' · ' + L[i]); }); return null; }
    for (let i = 0; i < n; i++) { const x = n === 3 ? -0.2 + i * 0.52 : 0.05 + i * 0.6; let y = 0; const c = R.map(r => r[i]).sort((a, b) => z.indexOf(a) - z.indexOf(b)); k.cyl(0.17, 0.02, 0xbfae93, x, 0.01, 0); c.forEach(d => { const h = d * 0.024; k.box(0.2, h - 0.004, 0.2, F(d), x, 0.02 + y + h / 2, 0); y += h; }); k.label(V(x, 0.05 + y, 0), c.reduce((a, b) => a + b, 0) + ' · ' + L[i]); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.sechs3d = makeSim({ modell });
