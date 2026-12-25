/* Mechanik – 3D beam balance (ES module). Base, pillar, beam with a long pointer in front of a small scale, two pans
   on cords. The objects lie on the table on the left, the brass weights stand in a wooden weight box on the right.
   Click an object or a weight to move it onto its pan or back. The beam swings smoothly to the tilt from
   sims/balance.js. Registers window.Sims.balance3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { MAT, mesh } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf Gegenstand oder Wägestück: auf die Schale / zurück · ziehen: drehen', zh: '点击物体或砝码：放到盘上 / 拿回 · 拖动：旋转视角', en: 'Click an object or a weight: onto the pan / back · drag: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Waage', zh: '天平', en: 'Balance' }
};
const PY = 2.3, HALF = 1.55, HANG = 1.15;

function makeObj(key, color) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
  let m;
  if (key === 'eraser') { m = mesh(new RoundedBoxGeometry(0.42, 0.14, 0.22, 2, 0.03), mat); m.position.y = 0.07; }
  else if (key === 'keys') {
    m = new THREE.Group();
    const ring = mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 24), MAT.steel); ring.rotation.x = Math.PI / 2; ring.position.y = 0.02;
    m.add(ring);
    [0, 1, 2].forEach(i => { const k = mesh(new THREE.BoxGeometry(0.3, 0.02, 0.07), new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.8, roughness: 0.3 })); k.position.set(0.18, 0.03 + i * 0.022, -0.06 + i * 0.06); k.rotation.y = i * 0.5; m.add(k); });
  } else if (key === 'stone') { m = mesh(new THREE.DodecahedronGeometry(0.17, 1), mat); m.scale.set(1.2, 0.7, 1); m.position.y = 0.12; }
  else if (key === 'apple') {
    m = new THREE.Group();
    const a = mesh(new THREE.SphereGeometry(0.2, 24, 16), mat); a.scale.y = 0.9; a.position.y = 0.18;
    const s = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.08, 6), new THREE.MeshStandardMaterial({ color: 0x5a3a1a })); s.position.y = 0.38;
    m.add(a, s);
  } else {
    m = new THREE.Group();
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.42, 28, 1, true), MAT.tube); cup.position.y = 0.21;
    const w = mesh(new THREE.CylinderGeometry(0.185, 0.17, 0.3, 28), new THREE.MeshStandardMaterial({ color: 0x6ab6ea, transparent: true, opacity: 0.6 })); w.position.y = 0.15;
    m.add(cup, w);
  }
  g.add(m);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.5), new THREE.MeshBasicMaterial({ visible: false })); grip.position.y = 0.2;
  g.add(grip);
  return g;
}
function makeWeight(m) {
  const g = new THREE.Group();
  const r = 0.05 + Math.cbrt(m) * 0.022, h = r * 1.6;
  const body = mesh(new THREE.CylinderGeometry(r, r, h, 24), MAT.brass); body.position.y = h / 2;
  const neck = mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.4, r * 0.35, 16), MAT.brass); neck.position.y = h + r * 0.17;
  const knob = mesh(new THREE.SphereGeometry(r * 0.48, 16, 10), MAT.brass); knob.position.y = h + r * 0.5;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.22, 2 * r), h + r + 0.1, Math.max(0.22, 2 * r)), new THREE.MeshBasicMaterial({ visible: false })); grip.position.y = (h + r) / 2;
  g.add(body, neck, knob, grip);
  g.userData.r = r;
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 3.4, 8.2), target: new THREE.Vector3(0, 1.3, 0.4),
    fov: 36, minDistance: 3, maxDistance: 20, designAspect: 2.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  const base = mesh(new RoundedBoxGeometry(1.4, 0.16, 0.7, 3, 0.04), MAT.wood); base.position.y = 0.08;
  const pillar = mesh(new THREE.CylinderGeometry(0.07, 0.09, PY - 0.16, 20), MAT.dark); pillar.position.y = 0.16 + (PY - 0.16) / 2;
  const scaleArc = mesh(new THREE.BoxGeometry(0.5, 0.05, 0.02), MAT.dark); scaleArc.position.set(0, 0.72, 0.1);
  const zero = mesh(new THREE.BoxGeometry(0.015, 0.1, 0.03), new THREE.MeshStandardMaterial({ color: 0xffffff })); zero.position.set(0, 0.72, 0.12);
  scene.add(base, pillar, scaleArc, zero);
  const beam = new THREE.Group();
  beam.position.y = PY;
  const bar = mesh(new RoundedBoxGeometry(2 * HALF + 0.1, 0.09, 0.09, 2, 0.02), MAT.steel);
  const pin = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 16), MAT.dark); pin.rotation.x = Math.PI / 2;
  const pointer = mesh(new THREE.BoxGeometry(0.025, PY - 0.75, 0.015), new THREE.MeshStandardMaterial({ color: 0xc0392b }));
  pointer.position.set(0, -(PY - 0.75) / 2, 0.11);
  beam.add(bar, pin, pointer);
  scene.add(beam);
  const pans = [-1, 1].map(s => {
    const g = new THREE.Group();
    const dish = mesh(new THREE.CylinderGeometry(0.55, 0.45, 0.05, 32), MAT.steel); dish.position.y = 0;
    g.add(dish);
    const cords = [0, 1, 2].map(i => { const a = i / 3 * Math.PI * 2; const c = mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 6), MAT.dark, { cast: false }); c.userData.a = a; g.add(c); return c; });
    g.userData = { cords, s };
    scene.add(g);
    return g;
  });

  // objects on the table (left) and weights in the box (right)
  const OB = flat.OBJS;
  const objs = {};
  Object.keys(OB).forEach((k, i) => {
    const o = makeObj(k, OB[k].color);
    o.userData.home = new THREE.Vector3(-3.4 + (i % 3) * 0.6, 0, 1.0 + Math.floor(i / 3) * 0.6);
    o.position.copy(o.userData.home);
    scene.add(o);
    objs[k] = o;
    bench.pickable(o, () => flat.toggleObj(k), { isEnabled: () => !locked('objs') });
  });
  const box = mesh(new RoundedBoxGeometry(2.1, 0.14, 0.9, 2, 0.03), MAT.wood); box.position.set(3.0, 0.07, 1.1);
  scene.add(box);
  const weights = flat.WEIGHTS.map((m, i) => {
    const w = makeWeight(m);
    w.userData.home = new THREE.Vector3(2.2 + (i % 5) * 0.4, 0.14, 0.85 + Math.floor(i / 5) * 0.45);
    w.position.copy(w.userData.home);
    scene.add(w);
    bench.pickable(w, () => flat.toggleWeight(i), { isEnabled: () => !locked('weights') });
    return w;
  });
  const labs = [-1, 1].map(s => bench.label(pans[s < 0 ? 0 : 1], { offset: new THREE.Vector3(0, -0.35, 0.6) }));

  let tilt = 0;
  const tmp = new THREE.Vector3();
  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    tilt += (r.tilt * Math.PI / 180 - tilt) * Math.min(1, dt * 3);
    beam.rotation.z = tilt;
    beam.updateMatrixWorld(true);
    pans.forEach((p, j) => {
      const s = j ? 1 : -1;
      tmp.set(s * HALF, 0, 0); beam.localToWorld(tmp);
      p.position.set(tmp.x, tmp.y - HANG, 0);
      p.userData.cords.forEach(c => {
        const a = c.userData.a, end = new THREE.Vector3(Math.cos(a) * 0.5, 0.02, Math.sin(a) * 0.5);
        const top = new THREE.Vector3(0, HANG, 0);
        c.position.copy(end).lerp(top, 0.5);
        c.scale.y = end.distanceTo(top);
        c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(end).normalize());
      });
    });
    // place items: on a pan in a small cluster, else at home
    const L = pans[0].position, R = pans[1].position;
    Object.keys(objs).forEach(k => {
      const i = st.left.indexOf(k);
      if (i < 0) objs[k].position.copy(objs[k].userData.home);
      else objs[k].position.set(L.x - 0.22 + (i % 2) * 0.42, L.y + 0.03 + Math.floor(i / 2) * 0.3, -0.12 + (i % 3) * 0.12);
    });
    weights.forEach((w, i) => {
      const k = st.right.indexOf(i);
      if (k < 0) w.position.copy(w.userData.home);
      else { const a = k / 9 * Math.PI * 2 * 1.0; const rr = k ? 0.32 : 0; w.position.set(R.x + Math.cos(a) * rr * (k % 2 ? 0.6 : 1), R.y + 0.03, Math.sin(a) * rr * (k % 2 ? 0.6 : 1)); }
    });
    labs[0].text = st.left.length ? '? g' : '';   // the mass is shown only when the beam is level
    labs[1].text = `${I18N.num(r.mR, 0)} g`;
    labs[0].show(st.left.length > 0 && !r.level);
    if (r.level) { labs[0].show(true); labs[0].text = `= ${I18N.num(r.mL, 0)} g`; }
  });

  function sync() {}
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.balance3d = function (init) {
  const flat = window.Sims.balance(init);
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
