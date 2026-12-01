/* Raumgeometrie – Ansichten in 3D (ES module). Data, logic, controls and drawings from sims/views.js.
   The building stands on a small square board; world mapping: x → x, y (backwards) → −z, z (up) → y, 1 cube = 0.25.
   The camera glides to the chosen view (front, top, right) or back to the free view; in the free view it can be
   turned by dragging. Registers window.Sims.views3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · unten: von vorn, oben, rechts', zh: '拖动：旋转视角 · 下方：从前面、上面、右面看', en: 'Drag: rotate the view · below: from the front, above, the right' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Zeichnungen', zh: '画法', en: 'Drawings' }
};
const U = 0.25;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function createView(container, flat) {
  const target = V3(0.375, 0.36, -0.25);
  const bench = createBench(container, {
    cameraPos: V3(2.1, 1.9, 2.6), target: target.clone(),
    fov: 32, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: Math.PI / 2
  });
  const { scene, camera, controls } = bench;
  controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI / 2; // exact top and side views
  window.__bench = bench; // debugging aid
  const board = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.03, 1.0, 2, 0.01), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 }));
  board.position.set(0.375, 0.015, -0.25); board.receiveShadow = true; scene.add(board);
  const group = new THREE.Group(); group.position.y = 0.03; scene.add(group);
  const cubeGeo = new RoundedBoxGeometry(U * 0.98, U * 0.98, U * 0.98, 2, 0.012);
  const mat = new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.55 });
  // front marker: a small arrow on the board pointing to the front
  const mark = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 3), new THREE.MeshStandardMaterial({ color: 0xc44832 })); mark.rotation.x = -Math.PI / 2; mark.position.set(0.375, 0.04, 0.17); scene.add(mark);
  let built = '', anim = null, lastCam = flat.state.cam;
  const POSES = {
    free: { pos: V3(2.1, 1.9, 2.6) },
    front: { pos: V3(0.375, 0.36, 3.2) },
    top: { pos: V3(0.375, 3.4, -0.249) },
    right: { pos: V3(3.6, 0.36, -0.25) }
  };
  function build() {
    group.clear();
    flat.BUILDS[flat.state.build].forEach(([x, y, z]) => { const m = new THREE.Mesh(cubeGeo, mat); m.position.set((x + 0.5) * U, (z + 0.5) * U, -(y + 0.5) * U); m.castShadow = true; m.receiveShadow = true; group.add(m); });
    built = flat.state.build;
  }
  function sync() {
    const st = flat.state;
    if (built !== st.build) build();
    if (st.cam !== lastCam) {
      lastCam = st.cam;
      anim = { t0: performance.now(), from: camera.position.clone(), fromT: controls.target.clone(), to: POSES[st.cam].pos.clone() };
      controls.enabled = st.cam === 'free';
    }
  }
  bench.onFrame(() => {
    if (!anim) return;
    const u = Math.min(1, (performance.now() - anim.t0) / 700), e = u * u * (3 - 2 * u);
    camera.position.lerpVectors(anim.from, anim.to, e);
    controls.target.lerpVectors(anim.fromT, target, e);
    camera.lookAt(controls.target);
    if (u >= 1) { anim = null; controls.update(); }
  });
  return { sync, bench, finish() { if (anim) anim.t0 = -1e9; } };
}

window.Sims = window.Sims || {};
window.Sims.views3d = function (init) {
  const flat = window.Sims.views(init);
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
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => { if (view) { flat.apply({ cam: 'free', locked: flat.state.locked }); view.bench.resetView(); } } });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot is-wide' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      const sch = () => { schem.style.display = flat.state.views.length ? '' : 'none'; };
      flat.mount(schemBody, controls, { changed: () => { sch(); if (view) view.sync(); api.changed(); } });
      sch();
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    finish() { if (view) view.finish(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
