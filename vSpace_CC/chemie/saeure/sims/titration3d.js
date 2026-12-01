/* Säuren und Basen – Titration in 3D (ES module). Logic, controls and the titration curve from titration.js.
   Stand with a 50 mL burette (scale 0 mL at the top, 0.5 units for 50 mL), stopcock and tip above an Erlenmeyer
   flask on a magnetic stirrer; a pH electrode hangs in the flask and is wired to a pH meter. The liquid in the
   flask takes the indicator colour; its level rises with the added volume; every 0.1 mL falls as a drop.
   Click the stopcock: one drop. Registers window.Sims.titration3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture, instrumentPanel } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf den Hahn: ein Tropfen', zh: '拖动：旋转视角 · 点击活塞：滴一滴', en: 'Drag: rotate the view · click the tap: one drop' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Titrationskurve', zh: '滴定曲线', en: 'Titration curve' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TOP0 = 1.17, PER_ML = 0.5 / 50, TIP = 0.5, STIR_TOP = 0.08;
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false });
const steel = new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 });
const dark = new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 });
const lauge = new THREE.MeshStandardMaterial({ color: 0x8fb8e0, transparent: true, opacity: 0.75, roughness: 0.1 }); // NaOH solution is colourless – tinted so the level can be read
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
// Erlenmeyer profile (radius, height above the stirrer)
const FLASK = [[0, 0], [0.128, 0], [0.138, 0.01], [0.06, 0.2], [0.036, 0.24], [0.036, 0.3], [0.042, 0.305]];
const rAt = h => h <= 0.01 ? 0.128 + h : h <= 0.2 ? 0.138 + (0.06 - 0.138) * (h - 0.01) / 0.19 : 0.036;

function scaleTexture() {
  return makeCanvasTexture(64, 1024, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#1d2724'; g.font = '600 26px "Chakra Petch", sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
    for (let ml = 0; ml <= 50; ml++) {
      const y = 12 + (h - 24) * ml / 50, len = ml % 5 ? 12 : 26;
      g.fillRect(0, y - 1.5, len, 3);
      if (ml % 10 === 0) g.fillText(String(ml), 30, y);
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.78, 1.02, 2.3), target: V3(0.12, 0.6, 0),
    fov: 34, minDistance: 1.2, maxDistance: 7, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // stand
  const plate = mesh(new RoundedBoxGeometry(0.34, 0.03, 0.3, 2, 0.01), dark); plate.position.set(-0.2, 0.015, -0.05);
  const rod = mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 12), steel); rod.position.set(-0.28, 0.65, -0.08);
  const arm = mesh(new THREE.BoxGeometry(0.28, 0.02, 0.02), steel); arm.position.set(-0.15, 1.0, -0.04);
  const clamp = mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.05, 16), dark); clamp.position.set(0, 1.0, 0);
  scene.add(plate, rod, arm, clamp);
  // burette
  const tube = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 24, 1, true), glass); tube.position.set(0, 0.92, 0);
  const tip = mesh(new THREE.CylinderGeometry(0.03, 0.005, 0.12, 16, 1, true), glass); tip.position.set(0, 0.56, 0);
  const cockBody = mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.07, 12), new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.3 })); cockBody.rotation.z = Math.PI / 2; cockBody.position.set(0, 0.6, 0);
  const handle = mesh(new THREE.BoxGeometry(0.09, 0.016, 0.012), new THREE.MeshStandardMaterial({ color: 0x2b6cb0, roughness: 0.4 })); handle.position.set(0, 0.6, 0.03);
  const liq = mesh(new THREE.CylinderGeometry(0.026, 0.026, 1, 20), lauge);
  const scale = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.5 * 1024 / 1000), new THREE.MeshBasicMaterial({ map: scaleTexture(), transparent: true }));
  scale.position.set(0.012, TOP0 - 0.25 + 0.003, 0.031);
  scene.add(tube, tip, cockBody, handle, liq, scale);
  bench.pickable(handle, () => flat.add(1));
  bench.pickable(cockBody, () => flat.add(1));
  // stirrer + flask
  const stirrer = mesh(new RoundedBoxGeometry(0.36, 0.08, 0.32, 2, 0.012), new THREE.MeshStandardMaterial({ color: 0xe9e6de, roughness: 0.6 })); stirrer.position.set(0, 0.04, 0);
  const knob = mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 16), dark); knob.rotation.x = Math.PI / 2; knob.position.set(0.11, 0.04, 0.165);
  const flaskG = new THREE.LatheGeometry(FLASK.map(([r, h]) => new THREE.Vector2(r, h)), 40);
  const flask = mesh(flaskG, glass); flask.position.y = STIR_TOP;
  const bar = mesh(new THREE.CapsuleGeometry(0.008, 0.04, 4, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })); bar.rotation.z = Math.PI / 2; bar.position.set(0, STIR_TOP + 0.012, 0);
  const liqMat = new THREE.MeshStandardMaterial({ color: 0xe8c428, transparent: true, opacity: 0.93, roughness: 0.25 });
  let liquid = null, liqH = -1;
  scene.add(stirrer, knob, flask, bar);
  // pH meter + electrode
  const meter = mesh(new RoundedBoxGeometry(0.26, 0.16, 0.16, 2, 0.012), new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.6 })); meter.position.set(0.5, 0.08, 0.06);
  const panel = instrumentPanel(0.26, 0.16); panel.position.set(0.5, 0.08, 0.141);
  const electrode = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.36, 12), new THREE.MeshPhysicalMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.6, roughness: 0.1 }));
  electrode.position.set(0.021, STIR_TOP + 0.03 + 0.18, -0.006);
  const cap = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.05, 12), dark); cap.position.set(0.021, STIR_TOP + 0.415, -0.006);
  // cable: up out of the cap, away from the burette tip, then down to the meter's socket
  const cablePts = [V3(0.021, STIR_TOP + 0.44, -0.006), V3(0.04, STIR_TOP + 0.48, -0.01), V3(0.16, STIR_TOP + 0.44, -0.02), V3(0.3, STIR_TOP + 0.22, 0.04), V3(0.4, 0.1, 0.13), V3(0.453, 0.035, 0.146)];
  const cable = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cablePts), 48, 0.005, 8, false), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.45 }));
  scene.add(meter, panel, electrode, cap, cable);
  const meterLab = bench.label(meter, { offset: V3(0, 0.15, 0), className: 'is-big' });
  // drops
  const dropGeo = new THREE.SphereGeometry(0.007, 10, 8), drops = [];
  let lastV = flat.state.v;

  function setLiquid(h) {
    if (Math.abs(h - liqH) < 1e-4) return;
    liqH = h;
    if (liquid) { scene.remove(liquid); liquid.geometry.dispose(); }
    const pts = [[0, 0.004], [0.124, 0.004]];
    for (let k = 1; k <= 8; k++) { const y = 0.004 + (h - 0.004) * k / 8; pts.push([rAt(y) - 0.007, y]); }
    pts.push([0, h]);
    liquid = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(0.001, r), y)), 40), liqMat);
    liquid.position.y = STIR_TOP; scene.add(liquid);
  }
  // liquid height in the flask from its volume (cone frustum, numerically)
  function heightFor(mL) {
    // the flask (0.0062 units³ up to the neck) stands for a 100 mL Erlenmeyer: 1 unit³ ≈ 16 260 mL
    const target = mL / 16260;
    let h = 0, acc = 0;
    while (acc < target && h < 0.19) { const r = rAt(h + 0.0005); acc += Math.PI * r * r * 0.001; h += 0.001; }
    return Math.max(0.01, h);
  }

  function sync() {
    const st = flat.state, r = st.res;
    const V = r.V, level = TOP0 - PER_ML * Math.min(50, V);
    liq.scale.y = Math.max(0.001, level - 0.62); liq.position.set(0, 0.62 + liq.scale.y / 2, 0);
    setLiquid(heightFor(st.VA + V));
    liqMat.color.setRGB(r.col[0] / 255, r.col[1] / 255, r.col[2] / 255);
    handle.rotation.z = st.flow ? Math.PI / 2 : 0;
    meterLab.text = 'pH ' + I18N.num(r.pH, 2);
    if (st.v > lastV) for (let k = 0; k < Math.min(3, st.v - lastV); k++) {
      const d = new THREE.Mesh(dropGeo, lauge); d.position.set(0, TIP - k * 0.03, 0); d.userData.vy = 0; scene.add(d); drops.push(d);
    }
    lastV = st.v;
  }
  bench.onFrame(dt => {
    bar.rotation.y += 0.25;
    const floor = STIR_TOP + (liqH > 0 ? liqH : 0.05);
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i]; d.userData.vy -= 9.81 * 0.016 * 0.5; d.position.y += d.userData.vy * 0.016;
      if (d.position.y < floor) { scene.remove(d); drops.splice(i, 1); }
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.titration3d = function (init) {
  const flat = window.Sims.titration(init);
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
