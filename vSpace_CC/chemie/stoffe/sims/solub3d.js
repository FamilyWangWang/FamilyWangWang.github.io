/* Stoffe und Teilchen – Löslichkeit in 3D (ES module). Logic, controls and solubility curves from solub.js.
   A beaker with 100 g water on a hot plate (the plate glows warmer with the temperature) and a thermometer; the
   undissolved solid lies at the bottom as a heap of small crystals whose number grows with the undissolved mass.
   Registers window.Sims.solub3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · weiße Körnchen am Boden: ungelöster Stoff', zh: '拖动：旋转视角 · 底部的白色颗粒：未溶解的物质', en: 'Drag: rotate the view · white grains at the bottom: undissolved solid' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Löslichkeitskurven', zh: '溶解度曲线', en: 'Solubility curves' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const PY = 0.06; // top of the hot plate
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.25, 0.6, 1.05), target: V3(0, 0.16, 0),
    fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const plate = mesh(new RoundedBoxGeometry(0.3, PY, 0.3, 2, 0.01), new THREE.MeshStandardMaterial({ color: 0xe9e6de, roughness: 0.6 })); plate.position.y = PY / 2; scene.add(plate);
  const hotMat = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.6, emissive: 0x000000 });
  const hot = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.004, 32), hotMat); hot.position.y = PY + 0.002; scene.add(hot);
  scene.add(mesh(new THREE.CylinderGeometry(0.1, 0.095, 0.2, 36, 1, true), glass).translateY(PY + 0.1));
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.093, 0.12, 36), new THREE.MeshStandardMaterial({ color: 0xbcd9ef, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false }));
  water.position.y = PY + 0.062; scene.add(water);
  const therm = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.26, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); therm.position.set(0.055, PY + 0.15, 0.02); therm.rotation.z = -0.15; scene.add(therm);
  const bulb = mesh(new THREE.SphereGeometry(0.008, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc0392b })); bulb.position.set(0.075, PY + 0.025, 0.02); scene.add(bulb);
  const tag = new THREE.Object3D(); tag.position.set(0.06, PY + 0.32, 0); scene.add(tag);
  const lab = bench.label(tag, { offset: V3(0, 0, 0), className: 'is-big' });
  const r = rng(3), grainGeo = new THREE.BoxGeometry(0.008, 0.008, 0.008), grainMat = new THREE.MeshStandardMaterial({ color: 0xf6f6f2, roughness: 0.55 });
  const grains = []; for (let k = 0; k < 220; k++) { const g = mesh(grainGeo, grainMat); const a = r() * Math.PI * 2, rad = 0.075 * Math.sqrt(r()), h = Math.max(0, 0.035 * (1 - rad / 0.08)) * r(); g.position.set(Math.cos(a) * rad, PY + 0.006 + h, Math.sin(a) * rad); g.rotation.set(r() * 3, r() * 3, 0); g.userData.order = rad + (0.04 - h); scene.add(g); grains.push(g); }
  grains.sort((a, b) => a.userData.order - b.userData.order);

  function sync() {
    const st = flat.state, rr = flat.res(), n = Math.round(Math.min(220, rr.r * 2.2));
    grains.forEach((g, i) => { g.visible = i < n; });
    const k = Math.max(0, (st.temp - 25) / 75); hotMat.emissive.setRGB(0.7 * k, 0.18 * k, 0.05 * k); hotMat.emissiveIntensity = 1;
    lab.text = I18N.num(st.temp, 0) + ' °C';
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.solub3d = function (init) {
  const flat = window.Sims.solub(init);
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
