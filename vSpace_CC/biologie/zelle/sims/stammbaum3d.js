/* Family trees: testing hypotheses of inheritance – lesson L-C14, built on mathe/idee/sims/kit3d.js (ES module).
   keys fall 'A' | 'B' | 'C' (same tree, different people affected), hyp '' | 'dom' | 'rez' | 'x' (X-linked recessive), tipp '' | 'dom' | 'rez' | 'x'
   seen 'h:<fall>:<hyp>' · 'ok:<fall>' tip right · 'falsch:<fall>'. A hypothesis is tested by brute force over all genotypes; children that cannot be explained are marked. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const PE = [{ g: 'm', x: 105, z: 0 }, { g: 'f', x: 175, z: 0 }, { g: 'f', x: 175, z: 1, e: [0, 1] }, { g: 'm', x: 70, z: 1, e: [0, 1] }, { g: 'm', x: 255, z: 1 }, { g: 'm', x: 165, z: 2, e: [4, 2] }, { g: 'f', x: 215, z: 2, e: [4, 2] }, { g: 'm', x: 265, z: 2, e: [4, 2] }];
const KR = { A: [6], B: [0, 1, 2, 5, 7], C: [0, 5] }, OK = { A: 'rez', B: 'dom', C: 'x' }, NH = { dom: L3('dominant', '显性', 'dominant'), rez: L3('rezessiv', '隐性', 'recessive'), x: L3('X-chromosomal rezessiv', 'X 染色体隐性', 'X-linked recessive') };
/* genotype = number of trait alleles; on the X a male has 0 or 1 */
const moeg = (h, i, krank) => (h === 'x' && PE[i].g === 'm' ? [0, 1] : [0, 1, 2]).filter(n => (h === 'dom' ? n > 0 : h === 'rez' ? n === 2 : PE[i].g === 'm' ? n === 1 : n === 2) === krank), gam = (h, i, n) => (h === 'x' && PE[i].g === 'm' ? [n] : n === 0 ? [0] : n === 2 ? [1] : [0, 1]);
const kind = (h, i, n, v, m) => (h === 'x' && PE[i].g === 'm' ? gam(h, 1, m).includes(n) : gam(h, 0, v).some(a => gam(h, 1, m).some(b => a + b === n))), CA = {};
function test(fall, h) {
  const key = fall + h; if (CA[key]) return CA[key]; const kr = i => KR[fall].includes(i), M = PE.map((_, i) => moeg(h, i, kr(i))), sets = PE.map(() => new Set()); let ok = false; const G = [];
  (function r(i) { if (i === PE.length) { ok = true; G.forEach((n, j) => sets[j].add(n)); return; } for (const n of M[i]) { const e = PE[i].e; if (e && !kind(h, i, n, G[e[0]], G[e[1]])) continue; G[i] = n; r(i + 1); } })(0);
  const bad = ok ? [] : PE.map((p, i) => i).filter(i => PE[i].e && !M[PE[i].e[0]].some(v => M[PE[i].e[1]].some(m => M[i].some(n => kind(h, i, n, v, m)))));
  return (CA[key] = { ok, sets: sets.map(q => [...q].sort()), bad });
}
const wort = (h, i, n) => (h === 'x' ? (PE[i].g === 'm' ? (n ? 'XᵃY' : 'XᴬY') : ['XᴬXᴬ', 'XᴬXᵃ', 'XᵃXᵃ'][n]) : h === 'dom' ? ['aa', 'Aa', 'AA'][n] : ['AA', 'Aa', 'aa'][n]), gtx = (h, i, q) => (!q.length ? '' : q.length === 1 ? wort(h, i, q[0]) : h === 'x' ? 'XᴬX?' : 'A?');
const modell = {
  cam: [V(0, 1.35, 2.1), V(0, 0.25, 0.05)], schem: L3('Stammbaum', '家系图', 'Family tree'), init: { fall: 'A', hyp: '', tipp: '' },
  ctl: { fall: { t: 'seg', label: L3('Familie', '家庭', 'Family'), opts: [['A', 'A'], ['B', 'B'], ['C', 'C']], on: s => { s.hyp = ''; s.tipp = ''; } }, hyp: { t: 'seg', many: true, label: L3('Annahme testen', '检验假设', 'Test an assumption'), opts: [['', L3('keine', '无', 'none')], ...Object.keys(NH).map(h => [h, NH[h]])] }, tipp: { t: 'seg', many: true, label: L3('Mein Befund', '我的判断', 'My finding'), opts: Object.keys(NH).map(h => [h, NH[h]]) } },
  see: s => (s.hide ? [] : [s.hyp && 'h:' + s.fall + ':' + s.hyp, s.tipp && (s.tipp === OK[s.fall] ? 'ok:' : 'falsch:') + s.fall].filter(Boolean)),
  ro: s => { if (s.tipp) return T(s.tipp === OK[s.fall] ? L3('Befund stimmt.', '判断正确。', 'The finding is right.') : L3('Das passt nicht zu allen Personen.', '这与某些人不符。', 'That does not fit all people.')); if (!s.hyp) return T(L3('Dunkel: hat das Merkmal. Quadrat: Mann, Kreis: Frau.', '深色：有该性状。方形：男，圆形：女。', 'Dark: has the trait. Square: man, circle: woman.')); return T(test(s.fall, s.hyp).ok ? L3('Möglich: Alle Personen lassen sich erklären.', '可能：每个人都能解释。', 'Possible: all people can be explained.') : L3('Widerspruch! Das rot markierte Kind kann es so nicht geben.', '矛盾！标红的孩子不可能是这样。', 'Contradiction! The child marked in red cannot be like this.')); },
  draw(s, g) {
    const Y = [28, 84, 140], st = 'stroke:var(--text);stroke-width:1.4', R = 10, e = s.hyp && !s.hide ? test(s.fall, s.hyp) : null; g.line(105, Y[0], 175, Y[0], st); g.line(140, Y[0], 140, 56, st); g.line(70, 56, 175, 56, st); [70, 175].forEach(x => g.line(x, 56, x, Y[1], st)); g.line(175, Y[1], 255, Y[1], st); g.line(215, Y[1], 215, 112, st); g.line(165, 112, 265, 112, st); [165, 215, 265].forEach(x => g.line(x, 112, x, Y[2], st));
    PE.forEach((p, i) => { const k = KR[s.fall].includes(i), y = Y[p.z], bad = e && e.bad.includes(i), f = 'fill:' + (k ? '#7a4fb0' : 'var(--panel, #f4f1e6)') + ';stroke:' + (bad ? COL.red : 'var(--text)') + ';stroke-width:' + (bad ? 3.6 : 1.6); if (p.g === 'm') g.rect(p.x - R, y - R, 2 * R, 2 * R, f); else g.s.el('circle', { cx: p.x, cy: y, r: R + 0.5, style: f }); const li = p.x < 110; g.tx(li ? p.x - R - 4 : p.x + R + 4, y - 3, String(i + 1), 10, li ? 'end' : 'start', 'var(--muted)', 700); if (e && e.ok) g.tx(li ? p.x - R - 4 : p.x + R + 4, y + 9, gtx(s.hyp, i, e.sets[i]), 11, li ? 'end' : 'start', COL.blue, 700); if (bad) g.tx(p.x + R + 4, y + 10, '✗', 14, 'start', COL.red, 700); });
  },
  build(s, k) {
    k.box(2.1, 0.03, 1.4, 0xe9e4d6, 0, -0.016, 0.05); const X = x => (x - 165) * 0.0088, Z = [-0.45, 0.02, 0.5], e = s.hyp && !s.hide ? test(s.fall, s.hyp) : null, L = (a, b, c, d) => k.rod(V(X(a), 0.012, b), V(X(c), 0.012, d), 0.009, 0x59626a), h1 = -0.22, h2 = 0.26; L(105, Z[0], 175, Z[0]); L(140, Z[0], 140, h1); L(70, h1, 175, h1); [70, 175].forEach(x => L(x, h1, x, Z[1])); L(175, Z[1], 255, Z[1]); L(215, Z[1], 215, h2); L(165, h2, 265, h2); [165, 215, 265].forEach(x => L(x, h2, x, Z[2]));
    PE.forEach((p, i) => { const kr = KR[s.fall].includes(i), x = X(p.x), z = Z[p.z], bad = e && e.bad.includes(i), c = kr ? 0x7a4fb0 : 0xf4f1e6, q = p.z === 2 ? 0.78 : 1; if (p.g === 'm') k.box(0.17, 0.02, 0.17, bad ? 0xc0392b : 0x59626a, x, 0.02, z); else k.cyl(0.095, 0.02, bad ? 0xc0392b : 0x59626a, x, 0.02, z, 32); k.add(new THREE.CylinderGeometry(0.03 * q, 0.062 * q, 0.2 * q, 24), c, x, 0.03 + 0.1 * q, z); k.ball(0.048 * q, c, x, 0.03 + 0.245 * q, z); const t = e && e.ok ? ' ' + gtx(s.hyp, i, e.sets[i]) : bad ? ' ✗' : ''; k.label(V(x, 0.03 + 0.3 * q, z), (i + 1) + t); });
  }
};
window.Sims = window.Sims || {};
window.Sims.stammbaum3d = makeSim({ modell });
