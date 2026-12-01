/* Mechanik – 3D buoyancy set-up (ES module). A stand with a spring balance, a cylinder (aluminium, iron or wood) on a
   thread, and a beaker with a ml scale on a lab jack. Drag the beaker or the jack up and down to dip the body in.
   When a floating body is lifted by the liquid the thread goes slack. Physics, controls and graph from sims/buoy.js.
   Registers window.Sims.buoy3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeMeter, setMeterRange, setMeterExt } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Becherglas oder Hebebühne ziehen: eintauchen · sonst ziehen: drehen', zh: '拖动烧杯或升降台：浸入 · 拖动其他地方：旋转视角', en: 'Drag the beaker or the jack: dip in · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};

const U = 0.1;                   // units per cm
const BASE_TOP = 0.12;
const HOOK_Y = 6.3;              // top ring of the spring balance
const TL = 0.5;                  // thread
const BR = 4.5;                  // beaker inner radius, cm
const B_AREA = Math.PI * BR * BR;
const B_H = 16;                  // beaker inner height, cm
const LEVEL0 = 9;                // cm of liquid without the body
const HOOK_BOTTOM = -0.43 - 2.0 - 0.1;   // relative to the meter top, unloaded

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function beakerScale() {
  // ml marks: 0 ml at the inner bottom (y = 1000 px of 1024 → 24 px margin), 900 ml near the top
  return makeCanvasTexture(256, 1024, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#10305a';
    c.font = '700 34px "Segoe UI", Arial, sans-serif';
    const pxPerCm = (h - 24) / B_H;
    for (let ml = 50; ml <= 900; ml += 50) {
      const y = h - 24 - (ml / B_AREA) * pxPerCm;
      c.fillRect(0, y - 2, ml % 100 === 0 ? 70 : 40, 4);
      if (ml % 100 === 0) c.fillText(String(ml), 80, y + 12);
    }
    c.fillText('ml', 80, 60);
  });
}

function makeBeaker() {
  const g = new THREE.Group();
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const r = BR * U + 0.03;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r, B_H * U + 0.05, 48, 1, true), glassMat);
  wall.position.y = (B_H * U + 0.05) / 2;
  wall.renderOrder = 6;
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.05, 48), glassMat);
  bottom.position.y = 0.025;
  const rim = mesh(new THREE.TorusGeometry(r, 0.025, 8, 48), glassMat, { cast: false });
  rim.rotation.x = Math.PI / 2;
  rim.position.y = B_H * U + 0.05;
  const stripH = B_H * U * 1024 / 1000;
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.42, stripH), new THREE.MeshBasicMaterial({ map: beakerScale(), transparent: true, depthWrite: false }));
  strip.position.set(-0.12, 0.05 - 24 / 1024 * stripH + stripH / 2, r + 0.01);
  strip.renderOrder = 7;
  const liqMat = new THREE.MeshPhysicalMaterial({ color: 0x6ab6ea, roughness: 0.1, transparent: true, opacity: 0.45, depthWrite: false });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(BR * U, BR * U, 1, 48), liqMat);
  liquid.renderOrder = 4;
  const surfMat = new THREE.MeshStandardMaterial({ color: 0x9fd2f4, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
  const surface = new THREE.Mesh(new THREE.RingGeometry(0.0, BR * U, 48), surfMat);
  surface.rotation.x = -Math.PI / 2;
  surface.renderOrder = 5;
  g.add(wall, bottom, rim, strip, liquid, surface);
  g.userData = { liquid, surface, liqMat, surfMat };
  return g;
}

/** Scissor lab jack: base plate, top plate, two crossed struts per side; set(height). */
function makeJack() {
  const g = new THREE.Group();
  const plateMat = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.6, roughness: 0.35 });
  const base = mesh(new RoundedBoxGeometry(1.3, 0.06, 1.0, 2, 0.02), plateMat);
  const top = mesh(new RoundedBoxGeometry(1.3, 0.06, 1.0, 2, 0.02), plateMat);
  const struts = [];
  [-0.42, 0.42].forEach(z => [1, -1].forEach(s => {
    const b = mesh(new THREE.BoxGeometry(1.0, 0.05, 0.04), MAT.steel);
    b.userData = { s, z };
    struts.push(b);
  }));
  const knob = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 12), MAT.dark);
  knob.rotation.x = Math.PI / 2;
  g.add(base, top, knob, ...struts);
  g.userData.set = hgt => {
    base.position.y = 0.03;
    top.position.y = hgt - 0.03;
    const inner = Math.max(0.05, hgt - 0.12);
    const half = 0.55;
    const len = Math.hypot(2 * half, inner);
    const ang = Math.atan2(inner, 2 * half);
    struts.forEach(b => {
      b.scale.x = len;
      b.rotation.z = b.userData.s * ang;
      b.position.set(0, 0.06 + inner / 2, b.userData.z);
    });
    knob.position.set(0, 0.06 + inner / 2, 0.55);
  };
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 5.2, 11.4), target: new THREE.Vector3(0.0, 3.85, 0),
    fov: 36, minDistance: 4, maxDistance: 22, designAspect: 1.7, exposure: 1.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- stand ---------- */
  const base = mesh(new RoundedBoxGeometry(3.2, 0.12, 1.8, 2, 0.04), MAT.dark);
  base.position.set(-0.3, 0.06, -0.1);
  const rod = mesh(new THREE.CylinderGeometry(0.06, 0.06, HOOK_Y + 0.8, 18), MAT.steel);
  rod.position.set(-1.6, (HOOK_Y + 0.8) / 2, -0.6);
  const bar = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.9, 12), MAT.steel);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(-0.7, HOOK_Y + 0.35, -0.6);
  const barZ = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.65, 12), MAT.steel);
  barZ.rotation.x = Math.PI / 2;
  barZ.position.set(0.2, HOOK_Y + 0.35, -0.3);
  const hook = mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 16, Math.PI * 1.5), MAT.steel);
  hook.position.set(0.2, HOOK_Y + 0.22, 0);
  scene.add(base, rod, bar, barZ, hook);
  const meter = makeMeter();
  meter.position.set(0.2, HOOK_Y, 0);
  scene.add(meter);
  const fLab = bench.label(meter, { offset: new THREE.Vector3(0.75, -1.0, 0) });

  /* ---------- body ---------- */
  const bodyG = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x8a96a3, metalness: 0.6, roughness: 0.35 });
  const body = mesh(new THREE.CylinderGeometry(1, 1, 0.8, 40), bodyMat);
  body.position.y = 0.4;
  const eye = mesh(new THREE.TorusGeometry(0.05, 0.013, 8, 16), MAT.steel);
  eye.position.y = 0.85;
  bodyG.add(body, eye);
  scene.add(bodyG);
  const threadMat = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 });
  let thread = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), threadMat);
  scene.add(thread);
  let threadKey = '';

  /* ---------- beaker on a lab jack ---------- */
  const jack = makeJack();
  jack.position.set(0.2, BASE_TOP, 0);
  const beaker = makeBeaker();
  scene.add(jack, beaker);
  let d0 = 0, y0d = 0;
  const dragOpts = {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { d0 = flat.state.d; y0d = p.y; },
    onDrag: p => flat.dTo(d0 + (p.y - y0d) / U),
    isEnabled: () => !flat.state.locked.includes('d')
  };
  bench.draggable(beaker, dragOpts);
  bench.draggable(jack, dragOpts);

  let ext = 0;
  const A = new THREE.Vector3(), B = new THREE.Vector3();
  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    const target = r.F / r.range;
    ext += (target - ext) * Math.min(1, dt * 8);
    if (Math.abs(target - ext) < 1e-4) ext = target;
    setMeterExt(meter, ext);
    const hookBottom = HOOK_Y + HOOK_BOTTOM - ext;
    const hangBottom = hookBottom - TL - 0.8 - 0.05;
    let surfaceY, bodyBottom;
    if (r.floats) {
      const bottom0 = HOOK_Y + HOOK_BOTTOM - TL - 0.85;       // where it would hang with F = 0
      surfaceY = bottom0 + st.d * U;
      bodyBottom = surfaceY - r.dEff * U;
    } else {
      bodyBottom = hangBottom;
      surfaceY = bodyBottom + st.d * U;
    }
    bodyG.position.set(0.2, bodyBottom, 0);
    const level = LEVEL0 + r.Vsub / B_AREA;                    // cm of liquid in the beaker
    const innerBottom = surfaceY - level * U;
    beaker.position.set(0.2, innerBottom - 0.05, 0);
    const bu = beaker.userData;
    bu.liquid.scale.y = level * U;
    bu.liquid.position.y = 0.05 + level * U / 2;
    bu.surface.position.y = 0.05 + level * U;
    jack.userData.set(Math.max(0.15, innerBottom - 0.05 - BASE_TOP));
    // thread: straight when taut, a sagging curve when the body floats
    A.set(0.2, hookBottom + 0.02, 0);
    B.set(0.2, bodyBottom + 0.88, 0);
    const dist = A.distanceTo(B);
    const key = r.floats ? 'c' + Math.round(dist * 200) : 's';
    if (key !== threadKey) {
      threadKey = key;
      thread.geometry.dispose();
      if (r.floats) {
        const sag = Math.sqrt(Math.max(0, TL * TL - dist * dist)) * 0.6;
        const mid = A.clone().lerp(B, 0.5).add(new THREE.Vector3(sag, 0, 0.05));
        thread.geometry = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A.clone(), mid, B.clone()), 16, 0.008, 5, false);
        thread.position.set(0, 0, 0); thread.scale.set(1, 1, 1);
      } else {
        thread.geometry = new THREE.CylinderGeometry(0.008, 0.008, 1, 6);
      }
    }
    if (!r.floats) {
      thread.scale.set(1, Math.max(0.01, dist), 1);
      thread.position.copy(A).lerp(B, 0.5);
    }
    fLab.text = `F = ${I18N.num(Math.round(r.F * 100) / 100, 2)} N`;
  });

  function sync() {
    const st = flat.state, r = st.res;
    const b = flat.BODIES[st.body];
    const rad = Math.sqrt((b.V / flat.H) / Math.PI) * U;
    body.scale.set(rad, 1, rad);
    bodyMat.color.set(b.color);
    bodyMat.metalness = st.body === 'wood' ? 0 : 0.6;
    bodyMat.roughness = st.body === 'wood' ? 0.7 : 0.35;
    setMeterRange(meter, r.range);
    const c = flat.LIQS[st.liq].color;
    beaker.userData.liqMat.color.set(c);
    beaker.userData.surfMat.color.set(c);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.buoy3d = function (init) {
  const flat = window.Sims.buoy(init);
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
