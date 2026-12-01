/* Raumgeometrie – Quader in 3D (ES module). Logic, controls and 2D view from sims/blocks.js. Scale 1 cm = 0.16 units.
   build  : a glass box; unit cubes drop in layer by layer.
   surface: six card panels on hinges (bottom stays on the table, lid hangs on the back) – fold 1 closed, 0 flat.
   diag   : a glass box with the face diagonal e (blue), the edge c and the space diagonal d (red); optional triangle.
   Registers window.Sims.blocks3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { build: { de: 'Von oben: Würfel pro Säule', zh: '俯视：每一列的小正方体数', en: 'From above: cubes per column' },
           surface: { de: 'Das Netz des Quaders (Flächen in cm²)', zh: '长方体的展开图（面积，cm²）', en: 'The net of the cuboid (areas in cm²)' },
           diag: { de: 'Das Dreieck e, c, d', zh: '三角形 e、c、d', en: 'The triangle e, c, d' } }
};
const U = 0.16, TH = 0.012;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  edge: new THREE.LineBasicMaterial({ color: 0x4a5a60 }),
  cube: new THREE.MeshStandardMaterial({ color: 0xe0a530, roughness: 0.55 }),
  blue: new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.4 }),
  red: new THREE.MeshStandardMaterial({ color: 0xc44832, roughness: 0.4 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x24302c, roughness: 0.4 }),
  tri: new THREE.MeshBasicMaterial({ color: 0xc44832, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
};
const PANEL_COL = { ab: '#e9c46a', ac: '#8ab17d', bc: '#7fb3d5' };

function gridTex(nw, nl, col) {
  return makeCanvasTexture(64 * nw, 64 * nl, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(20,30,25,.35)'; g.lineWidth = 2;
    for (let i = 0; i <= nw; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); }
    for (let j = 0; j <= nl; j++) { g.beginPath(); g.moveTo(0, j * 64); g.lineTo(w, j * 64); g.stroke(); }
  });
}
function rod(p, q, mat, r = 0.012) {
  const len = p.distanceTo(q), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
  m.position.copy(p).add(q).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(V3(0, 1, 0), q.clone().sub(p).normalize());
  m.castShadow = true;
  return m;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.75, 1.55, 2.0), target: V3(0, 0.2, -0.1),
    fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const G = { build: new THREE.Group(), surface: new THREE.Group(), diag: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const lo = { offset: V3(0, 0.06, 0) };
  const labE = bench.label(V3(0, 0, 0), lo), labC = bench.label(V3(0, 0, 0), lo), labD = bench.label(V3(0, 0, 0), lo);
  labE.el.style.color = '#2f6fae'; labD.el.style.color = '#c44832';
  let built = '', cubes = null, pivots = [], drop = null, lastLayerId = flat.state.layerId;
  let diagParts = {};

  function glassBox(a, b, c, group) {
    const geo = new THREE.BoxGeometry(a * U, c * U, b * U);
    const m = new THREE.Mesh(geo, M.glass); m.position.y = c * U / 2; m.renderOrder = 2;
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), M.edge); e.position.copy(m.position);
    group.add(m, e);
  }

  function build() {
    const st = flat.state, { a, b, c } = st;
    Object.values(G).forEach(g => g.clear());
    pivots = [];
    // build
    glassBox(a, b, c, G.build);
    cubes = new THREE.InstancedMesh(new THREE.BoxGeometry(U * 0.95, U * 0.95, U * 0.95), M.cube, a * b * c);
    cubes.castShadow = true; cubes.receiveShadow = true;
    cubes.frustumCulled = false; // the bounding sphere would be computed once from the first (empty) layout
    G.build.add(cubes);
    // surface: hinged panels
    const panel = (w, l, alongZ, key) => {
      const nw = alongZ ? w : l, nl = alongZ ? l : w;
      const tex = gridTex(alongZ ? w : l, alongZ ? l : w, PANEL_COL[key]);
      const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
      const side = new THREE.MeshStandardMaterial({ color: 0xf1ece0, roughness: 0.8 });
      const m = new THREE.Mesh(new THREE.BoxGeometry(nw * U * 0.995, TH, nl * U * 0.995), [side, side, mat, mat.clone(), side, side]);
      m.castShadow = true; m.receiveShadow = true;
      return m;
    };
    const bottom = new THREE.Group(); bottom.position.y = 0.002; G.surface.add(bottom);
    bottom.add(panel(a, b, true, 'ab').translateY(TH / 2));
    const hinge = (parent, d, dist, len, w, key) => {
      const pivot = new THREE.Group();
      pivot.position.set(d.x * dist, 0, d.z * dist);
      pivot.userData.axis = new THREE.Vector3().crossVectors(d, V3(0, 1, 0)).normalize();
      const child = new THREE.Group();
      const p = panel(w, len, d.x === 0, key);
      p.position.set(d.x * len * U / 2, TH / 2, d.z * len * U / 2);
      child.add(p); pivot.add(child); parent.add(pivot); pivots.push(pivot);
      return pivot;
    };
    hinge(bottom, V3(0, 0, 1), b * U / 2, c, a, 'ac');          // front
    const back = hinge(bottom, V3(0, 0, -1), b * U / 2, c, a, 'ac');
    hinge(bottom, V3(-1, 0, 0), a * U / 2, c, b, 'bc');         // left
    hinge(bottom, V3(1, 0, 0), a * U / 2, c, b, 'bc');          // right
    hinge(back.children[0], V3(0, 0, -1), c * U, b, a, 'ab');   // lid on the back
    // diag
    glassBox(a, b, c, G.diag);
    const A = V3(-a * U / 2, 0, b * U / 2), C = V3(a * U / 2, 0, -b * U / 2), Gp = V3(a * U / 2, c * U, -b * U / 2);
    const eRod = rod(A, C, M.blue), cRod = rod(C, Gp, M.dark, 0.014), dRod = rod(A, Gp, M.red, 0.014);
    const tg = new THREE.BufferGeometry().setFromPoints([A, C, Gp]);
    const tri = new THREE.Mesh(tg, M.tri);
    const balls = [A, Gp].map(p => { const s = new THREE.Mesh(new THREE.SphereGeometry(0.028, 16, 12), M.red); s.position.copy(p); return s; });
    G.diag.add(eRod, cRod, dRod, tri, ...balls);
    diagParts = { eRod, cRod, tri, A, C, Gp };
    labE.retarget(A.clone().lerp(C, 0.5)); labC.retarget(C.clone().lerp(Gp, 0.5)); labD.retarget(A.clone().lerp(Gp, 0.5));
    built = `${a}|${b}|${c}`;
  }

  function sync() {
    const st = flat.state, { a, b, c } = st;
    if (built !== `${a}|${b}|${c}`) build();
    Object.keys(G).forEach(k => { G[k].visible = k === st.mode; });
    // cubes
    if (st.layerId !== lastLayerId) { lastLayerId = st.layerId; drop = { t0: performance.now(), layer: st.layers - 1 }; }
    const mtx = new THREE.Matrix4();
    let n = 0;
    const k = drop ? Math.min(1, (performance.now() - drop.t0) / 450) : 1;
    if (k >= 1) drop = null;
    for (let z = 0; z < st.layers; z++) for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
      const lift = drop && z === drop.layer ? (1 - k * k) * 0.6 : 0;
      mtx.makeTranslation((i - (a - 1) / 2) * U, (z + 0.5) * U + lift, (j - (b - 1) / 2) * U);
      cubes.setMatrixAt(n++, mtx);
    }
    cubes.count = n; cubes.instanceMatrix.needsUpdate = true;
    // panels
    pivots.forEach(p => p.quaternion.setFromAxisAngle(p.userData.axis, st.fold * Math.PI / 2));
    // diag
    const dg = st.mode === 'diag';
    if (diagParts.eRod) { diagParts.eRod.visible = st.face || st.tri; diagParts.tri.visible = st.tri; diagParts.cRod.visible = st.tri; }
    labE.show(dg && (st.face || st.tri)); labC.show(dg && st.tri); labD.show(dg);
    labE.text = `e ≈ ${N_(st.res.e)} cm`; labC.text = `c = ${c} cm`; labD.text = st.hide ? 'd = ?' : `d ≈ ${N_(st.res.d)} cm`;
  }
  bench.onFrame(() => { if (drop) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.blocks3d = function (init) {
  const flat = window.Sims.blocks(init);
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
