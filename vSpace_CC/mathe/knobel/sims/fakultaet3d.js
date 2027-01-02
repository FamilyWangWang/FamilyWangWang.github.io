/* Zeros at the end of factorials – lesson MK-C20, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'nullen' (n 1 … 30: the factors 1 … n with their prime bricks 2 (blue) and 5 (gold); every pair 2 · 5 gives a zero at the end of n!)
        | 'summe' (1! + 2! + … + n!: last digits of the terms and of the sum, n 1 … 10)
   seen 'z:<zeros>' · 'n:<n>' · 's:<n>'. Registers window.Sims.fakultaet3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const v = (n, p) => { let c = 0; while (n % p === 0) { n /= p; c++; } return c; }, voll = (n, p) => { let c = 0; for (let i = 1; i <= n; i++) c += v(i, p); return c; }, N = s => s.teil === 'nullen';
const big = n => { let p = 1n; for (let i = 2n; i <= BigInt(n); i++) p *= i; return p; }, su = n => { let t = 0n; for (let i = 1; i <= n; i++) t += big(i); return t; }, grp = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
const modell = {
  cam: [V(0.05, 1.15, 2.25), V(0, 0.2, 0)], init: { teil: 'nullen', n: 4, m: 1 }, schem: s => (N(s) ? L3('Die Faktoren mit ihren Bausteinen 2 und 5', '各因数中的 2 和 5', 'The factors with their bricks 2 and 5') : L3('Die letzten Ziffern der Summanden', '各加数的末位数字', 'The last digits of the terms')),
  ctl: { n: { t: 'sl', min: 1, max: 30, step: 1, label: L3('n', 'n', 'n'), vis: N }, m: { t: 'sl', min: 1, max: 10, step: 1, label: L3('letzter Summand m!', '最后一个加数 m!', 'last term m!'), vis: s => !N(s) } },
  see: s => (s.hide ? [] : N(s) ? ['n:' + s.n, 'z:' + voll(s.n, 5)] : ['s:' + s.m]),
  ro(s) { if (!N(s)) return s.m < 3 ? ['1! = 1', '1! + 2! = 3'][s.m - 1] : fill(L3('1! + … + {m}! = {t}', '1! + … + {m}! = {t}', '1! + … + {m}! = {t}'), { m: s.m, t: grp(su(s.m)) }); const f = voll(s.n, 5); return fill(L3('{n}! hat {z} Bausteine 2 und {f} Bausteine 5, also {f} Nullen am Ende.', '{n}! 含有 {z} 个因数 2 和 {f} 个因数 5，所以末尾有 {f} 个零。', '{n}! has {z} bricks 2 and {f} bricks 5, so {f} zeros at the end.'), { n: s.n, z: voll(s.n, 2), f }) + (s.n <= 15 ? ' ' + s.n + '! = ' + grp(big(s.n)) : ''); },
  draw(s, g) {
    if (!N(s)) { for (let i = 1; i <= 10; i++) { const x = 28 + (i - 1) * 31.5, an = i <= s.m, d = String(big(i)).slice(-1); g.tx(x, 30, i + '!', 11, 'middle', an ? 'var(--text)' : 'var(--line)', 700); if (an) { g.rect(x - 12, 46, 24, 30, 'rx:4;fill:' + (d === '0' ? COL.grey : COL.gold) + ';fill-opacity:.3'); g.tx(x, 67, s.hide ? '?' : d, 17, 'middle', 'var(--text)', 700); } } g.tx(170, 104, T(L3('letzte Ziffer der Summe', '和的末位数字', 'last digit of the sum')), 11); g.tx(170, 140, s.hide ? '?' : String(su(s.m)).slice(-1), 28, 'middle', COL.red, 700); return; }
    for (let i = 1; i <= 30; i++) { const x = 20 + (i - 1) * 10.3, an = i <= s.n; g.tx(x, 172, i, 7, 'middle', an ? 'var(--text)' : 'var(--line)', 700); if (!an || s.hide) continue; let y = 160; for (let j = 0; j < v(i, 5); j++, y -= 13) g.rect(x - 4.3, y - 12, 8.6, 12, 'fill:' + COL.gold); for (let j = 0; j < v(i, 2); j++, y -= 13) g.rect(x - 4.3, y - 12, 8.6, 12, 'fill:' + COL.blue + ';fill-opacity:.7'); }
    g.tx(20, 20, s.n + '!', 20, 'start', 'var(--text)', 700); g.tx(325, 20, s.hide ? '?' : '2: ' + voll(s.n, 2) + '   5: ' + voll(s.n, 5), 14, 'end', COL.gold, 700);
  },
  build(s, k) {
    k.box(2.7, 0.04, 1.5, 0xd9cfbd, 0, -0.02, 0);
    if (!N(s)) { for (let i = 1; i <= s.m; i++) { const d = +String(big(i)).slice(-1), x = -1.15 + (i - 1) * 0.25, h = s.hide ? 0.02 : Math.max(d * 0.05, 0.02); k.box(0.17, h, 0.17, d ? 0xe0b040 : 0x8a8f94, x, h / 2, -0.2); k.label(V(x, h + 0.02, -0.2), s.hide ? '?' : d); k.text(i + '!', x, 0.004, 0.0, 0.11, { color: '#333333' }); } const e = +String(su(s.m)).slice(-1); if (!s.hide) { k.box(0.3, Math.max(e * 0.05, 0.02), 0.2, 0xc44832, 0, Math.max(e * 0.05, 0.02) / 2, 0.45); k.label(V(0, Math.max(e * 0.05, 0.02) + 0.02, 0.45), '… ' + e); } return null; }
    for (let i = 1; i <= 30; i++) { const j = (i - 1) % 10, r = Math.floor((i - 1) / 10), x = -1.15 + j * 0.255, z = -0.5 + r * 0.33, an = i <= s.n; k.box(0.19, 0.03, 0.15, an ? 0xf2efe8 : 0xc9bda6, x, 0.015, z); k.text(i, x, 0.033, z + 0.035, 0.085, { color: an ? '#222222' : '#9a8f7a' }); if (!an || s.hide) continue; let y = 0.03; const B = f => { k.box(0.075, 0.07, 0.06, f, x, y + 0.036, z - 0.045); y += 0.074; }; for (let q = 0; q < v(i, 5); q++) B(0xe0a030); for (let q = 0; q < v(i, 2); q++) B(0x2f6fae); }
    if (s.hide) { k.label(V(0, 0.25, 0), '?'); return null; } const f = voll(s.n, 5); for (let i = 0; i < f; i++) { const x = -1.1 + i * 0.3; k.box(0.1, 0.07, 0.09, 0x2f6fae, x, 0.035, 0.57); k.box(0.1, 0.07, 0.09, 0xe0a030, x + 0.105, 0.035, 0.57); k.text('0', x + 0.05, 0.073, 0.57, 0.09); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.fakultaet3d = makeSim({ modell });
