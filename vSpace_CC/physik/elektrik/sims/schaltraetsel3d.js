/* Switch puzzles – lesson E-B17, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'mehr' (three push buttons a, b, c 0/1; plan 'reihe' | 'par' | 'misch' | 'paare'; each button closes all contacts with its letter) | 'ziffer' (seven segments; sa … sd = where the segment is connected: 'D' always, '1', '2' = switch position; f and g always, e never; pos 1 | 2)
   seen 'p:<plan>' · 'k:<abc>' (plan 'paare') · 'z:<sa sb sc sd>:<pos>'. Registers window.Sims.schaltraetsel3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, PLAN = { reihe: [['A', 'B', 'C']], par: [['A'], ['B'], ['C']], misch: [['A', 'B'], ['C']], paare: [['A', 'B'], ['B', 'C'], ['C', 'A']] };
const PL = { reihe: L3('alle in Reihe', '全部串联', 'all in series'), par: L3('alle parallel', '全部并联', 'all in parallel'), misch: L3('A–B in Reihe, C parallel', 'A–B 串联，再与 C 并联', 'A–B in series, C in parallel'), paare: L3('drei Zweige: A–B, B–C, C–A', '三条支路：A–B、B–C、C–A', 'three branches: A–B, B–C, C–A') };
const FA = { A: 0xb0472f, B: 0x2f6fae, C: 0x3f8f5f }, an = (plan, t) => PLAN[plan].filter(b => b.every(x => t[x])).length, FALL = [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ A: i >> 2 & 1, B: i >> 1 & 1, C: i & 1 })), soll = t => t.A + t.B + t.C >= 2, taste = s => ({ A: s.a, B: s.b, C: s.c });
const SEG = { a: [0, 1, 0], b: [1, 0.5, 1], c: [1, -0.5, 1], d: [0, -1, 0], e: [-1, -0.5, 1], f: [-1, 0.5, 1], g: [0, 0, 0] }, ZIEL = { 1: 'bcfg', 2: 'acdfg' };
const wo = (s, q) => (q === 'e' ? '-' : q === 'f' || q === 'g' ? 'D' : s['s' + q]), leuchtet = (s, q, pos) => { const x = wo(s, q); return x === 'D' || x === String(pos); }, bild = (s, pos) => 'abcdefg'.split('').filter(q => leuchtet(s, q, pos)).join('');
const ring = (g, cx, cy, r, style) => g.s.el('circle', { cx, cy, r, style });
const CU = 0xb87333, OZ = -0.24, draht = (k, a, b) => k.rod(V(a[0], 0.03, a[1] + OZ), V(b[0], 0.03, b[1] + OZ), 0.012, CU);
function kontakt(k, x, z0, n, zu) { const z = z0 + OZ; [-0.1, 0.1].forEach(d => k.cyl(0.025, 0.05, 0x59636b, x + d, 0.045, z, 16)); k.rod(V(x - 0.1, 0.075, z), zu ? V(x + 0.1, 0.075, z) : V(x + 0.06, 0.17, z), 0.014, FA[n]); k.label(V(x, 0.03, z + 0.13), n); }
const AO = [['D', L3('dauernd', '一直通电', 'always')], ['1', L3('Stellung 1', '位置 1', 'position 1')], ['2', L3('Stellung 2', '位置 2', 'position 2')]], sg = (q, t) => ({ t: 'seg', label: t, opts: AO, vis: w('ziffer') }), kn = n => ({ t: 'seg', label: L3('Taster ' + n, '按钮 ' + n, 'Button ' + n), opts: [[0, L3('los', '松开', 'up')], [1, L3('gedrückt', '按下', 'pressed')]], vis: w('mehr') });
const modell = {
  cam: [V(0.26, 1.6, 2.45), V(0, 0.36, 0.05)], schem: s => (s.teil === 'mehr' ? L3('Alle 8 Fälle: gewünscht und erreicht', '全部 8 种情况：要求与实际', 'All 8 cases: wanted and achieved') : L3('Was die Anzeige zeigt', '显示的内容', 'What the display shows')),
  init: { teil: 'mehr', plan: 'reihe', a: 0, b: 0, c: 0, sa: 'D', sb: 'D', sc: 'D', sd: 'D', pos: 1 },
  ctl: { plan: { t: 'seg', many: true, label: L3('Schaltung', '电路', 'Circuit'), opts: Object.entries(PL), vis: w('mehr') }, a: kn('A'), b: kn('B'), c: kn('C'), pos: { t: 'seg', label: L3('Umschalter', '转换开关', 'Changeover switch'), opts: [[1, L3('Stellung 1', '位置 1', 'position 1')], [2, L3('Stellung 2', '位置 2', 'position 2')]], vis: w('ziffer') }, sa: sg('a', L3('Balken a (oben)', '线段 a（上）', 'segment a (top)')), sb: sg('b', L3('Balken b (rechts oben)', '线段 b（右上）', 'segment b (upper right)')), sc: sg('c', L3('Balken c (rechts unten)', '线段 c（右下）', 'segment c (lower right)')), sd: sg('d', L3('Balken d (unten)', '线段 d（下）', 'segment d (bottom)')) },
  see: s => (s.hide ? [] : s.teil === 'mehr' ? ['p:' + s.plan, ...(s.plan === 'paare' ? ['k:' + s.a + s.b + s.c] : [])] : ['z:' + s.sa + s.sb + s.sc + s.sd + ':' + s.pos]),
  ro(s) {
    if (s.teil === 'mehr') { const n = an(s.plan, taste(s)), r = FALL.filter(t => !!an(s.plan, t) === soll(t)).length; return fill(L3('Lampe {l}. Geschlossene Zweige: {n}. Richtige Fälle: {r} von 8.', '灯{l}。接通的支路：{n} 条。正确的情况：8 种中的 {r} 种。', 'Lamp {l}. Closed branches: {n}. Correct cases: {r} of 8.'), { l: T(n ? L3('an', '亮', 'on') : L3('aus', '灭', 'off')), n, r }); }
    const ok = p => bild(s, p) === ZIEL[p]; return fill(L3('Stellung 1 zeigt eine 4: {a}. Stellung 2 zeigt eine 5: {b}.', '位置 1 显示 4：{a}。位置 2 显示 5：{b}。', 'Position 1 shows a 4: {a}. Position 2 shows a 5: {b}.'), { a: T(ok(1) ? L3('ja', '是', 'yes') : L3('nein', '否', 'no')), b: T(ok(2) ? L3('ja', '是', 'yes') : L3('nein', '否', 'no')) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 95, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'mehr') {
      const x = i => 92 + i * 31, zeile = [['A', 24], ['B', 46], ['C', 68]], jetzt = s.a * 4 + s.b * 2 + s.c; g.rect(x(jetzt) - 14, 8, 28, 144, `fill:${COL.gold};opacity:.22`); zeile.forEach(([n, y]) => { g.tx(12, y + 4, n, 11.5, 'start', 'var(--text)', 700); FALL.forEach((t, i) => ring(g, x(i), y, 6.5, `fill:${t[n] ? COL.blue : 'none'};stroke:${COL.grey};stroke-width:1.4`)); });
      g.line(10, 84, 332, 84, 'stroke:var(--text);stroke-width:1'); g.tx(12, 106, T(L3('gewünscht', '要求', 'wanted')), 10.5, 'start', 'var(--text)', 600); g.tx(12, 138, T(L3('Lampe', '灯', 'lamp')), 10.5, 'start', 'var(--text)', 600);
      FALL.forEach((t, i) => { const p = !!an(s.plan, t); ring(g, x(i), 102, 8, `fill:${soll(t) ? '#e3b23c' : 'none'};stroke:${COL.grey};stroke-width:1.4`); ring(g, x(i), 134, 8, `fill:${p ? '#e3b23c' : 'none'};stroke:${p === soll(t) ? COL.green : COL.red};stroke-width:2.6`); }); return;
    }
    [1, 2].forEach(p => { const x0 = p === 1 ? 95 : 245, ok = bild(s, p) === ZIEL[p]; g.tx(x0, 14, T(L3('Stellung ', '位置 ', 'position ')) + p, 11, 'middle', p === s.pos ? COL.gold : 'var(--text)', 700); Object.entries(SEG).forEach(([q, [cx, cy, v]]) => { const X = x0 + cx * 24, Y = 80 - cy * 44, on = leuchtet(s, q, p), will = ZIEL[p].includes(q), st = on === will ? (on ? COL.gold : COL.grey) : COL.red; g.rect(X - (v ? 4 : 18), Y - (v ? 17 : 4), v ? 8 : 36, v ? 34 : 8, `fill:${on ? st : 'none'};stroke:${st};stroke-width:1.5;opacity:${on || on !== will ? 1 : 0.4}`); }); g.tx(x0, 156, T(p === 1 ? L3('soll: 4', '目标：4', 'wanted: 4') : L3('soll: 5', '目标：5', 'wanted: 5')), 11.5, 'middle', ok ? COL.green : COL.red, 700); });
  },
  build(s, k) {
    if (s.teil === 'mehr') {
      k.box(2.1, 0.03, 1.75, 0xe6dfd0, 0, -0.015, 0.1 + OZ); const t = taste(s), z = PLAN[s.plan], zs = z.map((_, i) => (z.length > 1 ? 0.1 - i * (0.72 / (z.length - 1)) : -0.2)), n = s.hide ? 0 : an(s.plan, t), e = zs[zs.length - 1], l = -0.85, r = 0.45;
      draht(k, [l, 0.45], [l, e]); draht(k, [r, zs[0]], [r, e]); z.forEach((b, i) => { const xs = b.map((_, j) => l + (r - l) * (j + 0.5) / b.length); let q = l; xs.forEach((x, j) => { draht(k, [q, zs[i]], [x - 0.1, zs[i]]); kontakt(k, x, zs[i], b[j], t[b[j]]); q = x + 0.1; }); draht(k, [q, zs[i]], [r, zs[i]]); });
      draht(k, [r, zs[0]], [0.85, zs[0]]); draht(k, [0.85, zs[0]], [0.85, 0.45]); draht(k, [0.85, 0.45], [0, 0.45]); draht(k, [-0.4, 0.45], [l, 0.45]); k.rod(V(-0.4, 0.09, 0.45 + OZ), V(-0.06, 0.09, 0.45 + OZ), 0.07, 0x33414a); k.rod(V(-0.06, 0.09, 0.45 + OZ), V(0, 0.09, 0.45 + OZ), 0.07, 0xc9973a);
      const lz = 0.28 + OZ; k.cyl(0.085, 0.05, 0x3b4248, 0.85, 0.03, lz, 24); k.cyl(0.05, 0.09, 0x8a8f94, 0.85, 0.1, lz, 20); k.ball(0.045, k.mat(n ? 0xffdf7a : 0x4a4338, { emissive: n ? 0xffc93c : 0, emissiveIntensity: 0.9 }), 0.85, 0.215, lz); k.ball(0.09, k.glass(n ? 0xffe9a0 : 0xcfe6ee, 0.3), 0.85, 0.215, lz); if (n) k.ball(0.2, k.glass(0xffd95a, 0.22), 0.85, 0.215, lz); if (s.hide) k.label(V(0.85, 0.4, lz), '?');
      ['A', 'B', 'C'].forEach((q, i) => { const x = -0.55 + i * 0.5; k.cyl(0.1, 0.06, 0x3b4248, x, 0.03, 0.72 + OZ, 28); k.cyl(0.07, 0.06, FA[q], x, t[q] ? 0.065 : 0.1, 0.72 + OZ, 28); k.label(V(x + 0.17, 0.02, 0.76 + OZ), q); }); return;
    }
    k.box(1.5, 0.03, 0.9, 0xe6dfd0, 0, -0.015, 0.1); k.box(0.8, 1.08, 0.05, 0x23292e, 0, 0.56, -0.12);
    Object.entries(SEG).forEach(([q, [cx, cy, v]]) => { const on = !s.hide && leuchtet(s, q, s.pos), x = cx * 0.2, y = 0.58 + cy * 0.38; k.box(v ? 0.06 : 0.3, v ? 0.3 : 0.06, 0.04, k.mat(on ? 0xff5a3c : 0x4a5258, { emissive: on ? 0xff3a1c : 0, emissiveIntensity: 0.8 }), x, y, -0.08); k.label(V(x + (v ? cx * 0.11 : 0), y + (v ? 0 : 0.085), -0.04), q); });
    const p = s.pos === 1 ? -1 : 1; k.box(0.34, 0.08, 0.16, 0x3b4248, 0, 0.04, 0.33); k.rod(V(0, 0.08, 0.33), V(p * 0.09, 0.2, 0.33), 0.018, 0xd9dee2); k.ball(0.03, 0xb0472f, p * 0.09, 0.2, 0.33); k.label(V(-0.27, 0.1, 0.33), '1'); k.label(V(0.27, 0.1, 0.33), '2'); if (s.hide) k.label(V(0.6, 0.6, 0), '?');
  }
};
window.Sims = window.Sims || {};
window.Sims.schaltraetsel3d = makeSim({ modell });
