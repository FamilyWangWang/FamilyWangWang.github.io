/* Schwingungen & Wellen – 3D ripple tank (ES module). A shallow glass tank on legs (1 cm = 0.1 scene units, so
   40 cm × 30 cm = 4 × 3 units) with a water surface whose heights come from sims/ripple.js (exaggerated 4×).
   doppler: a dipper moves across, two observer microphones at x = ±18 cm; click the dipper to start.
   slit   : a barrier with a gap; double: two dippers; a probe buoy can be dragged over the water.
   Registers window.Sims.ripple3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  doppler: { de: 'Tauchkörper anklicken: losfahren · sonst ziehen: drehen', zh: '点击振子：开始运动 · 拖动其他地方：旋转视角', en: 'Click the dipper: start · drag elsewhere: rotate' },
  slit:    { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  double:  { de: 'Messfühler (Boje) auf dem Wasser ziehen · sonst ziehen: drehen', zh: '在水面上拖动探针（浮标）· 拖动其他地方：旋转视角', en: 'Drag the probe (buoy) on the water · drag elsewhere: rotate' },
  reset:   { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem:   { de: 'Wellenwanne von oben', zh: '从上方看水波槽', en: 'Ripple tank from above' },
  front:   { de: 'vorn', zh: '前方', en: 'in front' },
  back:    { de: 'hinten', zh: '后方', en: 'behind' }
};
const U = 0.1, WY = 0.8, NX = 120, NY = 90;

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  frame: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.3 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x5fa8d8, roughness: 0.18, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.1, transparent: true, opacity: 0.92 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.4 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.4 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x3a3f46, roughness: 0.6 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 4.1, 3.6), target: new THREE.Vector3(0, 0.6, 0.15),
    fov: 36, minDistance: 2, maxDistance: 12, designAspect: 1.4, maxPolar: 1.35
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const W = flat.W * U, H = flat.H * U;

  // tank
  const base = mesh(new RoundedBoxGeometry(W + 0.3, 0.06, H + 0.3, 2, 0.02), M.frame); base.position.y = WY - 0.08;
  scene.add(base);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
    const leg = mesh(new THREE.CylinderGeometry(0.04, 0.04, WY - 0.1, 10), M.steel); leg.position.set(sx * (W / 2 + 0.05), (WY - 0.1) / 2, sz * (H / 2 + 0.05)); scene.add(leg);
  });
  const walls = [[W + 0.3, 0.14, 0.03, 0, -(H / 2 + 0.14)], [W + 0.3, 0.14, 0.03, 0, H / 2 + 0.14], [0.03, 0.14, H + 0.3, -(W / 2 + 0.14), 0], [0.03, 0.14, H + 0.3, W / 2 + 0.14, 0]];
  walls.forEach(([a, b, c, x, z]) => { const wm = mesh(new THREE.BoxGeometry(a, b, c), M.glass, { cast: false }); wm.position.set(x, WY, z); scene.add(wm); });
  const geo = new THREE.PlaneGeometry(W, H, NX - 1, NY - 1);
  const water = mesh(geo, M.water, { cast: false });
  water.rotation.x = -Math.PI / 2; water.position.y = WY;
  scene.add(water);
  const hbuf = new Float32Array(NX * NY);

  // doppler parts
  const G = { doppler: new THREE.Group(), slit: new THREE.Group(), double: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const dipper = new THREE.Group();
  const ball = mesh(new THREE.SphereGeometry(0.07, 18, 12), M.red);
  const rod = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 8), M.steel); rod.position.y = 0.3;
  dipper.add(ball, rod);
  const dgrip = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); dgrip.position.y = 0.15; dipper.add(dgrip);
  G.doppler.add(dipper);
  bench.pickable(dipper, () => flat.start(), { isEnabled: () => flat.state.mode === 'doppler' && !locked('run') });
  const mics = [1, -1].map(s => {
    const g = new THREE.Group();
    const head = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 14), M.yellow); head.rotation.z = Math.PI / 2;
    const post = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.35, 8), M.steel); post.position.y = 0.18;
    g.add(head, post); g.position.set(s * flat.XO * U, WY + 0.08, 0);
    G.doppler.add(g);
    return g;
  });
  const micLabs = mics.map(m => bench.label(m, { offset: new THREE.Vector3(0, 0.5, 0) }));
  // slit barrier
  const barL = mesh(new THREE.BoxGeometry(0.05, 0.12, 1), M.dark), barR = mesh(new THREE.BoxGeometry(0.05, 0.12, 1), M.dark);
  G.slit.add(barL, barR);
  // two dippers + probe
  const dips = [1, -1].map(() => { const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.06, 16, 10), M.red); const r = mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.5, 8), M.steel); r.position.y = 0.25; g.add(b, r); G.double.add(g); return g; });
  const bridge = mesh(new THREE.BoxGeometry(0.05, 0.04, 1.2), M.steel); G.double.add(bridge);
  const probe = new THREE.Group();
  const buoy = mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.08, 16), M.yellow);
  const flag = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.25, 6), M.dark); flag.position.y = 0.14;
  const pgrip = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ visible: false }));
  probe.add(buoy, flag, pgrip);
  G.double.add(probe);
  const probeLab = bench.label(probe, { offset: new THREE.Vector3(0, 0.45, 0) });
  bench.draggable(probe, {
    planeY: WY,
    onDrag: p => flat.setProbe(p.x / U, p.z / U),
    isEnabled: () => flat.state.mode === 'double' && !locked('probe')
  });

  const omega = () => 2 * Math.PI * (flat.state.mode === 'doppler' ? 2 : flat.state.f);
  bench.onFrame(() => {
    const st = flat.state, m = st.mode;
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    flat.heights(NX, NY, hbuf);
    const pos = geo.attributes.position.array;
    for (let n = 0; n < NX * NY; n++) pos[n * 3 + 2] = hbuf[n] * 0.04;
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
    const bob = Math.sin(omega() * st.t) * 0.02;
    if (m === 'doppler') dipper.position.set(flat.xsAt(st.t) * U, WY + 0.02 + (st.run ? bob : 0), 0);
    if (m === 'double') {
      dips[0].position.set(flat.XS * U, WY + 0.02 + bob, st.d / 2 * U);
      dips[1].position.set(flat.XS * U, WY + 0.02 + bob, -st.d / 2 * U);
      bridge.position.set(flat.XS * U, WY + 0.5, 0);
      const i = Math.max(0, Math.min(NX - 1, Math.round((st.px + flat.W / 2) / flat.W * NX - 0.5)));
      const j = Math.max(0, Math.min(NY - 1, Math.round((st.py + flat.H / 2) / flat.H * NY - 0.5)));
      probe.position.set(st.px * U, WY + hbuf[j * NX + i] * 0.04 + 0.02, st.py * U);
    }
  });

  function sync() {
    const st = flat.state, r = st.res || {};
    const gap = st.w * U, seg = (H - gap) / 2;
    barL.scale.z = seg; barL.position.set(flat.XB * U, WY + 0.02, -(gap / 2 + seg / 2));
    barR.scale.z = seg; barR.position.set(flat.XB * U, WY + 0.02, gap / 2 + seg / 2);
    const fmt = x => (x == null ? '…' : !isFinite(x) ? '∞' : `${I18N.num(x, 2)} Hz`);
    micLabs[0].text = `${T(STR.front)}: ${fmt(r.ff)}`; micLabs[1].text = `${T(STR.back)}: ${fmt(r.fb)}`;
    micLabs.forEach(l => l.show(st.mode === 'doppler'));
    probeLab.text = r.amp != null ? `${I18N.num(r.amp * 100, 0)} %` : ''; probeLab.show(st.mode === 'double');
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ripple3d = function (init) {
  const flat = window.Sims.ripple(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR[flat.state.mode]); schemTitle.textContent = T(STR.schem); };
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
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
