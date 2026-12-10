/* Vektoren – lineare Gleichungssysteme und Matrizen im Raum / 线性方程组与矩阵 / linear systems and matrices in space (ES module).
   mode 'lgs': three planes E1: x₁ + x₂ + x₃ = 4, E2: x₁ − x₂ + 2x₃ = 4 and E3 depending on sys and the right-hand side d:
       A: 2x₁ + x₂ − x₃ = d   → always exactly one solution, x₃ = 2(8 − d)/7, x₂ = x₃/2, x₁ = 4 − x₂ − x₃ (d = 1: (1 | 1 | 2))
       B: 2x₁ + 3x₃ = d (left side = E1 + E2) → d = 8: the line x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2); otherwise no solution (prism)
       C: x₁ + x₂ + x₃ = d (parallel to E1) → d = 4: E3 = E1, the same line; otherwise no solution (parallel planes)
   mode 'gauss': system A with d = 1, step 0 … 4 of the elimination (E2 − E1, E3 − 2E1, 2E3 − E2, back substitution); the common
       point (1 | 1 | 2) never moves.
   mode 'det': matrix M (preset stretch / shear / mirror / gen) whose 3rd column is multiplied by k; the unit cube and its image
       (parallelepiped spanned by the columns). det M = signed volume of the image = k · det of the preset (3, 1, −1, 5).
   mode 'eig': matrix A (diag / sym / rot / shear), vector v⃗ (integer steppers −2 … 2) and its image A·v⃗; v⃗ is an eigenvector iff
       v⃗ ≠ o⃗ and A·v⃗ ∥ v⃗, λ = (A·v⃗ · v⃗) / (v⃗ · v⃗).
   apply(cfg) keys: mode, sys, d, step, pre, k, A, v, hide, reset, locked (any of 'sys', 'd', 'step', 'pre', 'k', 'A', 'v')
   seen: 'L:<sys>:<d>:<point|line|none>' · 'g:<step>' · 'D:<pre>:<k>:<det>' · 'e:<A>:<v1,v2,v3>:<λ|n>'.
   Registers window.Sims.lin3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d } from '../../idee/sims/wrap3d.js';
import { setupSpace, arrow, W, sprite, rod, V3 } from './coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  sys: L3('Dritte Gleichung', '第三个方程', 'Third equation'), d: L3('rechte Seite d', '右边 d', 'right-hand side d'), step: L3('Schritt', '步骤', 'Step'),
  pre: L3('Matrix', '矩阵', 'Matrix'), k: L3('3. Spalte mal k', '第 3 列乘以 k', '3rd column times k'), A: L3('Matrix A', '矩阵 A', 'Matrix A'),
  stretch: L3('Streckung', '伸缩', 'stretch'), shear: L3('Scherung', '剪切', 'shear'), mirror: L3('Spiegelung', '镜像', 'reflection'), gen: L3('allgemein', '一般', 'general'),
  diag: L3('Diagonalmatrix', '对角矩阵', 'diagonal'), sym: L3('symmetrisch', '对称矩阵', 'symmetric'), rot: L3('Drehung 90°', '旋转 90°', 'rotation 90°'),
  point: L3('Genau eine Lösung: Die drei Ebenen schneiden sich in einem Punkt.', '恰有一个解：三个平面交于一点。', 'Exactly one solution: the three planes meet in one point.'),
  lineB: L3('Unendlich viele Lösungen: Alle drei Ebenen enthalten dieselbe Gerade.', '无穷多个解：三个平面都包含同一条直线。', 'Infinitely many solutions: all three planes contain the same line.'),
  lineC: L3('Unendlich viele Lösungen: E3 ist dieselbe Ebene wie E1; Lösung ist die Schnittgerade von E1 und E2.', '无穷多个解：E3 与 E1 是同一个平面；解是 E1 与 E2 的交线。', 'Infinitely many solutions: E3 is the same plane as E1; the solution is the line of intersection of E1 and E2.'),
  noneB: L3('Keine Lösung: Je zwei Ebenen schneiden sich, aber die drei Schnittgeraden sind parallel (Prisma).', '无解：每两个平面都相交，但三条交线互相平行（棱柱）。', 'No solution: each two planes intersect, but the three lines of intersection are parallel (prism).'),
  noneC: L3('Keine Lösung: E3 ist parallel zu E1.', '无解：E3 与 E1 平行。', 'No solution: E3 is parallel to E1.'),
  g1: L3('E2 − E1 → E2\'', 'E2 − E1 → E2\'', 'E2 − E1 → E2\''), g2: L3('E3 − 2 · E1 → E3\'', 'E3 − 2 · E1 → E3\'', 'E3 − 2 · E1 → E3\''),
  g3: L3('2 · E3\' − E2\' → E3\'\'  (Stufenform)', '2 · E3\' − E2\' → E3\'\'（阶梯形）', '2 · E3\' − E2\' → E3\'\'  (echelon form)'),
  g4: L3('Rückwärts einsetzen: x₃ = 2, x₂ = x₃ / 2 = 1, x₁ = 4 − x₂ − x₃ = 1', '回代：x₃ = 2，x₂ = x₃ / 2 = 1，x₁ = 4 − x₂ − x₃ = 1', 'Back substitution: x₃ = 2, x₂ = x₃ / 2 = 1, x₁ = 4 − x₂ − x₃ = 1'),
  g0: L3('Ausgangssystem', '原方程组', 'Original system'), gro: L3('Der gemeinsame Punkt bleibt (1 | 1 | 2).', '公共点始终是 (1 | 1 | 2)。', 'The common point stays (1 | 1 | 2).'),
  detRo: L3('det M = {d}: Das Bild des Einheitswürfels hat das Volumen {v}{o}', 'det M = {d}：单位立方体的像的体积为 {v}{o}', 'det M = {d}: the image of the unit cube has volume {v}{o}'),
  flat: L3(' – es ist flach, M ist nicht umkehrbar.', '——它是扁平的，M 不可逆。', ' – it is flat, M is not invertible.'),
  neg: L3(' – die Orientierung kehrt sich um.', '——方向（手性）反转。', ' – the orientation is reversed.'),
  eigY: L3('A · v⃗ = {l} · v⃗: v⃗ ist ein Eigenvektor zum Eigenwert λ = {l}.', 'A · v⃗ = {l} · v⃗：v⃗ 是属于特征值 λ = {l} 的特征向量。', 'A · v⃗ = {l} · v⃗: v⃗ is an eigenvector with eigenvalue λ = {l}.'),
  eigN: L3('A · v⃗ ist nicht parallel zu v⃗: kein Eigenvektor.', 'A · v⃗ 与 v⃗ 不平行：不是特征向量。', 'A · v⃗ is not parallel to v⃗: not an eigenvector.'),
  zero: L3('Der Nullvektor zählt nicht als Eigenvektor.', '零向量不算特征向量。', 'The zero vector does not count as an eigenvector.'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Rechnung', '计算', 'Calculation')
};
const fmt = v => { const r = Math.round(v * 100) / 100, d = Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 1000) / 100) ? 1 : 2; return (r < -1e-12 ? '−' : '') + I18N.num(Math.abs(r), d); };
const vf = v => `(${v.map(fmt).join(' | ')})`;
const key = v => v.map(x => Math.round(x * 100) / 100).join(',');
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const mv = (M, v) => M.map(r => dot(r, v));                 // M given by rows
export const det = M => dot(M[0], cross(M[1], M[2]));
const E1 = [1, 1, 1, 4], E2 = [1, -1, 2, 4];
const E3L = { A: [2, 1, -1], B: [2, 0, 3], C: [1, 1, 1] };
export function lgsType(sys, d) { return sys === 'A' ? 'point' : sys === 'B' ? (d === 8 ? 'line' : 'none') : (d === 4 ? 'line' : 'none'); }
export function solA(d) { const x3 = 2 * (8 - d) / 7, x2 = x3 / 2; return [4 - x2 - x3, x2, x3]; }
export const GAUSS = [
  [[1, 1, 1, 4], [1, -1, 2, 4], [2, 1, -1, 1]], [[1, 1, 1, 4], [0, -2, 1, 0], [2, 1, -1, 1]], [[1, 1, 1, 4], [0, -2, 1, 0], [0, -1, -3, -7]],
  [[1, 1, 1, 4], [0, -2, 1, 0], [0, 0, -7, -14]], [[1, 0, 0, 1], [0, 1, 0, 1], [0, 0, 1, 2]]
];
export const PRE = { stretch: [[2, 0, 0], [0, 1, 0], [0, 0, 1.5]], shear: [[1, 1, 0], [0, 1, 0], [0, 0, 1]], mirror: [[1, 0, 0], [0, 1, 0], [0, 0, -1]], gen: [[2, 1, 0], [0, 1, 1], [1, 0, 2]] };
export const EIG = { diag: [[2, 0, 0], [0, 1, 0], [0, 0, 3]], sym: [[2, 1, 0], [1, 2, 0], [0, 0, 1]], rot: [[0, -1, 0], [1, 0, 0], [0, 0, 1]], shear: [[1, 1, 0], [0, 1, 0], [0, 0, 1]] };
const withK = (M, k) => M.map(r => [r[0], r[1], r[2] * k]);
export function eigInfo(A, v) {
  if (v.every(x => x === 0)) return { zero: true };
  const Av = mv(A, v), c = cross(v, Av);
  if (c.some(x => Math.abs(x) > 1e-9)) return { Av, ok: false };
  return { Av, ok: true, l: dot(Av, v) / dot(v, v) };
}
export function eqText(c, d) {
  const terms = []; c.forEach((a, i) => { if (Math.abs(a) < 1e-9) return; const s = Math.abs(a) === 1 ? '' : fmt(Math.abs(a)); terms.push({ neg: a < 0, t: `${s}x${'₁₂₃'[i]}` }); });
  return (terms.length ? terms.map((t, i) => (i ? (t.neg ? ' − ' : ' + ') : (t.neg ? '−' : '')) + t.t).join('') : '0') + ' = ' + fmt(d);
}
const matLines = (M, name) => M.map((r, i) => `${i === 1 ? name + ' = ' : ' '.repeat(name.length + 3)}| ${r.map(x => fmt(x).padStart(4, ' ')).join('  ')} |`);

function makeFlat(init) {
  const st = Object.assign({ mode: 'lgs', sys: 'A', d: 1, step: 0, pre: 'stretch', k: 1, A: 'diag', v: [1, 0, 0], hide: false, seen: [], locked: [] }, init);
  let api = null, info, readout, vrow; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const guard = (k, f) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } f(v); update(); };
  function build(stage, controls) {
    info = el('div', { class: 'coords-info space-info' }); stage.append(info);
    ctl.sys = Controls.segmented({ label: () => T(STR.sys), value: st.sys, options: ['A', 'B', 'C'].map(s => ({ value: s, label: () => eqText(E3L[s], 0).replace(/ = 0$/, ' = d') })), onChange: guard('sys', v => { st.sys = v; }) });
    ctl.d = Controls.slider({ label: () => T(STR.d), min: -6, max: 10, step: 1, value: st.d, format: v => fmt(v), onChange: guard('d', v => { st.d = Math.round(v); }) });
    ctl.step = Controls.stepper({ label: () => T(STR.step), min: 0, max: 4, value: st.step, onChange: guard('step', v => { st.step = v; }) });
    ctl.pre = Controls.segmented({ label: () => T(STR.pre), value: st.pre, options: Object.keys(PRE).map(p => ({ value: p, label: () => T(STR[p]) })), onChange: guard('pre', v => { st.pre = v; }) });
    ctl.k = Controls.slider({ label: () => T(STR.k), min: -1, max: 2, step: 0.5, value: st.k, format: v => fmt(v), onChange: guard('k', v => { st.k = Math.round(v * 2) / 2; }) });
    ctl.A = Controls.segmented({ label: () => T(STR.A), value: st.A, options: Object.keys(EIG).map(p => ({ value: p, label: () => T(STR[p]) })), onChange: guard('A', v => { st.A = v; }) });
    ctl.v = [0, 1, 2].map(i => Controls.stepper({ label: () => `v${'₁₂₃'[i]}`, min: -2, max: 2, value: st.v[i], onChange: v => { if (locked('v')) { ctl.v[i].set(st.v[i]); return; } st.v[i] = v; update(); } }));
    vrow = el('div', { class: 'lens-ctl' }, ...ctl.v.map(c => c.el));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.sys.el, ctl.d.el, ctl.step.el, ctl.pre.el, ctl.k.el, ctl.A.el, vrow, readout);
  }
  const line = (text, cls = 'space-eq') => el('div', { class: cls, html: I18N.vec(text) });
  function update() {
    const M = st.mode, H = st.hide, vis = (e, on) => { e.style.display = on ? '' : 'none'; };
    vis(ctl.sys.el, M === 'lgs' && !locked('sys')); vis(ctl.d.el, M === 'lgs' && !locked('d')); vis(ctl.step.el, M === 'gauss' && !locked('step'));
    vis(ctl.pre.el, M === 'det' && !locked('pre')); vis(ctl.k.el, M === 'det' && !locked('k')); vis(ctl.A.el, M === 'eig' && !locked('A')); vis(vrow, M === 'eig' && !locked('v'));
    ['sys', 'd', 'step', 'pre', 'k', 'A'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); }); ctl.v.forEach((c, i) => { c.set(st.v[i]); c.relabel(); });
    info.innerHTML = ''; let ro = '';
    if (M === 'lgs') {
      const ty = lgsType(st.sys, st.d); see(`L:${st.sys}:${st.d}:${ty}`);
      info.append(line('E1: ' + eqText(E1.slice(0, 3), 4), 'coords-p'), line('E2: ' + eqText(E2.slice(0, 3), 4)), line('E3: ' + eqText(E3L[st.sys], st.d), 'coords-q'));
      if (!H) {
        if (ty === 'point') { const s = solA(st.d); info.append(line(`L = { ${vf(s)} }`)); ro = T(STR.point); }
        else if (ty === 'line') { info.append(line('L: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2)')); ro = T(st.sys === 'B' ? STR.lineB : STR.lineC); }
        else { info.append(line('L = { }')); ro = T(st.sys === 'B' ? STR.noneB : STR.noneC); }
      }
    } else if (M === 'gauss') {
      see('g:' + st.step); const S = GAUSS[st.step], nm = ['E1', st.step >= 1 ? "E2'" : 'E2', st.step >= 3 ? "E3''" : st.step >= 2 ? "E3'" : 'E3'];
      info.append(line(T([STR.g0, STR.g1, STR.g2, STR.g3, STR.g4][st.step])));
      S.forEach((r, i) => info.append(line(`${st.step === 4 ? '' : nm[i] + ': '}${eqText(r.slice(0, 3), r[3])}`, ['coords-p', 'space-eq', 'coords-q'][i])));
      ro = H ? '' : T(STR.gro);
    } else if (M === 'det') {
      const Mk = withK(PRE[st.pre], st.k), D = det(Mk); see(`D:${st.pre}:${st.k}:${Math.round(D * 100) / 100}`);
      matLines(Mk, 'M').forEach(t => info.append(line(t)));
      if (!H) info.append(line(`det M = ${fmt(D)}`, 'coords-q'));
      ro = H ? '' : T(STR.detRo).replace('{d}', fmt(D)).replace('{v}', fmt(Math.abs(D))).replace('{o}', Math.abs(D) < 1e-9 ? T(STR.flat) : D < 0 ? T(STR.neg) : '');
    } else {
      const A = EIG[st.A], r = eigInfo(A, st.v);
      see(`e:${st.A}:${key(st.v)}:${r.zero ? 'z' : r.ok ? Math.round(r.l * 100) / 100 : 'n'}`);
      matLines(A, 'A').forEach(t => info.append(line(t)));
      info.append(line(`v⃗ = ${vf(st.v)}`, 'coords-p'));
      if (!r.zero) info.append(line(`A · v⃗ = ${H ? '?' : vf(r.Av)}`, 'coords-q'));
      ro = H ? '' : r.zero ? T(STR.zero) : r.ok ? T(STR.eigY).replaceAll('{l}', fmt(r.l)) : T(STR.eigN);
    }
    readout.innerHTML = I18N.vec(ro); readout.style.display = ro ? '' : 'none';
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if (cfg.v) st.v = cfg.v.slice();
      ['mode', 'sys', 'd', 'step', 'pre', 'k', 'A'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const BOX = [[-4, 4], [-4, 4], [-1, 4.5]];
/** polygon (in x₁x₂x₃ coordinates) where the plane n·x = d meets the drawing box; [] if it misses */
function planePoly(n, d) {
  const pts = [], c = [0, 1, 2].map(i => BOX[i]);
  for (let ax = 0; ax < 3; ax++) {
    const o = [0, 1, 2].filter(i => i !== ax);
    for (const u of c[o[0]]) for (const w of c[o[1]]) {
      if (Math.abs(n[ax]) < 1e-12) continue;
      const p = []; p[o[0]] = u; p[o[1]] = w; p[ax] = (d - n[o[0]] * u - n[o[1]] * w) / n[ax];
      if (p[ax] >= c[ax][0] - 1e-9 && p[ax] <= c[ax][1] + 1e-9) pts.push(p);
    }
  }
  if (pts.length < 3) return [];
  const cen = [0, 1, 2].map(i => pts.reduce((s, p) => s + p[i], 0) / pts.length);
  const nn = n.map(x => x / Math.hypot(...n)), a = Math.abs(nn[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const e1 = cross(nn, a), e1n = e1.map(x => x / Math.hypot(...e1)), e2 = cross(nn, e1n);
  const uniq = []; pts.forEach(p => { if (!uniq.some(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) < 1e-6)) uniq.push(p); });
  return uniq.sort((p, q) => Math.atan2(dot(p.map((x, i) => x - cen[i]), e2), dot(p.map((x, i) => x - cen[i]), e1n)) - Math.atan2(dot(q.map((x, i) => x - cen[i]), e2), dot(q.map((x, i) => x - cen[i]), e1n)));
}
const PCOL = [0xd0503a, 0x2c63b8, 0x3f9a4a];

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(3.2, 2.9, 4.3), target: V3(0.1, 0.9, 0.2), fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45 });
  const { scene, camera, controls } = bench;
  setupSpace(scene);
  const CAMS = { lgs: [V3(2.7, 2.45, 3.6), V3(0.1, 0.85, 0.15)], det: [V3(1.55, 1.45, 2.15), V3(0.25, 0.55, 0.2)] };
  let mode0 = '';
  const dyn = new THREE.Group(); scene.add(dyn);
  const poly = (P, color, op = 0.26) => {
    const g = new THREE.Group(); if (P.length < 3) return g;
    const pos = []; for (let i = 1; i < P.length - 1; i++) [P[0], P[i], P[i + 1]].forEach(p => { const w = W(...p); pos.push(w.x, w.y, w.z); });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false })));
    for (let i = 0; i < P.length; i++) g.add(rod(W(...P[i]), W(...P[(i + 1) % P.length]), color, 0.004));
    return g;
  };
  const ball = (p, color, r = 0.04) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color, roughness: 0.3 })); m.position.copy(W(...p)); return m; };
  const lab = (text, p, color, off = V3(0.07, 0.08, 0.05), size = 0.15) => { const s = sprite(text, color, size); s.position.copy(W(...p)).add(off); return s; };
  const clipLine = (p0, dir) => { let lo = -1e9, hi = 1e9; for (let i = 0; i < 3; i++) { if (Math.abs(dir[i]) < 1e-12) { if (p0[i] < BOX[i][0] || p0[i] > BOX[i][1]) return null; continue; } const a = (BOX[i][0] - p0[i]) / dir[i], b = (BOX[i][1] - p0[i]) / dir[i]; lo = Math.max(lo, Math.min(a, b)); hi = Math.min(hi, Math.max(a, b)); } return lo < hi ? [p0.map((x, i) => x + lo * dir[i]), p0.map((x, i) => x + hi * dir[i])] : null; };
  const para = (a, b, c, color, op) => {   // parallelepiped spanned by column vectors a, b, c
    const g = new THREE.Group(), O = [0, 0, 0], S = (...vs) => vs.reduce((s, v) => s.map((x, i) => x + v[i]), [0, 0, 0]);
    const corners = [O, a, b, c, S(a, b), S(a, c), S(b, c), S(a, b, c)];
    const faces = [[0, 1, 4, 2], [0, 1, 5, 3], [0, 2, 6, 3], [7, 6, 2, 4], [7, 5, 1, 4], [7, 6, 3, 5]];
    faces.forEach(f => g.add(poly(f.map(i => corners[i]), color, op)));
    return g;
  };
  let k0 = '';
  function sync() {
    const st = flat.state, H = st.hide;
    const k2 = JSON.stringify([st.mode, st.sys, st.d, st.step, st.pre, st.k, st.A, st.v, H]);
    if (k2 === k0) return; k0 = k2;
    const cm = st.mode === 'lgs' || st.mode === 'gauss' ? 'lgs' : 'det';
    if (cm !== mode0) { mode0 = cm; camera.position.copy(CAMS[cm][0]); controls.target.copy(CAMS[cm][1]); controls.update(); }
    dyn.clear();
    if (st.mode === 'lgs' || st.mode === 'gauss') {
      const S = st.mode === 'lgs' ? [E1, E2, [...E3L[st.sys], st.d]] : GAUSS[st.step];
      const names = st.mode === 'lgs' ? ['E1', 'E2', 'E3'] : ['E1', st.step >= 1 ? "E2'" : 'E2', st.step >= 3 ? "E3''" : st.step >= 2 ? "E3'" : 'E3'];
      S.forEach((r, i) => { const P = planePoly(r.slice(0, 3), r[3]); dyn.add(poly(P, PCOL[i])); if (P.length && !(st.mode === 'gauss' && st.step === 4)) dyn.add(lab(names[i], P[0], '#' + PCOL[i].toString(16).padStart(6, '0'))); });
      if (!H) {
        const ty = st.mode === 'lgs' ? lgsType(st.sys, st.d) : 'point';
        if (ty === 'point') { const s = st.mode === 'lgs' ? solA(st.d) : [1, 1, 2]; dyn.add(ball(s, 0x222222)); dyn.add(lab('S', s, '#222222', V3(0.07, 0.1, 0.05), 0.15)); }
        else if (ty === 'line') { const seg = clipLine([4, 0, 0], [-3, 1, 2]); if (seg) dyn.add(rod(W(...seg[0]), W(...seg[1]), 0x222222, 0.014)); }
      }
    } else if (st.mode === 'det') {
      const Mk = withK(PRE[st.pre], st.k), cols = [0, 1, 2].map(j => Mk.map(r => r[j]));
      dyn.add(para([1, 0, 0], [0, 1, 0], [0, 0, 1], 0x999999, 0.06));
      dyn.add(para(cols[0], cols[1], cols[2], 0x8a5bb8, Math.abs(det(Mk)) < 1e-9 ? 0.35 : 0.18));
      cols.forEach((c, i) => { dyn.add(arrow(W(0, 0, 0), W(...c), PCOL[i], 0.012)); dyn.add(lab(`m${'₁₂₃'[i]}`, c, '#' + PCOL[i].toString(16).padStart(6, '0'))); });
    } else {
      const A = EIG[st.A], r = eigInfo(A, st.v);
      if (!r.zero) {
        const seg = clipLine([0, 0, 0], st.v); if (seg) { const n = 40; for (let i = 0; i < n; i += 2) dyn.add(rod(W(...seg[0]).lerp(W(...seg[1]), i / n), W(...seg[0]).lerp(W(...seg[1]), (i + 1) / n), 0x2c63b8, 0.003)); }
        dyn.add(arrow(W(0, 0, 0), W(...st.v), 0x2c63b8, 0.014)); dyn.add(lab('v⃗', st.v, '#2c63b8'));
        if (!H) { dyn.add(arrow(W(0, 0, 0), W(...r.Av), 0xd0632c, 0.011)); dyn.add(lab('A·v⃗', r.Av, '#d0632c', V3(0.07, -0.1, 0.05))); }
      }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.lin3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
