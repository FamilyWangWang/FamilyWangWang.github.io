/* Repairing with a line – lesson IN-C12, built on mathe/idee/sims/kit3d.js (ES module).
   message = the two numbers 3 (start) and 2 (step); sent are the six values 3 + 2x for x = 0 … 5; idea behind Reed-Solomon codes, here with ordinary numbers instead of a finite field
   keys teil 'weg' (f 0 … 5 lost values) | 'falsch' (e 0 … 3 wrong values: x = 1, 3, 5 → 11 − x … 10, 8, 6) | 'qr' (q 'L' | 'M' | 'Q' | 'H', p 0 … 40 % damaged code words)
   QR levels: up to about 7, 15, 25, 30 % of the code words can be restored (standard). The pattern shown is only a picture, not a readable code.
   seen 'f:<f>' · 'e:<e>' · 'q:<q>:<ok|aus>'. Registers window.Sims.gerade3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, WEG = [4, 1, 3, 0, 5], FAL = { 1: 10, 3: 8, 5: 6 }, soll = x => 3 + 2 * x, GRENZ = { L: 7, M: 15, Q: 25, H: 30 }, zuf = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
const punkte = s => [0, 1, 2, 3, 4, 5].map(x => (s.teil === 'weg' ? (WEG.slice(0, s.f).includes(x) ? null : soll(x)) : [1, 3, 5].slice(0, s.e).includes(x) ? FAL[x] : soll(x)));
const N = 21, finder = (i, j) => { const q = (a, b) => { const m = Math.max(Math.abs(a - 3), Math.abs(b - 3)); return a >= -1 && a <= 7 && b >= -1 && b <= 7 ? (m === 2 || m === 4 ? 0 : 1) : null; }; for (const [a, b] of [[i, j], [i - 14, j], [i, j - 14]]) { const r = q(a, b); if (r !== null) return r; } return null; }, MUST = [...Array(N)].map((_, i) => [...Array(N)].map((_, j) => { const f = finder(i, j); return f !== null ? f : i === 6 ? (j % 2 ? 0 : 1) : j === 6 ? (i % 2 ? 0 : 1) : zuf(i, j) > 0.5 ? 1 : 0; }));
const FREI = (() => { const L = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (finder(i, j) === null && i !== 6 && j !== 6) L.push([i, j]); return L.sort((a, b) => Math.hypot(a[0] - 13, a[1] - 13) - Math.hypot(b[0] - 13, b[1] - 13)); })();
const fleck = p => new Set(FREI.slice(0, Math.round(FREI.length * p / 100)).map(([i, j]) => i * N + j)), ok = s => s.p <= GRENZ[s.q];
const modell = {
  cam: [V(0.35, 1.3, 2.75), V(0, 0.58, 0)], schem: s => (s.teil === 'qr' ? L3('Schaden und Grenze', '损坏与极限', 'Damage and limit') : L3('Gerade durch die Punkte', '过这些点的直线', 'Line through the points')), init: { teil: 'weg', f: 0, e: 0, q: 'M', p: 10 },
  ctl: {
    f: { t: 'sl', min: 0, max: 5, step: 1, label: L3('Verlorene Zahlen', '丢失的数', 'Lost numbers'), vis: w('weg') }, e: { t: 'sl', min: 0, max: 3, step: 1, label: L3('Falsche Zahlen', '出错的数', 'Wrong numbers'), vis: w('falsch') },
    q: { t: 'seg', label: L3('Stufe des QR-Codes', '二维码的纠错级别', 'Level of the QR code'), opts: Object.keys(GRENZ).map(x => [x, x]), vis: w('qr') }, p: { t: 'sl', min: 0, max: 40, step: 1, fmt: v => nz(v) + ' %', label: L3('Beschädigte Datenwörter', '损坏的码字', 'Damaged code words'), vis: w('qr') }
  },
  see: s => (s.hide ? [] : [s.teil === 'weg' ? 'f:' + s.f : s.teil === 'falsch' ? 'e:' + s.e : 'q:' + s.q + ':' + (ok(s) ? 'ok' : 'aus')]),
  ro(s) {
    if (s.teil === 'weg') return s.f <= 4 ? fill(L3('{n} Punkte übrig: Die Gerade ist eindeutig. Start 3, Schritt 2.', '剩 {n} 个点：直线唯一确定。起点 3，步长 2。', '{n} points left: the line is unique. Start 3, step 2.'), { n: 6 - s.f }) : T(L3('Nur 1 Punkt übrig: Durch ihn gehen beliebig viele Geraden.', '只剩 1 个点：过它的直线有无数条。', 'Only 1 point left: any number of lines pass through it.'));
    if (s.teil === 'falsch') return s.e < 3 ? fill(L3('{a} Punkte auf der richtigen Geraden, auf jeder anderen höchstens {b}.', '正确的直线上有 {a} 个点，其他任何直线上最多 {b} 个。', '{a} points on the correct line, at most {b} on any other.'), { a: 6 - s.e, b: [1, 2, 2][s.e] }) : T(L3('Zwei Geraden mit je 3 Punkten: Niemand kann entscheiden.', '两条直线各有 3 个点：无法判断。', 'Two lines with 3 points each: nobody can decide.'));
    return ok(s) ? fill(L3('{p} % beschädigt, Stufe {q} schafft {g} %: lesbar.', '损坏 {p}%，{q} 级可修复 {g}%：能读出。', '{p}% damaged, level {q} manages {g}%: readable.'), { p: s.p, q: s.q, g: GRENZ[s.q] }) : fill(L3('{p} % beschädigt, Stufe {q} schafft nur {g} %: nicht lesbar.', '损坏 {p}%，{q} 级只能修复 {g}%：读不出。', '{p}% damaged, level {q} manages only {g}%: not readable.'), { p: s.p, q: s.q, g: GRENZ[s.q] });
  },
  draw(s, g) {
    if (s.teil === 'qr') { const X = p => 50 + p * 6.4; Object.keys(GRENZ).forEach((q, i) => { const y = 26 + i * 32, da = q === s.q; g.tx(36, y + 15, q, 13, 'middle', da ? 'var(--text)' : 'var(--muted)', 700); g.rect(50, y, GRENZ[q] * 6.4, 22, `fill:${COL.green};opacity:${da ? 0.9 : 0.3}`); g.tx(56 + GRENZ[q] * 6.4, y + 15, GRENZ[q] + ' %', 10.5, 'start', da ? 'var(--text)' : 'var(--muted)', 600); }); g.line(X(s.p), 18, X(s.p), 152, `stroke:${COL.red};stroke-width:2`); g.tx(X(s.p), 166, T(L3('Schaden', '损坏', 'damage')) + ' ' + s.p + ' %', 10.5, 'middle', COL.red, 700); return; }
    const A = g.axes({ l: 30, r: 325, t: 12, b: 164, x0: -0.4, x1: 5.6, y0: 0, y1: 15, xs: [0, 1, 2, 3, 4, 5], ys: [0, 5, 10, 15], xl: "" }), P = punkte(s), zeig = !s.hide;
    if (zeig) { if (s.teil === 'weg' && s.f === 5) { [-1, 0.6, 2, 4].forEach(m => A.fn(x => 7 + m * (x - 2), COL.grey, 1.3, -0.3, 5.5, '4 3')); } else A.fn(soll, COL.blue, 2); if (s.teil === 'falsch' && s.e === 3) A.fn(x => 11 - x, COL.red, 2); } P.forEach((y, x) => { if (y === null) g.tx(A.X(x), 158, '×', 13, 'middle', COL.red, 700); else A.dot(x, y, zeig && y !== soll(x) ? COL.red : COL.gold, 5); }); if (s.hide) g.tx(280, 40, '?', 26, 'middle', COL.red, 700);
  },
  build(s, k) {
    if (s.teil === 'qr') {
      const m = 0.052, F = s.hide ? new Set() : fleck(s.p); k.box(1.9, 0.04, 1.3, 0xd9cfbd, 0, 0, 0); const T0 = V(0, 0.62, 0); k.box(N * m + 0.12, N * m + 0.12, 0.05, 0xfdfdfb, 0, T0.y, -0.03); k.box(0.5, 0.04, 0.3, 0x6d4f35, 0, 0.03, -0.05); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const b = F.has(i * N + j); if (MUST[i][j] || b) k.box(m * 1.0, m * 1.0, b ? 0.024 : 0.014, b ? 0x8a5a2b : 0x15181b, (j - 10) * m, T0.y - (i - 10) * m, 0.002); }
      k.ball(0.06, s.hide ? 0x8a8f94 : ok(s) ? 0x2fae62 : 0xd4382a, 0.8, 0.2, 0.3); k.label(V(0.8, 0.25, 0.3), s.hide ? '?' : ok(s) ? T(L3('lesbar', '能读', 'readable')) : T(L3('nicht lesbar', '读不出', 'not readable'))); return null;
    }
    const P = punkte(s), X = x => (x - 2.5) * 0.34, Y = y => 0.04 + y * 0.07; k.box(2.3, 0.04, 0.8, 0xd9cfbd, 0, 0, 0); P.forEach((y, x) => { if (y === null) { k.box(0.16, 0.02, 0.16, 0xc44832, X(x), 0.03, 0); k.label(V(X(x), 0.04, 0.14), '×'); return; } const f = !s.hide && y !== soll(x); k.box(0.14, y * 0.07, 0.14, f ? 0xc44832 : 0xb8862b, X(x), 0.02 + y * 0.035, 0); k.ball(0.045, f ? 0xc44832 : 0xf0c23a, X(x), Y(y) + 0.02, 0); k.label(V(X(x) + 0.02, Y(y) + 0.05, 0.05), nz(y)); });
    const ger = (f, c) => k.rod(V(X(-0.5), Y(f(-0.5)) + 0.02, 0), V(X(5.5), Y(f(5.5)) + 0.02, 0), 0.012, c); if (s.hide) { k.label(V(0.9, 0.5, 0.3), '?'); return null; } if (s.teil === 'weg' && s.f === 5) [-1, 0.6, 2, 3].forEach(m => ger(x => 7 + m * (x - 2), 0x8a8f94)); else ger(soll, 0x2f6fae); if (s.teil === 'falsch' && s.e === 3) ger(x => 11 - x, 0xc44832); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.gerade3d = makeSim({ modell });
