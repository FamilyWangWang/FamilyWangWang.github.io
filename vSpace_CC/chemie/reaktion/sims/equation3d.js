/* Chemische Reaktionen – Reaktionsgleichungen in 3D (ES module). Logic, controls, equation and tally from equation.js.
   Ball-and-stick models (chemie/shared/molecules.js, 1 Å = 0.17 units) stand above the table: reactants left of the
   arrow (solid), products right (pale "ghosts" = what has to be built). Each species gets a column, its coefficient
   = number of copies along the depth. "React" (t 0 → 1, only when balanced): every reactant atom flies on an arc to
   an atom of the same element in a product molecule (i-th to i-th per element), then the products turn solid.
   Registers window.Sims.equation3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { MOL, ELEM, buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · weiß H · rot O · grau C · blau N · grün Cl', zh: '拖动：旋转视角 · 白 H · 红 O · 灰 C · 蓝 N · 绿 Cl', en: 'Drag: rotate the view · white H · red O · grey C · blue N · green Cl' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Reaktionsgleichung', zh: '化学方程式', en: 'Chemical equation' }
};
const S = 0.17, Y = 0.3, DZ = 0.36;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const ghostCache = new Map();
const ghost = m => { if (!ghostCache.has(m)) { const g = m.clone(); g.transparent = true; g.opacity = 0.38; g.depthWrite = false; ghostCache.set(m, g); } return ghostCache.get(m); };
const sphere = new THREE.SphereGeometry(1, 24, 16);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 2.05, 1.75), target: V3(0, 0.2, 0.05),
    fov: 34, minDistance: 1.2, maxDistance: 7, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // arrow on the table
  const arrowMat = new THREE.MeshStandardMaterial({ color: 0x24302c, roughness: 0.6 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 12), arrowMat); shaft.rotation.z = Math.PI / 2; shaft.position.set(-0.03, Y, 0);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 16), arrowMat); head.rotation.z = -Math.PI / 2; head.position.set(0.12, Y, 0);
  scene.add(shaft, head);
  const root = new THREE.Group(); scene.add(root);
  const flyers = new THREE.Group(); scene.add(flyers);
  let built = '', reac = [], prod = [], pairs = [];

  function layout(side, sp, coef) {
    const idx = sp.map((s, i) => [s, i]).filter(([s]) => s[1] === side);
    const x0 = side ? 0.22 : -1.22, x1 = side ? 1.22 : -0.22, w = (x1 - x0) / idx.length;
    const out = [];
    idx.forEach(([s, i], k) => {
      const n = coef[i], cx = x0 + (k + 0.5) * w;
      for (let j = 0; j < n; j++) {
        const m = buildModel(MOL[s[0]], S);
        m.group.position.set(cx, Y, (j - (n - 1) / 2) * DZ);
        m.lps.forEach(l => { l.visible = false; }); // no lone pairs in the reaction view
        root.add(m.group);
        out.push(m);
      }
    });
    return out;
  }

  function build() {
    const st = flat.state, sp = flat.RXN[st.rxn].sp;
    root.clear(); flyers.clear();
    reac = layout(0, sp, st.coef); prod = layout(1, sp, st.coef);
    prod.forEach(m => m.group.traverse(o => { if (o.isMesh) { o.userData.solid = o.material; o.userData.ghost = ghost(o.material); } }));
    // atom pairs for the reaction (only meaningful when balanced)
    pairs = [];
    const list = ms => { const L = {}; ms.forEach(m => m.atoms.forEach(a => { const e = a.userData.el; (L[e] = L[e] || []).push(a.position.clone().add(m.group.position)); })); return L; };
    const A = list(reac), B = list(prod);
    if (st.res.balanced) for (const e in A) A[e].forEach((p, i) => {
      const f = new THREE.Mesh(sphere, reac.flatMap(m => m.atoms).find(x => x.userData.el === e).material);
      f.scale.setScalar(ELEM[e].r * 0.55 * S); f.castShadow = true; flyers.add(f);
      pairs.push({ f, a: p, b: B[e][i] });
    });
    built = st.rxn + '|' + st.coef.join(',');
  }

  function sync() {
    const st = flat.state;
    if (built !== st.rxn + '|' + st.coef.join(',')) build();
    const t = st.t, moving = t > 0 && t < 1;
    reac.forEach(m => { m.group.visible = t === 0; });
    prod.forEach(m => {
      m.group.visible = !moving;
      m.group.traverse(o => { if (o.isMesh && o.userData.solid) o.material = t >= 1 ? o.userData.solid : o.userData.ghost; });
    });
    flyers.visible = moving;
    if (moving) {
      const e = t * t * (3 - 2 * t);
      pairs.forEach(({ f, a, b }) => { f.position.lerpVectors(a, b, e); f.position.y += 0.35 * Math.sin(Math.PI * e); });
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.equation3d = function (init) {
  const flat = window.Sims.equation(init);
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
