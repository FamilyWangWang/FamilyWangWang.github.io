/* Mechanik – 3D free fall (ES module).
   'gate': a tall stand with an electromagnet holding a 4 cm ball, a light gate that can be dragged up and down,
           a sand box that catches the ball and an electronic timer (0.1 ms).
   'tube': a 1 m glass tube with a coin and a feather and a vacuum pump.
   Click the ball (or the tube) to drop. Physics, run, controls and graphs from sims/fall.js.
   Registers window.Sims.fall3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { MAT, mesh, makeGate, makeTimer } from './mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf die Kugel / das Rohr: fallen lassen · Lichtschranke ziehen: Höhe ändern · sonst ziehen: drehen', zh: '点击小球/管子：释放 · 拖动光电门：改变高度 · 拖动其他地方：旋转视角', en: 'Click the ball / tube: drop · drag the gate: change the height · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramme', zh: '图像', en: 'Graphs' },
  vac:   { de: 'Vakuum', zh: '真空', en: 'vacuum' },
  air:   { de: 'Luft', zh: '空气', en: 'air' },
  coin:  { de: 'Münze', zh: '硬币', en: 'coin' },
  feather: { de: 'Feder', zh: '羽毛', en: 'feather' }
};

const U = 0.05;                 // units per cm
const R = 2 * U;                // ball radius (4 cm diameter)
const Y0 = 7.0;                 // ball bottom at rest
const TUBE_BOT = 0.7;           // inside bottom of the tube
const TUBE_TOP = TUBE_BOT + 100 * U;

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function featherTex() {
  return makeCanvasTexture(128, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.strokeStyle = '#d9d2c2'; c.lineWidth = 2;
    for (let y = 40; y < h - 30; y += 5) {
      const half = Math.sin((y - 40) / (h - 70) * Math.PI) * 52 + 6;
      c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 - half * 0.6, y - 6, w / 2 - half, y - 16); c.stroke();
      c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + half * 0.6, y - 6, w / 2 + half, y - 16); c.stroke();
    }
    c.strokeStyle = '#8f8676'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(w / 2, 20); c.lineTo(w / 2, h - 6); c.stroke();
  }, { srgb: true });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(1.6, 4.9, 13.4), target: new THREE.Vector3(0.7, 3.85, 0),
    fov: 36, minDistance: 3, maxDistance: 22, designAspect: 1.4, exposure: 1.0, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- gate set-up ---------- */
  const rig = new THREE.Group();
  scene.add(rig);
  const base = mesh(new RoundedBoxGeometry(2.4, 0.12, 1.6, 2, 0.04), MAT.dark);
  base.position.set(0, 0.06, 0);
  const rod = mesh(new THREE.CylinderGeometry(0.06, 0.06, 7.7, 18), MAT.steel);
  rod.position.set(-0.75, 3.95, -0.4);
  const arm = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.85, 12), MAT.steel);
  arm.rotation.z = Math.PI / 2;
  arm.position.set(-0.33, Y0 + 0.32, -0.4);
  const armZ = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 12), MAT.steel);
  armZ.rotation.x = Math.PI / 2;
  armZ.position.set(0, Y0 + 0.32, -0.2);
  const magnet = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.26, 24), new THREE.MeshStandardMaterial({ color: 0xb4602a, metalness: 0.6, roughness: 0.35 }));
  magnet.position.set(0, Y0 + 2 * R + 0.13, 0);
  const magLed = mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshStandardMaterial({ color: 0xff3322, emissive: 0xff2200 }), { cast: false });
  magLed.position.set(0.1, Y0 + 2 * R + 0.2, 0.1);
  const sand = mesh(new RoundedBoxGeometry(0.9, 0.42, 0.9, 2, 0.03), new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.7 }));
  sand.position.set(0, 0.33, 0);
  const sandTop = mesh(new THREE.BoxGeometry(0.8, 0.02, 0.8), new THREE.MeshStandardMaterial({ color: 0xd8bf86, roughness: 1 }));
  sandTop.position.set(0, 0.52, 0);
  rig.add(base, rod, arm, armZ, magnet, magLed, sand, sandTop);
  const ballMats = {
    steel: new THREE.MeshStandardMaterial({ color: 0xd0d5da, metalness: 0.95, roughness: 0.12 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xc08a4e, roughness: 0.6 })
  };
  const ball = mesh(new THREE.SphereGeometry(R, 28, 20), ballMats.steel);
  rig.add(ball);
  // light gate lying horizontally: legs point from the rod side towards the ball, beam through the ball's path
  const gate = makeGate(0.6, 0.75, 0.55);
  gate.rotation.z = Math.PI / 2;
  const gateHolder = mesh(new THREE.BoxGeometry(0.55, 0.06, 0.06), MAT.steel);
  rig.add(gate, gateHolder);
  const timer = makeTimer(4);
  timer.position.set(2.0, 0, -0.2);
  timer.rotation.y = -0.25;
  rig.add(timer);
  const dash = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
    new THREE.LineDashedMaterial({ color: 0x7a3fb0, dashSize: 0.12, gapSize: 0.08 }));
  rig.add(dash);
  const hLab = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0.1, 0, 0) });
  hLab.el.style.color = '#7a3fb0';

  bench.pickable(ball, () => flat.start(), { isEnabled: () => !flat.state.locked.includes('start') && flat.state.res.phase !== 'run' });
  let h0 = 0, y0d = 0;
  bench.draggable(gate, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { h0 = flat.state.h; y0d = p.y; },
    onDrag: p => flat.gateTo(h0 + (y0d - p.y) / U),
    isEnabled: () => !flat.state.locked.includes('h') && flat.state.res.phase !== 'run'
  });

  /* ---------- fall tube ---------- */
  const tubeG = new THREE.Group();
  scene.add(tubeG);
  const tBase = mesh(new RoundedBoxGeometry(1.4, 0.16, 1.2, 2, 0.04), MAT.dark);
  tBase.position.set(0, 0.08, 0);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 100 * U + 0.3, 40, 1, true), MAT.tube);
  glass.position.set(0, TUBE_BOT + 50 * U, 0);
  glass.renderOrder = 5;
  const capB = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.55, 28), MAT.dark);
  capB.position.set(0, TUBE_BOT - 0.28, 0);
  const capT = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.3, 28), MAT.dark);
  capT.position.set(0, TUBE_TOP + 0.3, 0);
  const valve = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 12), MAT.brass);
  valve.rotation.z = Math.PI / 2;
  valve.position.set(0.5, TUBE_BOT - 0.3, 0);
  const pump = mesh(new RoundedBoxGeometry(1.0, 0.7, 0.8, 2, 0.06), new THREE.MeshStandardMaterial({ color: 0x2c6fbb, roughness: 0.45 }));
  pump.position.set(2.2, 0.35, 0.2);
  const hosePts = [new THREE.Vector3(0.75, TUBE_BOT - 0.3, 0), new THREE.Vector3(1.2, TUBE_BOT - 0.5, 0.1), new THREE.Vector3(1.6, 0.5, 0.2), new THREE.Vector3(1.75, 0.45, 0.2)];
  const hose = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hosePts), 24, 0.04, 8, false), new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.7 }));
  const coin = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.025, 28), MAT.brass);
  const feather = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.62), new THREE.MeshStandardMaterial({ map: featherTex(), transparent: true, side: THREE.DoubleSide, roughness: 0.9, alphaTest: 0.05 }));
  tubeG.add(tBase, glass, capB, capT, valve, pump, hose, coin, feather);
  bench.pickable(glass, () => flat.start(), { isEnabled: () => !flat.state.locked.includes('start') && flat.state.res.phase !== 'run' });
  const coinLab = bench.label(coin, { offset: new THREE.Vector3(-0.5, 0.05, 0) });
  const featherLab = bench.label(feather, { offset: new THREE.Vector3(0.6, 0.1, 0) });
  const airLab = bench.label(new THREE.Vector3(2.2, 0.75, 0.2), { offset: new THREE.Vector3(0, 0.15, 0), className: 'is-mark' });

  const tmp = new THREE.Vector3();
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    if (st.mode === 'gate') {
      const yb = Y0 - r.x * U;
      ball.position.set(0, yb + R, 0);
      const gy = Y0 - st.h * U;
      gate.position.set(0.55, gy, 0);
      gateHolder.position.set(-0.47, gy, -0.4);
      gate.userData.setBlocked(r.phase !== 'idle' && r.x >= st.h && r.x <= st.h + flat.D);
      magLed.material.emissive.setHex(r.phase === 'idle' ? 0xff2200 : 0x000000);
      magLed.material.color.setHex(r.phase === 'idle' ? 0xff3322 : 0x441111);
      timer.userData.set(r.shownT, r.shownDt);
      dash.geometry.setFromPoints([new THREE.Vector3(0.42, Y0, 0.3), new THREE.Vector3(0.42, gy, 0.3)]);
      dash.computeLineDistances();
      hLab.retarget(tmp.set(0.45, (Y0 + gy) / 2, 0.3).clone());
    } else {
      const yc = TUBE_TOP - 0.1 - r.coin * U * 0.96;
      coin.position.set(-0.1, Math.max(TUBE_BOT + 0.02, yc), 0);
      const yf = TUBE_TOP - 0.35 - r.feather * U * 0.92;
      const flutter = st.air && r.phase === 'run' ? Math.sin(r.tRun * 9) : 0;
      feather.position.set(0.1 + 0.06 * flutter, Math.max(TUBE_BOT + 0.31, yf), 0);
      feather.rotation.z = 0.25 * flutter + (r.feather >= 100 ? 1.35 : 0);
    }
  });

  // frame the tall stand or the shorter tube when the experiment changes
  const VIEWS = {
    gate: { pos: new THREE.Vector3(1.6, 4.9, 13.4), target: new THREE.Vector3(0.7, 3.85, 0) },
    tube: { pos: new THREE.Vector3(1.5, 4.3, 11.2), target: new THREE.Vector3(0.9, 3.25, 0) }
  };
  let framed = null;
  function frame(mode) {
    if (framed === mode) return;
    framed = mode;
    const v = VIEWS[mode];
    const f = Math.max(1, 1.4 / bench.camera.aspect);     // narrow screens: step back, like the bench does
    bench.camera.position.copy(v.target).addScaledVector(v.pos.clone().sub(v.target), f);
    bench.controls.target.copy(v.target);
    bench.controls.update();
  }

  function sync() {
    const st = flat.state;
    const g = st.mode === 'gate';
    frame(st.mode);
    setOn(rig, g); setOn(tubeG, !g);
    ball.material = ballMats[st.ball];
    hLab.show(g);
    hLab.text = `h = ${I18N.num(st.h, 0)} cm`;
    airLab.show(!g); coinLab.show(!g); featherLab.show(!g);
    coinLab.text = T(STR.coin); featherLab.text = T(STR.feather);
    airLab.text = T(st.air ? STR.air : STR.vac);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.fall3d = function (init) {
  const flat = window.Sims.fall(init);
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
