/* Primes never run out – lesson MK-B29, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'prod': wahl = list of chosen primes out of 2 … 19; N = product + 1. Every plate p has p holes and shows the remainder N mod p as balls. Tap a plate to choose it.
   teil 'luecke': k 3 … 7; the numbers k! + 2 … k! + k, each cut into 2 … k equal slices.
   seen 'w:<a,b,…>' · 'prim' | 'zus' (N prime or composite) · 'k:<k>'. Registers window.Sims.primzahl3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../idee/sims/kit3d.js';
const PR = [2, 3, 5, 7, 11, 13, 17, 19], ist = x => s => s.teil === x, prod = a => a.reduce((n, x) => n * x, 1);
const fak = n => { const f = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { f.push(p); n /= p; } if (n > 1) f.push(n); return f; };
const N = s => prod(s.wahl) + 1, mal = a => a.map(x => nz(x)).join(T(L3(' · ', ' × ', ' · '))), setz = p => s => { s.wahl = (s.wahl.includes(p) ? s.wahl.filter(x => x !== p) : [...s.wahl, p]).sort((a, b) => a - b); };
const fkt = k => prod(Array.from({ length: k }, (_, i) => i + 1));
const modell = {
  cam: [V(0, 1.75, 1.75), V(0, 0.08, 0.02)], init: { teil: 'prod', wahl: [2, 3], k: 4 },
  schem: s => (s.teil === 'prod' ? L3('Reste von N auf jedem Teller', '每个盘子上 N 的余数', 'Remainders of N on every plate') : L3('Aufeinanderfolgende Zahlen ohne Primzahl', '连续的、没有质数的数', 'Consecutive numbers without a prime')),
  hint: L3('Teller antippen: wählen oder abwählen', '点盘子：选中或取消', 'Tap a plate: choose it or not'),
  ctl: { k: { t: 'sl', min: 3, max: 7, step: 1, label: L3('k', 'k', 'k'), vis: ist('luecke') }, neu: { t: 'btn', label: L3('Auswahl leeren', '清空选择', 'clear the selection'), vis: ist('prod') } },
  act: { neu(s) { s.wahl = []; } },
  see(s) { if (s.hide) return []; if (s.teil === 'luecke') return ['k:' + s.k]; if (!s.wahl.length) return []; return ['w:' + s.wahl.join(), fak(N(s)).length === 1 ? 'prim' : 'zus']; },
  ro(s) {
    if (s.teil === 'luecke') return fill(L3('{f} = {t}. Die Zahlen {a} bis {b} sind alle zusammengesetzt: {n} Stück.', '{f} = {t}。从 {a} 到 {b} 都是合数：共 {n} 个。', '{f} = {t}. The numbers {a} to {b} are all composite: {n} of them.'), { f: mal(Array.from({ length: s.k }, (_, i) => i + 1)), t: nz(fkt(s.k)), a: nz(fkt(s.k) + 2), b: nz(fkt(s.k) + s.k), n: s.k - 1 });
    if (!s.wahl.length) return T(L3('Wähle mindestens eine Primzahl.', '至少选一个质数。', 'Choose at least one prime.'));
    const n = N(s), f = fak(n); return `N = ${mal(s.wahl)} + 1 = ${nz(n)} · ` + (f.length === 1 ? T(L3('N ist selbst eine Primzahl', 'N 本身是质数', 'N is a prime itself')) : fill(L3('N = {f}, lauter neue Primzahlen', 'N = {f}，全是新的质数', 'N = {f}, all of them new primes'), { f: mal(f) }));
  },
  draw(s, g) {
    if (s.teil === 'luecke') { const t = fkt(s.k), w = 300 / (s.k - 1); for (let i = 2; i <= s.k; i++) { const x = 20 + (i - 2) * w; for (let j = 0; j < i; j++) g.rect(x + 4, 40 + j * 84 / i, w - 8, 84 / i - 1.5, `fill:${[COL.blue, COL.gold][j % 2]};fill-opacity:.5`); g.tx(x + w / 2, 30, nz(t + i), 11, 'middle', 'var(--text)', 700); if (!s.hide) g.tx(x + w / 2, 142, ': ' + i, 11, 'middle', 'var(--muted)', 600); } return; }
    const n = N(s); PR.forEach((p, i) => { const x = 43 + (i % 4) * 84, y = 44 + (i >> 2) * 86, an = s.wahl.includes(p), r = n % p, c = g.s.el('circle', { cx: x, cy: y, r: 34, style: `fill:${an ? COL.gold : 'var(--surface)'};fill-opacity:${an ? 0.3 : 1};stroke:${an ? COL.gold : 'var(--line)'};stroke-width:2` }); g.tap(c, setz(p), String(p)); for (let j = 0; j < p; j++) { const a = -Math.PI / 2 + j * 2 * Math.PI / p, voll = !s.hide && s.wahl.length && j < r; const e = g.dot(x + 26 * Math.cos(a), y + 26 * Math.sin(a), voll ? COL.red : 'var(--line)', voll ? 3.6 : 2.2); e.style.pointerEvents = 'none'; } const t = g.tx(x, y + 5, String(p), 15, 'middle', 'var(--text)', 700); t.style.pointerEvents = 'none'; });
  },
  build(s, k) {
    k.box(2.3, 0.04, 1.35, 0xd9cfbd, 0, 0, 0);
    if (s.teil === 'luecke') { const t = fkt(s.k), w = 2.0 / (s.k - 1); for (let i = 2; i <= s.k; i++) { const x = -1 + (i - 1.5) * w, b = Math.min(0.24, w * 0.7), h = 0.5; for (let j = 0; j < i; j++) k.box(b, h / i - 0.012, b, [0x4f8fd0, 0xe0b040][j % 2], x, 0.02 + (j + 0.5) * h / i, 0); k.label(V(x, 0.56, 0), nz(t + i)); if (!s.hide) k.text(':' + i, x, 0.025, 0.38, 0.13, { color: '#22262b' }); } return null; }
    const n = N(s); PR.forEach((p, i) => { const x = -0.81 + (i % 4) * 0.54, z = -0.31 + (i >> 2) * 0.62, an = s.wahl.includes(p), r = n % p; k.tap(k.cyl(0.24, an ? 0.06 : 0.03, an ? 0xe8c460 : 0xf0e9dc, x, 0.02 + (an ? 0.03 : 0.015), z, 40), setz(p)); const y = an ? 0.08 : 0.05; for (let j = 0; j < p; j++) { const a = -Math.PI / 2 + j * 2 * Math.PI / p, X = x + 0.19 * Math.cos(a), Z = z + 0.19 * Math.sin(a); if (!s.hide && s.wahl.length && j < r) k.tap(k.ball(0.028, 0xc44832, X, y + 0.022, Z), setz(p)); else k.cyl(0.018, 0.004, 0x9c8f78, X, y + 0.002, Z, 12); } k.text(p, x, y + 0.004, z, 0.17, { color: '#22262b' }); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.primzahl3d = makeSim({ modell });
