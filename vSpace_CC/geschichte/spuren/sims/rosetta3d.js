/* The Rosetta stone – lesson HS-B06, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'stein' (feld 'hiero' | 'demo' | 'grie') | 'zaehl' (n 1…5 signs per word) | 'name' (z 'p' 't' 'o' 'l' 'm' 'e' 's')
   seen 'f:<feld>' · 'n:<n>' · 'z:<z>'. numbers from geschichte/shared/zahlen.js. Registers window.Sims.rosetta3d(init). */
import { T, L3, V, THREE, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, R = Z.ROSETTA, STEIN = 0x5c5f66, SAND = 0xd8c6a0;
const FELD = { hiero: L3('Hieroglyphen', '圣书体', 'hieroglyphs'), demo: L3('Demotisch', '世俗体', 'Demotic'), grie: L3('Griechisch', '希腊文', 'Greek') };
const WAS = {
  hiero: L3('Hieroglyphen, die Schrift der Tempel. Erhalten: 14 Zeilen, alle beschädigt.', '圣书体，神庙用的文字。残存 14 行，全都有缺损。', 'Hieroglyphs, the script of the temples. Left: 14 lines, all damaged.'),
  demo: L3('Demotisch, die ägyptische Schrift des Alltags. Erhalten: 32 Zeilen, am besten bewahrt.', '世俗体，埃及人的日常文字。残存 32 行，保存得最好。', 'Demotic, the Egyptian script of everyday life. Left: 32 lines, best preserved.'),
  grie: L3('Griechisch, die Sprache der Könige aus der Familie der Ptolemäer. Erhalten: 54 Zeilen, die Hälfte davon ganz.', '希腊文，托勒密王朝国王的语言。残存 54 行，其中一半完整。', 'Greek, the language of the kings of the Ptolemaic family. Left: 54 lines, half of them complete.')
};
const LAUT = { p: 'P', t: 'T', o: 'O', l: 'L', m: 'M', e: 'E', s: 'S' };
/** simplified signs in a unit box: r rectangle, c ellipse, p polygon, o ring (x, y from −0.5 to 0.5) */
const REED = x => [['p', [[x - 0.1, -0.1], [x - 0.13, 0.25], [x, 0.5], [x + 0.09, 0.2], [x + 0.06, -0.1]]], ['r', x - 0.01, -0.28, 0.05, 0.42]];
const FORM = {
  p: [['r', 0, 0, 0.62, 0.62]], t: [['p', Array.from({ length: 13 }, (_, i) => [0.36 * Math.cos(i * Math.PI / 12), -0.2 + 0.42 * Math.sin(i * Math.PI / 12)])]], o: [['o', 0, 0.16, 0.24], ['r', 0, -0.26, 0.07, 0.42], ['r', 0, -0.44, 0.34, 0.07]],
  l: [['c', 0.02, -0.12, 0.34, 0.13], ['c', -0.3, 0.12, 0.15, 0.16], ['r', -0.2, -0.02, 0.18, 0.2], ['r', -0.34, -0.25, 0.3, 0.08], ['r', 0.24, -0.25, 0.28, 0.08], ['p', [[0.3, -0.12], [0.46, 0.08], [0.36, 0.26], [0.32, 0.22], [0.4, 0.07], [0.26, -0.06]]]],
  m: [['r', 0, 0.1, 0.92, 0.07], ['r', 0, -0.1, 0.92, 0.07], ['r', -0.43, 0, 0.07, 0.26]], ee: [...REED(-0.16), ...REED(0.16)], e: REED(0), s: [['r', -0.12, -0.02, 0.09, 0.92], ['r', 0.0, 0.41, 0.3, 0.09], ['r', 0.13, 0.2, 0.09, 0.45]],
  k: [['p', [[-0.4, -0.35], [0.4, -0.35], [0.4, 0.35]]]], a: [['c', 0, 0.0, 0.16, 0.26], ['c', -0.08, 0.34, 0.11, 0.11], ['p', [[-0.17, 0.38], [-0.32, 0.28], [-0.16, 0.29]]], ['p', [[0.02, -0.1], [0.34, -0.42], [0.12, -0.2]]], ['r', -0.02, -0.34, 0.06, 0.24], ['r', -0.08, -0.45, 0.24, 0.06]],
  d: [['c', 0.06, -0.02, 0.4, 0.12], ['p', [[-0.2, 0.06], [-0.05, 0.3], [0.04, 0.27], [0.0, 0.06]]]], r: [['c', 0, 0, 0.45, 0.15]]
};
function zeichen(k, id, x, y, z, g, m) {
  for (const f of FORM[id]) {
    const sh = new THREE.Shape(); if (f[0] === 'r') { const [, a, b, u, v] = f; sh.moveTo(a - u / 2, b - v / 2); sh.lineTo(a + u / 2, b - v / 2); sh.lineTo(a + u / 2, b + v / 2); sh.lineTo(a - u / 2, b + v / 2); sh.closePath(); }
    else if (f[0] === 'c') sh.absellipse(f[1], f[2], f[3], f[4], 0, Math.PI * 2, false, 0); else if (f[0] === 'o') { sh.absarc(f[1], f[2], f[3], 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(f[1], f[2], f[3] * 0.68, 0, Math.PI * 2, true); sh.holes.push(h); } else { f[1].forEach((p, i) => sh[i ? 'lineTo' : 'moveTo'](p[0], p[1])); sh.closePath(); }
    const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false, curveSegments: 18 }), m, x, y, z); o.scale.set(g, g, g);
  }
}
const trifft = (z, x) => x[0] === z, plaetze = z => [Z.NAMEN.pto.findIndex(x => trifft(z, x)) + 1, Z.NAMEN.kle.findIndex(x => trifft(z, x)) + 1];
const modell = {
  cam: [V(0.35, 0.95, 2.6), V(0, 0.5, 0)], schem: s => ({ stein: L3('Erhaltene Zeilen', '残存的行数', 'Lines that are left'), zaehl: L3('Zeichen zählen', '数一数符号', 'Counting signs'), name: L3('Zwei Namen im Vergleich', '比较两个名字', 'Comparing two names') })[s.teil],
  init: { teil: 'stein', feld: 'hiero', n: 1, z: 'm' },
  ctl: { feld: { t: 'seg', label: L3('Schriftfeld', '文字区', 'Field of writing'), opts: Object.entries(FELD), vis: w('stein') }, n: { t: 'sl', min: 1, max: 5, step: 1, fmt: v => String(v), label: L3('Annahme: Zeichen pro Wort', '假设：每个词用几个符号', 'Assumption: signs per word'), vis: w('zaehl') }, z: { t: 'seg', many: true, label: L3('Zeichen aus „Ptolemaios“', '“托勒密”名字里的符号', 'Sign from “Ptolemaios”'), opts: Object.entries(LAUT).map(([k, v]) => [k, L3(v, v, v)]), vis: w('name') } },
  see: s => (s.hide ? [] : [s.teil === 'stein' ? 'f:' + s.feld : s.teil === 'zaehl' ? 'n:' + s.n : 'z:' + s.z]),
  ro(s) {
    if (s.teil === 'stein') return T(WAS[s.feld]);
    if (s.teil === 'zaehl') { const e = R.woerter * s.n, d = Math.abs(e - R.zeichen); return fill(L3('{a} Wörter · {n} = {e} Zeichen. Gezählt: {z}. {u}', '{a} 个词 × {n} = {e} 个符号。实际数出：{z}。{u}', '{a} words · {n} = {e} signs. Counted: {z}. {u}'), { a: R.woerter, n: s.n, e, z: R.zeichen, u: T(d < 100 ? L3('Das passt gut.', '很接近。', 'That fits well.') : e < R.zeichen ? L3('Viel zu wenige.', '少得多。', 'Far too few.') : L3('Zu viele.', '太多了。', 'Too many.')) }); }
    const [a, b] = plaetze(s.z); return b ? fill(L3('{l}: Platz {a} in Ptolemaios, Platz {b} in Kleopatra.', '{l}：在“托勒密”里是第 {a} 个，在“克娄巴特拉”里是第 {b} 个。', '{l}: place {a} in Ptolemaios, place {b} in Kleopatra.'), { l: LAUT[s.z], a, b }) + (s.z === 'e' ? ' ' + T(L3('Einmal steht das Schilfblatt doppelt, einmal einfach.', '芦苇叶在一处是两片，另一处是一片。', 'The reed leaf stands doubled in one name and single in the other.')) : '') : s.z === 't' ? T(L3('T: Dieses Zeichen fehlt bei Kleopatra. Dort steht für T ein anderes, eine Hand.', 'T：“克娄巴特拉”里没有这个符号，那里的 T 用的是另一个符号：手。', 'T: this sign is missing in Kleopatra. There T is written with another one, a hand.')) : fill(L3('{l}: Dieses Zeichen kommt in Kleopatra nicht vor.', '{l}：“克娄巴特拉”里没有这个符号。', '{l}: this sign does not occur in Kleopatra.'), { l: LAUT[s.z] });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'stein') { Object.keys(FELD).forEach((f, i) => { const y = 24 + i * 50, n = R.zeilen[f], an = f === s.feld; g.tx(12, y + 18, T(FELD[f]), 13, 'start', an ? COL.red : 'var(--text)', 700); g.rect(120, y, n * 3.3, 28, `fill:${an ? COL.red : COL.grey}`); g.tx(126 + n * 3.3, y + 19, String(n), 14, 'start', 'var(--text)', 700); }); return; }
    if (s.teil === 'zaehl') { const f = 118 / 2500, B = [[486, L3('Wörter (griechisch)', '希腊文词数', 'words (Greek)'), COL.blue], [486 * s.n, L3('erwartet', '预计符号数', 'expected'), COL.gold], [R.zeichen, L3('gezählt', '实际符号数', 'counted'), COL.red]]; B.forEach(([v, l, c], i) => { const x = 62 + i * 108; g.rect(x - 28, 152 - v * f, 56, v * f, 'fill:' + c); g.tx(x, 146 - v * f, String(v), 13, 'middle', 'var(--text)', 700); g.tx(x, 170, T(l), 11, 'middle', 'var(--text)', 700); }); return; }
    const A = 'PTOLMES'.split(''), K = 'KLEOPATRA'.split(''), X = i => 40 + i * 32, [a, b] = plaetze(s.z), Zr = (L, y, p) => L.forEach((c, i) => { const an = i === p - 1; g.rect(X(i) - 14, y, 28, 32, `fill:${an ? COL.red : 'none'};stroke:var(--line);stroke-width:1.5`); g.tx(X(i), y + 23, c, 17, 'middle', an ? '#fff' : 'var(--text)', 700); });
    if (b) g.line(X(a - 1), 62, X(b - 1), 114, `stroke:${COL.red};stroke-width:2.5`); Zr(A, 30, a); Zr(K, 114, b); g.tx(26, 22, T(L3('Ptolemaios (ohne schwache Vokale)', '托勒密（弱元音省略）', 'Ptolemaios (weak vowels left out)')), 11, 'start', 'var(--muted)', 700); g.tx(26, 162, T(L3('Kleopatra', '克娄巴特拉', 'Kleopatra')), 11, 'start', 'var(--muted)', 700);
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.3, 0xb9b2a4, 0, -0.02, 0);
    if (s.teil === 'stein') {
      const f = 0.95 / R.h, H = R.h * f, B = R.b * f, D = R.d * f, P = [[-0.5, 0], [0.36, 0], [0.45, 0.1], [0.5, 0.2], [0.5, 0.72], [0.43, 0.79], [0.38, 0.86], [0.24, 0.93], [0.02, 0.965], [-0.16, 0.99], [-0.24, 1], [-0.33, 0.93], [-0.46, 0.83], [-0.5, 0.76]], sh = new THREE.Shape(); P.forEach((p, i) => sh[i ? 'lineTo' : 'moveTo'](p[0] * B, p[1] * H)); sh.closePath(); k.add(new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false }), STEIN, 0, 0.0, -D / 2);
      const kante = (y, r) => { let b = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if ((p[1] - y) * (q[1] - y) <= 0 && p[1] !== q[1]) { const x = p[0] + (y - p[1]) / (q[1] - p[1]) * (q[0] - p[0]); if (x * r > 0) b = x; } } return b * B; };
      const Fz = [['grie', 0.03, 0.43], ['demo', 0.455, 0.715], ['hiero', 0.74, 0.935]]; for (const [n, a, b] of Fz) { const N = R.zeilen[n], an = !s.hide && n === s.feld, c = an ? 0xffd36b : 0xc9ccd2; for (let i = 0; i < N; i++) { const y = a + (b - a) * (i + 0.5) / N, l = kante(y, -1) + 0.02, r = kante(y, 1) - 0.02; const o = k.box(r - l, (b - a) * H / N * 0.42, 0.004, c, (l + r) / 2, y * H, D / 2 + 0.002); o.castShadow = false; } k.label(V(B / 2 + 0.24, (a + b) / 2 * H - 0.03, D / 2), T(FELD[n])); }
      const x = -B / 2 - 0.16; k.rod(V(x, 0, D / 2), V(x, H, D / 2), 0.006, 0x2f6fae); k.label(V(x - 0.1, H / 2, D / 2), '112 cm'); return;
    }
    if (s.teil === 'zaehl') { const f = 1 / 2500, tw = (x, v, c, t) => { const n = Math.max(1, Math.round(v / 54)); for (let i = 0; i < n; i++) k.box(0.3, v * f / n * 0.86, 0.3, c, x, v * f * (i + 0.5) / n, 0); if (t) k.label(V(x, v * f + 0.06, 0), t); }; tw(-0.6, 486, 0x2f6fae, '486'); if (s.hide) k.label(V(0, 0.2, 0), '?'); else tw(0, 486 * s.n, 0xb8862b, String(486 * s.n)); tw(0.6, R.zeichen, 0xc44832, String(R.zeichen)); return; }
    const reihe = (L, y, treffer) => { const g = 0.17, W = L.length * g + 0.12, sh = new THREE.Shape(), h = 0.15; sh.moveTo(-W / 2, -h); sh.lineTo(W / 2, -h); sh.absarc(W / 2, 0, h, -Math.PI / 2, Math.PI / 2, false); sh.lineTo(-W / 2, h); sh.absarc(-W / 2, 0, h, Math.PI / 2, Math.PI * 1.5, false); const pl = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), SAND, 0, y, -0.05); pl.castShadow = false; const ro = sh.getPoints(10).map(p => V(p.x, p.y + y, 0.005)); ro.push(ro[0]); for (let i = 1; i < ro.length; i++) k.rod(ro[i - 1], ro[i], 0.011, 0x8a5a2a); k.box(0.02, 0.32, 0.03, 0x8a5a2a, W / 2 + h + 0.01, y, 0); L.forEach((id, i) => { const an = !s.hide && trifft(s.z, id) || s.hide && treffer && id === 'l'; zeichen(k, id, (i - (L.length - 1) / 2) * g, y, 0.0, 0.15, an ? 0xd0472f : 0x4a3a28); }); };
    k.box(2.1, 0.96, 0.06, 0xc8b58c, 0, 0.5, -0.09); reihe(Z.NAMEN.pto, 0.74, true); if (s.hide) { k.label(V(0, 0.24, 0.05), '?'); } else reihe(Z.NAMEN.kle, 0.28, false); k.label(V(0, 0.9, 0.02), T(L3('Ptolemaios', '托勒密', 'Ptolemaios'))); k.label(V(0, 0.445, 0.02), T(L3('Kleopatra', '克娄巴特拉', 'Kleopatra')));
  }
};
window.Sims = window.Sims || {};
window.Sims.rosetta3d = makeSim({ modell });
