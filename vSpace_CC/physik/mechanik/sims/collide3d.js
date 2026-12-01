/* Mechanik – 3D air track (ES module). A 2 m aluminium air track with a blower, two gliders with 5 cm flags (extra
   200 g plates when a glider has 400 g), spring loops or needle and clay as bumpers, two light gates and a timer that
   lists the dark times of every passage. Click glider 1 to launch it. Physics, run, controls and graphs from
   sims/collide.js. Registers window.Sims.collide3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeGate } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf Gleiter 1: abschießen · ziehen: drehen', zh: '点击滑块 1：发射 · 拖动：旋转视角', en: 'Click glider 1: launch · drag: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramme', zh: '图像', en: 'Graphs' },
  g1:    { de: 'Gleiter 1', zh: '滑块 1', en: 'glider 1' },
  g2:    { de: 'Gleiter 2', zh: '滑块 2', en: 'glider 2' }
};

const U = 0.05;
const TOP = 0.95;                // top edge of the track profile
const X0 = -5.0;                 // track coordinate 0 cm

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function makeGlider(color) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, metalness: 0.5, roughness: 0.35 });
  [-1, 1].forEach(s => {
    const p = mesh(new THREE.BoxGeometry(20 * U, 0.03, 0.3), mat);
    p.position.set(0, -0.08, s * 0.13);
    p.rotation.x = s * 0.75;
    g.add(p);
  });
  const ridge = mesh(new THREE.BoxGeometry(20 * U, 0.04, 0.08), mat);
  ridge.position.y = 0.03;
  const flag = mesh(new THREE.BoxGeometry(5 * U, 0.42, 0.015), new THREE.MeshStandardMaterial({ color: 0x1d1d1d, roughness: 0.6 }));
  flag.position.set(0, 0.26, 0);
  g.add(ridge, flag);
  const extra = new THREE.Group();
  [-1, 1].forEach(s => { const w = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, 20), MAT.brass); w.rotation.x = Math.PI / 2; w.position.set(0, -0.04, s * 0.26); extra.add(w); });
  g.add(extra);
  g.userData.extra = extra;
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 3.7, 9.9), target: new THREE.Vector3(0, 0.8, 0.3),
    fov: 36, minDistance: 3, maxDistance: 22, designAspect: 2.0, exposure: 1.0
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const X = cm => X0 + cm * U;

  /* ---------- track ---------- */
  const alu = new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.7, roughness: 0.35 });
  const len = 200 * U + 0.3;
  const shape = new THREE.Shape();
  shape.moveTo(-0.2, 0); shape.lineTo(0.2, 0); shape.lineTo(0.2, 0.12); shape.lineTo(0, 0.3); shape.lineTo(-0.2, 0.12); shape.closePath();
  const prof = mesh(new THREE.ExtrudeGeometry(shape, { depth: len, bevelEnabled: false }), alu);
  prof.rotation.y = Math.PI / 2;
  prof.position.set(X(0) - 0.15, TOP - 0.3, 0);
  scene.add(prof);
  // small air holes along the top
  const holeTex = makeCanvasTexture(1024, 16, (c, w, h) => { c.fillStyle = '#c9ced4'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a6068'; for (let x = 6; x < w; x += 12) c.fillRect(x, 6, 3, 3); });
  [-1, 1].forEach(s => {
    const holes = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.08), new THREE.MeshStandardMaterial({ map: holeTex, roughness: 0.5 }));
    holes.position.set(X(100), TOP - 0.09, s * 0.1);
    holes.rotation.set(-Math.PI / 2 + s * -0.73, 0, 0);
    scene.add(holes);
  });
  [10, 190].forEach(cm => { const f = mesh(new RoundedBoxGeometry(0.35, TOP - 0.3, 0.6, 2, 0.03), MAT.dark); f.position.set(X(cm), (TOP - 0.3) / 2, 0); scene.add(f); });
  [0, 200].forEach(cm => { const e = mesh(new RoundedBoxGeometry(0.08, 0.32, 0.5, 2, 0.02), MAT.rubber); e.position.set(X(cm) + (cm ? 0.04 : -0.04), TOP + 0.05, 0); scene.add(e); });
  // blower with hose
  const blower = mesh(new RoundedBoxGeometry(0.9, 0.7, 0.7, 3, 0.08), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 }));
  blower.position.set(X(0) - 1.1, 0.35, -0.8);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(X(0) - 1.1, 0.7, -0.8), new THREE.Vector3(X(0) - 0.9, 1.1, -0.5), new THREE.Vector3(X(0) - 0.35, TOP - 0.15, 0)]), 20, 0.06, 8), MAT.dark);
  scene.add(blower, hose);

  /* ---------- gliders and bumpers ---------- */
  const g1 = makeGlider(0x1f5fd6), g2 = makeGlider(0xe07a10);
  scene.add(g1, g2);
  const spring1 = mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 20, Math.PI), MAT.steel);
  spring1.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
  spring1.position.set(10 * U, 0.08, 0);
  const spring2 = spring1.clone();
  spring2.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  spring2.position.set(-10 * U, 0.08, 0);
  g1.add(spring1); g2.add(spring2);
  const needle = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.18, 6), MAT.steel);
  needle.rotation.z = Math.PI / 2;
  needle.position.set(10 * U + 0.09, 0.08, 0);
  const clay = mesh(new THREE.SphereGeometry(0.08, 14, 10), new THREE.MeshStandardMaterial({ color: 0x8e9a5a, roughness: 0.9 }));
  clay.scale.set(0.8, 1, 1);
  clay.position.set(-10 * U - 0.05, 0.08, 0);
  g1.add(needle); g2.add(clay);
  const lab1 = bench.label(g1, { offset: new THREE.Vector3(0, 0.62, 0) });
  const lab2 = bench.label(g2, { offset: new THREE.Vector3(0, 0.62, 0) });

  /* ---------- gates and timer display ---------- */
  const gates = [flat.XA, flat.XB].map((cm, i) => {
    const g = makeGate(0.9, 1.0, 0.55);
    g.position.set(X(cm), TOP - 0.3, 0);
    scene.add(g);
    const l = bench.label(g, { offset: new THREE.Vector3(0, 1.15, 0) });
    l.text = i ? 'B' : 'A';
    return g;
  });
  const tex = makeCanvasTexture(768, 256, () => {});
  const box = mesh(new RoundedBoxGeometry(2.6, 0.95, 0.8, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }));
  box.position.set(0.2, 0.475, 1.6);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.76), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  lcd.position.set(0.2, 0.49, 2.005);
  scene.add(box, lcd);
  let shown = '';
  function setLcd(a, b) {
    const f = arr => arr.map(q => I18N.num(q.dt, 3)).join('  ');
    const key = f(a) + '|' + f(b) + I18N.locale;
    if (key === shown) return;
    shown = key;
    const c = tex.image.getContext('2d'), w = 768, h = 256;
    c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7dff6a'; c.textBaseline = 'middle';
    [[a, 'A', 70], [b, 'B', 186]].forEach(([arr, lab, y]) => {
      c.font = '700 54px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText(lab, 24, y);
      c.font = '700 64px "Consolas", "Courier New", monospace';
      c.fillText(arr.length ? f(arr) : '-.---', 100, y + 4);
    });
    tex.needsUpdate = true;
  }

  const canStart = () => !flat.state.locked.includes('start') && flat.state.res.phase === 'idle';
  bench.pickable(g1, () => flat.start(), { isEnabled: canStart });

  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    g1.position.set(X(r.x1), TOP + 0.03, 0);
    g2.position.set(X(r.x2), TOP + 0.03, 0);
    [flat.XA, flat.XB].forEach((cm, i) => {
      const dark = Math.abs(r.x1 - cm) < 2.5 || Math.abs(r.x2 - cm) < 2.5;
      gates[i].userData.setBlocked(r.phase !== 'idle' && dark);
    });
    setLcd(r.gateA, r.gateB);
  });

  function sync() {
    const st = flat.state;
    setOn(g1.userData.extra, st.m1 === 400);
    setOn(g2.userData.extra, st.m2 === 400);
    const el_ = st.type === 'elastic';
    setOn(spring1, el_); setOn(spring2, el_); setOn(needle, !el_); setOn(clay, !el_);
    lab1.text = `${T(STR.g1)} · ${st.m1} g`;
    lab2.text = `${T(STR.g2)} · ${st.m2} g`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.collide3d = function (init) {
  const flat = window.Sims.collide(init);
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
