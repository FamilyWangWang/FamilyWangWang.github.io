/* Colouring maps – lesson IN-B08, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'karte' (karte 'sechs' | 'fuenf' countries in a ring round a middle one; a button per country changes its colour) | 'reihe' (four countries in a row, painted by the rule "first free colour", folge 'a' 1 2 3 4 | 'b' 1 4 2 3, schritt 0…4)
   seen 'ok:<karte>:<number of colours>' when finished without two equal neighbours, 'r:<folge>:<schritt>'
   Registers window.Sims.farben3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { KARTEN, konflikte, gierigFarben } from '../../shared/algo.js';
const F = [0xd64f3a, 0x2f6fae, 0xe8b030, 0x2e9a5e], FC = ['#d64f3a', '#2f6fae', '#e8b030', '#2e9a5e'], OR = { a: [0, 1, 2, 3], b: [0, 3, 1, 2] }, w = x => s => s.teil === x, K = s => KARTEN[s.teil === 'reihe' ? 'reihe' : s.karte], f_ = s => (s.teil === 'reihe' ? gierigFarben(K(s), OR[s.folge].slice(0, s.schritt)) : s.f.slice(0, K(s).n)), arten = f => new Set(f.filter(c => c >= 0)).size, neu = () => Array(7).fill(-1), dreh = i => s => { s.f = s.f.map((c, j) => (j === i ? (c + 2) % 5 - 1 : c)); }, NAM = (s, i) => (s.teil === 'karte' && i === K(s).n - 1 ? T(L3('Mitte', '中间', 'middle')) : String(i + 1)), act = {}, btn = {};
for (let i = 0; i < 7; i++) { act['c' + i] = s => { const n = K(s).n, j = i === 6 ? n - 1 : i; if (i === 6 || i < n - 1) dreh(j)(s); }; btn['c' + i] = { t: 'btn', label: i === 6 ? L3('Mitte', '中间', 'middle') : L3(`Land ${i + 1}`, `${i + 1} 国`, `country ${i + 1}`), vis: s => s.teil === 'karte' && (i === 6 || i < K(s).n - 1) }; }
const modell = {
  cam: [V(0, 1.45, 1.05), V(0, 0, 0.02)], schem: L3('Wer grenzt an wen?', '谁和谁相邻？', 'Who borders on whom?'),
  init: { teil: 'karte', karte: 'sechs', f: neu(), folge: 'a', schritt: 0 }, reset: s => { s.f = neu(); }, act,
  ctl: { ...btn, folge: { t: 'seg', label: L3('Reihenfolge', '顺序', 'Order'), opts: [['a', '1 2 3 4'], ['b', '1 4 2 3']], vis: w('reihe'), on: s => { s.schritt = 0; } }, schritt: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => `${v} / 4`, label: L3('Bemalt', '已着色', 'Painted'), vis: w('reihe') } },
  see: s => { if (s.hide) return []; const f = f_(s); return s.teil === 'reihe' ? [`r:${s.folge}:${s.schritt}`] : !f.includes(-1) && !konflikte(K(s), f).length ? [`ok:${s.karte}:${arten(f)}`] : []; },
  ro: s => { const f = f_(s), x = konflikte(K(s), f).length, r = f.filter(c => c < 0).length; return x ? fill(L3('Gleiche Farbe an {x} Grenzen', '有 {x} 条边界两侧颜色相同', 'the same colour at {x} borders'), { x }) : r ? fill(L3('Noch {r} Länder ohne Farbe', '还有 {r} 个国家没有颜色', '{r} countries still without a colour'), { r }) : fill(L3('Geschafft mit {n} Farben', '用 {n} 种颜色完成', 'done with {n} colours'), { n: arten(f) }); },
  draw(s, g) {
    const { n, k } = K(s), f = f_(s), P = i => (s.teil === 'reihe' ? [60 + i * 73, 85] : i === n - 1 ? [170, 90] : [170 + 78 * Math.sin(2 * Math.PI * i / (n - 1)), 90 - 68 * Math.cos(2 * Math.PI * i / (n - 1))]), x = konflikte(K(s), f).map(String); k.forEach(p => { const [a, b] = p.map(P), c = x.includes(String(p)); g.line(a[0], a[1], b[0], b[1], `stroke:${c ? COL.red : 'var(--muted)'};stroke-width:${c ? 5 : 1.6}`); }); for (let i = 0; i < n; i++) { const [a, b] = P(i); g.s.el('circle', { cx: a, cy: b, r: 16, style: `fill:${s.hide || f[i] < 0 ? 'var(--panel, #333)' : FC[f[i]]};stroke:var(--text);stroke-width:1.4` }); g.tx(a, b + 4, i === n - 1 && s.teil === 'karte' ? 'M' : i + 1, 11, 'middle', s.hide || f[i] < 0 ? 'var(--text)' : '#fff', 700); }
  },
  build(s, k) {
    const { n } = K(s), f = f_(s), x = new Set(konflikte(K(s), f).flat()), m = i => k.mat(s.hide || f[i] < 0 ? 0xd8dcd6 : F[f[i]]); k.box(1.5, 0.03, 1.36, 0x9fc0d6, 0, 0.015, 0);
    if (s.teil === 'reihe') { for (let i = 0; i < 4; i++) { const X = -0.5 + i * 0.333; k.box(0.325, 0.07, 0.6, m(i), X, 0.065, 0); k.label(V(X, 0.09, 0), String(i + 1)); const o = OR[s.folge].indexOf(i); if (!s.hide && s.schritt > o) k.label(V(X, 0.05, 0.36), T(L3(`${o + 1}. gemalt`, `第 ${o + 1} 个画`, `painted no. ${o + 1}`))); } return null; }
    const r = n - 1, ex = (sh, i) => { const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: x.has(i) && !s.hide ? 0.05 : 0.07, bevelEnabled: false, curveSegments: 24 }), m(i), 0, 0.03, 0); o.rotation.x = -Math.PI / 2; }; for (let i = 0; i < r; i++) { const a = Math.PI / 2 - (i - 0.5) * 2 * Math.PI / r - 0.012, b = Math.PI / 2 - (i + 0.5) * 2 * Math.PI / r + 0.012, sh = new THREE.Shape(); sh.absarc(0, 0, 0.62, a, b, true); sh.absarc(0, 0, 0.27, b, a, false); sh.closePath(); ex(sh, i); const c = (a + b) / 2; k.label(V(0.45 * Math.cos(c), 0.09, -0.45 * Math.sin(c)), NAM(s, i)); } const mi = new THREE.Shape(); mi.absarc(0, 0, 0.26, 0, 2 * Math.PI, false); ex(mi, r); k.label(V(0, 0.09, 0), NAM(s, r)); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.farben3d = makeSim({ modell });
