/* Säuren und Basen – Puffer in 3D (ES module). Logic, controls and diagram from buffer.js.
   Two beakers with universal indicator side by side (water left, buffer right) and two dropper bottles behind them
   (acid with a red cap, base with a blue cap). Each addition sends a drop into both beakers; the liquids take the
   indicator colour of their pH, the labels show the values. Registers window.Sims.buffer3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · links Wasser, rechts Puffer', zh: '拖动：旋转视角 · 左边是水，右边是缓冲溶液', en: 'Drag: rotate the view · water on the left, buffer on the right' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'pH-Wert beim Zugeben', zh: '加入时的 pH 值', en: 'pH while adding' },
  water: { de: 'Wasser', zh: '水', en: 'Water' }, buffer: { de: 'Puffer', zh: '缓冲溶液', en: 'Buffer' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const XS = [-0.24, 0.24];

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 0.62, 1.25), target: V3(0, 0.14, 0),
    fov: 34, minDistance: 0.7, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const liq = XS.map(x => {
    scene.add(mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.24, 36, 1, true), glass).translateX(x).translateY(0.12));
    scene.add(mesh(new THREE.CircleGeometry(0.12, 36), glass).rotateX(-Math.PI / 2).translateZ(0.002).translateX(x));
    const m = new THREE.MeshStandardMaterial({ color: 0x6eb446, transparent: true, opacity: 0.85, roughness: 0.15 });
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.118, 0.14, 36), m); l.position.set(x, 0.072, 0); scene.add(l);
    return m;
  });
  [[-0.1, 0xc0392b], [0.1, 0x2f6fae]].forEach(([x, cap]) => {
    const b = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 20), new THREE.MeshPhysicalMaterial({ color: 0x9a6b3a, transparent: true, opacity: 0.7, roughness: 0.2 })); b.position.set(x, 0.06, -0.25);
    const c = mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.05, 16), new THREE.MeshStandardMaterial({ color: cap, roughness: 0.5 })); c.position.set(x, 0.145, -0.25);
    scene.add(b, c);
  });
  const marks = XS.map(x => { const o = new THREE.Object3D(); o.position.set(x, 0.33, 0); scene.add(o); return o; });
  const labs = marks.map(o => bench.label(o, { offset: V3(0, 0, 0), className: 'is-big' }));
  const drops = XS.map(x => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); d.visible = false; scene.add(d); return d; });

  function sync() {
    const st = flat.state, p = flat.pHs();
    [p.water, p.buffer].forEach((v, i) => { const c = flat.color(v); liq[i].color.setRGB(c[0] / 255, c[1] / 255, c[2] / 255); });
    labs[0].text = T(STR.water) + ' · pH ' + I18N.num(p.water, 2);
    labs[1].text = T(STR.buffer) + ' · pH ' + I18N.num(p.buffer, 2);
  }
  bench.onFrame(() => {
    const st = flat.state, u = (performance.now() - st.dropT) / 500;
    drops.forEach((d, i) => { d.visible = !!st.drop && u >= 0 && u < 1; if (d.visible) d.position.set(XS[i], 0.42 - 0.28 * u * u, 0); });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.buffer3d = function (init) {
  const flat = window.Sims.buffer(init);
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
