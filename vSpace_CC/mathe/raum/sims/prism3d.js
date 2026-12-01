/* Raumgeometrie – Prismen in 3D (ES module). Logic, controls and the 2D net from sims/prism.js.
   Local frame of the prism: the front face (3 cm × h) lies in the plane y = 0, x 0…3, z 0…−h; the cross-section is the
   right triangle (0,0), (3,0), (0,4) in x–y; the prism axis runs along −z. Scale 1 cm = 0.09 units.
   'build': the prism stands upright (group turned by 90° about x, drawn 1.5 × larger), glass walls, 1-cm triangular slices stack up inside.
   'net'  : the prism lies on its front face (drawn 1.3 × larger); the hypotenuse face turns about the edge at x = 3 (angle π − atan(4/3)),
            the back face about the far edge of the hypotenuse face (π − atan(3/4)), the two triangles about the
            front face's end edges (90°), so at t = 1 the strip 3 | 5 | 4 and both triangles lie flat on the table.
   Every face is a thin plate whose thickness points into the prism. Registers window.Sims.prism3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf das Prisma: Scheibe legen bzw. aufklappen', zh: '拖动：旋转视角 · 点击棱柱：放一片 / 展开', en: 'Drag: rotate the view · click the prism: add a slice / unfold' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Das Netz', zh: '展开图', en: 'The net' }
};
const U = 0.09, TH = 0.006;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TH1 = Math.PI - Math.atan(4 / 3), TH2 = Math.PI - Math.atan(3 / 4);
const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false }),
  edge: new THREE.LineBasicMaterial({ color: 0x5b6f78 }),
  front: new THREE.MeshStandardMaterial({ color: 0x8ab17d, roughness: 0.75, side: THREE.DoubleSide }),
  hyp: new THREE.MeshStandardMaterial({ color: 0x7fb3d5, roughness: 0.75, side: THREE.DoubleSide }),
  back: new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.75, side: THREE.DoubleSide }),
  cap: new THREE.MeshStandardMaterial({ color: 0xf08a6c, roughness: 0.75, side: THREE.DoubleSide }),
  slice: [new THREE.MeshStandardMaterial({ color: 0xf4a261, roughness: 0.6 }), new THREE.MeshStandardMaterial({ color: 0xe76f51, roughness: 0.6 })]
};
const tri = () => { const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(3 * U, 0); s.lineTo(0, 4 * U); s.closePath(); return s; };
const triGeo = depth => new THREE.ExtrudeGeometry(tri(), { depth, bevelEnabled: false });
function mesh(geo, mat) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.receiveShadow = true; return m; }
function edged(m) { m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), M.edge)); return m; }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.25, 1.85, 2.3), target: V3(0, 0.25, 0),
    fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const root = new THREE.Group(); scene.add(root);
  const marks = [0, 1, 2, 3, 4].map(() => { const o = new THREE.Object3D(); scene.add(o); return o; });
  const labs = marks.map(o => bench.label(o, { offset: V3(0, 0.03, 0) }));
  let built = '', piv = {}, slices = [];

  function build() {
    const st = flat.state, h = st.h, L = h * U;
    root.traverse(o => bench.unpick(o));
    root.clear();
    piv = {}; slices = [];
    const click = () => { const s = flat.state; if (s.mode === 'build') { if (!s.locked.includes('layer')) flat.addLayer(); } else if (!s.locked.includes('unfold')) flat.toggle(); };
    if (st.mode === 'build') {
      const glass = edged(new THREE.Mesh(triGeo(L), M.glass)); glass.position.z = -L; root.add(glass);
      bench.pickable(glass, click);
      for (let i = 0; i < h; i++) {
        const s = mesh(triGeo(U * 0.94), M.slice[i % 2]);
        s.scale.set(0.97, 0.97, 1); s.position.set(0.004, 0.004, -(i + 1) * U + 0.003);
        root.add(s); slices.push(s);
      }
      root.rotation.x = Math.PI / 2; root.scale.setScalar(1.5); root.position.set(-2.25 * U, 0, -3 * U);
    } else {
      const plate = (w, mat) => { const m = edged(mesh(new THREE.BoxGeometry(w * U, TH, L), mat)); m.position.set(w * U / 2, TH / 2, -L / 2); bench.pickable(m, click); return m; };
      root.add(plate(3, M.front));
      piv.p1 = new THREE.Group(); piv.p1.position.x = 3 * U; piv.p1.add(plate(5, M.hyp)); root.add(piv.p1);
      piv.p2 = new THREE.Group(); piv.p2.position.x = 5 * U; piv.p2.add(plate(4, M.back)); piv.p1.add(piv.p2);
      const cap = z => { const m = edged(mesh(triGeo(TH), M.cap)); m.position.z = z; bench.pickable(m, click); return m; };
      piv.cf = new THREE.Group(); piv.cf.add(cap(-TH)); root.add(piv.cf);
      piv.cb = new THREE.Group(); piv.cb.position.z = -L; piv.cb.add(cap(0)); root.add(piv.cb);
      const K = 1.3; root.rotation.x = 0; root.scale.setScalar(K); root.position.set(-6 * U * K, 0, L / 2 * K - 0.15);
      // label anchors on the faces of the flat net (world coordinates)
      [[1.5, 0], [5.5, 0], [10, 0], [12.9, 0], [1, L / 2 + 4 / 3 * U]].forEach(([x, z], i) => marks[i].position.set((x - 6) * U * K, 0.01, z * K - 0.15));
    }
    built = st.mode + '|' + h;
  }

  function sync() {
    const st = flat.state;
    if (built !== st.mode + '|' + st.h) build();
    const net = st.mode === 'net', t = st.t;
    if (net) {
      piv.p1.rotation.z = TH1 * (1 - t); piv.p2.rotation.z = TH2 * (1 - t);
      piv.cf.rotation.x = Math.PI / 2 * t; piv.cb.rotation.x = -Math.PI / 2 * t;
    } else slices.forEach((s, i) => { s.visible = i < st.layers; });
    const flatNow = net && t >= 0.999;
    const txt = ['3 cm', '5 cm', '4 cm', `h = ${st.h} cm`, 'G = 6 cm²'];
    labs.forEach((l, i) => { l.text = txt[i]; l.show(flatNow); });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.prism3d = function (init) {
  const flat = window.Sims.prism(init);
  let view = null, hint, resetBtn, schemTitle, schem;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem); };
  return {
    get state() { return flat.state; },
    get flat() { return flat; },
    mount(stage, controls, api) {
      stage.classList.add('stage-3d');
      const benchEl = el('div', { class: 'bench' });
      schem = el('div', { class: 'schematic' });
      schemTitle = el('div', { class: 'schematic-title' });
      const schemBody = el('div', { class: 'schematic-body' });
      schem.append(schemTitle, schemBody);
      hint = el('div', { class: 'bench-hint' });
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      const sch = () => { schem.style.display = flat.state.mode === 'net' && flat.state.t >= 0.999 ? '' : 'none'; };
      flat.mount(schemBody, controls, { changed: () => { sch(); if (view) view.sync(); api.changed(); } });
      sch();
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
