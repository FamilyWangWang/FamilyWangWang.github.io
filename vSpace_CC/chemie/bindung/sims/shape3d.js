/* Atombau und Bindung – Molekülgestalt in 3D (ES module). Logic, controls, Lewis structure from shape.js.
   One large ball-and-stick model (chemie/shared/molecules.js, 1 Å = 0.45 units) floats above a small stand;
   lone pairs as pale clouds, the bond angle between the first two bonds as an arc with a label.
   Registers window.Sims.shape3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { MOL, buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Molekül von allen Seiten ansehen', zh: '拖动：从各个方向看分子', en: 'Drag: look at the molecule from all sides' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Auf dem Papier', zh: '纸上画法', en: 'On paper' }
};
const S = 0.45, CY = 0.66;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.6, 1.2, 2.15), target: V3(0, CY + 0.06, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const dark = new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 });
  const base = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.03, 0.4, 2, 0.01), dark); base.position.y = 0.015; base.receiveShadow = true;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, CY - 0.45, 8), new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.8, roughness: 0.3 }));
  post.position.y = (CY - 0.45) / 2 + 0.03;
  scene.add(base, post);
  const holder = new THREE.Group(); holder.position.y = CY; scene.add(holder);
  const arcMat = new THREE.MeshBasicMaterial({ color: 0xe0a321 });
  const anchor = new THREE.Object3D(); holder.add(anchor);
  const lab = bench.label(anchor, { offset: V3(0, 0, 0) });
  let built = '', model = null, arc = null;

  function build() {
    const st = flat.state, mol = MOL[st.mol];
    holder.clear(); holder.add(anchor);
    model = buildModel(mol, S); holder.add(model.group);
    // angle arc between bond 0 and bond 1 (both from the central atom)
    const c = model.pos[mol.central], a = model.pos[mol.bonds[0][1]].clone().sub(c).normalize(), b = model.pos[mol.bonds[1][1]].clone().sub(c).normalize();
    const R = 0.42 * S * 1.6, pts = [];
    const ang = a.angleTo(b), axis = new THREE.Vector3().crossVectors(a, b);
    if (axis.lengthSq() < 1e-8) axis.set(0, 0, 1); // 180°: arc in the drawing plane
    axis.normalize();
    for (let i = 0; i <= 32; i++) pts.push(c.clone().add(a.clone().applyAxisAngle(axis, ang * i / 32).multiplyScalar(R)));
    arc = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.006, 8, false), arcMat);
    holder.add(arc);
    anchor.position.copy(c).add(a.clone().applyAxisAngle(axis, ang / 2).multiplyScalar(R * 1.6));
    built = st.mol;
  }

  function sync() {
    const st = flat.state;
    if (built !== st.mol) build();
    model.lps.forEach(m => { m.visible = st.lp; });
    arc.visible = st.angle;
    lab.text = I18N.num(flat.DATA[st.mol].angle, flat.DATA[st.mol].angle % 1 ? 1 : 0) + '°';
    lab.show(st.angle);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.shape3d = function (init) {
  const flat = window.Sims.shape(init);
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
