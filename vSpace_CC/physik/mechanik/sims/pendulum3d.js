/* Mechanik – 3D thread pendulum (ES module). A stand with a pivot 1 m above the ball's lowest point, a board with
   height lines behind the pendulum (the release height is marked in colour), an optional pin 50 cm below the pivot,
   a light gate lying under the lowest point (its beam through the ball's centre) and an electronic timer (0.1 ms).
   Click the ball to release it; while it is held, drag it up or down to change the release height.
   Physics, run, controls and graphs from sims/pendulum.js. Registers window.Sims.pendulum3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeGate, makeTimer } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf die Kugel: loslassen · Kugel ziehen: Starthöhe · sonst ziehen: drehen', zh: '点击小球：释放 · 拖动小球：改变释放高度 · 拖动其他地方：旋转视角', en: 'Click the ball: release · drag the ball: release height · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Energie', zh: '能量', en: 'Energy' }
};

const U = 0.05;                  // units per cm
const Y_LOW = 1.2;               // ball centre at the lowest point
const PY = Y_LOW + 100 * U;      // pivot
const RB = 2 * U;
const BZ = -0.55;                // board plane
const B_LO = -5, B_HI = 60;      // board covers these heights (cm)

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function boardTex() {
  return makeCanvasTexture(2048, 1024, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h);
    const py = h / (B_HI - B_LO);
    c.font = '700 30px "Segoe UI", Arial, sans-serif';
    for (let d = 0; d <= 55; d += 5) {
      const y = h - (d - B_LO) * py;
      c.fillStyle = d % 10 === 0 ? '#8d939a' : '#c3c7cc';
      c.fillRect(0, y - (d % 10 === 0 ? 2 : 1), w, d % 10 === 0 ? 4 : 2);
      if (d % 10 === 0) {
        c.fillStyle = '#4a5058';
        c.textAlign = 'left'; c.fillText(`${d} cm`, 10, y - 8);
        c.textAlign = 'right'; c.fillText(`${d} cm`, w - 10, y - 8);
      }
    }
    // centre line under the pivot
    c.fillStyle = '#c3c7cc';
    c.fillRect(w / 2 - 1, 0, 2, h);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 4.3, 12.6), target: new THREE.Vector3(0, 2.8, 0),
    fov: 36, minDistance: 4, maxDistance: 22, designAspect: 1.7, exposure: 1.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- stand, board, pivot, pin ---------- */
  const base = mesh(new RoundedBoxGeometry(2.0, 0.12, 1.2, 2, 0.04), MAT.dark);
  base.position.set(0, 0.06, -1.0);
  const rod = mesh(new THREE.CylinderGeometry(0.07, 0.07, PY + 0.5, 18), MAT.steel);
  rod.position.set(0, (PY + 0.5) / 2, -1.0);
  const arm = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.1, 12), MAT.steel);
  arm.rotation.x = Math.PI / 2;
  arm.position.set(0, PY + 0.12, -0.45);
  const clamp = mesh(new RoundedBoxGeometry(0.2, 0.2, 0.2, 2, 0.03), MAT.dark);
  clamp.position.set(0, PY + 0.12, -1.0);
  const pivot = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 16), MAT.dark);
  pivot.position.set(0, PY + 0.05, 0);
  scene.add(base, rod, arm, clamp, pivot);
  const bW = 10, bH = (B_HI - B_LO) * U;
  const board = mesh(new THREE.BoxGeometry(bW, bH, 0.06), [MAT.wood, MAT.wood, MAT.wood, MAT.wood,
    new THREE.MeshStandardMaterial({ map: boardTex(), roughness: 0.7 }), MAT.wood]);
  board.position.set(0, Y_LOW + (B_LO + B_HI) / 2 * U, BZ - 0.03);
  const legs = [-4.6, 4.6].map(x => { const l = mesh(new RoundedBoxGeometry(0.2, Y_LOW + B_LO * U, 0.5, 2, 0.03), MAT.dark); l.position.set(x, (Y_LOW + B_LO * U) / 2, BZ - 0.03); return l; });
  scene.add(board, ...legs);
  // marker strip at the release height (both sides)
  const mark = new THREE.Mesh(new THREE.BoxGeometry(bW - 0.2, 0.035, 0.01), new THREE.MeshBasicMaterial({ color: 0x7a3fb0 }));
  scene.add(mark);
  const hLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.05, 0) });
  hLab.el.style.color = '#7a3fb0';
  // pin 50 cm below the pivot
  const pin = mesh(new THREE.CylinderGeometry(0.035, 0.035, -BZ + 0.15, 12), MAT.steel);
  pin.rotation.x = Math.PI / 2;
  pin.position.set(0, PY - 50 * U, (BZ + 0.15) / 2);
  scene.add(pin);

  /* ---------- ball and thread ---------- */
  const ballMats = {
    steel: new THREE.MeshStandardMaterial({ color: 0xd0d5da, metalness: 0.95, roughness: 0.12 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xc08a4e, roughness: 0.6 })
  };
  const ball = mesh(new THREE.SphereGeometry(RB, 28, 20), ballMats.steel);
  // invisible, larger grip so the small ball is easy to hit
  const grip = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), new THREE.MeshBasicMaterial({ visible: false }));
  const ballG = new THREE.Group();
  ballG.add(ball, grip);
  scene.add(ballG);
  const threadMat = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 });
  const unit = new THREE.CylinderGeometry(0.01, 0.01, 1, 6);
  const th1 = new THREE.Mesh(unit, threadMat), th2 = new THREE.Mesh(unit, threadMat);
  scene.add(th1, th2);
  const up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3();
  function place(m, a, b) {
    dir.subVectors(b, a);
    const len = dir.length();
    m.scale.set(1, Math.max(len, 1e-3), 1);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(up, dir.normalize());
  }

  /* ---------- light gate (bridge below, legs up) and timer ---------- */
  const gate = makeGate(0.6, 0.7, 0.45);
  gate.rotation.z = Math.PI;
  gate.position.set(0, Y_LOW + 0.45, 0);
  const post = mesh(new THREE.CylinderGeometry(0.04, 0.04, Y_LOW - 0.45 + 0.05, 10), MAT.steel);
  post.position.set(0, (Y_LOW - 0.45) / 2, 0);
  const pFoot = mesh(new RoundedBoxGeometry(0.7, 0.08, 0.7, 2, 0.02), MAT.dark);
  pFoot.position.set(0, 0.04, 0);
  scene.add(gate, post, pFoot);
  const timer = makeTimer(4);
  timer.position.set(3.3, 0, 1.3);
  timer.rotation.y = -0.2;
  scene.add(timer);

  /* ---------- interaction: click = release, drag (while held) = height ---------- */
  let h0 = 0, y0d = 0, moved = false;
  bench.draggable(ballG, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { h0 = flat.state.h; y0d = p.y; moved = false; },
    onDrag: p => { if (Math.abs(p.y - y0d) > 0.06) moved = true; if (moved) flat.hTo(h0 + (p.y - y0d) / U); },
    onDragEnd: () => { if (!moved) flat.start(); },
    isEnabled: () => flat.state.res.phase === 'idle' && !(flat.state.locked.includes('start') && flat.state.locked.includes('h'))
  });

  const A = new THREE.Vector3(), B = new THREE.Vector3(), Pg = new THREE.Vector3(0, PY - 50 * U, 0);
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    ballG.position.set(r.x * U, Y_LOW + r.y * U, 0);
    A.set(0, PY, 0);
    B.copy(ballG.position);
    if (r.onPeg) { place(th1, A, Pg); place(th2, Pg, B); setOn(th2, true); }
    else { place(th1, A, B); setOn(th2, false); }
    const inBeam = Math.abs(r.x) < 2 && r.y < 1;
    gate.userData.setBlocked(inBeam);
    timer.userData.set(r.shownT, r.shownDt);
  });

  function sync() {
    const st = flat.state;
    ball.material = ballMats[st.ball];
    setOn(pin, st.peg);
    const y = Y_LOW + st.h * U;
    mark.position.set(0, y, BZ + 0.01);
    hLab.retarget(new THREE.Vector3(4.55, y, BZ + 0.02));
    hLab.text = `h = ${I18N.num(st.h, 0)} cm`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.pendulum3d = function (init) {
  const flat = window.Sims.pendulum(init);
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
