/* Vektoren – Schatten und Parallelprojektion / 影子与平行投影 / shadows and parallel projection (ES module).
   The sun is so far away that all its rays are parallel: they share one direction vector s⃗ = (s₁ | s₂ | s₃) with
   s₁, s₂ ∈ −2…2 and s₃ ∈ −4…−1. A point P casts its shadow where the ray P + t·s⃗ meets the ground x₃ = 0:
   t = −p₃ / s₃, P' = P + t·s⃗. Figures: 'mast' (pole from F(0|0|0) to T(0|0|3)) and 'haus' (house on the square
   −1…1 × −1…1, walls 2 high, ridge from F₁(0|−1|3) to F₂(0|1|3)). The shadow is the convex hull of the shadows of all corners.
   Same axes as sims/coords3d.js (x₁ towards the viewer, x₂ right, x₃ up).
   apply(cfg) keys: s [s1,s2,s3], shape ('mast' | 'haus'), Z ([x1,x2] target on the ground or null), line (x₁ value of a
                    target line on the ground or null), reset (clears seen), locked (any of 's1', 's2', 's3', 'shape')
   state.res: { pts (figure points), sh (their shadows), top (shadow of T or of F₁), onZ, onLine }
   seen: 's|s1,s2,s3', 'shape|haus', 'Z' (shadow of T on Z), 'line' (ridge shadow on the line)
   Registers window.Sims.shadow3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d } from '../../idee/sims/wrap3d.js';
import { setupSpace, arrow, W, sprite, rod, V3, U, LIFT } from './coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  s: ['s₁', 's₂', 's₃'],
  shape: { de: 'Figur', zh: '物体', en: 'Figure' },
  mast: { de: 'Mast', zh: '旗杆', en: 'Pole' },
  haus: { de: 'Haus', zh: '房子', en: 'House' },
  onZ: { de: 'Die Schattenspitze liegt auf Z ✓', zh: '影子的顶端落在 Z 上 ✓', en: 'The tip of the shadow lies on Z ✓' },
  onLine: { de: 'Der Schatten der Firstkante liegt auf der Linie x₁ = {x} ✓', zh: '屋脊的影子落在直线 x₁ = {x} 上 ✓', en: 'The shadow of the ridge lies on the line x₁ = {x} ✓' },
  len: { de: 'Länge des Mastschattens: {l}', zh: '旗杆影子的长度：{l}', en: 'Length of the pole’s shadow: {l}' },
  schem: { de: 'Schattenrechnung', zh: '影子的计算', en: 'Shadow calculation' }
};
const fmt = v => { const r = Math.round(v * 100) / 100, d = Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 1000) / 100) ? 1 : 2; return (r < 0 ? '−' : '') + I18N.num(Math.abs(r), d); };
const vf = v => `(${v.map(fmt).join(' | ')})`;
const eq = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);

const SHAPES = {
  mast: { pts: [[0, 0, 0], [0, 0, 3]], names: ['F', 'T'], key: [1] },
  haus: {
    pts: [[1, -1, 0], [1, 1, 0], [-1, 1, 0], [-1, -1, 0], [1, -1, 2], [1, 1, 2], [-1, 1, 2], [-1, -1, 2], [0, -1, 3], [0, 1, 3]],
    names: ['', '', '', '', '', '', '', '', 'F₁', 'F₂'], key: [8, 9]
  }
};
export const shadowOf = (p, s) => { const t = -p[2] / s[2]; return [p[0] + t * s[0], p[1] + t * s[1], 0]; };

/** convex hull of 2D points [[x, y], …] (monotone chain), counter-clockwise */
function hull(P) {
  const p = P.map(a => a.slice()).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 1e-12) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 1e-12) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

function makeFlat(init) {
  const st = Object.assign({ s: [1, 1, -1], shape: 'mast', Z: null, line: null, seen: [], locked: [], res: {} }, init);
  let api = null, ctl = {}, info, readout, row;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    const F = SHAPES[st.shape], sh = F.pts.map(p => shadowOf(p, st.s));
    const top = sh[F.key[0]];
    const r = { pts: F.pts, sh, top, t: -F.pts[F.key[0]][2] / st.s[2] };
    r.onZ = st.shape === 'mast' && !!st.Z && Math.abs(top[0] - st.Z[0]) < 1e-9 && Math.abs(top[1] - st.Z[1]) < 1e-9;
    r.onLine = st.shape === 'haus' && st.line != null && F.key.every(k => Math.abs(sh[k][0] - st.line) < 1e-9);
    see('s|' + st.s.join(',')); see('shape|' + st.shape);
    if (r.onZ) see('Z'); if (r.onLine) see('line');
    st.res = r;
  }
  function build(stage, controls) {
    info = el('div', { class: 'coords-info space-info' });
    stage.append(info);
    ctl.s = [0, 1, 2].map(i => Controls.stepper({ label: () => STR.s[i], min: i === 2 ? -4 : -2, max: i === 2 ? -1 : 2, value: st.s[i], onChange: v => { if (locked('s' + (i + 1))) return; st.s[i] = v; update(); } }));
    ctl.shape = Controls.segmented({ label: () => T(STR.shape), value: st.shape, options: ['mast', 'haus'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('shape')) { ctl.shape.set(st.shape); return; } st.shape = v; update(); } });
    row = el('div', { class: 'lens-ctl' }, ...ctl.s.map(c => c.el));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(row, ctl.shape.el, readout);
  }
  const line = (text, cls = '') => el('div', { class: cls, html: I18N.vec(text) });
  function update() {
    compute();
    const r = st.res, F = SHAPES[st.shape];
    ctl.s.forEach((c, i) => { c.set(st.s[i]); c.disable(locked('s' + (i + 1))); });
    ctl.shape.set(st.shape); ctl.shape.disable(locked('shape'));
    info.innerHTML = '';
    info.append(line(`s⃗ = ${vf(st.s)}`, 'space-eq'));
    F.key.forEach(k => {
      const p = F.pts[k], t = -p[2] / st.s[2];
      const n = F.names[k];
      if (st.shape === 'mast') info.append(line(`${n}${vf(p)} → ${n}' = ${n} + ${fmt(t)} · s⃗`, 'space-eq'), line(`${n}'${vf(r.sh[k])}`, 'coords-p'));
      else info.append(line(`${n}' = ${n} + ${fmt(t)} · s⃗ = ${vf(r.sh[k])}`, 'space-eq shadow-pt'));
    });
    if (st.Z && st.shape === 'mast') info.append(line(`Z${vf([st.Z[0], st.Z[1], 0])}`, 'coords-q'));
    let ro = '';
    if (r.onZ) ro = T(STR.onZ);
    else if (r.onLine) ro = T(STR.onLine).replace('{x}', fmt(st.line));
    else if (st.shape === 'mast') ro = T(STR.len).replace('{l}', I18N.num(Math.hypot(r.top[0], r.top[1]), 2));
    readout.innerHTML = I18N.vec(ro); readout.style.display = ro ? '' : 'none';
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if (cfg.s) st.s = cfg.s.slice();
      ['shape', 'Z', 'line'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.s.forEach(c => c.relabel()); ctl.shape.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const SUN = 0xf2b632, SHADOW = 0x2b3236, BLUE = 0x2c63b8, RED = 0xc44832;

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(2.7, 2.3, 3.6), target: V3(0.1, 0.5, 0.25),
    fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  setupSpace(scene);
  // a wider ground, so that long shadows still lie on something
  const ground = new THREE.Mesh(new THREE.CircleGeometry(8.2 * U, 64), new THREE.MeshBasicMaterial({ color: 0xe9dcc0, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = LIFT - 0.002; ground.renderOrder = -1; scene.add(ground);
  const dyn = new THREE.Group(); scene.add(dyn);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd24a }));
  scene.add(sun);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.35, depthWrite: false }));
  sun.add(halo);
  const wallM = new THREE.MeshStandardMaterial({ color: 0xf1e6cf, roughness: 0.8, side: THREE.DoubleSide });
  const roofM = new THREE.MeshStandardMaterial({ color: 0xb4513a, roughness: 0.7, side: THREE.DoubleSide });
  const shM = new THREE.MeshBasicMaterial({ color: SHADOW, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const mesh = (tris, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flatMap(p => { const w = W(...p); return [w.x, w.y, w.z]; }), 3)); g.computeVertexNormals(); return new THREE.Mesh(g, mat); };
  const quad = (a, b, c, d) => [a, b, c, a, c, d];
  const P = SHAPES.haus.pts;
  // walls (gable ends are pentagons), roof
  const walls = [].concat(quad(P[0], P[1], P[5], P[4]), quad(P[2], P[3], P[7], P[6]),
    quad(P[3], P[0], P[4], P[7]), [P[7], P[4], P[8]], quad(P[1], P[2], P[6], P[5]), [P[5], P[6], P[9]]);
  const roof = [].concat(quad(P[4], P[5], P[9], P[8]), quad(P[6], P[7], P[8], P[9]));
  const house = new THREE.Group(); house.add(mesh(walls, wallM), mesh(roof, roofM)); scene.add(house);
  const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [5, 6], [6, 7], [7, 4], [4, 8], [7, 8], [5, 9], [6, 9], [8, 9]];
  edges.forEach(([a, b]) => house.add(rod(W(...P[a]), W(...P[b]), 0x6d5a44, 0.005)));
  const pole = new THREE.Group();
  pole.add(rod(W(0, 0, 0), W(0, 0, 3), 0x5f6b72, 0.018));
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 14), new THREE.MeshStandardMaterial({ color: RED, roughness: 0.3 })); ball.position.copy(W(0, 0, 3)); pole.add(ball);
  const tLab = sprite('T', '#c44832', 0.14); tLab.position.copy(W(0, 0, 3)).add(V3(-0.08, 0.08, 0)); pole.add(tLab);
  scene.add(pole);

  let key = '';
  function sync() {
    const st = flat.state, r = st.res, k2 = [st.s.join(','), st.shape, st.Z, st.line].join('|');
    if (k2 === key) return; key = k2;
    dyn.clear();
    const mast = st.shape === 'mast';
    pole.visible = mast; house.visible = !mast;
    const sw = W(...st.s).sub(W(0, 0, 0)).normalize(); // world direction of the rays
    sun.position.copy(W(0, 0, 1.5)).addScaledVector(sw, -2.4);
    // shadow polygon
    const h = hull(r.sh.map(p => [p[0], p[1]]));
    if (h.length >= 3) {
      const tris = []; for (let i = 1; i < h.length - 1; i++) tris.push([...h[0], 0], [...h[i], 0], [...h[i + 1], 0]);
      const m = mesh(tris, shM); m.position.y = 0.003; dyn.add(m);
    } else { // pole straight under the sun: a dot
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), shM); d.rotation.x = -Math.PI / 2; d.position.copy(W(0, 0, 0)).add(V3(0, 0.003, 0)); dyn.add(d);
    }
    if (mast && Math.hypot(r.top[0], r.top[1]) > 1e-9) dyn.add(rod(W(0, 0, 0).add(V3(0, 0.004, 0)), W(...r.top).add(V3(0, 0.004, 0)), SHADOW, 0.016));
    // rays through the key points, an arrow s⃗ on the first one
    const F = SHAPES[st.shape];
    F.key.forEach((k, j) => {
      const p = W(...F.pts[k]), q = W(...r.sh[k]);
      dyn.add(rod(p.clone().addScaledVector(sw, -0.7), q, SUN, 0.006));
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), new THREE.MeshStandardMaterial({ color: 0x24302c })); dot.position.copy(q); dyn.add(dot);
      const lab = sprite(F.names[k] + '\'', '#24302c', 0.13); lab.position.copy(q).add(V3(0.07, 0.07, 0.05)); dyn.add(lab);
      if (j === 0) {
        const a = W(...F.pts[k].map((x, i) => x - st.s[i])), b = W(...F.pts[k]);
        dyn.add(arrow(a, b, 0xd08a10, 0.011));
        const sl = sprite('s⃗', '#b0740a', 0.15); sl.position.copy(a).lerp(b, 0.5).add(V3(-0.09, 0.05, 0)); dyn.add(sl);
      }
    });
    if (!mast) F.key.forEach(k => { const lab = sprite(F.names[k], '#8a3a26', 0.12); lab.position.copy(W(...F.pts[k])).add(V3(0, 0.09, 0)); dyn.add(lab); });
    if (mast && st.Z) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.035, 0.055, 28), new THREE.MeshBasicMaterial({ color: BLUE, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.copy(W(st.Z[0], st.Z[1], 0)).add(V3(0, 0.006, 0)); dyn.add(ring);
      const zl = sprite('Z', '#2c63b8', 0.14); zl.position.copy(W(st.Z[0], st.Z[1], 0)).add(V3(-0.1, 0.08, 0)); dyn.add(zl);
    }
    if (!mast && st.line != null) {
      for (let x = -7; x < 7; x += 0.5) dyn.add(rod(W(st.line, x, 0).add(V3(0, 0.005, 0)), W(st.line, x + 0.3, 0).add(V3(0, 0.005, 0)), BLUE, 0.007));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.shadow3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, { de: 'Ziehen: Ansicht drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate the view · scroll: zoom' });
