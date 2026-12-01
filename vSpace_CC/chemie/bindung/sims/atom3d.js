/* Atombau und Bindung – Atombau in 3D (ES module). Logic, controls, shell diagram and table from atom.js.
   One shell-model atom (chemie/shared/atoms3d.js) floats above the table facing the viewer, electrons circling;
   a label shows the symbol. Registers window.Sims.atom3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { buildAtom } from '../../shared/atoms3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · rot Protonen, grau Neutronen, blau Elektronen · nicht maßstabsgetreu', zh: '拖动：旋转 · 红色质子，灰色中子，蓝色电子 · 不按比例', en: 'Drag: rotate · red protons, grey neutrons, blue electrons · not to scale' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Schalenmodell', zh: '电子层模型', en: 'Shell model' }
};
const CY = 0.62, SC = 0.62;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.25, 0.85, 2.5), target: V3(0, CY, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const holder = new THREE.Group(); holder.position.y = CY; scene.add(holder);
  const anchor = new THREE.Object3D(); anchor.position.set(0, CY - 0.64, 0.05); scene.add(anchor);
  const lab = bench.label(anchor, { offset: V3(0, 0, 0), className: 'is-big' });
  let built = 0, atom = null;
  function sync() {
    const st = flat.state;
    if (built !== st.z) { holder.clear(); atom = buildAtom(st.z, { scale: SC }); holder.add(atom.group); built = st.z; }
    lab.text = st.res.el.sym + ' · Z = ' + st.z;
  }
  bench.onFrame(() => { if (atom) atom.spin(performance.now() / 1000); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.atom3d = function (init) {
  const flat = window.Sims.atom(init);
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
      const foot = el('div', { class: 'stage-foot is-wide' });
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
