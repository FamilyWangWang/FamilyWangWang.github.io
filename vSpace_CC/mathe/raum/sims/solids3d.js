/* Raumgeometrie – Körper in 3D (ES module). Data, logic, controls and table from sims/solids.js.
   A polyhedron stands on the table with see-through faces, dark edges and small vertex balls; invisible, thicker
   hit shapes make edges and vertices easy to click. Only the kind being counted reacts to clicks; marked elements turn
   red (faces: light red). Curved solids are plain meshes. Registers window.Sims.solids3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick: markieren', zh: '拖动：旋转视角 · 点击：标记', en: 'Drag: rotate the view · click: mark' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Was du gezählt hast', zh: '你数出的结果', en: 'What you have counted' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RED = 0xd8432e;
const M = {
  face: () => new THREE.MeshStandardMaterial({ color: 0x8fb8dc, transparent: true, opacity: 0.42, roughness: 0.4, side: THREE.DoubleSide, depthWrite: false }),
  edge: () => new THREE.MeshStandardMaterial({ color: 0x24302c, roughness: 0.5 }),
  vert: () => new THREE.MeshStandardMaterial({ color: 0x24302c, roughness: 0.4 }),
  hit: new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
  solid: new THREE.MeshStandardMaterial({ color: 0x8fb8dc, roughness: 0.35, metalness: 0.05 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(1.3, 1.55, 2.4), target: V3(0, 0.42, 0),
    fov: 34, minDistance: 1.4, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const group = new THREE.Group(); scene.add(group);
  let built = null, parts = { v: [], e: [], f: [] };

  function build() {
    const st = flat.state, b = flat.BODIES[st.body];
    group.children.slice().forEach(c => { group.remove(c); });
    [...parts.v, ...parts.e, ...parts.f].forEach(p => bench.unpick(p.hit));
    parts = { v: [], e: [], f: [] };
    built = st.body;
    if (b.curved) {
      let m;
      if (st.body === 'zylinder') m = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.9, 64), M.solid);
      else if (st.body === 'kegel') m = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.95, 64), M.solid);
      else m = new THREE.Mesh(new THREE.SphereGeometry(0.5, 64, 40), M.solid);
      m.position.y = st.body === 'kugel' ? 0.5 : st.body === 'kegel' ? 0.475 : 0.45;
      m.castShadow = true; group.add(m);
      if (st.body !== 'kugel') { // rim circles as edges
        const ys = st.body === 'zylinder' ? [0.002, 0.9] : [0.002];
        ys.forEach(y => { const t = new THREE.Mesh(new THREE.TorusGeometry(st.body === 'zylinder' ? 0.45 : 0.5, 0.008, 8, 96), M.edge()); t.rotation.x = Math.PI / 2; t.position.y = y; group.add(t); });
      }
      return;
    }
    const P = b.v.map(p => V3(...p));
    const centre = P.reduce((a, p) => a.add(p), V3(0, 0, 0)).multiplyScalar(1 / P.length);
    // faces
    b.f.forEach((face, i) => {
      const pts = face.map(k => P[k]);
      const pos = [];
      for (let t = 1; t < pts.length - 1; t++) [pts[0], pts[t], pts[t + 1]].forEach(p => pos.push(p.x, p.y, p.z));
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      const mat = M.face();
      const m = new THREE.Mesh(g, mat); m.renderOrder = 1; group.add(m);
      // shrink the hit face a little towards its centre so edges and vertices win near the border
      const c = pts.reduce((a, p) => a.add(p.clone()), V3(0, 0, 0)).multiplyScalar(1 / pts.length);
      const n = new THREE.Vector3().subVectors(pts[1], pts[0]).cross(new THREE.Vector3().subVectors(pts[2], pts[0])).normalize();
      if (n.dot(c.clone().sub(centre)) < 0) n.negate();
      const hp = []; for (let t = 1; t < pts.length - 1; t++) [pts[0], pts[t], pts[t + 1]].forEach(p => { const q = c.clone().lerp(p, 0.85).addScaledVector(n, 0.004); hp.push(q.x, q.y, q.z); });
      const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(hp, 3));
      const hit = new THREE.Mesh(hg, M.hit); hit.material = M.hit.clone(); hit.material.side = THREE.DoubleSide; group.add(hit);
      parts.f.push({ mesh: m, hit });
    });
    // edges
    b.e.forEach(([a, c]) => {
      const p = P[a], q = P[c], len = p.distanceTo(q), mid = p.clone().add(q).multiplyScalar(0.5);
      const quat = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), q.clone().sub(p).normalize());
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, len, 8), M.edge()); m.position.copy(mid); m.quaternion.copy(quat); m.castShadow = true; group.add(m);
      const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, len * 0.8, 8), M.hit); hit.position.copy(mid); hit.quaternion.copy(quat); group.add(hit);
      parts.e.push({ mesh: m, hit });
    });
    // vertices
    P.forEach(p => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), M.vert()); m.position.copy(p); group.add(m);
      const hit = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), M.hit); hit.position.copy(p); group.add(hit);
      parts.v.push({ mesh: m, hit });
    });
    ['v', 'e', 'f'].forEach(kind => parts[kind].forEach((p, i) => bench.pickable(p.hit, () => flat.toggle(kind, i),
      { isEnabled: () => flat.state.count === kind && !flat.state.locked.includes('mark'), seeThrough: true })));
  }

  function sync() {
    const st = flat.state;
    if (built !== st.body) build();
    if (flat.BODIES[st.body].curved) return;
    parts.v.forEach((p, i) => { const on = st.marked.v.includes(i); p.mesh.material.color.set(on ? RED : 0x24302c); p.mesh.scale.setScalar(on ? 1.7 : (st.count === 'v' ? 1.25 : 1)); });
    parts.e.forEach((p, i) => { const on = st.marked.e.includes(i); p.mesh.material.color.set(on ? RED : 0x24302c); p.mesh.scale.set(on ? 2 : (st.count === 'e' ? 1.4 : 1), 1, on ? 2 : (st.count === 'e' ? 1.4 : 1)); });
    parts.f.forEach((p, i) => { const on = st.marked.f.includes(i); p.mesh.material.color.set(on ? 0xf08a6c : 0x8fb8dc); p.mesh.material.opacity = on ? 0.75 : 0.42; });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.solids3d = function (init) {
  const flat = window.Sims.solids(init);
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
