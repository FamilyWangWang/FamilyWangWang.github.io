/* Mechanik – 3D lifting set-up (ES module). A stand with a crossbar and a fixed pulley, a motor winch with a force
   sensor and a stopwatch display on the table, 100 g slotted weights on a hanger, optionally a movable pulley, and a
   scale with a red stop switch. Click the winch (or the load) to start; drag the stop switch to change h.
   Physics, run, controls and graph from sims/lift.js. Registers window.Sims.lift3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf die Winde: Motor an · roten Endschalter ziehen: Hubhöhe · sonst ziehen: drehen', zh: '点击绞车：启动电机 · 拖动红色限位开关：改变高度 · 拖动其他地方：旋转视角', en: 'Click the winch: motor on · drag the red stop switch: height · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};

const U = 0.06;                // units per cm
const BASE_TOP = 0.12;
const YB = 5.6;                // crossbar
const R = 0.3;                 // pulley radius
const YP = YB - 0.45;          // fixed pulley axle (x = 0)
const XL = 0.6;                // movable pulley axle x
const HANG = 0.8;              // hanger: hook top to bottom of the plate
const WX = -2.7;               // winch drum x
const DRUM_Y = 0.78, DRUM_R = 0.17;
const SX = 1.75;               // scale x

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function pulleyMesh() {
  const g = new THREE.Group();
  const wheel = mesh(new THREE.CylinderGeometry(R, R, 0.09, 32), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.4 }));
  wheel.rotation.x = Math.PI / 2;
  const groove = mesh(new THREE.TorusGeometry(R - 0.01, 0.025, 8, 40), MAT.dark);
  const hub = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 12), MAT.steel);
  hub.rotation.x = Math.PI / 2;
  g.add(wheel, groove, hub);
  return g;
}

function scaleTex() {
  return makeCanvasTexture(128, 1024, (c, w, h) => {
    c.fillStyle = '#f3efe2'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#2b2f34';
    const px = (h - 40) / 65;     // 0…65 cm
    for (let d = 0; d <= 65; d++) {
      const y = h - 20 - d * px;
      c.fillRect(0, y - 1.5, d % 10 === 0 ? 60 : d % 5 === 0 ? 42 : 24, 3);
    }
    c.font = '700 34px "Segoe UI", Arial, sans-serif';
    for (let d = 0; d <= 60; d += 10) c.fillText(String(d), 66, h - 20 - d * px + 12);
  });
}

function lcdTex() { return makeCanvasTexture(512, 256, () => {}); }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-0.3, 4.0, 11.2), target: new THREE.Vector3(-0.4, 2.3, 0),
    fov: 36, minDistance: 4, maxDistance: 22, designAspect: 1.4, exposure: 1.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- stand ---------- */
  const base = mesh(new RoundedBoxGeometry(3.2, 0.12, 1.6, 2, 0.04), MAT.dark);
  base.position.set(0.3, 0.06, -0.1);
  const rod = mesh(new THREE.CylinderGeometry(0.06, 0.06, YB + 0.5, 18), MAT.steel);
  rod.position.set(-1.0, (YB + 0.5) / 2, -0.6);
  const armZ = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.66, 12), MAT.steel);
  armZ.rotation.x = Math.PI / 2;
  armZ.position.set(-1.0, YB, -0.3);
  const bar = mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.5, 12), MAT.steel);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0.2, YB, 0);
  const clamp = mesh(new RoundedBoxGeometry(0.18, 0.18, 0.18, 2, 0.03), MAT.dark);
  clamp.position.set(-1.0, YB, -0.6);
  scene.add(base, rod, armZ, bar, clamp);
  // fixed pulley hanging from the bar
  const fixed = pulleyMesh();
  fixed.position.set(0, YP, 0);
  const forkF = mesh(new THREE.BoxGeometry(0.06, YB - YP, 0.16), MAT.dark);
  forkF.position.set(0, (YB + YP) / 2, 0);
  scene.add(fixed, forkF);
  // anchor for the thread end (movable pulley)
  const anchor = mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 16), MAT.steel);
  anchor.position.set(XL + R, YB - 0.07, 0);
  scene.add(anchor);

  /* ---------- winch with force sensor and stopwatch ---------- */
  const winch = new THREE.Group();
  const wBox = mesh(new RoundedBoxGeometry(1.0, 0.55, 0.9, 2, 0.05), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 }));
  wBox.position.set(WX - 0.15, 0.275, 0.05);
  const cheeks = [-0.22, 0.22].map(z => { const c = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 28), MAT.dark); c.rotation.x = Math.PI / 2; c.position.set(WX, DRUM_Y, z); return c; });
  const drum = mesh(new THREE.CylinderGeometry(DRUM_R, DRUM_R, 0.4, 28), new THREE.MeshStandardMaterial({ color: 0xd8c9a0, roughness: 0.6 }));
  drum.rotation.x = Math.PI / 2;
  drum.position.set(WX, DRUM_Y, 0);
  const stripe = mesh(new THREE.BoxGeometry(0.05, 0.02, 0.41), MAT.dark);
  const drumG = new THREE.Group();
  drumG.position.set(WX, DRUM_Y, 0);
  stripe.position.set(0, DRUM_R, 0);
  drumG.add(stripe);
  const dTex = lcdTex();
  const panel = mesh(new RoundedBoxGeometry(1.5, 0.75, 0.5, 2, 0.05), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }));
  panel.position.set(WX + 0.1, 0.375, 1.1);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.55), new THREE.MeshBasicMaterial({ map: dTex, toneMapped: false }));
  lcd.position.set(WX + 0.1, 0.39, 1.356);
  const led = mesh(new THREE.SphereGeometry(0.04, 10, 8), new THREE.MeshStandardMaterial({ color: 0x225522, emissive: 0x000000 }), { cast: false });
  led.position.set(WX + 0.25, 0.56, 0.5);
  winch.add(wBox, ...cheeks, drum, drumG, panel, lcd, led);
  scene.add(winch);

  /* ---------- load: hanger with 100 g slotted weights ---------- */
  const load = new THREE.Group();
  const hook = mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 16, Math.PI * 1.5), MAT.steel);
  hook.position.y = -0.06;
  hook.rotation.z = Math.PI * 0.75;
  const hRod = mesh(new THREE.CylinderGeometry(0.025, 0.025, HANG - 0.1, 10), MAT.steel);
  hRod.position.y = -0.1 - (HANG - 0.1) / 2;
  const plate = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 28), MAT.dark);
  plate.position.y = -HANG + 0.02;
  load.add(hook, hRod, plate);
  const discs = [0, 1, 2, 3, 4].map(i => {
    const d = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.11, 32), MAT.brass);
    d.position.y = -HANG + 0.04 + 0.055 + i * 0.115;
    load.add(d);
    return d;
  });
  scene.add(load);
  // movable pulley with its hook
  const loose = new THREE.Group();
  const lp = pulleyMesh();
  const lpFork = mesh(new THREE.BoxGeometry(0.06, 0.4, 0.16), MAT.dark);
  lpFork.position.y = -0.18;
  const lpEye = mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 16), MAT.steel);
  lpEye.position.y = -0.4;
  loose.add(lp, lpFork, lpEye);
  scene.add(loose);

  /* ---------- thread ---------- */
  const threadMat = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 });
  const unit = new THREE.CylinderGeometry(0.012, 0.012, 1, 6);
  const seg = () => { const m = new THREE.Mesh(unit, threadMat); scene.add(m); return m; };
  const segs = [seg(), seg(), seg(), seg()];
  const up = new THREE.Vector3(0, 1, 0), tmpV = new THREE.Vector3();
  function place(m, a, b) {
    tmpV.subVectors(b, a);
    const len = tmpV.length();
    m.scale.set(1, Math.max(len, 1e-3), 1);
    m.position.copy(a).addScaledVector(tmpV, 0.5);
    m.quaternion.setFromUnitVectors(up, tmpV.normalize());
  }

  /* ---------- scale with stop switch ---------- */
  // the texture puts 0 cm 20 px above its bottom and 65 cm 20 px below its top (of 1024 px)
  const scaleH = 65 * U * 1024 / 984;
  const board = mesh(new THREE.BoxGeometry(0.34, scaleH, 0.05), new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.6 }));
  board.position.set(SX, BASE_TOP - 20 / 1024 * scaleH + scaleH / 2, 0);
  const foot = mesh(new RoundedBoxGeometry(0.5, 0.1, 0.4, 2, 0.02), MAT.dark);
  foot.position.set(SX, BASE_TOP + 0.05, 0);
  const stop = new THREE.Group();
  const stopBody = mesh(new RoundedBoxGeometry(0.5, 0.14, 0.2, 2, 0.03), new THREE.MeshStandardMaterial({ color: 0xd0331f, roughness: 0.4 }));
  stopBody.position.x = -0.06;
  const stopTip = mesh(new THREE.ConeGeometry(0.06, 0.2, 12), new THREE.MeshStandardMaterial({ color: 0xd0331f, roughness: 0.4 }));
  stopTip.rotation.z = Math.PI / 2;
  stopTip.position.x = -0.4;
  stop.add(stopBody, stopTip);
  scene.add(board, foot, stop);
  const hLab = bench.label(stop, { offset: new THREE.Vector3(0.55, 0.12, 0) });

  /* ---------- interaction ---------- */
  const canStart = () => !flat.state.locked.includes('start') && flat.state.res.phase === 'idle';
  bench.pickable(winch, () => flat.start(), { isEnabled: canStart });
  bench.pickable(load, () => flat.start(), { isEnabled: canStart });
  let h0 = 0, y0d = 0;
  bench.draggable(stop, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { h0 = flat.state.h; y0d = p.y; },
    onDrag: p => flat.hTo(h0 + (p.y - y0d) / U),
    isEnabled: () => !flat.state.locked.includes('h') && flat.state.res.phase !== 'run'
  });

  /* ---------- display ---------- */
  let shown = '';
  function setLcd(F, t) {
    const key = F.toFixed(2) + '|' + t.toFixed(2) + I18N.locale;
    if (key === shown) return;
    shown = key;
    const c = dTex.image.getContext('2d'), w = 512, h = 256;
    c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7dff6a';
    c.textBaseline = 'middle';
    [[F, 'F', 'N', 70], [t, 't', 's', 186]].forEach(([v, lab, unitS, y]) => {
      c.font = '700 54px "Segoe UI", Arial, sans-serif';
      c.textAlign = 'left';
      c.fillText(lab, 26, y);
      c.font = '700 86px "Consolas", "Courier New", monospace';
      c.textAlign = 'right';
      c.fillText(I18N.num(v, 2), w - 80, y + 4);
      c.font = '700 54px "Segoe UI", Arial, sans-serif';
      c.fillText(unitS, w - 24, y);
    });
    dTex.needsUpdate = true;
  }

  const A = new THREE.Vector3(), B = new THREE.Vector3();
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    const isLoose = st.way === 'loose';
    const yBot = BASE_TOP + r.y * U;                // bottom of the load
    const hookTop = yBot + HANG;
    // thread: drum → fixed pulley (left), fixed pulley (right) → load or movable pulley (→ anchor)
    place(segs[0], A.set(WX, DRUM_Y + DRUM_R, 0), B.set(-R * 0.97, YP + 0.07, 0));
    if (!isLoose) {
      load.position.set(R, hookTop, 0);
      place(segs[1], A.set(R, YP, 0), B.set(R, hookTop - 0.02, 0));
      setOn(segs[2], false); setOn(segs[3], false);
    } else {
      const yl = hookTop + 0.4;                     // movable pulley axle
      loose.position.set(XL, yl, 0);
      load.position.set(XL, hookTop, 0);
      place(segs[1], A.set(R, YP, 0), B.set(R, yl, 0));
      place(segs[2], A.set(XL + R, yl, 0), B.set(XL + R, YB - 0.1, 0));
      setOn(segs[2], true);
    }
    drumG.rotation.z = -r.sNow * U / DRUM_R;
    fixed.rotation.z = -r.sNow * U / R;
    led.material.emissive.setHex(r.phase === 'run' ? 0x22ff44 : 0x000000);
    setLcd(r.shownF, r.shownT);
    stop.position.set(SX + 0.02, BASE_TOP + st.h * U, 0.12);
  });

  function sync() {
    const st = flat.state;
    setOn(loose, st.way === 'loose');
    setOn(anchor, st.way === 'loose');
    discs.forEach((d, i) => setOn(d, i < st.m / 100));
    hLab.text = `h = ${I18N.num(st.h, 0)} cm`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.lift3d = function (init) {
  const flat = window.Sims.lift(init);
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
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
