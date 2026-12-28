/* Search tree – lesson IN-C08, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' (numbers 1…7 are hung in, folge 'm' mixed 4 2 6 1 3 5 7 | 's' sorted, n 0…7) | 'lies' (left part, itself, right part: p 0…7 numbers read)
   seen 'b:<folge>:<n>' | 'l:<p>'
   Registers window.Sims.baum3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { MISCH, SORT, suchbaum, lesen } from '../../shared/algo.js';
const w = x => s => s.teil === x, Li = s => (s.teil === 'bau' && s.folge === 's' ? SORT : MISCH), N_ = s => suchbaum(Li(s).slice(0, s.teil === 'lies' ? 7 : s.hide ? 0 : s.n)), tief = N => Math.max(0, ...N.map(q => q.d)), LES = lesen(suchbaum(MISCH)[0]);
const modell = {
  cam: [V(0.1, 0.8, 1.85), V(0, 0.46, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', folge: 'm', n: 0, p: 0 },
  ctl: { folge: { t: 'seg', label: L3('Die Zahlen kommen', '数字到来的顺序', 'The numbers arrive'), opts: [['m', L3('gemischt', '打乱', 'mixed')], ['s', L3('sortiert', '排好序', 'sorted')]], vis: w('bau'), on: s => { s.n = 0; } }, n: { t: 'sl', min: 0, max: 7, step: 1, fmt: v => `${v} / 7`, label: L3('Eingehängt', '已挂上', 'Hung in'), vis: w('bau') }, p: { t: 'sl', min: 0, max: 7, step: 1, fmt: v => `${v} / 7`, label: L3('Gelesen', '已读出', 'Read'), vis: w('lies') } },
  see: s => (s.hide ? [] : [s.teil === 'bau' ? `b:${s.folge}:${s.n}` : 'l:' + s.p]),
  ro: s => { if (s.teil === 'lies') return fill(L3('Gelesen: {l}', '已读出：{l}', 'Read: {l}'), { l: LES.slice(0, s.p).join(' ') || '–' }); const N = N_(s); return N.length ? fill(L3('{v} eingehängt. Der Baum hat {t} Stockwerke.', '挂上了 {v}。树有 {t} 层。', '{v} hung in. The tree has {t} levels.'), { v: N.at(-1).v, t: tief(N) }) : T(L3('Noch leer. Die erste Zahl kommt ganz nach oben.', '还是空的。第一个数放在最上面。', 'Still empty. The first number goes to the very top.')); },
  draw(s, g) {
    if (s.teil === 'lies') { g.tx(170, 40, T(L3('erst links, dann selbst, dann rechts', '先左边，再自己，再右边', 'first left, then itself, then right')), 11, 'middle', 'var(--text)', 600); for (let i = 0; i < 7; i++) { const an = !s.hide && i < s.p; g.rect(30 + i * 41, 70, 36, 42, `rx:5;stroke:var(--line);fill:${an ? COL.gold : 'none'}`); g.tx(48 + i * 41, 98, an ? LES[i] : '?', 18, 'middle', an ? '#fff' : COL.red, 700); } return; }
    [L3('Reihenfolge', '顺序', 'order'), L3('Stockwerke', '层数', 'levels')].forEach((t, i) => g.tx([115, 255][i], 26, T(t), 10.5, 'middle', 'var(--text)', 700)); g.line(20, 34, 320, 34, 'stroke:var(--text);stroke-width:1'); [['m', MISCH], ['s', SORT]].forEach(([f, L], i) => { const y = 68 + i * 42, da = !s.hide && s.seen.includes(`b:${f}:7`); if (f === s.folge) g.rect(20, y - 21, 300, 32, 'rx:4;fill:' + COL.gold + ';opacity:.22'); g.tx(115, y, L.join(' '), 13, 'middle', 'var(--text)', 700); g.tx(255, y, da ? tief(suchbaum(L)) : '?', 16, 'middle', da ? COL.green : COL.red, 700); });
  },
  build(s, k) {
    const N = N_(s), dy = s.teil === 'bau' && s.folge === 's' ? 0.115 : 0.25, P = q => V((q.v - 4) * 0.25, 0.86 - (q.d - 1) * dy, 0), les = s.teil === 'lies' && !s.hide ? LES.slice(0, s.p) : []; k.box(1.86, 0.03, 0.5, 0x5a636b, 0, 0.015, 0); N.forEach((q, i) => { const p = P(q), neu = s.teil === 'bau' && i === N.length - 1, an = les.includes(q.v); if (q.p) k.rod(P(q.p), p, 0.01, 0xb99a6a); k.ball(0.055, les.at(-1) === q.v || neu ? 0xf2a92a : an ? 0x2e9a5e : 0x2f6fae, p.x, p.y, p.z); k.label(V(p.x, p.y + 0.03, 0), String(q.v)); }); if (s.teil === 'lies') les.forEach((v, i) => { k.box(0.13, 0.05, 0.13, 0x2e9a5e, (i - 3) * 0.2, 0.055, 0.16); k.label(V((i - 3) * 0.2, 0.06, 0.18), String(v)); }); else Li(s).slice(s.hide ? 0 : s.n).forEach((v, i) => { k.box(0.13, 0.05, 0.13, 0x8a949b, (i - 3) * 0.2, 0.055, 0.16); k.label(V((i - 3) * 0.2, 0.06, 0.18), String(v)); }); if (s.hide && s.teil === 'bau') k.label(V(0, 0.6, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.baum3d = makeSim({ modell });
