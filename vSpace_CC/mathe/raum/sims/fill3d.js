/* Raumgeometrie – Pyramide / Kegel umschütten in 3D (ES module). Logic, controls and 2D view from sims/fill.js.
   Left: a stand holding the hollow pyramid (or cone, or hemisphere bowl) upside down under a tap. Right: the glass prism (or cylinder).
   Pouring lifts the small vessel over the big one, tips it and lets the water run over. Scale 1 cm = 0.07 units.
   Registers window.Sims.fill3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Vorderansicht', zh: '正视图', en: 'Front view' },
  full:  { de: 'voll ✓', zh: '满了 ✓', en: 'full ✓' }
};
const U = 0.07, SX = -0.6, BX = 0.5;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false }),
  edge: new THREE.LineBasicMaterial({ color: 0x5b6f78 }),
  water: new THREE.MeshStandardMaterial({ color: 0x3f8fd6, transparent: true, opacity: 0.72, roughness: 0.15 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 })
};
function mesh(geo, mat, cast = true) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; }
function withEdges(m) { m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), M.edge)); return m; }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.05, 1.75, 3.55), target: V3(0, 0.66, 0),
    fov: 34, minDistance: 1.5, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const H = 10 * U, rimY = H + 0.1;

  // stand under the tap
  const plate = mesh(new RoundedBoxGeometry(0.5, 0.03, 0.4, 2, 0.01), M.dark); plate.position.set(SX, 0.015, 0);
  const postL = mesh(new THREE.CylinderGeometry(0.012, 0.012, rimY, 10), M.steel); postL.position.set(SX - 0.3, rimY / 2, 0);
  const postR = postL.clone(); postR.position.x = SX + 0.3;
  const plateW = mesh(new RoundedBoxGeometry(0.72, 0.03, 0.12, 2, 0.01), M.dark); plateW.position.set(SX, 0.015, 0);
  scene.add(plate, plateW, postL, postR);
  const holder = new THREE.Group(); holder.position.set(SX, rimY - 0.012, 0); scene.add(holder);
  // tap
  const tapPost = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.45, 12), M.steel); tapPost.position.set(SX - 0.45, 0.725, 0);
  const tapArm = mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.47, 12), M.steel); tapArm.rotation.z = Math.PI / 2; tapArm.position.set(SX - 0.225, 1.43, 0);
  const spout = mesh(new THREE.CylinderGeometry(0.022, 0.014, 0.1, 12), M.steel); spout.position.set(SX, 1.38, 0);
  const tapBase = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.03, 20), M.dark); tapBase.position.set(SX - 0.45, 0.015, 0);
  scene.add(tapPost, tapArm, spout, tapBase);
  const streamGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 8);
  const stream = mesh(streamGeo, M.water, false); stream.visible = false; scene.add(stream);

  const small = new THREE.Group(); scene.add(small);
  const big = new THREE.Group(); big.position.set(BX, 0, 0); scene.add(big);
  const labMark = new THREE.Object3D(); big.add(labMark);
  const bigLab = bench.label(labMark, { offset: V3(0, 0, 0) });
  let built = '', smallR = 0, smallH = 0, bigH = H, sWater, bWater, bigInner, hemi = false;
  const key = st => st.mode + st.k + (st.mode === 'sph' ? st.vessel : '');

  function build() {
    const st = flat.state, sph = st.mode === 'sph', cone = st.mode === 'cone' || sph;
    small.clear(); big.clear(); holder.clear(); big.add(labMark);
    bigH = sph ? 3 * U : H;
    hemi = sph && st.vessel === 'half';
    smallH = sph ? 3 * U : st.k * H;
    const R = (cone ? 3 : flat.DIM.pyr.a / Math.SQRT2) * U;
    smallR = R;
    const seg = cone ? 48 : 4;
    if (hemi) {
      // hemisphere bowl hanging below its rim (the group origin)
      const shell = mesh(new THREE.SphereGeometry(R, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.glass, false);
      const rim = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CircleGeometry(R, 48)), M.edge); rim.rotation.x = -Math.PI / 2;
      sWater = mesh(new THREE.BufferGeometry(), M.water, false); sWater.userData.f = -1;
      small.add(shell, rim, sWater);
    } else {
      const shell = withEdges(mesh(new THREE.ConeGeometry(R, smallH, seg, 1, true), M.glass, false));
      shell.rotation.set(Math.PI, cone ? 0 : Math.PI / 4, 0); shell.position.y = -smallH / 2;
      sWater = mesh(new THREE.ConeGeometry(1, 1, seg), M.water, false);
      sWater.rotation.set(Math.PI, cone ? 0 : Math.PI / 4, 0);
      small.add(shell, sWater);
    }
    labMark.position.y = bigH + 0.25;
    // holder frame at the rim
    if (cone) { const ring = mesh(new THREE.TorusGeometry(R + 0.012, 0.01, 8, 48), M.steel); ring.rotation.x = Math.PI / 2; holder.add(ring); }
    else { const a = flat.DIM.pyr.a * U + 0.03; [[0, a / 2, a, 0.02], [0, -a / 2, a, 0.02], [a / 2, 0, 0.02, a], [-a / 2, 0, 0.02, a]].forEach(([x, z, w, d]) => { const b = mesh(new THREE.BoxGeometry(w, 0.02, d), M.steel); b.position.set(x, 0, z); holder.add(b); }); }
    [-1, 1].forEach(s => { const arm = mesh(new THREE.BoxGeometry(Math.abs(0.3 - (cone ? R : flat.DIM.pyr.a * U / 2)), 0.02, 0.02), M.steel); arm.position.set(s * (0.3 + (cone ? R : flat.DIM.pyr.a * U / 2)) / 2, 0, 0); holder.add(arm); });
    // big vessel
    if (cone) {
      const r = flat.DIM.cone.r * U;
      bigInner = { w: r * 2 * 0.985 };
      big.add(withEdges(mesh(new THREE.CylinderGeometry(r, r, bigH, 48, 1, true), M.glass, false)).translateY(bigH / 2));
      const bottom = mesh(new THREE.CircleGeometry(r, 48), M.glass, false); bottom.rotation.x = -Math.PI / 2; bottom.position.y = 0.002; big.add(bottom);
      bWater = mesh(new THREE.CylinderGeometry(r * 0.985, r * 0.985, 1, 48), M.water, false);
    } else {
      const a = flat.DIM.pyr.a * U;
      const box = new THREE.BoxGeometry(a, H, a);
      big.add(withEdges(mesh(box, M.glass, false)).translateY(H / 2));
      bWater = mesh(new THREE.BoxGeometry(a * 0.985, 1, a * 0.985), M.water, false);
    }
    big.add(bWater);
    built = key(st);
  }
  /** water in the hemisphere: a spherical cap of depth y (bowl radius R), rebuilt when the amount changes */
  function hemiWater(f) {
    if (Math.abs(sWater.userData.f - f) < 1e-4) return;
    sWater.userData.f = f;
    const R = smallR * 0.97;
    let lo = 0, hi = R;
    for (let i = 0; i < 40; i++) { const y = (lo + hi) / 2; if (y * y * (3 * R - y) / (2 * R ** 3) < f) lo = y; else hi = y; }
    const y = (lo + hi) / 2, a = Math.acos(Math.max(-1, Math.min(1, (R - y) / R)));
    sWater.geometry.dispose();
    const cap = new THREE.SphereGeometry(R, 40, 16, 0, Math.PI * 2, Math.PI - a, a);
    const top = new THREE.CircleGeometry(R * Math.sin(a), 40); top.rotateX(-Math.PI / 2); top.translate(0, -(R - y), 0);
    const g = new THREE.BufferGeometry();
    const merge = [cap, top].map(x => x.toNonIndexed());
    const pos = []; merge.forEach(x => pos.push(...x.attributes.position.array));
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    sWater.geometry = g;
  }

  const restPos = () => V3(SX, rimY, 0);
  function sync() {
    const st = flat.state;
    if (built !== key(st)) build();
    // small vessel position / tilt
    let pos = restPos(), tilt = 0;
    // tipped by 2.15 rad the lowest rim point sits 0.55 R to the left of the pivot: put it over the middle
    const over = V3(BX + 0.55 * smallR, bigH + 0.25 + smallR * 0.84, 0);
    if (st.busy === 'pour') {
      const u = st.u, e = x => x * x * (3 - 2 * x);
      if (u < 0.3) { const k = e(u / 0.3); pos = restPos().lerp(over, k); tilt = 2.15 * k * 0.35; }
      else if (u < 0.7) { pos = over; tilt = 2.15 * (0.35 + 0.65 * e(Math.min(1, (u - 0.3) / 0.15))); }
      else { const k = e((u - 0.7) / 0.3); pos = over.clone().lerp(restPos(), k); tilt = 2.15 * (1 - k); }
    }
    small.position.copy(pos); small.rotation.z = -tilt;
    // water in the small vessel: an upside-down cone / pyramid of height wy
    let wy;
    sWater.visible = st.small > 0.002;
    if (hemi) {
      hemiWater(Math.max(0.002, st.small));
      const R = smallR * 0.97; let lo = 0, hi = R;
      for (let i = 0; i < 30; i++) { const y = (lo + hi) / 2; if (y * y * (3 * R - y) / (2 * R ** 3) < st.small) lo = y; else hi = y; }
      wy = lo;
    } else {
      wy = smallH * Math.cbrt(Math.max(0, st.small));
      sWater.scale.set(smallR * wy / smallH * 0.97, Math.max(wy, 1e-4), smallR * wy / smallH * 0.97);
      sWater.position.y = -smallH + wy / 2;
    }
    // water in the big vessel
    const lvl = Math.min(1, st.big / st.res.cap);
    bWater.visible = lvl > 0.002;
    bWater.scale.y = Math.max(lvl * bigH, 1e-4); bWater.position.y = lvl * bigH / 2 + 0.003;
    // streams
    stream.visible = false;
    if (st.busy === 'fill') {
      const topY = rimY - smallH + wy;
      stream.visible = true; stream.scale.y = 1.33 - topY; stream.position.set(SX, (1.33 + topY) / 2, 0);
    } else if (st.busy === 'pour' && st.u > 0.36 && st.u < 0.7) {
      small.updateMatrixWorld(true);
      const lip = small.localToWorld(V3(smallR * (st.mode === 'pyr' ? Math.SQRT1_2 : 1), 0, 0));
      const surf = lvl * bigH + 0.01;
      stream.visible = true; stream.scale.y = Math.max(0.01, lip.y - surf); stream.position.set(lip.x, (lip.y + surf) / 2, 0);
    }
    bigLab.text = `${st.pours} × ` + (st.res.full ? T(STR.full) : '');
    bigLab.show(st.pours > 0 || st.res.full);
  }
  bench.onFrame(() => { if (flat.state.busy) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.fill3d = function (init) {
  const flat = window.Sims.fill(init);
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
