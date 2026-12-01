/* Mechanik – 3D track (ES module). An aluminium track on two feet (the start end can stand on blocks), a cart with a
   2 cm flag (and a small motor in the 'const' experiment), two light gates over the track and an electronic timer.
   In the 'pull' experiment a thread runs from the cart over a pulley at the end of the track to a hanger with 10 g
   pieces, which falls beside the edge of the table; the pieces not on the hanger and any extra mass ride on the cart.
   Click the cart to start it; drag gate 2 along the track. Physics, run, controls and graphs from sims/track.js.
   Registers window.Sims.track3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeGate, makeTimer } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf den Wagen: Start · Lichtschranke 2 ziehen: verschieben · sonst ziehen: drehen', zh: '点击小车：开始 · 拖动光电门 2：移动 · 拖动其他地方：旋转视角', en: 'Click the cart: start · drag gate 2: move it · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramme', zh: '图像', en: 'Graphs' }
};

const U = 0.1;
const PIVOT_D = 90;                     // right foot under the track at 90 cm
const PIVOT = new THREE.Vector3((PIVOT_D - 55) * U, 0.5, 0);
const D0 = -16, D1 = 126;              // track from −16 cm to 126 cm

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function scaleTex() {
  return makeCanvasTexture(2048, 64, (c, w, h) => {
    c.fillStyle = '#eef1f3'; c.fillRect(0, 0, w, h);
    const px = w / (D1 - D0);
    c.fillStyle = '#2b2f34';
    for (let d = 0; d <= 120; d++) c.fillRect((d - D0) * px - 1, 0, 2, d % 10 === 0 ? 34 : d % 5 === 0 ? 24 : 14);
    c.font = '700 26px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'center';
    for (let d = 0; d <= 120; d += 10) c.fillText(String(d), (d - D0) * px, 60);
  });
}

function makeCart() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(1.5, 0.22, 0.5, 2, 0.04), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45, metalness: 0.2 }));
  body.position.set(-0.6, 0.21, 0);
  g.add(body);
  [-1.15, -0.05].forEach(x => [-0.27, 0.27].forEach(z => {
    const w = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 18), MAT.dark);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, 0.1, z);
    g.add(w);
  }));
  // flag: 5 cm wide, its front edge at the cart's reference point (x = 0)
  const flag = mesh(new THREE.BoxGeometry(0.5, 0.62, 0.02), new THREE.MeshStandardMaterial({ color: 0x1d1d1d, roughness: 0.6 }));
  flag.position.set(-0.25, 0.32 + 0.31, 0);
  g.add(flag);
  // eyelet for the thread at the front, slotted 10 g pieces and 250 g blocks (only in the 'pull' experiment)
  const pull = new THREE.Group();
  const post = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 8), MAT.steel);
  post.position.set(0.12, 0.39, 0);
  const eye = mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), MAT.steel);
  eye.position.set(0.15, 0.45, 0);
  pull.add(post, eye);
  const pieces = [0, 1, 2, 3].map(i => {
    const d = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 24), MAT.brass);
    d.position.set(-1.18, 0.345 + i * 0.055, 0);
    pull.add(d);
    return d;
  });
  const blocks = [0, 1].map(i => {
    const b = mesh(new RoundedBoxGeometry(0.4, 0.17, 0.4, 2, 0.02), MAT.steel);
    b.position.set(-0.8, 0.405 + i * 0.175, 0);
    pull.add(b);
    return b;
  });
  g.add(pull);
  // small motor with battery (only in the 'const' experiment)
  const motor = new THREE.Group();
  const box = mesh(new RoundedBoxGeometry(0.42, 0.2, 0.36, 2, 0.03), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.4 }));
  box.position.set(-1.05, 0.42, 0);
  const bat = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 16), new THREE.MeshStandardMaterial({ color: 0x2f9e44, roughness: 0.4 }));
  bat.rotation.z = Math.PI / 2;
  bat.position.set(-0.55, 0.39, 0.12);
  motor.add(box, bat);
  g.add(motor);
  g.userData = { motor, pull, pieces, blocks };
  return g;
}

/** Pulley clamped to the end of the track (local x = px, axle at y = py, radius R). */
function makePulley(R) {
  const g = new THREE.Group();
  const wheel = mesh(new THREE.CylinderGeometry(R, R, 0.07, 32), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.4 }));
  wheel.rotation.x = Math.PI / 2;
  const hub = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.16, 12), MAT.steel);
  hub.rotation.x = Math.PI / 2;
  const fork = [-1, 1].map(s => { const f = mesh(new THREE.BoxGeometry(0.1, 0.42, 0.03), MAT.dark); f.position.set(0, -0.17, s * 0.07); return f; });
  g.add(wheel, hub, ...fork);
  return g;
}

/** Hanger for the slotted pieces: hook on top (y = 0), rod, base plate 0.7 below. */
function makeHanger() {
  const g = new THREE.Group();
  const hook = mesh(new THREE.TorusGeometry(0.04, 0.01, 6, 14), MAT.steel);
  hook.position.y = -0.04;
  const rod = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.66, 8), MAT.steel);
  rod.position.y = -0.4;
  const plate = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 24), MAT.dark);
  plate.position.y = -0.715;
  g.add(hook, rod, plate);
  const pieces = [0, 1, 2, 3].map(i => {
    const d = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 24), MAT.brass);
    d.position.y = -0.7 + 0.025 + i * 0.055;
    g.add(d);
    return d;
  });
  g.userData = { pieces };
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 3.6, 10.6), target: new THREE.Vector3(0, 0.7, 0.8),
    fov: 34, minDistance: 5, maxDistance: 24, designAspect: 1.8, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  // a finite lab bench: its right edge just past the end of the track, the floor 85 cm below
  const EDGE_X = 5.42, TW = EDGE_X + 30;
  bench.table.geometry.dispose();
  bench.table.geometry = new THREE.PlaneGeometry(TW, 40);
  bench.table.position.x = EDGE_X - TW / 2;
  const slab = mesh(new THREE.BoxGeometry(TW, 0.3, 40), new THREE.MeshStandardMaterial({ color: 0x6b4e33, roughness: 0.7 }));
  slab.position.set(EDGE_X - TW / 2, -0.152, 0);
  const floor = mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ color: 0x9aa1a8, roughness: 0.9 }), { cast: false });
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(EDGE_X + 10, -6.375, 0);
  scene.add(slab, floor);

  // everything but the timer sits in a root group drawn at 3/4 size, so the 1.4 m track fits the view
  const SC = 0.75;
  const root = new THREE.Group();
  root.scale.setScalar(SC);
  scene.add(root);
  // the track group rotates about the right foot
  const trk = new THREE.Group();
  trk.position.copy(PIVOT);
  root.add(trk);
  const D = d => (d - PIVOT_D) * U;           // track coordinate (cm) → local x
  const alu = new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.7, roughness: 0.35 });
  const len = (D1 - D0) * U;
  const rail = mesh(new THREE.BoxGeometry(len, 0.1, 0.8), alu);
  rail.position.set((D(D0) + D(D1)) / 2, -0.05, 0);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.16), new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.6 }));
  strip.rotation.x = -Math.PI / 2;
  strip.position.set((D(D0) + D(D1)) / 2, 0.002, 0.3);
  [-0.31, 0.31].forEach(z => { const r = mesh(new THREE.BoxGeometry(len, 0.05, 0.03), alu); r.position.set(rail.position.x, 0.02, z); trk.add(r); });
  const bumper = mesh(new RoundedBoxGeometry(0.15, 0.35, 0.7, 2, 0.04), MAT.rubber);
  bumper.position.set(D(121) + 0.08, 0.17, 0);
  trk.add(rail, strip, bumper);

  // pulley, thread and hanger ('pull' experiment). Thread at y = SY over the track; the hanger's hook is 0.5 below
  // the axle at the start and goes down 1 unit per 10 cm the cart moves, until it lands at X_LAND (85 cm table).
  const R = 0.25, SY = 0.45, PX = D(129), PY = SY - R;
  const pullG = new THREE.Group();
  const pulley = makePulley(R);
  pulley.position.set(PX, PY, 0);
  const bracket = mesh(new THREE.BoxGeometry(D(129) - D(125) + 0.06, 0.06, 0.16), MAT.dark);
  bracket.position.set((D(125) + D(129)) / 2, -0.03, 0);
  const upright = mesh(new THREE.BoxGeometry(0.06, PY + 0.03 - 0.2, 0.16), MAT.dark);
  upright.position.set(PX, (PY - 0.2) / 2 - 0.015, 0);
  const threadMat = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 });
  const unitY = new THREE.CylinderGeometry(0.009, 0.009, 1, 6);
  const thH = new THREE.Mesh(unitY, threadMat);
  thH.rotation.z = Math.PI / 2;
  const thV = new THREE.Mesh(unitY, threadMat);
  const hanger = makeHanger();
  pullG.add(pulley, bracket, upright, thH, thV, hanger);
  trk.add(pullG);
  const hookY = x => PY - 0.5 - Math.min(x, flat.X_LAND) * U;
  const hLab = bench.label(hanger, { offset: new THREE.Vector3(0.5, -0.75, 0) });

  // feet
  const footR = mesh(new RoundedBoxGeometry(0.4, PIVOT.y - 0.1, 1.2, 2, 0.04), MAT.dark);
  footR.position.set(PIVOT.x, (PIVOT.y - 0.1) / 2, 0);
  const footL = mesh(new RoundedBoxGeometry(0.4, PIVOT.y - 0.1, 1.2, 2, 0.04), MAT.dark);
  root.add(footR, footL);
  const blocks = [0, 1, 2, 3].map(i => {
    const b = mesh(new RoundedBoxGeometry(0.5, 0.1, 1.0, 1, 0.02), MAT.wood);
    root.add(b);
    return b;
  });

  // gates and timer
  const gate1 = makeGate(1.0, 1.15, 0.72), gate2 = makeGate(1.0, 1.15, 0.72);
  trk.add(gate1, gate2);
  const timer = makeTimer();
  timer.position.set(0.3, 0, 2.0);
  timer.rotation.x = 0;
  scene.add(timer);
  const g1Lab = bench.label(gate1, { offset: new THREE.Vector3(0, 1.1, 0) }); g1Lab.text = '1';
  const g2Lab = bench.label(gate2, { offset: new THREE.Vector3(0, 1.1, 0) }); g2Lab.text = '2';
  const sLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0, 0), className: 'is-mark' });

  // cart
  const cart = makeCart();
  trk.add(cart);
  bench.pickable(cart, () => flat.start(), { isEnabled: () => !flat.state.locked.includes('start') && flat.state.res.phase !== 'run' });
  bench.draggable(gate2, {
    planeY: (PIVOT.y + 1.0) * SC,
    onDrag: p => flat.gateTo((p.x / SC - PIVOT.x) / U + PIVOT_D),
    isEnabled: () => !flat.state.locked.includes('s') && flat.state.res.phase !== 'run'
  });

  let ang = 0;
  const tmp = new THREE.Vector3();
  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    const want = st.mode === 'accel' ? -Math.atan(st.h / 100) : 0;
    ang += (want - ang) * Math.min(1, dt * 6);
    if (Math.abs(want - ang) < 1e-5) ang = want;
    trk.rotation.z = ang;
    // left foot follows the track end; blocks under it
    const leftX = D(-10);
    const nb = st.mode === 'accel' ? st.h : 0;
    blocks.forEach((b, i) => { setOn(b, i < nb); b.position.set(PIVOT.x + leftX, 0.05 + i * 0.1, 0); });
    footL.position.set(PIVOT.x + leftX, nb * 0.1 + (PIVOT.y - 0.1) / 2, 0);
    // cart and gates
    cart.position.set(D(r.x), 0, 0);
    gate1.position.set(D(r.x1), 0, 0);
    gate2.position.set(D(r.x2), 0, 0);
    const on = (gx) => r.phase !== 'idle' && r.x >= gx && r.x <= gx + flat.B;
    gate1.userData.setBlocked(on(r.x1) || (r.phase === 'idle' && r.x1 === 0));
    gate2.userData.setBlocked(on(r.x2));
    timer.userData.set(r.shownT, r.shownDt);
    hLab.show(st.mode === 'pull' && !r.landed);      // once the hanger is on the floor it is out of view
    if (st.mode === 'pull') {
      const cx = D(r.x) + 0.15;
      thH.scale.y = Math.max(0.01, PX - cx);
      thH.position.set((PX + cx) / 2, SY, 0);
      const hy = hookY(r.x);
      thV.scale.y = PY - hy;
      thV.position.set(PX + R, (PY + hy) / 2, 0);
      hanger.position.set(PX + R, hy, 0);
      pulley.rotation.z = -Math.min(r.x, flat.X_LAND) * U / R;
    }
    gate1.getWorldPosition(tmp);
    const p1 = tmp.clone();
    gate2.getWorldPosition(tmp);
    sLab.retarget(new THREE.Vector3((p1.x + tmp.x) / 2, tmp.y + 0.95, 0));
  });

  // camera per experiment; the 'pull' view also shows the pulley and the hanger beside the table edge
  const VIEWS = {
    base: { pos: new THREE.Vector3(0, 3.6, 10.6), target: new THREE.Vector3(0, 0.7, 0.8) },
    pull: { pos: new THREE.Vector3(0.9, 3.3, 12.2), target: new THREE.Vector3(0.9, -0.1, 0.6) }
  };
  let framed = null;
  function frame(force) {
    const key = flat.state.mode === 'pull' ? 'pull' : 'base';
    if (framed === key && !force) return;
    framed = key;
    const v = VIEWS[key];
    const f = Math.max(1, 1.8 / bench.camera.aspect);     // narrow screens: step back, like the bench does
    bench.camera.position.copy(v.target).addScaledVector(v.pos.clone().sub(v.target), f);
    bench.controls.target.copy(v.target);
    bench.controls.update();
  }

  function sync() {
    const st = flat.state;
    frame();
    setOn(cart.userData.motor, st.mode === 'const');
    const pullOn = st.mode === 'pull';
    hLab.text = `${st.n} × 10 g`;
    setOn(pullG, pullOn);
    setOn(cart.userData.pull, pullOn);
    if (pullOn) {
      cart.userData.pieces.forEach((d, i) => setOn(d, i < 4 - st.n));
      cart.userData.blocks.forEach((b, i) => setOn(b, i < st.load / 250));
      hanger.userData.pieces.forEach((d, i) => setOn(d, i < st.n));
    }
    sLab.text = `s = ${I18N.num(st.s, 0)} cm`;
  }
  return { sync, bench, frame };
}

window.Sims = window.Sims || {};
window.Sims.track3d = function (init) {
  const flat = window.Sims.track(init);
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
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.frame(true) });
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
