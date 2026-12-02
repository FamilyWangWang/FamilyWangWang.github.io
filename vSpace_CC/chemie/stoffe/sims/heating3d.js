/* Stoffe und Teilchen – Teilchenmodell in 3D (ES module). Model, controls and heating curve from heating.js.
   A glass box with 64 particles (pure water: 64 water particles; salt water: 56 water particles + 4 Na⁺ + 4 Cl⁻).
   Each water particle is solid, liquid or gas according to the current fractions (rank order): solid particles vibrate
   in a 4×4×4 lattice, liquid ones jostle in the lower part of the box, gas particles fly through the whole box.
   Ions never evaporate; they sit in the lattice while frozen and move freely in the liquid.
   The model is a picture, not to scale. Registers window.Sims.heating3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · Teilchenmodell, nicht maßstabsgetreu', zh: '拖动：旋转 · 粒子模型，不按比例', en: 'Drag: rotate · particle model, not to scale' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Heizkurve', zh: '加热曲线', en: 'Heating curve' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const BOX = 0.6, Y0 = 0.04, R = 0.03, N = 64;
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.45, 0.85, 1.45), target: V3(0, Y0 + BOX / 2, 0),
    fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const box = new THREE.Mesh(new THREE.BoxGeometry(BOX, BOX, BOX), new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.12, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }));
  box.position.y = Y0 + BOX / 2; scene.add(box);
  scene.add(new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x8a958f })).translateY(Y0 + BOX / 2));
  const tag = new THREE.Object3D(); tag.position.set(0, Y0 + BOX + 0.06, 0); scene.add(tag);
  const lab = bench.label(tag, { offset: V3(0, 0, 0), className: 'is-big' });
  const geo = new THREE.SphereGeometry(R, 16, 12);
  const MAT = { w: new THREE.MeshStandardMaterial({ color: 0x4f8fd0, roughness: 0.35 }), na: new THREE.MeshStandardMaterial({ color: 0x8e6cc9, roughness: 0.35 }), cl: new THREE.MeshStandardMaterial({ color: 0x3fae4a, roughness: 0.35 }) };
  const r = rng(5), sp = 0.1, half = BOX / 2 - R;
  const parts = [];
  for (let i = 0; i < N; i++) {
    const m = new THREE.Mesh(geo, MAT.w); m.castShadow = true; scene.add(m);
    const lx = i % 4, lz = Math.floor(i / 4) % 4, ly = Math.floor(i / 16);
    parts.push({ m, L: V3((lx - 1.5) * sp, Y0 + R + 0.01 + ly * sp, (lz - 1.5) * sp), P: V3((r() - 0.5) * 2 * half, Y0 + R + r() * 0.25, (r() - 0.5) * 2 * half), v: V3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), rank: 0, ion: null });
  }
  // random rank order so that melting / boiling takes particles from everywhere
  parts.map((p, i) => [p, r()]).sort((a, b) => a[1] - b[1]).forEach(([p], i) => { p.rank = i; });
  let built = '';
  function sync() {
    const st = flat.state;
    if (built !== st.sample) {
      // salt water: 4 Na⁺ and 4 Cl⁻ replace 8 water particles in the middle of the lattice
      parts.forEach((p, i) => { p.ion = null; p.m.material = MAT.w; });
      if (st.sample === 'salt') [21, 22, 25, 26, 37, 38, 41, 42].forEach((i, k) => { parts[i].ion = k % 2 ? 'cl' : 'na'; parts[i].m.material = MAT[parts[i].ion]; });
      built = st.sample;
    }
    lab.text = 'ϑ = ' + I18N.num(flat.cur().T, 1).replace('-', '−') + ' °C';
  }
  let last = performance.now();
  bench.onFrame(() => {
    const st = flat.state, c = flat.cur(), now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    const water = parts.filter(p => !p.ion), nw = water.length;
    const nSolid = Math.round(c.solid * nw), nGas = Math.round(c.gas * nw);
    const heat = Math.max(0.2, (c.T + 40) / 160), t = now / 1000;
    const liqTop = Y0 + R + 0.06 + 0.22 * (1 - nGas / nw);
    parts.forEach(p => {
      const rank = p.ion ? (c.solid > 0.5 ? -1 : nw) : p.rank % nw;
      const kind = p.ion ? (c.solid > 0.5 ? 's' : 'l') : rank < nSolid ? 's' : rank >= nw - nGas ? 'g' : 'l';
      let target;
      if (kind === 's') {
        const a = 0.006 * heat;
        target = p.L.clone().add(V3(Math.sin(t * 23 + p.rank) * a, Math.sin(t * 19 + p.rank * 2) * a, Math.sin(t * 29 + p.rank * 3) * a));
        p.P.copy(target);
      } else {
        const speed = (kind === 'g' ? 0.9 : 0.12) * heat;
        if (kind === 'l') p.v.add(V3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.6)).normalize();
        p.P.addScaledVector(p.v, speed * dt);
        const top = kind === 'g' ? Y0 + BOX - R : liqTop;
        ['x', 'z'].forEach(k => { if (Math.abs(p.P[k]) > half) { p.P[k] = Math.sign(p.P[k]) * half; p.v[k] *= -1; } });
        if (p.P.y < Y0 + R) { p.P.y = Y0 + R; p.v.y = Math.abs(p.v.y); }
        if (p.P.y > top) { p.P.y = top; p.v.y = -Math.abs(p.v.y); }
        target = p.P;
      }
      p.m.position.lerp(target, kind === 's' ? 0.2 : 0.5);
    });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.heating3d = function (init) {
  const flat = window.Sims.heating(init);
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
