/* Raumgeometrie – Zylinder abwickeln in 3D (ES module). Logic, controls and net from sims/cyl.js. 1 cm = 0.12 units.
   The lateral surface is a sheet of card (1-cm grid) bent round a circle of radius R = r / (1 − t): the front line stays
   put while R grows, so at t = 1 the sheet is a flat upright rectangle 2πr × h. The lids hang on hinges at the top and
   bottom of the front line and swing up / down into the plane of the net. Registers window.Sims.cyl3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf den Zylinder: abwickeln', zh: '拖动：旋转视角 · 点击圆柱：展开', en: 'Drag: rotate the view · click the cylinder: unroll' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Das Netz des Zylinders', zh: '圆柱的展开图', en: 'The net of the cylinder' }
};
const U = 0.12, SEG = 72;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function gridTex(wcm, hcm, color) {
  const px = 48;
  return makeCanvasTexture(Math.ceil(wcm * px), Math.ceil(hcm * px), (g, w, h) => {
    g.fillStyle = color; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(20,30,25,.35)'; g.lineWidth = 2;
    for (let i = 0; i <= wcm; i++) { g.beginPath(); g.moveTo(i * px, 0); g.lineTo(i * px, h); g.stroke(); }
    for (let j = 0; j <= hcm; j++) { g.beginPath(); g.moveTo(0, j * px); g.lineTo(w, j * px); g.stroke(); }
    g.strokeStyle = 'rgba(20,30,25,.8)'; g.lineWidth = 4; g.strokeRect(1, 1, w - 2, h - 2);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.9, 1.35, 3.4), target: V3(0, 0.75, 0),
    fov: 34, minDistance: 1.5, maxDistance: 9, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const group = new THREE.Group(); scene.add(group);
  let built = '', mantle = null, top = null, bottom = null, hit = null;

  function build() {
    const { r, h } = flat.state;
    group.clear();
    if (hit) bench.unpick(hit);
    const geo = new THREE.PlaneGeometry(1, 1, SEG, 1);
    const mat = new THREE.MeshStandardMaterial({ map: gridTex(2 * Math.PI * r, h, '#e9c46a'), roughness: 0.8, side: THREE.DoubleSide });
    mantle = new THREE.Mesh(geo, mat); mantle.castShadow = true; mantle.receiveShadow = true;
    group.add(mantle);
    const lid = () => {
      const pivot = new THREE.Group();
      const c = new THREE.Mesh(new THREE.CircleGeometry(r * U, 64), new THREE.MeshStandardMaterial({ map: gridTex(2 * r, 2 * r, '#7fb3d5'), roughness: 0.8, side: THREE.DoubleSide }));
      c.rotation.x = -Math.PI / 2; c.position.z = -r * U; c.castShadow = true;
      pivot.add(c); group.add(pivot); return pivot;
    };
    top = lid(); top.position.y = h * U;
    bottom = lid(); bottom.position.y = 0.001;
    hit = mantle;
    bench.pickable(mantle, () => { const st = flat.state; if (!st.locked.includes('unroll')) (st.t > 0.5 ? flat.rollUp : flat.unroll)(); });
    built = `${r}|${h}`;
  }

  function sync() {
    const st = flat.state, { r, h } = st;
    if (built !== `${r}|${h}`) build();
    const t = Math.min(1, Math.max(0, st.t)), pos = mantle.geometry.attributes.position;
    const R = r / Math.max(1e-6, 1 - t);
    for (let i = 0; i < pos.count; i++) {
      // plane grid: SEG + 1 vertices per row, top row first
      const u = (i % (SEG + 1)) / SEG, v = 1 - Math.floor(i / (SEG + 1));
      const s = (u - 0.5) * 2 * Math.PI * r;                // arc length from the front line (cm)
      let x, z;
      if (t >= 0.999) { x = s; z = 0; } else { x = R * Math.sin(s / R); z = -R * (1 - Math.cos(s / R)); }
      pos.setXYZ(i, x * U, v * h * U, z * U);
    }
    pos.needsUpdate = true; mantle.geometry.computeVertexNormals(); mantle.geometry.computeBoundingSphere();
    top.rotation.x = t * Math.PI / 2; bottom.rotation.x = -t * Math.PI / 2;
    group.position.set(0, 0.01 + t * r * U, r * U * (1 - t) / 2);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.cyl3d = function (init) {
  const flat = window.Sims.cyl(init);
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
    finish() { flat.finish(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
