/* Vektoren – Matrizen als Abbildungen / 矩阵：空间中的变换 / matrices as maps (ES module).
   A 3×3 matrix M maps every point P to M·P. The figure is the cube [0, 2]³ with coloured faces (x₁ = 2 red, x₂ = 2 green,
   x₃ = 2 blue, the others cream). The arrows show M·e⃗₁, M·e⃗₂, M·e⃗₃ – the columns of M. det M is the volume factor.
   Presets: 'id' (unit matrix), 'stretch' (diag(1, 1, k), k 0.5…2), 'rot' (rotation about the x₃-axis by φ, 0…360°, from
   x₁ towards x₂), 'shear' (x₂ + q·x₃, q −1…1), 'mirror' (x₂ → −x₂), 'proj' (shadow on the ground for the sun
   s⃗ = (0 | q | −1): x₂ + q·x₃, x₃ → 0).
   Same axes as sims/coords3d.js (x₁ towards the viewer, x₂ right, x₃ up).
   apply(cfg) keys: p (preset), k, phi, q, reset (clears seen), locked (any of 'p', 'k', 'phi', 'q')
   state.res: { M (rows), det, vol }; seen: 'p:<preset>', 'k:<k>', 'rot:<phi>', 'shear:<q>', 'proj:<q>'
   Registers window.Sims.matrix3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
import { setupSpace, arrow, W, rod, V3, AX_COL } from './coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const PRESETS = ['id', 'stretch', 'rot', 'shear', 'mirror', 'proj'];
const STR = {
  p: { de: 'Abbildung', zh: '变换', en: 'Map' },
  id: { de: 'Einheitsmatrix', zh: '单位矩阵', en: 'Identity' },
  stretch: { de: 'Streckung', zh: '伸缩', en: 'Stretch' },
  rot: { de: 'Drehung', zh: '旋转', en: 'Rotation' },
  shear: { de: 'Scherung', zh: '错切', en: 'Shear' },
  mirror: { de: 'Spiegelung', zh: '镜像', en: 'Reflection' },
  proj: { de: 'Projektion', zh: '投影', en: 'Projection' },
  k: { de: 'Streckfaktor k (in x₃-Richtung)', zh: '伸缩系数 k（x₃ 方向）', en: 'Stretch factor k (in x₃-direction)' },
  phi: { de: 'Drehwinkel φ (um die x₃-Achse)', zh: '旋转角 φ（绕 x₃ 轴）', en: 'Angle φ (about the x₃-axis)' },
  q: { de: 'Verschiebung q (pro Höheneinheit)', zh: '错切量 q（每单位高度）', en: 'Shift q (per unit of height)' },
  vol: { de: 'det M = {d} · Volumen des Würfels: 8 → {v}', zh: 'det M = {d} · 正方体的体积：8 → {v}', en: 'det M = {d} · volume of the cube: 8 → {v}' },
  flip: { de: ' (det < 0: die Figur ist gespiegelt)', zh: '（det < 0：图形被镜像了）', en: ' (det < 0: the figure is mirrored)' },
  flat: { de: ' (det = 0: der Würfel ist plattgedrückt)', zh: '（det = 0：正方体被压扁了）', en: ' (det = 0: the cube is squashed flat)' },
  cols: { de: 'Spalten = Bilder der drei Einheitsvektoren', zh: '各列 = 三个单位向量的像', en: 'columns = images of the three unit vectors' },
  schem: { de: 'Die Matrix', zh: '矩阵', en: 'The matrix' }
};
const fmt = v => { const r = Math.round(v * 100) / 100, d = Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 1000) / 100) ? 1 : 2; return (Math.abs(r) < 1e-9 ? '' : r < 0 ? '−' : '') + I18N.num(Math.abs(r), d); };

export function matrix(st) {
  const c = Math.cos(st.phi * Math.PI / 180), s = Math.sin(st.phi * Math.PI / 180);
  const z = x => Math.abs(x) < 1e-12 ? 0 : x;
  switch (st.p) {
    case 'stretch': return [[1, 0, 0], [0, 1, 0], [0, 0, st.k]];
    case 'rot': return [[z(c), z(-s), 0], [z(s), z(c), 0], [0, 0, 1]];
    case 'shear': return [[1, 0, 0], [0, 1, st.q], [0, 0, 1]];
    case 'mirror': return [[1, 0, 0], [0, -1, 0], [0, 0, 1]];
    case 'proj': return [[1, 0, 0], [0, 1, st.q], [0, 0, 0]];
    default: return [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  }
}
const det3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
export const apply3 = (m, p) => m.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]);

function makeFlat(init) {
  const st = Object.assign({ p: 'id', k: 2, phi: 0, q: 0, seen: [], locked: [], res: {} }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    const M = matrix(st), d = det3(M);
    st.res = { M, det: Math.abs(d) < 1e-12 ? 0 : d, vol: 8 * Math.abs(d) };
    see('p:' + st.p);
    if (st.p === 'stretch') see('k:' + st.k);
    if (st.p === 'rot') see('rot:' + st.phi);
    if (st.p === 'shear' || st.p === 'proj') see(st.p + ':' + st.q);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.p = Controls.segmented({ label: () => T(STR.p), value: st.p, options: PRESETS.map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('p')) { ctl.p.set(st.p); return; } st.p = v; update(); } });
    ctl.k = Controls.slider({ label: () => T(STR.k), min: 0.5, max: 2, step: 0.5, value: st.k, format: v => fmt(v), onChange: v => { if (locked('k')) return; st.k = v; update(); } });
    ctl.phi = Controls.slider({ label: () => T(STR.phi), min: 0, max: 360, step: 15, value: st.phi, format: v => v + '°', onChange: v => { if (locked('phi')) return; st.phi = v; update(); } });
    ctl.q = Controls.slider({ label: () => T(STR.q), min: -1, max: 1, step: 0.5, value: st.q, format: v => fmt(v) || '0', onChange: v => { if (locked('q')) return; st.q = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    ctl.p.el.classList.add('is-many');
    controls.append(ctl.p.el, ctl.k.el, ctl.phi.el, ctl.q.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), M = st.res.M;
    const X0 = 96, CW = 62, Y0 = 34, RH = 36, cols = AX_COL.map(c => '#' + c.toString(16).padStart(6, '0'));
    s.txt(52, Y0 + RH + 6, 'M =', 22, 'middle', 'var(--text)', 700);
    const br = (x, dir) => s.el('path', { d: `M${x + dir * 8},${Y0 - 20} h${-dir * 8} v${3 * RH + 4} h${dir * 8}`, style: 'fill:none;stroke:var(--text);stroke-width:2' });
    br(X0 - 4, 1); br(X0 + 3 * CW + 4, -1);
    for (let j = 0; j < 3; j++) {
      s.el('rect', { x: X0 + j * CW + 4, y: Y0 - 18, width: CW - 8, height: 3 * RH, rx: 8, style: `fill:${cols[j]};fill-opacity:.1` });
      for (let i = 0; i < 3; i++) s.txt(X0 + j * CW + CW / 2, Y0 + i * RH + 6, fmt(M[i][j]) || '0', 20, 'middle', cols[j], 700);
    }
    s.txt(170, 168, T(STR.cols), 12, 'middle', 'var(--muted)', 600);
  }
  function update() {
    compute();
    const r = st.res;
    ctl.p.set(st.p); ctl.p.disable(locked('p'));
    ctl.k.set(st.k); ctl.k.disable(locked('k')); ctl.k.el.style.display = st.p === 'stretch' ? '' : 'none';
    ctl.phi.set(st.phi); ctl.phi.disable(locked('phi')); ctl.phi.el.style.display = st.p === 'rot' ? '' : 'none';
    ctl.q.set(st.q); ctl.q.disable(locked('q')); ctl.q.el.style.display = st.p === 'shear' || st.p === 'proj' ? '' : 'none';
    readout.innerHTML = I18N.vec(T(STR.vol).replace('{d}', fmt(r.det) || '0').replace('{v}', fmt(r.vol) || '0') + (r.det < 0 ? T(STR.flip) : r.det === 0 ? T(STR.flat) : ''));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['p', 'k', 'phi', 'q'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['p', 'k', 'phi', 'q'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const CUBE = [[0, 0, 0], [2, 0, 0], [2, 2, 0], [0, 2, 0], [0, 0, 2], [2, 0, 2], [2, 2, 2], [0, 2, 2]];
const FACES = [ // corner indices, colour
  [[1, 2, 6, 5], 0xe9a493], [[3, 2, 6, 7], 0x9fd2a9], [[4, 5, 6, 7], 0x9fc2ea],
  [[0, 3, 7, 4], 0xf3ecdd], [[0, 1, 5, 4], 0xf3ecdd], [[0, 1, 2, 3], 0xf3ecdd]
];
const EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(2.6, 2.0, 3.3), target: V3(0.1, 0.55, 0.15),
    fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  setupSpace(scene);
  // the original cube, dashed
  EDGES.forEach(([a, b]) => {
    const P = W(...CUBE[a]), Q = W(...CUBE[b]);
    for (let k = 0; k < 8; k++) scene.add(rod(P.clone().lerp(Q, k / 8), P.clone().lerp(Q, (k + 0.5) / 8), 0x9aa5a0, 0.004));
  });
  const faces = FACES.map(([idx, col]) => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(18), 3));
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: col, roughness: 0.6, side: THREE.DoubleSide, transparent: true, opacity: 0.88, polygonOffset: true, polygonOffsetFactor: 1 }));
    scene.add(m); return { idx, m };
  });
  const dyn = new THREE.Group(); scene.add(dyn);
  let key = '';
  function sync() {
    const st = flat.state, M = st.res.M, k2 = JSON.stringify(M);
    if (k2 === key) return; key = k2;
    const img = CUBE.map(p => W(...apply3(M, p)));
    faces.forEach(({ idx, m }) => {
      const [a, b, c, d] = idx.map(i => img[i]), arr = m.geometry.attributes.position.array;
      [a, b, c, a, c, d].forEach((p, i) => { arr[3 * i] = p.x; arr[3 * i + 1] = p.y + 0.001; arr[3 * i + 2] = p.z; });
      m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals(); m.geometry.computeBoundingSphere();
    });
    dyn.clear();
    EDGES.forEach(([a, b]) => { if (img[a].distanceTo(img[b]) > 1e-6) dyn.add(rod(img[a], img[b], 0x3b4a45, 0.006)); });
    [0, 1, 2].forEach(j => { const e = [0, 0, 0]; e[j] = 1; dyn.add(arrow(W(0, 0, 0), W(...apply3(M, e)), AX_COL[j], 0.016)); });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.matrix3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, { de: 'Ziehen: Ansicht drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate the view · scroll: zoom' });
