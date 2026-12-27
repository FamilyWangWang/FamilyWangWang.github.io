/* Mechanik – 3D inclined plane (ES module).
   A board hinged on a base, lifted by a clamp on a stand; a cart with slotted weights; a spring balance held
   parallel to the board. Dragging the cart or the spring balance pulls the cart up the board.
   Physics, controls and 2D view from sims/incline.js. Registers window.Sims.incline3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeMeter, setMeterRange, setMeterExt } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Wagen oder Kraftmesser ziehen: hochziehen · sonst ziehen: drehen · Scrollen: zoomen', zh: '拖动小车或测力计：往上拉 · 拖动其他地方：旋转视角 · 滚轮：缩放', en: 'Drag the cart or spring balance: pull it up · drag elsewhere: rotate · scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Kräfte an der schiefen Ebene', zh: '斜面上的力', en: 'Forces on the inclined plane' }
};

const U = 0.1;                                   // units per cm
const HINGE = new THREE.Vector3(-4.3, 0.3, 0);   // lower end of the board (top surface)
const BOARD = 80;                                // cm
const STAND_X = 6.2;                             // stand position (units right of the hinge)
const MS = 0.62;
const Z = 0;

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function boardTex() {
  return makeCanvasTexture(2048, 256, (c, w, h) => {
    c.fillStyle = '#d8b582'; c.fillRect(0, 0, w, h);
    // fine grain
    for (let i = 0; i < 60; i++) {
      c.strokeStyle = `rgba(120,80,40,${0.05 + Math.random() * 0.07})`;
      c.lineWidth = 1 + Math.random() * 2;
      const y = Math.random() * h;
      c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w / 3, y + 8, w * 2 / 3, y - 8, w, y + 3); c.stroke();
    }
    const px = w / BOARD;
    // cm scale along the front edge
    c.fillStyle = '#2b2f34';
    for (let d = 0; d <= BOARD; d++) c.fillRect(d * px - 1, h - (d % 10 === 0 ? 46 : d % 5 === 0 ? 32 : 20), 2, 60);
    c.font = '700 30px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'center';
    for (let d = 10; d < BOARD; d += 10) c.fillText(String(d - 10), d * px, h - 54);
    // marks A and B
    [[10, 'A'], [60, 'B']].forEach(([d, s]) => {
      c.fillStyle = '#c0392b'; c.fillRect(d * px - 4, 0, 8, h - 90);
      c.font = '800 64px "Segoe UI", Arial, sans-serif';
      c.fillText(s, d * px + (s === 'A' ? -44 : 44), 80);
    });
  });
}

function makeCart() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(1.0, 0.22, 0.62, 2, 0.04), new THREE.MeshStandardMaterial({ color: 0x3b6ea8, roughness: 0.45, metalness: 0.2 }));
  body.position.y = 0.26;
  g.add(body);
  const wheels = [];
  [-0.32, 0.32].forEach(x => [-0.34, 0.34].forEach(z => {
    const w = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 20), MAT.dark);
    w.rotation.x = Math.PI / 2;
    w.position.set(x, 0.12, z);
    g.add(w); wheels.push(w);
  }));
  // hook at the front (uphill side)
  const hook = mesh(new THREE.TorusGeometry(0.05, 0.013, 8, 16), MAT.steel);
  hook.position.set(0.56, 0.26, 0);
  g.add(hook);
  // pin for slotted weights
  const pin = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8), MAT.steel);
  pin.position.set(0, 0.6, 0);
  g.add(pin);
  const discs = [];
  for (let i = 0; i < 4; i++) {
    const d = mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.09, 28), MAT.brass);
    d.position.set(0, 0.42 + i * 0.095, 0);
    g.add(d); discs.push(d);
  }
  g.userData = { discs, wheels };
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(-0.2, 5.1, 11.6), target: new THREE.Vector3(-0.7, 2.55, 0),
    fov: 34, minDistance: 5, maxDistance: 24, designAspect: 1.6, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  // base board on the table and hinge
  const base = mesh(new RoundedBoxGeometry(BOARD * U + 0.4, 0.16, 1.5, 2, 0.04), MAT.wood);
  base.position.set(HINGE.x + BOARD * U / 2 - 0.1, 0.08, 0);
  const hinge = mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.3, 16), MAT.steel);
  hinge.rotation.x = Math.PI / 2;
  hinge.position.set(HINGE.x, HINGE.y - 0.08, 0);
  scene.add(base, hinge);

  // stand with clamp
  const standX = HINGE.x + STAND_X;
  const foot = mesh(new RoundedBoxGeometry(1.0, 0.14, 1.4, 2, 0.04), MAT.dark);
  foot.position.set(standX + 0.2, 0.23, -1.25);
  const rod = mesh(new THREE.CylinderGeometry(0.06, 0.06, 5.4, 16), MAT.steel);
  rod.position.set(standX, 2.9, -1.25);
  const clamp = new THREE.Group();
  const boss = mesh(new RoundedBoxGeometry(0.22, 0.22, 0.22, 2, 0.03), MAT.dark);
  boss.position.z = -1.25;
  const bar = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.7, 14), MAT.steel);
  bar.rotation.x = Math.PI / 2;
  bar.position.z = -0.4;
  clamp.add(boss, bar);
  clamp.position.x = standX;
  scene.add(foot, rod, clamp);

  // board
  const board = new THREE.Group();
  const side = new THREE.MeshStandardMaterial({ color: 0xb68d58, roughness: 0.6 });
  const top = new THREE.MeshStandardMaterial({ map: boardTex(), roughness: 0.6 });
  const plank = mesh(new THREE.BoxGeometry(BOARD * U, 0.12, 1.2), [side, side, top, side, side, side]);
  plank.position.set(BOARD * U / 2, -0.06, 0);
  board.add(plank);
  board.position.copy(HINGE);
  scene.add(board);

  // h and l markers (dashed lines)
  const dashMat = new THREE.LineDashedMaterial({ color: 0x7a3fb0, dashSize: 0.12, gapSize: 0.08 });
  const hLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), dashMat);
  const baseMat = new THREE.LineDashedMaterial({ color: 0x555555, dashSize: 0.12, gapSize: 0.08 });
  const aLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), baseMat);
  scene.add(hLine, aLine);
  const hLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0.15, 0, 0) });
  hLab.el.style.color = '#7a3fb0';
  const markLab = ['A', 'B'].map(t => { const l = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.12, 0) }); l.text = t; return l; });

  // cart and spring balance
  const cart = makeCart();
  scene.add(cart);
  const meterG = new THREE.Group();
  const meter = makeMeter();
  meter.scale.setScalar(MS);
  meterG.add(meter);
  scene.add(meterG);
  const fLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0, 0), className: 'is-mark' });

  let ang = 0, shownS = flat.state.s, ext = 0;
  const u = new THREE.Vector3(), nrm = new THREE.Vector3();
  const along = (d, up, out) => out.copy(HINGE).addScaledVector(u, d * U).addScaledVector(nrm, up);

  // drag along the board in the vertical plane
  let s0 = 0, d0 = 0;
  const dAlong = p => ((p.x - HINGE.x) * u.x + (p.y - HINGE.y) * u.y) / U;   // cm along the board
  const dragOpts = {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { s0 = flat.state.s; d0 = dAlong(p); },
    onDrag: p => flat.pullTo(s0 + dAlong(p) - d0),
    isEnabled: () => !flat.state.locked.includes('s')
  };
  bench.draggable(cart, dragOpts);
  bench.draggable(meterG, dragOpts);

  const tmp = new THREE.Vector3(), tmp2 = new THREE.Vector3();
  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    const want = Math.asin(r.sin);
    ang += (want - ang) * Math.min(1, dt * 6);
    if (Math.abs(want - ang) < 1e-4) ang = want;
    shownS += (st.s - shownS) * Math.min(1, dt * 8);
    if (Math.abs(st.s - shownS) < 0.02) shownS = st.s;
    const wantExt = st.hide ? 0 : r.F / r.range;
    ext += (wantExt - ext) * Math.min(1, dt * 8);
    if (Math.abs(wantExt - ext) < 1e-4) ext = wantExt;

    u.set(Math.cos(ang), Math.sin(ang), 0);
    nrm.set(-Math.sin(ang), Math.cos(ang), 0);
    board.rotation.z = ang;
    // clamp holds the board from below at the stand
    const yAt = HINGE.y + STAND_X * Math.tan(ang) - 0.12 / Math.cos(ang) - 0.05;
    clamp.position.y = yAt;
    // cart: centre at d = 10 + s
    along(10 + shownS, 0, cart.position);
    cart.rotation.z = ang;
    cart.userData.wheels.forEach(w => { w.rotation.y = -shownS * U / 0.12; });
    // spring balance from the cart hook along the board
    along(10 + shownS + 5.6, 0.26, tmp);
    setMeterExt(meter, ext);
    meterG.rotation.z = ang - Math.PI / 2;
    meterG.position.copy(tmp).addScaledVector(u, (2.53 + ext) * MS);
    fLab.retarget(meterG.position.clone().addScaledVector(u, -1.3 * MS).addScaledVector(nrm, -0.55));
    // h marker at B, base line from A
    along(10, 0.01, tmp); along(60, 0.01, tmp2);
    const zf = 0.62;
    hLine.geometry.setFromPoints([new THREE.Vector3(tmp2.x, tmp.y, zf), new THREE.Vector3(tmp2.x, tmp2.y, zf)]);
    hLine.computeLineDistances();
    aLine.geometry.setFromPoints([new THREE.Vector3(tmp.x, tmp.y, zf), new THREE.Vector3(tmp2.x, tmp.y, zf)]);
    aLine.computeLineDistances();
    hLab.retarget(new THREE.Vector3(tmp2.x, (tmp.y + tmp2.y) / 2, zf));
    markLab[0].retarget(new THREE.Vector3(tmp.x, tmp.y, -0.6));
    markLab[1].retarget(new THREE.Vector3(tmp2.x, tmp2.y, -0.6));
  });

  function sync() {
    const st = flat.state, r = st.res;
    setMeterRange(meter, r.range);
    const nd = Math.round(st.m / 100) - 1;
    cart.userData.discs.forEach((d, i) => setOn(d, i < nd));
    fLab.text = st.hide ? 'F = ?' : `${I18N.num(r.F, 2)} N`;
    hLab.text = `h = ${I18N.num(st.h, 0)} cm`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.incline3d = function (init) {
  const flat = window.Sims.incline(init);
  let view = null, hint, resetBtn, schemTitle;
  return {
    get state() { return flat.state; },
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
