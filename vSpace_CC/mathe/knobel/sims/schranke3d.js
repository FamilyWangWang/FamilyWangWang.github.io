/* The digit sum as a ruler – lesson MK-C18, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'summe': pillars for the 40 numbers up to ziel: n (blue) with its digit sum Q(n) (gold) on top, line at ziel; tests f: '' | 'grenze' (only numbers from ziel − 22 or the matching bound) | 'rest' (also the right remainder mod 9)
   teil 'mal': board of all two-digit numbers, a tower shows n : Q(n); marked where n = m · Q(n)
   seen 'n:<ziel>:<n>' (n + Q(n) = ziel for the chosen n) · 'f:<f>' · 'm:<m>'. Registers window.Sims.schranke3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const Q = n => String(n).split('').reduce((a, d) => a + +d, 0), S = s => s.teil === 'summe';
/* largest digit sum of a number below ziel */ const mx = z => { let m = 0; for (let n = 1; n < z; n++) m = Math.max(m, Q(n)); return m; };
const ok = (s, n) => (!s.f || n >= s.ziel - mx(s.ziel)) && (s.f !== 'rest' || (2 * n - s.ziel) % 9 === 0), treff = m => { const o = []; for (let n = 10; n < 100; n++) if (n === m * Q(n)) o.push(n); return o; };
const modell = {
  cam: [V(0.05, 1.0, 2.35), V(0, 0.34, 0)], init: { teil: 'summe', ziel: 500, d: -30, f: '', m: 2 }, schem: s => (S(s) ? L3('Höhe über dem unteren Rand: n und darauf die Quersumme', '从底边算起的高度：n，上面是数字和', 'Height above the lower edge: n with the digit sum on top') : L3('Alle zweistelligen Zahlen: Turmhöhe n : Quersumme', '所有两位数：塔高为 n ÷ 数字和', 'All two-digit numbers: tower height n : digit sum')),
  ctl: { d: { t: 'sl', min: -40, max: -1, step: 1, label: L3('Zahl n: so weit unter dem Ziel', '数 n：比目标小多少', 'number n: so far below the target'), fmt: v => sg(v), vis: S }, f: { t: 'seg', label: L3('Welche Zahlen bleiben?', '哪些数留下？', 'Which numbers remain?'), opts: [['', L3('alle', '全部', 'all')], ['grenze', L3('Schranke', '界限', 'bound')], ['rest', L3('Schranke und Rest bei 9', '界限与除以 9 的余数', 'bound and remainder mod 9')]], vis: S }, m: { t: 'sl', min: 2, max: 10, step: 1, label: L3('n ist so viel Mal die Quersumme', 'n 是数字和的几倍', 'n is so many times the digit sum'), vis: s => !S(s) } },
  see(s) { if (s.hide) return []; if (!S(s)) return ['m:' + s.m]; const n = s.ziel + s.d; return [n + Q(n) === s.ziel && `n:${s.ziel}:${n}`, s.f && 'f:' + s.f].filter(Boolean); },
  ro(s) { if (!S(s)) { const t = treff(s.m); return fill(L3('n = {m} · Quersumme: {l}', 'n = {m} × 数字和：{l}', 'n = {m} · digit sum: {l}'), { m: s.m, l: t.join(', ') || '–' }); } const n = s.ziel + s.d, q = Q(n); return fill(L3('n = {n} · Quersumme {q} · zusammen {t} (gesucht {z})', 'n = {n} · 数字和 {q} · 合计 {t}（目标 {z}）', 'n = {n} · digit sum {q} · together {t} (wanted {z})'), { n, q, t: n + q, z: s.ziel }) + (n + q === s.ziel ? ' ✓' : ''); },
  draw(s, g) {
    if (!S(s)) { for (let n = 10; n < 100; n++) { const a = Math.floor(n / 10), b = n % 10, x = 20 + b * 30, y = 6 + (a - 1) * 18.5, t = !s.hide && n === s.m * Q(n); g.rect(x, y, 28.5, 17, 'fill:' + (t ? COL.red : 'var(--line)') + ';fill-opacity:' + (t ? 0.85 : 0.35)); g.tx(x + 14, y + 12, n, 9, 'middle', t ? '#fff' : 'var(--muted)', 700); } return; }
    const n0 = s.ziel - 40, n1 = s.ziel + s.d, m = 2.1, Y = v => 160 - (v - n0) * m; for (let i = 0; i < 40; i++) { const n = n0 + i, an = ok(s, n), x = 24 + i * 7.5, q = Q(n), o = an ? 0.8 : 0.13; g.rect(x, Y(n), 6.3, 160 - Y(n) + 2, `fill:${n === n1 ? COL.violet : COL.blue};fill-opacity:${o}`); if (!s.hide) g.rect(x, Y(n + q), 6.3, q * m, `fill:${n + q === s.ziel ? COL.green : COL.gold};fill-opacity:${o}`); }
    g.line(18, Y(s.ziel), 330, Y(s.ziel), `stroke:${COL.red};stroke-width:1.5`); g.tx(20, Y(s.ziel) - 4, s.ziel, 10, 'start', COL.red, 700); [0, 10, 20, 30, 39].forEach(i => g.tx(27 + i * 7.5, 175, n0 + i, 8));
  },
  build(s, k) {
    if (!S(s)) { k.box(2.3, 0.04, 1.75, 0xd9cfbd, 0, -0.02, 0); for (let n = 10; n < 100; n++) { const a = Math.floor(n / 10), b = n % 10, x = -0.72 + b * 0.16, z = -0.75 + (a - 1) * 0.16, h = n / Q(n) * 0.032, t = !s.hide && n === s.m * Q(n); k.box(0.12, s.hide ? 0.02 : h, 0.1, t ? 0xc44832 : 0xa9bdd0, x, (s.hide ? 0.02 : h) / 2, z); if (t) k.label(V(x, h + 0.02, z), n); } for (let a = 1; a < 10; a++) k.text(a, -0.88, 0.004, -0.75 + (a - 1) * 0.16, 0.1, { color: '#333333' }); for (let b = 0; b < 10; b++) k.text(b, -0.72 + b * 0.16, 0.004, 0.68, 0.08, { color: '#333333' }); return null; }
    k.box(2.6, 0.04, 0.7, 0xd9cfbd, 0, -0.02, 0); const n0 = s.ziel - 40, n1 = s.ziel + s.d, m = 0.0165, X = i => -1.17 + i * 0.06;
    for (let i = 0; i < 40; i++) { const n = n0 + i, q = Q(n), an = ok(s, n), h = (i + 1) * m; k.box(0.05, h, 0.14, an ? (n === n1 ? 0x7a4fa3 : 0x4f8fd0) : k.glass(0x9aa4ae, 0.12), X(i), h / 2, 0); if (!s.hide) k.box(0.05, q * m, 0.14, an ? (n + q === s.ziel ? 0x2e8a6e : 0xe0b040) : k.glass(0xbfae93, 0.1), X(i), h + q * m / 2, 0); if (n === n1) k.label(V(X(i), h + (s.hide ? 0 : q * m) + 0.02, 0), n); }
    k.box(2.5, 0.008, 0.01, 0xc44832, 0, 41 * m, 0.09); k.box(2.5, 0.008, 0.01, 0xc44832, 0, 41 * m, -0.09); k.label(V(-1.22, 41 * m, 0.09), s.ziel); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.schranke3d = makeSim({ modell });
