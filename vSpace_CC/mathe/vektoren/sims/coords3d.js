/* Vektoren – räumliches Koordinatensystem in 3D (ES module). Logic, controls and info from sims/coords.js.
   Axes: x₁ → world +z (towards the viewer), x₂ → world +x, x₃ → world +y; 1 unit = 0.25. A grid lies in the x₁x₂-plane,
   tick numbers sit on the axes. P is a red ball; its way from the origin (x₁, then x₂, then x₃) is drawn as coloured
   dashed segments, plus a dotted drop line to the floor. Q is a blue ball with a grey way.
   Mode 'vec': the figure (red), its image moved by v (purple) with an arrow from every point to its image, and an
   optional target figure (blue). Registers window.Sims.coords3d. */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate the view · scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Der Punkt P', zh: '点 P', en: 'The point P' }
};
const U = 0.25, LIFT = 0.35;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
// maths (x1, x2, x3) → world
const W = (a, b, c) => V3(b * U, c * U + LIFT, a * U);
const AX_COL = [0xc44832, 0x2f8a4a, 0x2f6fae];

function sprite(text, color = '#24302c', size = 0.13) {
  const vec = text.includes('\u20D7'); text = text.replace(/\u20D7/g, '');
  const tex = makeCanvasTexture(128, 128, (g, w) => {
    g.fillStyle = color; g.strokeStyle = color; g.font = '700 70px "Space Grotesk", Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, w / 2, w / 2 + (vec ? 12 : 4));
    if (vec) { // arrow above the letter
      const half = Math.max(18, g.measureText(text).width / 2); g.lineWidth = 6;
      g.beginPath(); g.moveTo(w / 2 - half, 26); g.lineTo(w / 2 + half - 6, 26); g.stroke();
      g.beginPath(); g.moveTo(w / 2 + half + 4, 26); g.lineTo(w / 2 + half - 12, 16); g.lineTo(w / 2 + half - 12, 36); g.closePath(); g.fill();
    }
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
  s.scale.set(size, size, 1);
  return s;
}
function rod(p, q, color, r = 0.012) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, p.distanceTo(q), 10), new THREE.MeshStandardMaterial({ color, roughness: 0.4 }));
  m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), q.clone().sub(p).normalize());
  return m;
}

/** Plinth, grid in the x₁x₂-plane, the three axes with arrow heads, names and ticks, and the label O. */
export function setupSpace(scene) {
  // a low white plinth so the system floats above the table: x₃ can be negative
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.02, 2.3), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 })); plinth.position.y = 0.01; plinth.receiveShadow = true; scene.add(plinth);
  // grid in the x1x2-plane
  const grid = new THREE.Group(); scene.add(grid);
  const gm = new THREE.LineBasicMaterial({ color: 0x9aa5a0, transparent: true, opacity: 0.55 });
  for (let k = -4; k <= 4; k++) {
    grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([W(k, -4, 0), W(k, 4, 0)]), gm));
    grid.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([W(-4, k, 0), W(4, k, 0)]), gm));
  }
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8 * U, 8 * U), new THREE.MeshBasicMaterial({ color: 0xdfe8ef, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = LIFT; scene.add(floor);
  // axes with arrow heads, names and ticks
  const ends = [[W(-4.6, 0, 0), W(4.8, 0, 0)], [W(0, -4.6, 0), W(0, 4.8, 0)], [W(0, 0, -1.3), W(0, 0, 4.8)]];
  ends.forEach(([a, b], i) => {
    scene.add(rod(a, b, AX_COL[i], 0.009));
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 16), new THREE.MeshStandardMaterial({ color: AX_COL[i] }));
    head.position.copy(b); head.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); scene.add(head);
    const name = sprite(['x₁', 'x₂', 'x₃'][i], '#' + AX_COL[i].toString(16).padStart(6, '0'), 0.2); name.position.copy(b).add(V3(0.08, 0.1, 0.06)); scene.add(name);
    for (let k = (i === 2 ? -1 : -4); k <= 4; k++) {
      if (!k) continue;
      const pos = i === 0 ? W(k, 0, 0) : i === 1 ? W(0, k, 0) : W(0, 0, k);
      const tick = sprite(k < 0 ? '−' + -k : String(k), '#4c5a55', 0.1);
      tick.position.copy(pos).add(i === 2 ? V3(-0.08, 0, 0.05) : V3(0, 0.07, 0)); scene.add(tick);
    }
  });
  const oLab = sprite('O', '#24302c', 0.12); oLab.position.copy(W(0, 0, 0)).add(V3(-0.08, -0.07, 0.06)); scene.add(oLab);
}

/** Arrow from a to b (world vectors). */
export function arrow(a, b, color, r = 0.01) {
  const g = new THREE.Group(), len = a.distanceTo(b);
  if (len < 1e-6) return g;
  const dir = b.clone().sub(a).normalize(), head = Math.min(0.09, len * 0.4);
  g.add(rod(a, b.clone().addScaledVector(dir, -head), color, r));
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.03, head, 16), new THREE.MeshStandardMaterial({ color }));
  cone.position.copy(b).addScaledVector(dir, -head / 2); cone.quaternion.setFromUnitVectors(V3(0, 1, 0), dir); g.add(cone);
  return g;
}
export { W, sprite, rod, V3, U, LIFT, AX_COL };

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(2.6, 2.0, 3.3), target: V3(0.05, 0.6, 0.15),
    fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  setupSpace(scene);
  // P and Q
  const ball = (color) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 16), new THREE.MeshStandardMaterial({ color, roughness: 0.3 })); m.castShadow = true; scene.add(m); return m; };
  const P = ball(0xc44832), Q = ball(0x2c63b8);
  const pLab = sprite('P', '#c44832', 0.16), qLab = sprite('Q', '#2c63b8', 0.16); scene.add(pLab, qLab);
  let pathP = null, pathQ = null;
  // the way O → (x₁|0|0) → (x₁|x₂|0) → P as dashed thin rods, lifted a little so they do not hide in the axes
  function dashRod(g, s, e, color, r) {
    const len = s.distanceTo(e), n = Math.max(1, Math.round(len / 0.07));
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.4 });
    for (let k = 0; k < n; k++) {
      const a = s.clone().lerp(e, k / n), b = s.clone().lerp(e, (k + 0.6) / n);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 8), mat);
      m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize());
      g.add(m);
    }
  }
  function way(p, colors, r = 0.011) {
    const g = new THREE.Group(), up = V3(0, 0.012, 0);
    const a = W(0, 0, 0).add(up), b = W(p[0], 0, 0).add(up), c = W(p[0], p[1], 0).add(up), d = W(...p);
    [[a, b], [b, c], [c, d]].forEach(([s, e], i) => { if (s.distanceTo(e) > 0.02) dashRod(g, s, e, colors[i], r); });
    return g;
  }
  // vector mode: figure, image, arrows, target
  const vecG = new THREE.Group(); scene.add(vecG);
  const VIOLET = 0x7a3fb0;
  function figure(pts, color, opacity, names, prime) {
    const g = new THREE.Group();
    const P3 = pts.map(q => W(...q));
    P3.forEach((p, i) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshStandardMaterial({ color, roughness: 0.35, transparent: opacity < 1, opacity }));
      b.position.copy(p); g.add(b);
      if (names) { const sp = sprite(names[i] + (prime ? '′' : ''), '#' + color.toString(16).padStart(6, '0'), 0.14); sp.position.copy(p).add(V3(0.06, 0.09, 0)); g.add(sp); }
    });
    if (P3.length >= 3) {
      const geo = new THREE.BufferGeometry().setFromPoints(P3); geo.setIndex([0, 1, 2]); geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28 * opacity, side: THREE.DoubleSide, depthWrite: false })));
      for (let i = 0; i < P3.length; i++) g.add(rod(P3[i], P3[(i + 1) % P3.length], color, 0.006));
    }
    return g;
  }
  function syncVec(st) {
    vecG.clear();
    if (st.mode !== 'vec') return;
    if (st.target) vecG.add(figure(st.target, 0x2c63b8, 0.6, st.target.length === 1 && !st.res.onTarget ? ['B'] : null));
    vecG.add(figure(st.shape, 0xc44832, 1, st.names, false));
    const img = st.res.image;
    if (st.v.some(x => x)) {
      vecG.add(figure(img, VIOLET, 1, st.imgNames || st.names, !st.imgNames));
      st.shape.forEach((q, i) => vecG.add(arrow(W(...q), W(...img[i]), VIOLET)));
    }
  }

  function sync() {
    const st = flat.state;
    const vec = st.mode === 'vec';
    syncVec(st);
    P.visible = pLab.visible = !vec;
    if (vec) { Q.visible = qLab.visible = false; if (pathP) scene.remove(pathP); if (pathQ) scene.remove(pathQ); pathP = pathQ = null; return; }
    P.position.copy(W(...st.p)); pLab.position.copy(P.position).add(V3(0.07, 0.09, 0));
    if (pathP) scene.remove(pathP);
    pathP = st.path ? way(st.p, AX_COL) : null; if (pathP) scene.add(pathP);
    Q.visible = qLab.visible = !!st.q;
    if (pathQ) scene.remove(pathQ); pathQ = null;
    if (st.q) {
      Q.position.copy(W(...st.q)); qLab.position.copy(Q.position).add(V3(-0.08, 0.09, 0));
      pathQ = way(st.q, [0x6f7b76, 0x6f7b76, 0x6f7b76], 0.008); scene.add(pathQ);
      Q.scale.setScalar(st.res.onQ ? 1.35 : 1);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.coords3d = function (init) {
  const flat = window.Sims.coords(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem); };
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
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
