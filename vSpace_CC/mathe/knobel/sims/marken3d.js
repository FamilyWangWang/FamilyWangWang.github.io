/* Which amounts are possible with two kinds of stamps? – lesson MK-B14, built on mathe/idee/sims/kit3d.js (ES module).
   keys p 0 (3 and 5) | 1 (4 and 7) | 2 (4 and 6); teil 'kleben' (x stamps of the small, y of the large value, buttons)
        | 'tafel' (numbers 1 … m in rows as wide as the small value; a column is a remainder class; n = number looked at)
   seen 's:<p>:<sum>' · 't:<p>:<n>' · 'p:<p>'. Registers window.Sims.marken3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, PA = [[3, 5], [4, 7], [4, 6]], MAX = [24, 32, 32], geht = (n, [a, b]) => { for (let y = 0; y * b <= n; y++) if ((n - y * b) % a === 0) return [(n - y * b) / a, y]; return null; };
const mehr = (k, d) => s => { const [a, b] = PA[s.p], v = Math.max(0, s[k] + d), x = k === 'x' ? v : s.x, y = k === 'y' ? v : s.y; if (x * a + y * b <= 40 && x <= 8 && y <= 6) s[k] = v; }, leer = s => { s.x = 0; s.y = 0; };
const modell = {
  cam: [V(0.1, 1.25, 1.95), V(0, 0.08, 0)], schem: s => (s.teil === 'kleben' ? L3('Porto auf dem Brief', '信封上的邮资', 'Postage on the letter') : L3('Zahlen in Spalten sortiert', '把数按列排好', 'Numbers sorted into columns')), init: { teil: 'kleben', p: 0, x: 0, y: 0, n: 1 }, reset: leer, act: { xp: mehr('x', 1), yp: mehr('y', 1), leer },
  ctl: { p: { t: 'seg', label: L3('Markenwerte', '邮票面值', 'Stamp values'), opts: PA.map((q, i) => [i, L3(`${q[0]} und ${q[1]}`, `${q[0]} 和 ${q[1]}`, `${q[0]} and ${q[1]}`)]), on: leer }, xp: { t: 'btn', label: L3('kleine Marke dazu', '加一张小面值', 'add a small stamp'), vis: w('kleben') }, yp: { t: 'btn', label: L3('große Marke dazu', '加一张大面值', 'add a large stamp'), vis: w('kleben') }, leer: { t: 'btn', label: L3('Brief leeren', '清空信封', 'clear the letter'), vis: w('kleben') }, n: { t: 'sl', min: 1, max: 24, step: 1, label: L3('Betrag', '金额', 'Amount'), vis: w('tafel') } },
  see: s => (s.hide ? [] : s.teil === 'kleben' ? [`s:${s.p}:${s.x * PA[s.p][0] + s.y * PA[s.p][1]}`] : [`t:${s.p}:${s.n}`, 'p:' + s.p]),
  ro(s) {
    const [a, b] = PA[s.p]; if (s.teil === 'kleben') return fill(L3('{x} · {a} + {y} · {b} = {n}', '{x} × {a} + {y} × {b} = {n}', '{x} · {a} + {y} · {b} = {n}'), { x: s.x, y: s.y, a, b, n: s.x * a + s.y * b });
    const g = geht(s.n, [a, b]); return g ? fill(L3('{n} = {x} · {a} + {y} · {b}. Das geht.', '{n} = {x} × {a} + {y} × {b}。可以。', '{n} = {x} · {a} + {y} · {b}. That works.'), { n: s.n, x: g[0], y: g[1], a, b }) : fill(L3('{n} lässt sich mit {a} und {b} nicht zusammensetzen.', '{n} 不能用 {a} 和 {b} 凑出来。', '{n} cannot be put together from {a} and {b}.'), { n: s.n, a, b });
  },
  draw(s, g) {
    const [a, b] = PA[s.p];
    if (s.teil === 'kleben') { const G = Array.from({ length: 20 }, (_, i) => i + 1); G.forEach(n => { const x = 15 + ((n - 1) % 10) * 31, y = 18 + Math.floor((n - 1) / 10) * 46, da = s.seen.includes(`s:${s.p}:${n}`) && !s.hide; g.rect(x, y, 28, 36, `rx:4;fill:${da ? COL.green : 'none'};stroke:var(--line);stroke-width:1.3`); g.tx(x + 14, y + 23, n, 13, 'middle', da ? '#fff' : 'var(--muted)', 700); }); g.tx(170, 138, T(L3('Grün: schon geklebt', '绿色：已经贴出来过', 'Green: already made')), 12, 'middle', 'var(--muted)', 600); return; }
    const M = MAX[s.p], R = Math.ceil(M / a), q = Math.min(20, 164 / R), W = 46, x0 = 170 - a * W / 2; for (let n = 1; n <= M; n++) { const c = (n - 1) % a, r = Math.floor((n - 1) / a), ok = geht(n, [a, b]), x = x0 + c * W, y = 8 + r * q; g.rect(x, y, W - 4, q - 2.5, `rx:3;fill:${s.hide ? 'none' : ok ? COL.green : COL.red};fill-opacity:${ok || s.hide ? 1 : 0.85};stroke:${n === s.n ? 'var(--text)' : 'var(--line)'};stroke-width:${n === s.n ? 2.5 : 1}`); g.tx(x + W / 2 - 2, y + q / 2 + 3, n, 11, 'middle', s.hide ? 'var(--muted)' : '#fff', 700); }
  },
  build(s, k) {
    const [a, b] = PA[s.p]; k.box(2.4, 0.05, 1.5, 0xd9cfbd, 0, 0, 0);
    if (s.teil === 'kleben') { k.box(1.9, 0.014, 1.2, 0xfbfaf4, 0, 0.033, 0); k.box(0.5, 0.004, 0.012, 0x8a8f94, -0.6, 0.042, 0.42); k.box(0.36, 0.004, 0.012, 0x8a8f94, -0.67, 0.042, 0.48); const st = (i, v, c, r) => { const x = -0.78 + i * 0.2, z = -0.38 + r * 0.3; k.box(0.17, 0.008, 0.24, 0xffffff, x, 0.045, z); k.box(0.14, 0.01, 0.21, c, x, 0.047, z); k.label(V(x, 0.05, z), String(v)); }; for (let i = 0; i < s.x; i++) st(i, a, 0x2f6fae, 0); for (let i = 0; i < s.y; i++) st(i, b, 0xc44832, 1); if (!s.hide) k.label(V(0.55, 0.06, 0.42), fill(L3('Summe {n}', '合计 {n}', 'total {n}'), { n: s.x * a + s.y * b })); return null; }
    const M = MAX[s.p], R = Math.ceil(M / a), q = Math.min(0.17, 1.36 / R); for (let n = 1; n <= M; n++) { const c = (n - 1) % a, r = Math.floor((n - 1) / a), ok = geht(n, [a, b]), h = s.hide ? 0.03 : ok ? 0.09 : 0.03, x = (c - (a - 1) / 2) * 0.34, z = (r - (R - 1) / 2) * q; k.box(0.31, h, q * 0.88, s.hide ? 0xb9b4a8 : n === s.n ? 0xe0a030 : ok ? 0x2e8a6e : 0xc44832, x, 0.027 + h / 2, z); k.text(n, x, 0.03 + h, z, Math.min(0.13, q * 0.85)); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.marken3d = makeSim({ modell });
