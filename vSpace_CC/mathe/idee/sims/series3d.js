/* Mathematische Intuition – unendliche Summen in 3D (ES module). Logic, controls and 2D view from sims/series.js.
   A glass unit cube (edge E on the table). 'half': piece i is a box filling half of the region that is still empty,
   cut along x, y, z in turn; the newest piece drops in from above. 'eighth': per level, seven of the eight octants
   get the seven colours, the eighth (top, right, front) is split again.
   Registers window.Sims.series3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { half: { de: 'Die Teilsummen auf dem Zahlenstrahl', zh: '数轴上的部分和', en: 'The partial sums on the number line' },
           eighth: { de: 'Der Anteil einer Farbe', zh: '一种颜色所占的份额', en: 'The share of one colour' } }
};
const E = 1.0;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/** boxes [x0, y0, z0, x1, y1, z1] in unit-cube coordinates */
export function halfBoxes(k) {
  const out = []; let r = [0, 0, 0, 1, 1, 1];
  for (let i = 0; i < k; i++) {
    const ax = i % 3, mid = (r[ax] + r[ax + 3]) / 2;
    const piece = r.slice(); piece[ax + 3] = mid; out.push(piece);
    r = r.slice(); r[ax] = mid;
  }
  return out;
}
export function eighthBoxes(L) {
  const out = []; let o = [0, 0, 0], s = 1;
  for (let l = 0; l < L; l++) {
    const h = s / 2; let c = 0;
    for (let ix = 0; ix < 2; ix++) for (let iy = 0; iy < 2; iy++) for (let iz = 0; iz < 2; iz++) {
      if (ix && iy && iz) continue; // the corner (right, top, front) that is split again
      out.push({ box: [o[0] + ix * h, o[1] + iy * h, o[2] + iz * h, o[0] + (ix + 1) * h, o[1] + (iy + 1) * h, o[2] + (iz + 1) * h], colour: c++, level: l });
    }
    o = [o[0] + h, o[1] + h, o[2] + h]; s = h;
  }
  return out;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(1.7, 1.9, 2.4), target: V3(0, 0.45, 0),
    fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const PAL = window.Sims.series.PAL;
  const mats = PAL.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 }));
  const glassGeo = new THREE.BoxGeometry(E, E, E);
  const glass = new THREE.Mesh(glassGeo, new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.14, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.y = E / 2; glass.renderOrder = 2;
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(glassGeo), new THREE.LineBasicMaterial({ color: 0x4a5a60 }));
  edges.position.y = E / 2;
  scene.add(glass, edges);
  const root = new THREE.Group(); scene.add(root);
  const unit = new THREE.BoxGeometry(1, 1, 1);
  let built = '', drop = null, lastAdded = flat.state.added, newest = null;
  const lab = bench.label(V3(0, E, 0), { offset: V3(0, 0.12, 0) });

  const place = (m, b) => {
    const g = 0.004;
    m.scale.set(Math.max(0.001, (b[3] - b[0]) * E - g), Math.max(0.001, (b[4] - b[1]) * E - g), Math.max(0.001, (b[5] - b[2]) * E - g));
    m.position.set(((b[0] + b[3]) / 2 - 0.5) * E, (b[1] + b[4]) / 2 * E, ((b[2] + b[5]) / 2 - 0.5) * E);
  };
  function build() {
    const st = flat.state;
    root.clear(); newest = null;
    if (st.mode === 'half') {
      halfBoxes(st.k).forEach((b, i) => { const m = new THREE.Mesh(unit, mats[i % mats.length]); m.castShadow = m.receiveShadow = true; place(m, b); m.userData.y = m.position.y; root.add(m); newest = m; });
    } else {
      eighthBoxes(st.L).forEach(({ box, colour }) => { const m = new THREE.Mesh(unit, mats[colour]); m.castShadow = m.receiveShadow = true; place(m, box); root.add(m); });
    }
    built = `${st.mode}|${st.k}|${st.L}`;
  }
  function sync() {
    const st = flat.state;
    if (built !== `${st.mode}|${st.k}|${st.L}`) {
      build();
      if (st.mode === 'half' && st.added !== lastAdded && newest) drop = { t0: performance.now(), m: newest };
      lastAdded = st.added;
    }
    if (drop) {
      const k = Math.min(1, (performance.now() - drop.t0) / 450);
      drop.m.position.y = drop.m.userData.y + (1 - k * k) * 0.7;
      if (k >= 1) drop = null;
    }
    lab.show(true);
    lab.text = st.mode === 'half' ? (st.k ? `1 − 1/${2 ** st.k}` : '0') : `7 × (${Array.from({ length: st.L }, (_, i) => '1/' + 8 ** (i + 1)).join(' + ')}) = 1 − 1/${8 ** st.L}`;
  }
  bench.onFrame(() => { if (drop) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.series3d = function (init) {
  const flat = window.Sims.series(init);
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
