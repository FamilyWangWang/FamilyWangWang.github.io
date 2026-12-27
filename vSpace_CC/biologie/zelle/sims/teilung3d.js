/* Cell division – lessons L-C03 (mitosis) and L-C04 (meiosis), built on mathe/idee/sims/kit3d.js (ES module).
   key art: 'mitose' | 'meiose' · p 0…100 step 5 (time) · o orientation of the short pair in meiosis (0 | 1)
   Model cell with 4 chromosomes: a long and a short pair, red from the mother, blue from the father.
   phases mitosis: inter (0–15) pro (20–35) meta (40–55) ana (60–75) telo (80–100)
   phases meiosis: inter (0–10) paar (15–25) reihe1 (30–35) trenn1 (40–50) zwei (55–60) reihe2 (65–70) trenn2 (75–85) vier (90–100)
   seen 'm:<phase>' / 'e:<phase>', and 'k:<o>' when meiosis has reached 'vier'.  Registers window.Sims.teilung3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const PH = {
  mitose: [['inter', 15, L3('DNA verdoppeln', 'DNA 复制', 'copying the DNA')], ['pro', 35, L3('Aufwickeln', '缩短变粗', 'coiling up')], ['meta', 55, L3('Aufreihen', '排成一行', 'lining up')], ['ana', 75, L3('Trennen', '分开', 'separating')], ['telo', 100, L3('Zwei Zellen', '两个细胞', 'two cells')]],
  meiose: [['inter', 10, L3('DNA verdoppeln', 'DNA 复制', 'copying the DNA')], ['paar', 25, L3('Paare finden sich', '同源配对', 'pairs meet')], ['reihe1', 35, L3('Paare in der Mitte', '成对排在中间', 'pairs in the middle')], ['trenn1', 50, L3('Paare trennen sich', '成对的分开', 'pairs separate')], ['zwei', 60, L3('Zwei Zellen', '两个细胞', 'two cells')], ['reihe2', 70, L3('Wieder aufreihen', '再次排列', 'lining up again')], ['trenn2', 85, L3('Chromatiden trennen sich', '染色单体分开', 'chromatids separate')], ['vier', 100, L3('Vier Keimzellen', '四个生殖细胞', 'four germ cells')]]
};
const phase = s => PH[s.art].find(x => s.p <= x[1]);
const F = { m: 0xc83f36, v: 0x2f66b5 }, ramp = (p, a, b) => { const u = Math.max(0, Math.min(1, (p - a) / (b - a))); return u * u * (3 - 2 * u); }, mix = (a, b, u) => a + (b - a) * u;
// chromosomes: long mother, long father, short mother, short father
const CH = [{ l: 0.2, f: 'm' }, { l: 0.2, f: 'v' }, { l: 0.115, f: 'm' }, { l: 0.115, f: 'v' }];
const NEST = [V(-0.09, 0.07, 0.06), V(0.08, 0.09, -0.05), V(-0.05, -0.1, -0.03), V(0.1, -0.06, 0.07)];
/** one chromatid around q: arms along y (or along x when quer), bent by k to the side dir */
function chromatid(k, q, l, f, quer, bend, r = 0.019) { const P = []; for (let i = -6; i <= 6; i++) { const t = i / 6, a = t * l / 2, b = bend * t * t; P.push(quer ? V(q.x + a, q.y + b, q.z) : V(q.x + b, q.y + a, q.z)); } k.tube(P, r, k.mat(F[f], { roughness: 0.45 })); [P[0], P[12]].forEach(e => k.ball(r, k.mat(F[f], { roughness: 0.45 }), e.x, e.y, e.z)); }
/** two sister chromatids, distance d of the centromeres (0 = joined X) */
function chromosom(k, q, c, quer, d) { const e = 0.017 + d / 2, zu = d < 0.02; [-1, 1].forEach(s => { const p = quer ? V(q.x, q.y + s * e, q.z) : V(q.x + s * e, q.y, q.z); chromatid(k, p, c.l, c.f, quer, zu ? s * 0.03 : -s * Math.min(0.07, 0.03 + d * 0.3)); }); if (zu) k.ball(0.022, k.mat(0xe9d27a), q.x, q.y, q.z); }
function faden(k, q, c, doppelt) { const P = z => { const a = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * Math.PI * 2, n = c.l > 0.15 ? 3 : 2; a.push(V(q.x + 0.075 * Math.sin(n * t + 1) * Math.cos(t), q.y + 0.07 * Math.sin((n + 1) * t), q.z + z + 0.06 * Math.cos(n * t))); } return a; }; k.tube(P(0), 0.0055, k.mat(F[c.f])); if (doppelt) k.tube(P(0.018).map(v => v.add(V(0.012, 0.01, 0))), 0.0055, k.mat(F[c.f])); }
function huelle(k, x, y, a, b, op = 0.2) { const o = k.add(new THREE.SphereGeometry(1, 48, 32), k.glass(0x9ccf8f, op), x, y, 0, false); o.scale.set(a, b, Math.min(a, b) * 0.9); o.renderOrder = 6; return o; }
const kern = (k, x, y, r) => { const o = k.add(new THREE.SphereGeometry(r, 36, 24), k.glass(0x7a4fa3, 0.16), x, y, 0, false); o.renderOrder = 5; };
const spindel = (k, pole, ziel) => ziel.forEach(z => k.rod(pole, z, 0.0028, k.mat(0x8a8f94)));
const Y0 = 0.55;
function mitose(s, k) {
  const p = s.p, U = (a, b) => ramp(p, a, b), M = [0.24, 0.02, -0.17, -0.31], d = 0.62 * U(56, 78), teil = U(76, 90), aus = U(90, 100);
  if (teil < 0.5) huelle(k, 0, Y0, mix(0.46, 0.6, U(56, 78)), 0.44); else [-1, 1].forEach(a => huelle(k, a * mix(0.3, 0.42, aus), Y0, 0.34, 0.38));
  if (p <= 20) kern(k, 0, Y0, 0.24);
  if (p <= 15) { CH.forEach((c, i) => faden(k, V(NEST[i].x, Y0 + NEST[i].y, NEST[i].z), c, p >= 10)); return; }
  if (p >= 95) { [-1, 1].forEach(a => { const x = a * 0.42; kern(k, x, Y0, 0.2); CH.forEach((c, i) => faden(k, V(x + NEST[i].x * 0.8, Y0 + NEST[i].y * 0.8, NEST[i].z), c, false)); }); return; }
  const u = U(22, 42), Q = CH.map((c, i) => V(mix(NEST[i].x * 1.7, 0, u), Y0 + mix(NEST[i].y * 1.6, M[i], u), mix(NEST[i].z, 0, u)));
  if (p >= 40 && p <= 80) [-1, 1].forEach(a => { const P = V(a * 0.42, Y0, 0); k.ball(0.02, k.mat(0xd8a92c), P.x, P.y, P.z); spindel(k, P, Q.map(q => V(a * (0.017 + d / 2), q.y, 0))); });
  const eng = 1 - 0.35 * U(66, 85); CH.forEach((c, i) => chromosom(k, V(Q[i].x, Y0 + (Q[i].y - Y0) * eng, Q[i].z), c, false, d + 0.22 * aus));
}
function meiose(s, k) {
  const p = s.p, U = (a, b) => ramp(p, a, b), li = [s.o ? 1 : 0, 0]; // left cell gets long mother and short mother (o = 0) or short father (o = 1)
  if (p <= 10) { huelle(k, 0, Y0, 0.46, 0.44); kern(k, 0, Y0, 0.24); CH.forEach((c, i) => faden(k, V(NEST[i].x, Y0 + NEST[i].y, NEST[i].z), c, p >= 5)); return; }
  const seite = [-1, 1, li[0] ? 1 : -1, li[0] ? -1 : 1], u = U(12, 32), t1 = U(36, 52), z = U(52, 60), D = 0.42;
  if (p <= 50) huelle(k, 0, Y0, mix(0.46, 0.6, t1), 0.44); else if (p < 80) [-1, 1].forEach(a => huelle(k, a * D, Y0, 0.36, mix(0.36, 0.46, U(70, 85)))); else [-1, 1].forEach(a => [-1, 1].forEach(b => huelle(k, a * D, Y0 + b * mix(0.2, 0.27, U(80, 95)), 0.29, 0.235)));
  const quer = p >= 65, t2 = U(71, 88) * 0.4 + 0.14 * U(86, 97);
  const Q = CH.map((c, i) => { const y = i < 2 ? 0.13 : -0.17, x1 = seite[i] * mix(0.052, 0.31, t1), a = mix(NEST[i].x * 1.7, x1, u), b = mix(NEST[i].y * 1.6, y, u); const w = U(55, 66); return V(mix(a, seite[i] * D + (i < 2 ? -0.09 : 0.11), w), Y0 + mix(b, 0, w), mix(NEST[i].z, 0, u)); });
  if (p >= 30 && p <= 50) [-1, 1].forEach(a => { const P = V(a * 0.44, Y0, 0); k.ball(0.02, k.mat(0xd8a92c), P.x, P.y, P.z); spindel(k, P, Q.filter((q, i) => seite[i] === a)); });
  if (p >= 65 && p <= 80) [-1, 1].forEach(a => [-1, 1].forEach(b => { const P = V(a * D, Y0 + b * 0.33, 0); k.ball(0.016, k.mat(0xd8a92c), P.x, P.y, P.z); spindel(k, P, Q.filter((q, i) => seite[i] === a).map(q => V(q.x, q.y + b * (0.017 + t2 / 2), 0))); }));
  CH.forEach((c, i) => chromosom(k, Q[i], c, quer, t2));
}
const modell = {
  cam: [V(0.2, 0.78, 2.15), V(0, 0.54, 0)], schem: L3('Zählen', '数一数', 'Counting'),
  init: { art: 'mitose', p: 0, o: 0 },
  ctl: {
    p: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => v + ' %', label: L3('Ablauf der Teilung', '分裂的过程', 'Course of the division') },
    o: { t: 'seg', label: L3('Kurzes Paar: links liegt', '短的一对：左边是', 'Short pair: on the left'), opts: [[0, L3('das rote', '红色的', 'the red one')], [1, L3('das blaue', '蓝色的', 'the blue one')]], vis: s => s.art === 'meiose' }
  },
  see: s => { if (s.hide) return []; const f = phase(s)[0], v = [(s.art === 'mitose' ? 'm:' : 'e:') + f]; if (f === 'vier') v.push('k:' + s.o); return v; },
  ro: s => T(phase(s)[2]),
  draw(s, g) {
    const L = PH[s.art], f = phase(s)[0], n = L.length, w = 324 / n; L.forEach((x, i) => { g.rect(8 + i * w, 8, w - 3, 7, 'fill:' + (x[0] === f ? COL.green : 'var(--line)')); });
    g.tx(170, 30, T(phase(s)[2]), 11, 'middle', 'var(--text)', 700); if (s.hide) return;
    const chr = (x, y, c, dopp, r = 1) => { const h = c.l * 95 * r, col = c.f === 'm' ? '#c83f36' : '#2f66b5'; if (dopp) { g.line(x - 4, y - h / 2, x + 4, y + h / 2, `stroke:${col};stroke-width:4;stroke-linecap:round`); g.line(x + 4, y - h / 2, x - 4, y + h / 2, `stroke:${col};stroke-width:4;stroke-linecap:round`); } else g.line(x, y - h / 2, x, y + h / 2, `stroke:${col};stroke-width:4;stroke-linecap:round`); };
    const zelle = (x, y, r, cs, dopp) => { g.s.el('circle', { cx: x, cy: y, r, style: 'fill:none;stroke:var(--text);stroke-width:1.4' }); const st = Math.min(13, r * 1.5 / cs.length); cs.forEach((c, i) => chr(x + (i - (cs.length - 1) / 2) * st, y, CH[c], dopp)); };
    let cells = 1, je = 4, ct = 2; const sm = s.o ? 3 : 2, sv = s.o ? 2 : 3;
    if (s.art === 'mitose') { if (f === 'telo') { cells = 2; ct = 1; [100, 180].forEach(x => zelle(x, 84, 32, [0, 1, 2, 3], false)); } else { ct = s.p < 10 ? 1 : 2; if (f === 'ana') { ct = 1; je = 8; zelle(140, 84, 44, [0, 1, 2, 3], false); g.tx(140, 140, '2 ×', 10); } else zelle(140, 84, 38, [0, 1, 2, 3], ct === 2); } }
    else if (f === 'vier') { cells = 4; je = 2; ct = 1; [[0, sm], [0, sm], [1, sv], [1, sv]].forEach((c, i) => zelle(48 + i * 62, 84, 25, c, false)); }
    else if (['zwei', 'reihe2', 'trenn2'].includes(f)) { cells = 2; je = f === 'trenn2' ? 4 : 2; ct = f === 'trenn2' ? 1 : 2; [[0, sm], [1, sv]].forEach((c, i) => zelle(100 + i * 80, 84, 30, c, ct === 2)); }
    else { ct = s.p < 5 ? 1 : 2; zelle(140, 84, 38, [0, 1, 2, 3], ct === 2); }
    const Z = [[L3('Zellen', '细胞', 'cells'), cells], [L3('Chromosomen je Zelle', '每个细胞的染色体', 'chromosomes per cell'), je], [L3('Chromatiden je Chromosom', '每条染色体的染色单体', 'chromatids per chromosome'), ct]]; Z.forEach(([t, v], i) => { const x = 58 + i * 112; g.tx(x, 158, String(v), 15, 'middle', 'var(--text)', 700); g.tx(x, 172, T(t), 8); });
  },
  build(s, k) {
    k.cyl(0.5, 0.03, 0x59636b, 0, 0.015, 0, 48); (s.art === 'mitose' ? mitose : meiose)(s, k);
    if (s.p > (s.art === 'mitose' ? 15 : 10) && s.p < 40 && s.art === 'mitose') k.label(V(-0.1, 1.02, 0), T(L3('Chromosom aus zwei Chromatiden', '由两条染色单体组成的染色体', 'chromosome of two chromatids')));
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.teilung3d = makeSim({ modell });
