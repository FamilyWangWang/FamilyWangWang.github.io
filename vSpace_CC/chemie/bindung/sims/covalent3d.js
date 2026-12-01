/* Atombau und Bindung – Elektronenpaarbindung in 3D (ES module). Logic, controls and 2D panel from covalent.js.
   'approach': two H nuclei (1 pm = 0.004 units) with pale 1s electron clouds; the closer they get, the more a common
               bond cloud between them appears and both electrons move into it (bond factor from 170 pm down to 74 pm).
   'octet'   : ball-and-stick model of the chosen molecule (chemie/shared/molecules.js).
   Registers window.Sims.covalent3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { MOL, buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · rot Kerne, blau Elektronen und Elektronenwolken', zh: '拖动：旋转 · 红色是原子核，蓝色是电子和电子云', en: 'Drag: rotate · red nuclei, blue electrons and electron clouds' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schemA: { de: 'Energie der beiden Atome (Modellkurve)', zh: '两个原子的能量（模型曲线）', en: 'Energy of the two atoms (model curve)' },
  schemO: { de: 'Valenzstrichformel', zh: '路易斯结构式', en: 'Lewis structure' }
};
const CY = 0.6, K = 0.004;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const ball = new THREE.SphereGeometry(1, 28, 18);
const MAT = {
  nuc: new THREE.MeshStandardMaterial({ color: 0xd8392c, roughness: 0.4 }),
  e: new THREE.MeshStandardMaterial({ color: 0x2f6fd6, roughness: 0.3, emissive: 0x2f6fd6, emissiveIntensity: 0.5 }),
  cloud: new THREE.MeshStandardMaterial({ color: 0x7fa8e8, transparent: true, opacity: 0.16, roughness: 0.3, depthWrite: false }),
  bond: new THREE.MeshStandardMaterial({ color: 0x4f86e0, transparent: true, opacity: 0, roughness: 0.3, depthWrite: false })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.3, 1.0, 2.3), target: V3(0, CY - 0.02, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const ap = new THREE.Group(); scene.add(ap);
  const nuc = [0, 1].map(() => { const m = new THREE.Mesh(ball, MAT.nuc); m.scale.setScalar(0.03); m.castShadow = true; ap.add(m); return m; });
  const clouds = [0, 1].map(() => { const m = new THREE.Mesh(ball, MAT.cloud); m.scale.setScalar(0.21); ap.add(m); return m; });
  const bond = new THREE.Mesh(ball, MAT.bond); ap.add(bond);
  const elec = [0, 1].map(() => { const m = new THREE.Mesh(ball, MAT.e); m.scale.setScalar(0.022); ap.add(m); return m; });
  const oct = new THREE.Group(); oct.position.y = CY; scene.add(oct);
  let built = '';

  function sync() {
    const st = flat.state;
    ap.visible = st.mode === 'approach'; oct.visible = !ap.visible;
    if (st.mode === 'octet' && built !== st.mol) { oct.clear(); const m = buildModel(MOL[st.mol], 0.45); oct.add(m.group); built = st.mol; }
  }
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode !== 'approach') return;
    const h = st.d * K / 2, bf = Math.max(0, Math.min(1, (170 - st.d) / 96)), t = performance.now() / 1000;
    nuc[0].position.set(-h, CY, 0); nuc[1].position.set(h, CY, 0);
    clouds[0].position.copy(nuc[0].position); clouds[1].position.copy(nuc[1].position);
    clouds.forEach(c => { c.material.opacity = 0.16 * (1 - 0.5 * bf); });
    bond.position.set(0, CY, 0); bond.scale.set(h + 0.16, 0.15, 0.15); MAT.bond.opacity = 0.32 * bf;
    elec.forEach((e, i) => {
      const a = t * 1.6 + i * Math.PI, own = V3((i ? h : -h) + 0.13 * Math.cos(a), CY + 0.13 * Math.sin(a), 0.05 * Math.sin(a * 0.7));
      const pair = V3(0.6 * h * Math.cos(t * 1.3 + i * Math.PI), CY + 0.035 * (i ? 1 : -1), 0.05 * Math.sin(t * 1.3 + i * Math.PI));
      e.position.lerpVectors(own, pair, bf);
    });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.covalent3d = function (init) {
  const flat = window.Sims.covalent(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(flat.state.mode === 'approach' ? STR.schemA : STR.schemO); };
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
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); if (schemTitle) labels(); api.changed(); } });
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
