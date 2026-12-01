/* Mechanik – 3D turntable for circular motion (ES module). A motor base with a vertical axle, a horizontal rail with a
   slider (slotted masses on a carriage) and a counterweight, a thread from the slider into the axle, and a force sensor
   with a display. Click the base to switch the motor on/off. After cutting the thread the slider flies off along the
   tangent, leaving a dashed trail. Physics, controls and graph from sims/circle.js. Registers window.Sims.circle3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf den Sockel: Motor an/aus · ziehen: drehen', zh: '点击底座：启动/关闭电机 · 拖动：旋转视角', en: 'Click the base: motor on/off · drag: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' }
};

const U = 0.1;
const RAIL_Y = 1.45;

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 5.6, 9.4), target: new THREE.Vector3(0.3, 1.0, 0),
    fov: 36, minDistance: 4, maxDistance: 22, designAspect: 1.5, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- base, axle, sensor ---------- */
  const baseG = new THREE.Group();
  const base = mesh(new RoundedBoxGeometry(1.6, 0.5, 1.6, 3, 0.08), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 }));
  base.position.y = 0.25;
  const plate = mesh(new THREE.CylinderGeometry(0.55, 0.6, 0.12, 40), MAT.dark);
  plate.position.y = 0.56;
  const led = mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshStandardMaterial({ color: 0x225522, emissive: 0x000000 }), { cast: false });
  led.position.set(0.5, 0.42, 0.81);
  baseG.add(base, plate, led);
  scene.add(baseG);
  const axle = mesh(new THREE.CylinderGeometry(0.07, 0.07, RAIL_Y - 0.6, 16), MAT.steel);
  axle.position.y = 0.6 + (RAIL_Y - 0.6) / 2;
  scene.add(axle);
  // force sensor box with display, linked by a cable to the base
  const tex = makeCanvasTexture(512, 192, () => {});
  const sensor = new THREE.Group();
  const sBox = mesh(new RoundedBoxGeometry(1.5, 0.65, 0.8, 2, 0.05), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }));
  sBox.position.y = 0.325;
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.45), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  lcd.position.set(0, 0.36, 0.405);
  sensor.add(sBox, lcd);
  sensor.position.set(2.6, 0, 1.6);
  sensor.rotation.y = -0.35;
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.8, 0.15, 0.3), new THREE.Vector3(1.6, 0.05, 0.9), new THREE.Vector3(2.0, 0.2, 1.4)]), 20, 0.03, 6), MAT.dark);
  scene.add(sensor, cable);
  let shown = '';
  function setLcd(F) {
    const key = F.toFixed(2) + I18N.locale;
    if (key === shown) return;
    shown = key;
    const c = tex.image.getContext('2d'), w = 512, h = 192;
    c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7dff6a'; c.textBaseline = 'middle';
    c.font = '700 60px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('F', 30, h / 2);
    c.font = '700 100px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(I18N.num(F, 2), w - 90, h / 2 + 6);
    c.font = '700 60px "Segoe UI", Arial, sans-serif'; c.fillText('N', w - 28, h / 2);
    tex.needsUpdate = true;
  }

  /* ---------- rotating rail with slider and counterweight ---------- */
  const rot = new THREE.Group();
  rot.position.y = RAIL_Y;
  scene.add(rot);
  const alu = new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.7, roughness: 0.35 });
  const rail = mesh(new THREE.BoxGeometry(6.4, 0.08, 0.26), alu);
  rail.position.x = 0.4;
  const hub = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 20), MAT.dark);
  const scaleTex = makeCanvasTexture(1024, 48, (c, w, h) => {
    c.fillStyle = '#eef1f3'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#2b2f34';
    const px = w / 30;
    for (let d = 0; d <= 30; d++) c.fillRect(d * px - 1, 0, 2, d % 5 === 0 ? 26 : 12);
    c.font = '700 20px "Segoe UI", Arial, sans-serif'; c.textAlign = 'center';
    for (let d = 5; d <= 30; d += 5) c.fillText(String(d), d * px, 44);
  });
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.12), new THREE.MeshStandardMaterial({ map: scaleTex, roughness: 0.6 }));
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(1.5, 0.042, 0.07);
  const cw = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.36, 24), MAT.brass);
  cw.position.set(-2.4, 0.22, 0);
  rot.add(rail, hub, strip, cw);
  // slider (carriage + slotted masses); it is moved out of `rot` when the thread is cut
  const slider = new THREE.Group();
  const carriage = mesh(new RoundedBoxGeometry(0.42, 0.1, 0.36, 2, 0.02), MAT.dark);
  carriage.position.y = 0.09;
  slider.add(carriage);
  const discs = [0, 1, 2, 3].map(i => { const d = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.07, 24), MAT.brass); d.position.y = 0.175 + i * 0.075; slider.add(d); return d; });
  rot.add(slider);
  const threadMat = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.8 });
  const thread = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 1, 6), threadMat);
  thread.rotation.z = Math.PI / 2;
  rot.add(thread);
  const trail = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
    new THREE.LineDashedMaterial({ color: 0xc0392b, dashSize: 0.15, gapSize: 0.1 }));
  scene.add(trail);
  const fLab = bench.label(sensor, { offset: new THREE.Vector3(0, 1.0, 0) });

  const canToggle = () => !flat.state.locked.includes('start') && flat.state.res.phase !== 'cut';
  bench.pickable(baseG, () => flat.toggle(), { isEnabled: canToggle });

  let inRot = true;
  const P0 = new THREE.Vector3();
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    led.material.emissive.setHex(r.on ? 0x22ff44 : 0x000000);
    setLcd(r.shownF);
    fLab.text = `F = ${I18N.num(r.shownF, 2)} N`;
    if (r.phase !== 'cut') {
      if (!inRot) { scene.remove(slider); rot.add(slider); inRot = true; }
      rot.rotation.y = r.angle;
      slider.position.set(st.r * U, 0.04, 0);
      slider.rotation.set(0, 0, 0);
      thread.visible = true;
      thread.scale.y = Math.max(0.01, st.r * U - 0.21 - 0.16);
      thread.position.set((0.16 + st.r * U - 0.21) / 2, 0.15, 0);
      trail.visible = false;
    } else {
      // tangential flight: position at the cut plus v · t along the tangent (top view: angle θ → (cos θ, −sin θ))
      const th = r.cutAngle;
      rot.rotation.y = th;
      if (inRot) { rot.remove(slider); scene.add(slider); inRot = false; }
      P0.set(st.r * U * Math.cos(th), RAIL_Y + 0.04, -st.r * U * Math.sin(th));
      const s = Math.min(r.cutT * r.v * 100 * U, 8);
      const dir = new THREE.Vector3(-Math.sin(th), 0, -Math.cos(th));
      slider.position.copy(P0).addScaledVector(dir, s);
      slider.rotation.y = th;
      thread.visible = false;
      trail.visible = true;
      trail.geometry.setFromPoints([P0.clone(), slider.position.clone()]);
      trail.computeLineDistances();
    }
  });

  function sync() {
    const st = flat.state;
    discs.forEach((d, i) => setOn(d, i < st.m / 50));
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.circle3d = function (init) {
  const flat = window.Sims.circle(init);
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
