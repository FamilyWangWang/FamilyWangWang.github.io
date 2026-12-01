/* Mechanik – 3D lever (ES module).
   Stand with a lever beam (holes every 5 cm), stacks of 50 g hook weights that can be dragged from hole to hole,
   and a spring balance that holds the beam from above (pulls up) or below (pulls down).
   The beam tips onto its stop when the moments do not balance. Physics, controls and 2D view from sims/lever.js.
   Registers window.Sims.lever3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeWeight, makeMeter, setMeterRange, setMeterExt } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen am Massestück: verschieben · sonst ziehen: drehen · Scrollen: zoomen', zh: '拖动钩码：移动位置 · 拖动其他地方：旋转视角 · 滚轮：缩放', en: 'Drag a weight: move it · drag elsewhere: rotate · scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Kräfte und Hebelarme', zh: '力和力臂', en: 'Forces and lever arms' }
};

const U = 0.1;                         // world units per cm
const PIV = new THREE.Vector3(0, 3.7, 0.1);
const TILT = 0.14;                     // rad, beam on its stop
const PITCH = 0.36;                    // vertical pitch of stacked weights
const MS = 0.62;                       // the spring balance is drawn smaller here, so it fits above the beam

/** Show or hide an object for rendering and picking (layer 1 is never rendered nor picked). */
function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function makeBeam() {
  const len = 8.6, h = 0.4, d = 0.12;
  const tex = makeCanvasTexture(2048, 96, (c, w, hh) => {
    c.fillStyle = '#d5dade'; c.fillRect(0, 0, w, hh);
    const px = w / 86;
    c.fillStyle = '#2b2f34';
    c.font = '700 26px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'center';
    for (let a = -40; a <= 40; a += 5) {
      const x = (a + 43) * px;
      c.beginPath(); c.arc(x, 34, a === 0 ? 14 : 9, 0, Math.PI * 2); c.fill();
      if (a !== 0 && a % 10 === 0) c.fillText(String(Math.abs(a)), x, 86);
    }
  });
  const side = new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.6, roughness: 0.35 });
  const front = new THREE.MeshStandardMaterial({ map: tex, metalness: 0.3, roughness: 0.5 });
  const beam = mesh(new THREE.BoxGeometry(len, h, d), [side, side, side, side, front, side]);
  beam.position.y = -0.07;   // holes (texture y = 34 of 96) sit on the pivot line
  const g = new THREE.Group();
  g.add(beam);
  return g;
}

function makeStand() {
  const g = new THREE.Group();
  const base = mesh(new RoundedBoxGeometry(2.6, 0.2, 1.8, 2, 0.05), MAT.dark);
  base.position.set(0, 0.1, -0.2);
  const col = mesh(new THREE.CylinderGeometry(0.09, 0.09, PIV.y + 0.25, 20), MAT.steel);
  col.position.set(0, (PIV.y + 0.25) / 2, -0.25);
  const axle = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 14), MAT.steel);
  axle.rotation.x = Math.PI / 2;
  axle.position.set(0, PIV.y, -0.05);
  const nut = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 6), MAT.dark);
  nut.rotation.x = Math.PI / 2;
  nut.position.set(0, PIV.y, 0.2);
  // stops that catch the tipped beam
  [-1, 1].forEach(s => {
    const stop = mesh(new RoundedBoxGeometry(0.16, 0.16, 0.3, 2, 0.03), MAT.dark);
    stop.position.set(s * 0.9, PIV.y - 0.48, -0.05);
    const arm = mesh(new THREE.BoxGeometry(0.9, 0.06, 0.06), MAT.steel);
    arm.position.set(s * 0.45, PIV.y - 0.48, -0.2);
    g.add(stop, arm);
  });
  g.add(base, col, axle, nut);
  return g;
}

function makeStack() {
  const g = new THREE.Group();
  const loop = mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 20), MAT.steel);
  loop.position.y = -0.02;
  g.add(loop);
  const ws = [];
  for (let i = 0; i < 6; i++) {
    const w = makeWeight();
    w.position.y = -0.08 - i * PITCH;
    g.add(w); ws.push(w);
  }
  g.userData = { ws, loop };
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.5, 5.6, 11.6), target: new THREE.Vector3(0, 3.1, 0),
    fov: 34, minDistance: 5, maxDistance: 22, designAspect: 1.5, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  scene.add(makeStand());
  const beam = makeBeam();
  beam.position.copy(PIV);
  scene.add(beam);

  const L = makeStack(), R = makeStack();
  scene.add(L, R);
  const meterG = new THREE.Group();
  const meter = makeMeter();
  meter.scale.setScalar(MS);
  meterG.add(meter);
  scene.add(meterG);
  const plane = PIV.y - 0.6;
  bench.draggable(L, { planeY: plane, onDrag: p => flat.dragTo('L', p.x / U), isEnabled: () => flat.state.nL > 0 && !flat.state.locked.includes('pL') });
  bench.draggable(R, { planeY: plane, onDrag: p => flat.dragTo('R', p.x / U), isEnabled: () => flat.state.mode === 'two' && flat.state.nR > 0 && !flat.state.locked.includes('pR') });
  bench.draggable(meterG, { planeY: plane, onDrag: p => flat.dragTo('M', p.x / U), isEnabled: () => flat.state.mode === 'meter' && !flat.state.locked.includes('mp') });

  const fLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0.45, 0, 0), className: 'is-mark' });
  let ang = 0, ext = 0;

  function holePos(xcm, out) {
    const x = xcm * U;
    return out.set(PIV.x + x * Math.cos(ang), PIV.y + x * Math.sin(ang), PIV.z);
  }
  const tmp = new THREE.Vector3();

  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    const want = r.tilt * TILT;
    ang += (want - ang) * Math.min(1, dt * 6);
    if (Math.abs(want - ang) < 1e-4) ang = want;
    beam.rotation.z = ang;
    holePos(-st.pL, tmp); L.position.copy(tmp);
    holePos(st.pR, tmp); R.position.copy(tmp);
    if (st.mode === 'meter') {
      const wantExt = (r.over ? 1.08 : r.F2 / r.range) * 1.0;
      ext += (wantExt - ext) * Math.min(1, dt * 8);
      setMeterExt(meter, ext);
      holePos(st.mp, tmp);
      if (st.mp < 0) {          // above the beam, hook down, pulls up
        meterG.rotation.z = 0;
        meterG.position.set(tmp.x, tmp.y + 0.06 + (2.53 + ext) * MS, tmp.z);
      } else {                  // below the beam, upside down, pulls down
        meterG.rotation.z = Math.PI;
        meterG.position.set(tmp.x, tmp.y - 0.06 - (2.53 + ext) * MS, tmp.z);
      }
      fLab.retarget(new THREE.Vector3(meterG.position.x, st.mp < 0 ? meterG.position.y - 0.8 : meterG.position.y + 0.8, tmp.z));
    }
  });

  function sync() {
    const st = flat.state, r = st.res;
    L.userData.ws.forEach((w, i) => setOn(w, i < st.nL));
    setOn(L.userData.loop, st.nL > 0);
    const two = st.mode === 'two';
    R.userData.ws.forEach((w, i) => setOn(w, two && i < st.nR));
    setOn(R.userData.loop, two && st.nR > 0);
    setOn(meterG, !two);
    if (!two) setMeterRange(meter, r.range);
    fLab.show(!two);
    fLab.text = r.over ? '> 10 N' : `${I18N.num(r.F2 || 0, 2)} N`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.lever3d = function (init) {
  const flat = window.Sims.lever(init);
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
