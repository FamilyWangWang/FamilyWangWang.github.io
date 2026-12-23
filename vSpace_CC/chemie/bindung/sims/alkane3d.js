/* Atombau und Bindung – Alkane in 3D (ES module). Logic, controls and boiling-point plot from alkane.js.
   Carbon skeleton in Å: zigzag chain (C–C 1.54 Å, 109.5°: steps 1.258 Å along x, ±0.445 Å in y), or a central C with
   3 (isobutane) or 4 (neopentane) CH3 groups in tetrahedral directions. Hydrogens (C–H 1.09 Å) fill every carbon up to
   four bonds: 1 neighbour a → the other three tetrahedral directions; 2 neighbours a, b → −(a+b) ± a×b, half-angle 54.75°;
   3 neighbours → −(a+b+c). The model (chemie/shared/molecules.js buildModel) turns slowly. Registers window.Sims.alkane3d. */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · grau C, weiß H', zh: '拖动：旋转 · 灰色 C，白色 H', en: 'Drag: rotate · grey C, white H' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Siedetemperaturen', zh: '沸点', en: 'Boiling points' }
};
const CY = 0.6;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TET = (() => { const s = Math.sqrt(8 / 9), y = -1 / 3; return [V(0, 1, 0), ...[0, 1, 2].map(k => V(Math.cos(k * 2 * Math.PI / 3) * s, y, Math.sin(k * 2 * Math.PI / 3) * s))]; })();

export function skeleton(n, iso) {
  if (iso && n === 4) return { c: [V(0, 0, 0), ...TET.slice(1).map(d => d.clone().multiplyScalar(1.54))], b: [[0, 1], [0, 2], [0, 3]] };
  if (iso && n === 5) return { c: [V(0, 0, 0), ...TET.map(d => d.clone().multiplyScalar(1.54))], b: [[0, 1], [0, 2], [0, 3], [0, 4]] };
  const c = [], b = [];
  for (let i = 0; i < n; i++) { c.push(V((i - (n - 1) / 2) * 1.258, i % 2 ? 0.445 : -0.445, 0)); if (i) b.push([i - 1, i]); }
  if (n === 1) c[0].set(0, 0, 0);
  return { c, b };
}

export function alkaneMol(n, iso) {
  const { c, b } = skeleton(n, iso), atoms = c.map(p => ['C', p.x, p.y, p.z]), bonds = b.map(([i, j]) => [i, j, 1]);
  const half = 54.75 * Math.PI / 180;
  c.forEach((p, i) => {
    const nb = b.filter(e => e.includes(i)).map(([x, y]) => c[x === i ? y : x].clone().sub(p).normalize());
    let dirs;
    if (nb.length === 0) dirs = TET;
    else if (nb.length === 1) { // CH₃: staggered – one H opposite to a neighbour of the neighbouring C atom
      const u = nb[0], e0 = b.find(e => e.includes(i)), j = e0[0] === i ? e0[1] : e0[0], e1 = b.find(e => e.includes(j) && !e.includes(i));
      const r = e1 ? p.clone().set(0, 0, 0).add(c[e1[0] === j ? e1[1] : e1[0]]).sub(c[j]) : V(0.3, 0.5, 0.8).multiplyScalar(i < j ? 1 : -1);
      r.addScaledVector(u, -r.dot(u)).normalize().negate();
      dirs = [0, 1, 2].map(k => r.clone().applyAxisAngle(u, k * 2 * Math.PI / 3).multiplyScalar(Math.sqrt(8) / 3).addScaledVector(u, -1 / 3));
    }
    else if (nb.length === 2) { const m = nb[0].clone().add(nb[1]).negate().normalize(), w = nb[0].clone().cross(nb[1]).normalize(); dirs = [1, -1].map(s => m.clone().multiplyScalar(Math.cos(half)).addScaledVector(w, s * Math.sin(half))); }
    else if (nb.length === 3) dirs = [nb[0].clone().add(nb[1]).add(nb[2]).negate().normalize()];
    else dirs = [];
    dirs.forEach(d => { const h = p.clone().addScaledVector(d, 1.09); atoms.push(['H', h.x, h.y, h.z]); bonds.push([i, atoms.length - 1, 1]); });
  });
  return { atoms, bonds };
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V(0.25, 1.05, 2.3), target: V(0, CY - 0.02, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const holder = new THREE.Group(); holder.position.y = CY; scene.add(holder);
  let built = '';
  function sync() {
    const st = flat.state, key = st.n + '|' + st.iso;
    if (key === built) return;
    holder.clear();
    const mol = alkaneMol(st.n, st.iso), xs = mol.atoms.map(a => a[1]), width = Math.max(...xs) - Math.min(...xs) + 1.2;
    const m = buildModel(mol, Math.min(0.22, 1.45 / width)); holder.add(m.group);
    built = key;
  }
  bench.onFrame(() => { holder.rotation.y = Math.sin(performance.now() / 4000) * 0.6; });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alkane3d = function (init) {
  const flat = window.Sims.alkane(init);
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
