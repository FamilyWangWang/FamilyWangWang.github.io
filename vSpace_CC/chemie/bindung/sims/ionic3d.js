/* Atombau und Bindung – Ionenbindung in 3D (ES module). Logic, controls and 2D panel from ionic.js.
   'transfer': two shell-model atoms (chemie/shared/atoms3d.js) side by side; a handed-over electron flies on an arc
               from the outer shell of the metal atom to the outer shell of the non-metal atom.
   'lattice' : NaCl rock-salt lattice, n per edge, spacing 0.24 units = 282 pm; 'pack' uses the true ionic radii
               (Na⁺ 102 pm violet, Cl⁻ 181 pm green), 'grid' small balls joined by rods. Clicking an ion selects it.
   Registers window.Sims.ionic3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { buildAtom } from '../../shared/atoms3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · im Kristall: Klick auf ein Ion', zh: '拖动：旋转 · 晶体中：点击一个离子', en: 'Drag: rotate · in the crystal: click an ion' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Schalen / Kristallschicht', zh: '电子层 / 晶体的一层', en: 'Shells / crystal layer' }
};
const CY = 0.6, SC = 0.5, D = 0.24;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const MAT = {
  na: new THREE.MeshStandardMaterial({ color: 0x8e6cc9, roughness: 0.35 }),
  cl: new THREE.MeshStandardMaterial({ color: 0x3fae4a, roughness: 0.4 }),
  rod: new THREE.MeshStandardMaterial({ color: 0xb9b2a4, roughness: 0.5 }),
  e: new THREE.MeshStandardMaterial({ color: 0x2f6fd6, roughness: 0.3, emissive: 0x2f6fd6, emissiveIntensity: 0.6 })
};
const ball = new THREE.SphereGeometry(1, 24, 16);
const SUP = n => { const a = Math.abs(n); return a === 0 ? '' : (a === 1 ? '' : String(a).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])) + (n > 0 ? '⁺' : '⁻'); };

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.55, 1.15, 2.45), target: V3(0, CY - 0.02, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const root = new THREE.Group(); scene.add(root);
  const marks = [new THREE.Object3D(), new THREE.Object3D()]; marks.forEach(m => scene.add(m));
  const labs = marks.map(m => bench.label(m, { offset: V3(0, 0, 0), className: 'is-big' }));
  let built = '', atoms = [], flyer = null, fly = null, ions = [];

  function buildTransfer() {
    const st = flat.state, P = flat.PAIRS[st.pair], C = window.CHEM;
    const lose = st.moved + (st.flying ? 1 : 0);
    const A = buildAtom(P.a, { electrons: P.a - lose, scale: SC }), B = buildAtom(P.b, { electrons: P.b + st.moved, scale: SC });
    A.group.position.set(-0.55, CY, 0); B.group.position.set(0.55, CY, 0);
    root.add(A.group, B.group); atoms = [A, B];
    marks[0].position.set(-0.55, CY + 0.58, 0); marks[1].position.set(0.55, CY + 0.58, 0);
    labs[0].text = C.E[P.a].sym + SUP(st.moved); labs[1].text = C.E[P.b].sym + SUP(-st.moved);
    if (st.flying) {
      const ia = C.shells(P.a - st.moved).length - 1, ib = C.shells(P.b + st.moved + 1).length - 1;
      flyer = new THREE.Mesh(ball, MAT.e); flyer.scale.setScalar(0.026 * SC * 1.3); root.add(flyer);
      fly = { a: V3(-0.55 + A.radius(ia), CY, 0), b: V3(0.55 - B.radius(ib), CY, 0) };
    } else { flyer = null; fly = null; }
  }
  function buildLattice() {
    const st = flat.state, n = st.n, pack = st.view === 'pack', o = (n - 1) / 2;
    ions = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
      const cl = flat.isCl(i, j, k), r = (cl ? 181 : 102) / 283 * D * (pack ? 1 : 0.38);
      const m = new THREE.Mesh(ball, (cl ? MAT.cl : MAT.na).clone());
      m.scale.setScalar(r); m.position.set((i - o) * D, CY + (j - o) * D, (k - o) * D); m.castShadow = true;
      const idx = i * n * n + j * n + k;
      bench.pickable(m, () => flat.pick(idx), { isEnabled: () => !flat.state.locked.includes('pick') });
      root.add(m); ions.push(m);
      if (!pack) [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(([a, b, c]) => {
        if (i + a >= n || j + b >= n || k + c >= n) return;
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, D, 8), MAT.rod);
        rod.position.copy(m.position).add(V3(a * D / 2, b * D / 2, c * D / 2));
        if (a) rod.rotation.z = Math.PI / 2; if (c) rod.rotation.x = Math.PI / 2;
        root.add(rod);
      });
    }
    labs.forEach(l => l.show(false));
  }

  function sync() {
    const st = flat.state;
    const key = st.mode === 'transfer' ? `t|${st.pair}|${st.moved}|${st.flying}` : `l|${st.n}|${st.view}`;
    if (key !== built) {
      root.traverse(o => bench.unpick(o)); root.clear(); atoms = []; ions = [];
      if (st.mode === 'transfer') { buildTransfer(); labs.forEach(l => l.show(true)); } else buildLattice();
      built = key;
    }
    if (st.mode === 'lattice') {
      const nb = st.sel != null ? flat.neighbours(st.sel) : [];
      ions.forEach((m, i) => { const on = i === st.sel, near = nb.includes(i); m.material.emissive.setHex(on ? 0xf2c230 : near ? 0xc07a10 : 0x000000); m.material.emissiveIntensity = on ? 0.9 : near ? 0.55 : 0; });
    }
  }
  bench.onFrame(() => {
    const t = performance.now() / 1000;
    atoms.forEach(a => a.spin(t));
    if (flyer && fly) { const u = flat.state.t, e = u * u * (3 - 2 * u); flyer.position.lerpVectors(fly.a, fly.b, e); flyer.position.y += 0.22 * Math.sin(Math.PI * e); }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ionic3d = function (init) {
  const flat = window.Sims.ionic(init);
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
