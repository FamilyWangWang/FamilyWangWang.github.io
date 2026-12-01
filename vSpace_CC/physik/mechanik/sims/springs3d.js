/* Mechanik – 3D lab stand (ES module).
   Stand with crossbar; a coil spring / rubber band with 50 g hook weights and a ruler, or a spring balance
   (Federkraftmesser) with objects. Weights and objects on the table can be clicked to hang them up.
   The spring swings into its new position as a damped oscillation (period from T = 2π·√(m/D)).
   Physics, controls and 2D views from sims/springs.js. Registers window.Sims.springs3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, helixGeo, makeWeight, makeMeter, setMeterRange } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Klicken: anhängen / abnehmen · Scrollen: zoomen', zh: '拖动：旋转视角 · 点击：挂上 / 取下 · 滚轮：缩放', en: 'Drag: rotate · Click: hang on / take off · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  graph: { de: 'Diagramm', zh: '图像', en: 'Graph' },
  scale: { de: 'Skala des Kraftmessers', zh: '测力计刻度', en: 'Spring balance scale' }
};

const U = 10;               // world units per metre (1 unit = 10 cm)
const HOOK = new THREE.Vector3(0.3, 6.7, 0);
const L0 = { soft: 1.2, hard: 1.0, rubber: 0.8 };   // unloaded length (units)
const MASS_H = 0.36;        // vertical pitch of hanging weights
const BG = { earth: 0xe4ddcc, moon: 0x15181f, mars: 0x6b3a26, jupiter: 0x5a4a3a };

/* ---------- stand ---------- */
function makeStand() {
  const g = new THREE.Group();
  const base = mesh(new RoundedBoxGeometry(3.2, 0.2, 2.0, 2, 0.05), MAT.dark);
  base.position.set(-0.4, 0.1, 0);
  const rod = mesh(new THREE.CylinderGeometry(0.07, 0.07, 7.2, 20), MAT.steel);
  rod.position.set(-1.2, 3.6, 0);
  const bar = mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 16), MAT.steel);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(-0.3, 6.85, 0);
  const clamp = mesh(new RoundedBoxGeometry(0.3, 0.3, 0.3, 2, 0.04), MAT.dark);
  clamp.position.set(-1.2, 6.85, 0);
  const screw = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.35, 10), MAT.steel);
  screw.rotation.x = Math.PI / 2;
  screw.position.set(-1.2, 6.85, 0.3);
  const hook = mesh(new THREE.TorusGeometry(0.07, 0.015, 8, 20, Math.PI * 1.4), MAT.steel);
  hook.position.set(HOOK.x, HOOK.y + 0.07, 0);
  hook.rotation.z = -Math.PI * 0.2;
  g.add(base, rod, bar, clamp, screw, hook);
  return g;
}

/* ---------- ruler with cm scale; zero at the unloaded lower spring end ---------- */
function makeRuler(zeroY) {
  const len = 4.2;
  const tex = makeCanvasTexture(128, 1344, (c, w, h) => {
    c.fillStyle = '#f2ead2'; c.fillRect(0, 0, w, h);
    const px = h / 42;   // px per cm; top = −2 cm … bottom = 40 cm
    c.fillStyle = '#20252b';
    c.font = '700 26px "Segoe UI", Arial, sans-serif';
    for (let cm = -2; cm <= 40; cm += 0.5) {
      const y = (cm + 2) * px;
      const whole = Math.abs(cm - Math.round(cm)) < 1e-6;
      const L = whole ? (cm % 5 === 0 ? 46 : 30) : 16;
      c.fillRect(0, y - 1, L, 2);
      if (whole && cm % 5 === 0 && cm >= 0) c.fillText(String(cm), 54, y + 9);
    }
  });
  const g = new THREE.Group();
  const board = mesh(new THREE.BoxGeometry(0.42, len, 0.04), [MAT.wood, MAT.wood, MAT.wood, MAT.wood, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }), MAT.wood]);
  board.position.set(0, zeroY + 0.2 - len / 2, 0);
  g.add(board);
  const foot = mesh(new RoundedBoxGeometry(0.7, 0.12, 0.6, 2, 0.03), MAT.dark);
  foot.position.y = 0.26;
  // the stem reaches up behind the board, so the board can slide a little
  const stem = mesh(new THREE.CylinderGeometry(0.03, 0.03, zeroY - 1.5 - 0.26, 8), MAT.steel);
  stem.position.set(0, (zeroY - 1.5 + 0.26) / 2, -0.05);
  g.add(foot, stem);
  g.userData = { board, baseY: board.position.y };
  return g;
}

/* ---------- objects ---------- */
function makeApple() {
  const g = new THREE.Group();
  const a = mesh(new THREE.SphereGeometry(0.2, 32, 24), new THREE.MeshStandardMaterial({ color: 0xc8231d, roughness: 0.35 }));
  a.scale.y = 0.9; a.position.y = -0.24;
  const stem = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 6), new THREE.MeshStandardMaterial({ color: 0x5a3b1c }));
  stem.position.y = -0.03;
  const leaf = mesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshStandardMaterial({ color: 0x3f8a2e }));
  leaf.scale.set(1.2, 0.3, 0.6); leaf.position.set(0.05, -0.02, 0);
  g.add(a, stem, leaf);
  g.userData.h = 0.45;
  return g;
}
function makeKeys() {
  const g = new THREE.Group();
  const ring = mesh(new THREE.TorusGeometry(0.1, 0.012, 8, 28), MAT.steel);
  ring.position.y = -0.1;
  [-0.4, 0, 0.45].forEach((a, i) => {
    const k = new THREE.Group();
    const head = mesh(new RoundedBoxGeometry(0.12, 0.1, 0.02, 2, 0.01), i === 1 ? MAT.brass : MAT.steel);
    const blade = mesh(new THREE.BoxGeometry(0.035, 0.26, 0.015), i === 1 ? MAT.brass : MAT.steel);
    blade.position.y = -0.17;
    k.add(head, blade);
    k.position.y = -0.24;
    k.rotation.z = a;
    g.add(k);
  });
  g.add(ring);
  g.userData.h = 0.55;
  return g;
}
function makeCase() {
  const g = new THREE.Group();
  const loop = mesh(new THREE.TorusGeometry(0.08, 0.008, 6, 20), new THREE.MeshStandardMaterial({ color: 0x222222 }));
  loop.position.y = -0.08;
  const box = mesh(new RoundedBoxGeometry(0.28, 0.9, 0.22, 3, 0.08), new THREE.MeshStandardMaterial({ color: 0x2c5d8a, roughness: 0.6 }));
  box.position.y = -0.62;
  const zip = mesh(new THREE.BoxGeometry(0.02, 0.82, 0.23), MAT.steel);
  zip.position.y = -0.62;
  g.add(loop, box, zip);
  g.userData.h = 1.1;
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(6.0, 6.4, 14.5), target: new THREE.Vector3(0.6, 3.5, 0),
    fov: 34, minDistance: 4, maxDistance: 20, designAspect: 1.4, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  scene.add(makeStand());
  const zeroY = HOOK.y - L0.soft;
  const ruler = makeRuler(zeroY);
  ruler.position.set(0.85, 0, 0.05);
  scene.add(ruler);

  // spring / rubber band
  const springMesh = new THREE.Mesh(new THREE.BufferGeometry(), MAT.spring);
  springMesh.castShadow = true;
  springMesh.position.copy(HOOK);
  const band = mesh(new THREE.BoxGeometry(0.1, 1, 0.012), MAT.rubber);
  scene.add(springMesh, band);
  const pointer = mesh(new THREE.ConeGeometry(0.05, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xd0331f }), { cast: false });
  pointer.rotation.z = Math.PI / 2;
  scene.add(pointer);

  // hanging weights and the tray
  const hanging = [], tray = [];
  for (let i = 0; i < 6; i++) {
    const w = makeWeight(); scene.add(w); hanging.push(w);
    bench.pickable(w, () => flat.removePiece(), { isEnabled: () => !flat.state.locked.includes('n') });
    const t = makeWeight(); scene.add(t); tray.push(t);
    t.position.set(2.0 + (i % 3) * 0.42, 0.45, 1.0 + Math.floor(i / 3) * 0.42);
    bench.pickable(t, () => flat.addPiece(), { isEnabled: () => !flat.state.locked.includes('n') });
  }
  const trayBoard = mesh(new RoundedBoxGeometry(1.5, 0.12, 1.0, 2, 0.03), MAT.wood);
  trayBoard.position.set(2.42, 0.06, 1.21);
  scene.add(trayBoard);

  // spring balance and objects
  const meter = makeMeter();
  meter.position.copy(HOOK);
  scene.add(meter);
  const objs = { apple: makeApple(), keys: makeKeys(), case: makeCase() };
  const restPos = { apple: new THREE.Vector3(-2.2, 0.43, 1.1), keys: new THREE.Vector3(-2.9, 0.6, 0.4), case: new THREE.Vector3(-2.6, 1.1, -0.6) };
  Object.entries(objs).forEach(([k, o]) => {
    scene.add(o);
    bench.pickable(o, () => flat.hangBody(k), { isEnabled: () => flat.state.mode === 'meter' && !flat.state.locked.includes('body') });
  });
  const placeLab = bench.label(new THREE.Vector3(-1.2, 7.6, 0), { offset: new THREE.Vector3(), className: 'is-name' });

  let shown = 0, from = 0, target = 0, t0 = 0, period = 1, springKey = '', lastLen = -1;
  function setTarget(s, D, m) {
    from = shown; target = s; t0 = performance.now() / 1000;
    period = 2 * Math.PI * Math.sqrt(Math.max(0.02, m) / Math.max(1, D));
  }

  function layout(sDisp) {
    const st = flat.state;
    const ext = sDisp * U;
    let endY;
    if (st.mode === 'spring') {
      const L = L0[st.spring] + ext;
      endY = HOOK.y - L;
      const rubberMode = st.spring === 'rubber';
      springMesh.visible = !rubberMode;
      band.visible = rubberMode;
      if (rubberMode) { band.scale.y = L; band.position.set(HOOK.x, HOOK.y - L / 2, 0); }
      else {
        const key = st.spring + Math.round(L * 500);
        if (key !== springKey) {
          springMesh.geometry.dispose();
          springMesh.geometry = st.spring === 'hard' ? helixGeo(L, 12, 0.15, 0.028) : helixGeo(L, 16, 0.13, 0.016);
          springMesh.material = st.spring === 'hard' ? MAT.springHard : MAT.spring;
          springKey = key;
        }
      }
      // the pointer sits at the lower spring end and points at the ruler; ruler zero = unloaded soft spring end
      pointer.visible = true;
      pointer.position.set(0.58, endY, 0.05);
      // slide the scale so that its zero is at the unloaded end of this spring
      ruler.userData.board.position.y = ruler.userData.baseY + (HOOK.y - L0[st.spring]) - zeroY;
    } else {
      springMesh.visible = band.visible = pointer.visible = false;
      meter.userData.mover.position.y = -0.28 - 0.15 - ext;
      endY = HOOK.y + meter.userData.hookY - ext;
    }
    return endY;
  }

  function placeLoads(endY) {
    const st = flat.state;
    const masses = st.mode === 'spring' || st.body === 'masses';
    hanging.forEach((w, i) => { w.visible = masses && i < st.n; w.position.set(HOOK.x, endY - i * MASS_H - 0.02, 0); });
    tray.forEach((t, i) => { t.visible = i < 6 - (masses ? st.n : 0); });
    Object.entries(objs).forEach(([k, o]) => {
      const on = st.mode === 'meter' && st.body === k;
      o.visible = st.mode === 'meter';
      if (on) o.position.set(HOOK.x, endY - 0.02, 0); else o.position.copy(restPos[k]);
      o.rotation.y = on ? 0 : 0.4;
    });
  }

  bench.onFrame(() => {
    const t = performance.now() / 1000 - t0;
    const damp = Math.exp(-t / 0.8);
    shown = target + (from - target) * damp * Math.cos((2 * Math.PI * t) / period);
    if (damp < 0.002) shown = target;
    const endY = layout(shown);
    placeLoads(endY);
  });

  function sync() {
    const st = flat.state, r = st.res;
    meter.visible = st.mode === 'meter';
    ruler.visible = st.mode === 'spring';
    if (st.mode === 'meter') setMeterRange(meter, st.range);
    const D = st.mode === 'meter' ? st.range / flat.METER_TRAVEL : st.spring === 'rubber' ? Math.max(5, r.F / Math.max(0.01, r.s)) : flat.SPRINGS[st.spring].D;
    if (Math.abs(r.s - target) > 1e-6) setTarget(r.s, D, r.m);
    const bg = BG[st.place] ?? BG.earth;
    bench.scene.background.setHex(bg);
    placeLab.show(st.mode === 'meter' || st.place !== 'earth');
    placeLab.text = `${T(flat.PLACES[st.place].name)} · g = ${I18N.num(flat.PLACES[st.place].g, 2)} N/kg`;
  }
  // start without a swing
  shown = target = flat.state.res.s; from = shown;
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.springs3d = function (init) {
  const flat = window.Sims.springs(init);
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
      schemTitle.textContent = T(flat.state.mode === 'spring' ? STR.graph : STR.scale);
      if (view) view.sync();
    }
  };
};
