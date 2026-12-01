/* Atombau und Bindung – Polarität in 3D (ES module). Logic, controls and 2D panel from polar.js.
   'mol'   : ball-and-stick model (chemie/shared/molecules.js); every atom gets a pale halo, red for a negative and blue
             for a positive partial charge (opacity ~ |q|); δ labels for polar molecules; the centres of positive and
             negative charge are marked – if they coincide (CO2, CH4) the molecule is no dipole.
   'stream': burette tip, falling stream (tube along x(y) = −D·((y0 − y)/(y0 − y1))², 1 cm = 0.09 units) into a beaker, rubbed rod from the left.
   'hbond' : ice-like cluster: middle water molecule, two neighbours accept its H atoms (a lone pair turned towards
             them), two neighbours give an H to its lone pairs; O···O 2.8 Å; bridges drawn dashed.
   Registers window.Sims.polar3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { MOL, buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · rot δ−, blau δ+', zh: '拖动：旋转 · 红色 δ−，蓝色 δ+', en: 'Drag: rotate · red δ−, blue δ+' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { mol: { de: 'Die Bindung', zh: '化学键', en: 'The bond' }, stream: { de: 'Vergleich', zh: '比较', en: 'Comparison' }, hbond: { de: 'Siedetemperaturen', zh: '沸点', en: 'Boiling points' } }
};
const CY = 0.6;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const ball = new THREE.SphereGeometry(1, 24, 16);
const halo = { neg: new THREE.Color(0xd8392c), pos: new THREE.Color(0x2f6fd6) };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });

function charges(mol, EN) {
  const q = mol.atoms.map(() => 0);
  mol.bonds.forEach(([i, j]) => { const d = EN(mol.atoms[j][0]) - EN(mol.atoms[i][0]); q[i] += d; q[j] -= d; });
  return q;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.3, 1.0, 2.25), target: V3(0, CY, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const root = new THREE.Group(); scene.add(root);
  const marks = [0, 1, 2, 3].map(() => { const o = new THREE.Object3D(); scene.add(o); return o; });
  const labs = marks.map(o => bench.label(o, { offset: V3(0, 0.1, 0) }));
  let built = '', stream = null, rod = null, bridges = [], streamMat = null;

  function buildMol(st) {
    const mol = MOL[st.mol], S = 0.42, m = buildModel(mol, S);
    m.lps.forEach(l => { l.visible = false; });
    const g = new THREE.Group(); g.position.y = CY; g.add(m.group); root.add(g);
    const q = charges(mol, flat.EN), polar = flat.DIPOLE[st.mol] || st.mol === 'CO2';
    m.atoms.forEach((a, i) => {
      if (Math.abs(q[i]) < 0.05) return;
      const h = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: q[i] < 0 ? halo.neg : halo.pos, transparent: true, opacity: Math.min(0.42, 0.12 + Math.abs(q[i]) * 0.2), depthWrite: false }));
      h.scale.setScalar(a.scale.x * 1.9); h.position.copy(a.position); m.group.add(h);
    });
    labs.forEach(l => l.show(false));
    if (polar) m.atoms.slice(0, 4).forEach((a, i) => {
      marks[i].position.copy(a.position).add(V3(0, CY, 0)); labs[i].text = q[i] < 0 ? 'δ−' : 'δ+'; labs[i].show(true);
    });
    // centres of positive and negative charge
    const cen = sgn => { let w = 0; const c = V3(0, 0, 0); q.forEach((qi, i) => { if (qi * sgn > 0.01) { c.addScaledVector(m.pos[i], Math.abs(qi)); w += Math.abs(qi); } }); return w ? c.multiplyScalar(1 / w) : null; };
    const cp = cen(1), cn = cen(-1);
    if (cp && cn) [[cp, 0x2f6fd6], [cn, 0xd8392c]].forEach(([c, col]) => {
      const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.03), new THREE.MeshBasicMaterial({ color: col, depthTest: false }));
      s.position.copy(c); s.renderOrder = 5; m.group.add(s);
    });
  }

  function buildStream() {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.35, 20, 1, true), glass); tube.position.set(0, 1.08, 0);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.005, 0.1, 16, 1, true), glass); tip.position.set(0, 0.86, 0);
    const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.12, 0.18, 32, 1, true), glass); beaker.position.set(-0.05, 0.09, 0);
    const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.12, 32), glass); bottom.rotation.x = -Math.PI / 2; bottom.position.set(-0.05, 0.002, 0);
    streamMat = new THREE.MeshStandardMaterial({ color: 0x4f8fd0, transparent: true, opacity: 0.9, roughness: 0.1 });
    rod = new THREE.Group();
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.5, 16), new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.3 }));
    r.rotation.z = Math.PI / 2; r.position.x = -0.25; r.castShadow = true; rod.add(r);
    rod.position.y = 0.5;
    root.add(tube, tip, beaker, bottom, rod);
  }
  function syncStream(st) {
    const D = flat.deflect() * 0.09, y0 = 0.81, y1 = 0.12;
    const pts = []; for (let k = 0; k <= 24; k++) { const y = y0 - (y0 - y1) * k / 24, u = (y0 - y) / (y0 - y1); pts.push(V3(-D * u * u, y, 0)); }
    if (stream) { root.remove(stream); stream.geometry.dispose(); }
    stream = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.008, 8, false), streamMat); root.add(stream);
    streamMat.color.setHex(st.liquid === 'water' ? 0x4f8fd0 : 0xd9d2a8);
    const ur = (y0 - rod.position.y) / (y0 - y1);
    rod.position.x = -D * ur * ur - 0.012 - st.d * 0.045; // rod tip d cm left of the stream at its height
  }

  function buildHbond() {
    const S = 0.21, W = MOL.H2O, O = V3(...W.atoms[0].slice(1));
    const hdir = [1, 2].map(i => V3(...W.atoms[i].slice(1)).sub(O).normalize()), ldir = W.lps.map(d => V3(...d).normalize());
    const g = new THREE.Group(); g.position.y = CY; root.add(g);
    const place = (q, oTarget) => {
      const m = buildModel(W, S); m.group.quaternion.copy(q);
      m.group.position.copy(oTarget.clone().multiplyScalar(S)).sub(O.clone().multiplyScalar(S).applyQuaternion(q));
      g.add(m.group); return m;
    };
    const center = place(new THREE.Quaternion(), O);
    center.atoms.forEach(a => bench.pickable(a, () => flat.pickCenter(), { isEnabled: () => !flat.state.locked.includes('pick') }));
    const world = (m, i) => m.pos[i].clone().applyQuaternion(m.group.quaternion).add(m.group.position);
    bridges = [];
    const dash = (a, b) => {
      const grp = new THREE.Group(), n = 7, mat = new THREE.MeshBasicMaterial({ color: 0x8a958f });
      for (let k = 0; k < n; k++) {
        const p = a.clone().lerp(b, (k + 0.3) / n), p2 = a.clone().lerp(b, (k + 0.7) / n), len = p.distanceTo(p2);
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, len, 6), mat);
        c.position.copy(p).lerp(p2, 0.5); c.quaternion.setFromUnitVectors(V3(0, 1, 0), p2.clone().sub(p).normalize()); grp.add(c);
      }
      g.add(grp); bridges.push(mat);
    };
    // neighbours accepting the middle molecule's H atoms: one of their lone pairs points back
    hdir.forEach((h, i) => {
      const q = new THREE.Quaternion().setFromUnitVectors(ldir[0], h.clone().negate());
      const m = place(q, O.clone().addScaledVector(h, 2.8)); m.lps.forEach(l => { l.visible = false; });
      dash(world(center, i + 1), world(m, 0));
    });
    // neighbours donating an H to the middle molecule's lone pairs
    ldir.forEach(l => {
      const q = new THREE.Quaternion().setFromUnitVectors(hdir[0], l.clone().negate());
      const m = place(q, O.clone().addScaledVector(l, 2.8)); m.lps.forEach(x => { x.visible = false; });
      dash(world(m, 1), world(center, 0));
    });
  }

  function sync() {
    const st = flat.state, key = st.mode + '|' + (st.mode === 'mol' ? st.mol : '');
    if (key !== built) {
      root.traverse(o => bench.unpick(o)); root.clear(); stream = null; bridges = []; labs.forEach(l => l.show(false));
      if (st.mode === 'mol') buildMol(st); else if (st.mode === 'stream') buildStream(); else buildHbond();
      built = key;
    }
    if (st.mode === 'stream') syncStream(st);
    if (st.mode === 'hbond') bridges.forEach(m => m.color.setHex(st.center ? 0xe0a321 : 0x8a958f));
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.polar3d = function (init) {
  const flat = window.Sims.polar(init);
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
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); labels(); api.changed(); } });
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
