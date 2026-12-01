/* Elektrizität – 3D magnets (ES module).
   'poles': a wooden track, a fixed bar magnet (red N, green S) and a magnet on a little car (click it to turn it round);
            test objects lie in front – click one to hold it to the magnet (it sticks or drops back).
   'field': bar / horseshoe magnets under a glass plate with iron filings lined up along the field, and a compass that
            can be dragged over the plate.
   'coil':  a copper coil on a tube with an optional iron core, paper clips hanging from the core, the same compass.
   Logic, controls and 2D field lines from sims/magnet.js. Registers window.Sims.magnet3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view2: { de: 'Kompass auf der Glasplatte ziehen · sonst ziehen: drehen', zh: '在玻璃板上拖动指南针 · 拖动其他地方：旋转视角', en: 'Drag the compass on the glass plate · drag elsewhere: rotate' },
  view:  { de: 'Klick auf Wagenmagnet: umdrehen · Klick auf Gegenstand: an den Magneten halten · sonst ziehen: drehen', zh: '点击小车上的磁铁：调转 · 点击物体：拿到磁铁旁 · 拖动其他地方：旋转视角', en: 'Click the car magnet: turn it · click an object: hold it to the magnet · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Draufsicht', zh: '俯视图', en: 'Top view' }
};
const U = 0.55;          // scene units per model unit (10 cm)

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  red: new THREE.MeshStandardMaterial({ color: 0xd23a2f, roughness: 0.45 }),
  green: new THREE.MeshStandardMaterial({ color: 0x2e8b57, roughness: 0.45 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x9a7048, roughness: 0.6 }),
  dark: new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x5d646c, metalness: 0.7, roughness: 0.4 }),
  copper: new THREE.MeshStandardMaterial({ color: 0xc8743a, metalness: 0.8, roughness: 0.3 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.05, transparent: true, opacity: 0.25, depthWrite: false }),
  white: new THREE.MeshStandardMaterial({ color: 0xf0eee8, roughness: 0.7 })
};
const OBJ_LOOK = {
  nail: [M.iron, 'nail'], clip: [M.steel, 'clip'], nickel: [new THREE.MeshStandardMaterial({ color: 0xb8b8ae, metalness: 0.8, roughness: 0.3 }), 'plate'],
  coin: [new THREE.MeshStandardMaterial({ color: 0xb8734a, metalness: 0.8, roughness: 0.3 }), 'coin'], cu: [M.copper, 'wire'],
  alu: [new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.6, roughness: 0.4 }), 'plate'], brass: [new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.8, roughness: 0.3 }), 'nail'],
  wood: [M.wood, 'stick'], plast: [new THREE.MeshStandardMaterial({ color: 0x2c7fd0, roughness: 0.4 }), 'stick'], glass: [new THREE.MeshPhysicalMaterial({ color: 0x9fd8c8, roughness: 0.05, transparent: true, opacity: 0.7 }), 'ball']
};

function bar(len = 2.0 * U, h = 0.36 * U) {
  const g = new THREE.Group();
  const n = mesh(new RoundedBoxGeometry(len / 2, h, h, 2, 0.02), M.red); n.position.x = len / 4;
  const s = mesh(new RoundedBoxGeometry(len / 2, h, h, 2, 0.02), M.green); s.position.x = -len / 4;
  g.add(n, s);
  return g;      // north pole on +x
}
function objMesh(k) {
  const [mat, shape] = OBJ_LOOK[k];
  const g = new THREE.Group();
  let m;
  if (shape === 'nail') { m = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 10), mat); m.rotation.z = Math.PI / 2; }
  else if (shape === 'clip') { m = mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 20), mat); m.scale.set(1, 2.2, 1); m.rotation.x = Math.PI / 2; }
  else if (shape === 'plate') { m = mesh(new THREE.BoxGeometry(0.3, 0.02, 0.2), mat); }
  else if (shape === 'coin') { m = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 24), mat); }
  else if (shape === 'wire') { m = mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 24), mat); m.rotation.x = Math.PI / 2; }
  else if (shape === 'stick') { m = mesh(new THREE.BoxGeometry(0.45, 0.04, 0.06), mat); }
  else { m = mesh(new THREE.SphereGeometry(0.07, 16, 12), mat); }
  m.position.y = 0.04;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.3, 0.35), new THREE.MeshBasicMaterial({ visible: false }));
  g.add(m, grip);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 3.7, 4.5), target: new THREE.Vector3(0, 0.2, 0.25),
    fov: 38, minDistance: 2.5, maxDistance: 16, designAspect: 1.8, maxPolar: 1.4
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const groups = { poles: new THREE.Group(), field: new THREE.Group(), coil: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));

  /* ---- poles ---- */
  const track = mesh(new RoundedBoxGeometry(6.0, 0.08, 0.5, 2, 0.02), M.wood); track.position.set(0, 0.04, -0.6);
  const fixed = bar(); fixed.position.set(-2.1, 0.08 + 0.1, -0.6);
  const car = new THREE.Group();
  const deck = mesh(new RoundedBoxGeometry(1.2, 0.06, 0.4, 2, 0.02), M.dark); deck.position.y = 0.12;
  [-0.4, 0.4].forEach(x => [-0.17, 0.17].forEach(z => { const w = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 16), M.dark); w.rotation.x = Math.PI / 2; w.position.set(x, 0.08, z); car.add(w); }));
  const carMag = bar(); carMag.position.y = 0.25; carMag.rotation.y = Math.PI;   // N towards −x (facing the fixed N)
  const carGrip = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.5, 0.5), new THREE.MeshBasicMaterial({ visible: false })); carGrip.position.y = 0.25;
  car.add(deck, carMag, carGrip);
  car.position.set(0.4, 0.08, -0.6);
  groups.poles.add(track, fixed, car);
  bench.pickable(car, () => flat.flipCar(), { isEnabled: () => !locked('flip') && flat.state.mode === 'poles' && flat.state.car === 'rest' });
  const objMeshes = {};
  Object.keys(flat.OBJS).forEach((k, i) => {
    const o = objMesh(k);
    o.userData.home = new THREE.Vector3(-2.6 + (i % 5) * 1.3, 0, 0.9 + Math.floor(i / 5) * 0.6);
    o.position.copy(o.userData.home);
    groups.poles.add(o); objMeshes[k] = o;
    bench.pickable(o, () => flat.hold(k), { isEnabled: () => !locked('obj') && flat.state.mode === 'poles' && flat.state.objs.includes(k) });
  });

  /* ---- glass plate with filings (field and coil modes) ---- */
  const plate = new THREE.Group();
  const frame = mesh(new RoundedBoxGeometry(6.4, 0.06, 2.9, 2, 0.02), M.wood); frame.position.y = 0.42;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.03, 2.7), M.glass); glass.position.y = 0.47; glass.renderOrder = 6;
  [[-3.1, -1.35], [3.1, -1.35], [-3.1, 1.35], [3.1, 1.35]].forEach(([x, z]) => { const l = mesh(new THREE.BoxGeometry(0.1, 0.42, 0.1), M.wood); l.position.set(x, 0.21, z); plate.add(l); });
  plate.add(frame, glass);
  scene.add(plate);
  const NF = 2600;
  const filGeo = new THREE.BoxGeometry(0.06, 0.008, 0.012);
  const filings = new THREE.InstancedMesh(filGeo, new THREE.MeshStandardMaterial({ color: 0x2b2b2b, roughness: 0.8 }), NF);
  filings.position.y = 0.49;
  scene.add(filings);
  let seed = 17; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fpts = Array.from({ length: NF }, () => [(rnd() - 0.5) * 6.0 / U, (rnd() - 0.5) * 2.5 / U]);
  // magnets under the plate
  const under = new THREE.Group(); scene.add(under);
  const m1 = bar(), m2 = bar();
  const horse = new THREE.Group();
  const hp = [new THREE.Vector3(-0.5, 0.0, -1.0), new THREE.Vector3(-0.5, 0, 0.2), new THREE.Vector3(0, 0, 0.7), new THREE.Vector3(0.5, 0, 0.2), new THREE.Vector3(0.5, 0, -1.0)].map(v => v.multiplyScalar(U));
  const hmesh = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp), 40, 0.1, 10), new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.6, roughness: 0.4 }));
  const hn = mesh(new THREE.BoxGeometry(0.22, 0.22, 0.2), M.red); hn.position.set(-0.5 * U, 0, -1.0 * U);
  const hs = mesh(new THREE.BoxGeometry(0.22, 0.22, 0.2), M.green); hs.position.set(0.5 * U, 0, -1.0 * U);
  horse.add(hmesh, hn, hs);
  under.add(m1, m2, horse);
  under.position.y = 0.25;
  // coil
  const coil = new THREE.Group();
  const tube = mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.8 * U, 24, 1, true), M.white); tube.rotation.z = Math.PI / 2;
  const hel = [];
  for (let i = 0; i <= 600; i++) { const t = i / 600, a = t * Math.PI * 2 * 24; hel.push(new THREE.Vector3((t - 0.5) * 1.7 * U, Math.cos(a) * 0.25, Math.sin(a) * 0.25)); }
  const wire = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hel), 1200, 0.018, 6), M.copper);
  const core = mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.3 * U, 20), M.iron); core.rotation.z = Math.PI / 2;
  coil.add(tube, wire, core);
  coil.position.y = 0.75;
  groups.coil.add(coil);
  const clips = [];
  for (let i = 0; i < 12; i++) { const c = mesh(new THREE.TorusGeometry(0.05, 0.01, 6, 16), M.steel); c.scale.set(1, 2, 1); clips.push(c); groups.coil.add(c); }
  // compass
  const compass = new THREE.Group();
  const cbody = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 32), M.dark);
  const cface = mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.062, 32), M.white, { cast: false });
  const needle = new THREE.Group();
  const nN = mesh(new THREE.ConeGeometry(0.04, 0.16, 8), M.red); nN.rotation.x = -Math.PI / 2; nN.position.z = -0.08;
  const nS = mesh(new THREE.ConeGeometry(0.04, 0.16, 8), new THREE.MeshStandardMaterial({ color: 0x9aa0a8 })); nS.rotation.x = Math.PI / 2; nS.position.z = 0.08;
  needle.add(nN, nS); needle.position.y = 0.05;
  const cgrip = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.3, 12), new THREE.MeshBasicMaterial({ visible: false }));
  compass.add(cbody, cface, needle, cgrip);
  scene.add(compass);
  bench.draggable(compass, { planeY: 0.5, onDrag: p => flat.moveCompass(p.x / U, -p.z / U), isEnabled: () => !locked('compass') && flat.state.mode !== 'poles' });

  let fieldKey = '';
  const tmpM = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), pos = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  function layFilings(st) {
    const key = `${st.mode}|${st.arr}|${st.N}|${st.I}|${st.core}`;
    if (key === fieldKey) return;
    fieldKey = key;
    const ps = flat.poles(st);
    const strong = ps.reduce((s, p) => s + Math.abs(p.q), 0);
    for (let i = 0; i < NF; i++) {
      const [x, y] = fpts[i];
      const [bx, by] = flat.field(ps, x, y, false);
      const b = Math.hypot(bx, by);
      const order = strong ? Math.min(1, b * 6) : 0;            // weak field → filings stay random
      const a = Math.atan2(by, bx) * order + (1 - order) * (rnd() * Math.PI * 2);
      q.setFromAxisAngle(up, a);
      pos.set(x * U, 0, -y * U);
      const inside = ps.length && (st.mode === 'coil' ? Math.abs(x) < 1.0 && Math.abs(y) < 0.4 : false);
      sc.setScalar(inside ? 0.001 : 1);
      tmpM.compose(pos, q, sc);
      filings.setMatrixAt(i, tmpM);
    }
    filings.instanceMatrix.needsUpdate = true;
  }

  bench.onFrame(dt => {
    const st = flat.state, r = st.res, mode = st.mode;
    Object.entries(groups).forEach(([k, g]) => { g.visible = k === mode; });
    const plateOn = mode !== 'poles';
    plate.visible = filings.visible = compass.visible = plateOn;
    under.visible = mode === 'field';
    // poles: car motion and test objects
    if (mode === 'poles') {
      carMag.rotation.y = st.flip ? 0 : Math.PI;
      const x = 0.4 + (st.car === 'attract' ? -1.1 * Math.min(1, st.carT) : st.car === 'repel' ? 2.0 * Math.min(1, st.carT) : 0);
      car.position.x = x;
      Object.entries(objMeshes).forEach(([k, o]) => {
        o.visible = st.objs.includes(k);
        if (st.obj === k) {
          const stick = flat.OBJS[k].mag;
          o.position.lerp(stick ? new THREE.Vector3(-1.5 + 0.12, 0.27, -0.6) : new THREE.Vector3(-1.5 + 0.35, 0.0, -0.2), Math.min(1, dt * 6));
        } else o.position.lerp(o.userData.home, Math.min(1, dt * 6));
      });
    }
    if (mode === 'field') {
      m1.visible = st.arr === 'one' || st.arr === 'ns' || st.arr === 'nn';
      m2.visible = st.arr === 'ns' || st.arr === 'nn';
      horse.visible = st.arr === 'horse';
      if (st.arr === 'one') { m1.position.set(0, 0, 0); m1.rotation.y = 0; }
      else { m1.position.set(-1.4 * U, 0, 0); m1.rotation.y = 0; m2.position.set(1.4 * U, 0, 0); m2.rotation.y = st.arr === 'nn' ? Math.PI : 0; }
    }
    if (mode === 'coil') {
      core.visible = st.core;
      const n = r.clips;
      clips.forEach((c, i) => { c.visible = i < n; c.position.set(1.15 * U + 0.1 + i * 0.17, 0.53 + (i === 0 ? 0.1 : 0), 0.15 * Math.sin(i * 1.3)); c.rotation.set(Math.PI / 2, 0, Math.PI / 2 + (i % 2) * 0.4); });
    }
    if (plateOn) {
      layFilings(st);
      compass.position.set(st.cx * U, 0.52, -st.cy * U);
      needle.rotation.y = -r.angle;
    }
  });

  function sync() { fieldKey = ''; }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.magnet3d = function (init) {
  const flat = window.Sims.magnet(init);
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
      flat.mount(schemBody, controls, { changed: () => { hint.textContent = T(flat.state.mode === 'poles' ? STR.view : STR.view2); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); hint.textContent = T(flat.state.mode === 'poles' ? STR.view : STR.view2); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(flat.state.mode === 'poles' ? STR.view : STR.view2);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
    }
  };
};
