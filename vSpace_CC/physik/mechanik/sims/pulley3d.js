/* Mechanik – 3D pulleys (ES module).
   Stand with a crossbar, fixed pulleys (red) hanging from it, movable pulleys (blue) carrying the load,
   a rope (tube along the path from sims/pulley.js) and a spring balance at the rope end.
   Dragging the spring balance up / down pulls the rope. Registers window.Sims.pulley3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { MAT, mesh, makeWeight, makeMeter, setMeterRange, setMeterExt } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Kraftmesser ziehen: am Seil ziehen · sonst ziehen: drehen · Scrollen: zoomen', zh: '拖动测力计：拉绳子 · 拖动其他地方：旋转视角 · 滚轮：缩放', en: 'Drag the spring balance: pull the rope · drag elsewhere: rotate · scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Seilstücke und Kräfte', zh: '绳子段数与力', en: 'Rope sections and forces' }
};

const MS = 0.62;              // spring balance drawn smaller
const PITCH = 0.36;
const Z = 0.25;               // plane of rope and pulleys (in front of the crossbar)

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

const RED = new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 });
const BLUE = new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 });
const ROPE = new THREE.MeshStandardMaterial({ color: 0xd9b26a, roughness: 0.8 });

function makeWheel(R, mat) {
  const g = new THREE.Group();
  const spin = new THREE.Group();          // the turning part
  const wheel = mesh(new THREE.CylinderGeometry(R - 0.03, R - 0.03, 0.08, 40), mat);
  wheel.rotation.x = Math.PI / 2;
  [-0.05, 0.05].forEach(z => {
    const rim = mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.02, 40), mat);
    rim.rotation.x = Math.PI / 2; rim.position.z = z;
    spin.add(rim);
  });
  // a light bar across the wheel, so the turning is visible
  const mark = mesh(new THREE.BoxGeometry(R * 1.6, 0.05, 0.1), new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.6 }));
  spin.add(wheel, mark);
  const axle = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 12), MAT.steel);
  axle.rotation.x = Math.PI / 2;
  g.add(spin, axle);
  g.userData.spin = spin;
  return g;
}
/** A fork that holds the wheel: `up` = towards the crossbar (fixed pulley) or down to a hook (movable pulley). */
function makeFork(R, len, up) {
  const g = new THREE.Group();
  [-0.09, 0.09].forEach(z => {
    const plate = mesh(new THREE.BoxGeometry(0.1, R + len, 0.02), MAT.steel);
    plate.position.set(0, (up ? 1 : -1) * (R + len) / 2, z);
    g.add(plate);
  });
  const bridge = mesh(new THREE.BoxGeometry(0.1, 0.04, 0.2), MAT.steel);
  bridge.position.y = (up ? 1 : -1) * (R + len);
  g.add(bridge);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(1.9, 6.0, 10.9), target: new THREE.Vector3(0.6, 4.0, 0),
    fov: 36, minDistance: 5, maxDistance: 22, designAspect: 1.3, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const { R, BAR_Y, FY } = flat;

  // stand with crossbar
  const base = mesh(new RoundedBoxGeometry(5.2, 0.2, 2.0, 2, 0.05), MAT.dark);
  base.position.set(0.5, 0.1, -0.3);
  const rodL = mesh(new THREE.CylinderGeometry(0.08, 0.08, BAR_Y + 0.4, 20), MAT.steel);
  rodL.position.set(-1.6, (BAR_Y + 0.4) / 2, -0.3);
  const rodR = rodL.clone(); rodR.position.x = 2.8;
  const bar = mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.6, 16), MAT.steel);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0.6, BAR_Y, -0.3);
  scene.add(base, rodL, rodR, bar);

  // fixed pulleys (positions x = 0.6 and 1.8) with hangers to the crossbar
  const fixedW = [0.6, 1.8].map(x => {
    const w = makeWheel(R, RED);
    w.position.set(x, FY, Z);
    const fork = makeFork(R, 0.12, true);
    const hanger = mesh(new THREE.BoxGeometry(0.06, 0.06, Z + 0.3), MAT.steel);
    hanger.position.set(0, BAR_Y - FY, -(Z + 0.3) / 2);
    fork.add(hanger);
    w.add(fork);
    scene.add(w);
    return w;
  });
  // rope anchor on the crossbar
  const anchor = new THREE.Group();
  const eye = mesh(new THREE.TorusGeometry(0.05, 0.015, 8, 16), MAT.steel);
  const arm = mesh(new THREE.BoxGeometry(0.05, 0.05, Z + 0.3), MAT.steel);
  arm.position.z = -(Z + 0.3) / 2;
  anchor.add(eye, arm);
  anchor.position.set(-0.3, BAR_Y - 0.02, Z);
  scene.add(anchor);

  // movable pulleys with forks; the block bar joins them in the 4-pulley set-up
  const looseW = [0, 1.2].map(() => {
    const w = makeWheel(R, BLUE);
    const fork = makeFork(R, 0.12, false);
    w.add(fork);
    scene.add(w);
    return w;
  });
  const blockBar = mesh(new THREE.BoxGeometry(1.3, 0.06, 0.12), MAT.steel);
  scene.add(blockBar);
  const loadHook = mesh(new THREE.TorusGeometry(0.05, 0.014, 8, 16, Math.PI * 1.5), MAT.steel);
  scene.add(loadHook);
  const weights = [];
  for (let i = 0; i < 6; i++) { const w = makeWeight(); scene.add(w); weights.push(w); }

  // rope
  const rope = new THREE.Mesh(new THREE.BufferGeometry(), ROPE);
  rope.castShadow = true;
  scene.add(rope);

  // spring balance at the rope end
  const meterG = new THREE.Group();
  const meter = makeMeter();
  meter.scale.setScalar(MS);
  meterG.add(meter);
  scene.add(meterG);
  const fLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0.45, 0, 0), className: 'is-mark' });
  // drag the balance up or down in the vertical plane of the rope
  let dragS0 = 0, dragY0 = null;
  bench.draggable(meterG, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { dragS0 = flat.state.s; dragY0 = p.y; },
    onDrag: p => {
      const dy = (p.y - dragY0) / 0.1;     // cm
      flat.pullTo(dragS0 + (flat.state.res.dir === 'up' ? dy : -dy));
    },
    isEnabled: () => !flat.state.locked.includes('s')
  });

  let shownS = flat.state.s, ext = 0, key = '';

  function rebuild(s) {
    const st = flat.state;
    const g = flat.geom(st.setup, s);
    const pts = g.pts.map(p => new THREE.Vector3(p.x, p.y, Z));
    // a path of straight runs and arcs: use a polyline curve so the runs stay straight
    const path = new THREE.CurvePath();
    for (let i = 0; i < pts.length - 1; i++) path.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
    rope.geometry.dispose();
    rope.geometry = new THREE.TubeGeometry(path, Math.max(64, pts.length * 3), 0.022, 6, false);
    // pulleys
    fixedW.forEach((w, i) => setOn(w, i < g.fixed.length));
    looseW.forEach((w, i) => { setOn(w, i < g.loose.length); if (g.loose[i]) w.position.set(g.loose[i].x, g.loose[i].y, Z); });
    setOn(anchor, st.setup !== 'fixed');
    setOn(blockBar, g.loose.length > 1);
    if (g.loose.length > 1) blockBar.position.set(0.6, g.load.y + 0.04, Z);
    // spin the fixed pulleys with the rope passing over them
    fixedW.forEach((w, i) => { if (g.fixed[i]) w.userData.spin.rotation.z = -(s * 0.1) * (st.setup === 'block4' ? (i === 0 ? 0.5 : 1) : 1) / R; });
    // load
    loadHook.position.set(g.load.x, g.load.y, Z);
    weights.forEach((w, i) => { setOn(w, i < st.n); w.position.set(g.load.x, g.load.y - 0.06 - i * PITCH, Z); });
    // spring balance hangs on the rope end
    const e = g.end;
    if (g.dir === 'up') { meterG.rotation.z = 0; meterG.position.set(e.x, e.y + 0.03 + (2.53 + ext) * MS, Z); }
    else { meterG.rotation.z = Math.PI; meterG.position.set(e.x, e.y - 0.03 - (2.53 + ext) * MS, Z); }
    fLab.retarget(new THREE.Vector3(meterG.position.x, meterG.position.y + (g.dir === 'up' ? -0.6 : 0.6), Z));
  }

  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    const wantExt = st.hide ? 0 : r.F / r.range;
    const before = shownS + ':' + ext.toFixed(4);
    shownS += (st.s - shownS) * Math.min(1, dt * 10);
    if (Math.abs(st.s - shownS) < 0.01) shownS = st.s;
    ext += (wantExt - ext) * Math.min(1, dt * 8);
    if (Math.abs(wantExt - ext) < 1e-4) ext = wantExt;
    setMeterExt(meter, ext);
    const k = st.setup + st.n + ':' + shownS + ':' + ext.toFixed(4);
    if (k !== key || before !== shownS + ':' + ext.toFixed(4)) { key = k; rebuild(shownS); }
  });

  function sync() {
    const st = flat.state, r = st.res;
    setMeterRange(meter, r.range);
    fLab.text = st.hide ? 'F = ?' : `${I18N.num(r.F, 2)} N`;
    key = '';
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.pulley3d = function (init) {
  const flat = window.Sims.pulley(init);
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
