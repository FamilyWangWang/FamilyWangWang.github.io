/* Atombau und Bindung – Feststoffstrukturen / 固体结构 / solid structures (ES module).
   mode 'carbon': form 'diamond' (cubic diamond, C–C 154 pm), 'graphite' (three hexagonal layers, ABA stacking, C–C 142 pm,
       layer distance 335 pm), 'c60' (truncated icosahedron: 60 atoms, 12 pentagons, 20 hexagons). nb marks one atom and
       its bond partners.
   mode 'silicate': sil 'island' (isolated [SiO₄]⁴⁻), 'chain' (single chain, 2 shared corners, [SiO₃]²⁻), 'sheet'
       (hexagonal sheet, 3 shared corners, [Si₂O₅]²⁻), 'frame' (all 4 corners shared, SiO₂; idealised cristobalite
       framework with straight Si–O–Si). poly: tetrahedra as polyhedra instead of ball-and-stick. Bridging O dark red,
       terminal O light red.
   mode 'ice': state 'ice' (ice Ih: O on the hexagonal (wurtzite-type) lattice, O···O 276 pm, H by the ice rules) or
       'water' (random liquid snapshot, 9 % more molecules in the same volume); hb shows hydrogen bonds; nb marks one
       molecule and its neighbours.
   mode 'ratio': cation in the middle of cn = 4 (tetrahedron), 6 (octahedron) or 8 (cube) anions; q = r⁺/r⁻ (0.20 … 1.00).
       Centre distance d = max(r⁺ + r⁻, 2r⁻/k), k = edge/circumradius (√(8/3), √2, 2/√3). If r⁺ + r⁻ < 2r⁻/k the anions
       touch each other and the cation rattles (critical q = 0.225, 0.414, 0.732).
   apply(cfg) keys: mode, form, nb, sil, poly, state, hb, cn, q, hide, reset, locked (any control key)
   seen: 'c:<form>', 'cn:<form>' (nb on) · 's:<sil>', 'p:<sil>' (poly on) · 'w:<state>', 'hb:<state>', 'nb:<state>'
         · 'r:<cn>:<q>:<ok|rattle>'.
   Registers window.Sims.solid3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { rod } from '../../../mathe/vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  form: L3('Form', '形态', 'Form'), diamond: L3('Diamant', '金刚石', 'Diamond'), graphite: L3('Graphit', '石墨', 'Graphite'), c60: L3('Fulleren C₆₀', '富勒烯 C₆₀', 'Fullerene C₆₀'),
  nb: L3('Nachbarn markieren', '标出相邻原子', 'Mark neighbours'),
  sil: L3('Silicat', '硅酸盐', 'Silicate'), island: L3('Insel', '岛状', 'Island'), chain: L3('Kette', '链状', 'Chain'), sheet: L3('Schicht', '层状', 'Sheet'), frame: L3('Gerüst', '架状', 'Framework'),
  poly: L3('Tetraeder zeigen', '显示四面体', 'Show tetrahedra'),
  state: L3('Zustand', '状态', 'State'), ice: L3('Eis (0 °C)', '冰（0 °C）', 'Ice (0 °C)'), water: L3('Wasser (0 °C)', '水（0 °C）', 'Water (0 °C)'),
  hb: L3('Wasserstoffbrücken', '氢键', 'Hydrogen bonds'),
  cn: L3('Koordinationszahl', '配位数', 'Coordination number'), q: L3('Radienverhältnis r⁺/r⁻', '半径比 r⁺/r⁻', 'Radius ratio r⁺/r⁻'),
  roDia: L3('Diamant: Jedes C-Atom ist an 4 Nachbarn gebunden (Tetraeder, sp³, C–C 154 pm). Ein lückenloses räumliches Netz aus Elektronenpaarbindungen: extrem hart; alle Elektronen sind in Bindungen festgelegt, daher leitet Diamant keinen Strom.',
    '金刚石：每个 C 原子与 4 个相邻原子成键（正四面体，sp³，C–C 154 pm）。共价键构成连续不断的空间网络：极硬；所有电子都固定在键中，所以金刚石不导电。',
    'Diamond: every C atom is bonded to 4 neighbours (tetrahedron, sp³, C–C 154 pm). An unbroken 3D network of covalent bonds: extremely hard; all electrons are fixed in bonds, so diamond does not conduct electricity.'),
  roGra: L3('Graphit: Jedes C-Atom bindet 3 Nachbarn in einer ebenen Sechseckschicht (sp², C–C 142 pm). Das vierte Valenzelektron ist über die ganze Schicht verteilt (delokalisiert): Graphit leitet Strom entlang der Schichten. Zwischen den Schichten (Abstand 335 pm) wirken nur schwache Kräfte: Die Schichten gleiten, Graphit ist weich.',
    '石墨：每个 C 原子在一个平面六边形层中与 3 个相邻原子成键（sp²，C–C 142 pm）。第四个价电子分布在整个层上（离域）：石墨能沿层导电。层与层之间（间距 335 pm）只有微弱的作用力：层会滑动，石墨很软。',
    'Graphite: every C atom bonds to 3 neighbours in a flat hexagonal layer (sp², C–C 142 pm). The fourth valence electron is spread over the whole layer (delocalised): graphite conducts electricity along the layers. Between the layers (335 pm apart) only weak forces act: the layers slide, graphite is soft.'),
  roC60: L3('Fulleren C₆₀: ein kugelförmiges Molekül aus 60 C-Atomen, aufgebaut aus 12 Fünfecken und 20 Sechsecken wie ein Fußball. Jedes C-Atom hat 3 Bindungspartner.',
    '富勒烯 C₆₀：由 60 个 C 原子构成的球形分子，像足球一样由 12 个五边形和 20 个六边形组成。每个 C 原子有 3 个成键伙伴。',
    'Fullerene C₆₀: a ball-shaped molecule of 60 C atoms, built from 12 pentagons and 20 hexagons like a football. Every C atom has 3 bond partners.'),
  roNb: L3(' Markiert: ein Atom (rot) und seine {n} Bindungspartner (gelb).', '已标出：一个原子（红色）及其 {n} 个成键伙伴（黄色）。', ' Marked: one atom (red) and its {n} bond partners (yellow).'),
  roSil: L3('{name}: Jedes SiO₄-Tetraeder teilt {n} Ecken mit Nachbartetraedern. Ein geteiltes O-Atom zählt für jedes Tetraeder nur halb: 4 − {n} · ½ = {o} O je Si. Baueinheit {u}, z. B. {ex}.',
    '{name}：每个 SiO₄ 四面体与相邻四面体共用 {n} 个顶点。共用的 O 原子对每个四面体只算一半：每个 Si 对应 4 − {n} × ½ = {o} 个 O。结构单元 {u}，例如{ex}。',
    '{name}: every SiO₄ tetrahedron shares {n} corners with neighbouring tetrahedra. A shared O atom counts only half for each tetrahedron: 4 − {n} · ½ = {o} O per Si. Unit {u}, e.g. {ex}.'),
  exI: L3('Olivin (Mg,Fe)₂SiO₄', '橄榄石 (Mg,Fe)₂SiO₄', 'olivine (Mg,Fe)₂SiO₄'), exC: L3('Pyroxene wie Enstatit MgSiO₃', '辉石，如顽火辉石 MgSiO₃', 'pyroxenes such as enstatite MgSiO₃'),
  exS: L3('Glimmer, Talk, Tonminerale', '云母、滑石、黏土矿物', 'mica, talc, clay minerals'), exF: L3('Quarz SiO₂ (gezeigt: das einfachere Cristobalit-Gerüst)', '石英 SiO₂（图中为更简单的方石英骨架）', 'quartz SiO₂ (shown: the simpler cristobalite framework)'),
  roIce: L3('Eis: Jedes O-Atom hat genau 4 Nachbarn im Tetraeder: zu zweien gehören seine eigenen H-Atome, zu zweien Wasserstoffbrücken der Nachbarn. Dieses starre Netz lässt sechseckige Kanäle frei. Dichte 0,92 g/cm³.',
    '冰：每个 O 原子恰好有 4 个呈四面体排列的相邻分子：其中两个通过它自己的 H 原子相连，另外两个通过相邻分子的氢键相连。这种刚性网络留下了六边形的空隙通道。密度 0.92 g/cm³。',
    'Ice: every O atom has exactly 4 neighbours in a tetrahedron: two via its own H atoms, two via hydrogen bonds from the neighbours. This rigid network leaves hexagonal channels open. Density 0.92 g/cm³.'),
  roWat: L3('Wasser: Die Wasserstoffbrücken brechen ständig und bilden sich neu. Das offene Netz fällt teilweise zusammen, die Moleküle rücken in die Lücken: Im selben Volumen finden etwa 9 % mehr Moleküle Platz. Dichte 1,00 g/cm³.',
    '水：氢键不断断裂又重新形成。开放的网络部分塌陷，分子挤进空隙：同样体积中能多容纳约 9 % 的分子。密度 1.00 g/cm³。',
    'Water: the hydrogen bonds keep breaking and re-forming. The open network partly collapses and molecules move into the gaps: about 9 % more molecules fit into the same volume. Density 1.00 g/cm³.'),
  roOk: L3('r⁺/r⁻ = {q} ≥ {c}: Das Kation berührt alle {cn} Anionen, die Anordnung ist stabil.', 'r⁺/r⁻ = {q} ≥ {c}：阳离子与全部 {cn} 个阴离子接触，这种排列是稳定的。', 'r⁺/r⁻ = {q} ≥ {c}: the cation touches all {cn} anions, the arrangement is stable.'),
  roRat: L3('r⁺/r⁻ = {q} < {c}: Die Anionen berühren sich gegenseitig, das Kation ist zu klein und „klappert“ in der Lücke: instabil.', 'r⁺/r⁻ = {q} < {c}：阴离子彼此接触，阳离子太小，在空隙中“晃动”：不稳定。', 'r⁺/r⁻ = {q} < {c}: the anions touch each other, the cation is too small and "rattles" in the gap: unstable.'),
  roFav: L3(' Faustregel: Bei diesem Radienverhältnis ist KZ {f} am günstigsten.', '经验规则：在这个半径比下，配位数 {f} 最有利。', ' Rule of thumb: at this radius ratio CN {f} is the most favourable.'),
  fav3: L3('≤ 3', '≤ 3', '≤ 3'), kz: L3('KZ', '配位数', 'CN'),
  tNb: L3('Nachbarn je C', '每个 C 的相邻原子数', 'Neighbours per C'), tHy: L3('Hybridisierung', '杂化', 'Hybridisation'), tCC: L3('C–C-Abstand', 'C–C 距离', 'C–C distance'), tEl: L3('leitet Strom', '导电', 'Conducts'),
  yes: L3('ja (Schicht)', '是（沿层）', 'yes (layer)'), no: L3('nein', '否', 'no'), hardly: L3('kaum', '几乎不', 'hardly'),
  tTyp: L3('Typ', '类型', 'Type'), tSh: L3('geteilte Ecken', '共用顶点', 'shared corners'), tU: L3('Einheit', '单元', 'Unit'), tSiO: L3('Si : O', 'Si : O', 'Si : O'),
  dens: L3('Dichte bei 0 °C in g/cm³', '0 °C 时的密度（g/cm³）', 'Density at 0 °C in g/cm³'),
  rule: L3('Faustregel: günstigste Koordinationszahl', '经验规则：最有利的配位数', 'Rule of thumb: most favourable coordination number'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Übersicht', '概览', 'Overview')
};
const num = (v, d) => I18N.num(v, d);

/* ---------- geometry (Å) ---------- */
const PHI = (1 + Math.sqrt(5)) / 2;
function bondsOf(P, dmin, dmax) { const B = []; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]); if (d > dmin && d < dmax) B.push([i, j]); } return B; }
export function carbon(form) {
  let P = [];
  if (form === 'diamond') {
    const a = 3.567, F = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]];
    for (let i = -2; i <= 1; i++) for (let j = -2; j <= 1; j++) for (let k = -2; k <= 1; k++) F.forEach(f => [[0, 0, 0], [.25, .25, .25]].forEach(b => {
      const p = [(i + f[0] + b[0]) * a, (j + f[1] + b[1]) * a, (k + f[2] + b[2]) * a]; if (Math.hypot(...p) < 4.7) P.push(p); }));
  } else if (form === 'graphite') {
    const a1 = [2.46, 0], a2 = [1.23, 2.1304], b = [1.23, 0.7101];
    [-1, 0, 1].forEach(L => { const sh = L === 0 ? [0, 0] : b;
      for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) [[0, 0], b].forEach(c => { const x = i * a1[0] + j * a2[0] + c[0] + sh[0], z = i * a1[1] + j * a2[1] + c[1] + sh[1]; if (Math.hypot(x, z) < 5.0) P.push([x, L * 3.35, z]); }); });
  } else {
    const ev = ([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]], S = 0.71;
    const base = [[0, 1, 3 * PHI], [1, 2 + PHI, 2 * PHI], [PHI, 2, 2 * PHI + 1]];
    base.forEach(v => { for (let m = 0; m < 8; m++) { const s = [m & 1 ? -1 : 1, m & 2 ? -1 : 1, m & 4 ? -1 : 1], w = v.map((x, i) => x * s[i]);
      ev(w).forEach(p => { if (!P.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) P.push(p); }); } });
    P = P.map(p => p.map(x => x * S));
  }
  let B = bondsOf(P, 0.5, form === 'diamond' ? 1.7 : form === 'graphite' ? 1.55 : 1.6);
  if (form === 'graphite') { const d0 = P.map(() => 0); B.forEach(([i, j]) => { d0[i]++; d0[j]++; }); P = P.filter((_, i) => d0[i] > 1); B = bondsOf(P, 0.5, 1.55); }
  const deg = P.map(() => 0); B.forEach(([i, j]) => { deg[i]++; deg[j]++; });
  let c = 0, best = 1e9; P.forEach((p, i) => { const d = Math.hypot(...p); if (d < best) { best = d; c = i; } });
  return { P, B, deg, c };
}
/* tetrahedron directions: apex up, basal at azimuths az, az + 120°, az + 240° (y up) */
const ST = Math.sqrt(8) / 3;
const tet = az => [[0, 1, 0], ...[0, 1, 2].map(k => { const t = az + k * 2 * Math.PI / 3; return [ST * Math.cos(t), -1 / 3, ST * Math.sin(t)]; })];
const SIO = 1.62;
export function silicate(sil) {
  const Si = [], dirs = [];
  const add = (p, D) => { Si.push(p); dirs.push(D); };
  const Lh = 2 * ST * SIO;
  if (sil === 'island') {
    [[-2.9, -2.9, 0.4], [2.9, -2.9, 1.3], [-2.9, 2.9, 2.2], [2.9, 2.9, 0.9]].forEach(([x, z, az]) => add([x, 0, z], tet(az)));
  } else if (sil === 'chain') {
    const rot = -Math.PI / 6; let p = [0, 0, 0];
    const pts = []; for (let i = 0; i < 6; i++) { pts.push(p.slice()); const t = (i % 2 ? Math.PI / 3 : 0) + rot; p = [p[0] + Lh * Math.cos(t), 0, p[2] + Lh * Math.sin(t)]; }
    const cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cz = pts.reduce((s, q) => s + q[2], 0) / pts.length;
    pts.forEach((q, i) => add([q[0] - cx, 0, q[2] - cz], tet((i % 2 ? Math.PI / 3 : 0) + rot)));
  } else if (sil === 'sheet') {
    const a1 = [1.5 * Lh, Math.sqrt(3) / 2 * Lh], a2 = [1.5 * Lh, -Math.sqrt(3) / 2 * Lh];
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
      const A = [i * a1[0] + j * a2[0] - Lh / 2, 0, i * a1[1] + j * a2[1]], B = [A[0] + Lh, 0, A[2]];
      if (Math.hypot(A[0], A[2]) < 8.2) add(A, tet(0)); if (Math.hypot(B[0], B[2]) < 8.2) add(B, tet(Math.PI / 3));
    }
  } else {
    const t = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3)));
    const a = 4 * 2 * SIO / Math.sqrt(3), F = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]];
    // rotate so that one tetrahedron direction points up: [1,1,1] → y
    const ax = [1, 1, 1].map(x => x / Math.sqrt(3)), up = [0, 1, 0];
    const q = new THREE.Quaternion().setFromUnitVectors(V(...ax), V(...up)), R = p => { const v = V(...p).applyQuaternion(q); return [v.x, v.y, v.z]; };
    for (let i = -2; i <= 1; i++) for (let j = -2; j <= 1; j++) for (let k = -2; k <= 1; k++) F.forEach(f => [0, 1].forEach(s => {
      const p = [(i + f[0]) * a + s * 2 * SIO * t[0][0], (j + f[1]) * a + s * 2 * SIO * t[0][1], (k + f[2]) * a + s * 2 * SIO * t[0][2]];
      const r = R(p); if (Math.hypot(r[0], r[1] * 1.3, r[2]) < 6.8) { Si.push(r); dirs.push((s ? t.map(v => v.map(x => -x)) : t).map(R)); }
    }));
  }
  // O atoms (deduplicated) and which Si they belong to
  const O = [], own = [];
  Si.forEach((p, i) => dirs[i].forEach(d => {
    const o = p.map((x, k) => x + SIO * d[k]); const j = O.findIndex(q => Math.hypot(q[0] - o[0], q[1] - o[1], q[2] - o[2]) < 0.05);
    if (j < 0) { O.push(o); own.push([i]); } else own[j].push(i);
  }));
  // centre the cluster vertically
  const ym = (Math.min(...O.map(o => o[1])) + Math.max(...O.map(o => o[1]))) / 2;
  Si.forEach(p => { p[1] -= ym; }); O.forEach(o => { o[1] -= ym; });
  return { Si, O, own };
}
export const SIL = { island: { n: 0, o: '4', u: '[SiO₄]⁴⁻', ex: 'exI', r: '1 : 4' }, chain: { n: 2, o: '3', u: '[SiO₃]²⁻', ex: 'exC', r: '1 : 3' }, sheet: { n: 3, o: '2,5', u: '[Si₂O₅]²⁻', ex: 'exS', r: '1 : 2,5' }, frame: { n: 4, o: '2', u: 'SiO₂', ex: 'exF', r: '1 : 2' } };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const OO = 2.76, RAD = 8.2, HY = 4.6;
export function iceIh() {
  const c = OO * 8 / 3, a = c / Math.sqrt(8 / 3);
  const basis = [[1 / 3, 2 / 3, 0], [2 / 3, 1 / 3, 0.5], [1 / 3, 2 / 3, 3 / 8], [2 / 3, 1 / 3, 7 / 8]];
  const big = [];
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) for (let k = -2; k <= 1; k++) basis.forEach(b => {
    const u = i + b[0], v = j + b[1], w = k + b[2]; big.push([(u - v / 2) * a, w * c, v * Math.sqrt(3) / 2 * a]); });
  const cy = c * 3 / 16;   // centre between layers
  const inC = p => Math.hypot(p[0], p[2]) < RAD && Math.abs(p[1] - cy) < HY;
  const P = big.filter(inC).map(p => [p[0], p[1] - cy, p[2]]);
  const B = bondsOf(P, 2, 3.0);
  // neighbour directions in the infinite lattice (to place dangling H at the surface)
  const ndirs = P.map(p => { const q = [p[0], p[1] + cy, p[2]]; return big.filter(r => { const d = Math.hypot(r[0] - q[0], r[1] - q[1], r[2] - q[2]); return d > 2 && d < 3; }).map(r => [r[0] - q[0], r[1] - q[1], r[2] - q[2]].map(x => x / OO)); });
  // ice rules: orient the bonds as an Euler orientation (in = out at every 4-fold vertex), H sits at the tail
  const n = P.length, adj = Array.from({ length: n + 1 }, () => []), E = B.map(([i, j]) => ({ i, j, used: false, from: -1 }));
  E.forEach((e, k) => { adj[e.i].push(k); adj[e.j].push(k); });
  P.forEach((_, i) => { if (adj[i].length % 2) { const k = E.length; E.push({ i, j: n, used: false, from: -1, virt: true }); adj[i].push(k); adj[n].push(k); } });
  const ptr = adj.map(() => 0);
  for (let s = 0; s <= n; s++) {
    // Hierholzer walk from s while it has unused edges
    while (true) {
      let v = s, moved = false;
      while (true) {
        while (ptr[v] < adj[v].length && E[adj[v][ptr[v]]].used) ptr[v]++;
        if (ptr[v] >= adj[v].length) break;
        const e = E[adj[v][ptr[v]]]; e.used = true; e.from = v; v = e.i === v ? e.j : e.i; moved = true;
      }
      if (!moved) break;
    }
  }
  const H = [], HB = [];    // H: [owner O, direction]; HB: [H index, acceptor O]
  const owned = P.map(() => []);
  E.forEach(e => { if (e.virt) return; const to = e.from === e.i ? e.j : e.i; const d = P[to].map((x, k) => (x - P[e.from][k]) / OO); owned[e.from].push(d); HB.push([H.length, to]); H.push([e.from, d]); });
  P.forEach((p, i) => {
    const have = owned[i]; if (have.length >= 2) return;
    const nbr = B.filter(([x, y]) => x === i || y === i).map(([x, y]) => { const o = x === i ? y : x; return P[o].map((v, k) => (v - p[k]) / OO); });
    const miss = ndirs[i].filter(d => !nbr.some(b => b[0] * d[0] + b[1] * d[1] + b[2] * d[2] > 0.95));
    for (const d of miss) { if (owned[i].length >= 2) break; owned[i].push(d); H.push([i, d]); }
  });
  return { P, B, H, HB };
}
export function liquid(nIce) {
  const R = rng(7), P = [], N = Math.round(nIce * 1.09);
  let tries = 0;
  while (P.length < N && tries < 200000) { tries++;
    const r = RAD * Math.sqrt(R()), t = R() * 2 * Math.PI, p = [r * Math.cos(t), (R() * 2 - 1) * HY, r * Math.sin(t)];
    if (P.every(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) > 2.62)) P.push(p); }
  // orient each molecule: first H toward a random near neighbour (if any) to make some H-bonds, second at 104.5°
  const H = [], HB = [];
  P.forEach((p, i) => {
    const near = P.map((q, j) => [j, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])]).filter(([j, d]) => j !== i && d < 3.2).sort((x, y) => x[1] - y[1]);
    const pick = near.map(x => [x[0], R()]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
    let d1;
    if (pick.length) { const q = P[pick[0]]; d1 = q.map((x, k) => x - p[k]); } else d1 = [R() - .5, R() - .5, R() - .5];
    const l1 = Math.hypot(...d1); d1 = d1.map(x => x / l1);
    let w = pick.length > 1 ? P[pick[1]].map((x, k) => x - p[k]) : [R() - .5, R() - .5, R() - .5]; const dd = w[0] * d1[0] + w[1] * d1[1] + w[2] * d1[2]; w = w.map((x, k) => x - dd * d1[k]); const lw = Math.hypot(...w); w = w.map(x => x / lw);
    const ang = 104.5 * Math.PI / 180, d2 = d1.map((x, k) => Math.cos(ang) * x + Math.sin(ang) * w[k]);
    [d1, d2].forEach(d => {
      const h = p.map((x, k) => x + 0.96 * d[k]);
      let best = -1, bd = 2.3; P.forEach((q, j) => { if (j === i) return; const v = q.map((x, k) => x - h[k]), l = Math.hypot(...v); if (l < bd && (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) / l > 0.85) { bd = l; best = j; } });
      if (best >= 0) HB.push([H.length, best]);
      H.push([i, d]);
    });
  });
  return { P, B: [], H, HB };
}
const KS = { 4: Math.sqrt(8 / 3), 6: Math.SQRT2, 8: 2 / Math.sqrt(3) };
export const CRIT = { 4: 0.225, 6: 0.414, 8: 0.732 };
export const favCN = q => q >= 0.732 ? 8 : q >= 0.414 ? 6 : q >= 0.225 ? 4 : 3;
export function ratioGeo(cn, q) { const R = 1.81, r = q * R, d = Math.max(R + r, 2 * R / KS[cn]); return { R, r, d, gap: d - R - r, ok: R + r >= 2 * R / KS[cn] - 1e-9 }; }
const CNDIR = {
  4: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]],
  6: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
  8: [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]]
};

/* ---------- flat part ---------- */
function makeFlat(init) {
  const st = Object.assign({ mode: 'carbon', form: 'diamond', nb: false, sil: 'island', poly: true, state: 'ice', hb: true, cn: 6, q: 0.56, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const seg = (k, opts, lab) => { ctl[k] = Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab ? lab(v) : T(STR[v]) })), onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } }); };
  const tog = k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } }); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    seg('form', ['diamond', 'graphite', 'c60']); tog('nb'); seg('sil', ['island', 'chain', 'sheet', 'frame']); tog('poly'); seg('state', ['ice', 'water']); tog('hb');
    seg('cn', [4, 6, 8], v => String(v));
    ctl.q = Controls.slider({ label: () => T(STR.q), min: 0.2, max: 1, step: 0.02, value: st.q, format: v => num(v, 2), onChange: v => { if (locked('q')) return; st.q = Math.round(v * 50) / 50; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.form.el, ctl.sil.el, ctl.state.el, ctl.cn.el, ctl.q.el, ctl.poly.el, ctl.hb.el, ctl.nb.el, readout);
  }
  function update() {
    const M = st.mode, H = st.hide, vis = (e, on) => { e.style.display = on ? '' : 'none'; };
    vis(ctl.form.el, M === 'carbon' && !locked('form')); vis(ctl.nb.el, (M === 'carbon' || M === 'ice') && !locked('nb'));
    vis(ctl.sil.el, M === 'silicate' && !locked('sil')); vis(ctl.poly.el, M === 'silicate' && !locked('poly'));
    vis(ctl.state.el, M === 'ice' && !locked('state')); vis(ctl.hb.el, M === 'ice' && !locked('hb'));
    vis(ctl.cn.el, M === 'ratio' && !locked('cn')); vis(ctl.q.el, M === 'ratio' && !locked('q'));
    ['form', 'nb', 'sil', 'poly', 'state', 'hb', 'cn', 'q'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'carbon') {
      see('c:' + st.form); if (st.nb) see('cn:' + st.form);
      ro = T({ diamond: STR.roDia, graphite: STR.roGra, c60: STR.roC60 }[st.form]) + (st.nb ? T(STR.roNb).replace('{n}', st.form === 'diamond' ? 4 : 3) : '');
    } else if (M === 'silicate') {
      see('s:' + st.sil); if (st.poly) see('p:' + st.sil);
      const s = SIL[st.sil]; ro = T(STR.roSil).replace('{name}', T(STR[st.sil])).replaceAll('{n}', s.n).replace('{o}', I18N.lang === 'de' ? s.o : s.o.replace(',', '.')).replace('{u}', s.u).replace('{ex}', T(STR[s.ex]));
    } else if (M === 'ice') {
      see('w:' + st.state); if (st.hb) see('hb:' + st.state); if (st.nb) see('nb:' + st.state);
      ro = T(st.state === 'ice' ? STR.roIce : STR.roWat);
    } else {
      const g = ratioGeo(st.cn, st.q); see(`r:${st.cn}:${st.q}:${g.ok ? 'ok' : 'rattle'}`);
      ro = T(g.ok ? STR.roOk : STR.roRat).replace('{q}', num(st.q, 2)).replace('{c}', num(CRIT[st.cn], 3)).replace('{cn}', st.cn) + T(STR.roFav).replace('{f}', favCN(st.q) === 3 ? T(STR.fav3) : favCN(st.q));
    }
    if (H) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg), M = st.mode, H = st.hide, hl = 'var(--accent-soft)';
    if (M === 'carbon') {
      svg.setAttribute('viewBox', '0 0 340 150');
      const cols = ['diamond', 'graphite', 'c60'], X = [170, 235, 300];
      const ci = cols.indexOf(st.form); s.el('rect', { x: X[ci] - 33, y: 8, width: 66, height: 134, rx: 5, style: `fill:${hl}` });
      cols.forEach((c, i) => s.txt(X[i], 26, T(STR[c]).replace('Fulleren ', '').replace('富勒烯 ', '').replace('Fullerene ', ''), 10, 'middle', 'var(--text)', 700));
      const rows = [[STR.tNb, H ? ['?', '?', '?'] : ['4', '3', '3']], [STR.tHy, ['sp³', 'sp²', 'sp²']], [STR.tCC, ['154 pm', '142 pm', '140/145 pm']], [STR.tEl, H ? ['?', '?', '?'] : [T(STR.no), T(STR.yes), T(STR.hardly)]]];
      rows.forEach(([lab, v], r) => { const y = 54 + r * 26; s.txt(10, y, T(lab), 9.5, 'start', 'var(--muted)', 600); v.forEach((t, i) => s.txt(X[i], y, t, 9.5, 'middle', 'var(--text)', 500)); });
    } else if (M === 'silicate') {
      svg.setAttribute('viewBox', '0 0 340 150');
      const X = [12, 120, 200, 290], ty = ['island', 'chain', 'sheet', 'frame'];
      [STR.tTyp, STR.tSh, STR.tU, STR.tSiO].forEach((h, i) => s.txt(X[i], 22, T(h), 9.5, i ? 'middle' : 'start', 'var(--muted)', 700));
      ty.forEach((t, r) => { const y = 48 + r * 26, d = SIL[t];
        if (t === st.sil) s.el('rect', { x: 4, y: y - 16, width: 332, height: 23, rx: 4, style: `fill:${hl}` });
        s.txt(X[0], y, T(STR[t]), 10, 'start', 'var(--text)', 700); s.txt(X[1], y, String(d.n), 10, 'middle', 'var(--text)', 500);
        s.txt(X[2], y, H ? '?' : d.u, 10, 'middle', 'var(--text)', 500); s.txt(X[3], y, H ? '?' : (I18N.lang === 'de' ? d.r : d.r.replace(',', '.')), 10, 'middle', 'var(--text)', 500); });
    } else if (M === 'ice') {
      svg.setAttribute('viewBox', '0 0 340 150');
      s.txt(170, 20, T(STR.dens), 10, 'middle', 'var(--muted)', 600);
      [['ice', 0.917, '#8fc3e8'], ['water', 1.0, '#2f6fae']].forEach(([k, v, c], i) => { const y = 42 + i * 44, w = H ? 0 : v * 200;
        if (k === st.state) s.el('rect', { x: 4, y: y - 6, width: 332, height: 36, rx: 4, style: `fill:${hl}` });
        s.txt(12, y + 17, T(STR[k]), 10, 'start', 'var(--text)', 700);
        if (!H) { s.el('rect', { x: 110, y, width: w, height: 22, style: `fill:${c}` }); s.txt(116 + w, y + 16, num(k === 'ice' ? 0.92 : 1.0, 2), 10, 'start', 'var(--text)', 700); }
        else s.txt(116, y + 16, '?', 11, 'start', 'var(--text)', 700); });
    } else {
      svg.setAttribute('viewBox', '0 0 340 120');
      const x0 = 20, x1 = 320, X = v => x0 + (v - 0.2) / 0.8 * (x1 - x0);
      s.txt(170, 18, T(STR.rule), 10, 'middle', 'var(--muted)', 600);
      if (!H) [[0.2, 0.225, '≤3', '#ddd'], [0.225, 0.414, '4', '#cfe3f3'], [0.414, 0.732, '6', '#d8ecd0'], [0.732, 1.0, '8', '#f6dcc8']].forEach(([a, b, t, c]) => {
        s.el('rect', { x: X(a), y: 34, width: X(b) - X(a), height: 26, style: `fill:${c}` }); s.txt((X(a) + X(b)) / 2, 52, t === '≤3' ? '' : T(STR.kz) + ' ' + t, 9.5, 'middle', 'var(--text)', 700); });
      s.el('line', { x1: x0, y1: 60, x2: x1, y2: 60, style: 'stroke:var(--muted)' });
      [0.2, 0.4, 0.6, 0.8, 1.0].forEach(v => { s.el('line', { x1: X(v), y1: 60, x2: X(v), y2: 65, style: 'stroke:var(--muted)' }); s.txt(X(v), 77, num(v, 1), 9, 'middle', 'var(--muted)', 500); });
      if (!H) [0.225, 0.414, 0.732].forEach(v => s.txt(X(v), 92, num(v, 3), 8.5, 'middle', '#8a3f8f', 600));
      s.el('path', { d: `M${X(st.q)},62 l-6,-10 h12 z`, style: 'fill:#c44832' }); s.txt(X(st.q), 108, num(st.q, 2), 10, 'middle', '#c44832', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'form', 'nb', 'sil', 'poly', 'state', 'hb', 'cn', 'q'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.62;
const CAM = { carbon: [V(1.05, 1.15, 1.8), V(0, CY, 0)], silicate: [V(0.25, 1.55, 1.35), V(0, CY - 0.05, 0)], ice: [V(0.3, 1.6, 1.3), V(0, CY, 0)], ratio: [V(0.75, 1.05, 1.25), V(0, CY, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.carbon[0], target: CAM.carbon[1], fov: 34, minDistance: 0.8, maxDistance: 6, designAspect: 1.6, maxPolar: 1.6 });
  const { scene, camera, controls } = bench;
  const root = new THREE.Group(); scene.add(root);
  const ballG = new THREE.SphereGeometry(1, 24, 16);
  const mats = {}; const mat = (c, op = 1) => { const k = c + '|' + op; if (!mats[k]) mats[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0.05, transparent: op < 1, opacity: op, depthWrite: op >= 1 }); return mats[k]; };
  const ball = (p, r, c, op) => { const m = new THREE.Mesh(ballG, mat(c, op)); m.scale.setScalar(r); m.position.copy(p); root.add(m); return m; };
  const dash = (a, b, color, r) => { const n = Math.max(2, Math.round(a.distanceTo(b) / 0.02)); for (let i = 0; i < n; i += 2) root.add(rod(a.clone().lerp(b, i / n), a.clone().lerp(b, Math.min(1, (i + 1) / n)), color, r)); };
  let k0 = '', mode0 = '', cation = null, gap = 0;
  const cache = {};
  function sync() {
    const st = flat.state, M = st.mode;
    const k = JSON.stringify([M, st.form, st.nb, st.sil, st.poly, st.state, st.hb, st.cn, st.q]);
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    if (k === k0) return; k0 = k;
    root.clear(); cation = null;
    if (M === 'carbon') {
      const S = 0.1, g = cache['c' + st.form] || (cache['c' + st.form] = carbon(st.form)), W = p => V(p[0] * S, CY + p[1] * S, p[2] * S);
      const nb = st.nb ? new Set(g.B.filter(([i, j]) => i === g.c || j === g.c).map(([i, j]) => i === g.c ? j : i)) : null;
      g.P.forEach((p, i) => ball(W(p), 0.032, nb ? (i === g.c ? 0xc4302a : nb.has(i) ? 0xf2c230 : 0x5d6168) : 0x3c3f45, nb && i !== g.c && !nb.has(i) ? 0.35 : 1));
      g.B.forEach(([i, j]) => root.add(rod(W(g.P[i]), W(g.P[j]), nb && (i === g.c || j === g.c) ? 0xd89a20 : 0x8a8f99, 0.009)));
      if (st.form === 'graphite') [-1, 0, 1].forEach(L => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.52, 48), new THREE.MeshBasicMaterial({ color: 0x6fa8dc, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, CY + L * 3.35 * S, 0); root.add(m); });
    } else if (M === 'silicate') {
      const S = st.sil === 'island' ? 0.075 : 0.062, g = cache['s' + st.sil] || (cache['s' + st.sil] = silicate(st.sil)), W = p => V(p[0] * S, CY + p[1] * S, p[2] * S);
      g.O.forEach((o, i) => ball(W(o), st.poly ? 0.026 : 0.032, g.own[i].length > 1 ? 0x9b1d1d : 0xe0736a));
      g.Si.forEach((p, i) => {
        ball(W(p), st.poly ? 0.02 : 0.026, 0x4a6fa5);
        const os = g.O.map((o, j) => [o, j]).filter(([, j]) => g.own[j].includes(i)).map(([o]) => W(o));
        if (st.poly && os.length === 4) {
          const pos = []; [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].forEach(f => f.forEach(q => pos.push(os[q].x, os[q].y, os[q].z)));
          const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
          root.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x5b8fd0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })));
          for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) root.add(rod(os[a], os[b], 0x3a5f95, 0.0035));
        } else os.forEach(o => root.add(rod(W(p), o, 0x9aa0a8, 0.008)));
      });
    } else if (M === 'ice') {
      const S = 0.062, gi = cache.ice || (cache.ice = iceIh()), g = st.state === 'ice' ? gi : (cache.wat || (cache.wat = liquid(gi.P.length))), W = p => V(p[0] * S, CY + p[1] * S, p[2] * S);
      let c = 0, best = 1e9; g.P.forEach((p, i) => { const d = Math.hypot(...p); if (d < best) { best = d; c = i; } });
      const nbS = st.nb ? new Set(g.P.map((q, j) => [j, Math.hypot(q[0] - g.P[c][0], q[1] - g.P[c][1], q[2] - g.P[c][2])]).filter(([j, d]) => j !== c && d < 3.05).map(([j]) => j)) : null;
      g.P.forEach((p, i) => ball(W(p), 0.03, nbS ? (i === c ? 0xc4302a : nbS.has(i) ? 0xf2c230 : 0xd25a4e) : 0xd23a2e, nbS && i !== c && !nbS.has(i) ? 0.4 : 1));
      const Hp = g.H.map(([o, d]) => W(g.P[o].map((x, k2) => x + 0.96 * d[k2])));
      g.H.forEach(([o], h) => { ball(Hp[h], 0.018, 0xf4f4f4); root.add(rod(W(g.P[o]), Hp[h], 0xe8e8e8, 0.007)); });
      if (st.hb) g.HB.forEach(([h, o]) => dash(Hp[h], W(g.P[o]), 0x2f6fae, 0.0035));
    } else {
      const S = 0.085, gg = ratioGeo(st.cn, st.q), W = p => V(p[0] * S, CY + p[1] * S, p[2] * S);
      CNDIR[st.cn].forEach(d => { const l = Math.hypot(...d); ball(W(d.map(x => x / l * gg.d)), gg.R * S, 0x3f9a4a, 0.5); });
      cation = ball(W([0, 0, 0]), gg.r * S, 0x8a5bb8); gap = gg.ok ? 0 : gg.gap * S;
    }
  }
  bench.onFrame(() => {
    if (!cation) return;
    if (gap <= 0) { cation.position.set(0, CY, 0); return; }
    const t = performance.now() / 1000;
    cation.position.set(gap * 0.5 * Math.sin(5.1 * t), CY + gap * 0.5 * Math.sin(3.7 * t + 1), gap * 0.5 * Math.sin(4.3 * t + 2));
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.solid3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
