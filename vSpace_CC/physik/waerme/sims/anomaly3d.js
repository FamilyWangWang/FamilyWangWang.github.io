/* Wärmelehre – 3D anomaly of water (ES module). A round flask full of water, closed by a red rubber stopper with a
   thin glass riser tube in front of a mm scale, standing in a cooling bath with ice cubes. A cooling thermostat with a
   display and a draggable knob sets the temperature. Frozen: the water turns to ice and cracks appear in the flask.
   Physics, controls and the 2D graph from sims/anomaly.js. Registers window.Sims.anomaly3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Knopf am Thermostat ziehen: Temperatur · sonst ziehen: drehen', zh: '拖动恒温器旋钮：温度 · 拖动其他地方：旋转视角', en: 'Drag the thermostat knob: temperature · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' },
  level: { de: 'Steigrohr', zh: '细管', en: 'riser' }
};
const MM = 0.02, RISER0 = 2.35;    // scene units per mm on the riser; y of the stopper top

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  rubber: new THREE.MeshStandardMaterial({ color: 0xb8352c, roughness: 0.8 }),
  white: new THREE.MeshStandardMaterial({ color: 0xeceeef, roughness: 0.5 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.4 }),
  crack: new THREE.MeshBasicMaterial({ color: 0x223344 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 4.4, 9.8), target: new THREE.Vector3(-0.2, 2.6, 0),
    fov: 36, minDistance: 3, maxDistance: 18, designAspect: 1.5, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  // cooling bath
  const bath = new THREE.Group();
  const bw = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.3, 1.3, 48, 1, true), M.glass); bw.position.y = 0.65; bw.renderOrder = 6;
  const bwat = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.26, 1.0, 48), new THREE.MeshPhysicalMaterial({ color: 0x8fc6ee, transparent: true, opacity: 0.35, depthWrite: false })); bwat.position.y = 0.5; bwat.renderOrder = 3;
  bath.add(bw, bwat);
  let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cubes = [];
  for (let i = 0; i < 14; i++) { const c = mesh(new RoundedBoxGeometry(0.2, 0.18, 0.2, 2, 0.04), new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.8 })); const a = rnd() * Math.PI * 2; c.position.set(Math.cos(a) * (1.05 + rnd() * 0.15), 0.95 + rnd() * 0.06, Math.sin(a) * (1.05 + rnd() * 0.15)); c.rotation.set(rnd(), rnd(), rnd()); bath.add(c); cubes.push(c); }
  scene.add(bath);
  // flask
  const flask = new THREE.Group();
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.85, 40, 28), M.glass); bulb.position.y = 0.95; bulb.renderOrder = 6;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.7, 24, 1, true), M.glass); neck.position.y = 1.95; neck.renderOrder = 6;
  const wMat = new THREE.MeshPhysicalMaterial({ color: 0x5aa8e0, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false });
  const water = new THREE.Mesh(new THREE.SphereGeometry(0.82, 40, 28), wMat); water.position.y = 0.95; water.renderOrder = 4;
  const wneck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.5, 24), wMat); wneck.position.y = 1.9; wneck.renderOrder = 4;
  const stopper = mesh(new THREE.CylinderGeometry(0.21, 0.18, 0.3, 24), M.rubber); stopper.position.y = RISER0 - 0.15;
  const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.2, 12), M.glass); riser.position.y = RISER0 + 1.1; riser.renderOrder = 6;
  const colMat = new THREE.MeshStandardMaterial({ color: 0x2f7fd0, roughness: 0.3 });
  const col = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 8), colMat, { cast: false });
  const cracks = new THREE.Group();
  [[0.3, 1.2, 0.8, 0.6], [-0.5, 0.9, 0.7, -0.5], [0.1, 0.5, 0.82, 1.2]].forEach(([x, y, z, r]) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.5, 0.02), M.crack); c.position.set(x, y, z * 0.95); c.rotation.z = r; cracks.add(c); });
  flask.add(bulb, neck, water, wneck, stopper, riser, col, cracks);
  scene.add(flask);
  const scaleTex = makeCanvasTexture(128, 1024, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1d1f22'; c.font = '700 34px "Segoe UI", Arial';
    for (let mm = 0; mm <= 110; mm++) { const y = h - mm / 110 * h; const L = mm % 10 === 0 ? 56 : mm % 5 === 0 ? 36 : 18; c.fillRect(0, y - 1.5, L, 3); if (mm % 10 === 0 && mm > 0 && mm < 110) c.fillText(String(mm), 62, y + 12); }
  });
  const scale = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 110 * MM), new THREE.MeshStandardMaterial({ map: scaleTex, roughness: 0.7 }));
  scale.position.set(0.24, RISER0 + 110 * MM / 2, -0.06);
  flask.add(scale);
  const lab = bench.label(scale, { offset: new THREE.Vector3(0.3, 1.25, 0) });
  // thermostat
  const th = new THREE.Group();
  const tb = mesh(new RoundedBoxGeometry(1.7, 1.0, 1.1, 4, 0.08), M.white); tb.position.y = 0.5;
  const tc = makeCanvasTexture(512, 200, () => {});
  const td = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.36), new THREE.MeshBasicMaterial({ map: tc, toneMapped: false })); td.position.set(-0.3, 0.65, 0.555);
  const knob = new THREE.Group();
  const kk = mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.12, 24), M.dark); kk.rotation.x = Math.PI / 2;
  const km = mesh(new THREE.BoxGeometry(0.03, 0.12, 0.01), new THREE.MeshStandardMaterial({ color: 0xf2f2ee }), { cast: false }); km.position.set(0, 0.07, 0.065);
  const kg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.35), new THREE.MeshBasicMaterial({ visible: false }));
  knob.add(kk, km, kg); knob.position.set(0.5, 0.65, 0.58);
  th.add(tb, td, knob);
  th.position.set(-2.6, 0, 0.5); th.rotation.y = 0.35;
  scene.add(th);
  const hose = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-2.3, 0.8, 0), new THREE.Vector3(-1.8, 1.3, 0), new THREE.Vector3(-1.25, 1.2, 0), new THREE.Vector3(-1.1, 0.8, 0)]), 40, 0.05, 8), new THREE.MeshStandardMaterial({ color: 0x3a6fb0, roughness: 0.6 }));
  scene.add(hose);
  let t0 = 0, x0 = 0;
  bench.draggable(knob, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { t0 = flat.state.T; x0 = p.x; },
    onDrag: p => flat.setT(t0 + (p.x - x0) * 10),
    isEnabled: () => !locked('T') && !flat.state.frozen
  });

  let shown = '', hNow = flat.hOf(flat.state.T);
  bench.onFrame(dt => {
    const st = flat.state;
    const target = st.frozen ? 108 : flat.hOf(st.T);
    hNow += (target - hNow) * Math.min(1, dt * 2);
    col.scale.y = hNow * MM; col.position.y = RISER0 + hNow * MM / 2 - 0.0;
    wMat.color.setHex(st.frozen ? 0xeef6fb : 0x5aa8e0); wMat.opacity = st.frozen ? 0.85 : 0.55;
    cracks.visible = st.frozen;
    knob.rotation.z = -(st.T / 12) * Math.PI * 1.5 + Math.PI * 0.75;
    const key = `${st.T}|${st.frozen}`;
    if (key !== shown) {
      shown = key;
      const c = tc.image.getContext('2d');
      c.fillStyle = '#0d0f0e'; c.fillRect(0, 0, 512, 200);
      c.fillStyle = '#5ad1ff'; c.textBaseline = 'middle';
      c.font = 'bold 120px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(String(st.T), 360, 104);
      c.font = '600 60px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('°C', 380, 110);
      tc.needsUpdate = true;
    }
    lab.text = st.frozen ? '❄' : `${T(STR.level)}: ${I18N.num(st.res.h, 1)} mm`;
  });

  function sync() {}
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.anomaly3d = function (init) {
  const flat = window.Sims.anomaly(init);
  let view = null, hint, resetBtn, schemTitle;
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
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
    }
  };
};
