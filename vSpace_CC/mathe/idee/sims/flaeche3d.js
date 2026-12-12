/* Mathematische Intuition – Topologie von Flächen (ES module).
   mode 'genus': a slab of unit cubes, (2g+1) × 3 cells with g square holes (g = 0 … 3). The boundary surface is cut into
       unit squares, each subdivided n × n (n = 1 … 3). V, E, F are counted exactly; χ = V − E + F = 2 − 2g.
   mode 'klein': Klein bottle, "bottle" immersion (u ∈ [0, π], v ∈ [0, 2π]); the two halves v < π and v > π (each a Möbius
       band) are pulled apart by sep (0 … 1). An ant walks along v = π/2, s = 0 … 2 laps (step 0.25); its normal is
       followed continuously. Fundamental square: u = 0 and u = π glued with v ↦ π − v (flipped), v = 0 and v = 2π glued straight.
       Each half (v ∈ [0, π] and v ∈ [π, 2π]) is a Möbius band; the ant's loop v = π/2 is the core of the first one.
   mode 'tri': geodesic triangle of size s (0.2 … 1, step 0.1) on surf 'sphere' (radius 1, vertices at colatitude s,
       azimuths 0°/120°/240°), 'plane' (equilateral) or 'pseudo' (pseudosphere K = −1; upper half-plane model, region
       y ≥ 1 ↦ tractrix of revolution; vertices (π ∓ 1.5s | 1.2) and (π | 1.2 + 3s), edges = half-circle geodesics).
       Angle sum − 180° = K · area (area in units of R²).
   mode 'gb': total curvature ∫K dA. body 'ell' (ellipsoid, semi-axes 1, 1, a; a = 0.5 … 2) or 'torus' (R = 1, r = ratio
       0.2 … 0.8). Integrated numerically; Gauss–Bonnet: ∫K dA = 2πχ (4π for the ellipsoid, 0 for the torus).
   apply(cfg) keys: mode, g, n, sep, s, surf, body, a, ratio, hide, reset, locked
   seen: 'g:<g>:<n>' · 'k:<sep>:<s>' · 't:<surf>:<s>' · 'b:<body>:<a|ratio>'
   Registers window.Sims.flaeche3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from './wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  g: L3('Anzahl der Löcher g', '洞的个数 g', 'Number of holes g'), n: L3('Feinheit des Netzes', '网格细分程度', 'Fineness of the mesh'),
  sep: L3('Hälften auseinanderziehen', '把两半拉开', 'Pull the halves apart'), s: L3('Weg der Ameise (Runden)', '蚂蚁走过的路程（圈）', 'Distance walked by the ant (laps)'),
  sT: L3('Größe des Dreiecks', '三角形的大小', 'Size of the triangle'),
  surf: L3('Fläche', '曲面', 'Surface'), surfO: { sphere: L3('Kugel', '球面', 'sphere'), plane: L3('Ebene', '平面', 'plane'), pseudo: L3('Pseudosphäre', '伪球面', 'pseudosphere') },
  body: L3('Körper', '立体', 'Solid'), bodyO: { ell: L3('Ellipsoid', '椭球', 'ellipsoid'), torus: L3('Torus', '环面', 'torus') },
  a: L3('Streckung a', '拉伸 a', 'Stretch a'), ratio: L3('Rohrdicke r/R', '管粗 r/R', 'Tube thickness r/R'),
  roG: L3('V = {v} Ecken, E = {e} Kanten, F = {f} Flächen · V − E + F = {c}', 'V = {v} 个顶点，E = {e} 条棱，F = {f} 个面 · V − E + F = {c}', 'V = {v} vertices, E = {e} edges, F = {f} faces · V − E + F = {c}'),
  roK0: L3('Die Ameise steht am Start; der rote Pfeil zeigt ihre Normalenrichtung', '蚂蚁站在起点；红色箭头表示它的法线方向', 'The ant is at the start; the red arrow shows its normal direction'),
  roKw: L3('Die Ameise ist unterwegs ({l} Runden gelaufen)', '蚂蚁正在路上（已走 {l} 圈）', 'The ant is on its way ({l} laps walked)'),
  roK: L3('Die Ameise ist {l}-mal herumgelaufen und wieder am Startpunkt · ihr Pfeil zeigt {d}', '蚂蚁绕了 {l} 圈，回到了起点 · 它的箭头指向{d}', 'The ant has gone round {l} times and is back at the start · its arrow points {d}'),
  same: L3('in dieselbe Richtung wie am Start', '与出发时相同的方向', 'the same way as at the start'), opp: L3('genau entgegengesetzt zum Start', '与出发时正好相反的方向', 'exactly opposite to the start'),
  roT: L3('Winkel {a}°, {b}°, {c}° · Winkelsumme {s}° · Abweichung von 180°: {d}° · Fläche {A} R²', '角 {a}°、{b}°、{c}° · 内角和 {s}° · 与 180° 之差：{d}° · 面积 {A} R²', 'Angles {a}°, {b}°, {c}° · angle sum {s}° · difference from 180°: {d}° · area {A} R²'),
  roB: L3('Gesamtkrümmung ∫K dA = {t} (positive Bereiche {p}, negative {m})', '总曲率 ∫K dA = {t}（正曲率部分 {p}，负曲率部分 {m}）', 'Total curvature ∫K dA = {t} (positive regions {p}, negative {m})'),
  tG: L3('Ecken, Kanten, Flächen', '顶点、棱、面', 'Vertices, edges, faces'), tK: L3('Das Quadrat, aus dem die Flasche geklebt ist', '粘成瓶子的正方形', 'The square the bottle is glued from'),
  tT: L3('Winkelsumme im Dreieck', '三角形内角和', 'Angle sum of the triangle'), tB: L3('Krümmung K entlang eines Meridians', '沿一条经线的曲率 K', 'Curvature K along a meridian'),
  ant: L3('Ameise', '蚂蚁', 'ant'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- geometry ---------- */
export function slab(g) {
  const W = 2 * g + 1, cells = new Set(); for (let i = 0; i < W; i++) for (let j = 0; j < 3; j++) if (!(j === 1 && i % 2 === 1)) cells.add(i + ',' + j);
  const has = (i, j, k) => k === 0 && cells.has(i + ',' + j), quads = [];
  for (const c of cells) { const [i, j] = c.split(',').map(Number);
    const F = [[[1, 0, 0], [[i + 1, j, 0], [i + 1, j + 1, 0], [i + 1, j + 1, 1], [i + 1, j, 1]]], [[-1, 0, 0], [[i, j, 0], [i, j, 1], [i, j + 1, 1], [i, j + 1, 0]]],
      [[0, 1, 0], [[i, j + 1, 0], [i, j + 1, 1], [i + 1, j + 1, 1], [i + 1, j + 1, 0]]], [[0, -1, 0], [[i, j, 0], [i + 1, j, 0], [i + 1, j, 1], [i, j, 1]]],
      [[0, 0, 1], [[i, j, 1], [i + 1, j, 1], [i + 1, j + 1, 1], [i, j + 1, 1]]], [[0, 0, -1], [[i, j, 0], [i, j + 1, 0], [i + 1, j + 1, 0], [i + 1, j, 0]]]];
    F.forEach(([d, q]) => { if (!has(i + d[0], j + d[1], d[2])) quads.push(q); }); }
  return { W, quads };
}
export function euler(g, n) {
  const { quads } = slab(g), Vs = new Set(), Es = new Set(); let F = 0;
  const key = p => p.map(x => Math.round(x * n)).join(',');
  quads.forEach(q => { const [p0, p1, , p3] = q, du = p1.map((x, k) => (x - p0[k]) / n), dv = p3.map((x, k) => (x - p0[k]) / n);
    const P = (a, b) => p0.map((x, k) => x + a * du[k] + b * dv[k]);
    for (let a = 0; a <= n; a++) for (let b = 0; b <= n; b++) Vs.add(key(P(a, b)));
    for (let a = 0; a < n; a++) for (let b = 0; b <= n; b++) Es.add([key(P(a, b)), key(P(a + 1, b))].sort().join('|'));
    for (let a = 0; a <= n; a++) for (let b = 0; b < n; b++) Es.add([key(P(a, b)), key(P(a, b + 1))].sort().join('|'));
    F += n * n; });
  return { V: Vs.size, E: Es.size, F, chi: Vs.size - Es.size + F };
}
export function kleinP(u, v) {
  const c = Math.cos(u), s = Math.sin(u), cv = Math.cos(v), sv = Math.sin(v);
  const x = -2 / 15 * c * (3 * cv - 30 * s + 90 * c ** 4 * s - 60 * c ** 6 * s + 5 * c * cv * s);
  const y = -1 / 15 * s * (3 * cv - 3 * c * c * cv - 48 * c ** 4 * cv + 48 * c ** 6 * cv - 60 * s + 5 * c * cv * s - 5 * c ** 3 * cv * s - 80 * c ** 5 * cv * s + 80 * c ** 7 * cv * s);
  const z = 2 / 15 * (3 + 5 * c * s) * sv;
  return [x, y, z];
}
const sub = (a, b) => a.map((x, i) => x - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], nrm = a => { const l = Math.hypot(...a) || 1; return a.map(x => x / l); };
export const kleinN = (u, v) => { const h = 1e-4; return nrm(cross(sub(kleinP(u + h, v), kleinP(u - h, v)), sub(kleinP(u, v + h), kleinP(u, v - h)))); };
export function antPath(laps) {   // ant along v = π/2; the edge u = π is glued to u = 0 with v ↦ π − v, so v = π/2 closes after one lap
  const pts = [], steps = Math.round(laps * 200); let prev = null;
  for (let i = 0; i <= steps; i++) { const t = i / 200, u = (t - Math.floor(t)) * Math.PI, v = 0.5 * Math.PI, uu = Math.min(Math.max(u, 1e-3), Math.PI - 1e-3);
    let n = kleinN(uu, v); if (prev && dot(n, prev) < 0) n = n.map(x => -x); prev = n; pts.push({ p: kleinP(uu, v), n, u, v }); }
  return pts;
}
/* triangles */
const D2R = Math.PI / 180;
function uhpTangent(P, Q) {
  if (Math.abs(P[0] - Q[0]) < 1e-9) return [0, Math.sign(Q[1] - P[1])];
  const c = (Q[0] ** 2 + Q[1] ** 2 - P[0] ** 2 - P[1] ** 2) / (2 * (Q[0] - P[0])), r = [P[0] - c, P[1]], t = nrm([-r[1], r[0], 0]);
  return dot(t, [Q[0] - P[0], Q[1] - P[1], 0]) >= 0 ? [t[0], t[1]] : [-t[0], -t[1]];
}
export const pseudoTri = s => [[Math.PI - 1.5 * s, 1.2], [Math.PI + 1.5 * s, 1.2], [Math.PI, 1.2 + 3 * s]];
export const sphereTri = s => [0, 120, 240].map(a => [Math.sin(s) * Math.cos(a * D2R), Math.cos(s), Math.sin(s) * Math.sin(a * D2R)]);
export function triAngles(surf, s) {
  const ang = (t1, t2) => Math.acos(Math.max(-1, Math.min(1, dot(nrm(t1), nrm(t2))))) / D2R;
  if (surf === 'plane') { const side = 2 * s * Math.sin(60 * D2R); return { A: [60, 60, 60], sum: 180, area: Math.sqrt(3) / 4 * side * side }; }
  if (surf === 'sphere') { const P = sphereTri(s), tg = (a, b) => sub(b, a.map(x => x * dot(a, b)));
    const A = [0, 1, 2].map(i => ang(tg(P[i], P[(i + 1) % 3]), tg(P[i], P[(i + 2) % 3]))), sum = A[0] + A[1] + A[2]; return { A, sum, area: (sum - 180) * D2R }; }
  const P = pseudoTri(s), A = [0, 1, 2].map(i => { const a = uhpTangent(P[i], P[(i + 1) % 3]), b = uhpTangent(P[i], P[(i + 2) % 3]); return ang([a[0], a[1], 0], [b[0], b[1], 0]); });
  const sum = A[0] + A[1] + A[2]; return { A, sum, area: (180 - sum) * D2R };
}
export function uhpArc(P, Q, n = 40) {
  if (Math.abs(P[0] - Q[0]) < 1e-9) return Array.from({ length: n + 1 }, (_, i) => [P[0], P[1] + (Q[1] - P[1]) * i / n]);
  const c = (Q[0] ** 2 + Q[1] ** 2 - P[0] ** 2 - P[1] ** 2) / (2 * (Q[0] - P[0])), r = Math.hypot(P[0] - c, P[1]), a0 = Math.atan2(P[1], P[0] - c), a1 = Math.atan2(Q[1], Q[0] - c);
  return Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [c + r * Math.cos(a), r * Math.sin(a)]; });
}
export const pseudoPt = (x, y) => { const r = 1 / y, z = Math.acosh(y) - Math.sqrt(1 - 1 / (y * y)); return [r * Math.cos(x), z, r * Math.sin(x)]; };
/* total curvature */
export function totalK(body, p) {
  let pos = 0, neg = 0; const NU = 240, NV = 240;
  if (body === 'torus') { const R = 1, r = p; for (let j = 0; j < NV; j++) { const v = (j + 0.5) / NV * 2 * Math.PI, k = Math.cos(v) / (r * (R + r * Math.cos(v))), dA = r * (R + r * Math.cos(v)) * (2 * Math.PI / NV) * (2 * Math.PI); if (k > 0) pos += k * dA; else neg += k * dA; } }
  else { const a = p; for (let i = 0; i < NU; i++) { const th = (i + 0.5) / NU * Math.PI, x = Math.sin(th), z = a * Math.cos(th);
      const K = 1 / (a * a * (x * x + z * z / (a ** 4)) ** 2), dA = x * Math.hypot(a * Math.sin(th), Math.cos(th)) * (Math.PI / NU) * 2 * Math.PI; pos += K * dA; } }
  return { tot: pos + neg, pos, neg };
}
export const curvEll = (a, th) => { const x = Math.sin(th), z = a * Math.cos(th); return 1 / (a * a * (x * x + z * z / (a ** 4)) ** 2); };
export const curvTor = (r, v) => Math.cos(v) / (r * (1 + r * Math.cos(v)));

function makeFlat(init) {
  const st = Object.assign({ mode: 'genus', g: 0, n: 1, sep: 0, s: 0, surf: 'pseudo', body: 'ell', a: 1, ratio: 0.4, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, d, lab) => Controls.slider({ label: () => T(STR[lab || k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.g = sl('g', 0, 3, 1, 0); ctl.n = sl('n', 1, 3, 1, 0); ctl.sep = sl('sep', 0, 1, 0.25, 2); ctl.s = sl('s', 0, 2, 0.25, 2);
    ctl.surf = seg('surf', ['sphere', 'plane', 'pseudo']); ctl.size = Controls.slider({ label: () => T(STR.sT), min: 0.2, max: 1, step: 0.1, value: st.s, format: v => N(v, 1), onChange: guard('size', v => { st.s = Math.round(v * 10) / 10; }) });
    ctl.body = seg('body', ['ell', 'torus']); ctl.a = sl('a', 0.5, 2, 0.25, 2); ctl.ratio = sl('ratio', 0.2, 0.8, 0.1, 1);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ genus: ['g', 'n'], klein: ['sep', 's'], tri: ['surf', 'size'], gb: ['body', st.body === 'ell' ? 'a' : 'ratio'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    if (M === 'tri') st.s = Math.min(1, Math.max(0.2, st.s));
    Object.keys(ctl).forEach(k => { const lk = k === 'size' ? 's' : k; ctl[k].el.style.display = VIS.includes(k) && !locked(lk) ? '' : 'none'; ctl[k].set(st[lk]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'genus') { see(`g:${st.g}:${st.n}`); const e = euler(st.g, st.n); ro = T(STR.roG).replace('{v}', e.V).replace('{e}', e.E).replace('{f}', e.F).replace('{c}', String(e.chi).replace('-', '−')); }
    else if (M === 'klein') { see(`k:${st.sep}:${st.s}`); const P = antPath(st.s), d = dot(P[0].n, P[P.length - 1].n);
      ro = st.s === 0 ? T(STR.roK0) : Number.isInteger(st.s) ? T(STR.roK).replace('{l}', N(st.s, 0)).replace('{d}', T(d > 0 ? STR.same : STR.opp)) : T(STR.roKw).replace('{l}', N(st.s, 2)); }
    else if (M === 'tri') { see(`t:${st.surf}:${st.s}`); const t = triAngles(st.surf, st.s), r = x => N(x, 1);
      ro = T(STR.roT).replace('{a}', r(t.A[0])).replace('{b}', r(t.A[1])).replace('{c}', r(t.A[2])).replace('{s}', r(t.sum)).replace('{d}', (t.sum - 180 >= 0.05 ? '+' : t.sum - 180 <= -0.05 ? '−' : '') + r(Math.abs(t.sum - 180))).replace('{A}', N(t.area, 3)); }
    else { const p = st.body === 'ell' ? st.a : st.ratio; see(`b:${st.body}:${p}`); const k = totalK(st.body, p), f = x => { const v = x / Math.PI; return (Math.abs(v) < 0.005 ? '0' : (v < 0 ? '−' : '') + N(Math.abs(v), 2) + ' π'); };
      ro = T(STR.roB).replace('{t}', f(k.tot)).replace('{p}', f(k.pos)).replace('{m}', f(k.neg)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    if (M === 'genus') {
      title('tG'); if (st.hide) return; const e = euler(st.g, st.n), cols = [['V', e.V, '#2f6fae'], ['E', e.E, '#c0392b'], ['F', e.F, '#2e8b57']], mx = Math.max(e.V, e.E, e.F);
      cols.forEach(([l, v, c], i) => { const y = 30 + i * 30; s.txt(36, y + 12, l, 10, 'end', c, 700); s.el('rect', { x: 42, y: y + 2, width: v / mx * 200, height: 15, style: `fill:${c};fill-opacity:0.7` }); s.txt(48 + v / mx * 200, y + 14, String(v), 9.5, 'start', 'var(--text)', 700); });
      if (!st.hide) s.txt(170, 150, 'V − E + F = ' + String(e.chi).replace('-', '−'), 13, 'middle', 'var(--text)', 700);
    } else if (M === 'klein') {
      title('tK'); const x0 = 110, y0 = 24, W = 120, H = 130, X = u => x0 + u / Math.PI * W, Y = v => y0 + H - v / (2 * Math.PI) * H;
      s.el('rect', { x: x0, y: y0, width: W, height: H, style: 'fill:#9fc4ef;fill-opacity:0.25;stroke:var(--muted)' });
      s.el('rect', { x: x0, y: y0 + H / 2, width: W, height: H / 2, style: 'fill:#e08a3c;fill-opacity:0.3' }); s.el('rect', { x: x0, y: y0, width: W, height: H / 2, style: 'fill:#5a8ad0;fill-opacity:0.25' });
      const arr = (x1, y1, x2, y2, c) => { line(x1, y1, x2, y2, `stroke:${c};stroke-width:2.5`); const a = Math.atan2(y2 - y1, x2 - x1); s.el('path', { d: `M${x2},${y2}L${x2 - 8 * Math.cos(a - 0.4)},${y2 - 8 * Math.sin(a - 0.4)}L${x2 - 8 * Math.cos(a + 0.4)},${y2 - 8 * Math.sin(a + 0.4)}Z`, style: `fill:${c}` }); };
      arr(x0, y0 + H, x0, y0 + 30, '#2f6fae'); arr(x0 + W, y0, x0 + W, y0 + H - 30, '#2f6fae'); arr(x0 + 10, y0 + H, x0 + W - 25, y0 + H, '#c0392b'); arr(x0 + 10, y0, x0 + W - 25, y0, '#c0392b');
      s.txt(x0 - 6, y0 + H / 2, 'u = 0', 8, 'end', 'var(--muted)', 600); s.txt(x0 + W + 6, y0 + H / 2, 'u = π', 8, 'start', 'var(--muted)', 600);
      if (st.hide) return; const P = antPath(st.s); let seg = []; const segs = [seg]; P.forEach((q, i) => { if (i && q.u < P[i - 1].u) { seg = []; segs.push(seg); } seg.push([X(q.u), Y(q.v)]); });
      segs.forEach(sg => sg.length > 1 && path(sg, 'fill:none;stroke:#8e44ad;stroke-width:2'));
      const q = P[P.length - 1]; s.el('circle', { cx: X(q.u), cy: Y(q.v), r: 4, style: 'fill:#8e44ad' });
    } else if (M === 'tri') {
      title('tT'); const X = v => 60 + v / 270 * 250; line(60, 130, 310, 130, 'stroke:var(--muted)'); [0, 90, 180, 270].forEach(v => s.txt(X(v), 143, v + '°', 7.5, 'middle', 'var(--muted)', 500));
      line(X(180), 30, X(180), 130, 'stroke:var(--text);stroke-dasharray:3 3'); s.txt(X(180), 26, '180°', 8, 'middle', 'var(--text)', 700);
      if (st.hide) return; const t = triAngles(st.surf, st.s); let acc = 0; const cs = ['#2f6fae', '#c0392b', '#2e8b57'];
      t.A.forEach((a, i) => { s.el('rect', { x: X(acc), y: 70, width: X(a) - 60, height: 30, style: `fill:${cs[i]};fill-opacity:0.75` }); acc += a; });
      s.txt(X(acc) + 4, 90, N(t.sum, 1) + '°', 9.5, 'start', 'var(--text)', 700);
    } else {
      title('tB'); const X = t => 40 + t / Math.PI * 280; line(40, 150, 320, 150, 'stroke:var(--muted)'); const isT = st.body === 'torus';
      const f = t => isT ? curvTor(st.ratio, t * 2) : curvEll(st.a, t), vals = []; for (let t = 0; t <= Math.PI + 1e-9; t += Math.PI / 120) vals.push(f(t));
      const mx = Math.max(1, ...vals.map(Math.abs)), Y = k => 90 - k / mx * 55; line(40, 90, 320, 90, 'stroke:var(--muted);stroke-dasharray:2 3'); s.txt(36, 93, '0', 7.5, 'end', 'var(--muted)', 500); s.txt(44, 30, 'K', 9, 'start', 'var(--muted)', 700);
      s.txt(40, 163, isT ? T(L3('außen', '外侧', 'outside')) : T(L3('Pol', '极点', 'pole')), 8, 'start', 'var(--muted)', 600); s.txt(180, 163, isT ? T(L3('innen', '内侧', 'inside')) : T(L3('Äquator', '赤道', 'equator')), 8, 'middle', 'var(--muted)', 600);
      path(vals.map((k, i) => [X(i * Math.PI / 120), Y(k)]), 'fill:none;stroke:#c0392b;stroke-width:1.6');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'g', 'n', 'sep', 's', 'surf', 'body', 'a', 'ratio'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const C0 = V(0, 0.75, 0);
const CAM = { genus: [V(0.6, 1.9, 2.3), V(0, 0.55, 0)], klein: [V(1.5, 1.15, 2.1), V(0, 0.8, 0)], tri: [V(0.9, 1.6, 1.7), V(0, 0.85, 0)], gb: [V(0.9, 1.5, 2.0), V(0, 0.75, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.genus[0], target: CAM.genus[1], fov: 34, minDistance: 0.5, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, side: THREE.DoubleSide }, o));
  const polyline = (pts, col, w = 1) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, linewidth: w })); dyn.add(l); return l; };
  const tube = (pts, col, r = 0.008) => { if (pts.length < 2) return; const c = new THREE.CatmullRomCurve3(pts); const m = new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(8, pts.length), r, 8, false), new THREE.MeshStandardMaterial({ color: col })); dyn.add(m); };
  const lb = [0, 1].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const paramMesh = (fn, nu, nv, colFn) => {
    const pos = [], col = [], idx = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); const c = colFn(i / nu, j / nv); col.push(c.r, c.g, c.b); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    return g;
  };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.g, st.n, st.sep, st.s, st.surf, st.body, st.a, st.ratio, st.hide]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'genus') {
      const { W, quads } = slab(st.g), sc = 1.6 / Math.max(3, W), off = V(-W / 2, 0, -1.5), toV = p => V(p[0] + off.x, p[2] + 0.02 / sc, p[1] + off.z).multiplyScalar(sc).add(V(0, 0.3, 0));
      const pos = [], lines = [];
      quads.forEach(q => { const P = q.map(toV); pos.push(...P[0].toArray(), ...P[1].toArray(), ...P[2].toArray(), ...P[0].toArray(), ...P[2].toArray(), ...P[3].toArray());
        const n = st.n; for (let a = 0; a <= n; a++) { const t = a / n; lines.push(P[0].clone().lerp(P[1], t), P[3].clone().lerp(P[2], t), P[0].clone().lerp(P[3], t), P[1].clone().lerp(P[2], t)); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      dyn.add(new THREE.Mesh(g, mat(0xe0b060, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
      const lg = new THREE.BufferGeometry().setFromPoints(lines); dyn.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x5a4020 })));
    } else if (M === 'klein') {
      const S = 0.26, toV = p => V(p[0] - 0.15, p[1] - 2.1, p[2]).multiplyScalar(S).add(V(0, 0.8, 0));
      [0, 1].forEach(h => { const dz = (h ? -1 : 1) * st.sep * 0.35;
        const g = paramMesh((a, b) => { const u = a * Math.PI, v = (h + b) * Math.PI; return toV(kleinP(u, v)).add(V(0, 0, dz)); }, 120, 40, () => new THREE.Color(h ? 0x5a8ad0 : 0xe08a3c));
        dyn.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.72, roughness: 0.5, depthWrite: false }))); });
      if (!st.hide && st.s > 0) { const P = antPath(st.s), dzOf = q => (q.v > Math.PI ? -1 : 1) * st.sep * 0.35; let seg = []; const segs = [seg];
        P.forEach((q, i) => { if (i && q.u < P[i - 1].u) { seg = []; segs.push(seg); } seg.push(toV(q.p).add(V(0, 0, dzOf(q)))); }); segs.forEach(sg => tube(sg, 0x8e44ad));
        const q = P[P.length - 1], at = toV(q.p).add(V(0, 0, dzOf(q))), ant = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshStandardMaterial({ color: 0x222222 })); ant.position.copy(at); dyn.add(ant);
        dyn.add(new THREE.ArrowHelper(V(...q.n), at, 0.22, 0xc0392b, 0.05, 0.03)); label(0, at.clone().add(V(0, 0.06, 0)), T(STR.ant)); }
      if (!st.hide && st.s === 0) { const q = antPath(0)[0], at = toV(q.p); dyn.add(new THREE.ArrowHelper(V(...q.n), at, 0.22, 0xc0392b, 0.05, 0.03)); const ant = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshStandardMaterial({ color: 0x222222 })); ant.position.copy(at); dyn.add(ant); label(0, at.clone().add(V(0, 0.06, 0)), T(STR.ant)); }
    } else if (M === 'tri') {
      const S = 0.5, base = V(0, 0.85, 0);
      if (st.surf === 'sphere') { const sph = new THREE.Mesh(new THREE.SphereGeometry(S, 64, 40), mat(0x9fc4ef, { transparent: true, opacity: 0.85 })); sph.position.copy(base); dyn.add(sph);
        const P = sphereTri(st.s), arc = (a, b) => { const pts = []; const om = Math.acos(dot(a, b)); for (let i = 0; i <= 40; i++) { const t = i / 40, w1 = Math.sin((1 - t) * om) / Math.sin(om), w2 = Math.sin(t * om) / Math.sin(om); pts.push(V(...a.map((x, k) => (w1 * x + w2 * b[k]) * S * 1.004)).add(base)); } return pts; };
        if (!st.hide) [0, 1, 2].forEach(i => tube(arc(P[i], P[(i + 1) % 3]), 0xc0392b, 0.006)); }
      else if (st.surf === 'plane') { const d = new THREE.Mesh(new THREE.CircleGeometry(0.75, 64), mat(0x9fc4ef, { transparent: true, opacity: 0.85 })); d.rotation.x = -Math.PI / 2; d.position.copy(base); dyn.add(d);
        const P = [0, 120, 240].map(a => V(st.s * 0.6 * Math.cos(a * D2R), 0.004, st.s * 0.6 * Math.sin(a * D2R)).add(base)); if (!st.hide) [0, 1, 2].forEach(i => tube([P[i], P[(i + 1) % 3]], 0xc0392b, 0.006)); }
      else { const ymax = 9, PH = -2.06, toV = (x, y) => V(...pseudoPt(x + PH, y)).multiplyScalar(S).add(V(0, 0.45, 0));
        const g = paramMesh((a, b) => toV(b * 2 * Math.PI, 1 + a * (ymax - 1) * a), 60, 90, () => new THREE.Color(0x9fc4ef)); dyn.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.85, roughness: 0.5 })));
        if (!st.hide) { const P = pseudoTri(st.s); [0, 1, 2].forEach(i => tube(uhpArc(P[i], P[(i + 1) % 3]).map(q => toV(q[0], q[1]).add(V(...pseudoPt(q[0] + PH, q[1])).setY(0).normalize().multiplyScalar(0.004))), 0xc0392b, 0.006)); } }
    } else {
      const S = 0.38, col = k => { const t = Math.tanh(k * 0.8); return t >= 0 ? new THREE.Color(1, 1 - 0.75 * t, 1 - 0.75 * t) : new THREE.Color(1 + 0.75 * t, 1 + 0.75 * t, 1); };
      if (st.body === 'ell') { const a = st.a; dyn.add(new THREE.Mesh(paramMesh((p, q) => { const th = p * Math.PI, ph = q * 2 * Math.PI; return V(Math.sin(th) * Math.cos(ph), a * Math.cos(th), Math.sin(th) * Math.sin(ph)).multiplyScalar(S).add(C0); }, 80, 80, p => st.hide ? new THREE.Color(0xdddddd) : col(curvEll(a, p * Math.PI))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: THREE.DoubleSide }))); }
      else { const r = st.ratio; dyn.add(new THREE.Mesh(paramMesh((p, q) => { const u = q * 2 * Math.PI, v = p * 2 * Math.PI; return V((1 + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (1 + r * Math.cos(v)) * Math.sin(u)).multiplyScalar(S * 0.75).add(C0); }, 80, 120, p => st.hide ? new THREE.Color(0xdddddd) : col(curvTor(r, p * 2 * Math.PI))), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: THREE.DoubleSide }))); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.flaeche3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
