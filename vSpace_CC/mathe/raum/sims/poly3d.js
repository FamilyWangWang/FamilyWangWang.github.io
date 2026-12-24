/* Raumgeometrie – Polyeder: archimedische Körper, duale Körper, Kepler-Poinsot-Körper, raumfüllende Körper (ES module).
   All solids are built as intersections of half-spaces (n·x ≤ d) and scaled to midradius 1 (edge midpoints on the unit
   sphere), so a solid P and its dual D share the midsphere.
   mode 'arch': fam 'tetra' / 'cube' / 'dodeca'. Slider t = 0 … 2: face planes of P at its inradius, vertex planes moved
       inwards (t ≤ 1: cuts every edge at the fraction t/2 from each end; t = 1 rectified); for t ≥ 1 the vertex planes stay
       and the face planes move out until they only touch the vertices of the dual (t = 2: D). Regular truncations at
       t = 1/(1 + sin(α_P/2)) and t = 2 − 1/(1 + sin(α_D/2)) (α = interior angle of the faces); the slider snaps to the
       named solids (within 0.02).
   mode 'dual': base tetra / cube / octa / dodeca / icosa; dual on/off, size of the dual (0.6 … 1.4, 1 = edges cross on the
       midsphere), mid (show the midsphere).
   mode 'star': base 'dodeca' (k = 0 dodecahedron, 1 small stellated dodecahedron, 2 great dodecahedron, 3 great stellated
       dodecahedron) or 'icosa' (k = 0 icosahedron, 1 great icosahedron). hl shows a single face plane.
   mode 'fill': view 'edge' – n copies of eshape (cube, tetra, tetoct = tetrahedra and octahedra alternating, dodeca,
       rhomb) placed around one common edge, each turned by the dihedral angle; view 'stack' – a cluster of sshape (cube,
       rhomb = rhombic dodecahedron, trunc = truncated octahedron) pulled apart by gap.
   apply(cfg) keys: mode, fam, t, base, dual, size, mid, k, hl, view, eshape, n, sshape, gap, hide, reset, locked
   seen: 'a:<fam>:<name>' (named solids) · 'd:<base>:<dual 0|1>:<size>' · 'k:<base>:<k>:<hl 0|1>' · 'e:<eshape>:<n>' ·
         's:<sshape>:<gap>'. Registers window.Sims.poly3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const PHI = (1 + Math.sqrt(5)) / 2, DEG = 180 / Math.PI;
const STR = {
  fam: L3('Ausgangskörper', '起始立体', 'Starting solid'), famO: { tetra: L3('Tetraeder', '正四面体', 'tetrahedron'), cube: L3('Würfel', '正方体', 'cube'), dodeca: L3('Dodekaeder', '正十二面体', 'dodecahedron') },
  t: L3('Ecken abschneiden', '截去顶点', 'Cut off the corners'),
  base: L3('Körper', '立体', 'Solid'), baseO: { tetra: L3('Tetraeder', '正四面体', 'tetrahedron'), cube: L3('Würfel', '正方体', 'cube'), octa: L3('Oktaeder', '正八面体', 'octahedron'), dodeca: L3('Dodekaeder', '正十二面体', 'dodecahedron'), icosa: L3('Ikosaeder', '正二十面体', 'icosahedron') },
  dual: L3('dualen Körper zeigen', '显示对偶多面体', 'Show the dual solid'), size: L3('Größe des dualen Körpers', '对偶多面体的大小', 'Size of the dual solid'), mid: L3('Kantenkugel zeigen', '显示棱切球', 'Show the midsphere'),
  k: L3('Sternstufe', '星形化阶段', 'Stellation stage'), hl: L3('nur eine Flächenebene hervorheben', '只突出显示一个面所在的平面', 'Highlight a single face plane'),
  view: L3('Ansicht', '视图', 'View'), viewO: { edge: L3('um eine Kante', '绕一条棱', 'around an edge'), stack: L3('Packung', '堆砌', 'packing') },
  eshape: L3('Körper', '立体', 'Solid'), sshape: L3('Körper', '立体', 'Solid'),
  shapeO: { cube: L3('Würfel', '正方体', 'cube'), tetra: L3('Tetraeder', '正四面体', 'tetrahedron'), tetoct: L3('Tetraeder + Oktaeder', '四面体 + 八面体', 'tetrahedron + octahedron'), dodeca: L3('Dodekaeder', '正十二面体', 'dodecahedron'), rhomb: L3('Rhombendodekaeder', '菱形十二面体', 'rhombic dodecahedron'), trunc: L3('Oktaederstumpf', '截角八面体', 'truncated octahedron') },
  n: L3('Anzahl der Körper an der Kante', '棱周围的立体个数', 'Number of solids at the edge'), gap: L3('auseinanderziehen', '拉开', 'Pull apart'),
  names: {
    tet: L3('Tetraeder', '正四面体', 'tetrahedron'), cube: L3('Würfel', '正方体', 'cube'), oct: L3('Oktaeder', '正八面体', 'octahedron'), dod: L3('Dodekaeder', '正十二面体', 'dodecahedron'), ico: L3('Ikosaeder', '正二十面体', 'icosahedron'),
    tt: L3('Tetraederstumpf', '截角四面体', 'truncated tetrahedron'), tc: L3('Hexaederstumpf', '截角立方体', 'truncated cube'), co: L3('Kuboktaeder', '立方八面体', 'cuboctahedron'), to: L3('Oktaederstumpf', '截角八面体', 'truncated octahedron'),
    td: L3('Dodekaederstumpf', '截角十二面体', 'truncated dodecahedron'), id: L3('Ikosidodekaeder', '截半二十面体', 'icosidodecahedron'), ti: L3('Ikosaederstumpf', '截角二十面体', 'truncated icosahedron'),
    ssd: L3('kleines Sterndodekaeder', '小星形十二面体', 'small stellated dodecahedron'), gd: L3('großes Dodekaeder', '大十二面体', 'great dodecahedron'), gsd: L3('großes Sterndodekaeder', '大星形十二面体', 'great stellated dodecahedron'), gi: L3('großes Ikosaeder', '大二十面体', 'great icosahedron'),
    x: L3('abgeschnittener Körper', '截去顶点的立体', 'truncated solid')
  },
  gon: { 3: L3('Dreiecke', '三角形', 'triangles'), 4: L3('Quadrate', '正方形', 'squares'), 5: L3('Fünfecke', '五边形', 'pentagons'), 6: L3('Sechsecke', '六边形', 'hexagons'), 8: L3('Achtecke', '八边形', 'octagons'), 10: L3('Zehnecke', '十边形', 'decagons') },
  gon1: { 3: L3('Dreieck', '三角形', 'triangle'), 4: L3('Quadrat', '正方形', 'square'), 5: L3('Fünfeck', '五边形', 'pentagon'), 6: L3('Sechseck', '六边形', 'hexagon'), 8: L3('Achteck', '八边形', 'octagon'), 10: L3('Zehneck', '十边形', 'decagon') },
  roA: L3('{name}: {F} Flächen ({list}), {K} Kanten, {E} Ecken{r}', '{name}：{F} 个面（{list}），{K} 条棱，{E} 个顶点{r}', '{name}: {F} faces ({list}), {K} edges, {E} vertices{r}'),
  reg: L3(' · alle Flächen regelmäßig', ' · 所有面都是正多边形', ' · all faces regular'), nreg: L3(' · nicht alle Flächen regelmäßig', ' · 并非所有面都是正多边形', ' · not all faces regular'),
  roD: L3('{p}: {E} Ecken, {K} Kanten, {F} Flächen{d}', '{p}：{E} 个顶点，{K} 条棱，{F} 个面{d}', '{p}: {E} vertices, {K} edges, {F} faces{d}'),
  roD2: L3(' · dual dazu: {q} mit {E} Ecken, {K} Kanten, {F} Flächen', ' · 它的对偶：{q}，{E} 个顶点，{K} 条棱，{F} 个面', ' · its dual: {q} with {E} vertices, {K} edges, {F} faces'),
  cross: L3(' · die Kanten kreuzen sich senkrecht auf der Kantenkugel', ' · 棱在棱切球上垂直相交', ' · the edges cross at right angles on the midsphere'),
  roS: L3('{name}: {E} Ecken, {K} Kanten, {F} Flächen ({f}) · E − K + F = {chi}', '{name}：{E} 个顶点，{K} 条棱，{F} 个面（{f}）· E − K + F = {chi}', '{name}: {E} vertices, {K} edges, {F} faces ({f}) · V − E + F = {chi}'),
  pent: L3('Fünfecke', '五边形', 'pentagons'), star5: L3('Pentagramme', '五角星', 'pentagrams'), tri: L3('Dreiecke', '三角形', 'triangles'),
  roE: L3('{n} · {d}° = {s}°{r}', '{n} × {d}° = {s}°{r}', '{n} · {d}° = {s}°{r}'), roE2: L3('{a} = {s}°{r}', '{a} = {s}°{r}', '{a} = {s}°{r}'),
  fit: L3(' → passt genau, keine Lücke', ' → 正好合拢，没有缝隙', ' → fits exactly, no gap'), gapR: L3(' → Lücke von {g}°', ' → 留下 {g}° 的缝隙', ' → gap of {g}°'), overR: L3(' → {g}° zu viel, die Körper überlappen', ' → 多出 {g}°，立体相互重叠', ' → {g}° too much, the solids overlap'),
  roSt: L3('{name}: {c} Zellen, Flächenwinkel {w}{f}', '{name}：{c} 个单元，二面角 {w}{f}', '{name}: {c} cells, dihedral angles {w}{f}'), fills: L3(' · füllt den Raum lückenlos', ' · 无缝填满空间', ' · fills space without gaps'),
  dihT: L3('Flächenwinkel (Winkel zwischen zwei Nachbarflächen)', '二面角（相邻两个面之间的夹角）', 'Dihedral angle (angle between two neighbouring faces)'),
  tA: L3('Flächen des Körpers beim Abschneiden', '截顶过程中立体的面', 'Faces of the solid while cutting'), tD: L3('Ecken, Kanten und Flächen', '顶点、棱和面', 'Vertices, edges and faces'), tS: L3('Ecken, Kanten und Flächen', '顶点、棱和面', 'Vertices, edges and faces'), tE: L3('Winkel um die gemeinsame Kante', '围绕公共棱的角度', 'Angles around the common edge'),
  fromF: L3('aus den alten Flächen', '来自原来的面', 'from the old faces'), fromV: L3('aus den Ecken', '来自顶点', 'from the corners'),
  E: L3('Ecken', '顶点', 'vertices'), K: L3('Kanten', '棱', 'edges'), F: L3('Flächen', '面', 'faces'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- geometry engine ---------- */
const nrm = (x, y, z) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l]; };
const cyc = (a, b, c) => [[a, b, c], [b, c, a], [c, a, b]];
const signs3 = f => { const out = []; for (const s1 of [1, -1]) for (const s2 of [1, -1]) for (const s3 of [1, -1]) out.push(f(s1, s2, s3)); return out; };
const uniq = list => { const out = []; list.forEach(p => { if (!out.some(q => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 1e-9)) out.push(p); }); return out; };
const DIRS = {
  axes: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
  corners: signs3((a, b, c) => nrm(a, b, c)),
  tet: [nrm(1, 1, 1), nrm(1, -1, -1), nrm(-1, 1, -1), nrm(-1, -1, 1)],
  ico: uniq([].concat(...[[0, PHI, 1]].map(([a, b, c]) => [].concat(...cyc(a, b, c).map(([x, y, z]) => signs3((s1, s2, s3) => nrm(s1 * x, s2 * y, s3 * z))))))),
  dod: uniq(signs3((a, b, c) => nrm(a, b, c)).concat(...cyc(0, 1 / PHI, PHI).map(([x, y, z]) => signs3((s1, s2, s3) => nrm(s1 * x, s2 * y, s3 * z))))),
  rhomb: uniq([].concat(...[[1, 1, 0], [1, -1, 0]].map(([a, b, c]) => [].concat(...cyc(a, b, c).map(([x, y, z]) => [nrm(x, y, z), nrm(-x, -y, -z)])))))
};
DIRS.tetV = DIRS.tet.map(([x, y, z]) => [-x, -y, -z]);
export function polytope(planes) {   // planes: [{n:[x,y,z], d, fam}] → {verts, faces:[{idx, fam, n}]}
  const P = planes.length, verts = [];
  for (let i = 0; i < P; i++) for (let j = i + 1; j < P; j++) for (let k = j + 1; k < P; k++) {
    const a = planes[i].n, b = planes[j].n, c = planes[k].n;
    const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); if (Math.abs(det) < 1e-9) continue;
    const da = planes[i].d, db = planes[j].d, dc = planes[k].d;
    const x = (da * (b[1] * c[2] - b[2] * c[1]) - a[1] * (db * c[2] - b[2] * dc) + a[2] * (db * c[1] - b[1] * dc)) / det;
    const y = (a[0] * (db * c[2] - b[2] * dc) - da * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * dc - db * c[0])) / det;
    const z = (a[0] * (b[1] * dc - db * c[1]) - a[1] * (b[0] * dc - db * c[0]) + da * (b[0] * c[1] - b[1] * c[0])) / det;
    if (planes.every(p => p.n[0] * x + p.n[1] * y + p.n[2] * z <= p.d + 1e-7) && !verts.some(v => Math.hypot(v[0] - x, v[1] - y, v[2] - z) < 1e-6)) verts.push([x, y, z]);
  }
  const faces = [];
  planes.forEach(p => {
    const on = verts.map((v, i) => i).filter(i => Math.abs(p.n[0] * verts[i][0] + p.n[1] * verts[i][1] + p.n[2] * verts[i][2] - p.d) < 1e-6); if (on.length < 3) return;
    const c = [0, 1, 2].map(a => on.reduce((s, i) => s + verts[i][a], 0) / on.length), n = p.n;
    const u0 = [verts[on[0]][0] - c[0], verts[on[0]][1] - c[1], verts[on[0]][2] - c[2]], ul = Math.hypot(...u0), u = u0.map(x => x / ul), w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
    on.sort((i, j) => { const ang = q => { const d = [verts[q][0] - c[0], verts[q][1] - c[1], verts[q][2] - c[2]]; return Math.atan2(d[0] * w[0] + d[1] * w[1] + d[2] * w[2], d[0] * u[0] + d[1] * u[1] + d[2] * u[2]); }; return ang(i) - ang(j); });
    faces.push({ idx: on, fam: p.fam, n: p.n });
  });
  return { verts, faces };
}
export function edgesOf(poly) { const set = new Map(); poly.faces.forEach(f => f.idx.forEach((a, i) => { const b = f.idx[(i + 1) % f.idx.length], k = a < b ? a + ',' + b : b + ',' + a; set.set(k, [Math.min(a, b), Math.max(a, b)]); })); return [...set.values()]; }
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const FAMS = { tetra: { F: 'tet', V: 'tetV', aP: 60, aD: 60 }, cube: { F: 'axes', V: 'corners', aP: 90, aD: 60 }, dodeca: { F: 'ico', V: 'dod', aP: 108, aD: 60 } };
const famCache = {};
function famData(fam) {   // inradius r and circumradius R of P at midradius 1
  if (famCache[fam]) return famCache[fam];
  const f = FAMS[fam], P = polytope(DIRS[f.F].map(n => ({ n, d: 1, fam: 'F' }))), e = edgesOf(P)[0], m = P.verts[e[0]].map((x, i) => (x + P.verts[e[1]][i]) / 2), rm = Math.hypot(...m), R = Math.hypot(...P.verts[0]) / rm;
  return (famCache[fam] = { r: 1 / rm, R, tP: 1 / (1 + Math.sin(f.aP / 2 / DEG)), tD: 2 - 1 / (1 + Math.sin(f.aD / 2 / DEG)) });
}
export const archSpecial = fam => { const d = famData(fam); return [0, d.tP, 1, d.tD, 2]; };
const ARCHN = { tetra: ['tet', 'tt', 'oct', 'tt', 'tet'], cube: ['cube', 'tc', 'co', 'to', 'oct'], dodeca: ['dod', 'td', 'id', 'ti', 'ico'] };
export function archName(fam, t) { const sp = archSpecial(fam), i = sp.findIndex(s => Math.abs(s - t) < 1e-9); return i < 0 ? 'x' : ARCHN[fam][i]; }
const archCache = {};
export function archPoly(fam, t) {
  const key = fam + t; if (archCache[key]) return archCache[key];
  const f = FAMS[fam], d = famData(fam), RD = 1 / d.r;
  const dF = t <= 1 ? d.r : RD - (2 - t) * (RD - d.r), dV = t <= 1 ? d.R - t * (d.R - 1 / d.R) : 1 / d.R;
  const planes = DIRS[f.F].map(n => ({ n, d: dF, fam: 'F' })).concat(DIRS[f.V].map(n => ({ n, d: dV, fam: 'V' })));
  return (archCache[key] = polytope(planes));
}
export function faceStats(poly) {
  const ed = edgesOf(poly), L = ed.map(([a, b]) => dist(poly.verts[a], poly.verts[b])), Lm = Math.max(...L), cnt = {}; let reg = true;
  poly.faces.forEach(f => { const n = f.idx.length; cnt[n] = (cnt[n] || 0) + 1; const ls = f.idx.map((a, i) => dist(poly.verts[a], poly.verts[f.idx[(i + 1) % n]])); if (Math.max(...ls) - Math.min(...ls) > 1e-6 * Lm) reg = false; });
  if (Math.max(...L) - Math.min(...L) > 1e-6 * Lm) reg = false;
  return { E: poly.verts.length, K: ed.length, F: poly.faces.length, cnt, reg };
}
const PLAT = { tetra: ['tet', 'tetV'], cube: ['axes', 'corners'], octa: ['corners', 'axes'], dodeca: ['ico', 'dod'], icosa: ['dod', 'ico'] };
const DUALOF = { tetra: 'tetra', cube: 'octa', octa: 'cube', dodeca: 'icosa', icosa: 'dodeca' };
const platCache = {};
export function platonic(base) {   // midradius 1
  if (platCache[base]) return platCache[base];
  const P0 = polytope(DIRS[PLAT[base][0]].map(n => ({ n, d: 1, fam: 'F' }))), e = edgesOf(P0)[0], m = P0.verts[e[0]].map((x, i) => (x + P0.verts[e[1]][i]) / 2), s = 1 / Math.hypot(...m);
  const P = polytope(DIRS[PLAT[base][0]].map(n => ({ n, d: s, fam: 'F' })));
  return (platCache[base] = P);
}
export function dualPoly(base) { const D = platonic(DUALOF[base]); if (base !== 'tetra') return D; return { verts: D.verts.map(v => v.map(x => -x)), faces: D.faces.map(f => ({ idx: f.idx, fam: f.fam, n: f.n.map(x => -x) })) }; }
/* star polyhedra: vertices and face lists (star order) */
const starCache = {};
export function starPoly(base, k) {
  const key = base + k; if (starCache[key]) return starCache[key];
  const I = DIRS.ico, D = DIRS.dod, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const ring = (pts, axis, pick) => { const vals = [...new Set(pts.map(p => Math.round(dot(p, axis) * 1e6)))].sort((a, b) => b - a), lvl = vals[pick]; const on = pts.map((p, i) => i).filter(i => Math.round(dot(pts[i], axis) * 1e6) === lvl); const c = [0, 1, 2].map(a => on.reduce((s, i) => s + pts[i][a], 0) / on.length); const u = nrm(...[0, 1, 2].map(a => pts[on[0]][a] - c[a])), w = [axis[1] * u[2] - axis[2] * u[1], axis[2] * u[0] - axis[0] * u[2], axis[0] * u[1] - axis[1] * u[0]]; return on.sort((i, j) => { const an = q => { const d = [0, 1, 2].map(a => pts[q][a] - c[a]); return Math.atan2(dot(d, w), dot(d, u)); }; return an(i) - an(j); }); };
  const star = idx => idx.map((_, i) => idx[(2 * i) % idx.length]);
  let verts, faces, ftype;
  if (base === 'icosa' && k === 0) { const P = platonic('icosa'); verts = P.verts; faces = P.faces.map(f => f.idx); ftype = 'tri'; }
  else if (base === 'dodeca' && k === 0) { const P = platonic('dodeca'); verts = P.verts; faces = P.faces.map(f => f.idx); ftype = 'pent'; }
  else if (base === 'dodeca' && k === 1) { verts = I; faces = I.map(v => star(ring(I, v, 1))); ftype = 'star5'; }
  else if (base === 'dodeca' && k === 2) { verts = I; faces = I.map(v => ring(I, v, 1)); ftype = 'pent'; }
  else if (base === 'dodeca' && k === 3) { verts = D; faces = I.map(v => star(ring(D, v, 1))); ftype = 'star5'; }
  else { verts = I; faces = D.map(w => ring(I, w, 1)); ftype = 'tri'; }
  const ed = new Set(); faces.forEach(f => f.forEach((a, i) => { const b = f[(i + 1) % f.length]; ed.add(Math.min(a, b) + ',' + Math.max(a, b)); }));
  const s = 1 / Math.max(...verts.map(v => Math.hypot(...v)));
  return (starCache[key] = { verts: verts.map(v => v.map(x => x * s)), faces, E: verts.length, K: ed.size, F: faces.length, ftype });
}
export const STARN = { dodeca: ['dod', 'ssd', 'gd', 'gsd'], icosa: ['ico', 'gi'] };
/* space filling */
export const DIH = { cube: 90, tetra: Math.acos(1 / 3) * DEG, octa: 180 - Math.acos(1 / 3) * DEG, dodeca: 180 - Math.atan(2) * DEG, rhomb: 120 };
export function edgeSum(shape, n) { if (shape !== 'tetoct') return n * DIH[shape]; let s = 0; for (let i = 0; i < n; i++) s += i % 2 ? DIH.octa : DIH.tetra; return s; }
const FILLPL = { cube: () => DIRS.axes.map(n => ({ n, d: 1 })), tetra: () => DIRS.tet.map(n => ({ n, d: 1 })), octa: () => DIRS.corners.map(n => ({ n, d: 1 })), dodeca: () => DIRS.ico.map(n => ({ n, d: 1 })), rhomb: () => DIRS.rhomb.map(n => ({ n, d: Math.SQRT2 })),
  trunc: () => DIRS.axes.map(n => ({ n, d: 2 })).concat(DIRS.corners.map(n => ({ n, d: Math.sqrt(3) }))) };
const fillCache = {};
export function fillPoly(shape) { if (!fillCache[shape]) { const P = polytope(FILLPL[shape]().map(p => Object.assign({ fam: 'F' }, p))); const L = dist(...edgesOf(P)[0].map(i => P.verts[i])); fillCache[shape] = { verts: P.verts.map(v => v.map(x => x / L)), faces: P.faces }; } return fillCache[shape]; }   // edge length 1
export const STACK = {
  cube: () => { const out = []; for (let x = -1; x <= 1; x++) for (let y = 0; y <= 1; y++) for (let z = -1; z <= 1; z++) out.push([x, y, z]); return out.map(p => p.map(c => c * 2)); },   // cube half edge 1 → centres 2 apart (scaled below)
  rhomb: () => [[0, 0, 0]].concat(...[[2, 2, 0], [2, -2, 0]].map(([a, b, c]) => [].concat(...cyc(a, b, c).map(([x, y, z]) => [[x, y, z], [-x, -y, -z]])))),
  trunc: () => [[0, 0, 0]].concat(signs3((a, b, c) => [2 * a, 2 * b, 2 * c]), DIRS.axes.map(([x, y, z]) => [4 * x, 4 * y, 4 * z]))
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'arch', fam: 'cube', t: 0, base: 'cube', dual: false, size: 1, mid: false, k: 0, hl: false, view: 'edge', eshape: 'cube', n: 1, sshape: 'cube', gap: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; if (k === 'base' && st.mode === 'star') st.k = 0; }) });
    const sl = (k, min, max, step, fmt, snap) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { let x = Math.round(Math.round(v / step) * step * 1000) / 1000; if (snap) { const s = snap().find(q => Math.abs(q - x) < 0.02); if (s != null) x = s; } st[k] = x; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.fam = seg('fam', ['tetra', 'cube', 'dodeca'], v => T(STR.famO[v])); ctl.t = sl('t', 0, 2, 0.01, v => N(v, 2), () => archSpecial(st.fam));
    ctl.base = seg('base', ['tetra', 'cube', 'octa', 'dodeca', 'icosa'], v => T(STR.baseO[v])); ctl.dual = tg('dual'); ctl.size = sl('size', 0.6, 1.4, 0.1, v => N(v, 1)); ctl.mid = tg('mid');
    ctl.k = sl('k', 0, 3, 1, v => N(v, 0));
    ctl.hl = tg('hl'); ctl.view = seg('view', ['edge', 'stack'], v => T(STR.viewO[v]));
    ctl.eshape = seg('eshape', ['cube', 'tetra', 'tetoct', 'dodeca', 'rhomb'], v => T(STR.shapeO[v])); ctl.n = sl('n', 1, 6, 1, v => N(v, 0));
    ctl.sshape = seg('sshape', ['cube', 'rhomb', 'trunc'], v => T(STR.shapeO[v])); ctl.gap = sl('gap', 0, 1, 0.1, v => N(v, 1));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const baseCtl = () => { const star = st.mode === 'star'; ctl.base.el.querySelectorAll('button').forEach((b, i) => { b.style.display = star && i < 3 ? 'none' : ''; }); };
  const visible = () => ({ arch: ['fam', 't'], dual: ['base', 'dual', 'size', 'mid'], star: ['base', 'k', 'hl'], fill: st.view === 'edge' ? ['view', 'eshape', 'n'] : ['view', 'sshape', 'gap'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    if (M === 'star') { if (!['dodeca', 'icosa'].includes(st.base)) st.base = 'dodeca'; st.k = Math.min(st.k, st.base === 'icosa' ? 1 : 3); }
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    baseCtl(); const kIn = ctl.k.el.querySelector('input[type=range]'); if (kIn) kIn.max = st.base === 'icosa' ? 1 : 3;
    let ro = '';
    if (M === 'arch') {
      const nm = archName(st.fam, st.t); if (nm !== 'x') see(`a:${st.fam}:${nm}`);
      const fs = faceStats(archPoly(st.fam, st.t)), list = Object.keys(fs.cnt).sort((a, b) => a - b).map(n => fs.cnt[n] + ' ' + T(fs.cnt[n] === 1 ? STR.gon1[n] : STR.gon[n])).join(', ');
      ro = T(STR.roA).replace('{name}', T(STR.names[nm])).replace('{F}', fs.F).replace('{list}', list).replace('{K}', fs.K).replace('{E}', fs.E).replace('{r}', T(fs.reg ? STR.reg : STR.nreg));
    } else if (M === 'dual') {
      see(`d:${st.base}:${st.dual ? 1 : 0}:${st.size}`);
      const P = faceStats(platonic(st.base)), Q = faceStats(platonic(DUALOF[st.base]));
      ro = T(STR.roD).replace('{p}', T(STR.baseO[st.base])).replace('{E}', P.E).replace('{K}', P.K).replace('{F}', P.F).replace('{d}', st.dual ? T(STR.roD2).replace('{q}', T(STR.baseO[DUALOF[st.base]])).replace('{E}', Q.E).replace('{K}', Q.K).replace('{F}', Q.F) + (st.size === 1 ? T(STR.cross) : '') : '');
    } else if (M === 'star') {
      see(`k:${st.base}:${st.k}:${st.hl ? 1 : 0}`); const S = starPoly(st.base, st.k);
      ro = T(STR.roS).replace('{name}', T(STR.names[STARN[st.base][st.k]])).replace('{E}', S.E).replace('{K}', S.K).replace('{F}', S.F).replace('{f}', T(STR[S.ftype])).replace('{chi}', N(S.E - S.K + S.F, 0).replace('-', '−'));
    } else if (st.view === 'edge') {
      see(`e:${st.eshape}:${st.n}`); const s = edgeSum(st.eshape, st.n), g = 360 - s, r = Math.abs(g) < 0.05 ? T(STR.fit) : g > 0 ? T(STR.gapR).replace('{g}', N(g, 1)) : T(STR.overR).replace('{g}', N(-g, 1));
      if (st.eshape === 'tetoct') { const parts = []; for (let i = 0; i < st.n; i++) parts.push(N(i % 2 ? DIH.octa : DIH.tetra, 1) + '°'); ro = T(STR.roE2).replace('{a}', parts.join(' + ')).replace('{s}', N(s, 1)).replace('{r}', r); }
      else ro = T(STR.roE).replace('{n}', st.n).replace('{d}', N(DIH[st.eshape], 1)).replace('{s}', N(s, 1)).replace('{r}', r);
    } else {
      see(`s:${st.sshape}:${st.gap}`); const c = STACK[st.sshape]().length, w = { cube: '90°', rhomb: '120°', trunc: '109,5° / 125,3°' }[st.sshape];
      ro = T(STR.roSt).replace('{name}', T(STR.shapeO[st.sshape])).replace('{c}', c).replace('{w}', I18N.lang === 'de' ? w : w.replace(/,/g, '.')).replace('{f}', T(STR.fills));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const bars = (title, rows) => { s.txt(170, 13, title, 9.5, 'middle', 'var(--muted)', 600); const mx = Math.max(1, ...rows.map(r => r[1])); rows.forEach(([lab, v, col], i) => { const y = 30 + i * 26; s.txt(118, y + 12, lab, 9, 'end', 'var(--text)', 600); if (st.hide) return; s.el('rect', { x: 124, y: y + 2, width: Math.max(1, v / mx * 170), height: 15, style: `fill:${col}` }); s.txt(130 + v / mx * 170, y + 13, String(v), 9, 'start', 'var(--text)', 700); }); };
    if (M === 'arch') {
      const fs = faceStats(archPoly(st.fam, st.t)), P = archPoly(st.fam, st.t), cF = P.faces.filter(f => f.fam === 'F').length, cV = P.faces.filter(f => f.fam === 'V').length;
      bars(T(STR.tA), [[T(STR.fromF), cF, '#4f8fc8'], [T(STR.fromV), cV, '#e08a3c'], [T(STR.E), fs.E, '#8a8f99'], [T(STR.K), fs.K, '#5a5f69']]);
    } else if (M === 'dual') {
      const P = faceStats(platonic(st.base)), Q = faceStats(platonic(DUALOF[st.base]));
      s.txt(170, 13, T(STR.tD), 9.5, 'middle', 'var(--muted)', 600);
      [[T(STR.E), P.E, Q.E], [T(STR.K), P.K, Q.K], [T(STR.F), P.F, Q.F]].forEach(([lab, a, b], i) => { const y = 50 + i * 34; s.txt(100, y, lab, 9.5, 'end', 'var(--text)', 600); s.txt(160, y, String(a), 12, 'middle', '#4f8fc8', 700); if (st.dual && !st.hide) s.txt(250, y, String(b), 12, 'middle', '#e08a3c', 700); });
      s.txt(160, 28, T(STR.baseO[st.base]), 9, 'middle', '#4f8fc8', 700); if (st.dual && !st.hide) s.txt(250, 28, T(STR.baseO[DUALOF[st.base]]), 9, 'middle', '#e08a3c', 700);
    } else if (M === 'star') {
      const S = starPoly(st.base, st.k); bars(T(STR.tS), [[T(STR.E), S.E, '#8a8f99'], [T(STR.K), S.K, '#5a5f69'], [T(STR.F), S.F, '#4f8fc8']]);
    } else if (st.view === 'edge') {
      s.txt(170, 13, T(STR.tE), 9.5, 'middle', 'var(--muted)', 600); const cx = 170, cy = 95, R = 62;
      s.el('circle', { cx, cy, r: R, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 3' });
      let a = 0; for (let i = 0; i < st.n; i++) { const d = st.eshape === 'tetoct' ? (i % 2 ? DIH.octa : DIH.tetra) : DIH[st.eshape], a1 = a / DEG, a2 = (a + d) / DEG, big = d > 180 ? 1 : 0; const col = st.eshape === 'tetoct' && i % 2 ? '#e08a3c' : '#4f8fc8'; s.el('path', { d: `M${cx},${cy} L${cx + R * Math.cos(a1)},${cy - R * Math.sin(a1)} A${R},${R} 0 ${big} 0 ${cx + R * Math.cos(a2)},${cy - R * Math.sin(a2)} Z`, style: `fill:${col};fill-opacity:${0.35 + 0.15 * (i % 2)};stroke:var(--text);stroke-width:0.8` }); a += d; }
      if (a > 360.05) { const a1 = 0, a2 = (a - 360) / DEG; s.el('path', { d: `M${cx},${cy} L${cx + R * Math.cos(a1)},${cy - R * Math.sin(a1)} A${R},${R} 0 0 0 ${cx + R * Math.cos(a2)},${cy - R * Math.sin(a2)} Z`, style: 'fill:#c0392b;fill-opacity:0.6' }); }
    } else {
      s.txt(170, 13, T(STR.dihT), 9.5, 'middle', 'var(--muted)', 600);
      const rows = st.sshape === 'trunc' ? [['6 | 6', 109.47], ['6 | 4', 125.26]] : [[st.sshape === 'cube' ? '4 | 4' : '◇ | ◇', DIH[st.sshape]]];
      rows.forEach(([lab, d], i) => { const y = 44 + i * 30; s.txt(110, y + 11, lab, 9, 'end', 'var(--text)', 600); s.el('rect', { x: 116, y, width: d / 180 * 190, height: 15, style: 'fill:#4f8fc8' }); s.txt(122 + d / 180 * 190, y + 11, N(d, 1) + '°', 9, 'start', 'var(--text)', 700); });
      if (st.sshape === 'trunc') s.txt(170, 140, '125,3° + 125,3° + 109,5° = 360°'.replace(/,/g, I18N.lang === 'de' ? ',' : '.'), 9.5, 'middle', 'var(--text)', 700); else s.txt(170, 140, (st.sshape === 'cube' ? '4 · 90°' : '3 · 120°') + ' = 360°', 9.5, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'fam', 't', 'base', 'dual', 'size', 'mid', 'k', 'hl', 'view', 'eshape', 'n', 'sshape', 'gap'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if (st.mode === 'arch') { const q = archSpecial(st.fam).find(x => Math.abs(x - st.t) < 0.02); if (q != null) st.t = q; }
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const C0 = V(0, 0.95, 0), SC = 0.5;
const CAM = { arch: [V(1.3, 1.65, 2.3), V(0, 0.95, 0)], dual: [V(1.3, 1.65, 2.3), V(0, 0.95, 0)], star: [V(1.3, 1.65, 2.3), V(0, 0.95, 0)], edge: [V(1.0, 1.9, 2.5), V(0, 0.8, 0)], stack: [V(2.2, 2.4, 3.4), V(0, 0.9, 0)] };
const PAL = [0x4f8fc8, 0xe08a3c, 0x5aa469, 0xc0504d, 0x8e6bbf, 0xd8b43c];
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.arch[0], target: CAM.arch[1], fov: 34, minDistance: 0.6, maxDistance: 10, designAspect: 1.6, maxPolar: Math.PI });
  const { scene, camera, controls } = bench;
  const root = new THREE.Group(); scene.add(root);
  const meshMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.05, side: THREE.DoubleSide, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const meshMatT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: THREE.DoubleSide, flatShading: true, transparent: true, opacity: 0.35, depthWrite: false });
  const mainM = new THREE.Mesh(new THREE.BufferGeometry(), meshMat), ghostM = new THREE.Mesh(new THREE.BufferGeometry(), meshMatT); root.add(mainM, ghostM);
  const edgeL = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x1f2328 })); root.add(edgeL);
  const dualL = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xc0392b })); root.add(dualL);
  const dotGeo = new THREE.SphereGeometry(0.022, 12, 8), dotMat = new THREE.MeshStandardMaterial({ color: 0xc0392b }), dots = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(dotGeo, dotMat); m.visible = false; root.add(m); dots.push(m); }
  const midS = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), new THREE.MeshStandardMaterial({ color: 0x3fae5a, transparent: true, opacity: 0.55, depthWrite: false })); midS.renderOrder = -1; root.add(midS);
  const axisL = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xc0392b })); root.add(axisL);
  const setGeo = (mesh, tris) => { const pos = new Float32Array(tris.length * 9), col = new Float32Array(tris.length * 9); tris.forEach((t, i) => { for (let j = 0; j < 3; j++) { pos.set(t.p[j], i * 9 + j * 3); col.set(t.c, i * 9 + j * 3); } }); mesh.geometry.dispose(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); mesh.geometry = g; };
  const setSegs = (ln, pts) => { ln.geometry.dispose(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts.length ? pts.flat() : [0, 0, 0, 0, 0, 0]), 3)); ln.geometry = g; };
  const colOf = hex => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const xf = (p, s = SC, off = [0, 0, 0]) => [C0.x + (p[0] + off[0]) * s, C0.y + (p[1] + off[1]) * s, C0.z + (p[2] + off[2]) * s];
  const polyTris = (poly, colorFn, tf) => { const tris = []; poly.faces.forEach((f, fi) => { const c = colorFn(f, fi), q = f.idx.map(i => tf(poly.verts[i])); for (let i = 1; i < q.length - 1; i++) tris.push({ p: [q[0], q[i], q[i + 1]], c }); }); return tris; };
  const polyEdges = (poly, tf) => edgesOf(poly).map(([a, b]) => [...tf(poly.verts[a]), ...tf(poly.verts[b])]);
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode === 'fill' ? st.view : st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.fam, st.t, st.base, st.dual, st.size, st.mid, st.k, st.hl, st.eshape, st.n, st.sshape, st.gap, st.hide]); if (key === k0) return; k0 = key;
    dots.forEach(d => { d.visible = false; }); midS.visible = false; setSegs(dualL, []); axisL.visible = false; setGeo(ghostM, []);
    if (M === 'arch') {
      const P = archPoly(st.fam, st.t), cF = colOf(0x4f8fc8), cV = colOf(0xe08a3c), s = SC * 0.95;
      setGeo(mainM, polyTris(P, f => f.fam === 'F' ? cF : cV, v => xf(v, s))); setSegs(edgeL, polyEdges(P, v => xf(v, s)));
    } else if (M === 'dual') {
      const P = platonic(st.base), s = SC * 0.8, cP = colOf(0x4f8fc8);
      setGeo(mainM, []); setGeo(ghostM, polyTris(P, () => cP, v => xf(v, s))); setSegs(edgeL, polyEdges(P, v => xf(v, s)));
      if (st.dual && !st.hide) { const D = dualPoly(st.base); setSegs(dualL, polyEdges(D, v => xf(v.map(x => x * st.size), s))); D.verts.forEach((v, i) => { if (dots[i]) { dots[i].visible = true; dots[i].position.set(...xf(v.map(x => x * st.size), s)); } }); }
      midS.visible = st.mid && !st.hide; meshMatT.opacity = midS.visible ? 0.12 : 0.35; midS.scale.setScalar(s); midS.position.copy(C0);
    } else if (M === 'star') {
      meshMatT.opacity = 0.35;
      const S = starPoly(st.base, st.k), s = SC * 1.25, tf = v => xf(v, s), trisMain = [], trisGhost = [];
      S.faces.forEach((f, fi) => { const pal = colOf(PAL[fi % 6]), q = f.map(i => tf(S.verts[i])), c = [0, 1, 2].map(a => q.reduce((t, p) => t + p[a], 0) / q.length); const list = st.hl && fi !== 0 ? trisGhost : trisMain; const col = st.hl ? (fi === 0 ? colOf(0xd8402a) : colOf(0xb8bcc4)) : pal; for (let i = 0; i < q.length; i++) list.push({ p: [c, q[i], q[(i + 1) % q.length]], c: col }); });
      setGeo(mainM, trisMain); setGeo(ghostM, trisGhost);
      const segs = []; S.faces.forEach((f, fi) => { if (st.hl && fi !== 0) return; f.forEach((a, i) => segs.push([...tf(S.verts[a]), ...tf(S.verts[f[(i + 1) % f.length]])])); }); setSegs(edgeL, segs);
    } else if (M === 'edge') {
      const tris = [], segs = [], shapes = st.eshape === 'tetoct' ? ['tetra', 'octa'] : [st.eshape];
      let ang = 0; const s = st.eshape === 'dodeca' ? 0.42 : 0.62;
      for (let i = 0; i < st.n; i++) {
        const sh = shapes[i % shapes.length], P = fillPoly(sh), ed = edgesOf(P)[0], A = P.verts[ed[0]], B = P.verts[ed[1]], fs = P.faces.filter(f => f.idx.includes(ed[0]) && f.idx.includes(ed[1]));
        const u = nrm(...[0, 1, 2].map(a => B[a] - A[a])), M0 = [0, 1, 2].map(a => (A[a] + B[a]) / 2);
        const inPlane = f => { const c = [0, 1, 2].map(a => f.idx.reduce((t, j) => t + P.verts[j][a], 0) / f.idx.length), d = c.map((x, a) => x - M0[a]), dp = d[0] * u[0] + d[1] * u[1] + d[2] * u[2]; return nrm(...d.map((x, a) => x - dp * u[a])); };
        let w1 = inPlane(fs[0]), w2 = inPlane(fs[1]); const cr = [u[1] * w1[2] - u[2] * w1[1], u[2] * w1[0] - u[0] * w1[2], u[0] * w1[1] - u[1] * w1[0]]; if (cr[0] * w2[0] + cr[1] * w2[1] + cr[2] * w2[2] < 0) [w1, w2] = [w2, w1];
        const w3 = [u[1] * w1[2] - u[2] * w1[1], u[2] * w1[0] - u[0] * w1[2], u[0] * w1[1] - u[1] * w1[0]];   // local frame (w1, u, w3): w1 → x, u → y, w3 → −z rotated by ang
        const ca = Math.cos(ang / DEG), sa = Math.sin(ang / DEG);
        const tf = v => { const d = v.map((x, a) => x - M0[a]), x = d[0] * w1[0] + d[1] * w1[1] + d[2] * w1[2], y = d[0] * u[0] + d[1] * u[1] + d[2] * u[2], z = d[0] * w3[0] + d[1] * w3[1] + d[2] * w3[2]; return [C0.x + s * (x * ca - z * sa), C0.y - 0.15 + s * y, C0.z - s * (x * sa + z * ca)]; };
        const col = colOf(sh === 'octa' ? 0xe08a3c : PAL[[0, 2, 5][i % 3] % 6]); tris.push(...polyTris(P, () => col, tf)); segs.push(...polyEdges(P, tf));
        ang += DIH[sh];
      }
      setGeo(mainM, tris); setSegs(edgeL, segs);
      axisL.visible = true; axisL.geometry.dispose(); axisL.geometry = new THREE.BufferGeometry().setFromPoints([V(C0.x, C0.y - 0.15 - 0.9 * s, C0.z), V(C0.x, C0.y - 0.15 + 0.9 * s, C0.z)]);
    } else {
      const P = fillPoly(st.sshape), cen = STACK[st.sshape](), Lu = { cube: 2, rhomb: Math.sqrt(3), trunc: Math.SQRT2 }[st.sshape], s = { cube: 0.34, rhomb: 0.2, trunc: 0.16 }[st.sshape], tris = [], segs = [];   // lattice units → edge length 1
      cen.forEach((c, i) => { const off = c.map(x => x / Lu * (1 + st.gap)), tf = v => [C0.x + s * (v[0] + off[0]), C0.y + s * (v[1] + off[1]), C0.z + s * (v[2] + off[2])]; const col = colOf(PAL[i % 6]); tris.push(...polyTris(P, () => col, tf)); segs.push(...polyEdges(P, tf)); });
      setGeo(mainM, tris); setSegs(edgeL, segs);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.poly3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
