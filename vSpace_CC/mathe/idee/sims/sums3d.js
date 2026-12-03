/* Mathematische Intuition – Summen aus Bauklötzen in 3D (ES module). Logic, controls and 2D view from sims/sums.js.
   Every piece is a rigid set of unit cubes. At join = 0 it stands upright on its own place on the table; at join = 1
   it sits in the finished shape. In between it flies on an arc while turning (quaternion slerp), pieces one after another.
   The six pyramids: piece k is the stepped pyramid (layers 1², 2², …, n², corner-aligned), mapped into the box
   n × (n + 1) × (2n + 1) by a signed axis permutation (found by an exact-cover search and checked for n = 1 … 9).
   Registers window.Sims.sums3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { odd: { de: 'Die Winkel als Quadrat', zh: '直角拼成的正方形', en: 'The angles as a square' },
           gauss: { de: 'Zwei Treppen als Rechteck', zh: '两个台阶拼成的长方形', en: 'Two staircases as a rectangle' },
           sq: { de: 'Sechs Pyramiden als Quader', zh: '六座金字塔拼成长方体', en: 'Six pyramids as a cuboid' } }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* --- piece geometry (in cube units, world axes: x right, y up, z towards the viewer) --- */
const mean = cells => { const c = [0, 0, 0]; cells.forEach(p => { c[0] += p[0] + 0.5; c[1] += p[1] + 0.5; c[2] += p[2] + 0.5; }); return c.map(v => v / cells.length); };
const ID3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
const apply3 = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const det = A => A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]);

export function makePieces(mode, n) {
  const P = [];
  if (mode === 'odd') {
    // angle k: cells with max(x, z) = k − 1 in the n × n square on the table; spread out along the diagonal at the start
    for (let k = 1; k <= n; k++) {
      const cells = [];
      for (let x = 0; x < n; x++) for (let z = 0; z < n; z++) if (Math.max(x, z) === k - 1) cells.push([x, 0, z]);
      const c = mean(cells), fin = [c[0] - n / 2, c[1], c[2] - n / 2];
      P.push({ cells, c, R: ID3, Pe: fin, Ps: [fin[0] + (k - 1) * 0.9, fin[1], fin[2] + (k - 1) * 0.9] });
    }
  } else if (mode === 'gauss') {
    // staircase: column i has i + 1 cubes (a wall in the x-y plane); the second one is turned by 180° about z and set on top
    const cells = [];
    for (let i = 0; i < n; i++) for (let h = 0; h <= i; h++) cells.push([i, h, 0]);
    const c = mean(cells), off = [n / 2, 0, 0.5];
    const finA = [c[0] - off[0], c[1], c[2] - off[2]];
    // B: (x, y) → (n − x, n + 1 − y) for the cube centres
    const finB = [n - c[0] - off[0], n + 1 - c[1], c[2] - off[2]];
    // at the start both stand side by side (gap 2.4); the first slides to the middle, the second turns over onto it
    P.push({ cells, c, R: ID3, Ps: [finA[0] - n / 2 - 1.2, finA[1], finA[2]], Pe: finA });
    P.push({ cells, c, R: [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], Ps: [finA[0] + n / 2 + 1.2, finA[1], finA[2]], Pe: finB });
  } else {
    // stepped pyramid: layer of height h (0 = bottom) is (n − h) × (n − h), aligned at the corner x = z = 0
    const cells = [];
    for (let h = 0; h < n; h++) for (let x = 0; x < n - h; x++) for (let z = 0; z < n - h; z++) cells.push([x, h, z]);
    const c = mean(cells);
    // placements in the box (coordinates b0, b1, b2 of n × (n+1) × (2n+1)) from the search: [perm, signs, offset];
    // the search used shape coordinates s = (x, z, h) and b = M·s − min + offset
    const PL = [[[1, 0, 2], 0, [0, 0, 0]], [[2, 1, 0], 5, [0, 0, 1]], [[1, 2, 0], 1, [0, 0, n + 1]],
                [[1, 2, 0], 6, [0, 1, 0]], [[2, 1, 0], 2, [0, 1, n]], [[1, 0, 2], 7, [0, 1, n + 1]]];
    const S = [[1, 0, 0], [0, 0, 1], [0, 1, 0]];             // local (x, h, z) → s = (x, z, h)
    const Wm = [[0, 0, 1], [1, 0, 0], [0, 1, 0]];            // box b → world: X = b2, Y = b0, Z = b1 (box lies flat)
    const Sw = [[0, 0, 1], [0, 1, 0], [1, 0, 0]];            // local mirror x ↔ z: maps the pyramid onto itself
    const D = [n, n + 1, 2 * n + 1];
    PL.forEach(([p, sg, off], k) => {
      const M = p.map((pi, i) => [0, 1, 2].map(j => (j === pi ? ((sg >> i) & 1 ? -1 : 1) : 0)));
      const MS = mul(M, S);
      const mn = [0, 1, 2].map(i => Math.min(...cells.map(q => apply3(MS, q)[i])));
      // world position of a cube centre in the finished box
      const centre = q => { const b = apply3(MS, q).map((v, i) => v - mn[i] + off[i] + 0.5); return [b[2] - D[2] / 2, b[0], b[1] - D[1] / 2]; };
      // the rigid motion has linear part Wm·M·S; a mirror (det −1) is turned into a rotation with the pyramid's own symmetry
      let E = mul(Wm, MS);
      if (det(E) < 0) E = mul(E, Sw);
      const Pe = mean(cells.map(q => centre(q).map(v => v - 0.5)));
      const col = k % 3, row = Math.floor(k / 3);
      P.push({ cells, c, R: E, Pe, Ps: [(col - 1) * (n + 1.6), c[1], row ? n * 0.5 + 1.2 : -(n * 0.5 + 1.7)], centre });
    });
  }
  return P;
}

function matQuat(R) {
  const m = new THREE.Matrix4().set(R[0][0], R[0][1], R[0][2], 0, R[1][0], R[1][1], R[1][2], 0, R[2][0], R[2][1], R[2][2], 0, 0, 0, 0, 1);
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.8, 2.0, 2.8), target: V3(0, 0.3, 0),
    fov: 34, minDistance: 1.4, maxDistance: 9, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const PAL = window.Sims.sums.PAL;
  let built = '', mesh = null, pieces = [], U = 0.1;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x24302c, transparent: true, opacity: 0.35 });
  let edges = null;
  const lab = bench.label(V3(0, 0, 0), { offset: V3(0, 0.14, 0) });
  const pLabs = [];

  function build() {
    const st = flat.state, n = st.n, mode = st.mode;
    if (mesh) { scene.remove(mesh); mesh.dispose(); }
    if (edges) { scene.remove(edges); edges.geometry.dispose(); }
    pieces = makePieces(mode, n);
    U = Math.min(0.16, (mode === 'sq' ? 1.5 : 1.15) / (mode === 'sq' ? 2 * n + 1 : n + 1.5));
    const count = pieces.reduce((s, p) => s + p.cells.length, 0);
    mesh = new THREE.InstancedMesh(geo, mat, count);
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false;
    let i = 0;
    const colr = new THREE.Color();
    pieces.forEach((p, k) => {
      p.q0 = new THREE.Quaternion(); p.q1 = matQuat(p.R); p.first = i;
      colr.set(PAL[k % PAL.length]);
      p.cells.forEach(() => mesh.setColorAt(i++, colr));
    });
    mesh.instanceColor.needsUpdate = true;
    scene.add(mesh);
    while (pLabs.length) pLabs.pop().remove();
    pieces.forEach((p, k) => {
      const l = bench.label(V3(0, 0, 0), { offset: V3(0, 0.1, 0) });
      l.el.style.color = '#' + new THREE.Color(PAL[k % PAL.length]).multiplyScalar(0.62).getHexString(); // darker: readable on white
      l.text = mode === 'odd' ? String(p.cells.length) : mode === 'gauss' ? `1 + … + ${n} = ${p.cells.length}` : `1² + … + ${n}² = ${p.cells.length}`;
      pLabs.push(l);
    });
    built = `${mode}|${n}`;
  }

  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(0.96, 0.96, 0.96);
  function sync() {
    const st = flat.state;
    if (built !== `${st.mode}|${st.n}`) build();
    const n = st.n, np = pieces.length, lagStep = np > 1 ? Math.min(0.12, 0.5 / (np - 1)) : 0, span = 1 - lagStep * (np - 1);
    let top = 0;
    pieces.forEach((p, k) => {
      let t = Math.max(0, Math.min(1, (st.join - lagStep * k) / span));
      t = t * t * (3 - 2 * t);
      q.copy(p.q0).slerp(p.q1, t);
      const pos = V3(p.Ps[0] + (p.Pe[0] - p.Ps[0]) * t, p.Ps[1] + (p.Pe[1] - p.Ps[1]) * t, p.Ps[2] + (p.Pe[2] - p.Ps[2]) * t);
      pos.y += Math.sin(Math.PI * t) * (st.mode === 'sq' ? n + 2 : 2.5);
      let maxY = -1e9;
      p.cells.forEach((cl, j) => {
        v.set(cl[0] + 0.5 - p.c[0], cl[1] + 0.5 - p.c[1], cl[2] + 0.5 - p.c[2]).applyQuaternion(q).add(pos).multiplyScalar(U);
        if (v.y > maxY) maxY = v.y;
        mtx.compose(v, q, sc.set(U * 0.96, U * 0.96, U * 0.96));
        mesh.setMatrixAt(p.first + j, mtx);
      });
      top = Math.max(top, maxY);
      pLabs[k].retarget(pos.clone().multiplyScalar(U).setY(maxY + U / 2));
      pLabs[k].show(st.join < 0.02 && (st.mode !== 'sq' || k === 0));
    });
    mesh.instanceMatrix.needsUpdate = true;
    const r = st.res;
    lab.retarget(V3(0, top + U / 2, 0));
    lab.show(st.join > 0.98);
    lab.text = st.mode === 'odd' ? `${n} × ${n} = ${r.whole}` : st.mode === 'gauss' ? `${n} × ${n + 1} = ${r.whole}` : `${n} × ${n + 1} × ${2 * n + 1} = ${r.whole}`;
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.sums3d = function (init) {
  const flat = window.Sims.sums(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem[flat.state.mode]); };
  return {
    get state() { return flat.state; },
    get flat() { return flat; },
    mount(stage, controls, api) {
      stage.classList.add('stage-3d');
      const benchEl = el('div', { class: 'bench' });
      const schem = el('div', { class: 'schematic' });
      schemTitle = el('div', { class: 'schematic-title' });
      const schemBody = el('div', { class: 'schematic-body' });
      schem.append(schemTitle, schemBody);
      hint = el('div', { class: 'bench-hint' });
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
window.Sims.sums3d.makePieces = makePieces; // testing aid
