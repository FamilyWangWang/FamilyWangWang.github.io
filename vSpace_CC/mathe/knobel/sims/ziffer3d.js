/* A digit is inserted – lesson MK-B34, built on mathe/idee/sims/kit3d.js (ES module).
   The two-digit number a b gets a new digit x: teil 'mitte' (a x b) | 'vorn' (x a b) | 'ende' (a b x). Bars show how often the old number fits into the new one.
   seen '<teil>:<old>:<new>' when the new number is a multiple of the old one. Registers window.Sims.ziffer3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const alt = s => s.a * 10 + s.b, neu = s => (s.teil === 'mitte' ? s.a * 100 + s.x * 10 + s.b : s.teil === 'vorn' ? s.x * 100 + alt(s) : alt(s) * 10 + s.x), folge = s => (s.teil === 'mitte' ? [s.a, s.x, s.b] : s.teil === 'vorn' ? [s.x, s.a, s.b] : [s.a, s.b, s.x]);
const zi = (l, min) => ({ t: 'sl', min, max: 9, step: 1, label: l });
const modell = {
  cam: [V(0.05, 1.35, 2.0), V(0, 0.1, 0.1)], init: { teil: 'mitte', a: 1, b: 2, x: 0 }, schem: s => ({ mitte: L3('Die neue Ziffer steht in der Mitte', '新数字放在中间', 'The new digit stands in the middle'), vorn: L3('Die neue Ziffer steht vorn', '新数字放在前面', 'The new digit stands in front'), ende: L3('Die neue Ziffer steht am Ende', '新数字放在末尾', 'The new digit stands at the end') }[s.teil]),
  ctl: { a: zi(L3('Zehnerziffer a', '十位数字 a', 'tens digit a'), 1), b: zi(L3('Einerziffer b', '个位数字 b', 'ones digit b'), 0), x: zi(L3('neue Ziffer x', '新数字 x', 'new digit x'), 0) },
  ready(s) { if (s.teil === 'vorn' && !s.x) s.x = 1; },
  see(s) { const n = neu(s), o = alt(s); return !s.hide && (s.teil !== 'vorn' || s.x) && n % o === 0 ? [s.teil + ':' + o + ':' + n, 'f:' + s.teil + ':' + n / o] : []; },
  ro(s) { const n = neu(s), o = alt(s), q = Math.floor(n / o), r = n % o; if (s.teil === 'vorn' && !s.x) return T(L3('Vorn darf keine 0 stehen.', '最前面不能是 0。', 'There must be no 0 in front.')); return r ? fill(L3('{n} = {q} · {o} + {r}', '{n} = {q} × {o} + {r}', '{n} = {q} · {o} + {r}'), { n, q, o, r }) : fill(L3('{n} = {q} · {o} ✓', '{n} = {q} × {o} ✓', '{n} = {q} · {o} ✓'), { n, q, o }); },
  draw(s, g) {
    const n = neu(s), o = alt(s), f = folge(s), ix = s.teil === 'mitte' ? 1 : s.teil === 'vorn' ? 0 : 2, K = (x, y, d, c) => { g.rect(x, y, 34, 42, 'rx:5;fill:' + c + ';fill-opacity:.18;stroke:' + c + ';stroke-width:1.6'); g.tx(x + 17, y + 29, d, 22, 'middle', c, 700); };
    K(30, 20, s.a, COL.blue); K(70, 20, s.b, COL.blue); g.tx(134, 48, '→', 22, 'middle'); f.forEach((d, i) => K(170 + i * 40, 20, d, i === ix ? COL.red : COL.blue)); if (s.hide) { g.tx(170, 130, '?', 30, 'middle', COL.red, 700); return; }
    const m = 300 / n, q = Math.floor(n / o); g.rect(20, 92, 300, 20, 'fill:' + COL.gold + ';fill-opacity:.5'); g.tx(170, 107, n, 12, 'middle', 'var(--text)', 700); for (let i = 0; i < q; i++) g.rect(20 + i * o * m, 120, o * m - 0.8, 20, 'fill:' + COL.blue + ';fill-opacity:.55'); if (n % o) g.rect(20 + q * o * m, 120, (n % o) * m, 20, 'fill:' + COL.red + ';fill-opacity:.7'); g.tx(170, 160, q + ' × ' + o + (n % o ? ' + ' + n % o : ''), 13, 'middle', n % o ? COL.red : COL.green, 700);
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.7, 0xd9cfbd, 0, -0.02, 0); const n = neu(s), o = alt(s), f = folge(s), ix = s.teil === 'mitte' ? 1 : s.teil === 'vorn' ? 0 : 2, K = (x, z, d, c) => { k.box(0.2, 0.28, 0.06, c, x, 0.14, z); k.text(d, x, 0.145, z + 0.032, 0.2, { up: true }); };
    K(-0.8, -0.5, s.a, 0x2f6fae); K(-0.57, -0.5, s.b, 0x2f6fae); k.arrow(V(-0.38, 0.14, -0.5), V(-0.12, 0.14, -0.5), 0.012, 0x555555); f.forEach((d, i) => K(0.05 + i * 0.23, -0.5, d, i === ix ? 0xc44832 : 0x2f6fae)); if (s.hide) { k.label(V(0, 0.1, 0.35), '?'); return null; }
    const m = 1.9 / n, q = Math.floor(n / o), r = n % o; k.box(1.9, 0.12, 0.2, 0xe0b040, 0, 0.06, 0.05); k.label(V(0, 0.13, 0.05), n); for (let i = 0; i < q; i++) k.box(Math.max(o * m - 0.008, 0.004), 0.12, 0.2, 0x4f8fd0, -0.95 + (i + 0.5) * o * m, 0.06, 0.38); if (r) k.box(r * m, 0.12, 0.2, 0xc44832, 0.95 - r * m / 2, 0.06, 0.38); else k.box(1.9, 0.02, 0.06, 0x2e8a6e, 0, 0.01, 0.55);
    k.label(V(-0.7, 0.13, 0.38), q + ' × ' + o); if (r) k.label(V(0.95 - r * m / 2, 0.13, 0.38), '+ ' + r); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ziffer3d = makeSim({ modell });
