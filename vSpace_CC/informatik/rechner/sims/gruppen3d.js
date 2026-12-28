/* Finding groups – lesson IR-C09, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'lauf' (three flags; start 'a' ends with the three real groups, 'b' gets stuck; schritt) | 'k' (k 1…6 flags, best result)
   seen 'l:<start>:<schritt>' (with ':e' at the end) | 'k:<k>'      sum of squared distances: a 24.7, b 127.3
   Registers window.Sims.gruppen3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { LIEDER, gruppen, besteGruppen } from '../../shared/algo.js';
const w = x => s => s.teil === x, F = [0xd64f3a, 0x2f6fae, 0xe0a030, 0x2e9a5e, 0x8a5ab0, 0x3aa8b0], FC = ['#d64f3a', '#2f6fae', '#e0a030', '#2e9a5e', '#8a5ab0', '#3aa8b0'], LA = { a: gruppen([2, 4, 21].map(i => LIEDER[i])), b: gruppen([5, 6, 7].map(i => LIEDER[i])) }, KM = {}, best = k => (KM[k] ??= besteGruppen(k)), max = s => LA[s.start].length - 1, Z = s => (s.teil === 'k' ? best(s.k) : LA[s.start][Math.min(s.schritt, max(s))]), P = (p, h) => V(-0.72 + p[0] * 0.144, h, 0.46 - p[1] * 0.092);
const modell = {
  cam: [V(0.05, 1.35, 1.25), V(0, 0.02, 0.02)], schem: L3('Summe der Abstandsquadrate', '距离平方之和', 'Sum of the squared distances'),
  init: { teil: 'lauf', start: 'a', schritt: 0, k: 1 },
  ctl: { start: { t: 'seg', label: L3('Fahnen starten', '旗子的起点', 'Flags start'), opts: [['a', L3('Start 1', '起点 1', 'start 1')], ['b', L3('Start 2', '起点 2', 'start 2')]], vis: w('lauf'), on: s => { s.schritt = 0; } }, schritt: { t: 'sl', min: 0, max: Math.max(LA.a.length, LA.b.length) - 1, step: 1, fmt: v => String(v), label: L3('Runde', '轮次', 'Round'), vis: w('lauf') }, k: { t: 'sl', min: 1, max: 6, step: 1, fmt: v => String(v), label: L3('Zahl der Fahnen', '旗子数量', 'Number of flags'), vis: w('k') } },
  see: s => (s.hide ? [] : s.teil === 'k' ? ['k:' + s.k] : s.schritt >= max(s) ? [`l:${s.start}:e`] : []),
  ro: s => { const z = Z(s); return s.teil === 'lauf' && s.schritt >= max(s) ? fill(L3('Summe {s}. Keine Fahne bewegt sich mehr.', '总和 {s}。旗子都不再移动。', 'Sum {s}. No flag moves any more.'), { s: nz(z.s, 0) }) : fill(L3('Summe {s}', '总和 {s}', 'Sum {s}'), { s: nz(z.s, 0) }); },
  draw(s, g) {
    if (s.teil === 'k') { const a = g.axes({ x0: 0.4, x1: 6.6, y0: 0, y1: 290, xs: [1, 2, 3, 4, 5, 6], ys: [0, 100, 200], xl: T(L3('Fahnen', '旗子', 'flags')), yl: '', l: 34, t: 14, b: 152 }); for (let i = 1; i < 7; i++) if (!s.hide && s.seen.includes('k:' + i)) { a.seg(i, 0, i, best(i).s, `stroke:${i === s.k ? COL.gold : COL.blue};stroke-width:26`); g.tx(a.X(i), a.Y(best(i).s) - 4, nz(best(i).s, 0), 10.5, 'middle', 'var(--text)', 700); } if (s.hide) g.tx(185, 85, '?', 24, 'middle', COL.red, 700); return; }
    [['a', L3('Start 1', '起点 1', 'start 1')], ['b', L3('Start 2', '起点 2', 'start 2')]].forEach(([q, t], i) => { const y = 44 + i * 62, da = !s.hide && (s.start === q || s.seen.includes(`l:${q}:e`)), z = q === s.start ? Z(s).s : LA[q].at(-1).s, fert = q !== s.start || s.schritt >= max(s); g.tx(20, y - 10, T(t), 11, 'start', q === s.start ? COL.red : 'var(--text)', 700); if (da) { g.rect(20, y, Math.min(250, z * 0.9), 22, 'rx:4;fill:' + (fert ? COL.green : COL.gold)); g.tx(26 + Math.min(250, z * 0.9), y + 16, nz(z, 0), 12, 'start', 'var(--text)', 700); } else g.tx(24, y + 17, '?', 14, 'start', COL.red, 700); });
  },
  build(s, k) {
    const z = Z(s); k.box(1.6, 0.03, 1.08, 0xeee9dc, 0, 0.015, 0); k.arrow(V(-0.76, 0.035, 0.5), V(0.76, 0.035, 0.5), 0.005, 0x444444); k.arrow(V(-0.76, 0.035, 0.5), V(-0.76, 0.035, -0.5), 0.005, 0x444444); k.label(V(0.62, 0.0, 0.52), T(L3('schneller →', '更快 →', 'faster →'))); k.label(V(-0.7, 0.04, -0.52), T(L3('lauter', '更响', 'louder'))); LIEDER.forEach((p, i) => { const q = P(p, 0.055), m = s.hide ? 0x8d99a2 : F[z.z[i]]; k.ball(0.026, m, q.x, q.y, q.z); if (!s.hide) k.rod(q, P(z.C[z.z[i]], 0.04), 0.0025, m); }); if (s.hide && s.teil === 'k') { k.label(V(0, 0.25, 0), '?'); return null; } z.C.forEach((c, i) => { const q = P(c, 0.03); k.rod(q, q.clone().setY(0.28), 0.007, 0x333333); k.box(0.1, 0.06, 0.008, F[i], q.x + 0.05, 0.25, q.z); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.gruppen3d = makeSim({ modell });
