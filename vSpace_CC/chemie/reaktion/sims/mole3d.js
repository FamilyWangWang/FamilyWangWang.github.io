/* Chemische Reaktionen – Stoffmenge in 3D (ES module). Logic, controls and table from mole.js.
   A balance with a weighing dish; solids lie on it as a heap (half an ellipsoid, height 0.6 × radius) whose volume is
   the real volume m / ρ (1 cm = 0.025 units); water stands in a glass beaker (radius 3.5 cm). The display shows m.
   Registers window.Sims.mole3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Haufen in echter Größe (Volumen = m : ρ)', zh: '拖动：旋转视角 · 物质堆按真实体积（V = m ÷ ρ）', en: 'Drag: rotate the view · heaps at real size (volume = m ÷ ρ)' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Vergleich bei gleicher Stoffmenge', zh: '相同物质的量时的比较', en: 'Comparison at the same amount' }
};
const K = 0.025, TOP = 0.1, RB = 3.5;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.35, 0.75, 1.35), target: V3(0, 0.15, 0),
    fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const body = mesh(new RoundedBoxGeometry(0.56, 0.08, 0.46, 3, 0.02), new THREE.MeshStandardMaterial({ color: 0xeeeae1, roughness: 0.5 })); body.position.y = 0.04;
  const plate = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.012, 40), new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 })); plate.position.set(0, 0.086, -0.02);
  const disp = mesh(new THREE.BoxGeometry(0.22, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: 0x1c2a22, emissive: 0x0b2a14, emissiveIntensity: 0.6 })); disp.position.set(0, 0.05, 0.235); disp.rotation.x = -0.35;
  const dish = mesh(new THREE.CylinderGeometry(0.19, 0.17, 0.012, 40), new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.5 })); dish.position.set(0, TOP + 0.006, -0.02);
  scene.add(body, plate, disp, dish);
  const lab = bench.label(disp, { offset: V3(0, 0.07, 0.04), className: 'is-big' });
  const heapMat = new THREE.MeshStandardMaterial({ color: 0x777777, roughness: 0.85 });
  const heap = mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), heapMat); heap.position.set(0, TOP + 0.012, -0.02);
  const beaker = mesh(new THREE.CylinderGeometry(RB * K + 0.003, RB * K + 0.003, 0.2, 32, 1, true), glass); beaker.position.set(0, TOP + 0.012 + 0.1, -0.02);
  const water = mesh(new THREE.CylinderGeometry(RB * K, RB * K, 1, 32), new THREE.MeshStandardMaterial({ color: 0x9cc7ea, transparent: true, opacity: 0.7, roughness: 0.1 }));
  scene.add(heap, beaker, water);
  function sync() {
    const st = flat.state, s = flat.S[st.sub], r = flat.res();
    lab.text = I18N.num(r.m, 2) + ' g';
    const liq = !!s.liquid;
    heap.visible = !liq; beaker.visible = liq; water.visible = liq;
    if (liq) { const h = r.V / (Math.PI * RB * RB) * K; water.scale.y = Math.max(0.001, h); water.position.set(0, TOP + 0.012 + h / 2, -0.02); }
    else {
      const rr = Math.cbrt(r.V / (0.4 * Math.PI)) * K; heap.scale.set(rr, 0.6 * rr, rr);
      heapMat.color.setHex(s.color); heapMat.metalness = st.sub === 'Fe' || st.sub === 'Cu' ? 0.6 : 0; heapMat.roughness = st.sub === 'Fe' || st.sub === 'Cu' ? 0.5 : 0.85;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mole3d = function (init) {
  const flat = window.Sims.mole(init);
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
