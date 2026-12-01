/* Schwingungen & Wellen – 3D oscillator bench (ES module).
   spring / drive: a stand with a spring and a brass body (1 m = 3 scene units), a ruler behind it; in 'drive' a motor
                   with an eccentric moves the top of the spring, and with strong damping the body carries a vane in a
                   beaker of water. Click the body (spring) or the motor (drive): start / stop.
   wave          : a wave machine – 61 balls on a 3 m rail (4.4 units); the red ball is marked. Click the lever at the
                   left end: start / stop. Physics, controls and graphs from sims/oscillator.js.
   Registers window.Sims.oscillator3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { helixGeo, MAT } from '../../mechanik/sims/mech3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  standing: { de: 'Hebel links anklicken: Erreger ein / aus · rechts ist das Seil fest eingespannt · sonst ziehen: drehen', zh: '点击左端的手柄：开 / 关激振器 · 右端固定 · 拖动其他地方：旋转视角', en: 'Click the lever on the left: driver on / off · the right end is clamped · drag elsewhere: rotate' },
  spring: { de: 'Pendelkörper anklicken: loslassen / anhalten · sonst ziehen: drehen', zh: '点击振子：释放 / 停下 · 拖动其他地方：旋转视角', en: 'Click the body: release / stop · drag elsewhere: rotate' },
  drive:  { de: 'Motor anklicken: ein / aus · sonst ziehen: drehen', zh: '点击电动机：开 / 关 · 拖动其他地方：旋转视角', en: 'Click the motor: on / off · drag elsewhere: rotate' },
  wave:   { de: 'Hebel links anklicken: Welle starten / anhalten · sonst ziehen: drehen', zh: '点击左端的手柄：开始 / 停止产生波 · 拖动其他地方：旋转视角', en: 'Click the lever on the left: start / stop the wave · drag elsewhere: rotate' },
  reset:  { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  graph:  { de: 'Diagramm', zh: '图像', en: 'Graph' },
  side:   { de: 'Ansicht von vorn', zh: '正视图', en: 'Front view' }
};
const SC = 5, TOP = 3.6, L0 = 0.15, G = 9.81;

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.85, roughness: 0.3 }),
  blue: new THREE.MeshStandardMaterial({ color: 0x1f5fd6, roughness: 0.4 }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.4 }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x8fc8f0, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.2, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.6 })
};

function rulerTex() {
  return makeCanvasTexture(128, 1024, (c, w, h) => {
    c.fillStyle = '#f4efe2'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d1f22'; c.strokeStyle = '#1d1f22'; c.font = '700 26px Arial'; c.textAlign = 'left';
    for (let cm = 0; cm <= 60; cm++) {
      const y = cm / 60 * h; c.lineWidth = cm % 5 === 0 ? 3 : 1.4;
      c.beginPath(); c.moveTo(0, y); c.lineTo(cm % 10 === 0 ? 60 : cm % 5 === 0 ? 44 : 28, y); c.stroke();
      if (cm % 10 === 0 && cm > 0 && cm < 60) c.fillText(String(cm), 66, y + 9);
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.3, 3.0, 8.9), target: new THREE.Vector3(0, 2.3, 0),
    fov: 34, minDistance: 3, maxDistance: 16, designAspect: 1.6, maxPolar: 1.5
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const Gs = new THREE.Group(), Gw = new THREE.Group();
  scene.add(Gs, Gw);

  /* stand */
  const base = mesh(new RoundedBoxGeometry(1.6, 0.1, 1.0, 2, 0.03), M.dark); base.position.set(-0.9, 0.05, 0);
  const rod = mesh(new THREE.CylinderGeometry(0.05, 0.05, TOP + 0.35, 16), M.steel); rod.position.set(-1.4, (TOP + 0.35) / 2, 0);
  const arm = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.5, 12), M.steel); arm.rotation.z = Math.PI / 2; arm.position.set(-0.7, TOP + 0.2, 0);
  Gs.add(base, rod, arm);
  const ruler = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 3.0), new THREE.MeshStandardMaterial({ map: rulerTex(), roughness: 0.6 }));   // 60 cm
  ruler.position.set(0.45, TOP - 1.5, -0.2);
  const rulerPost = mesh(new THREE.CylinderGeometry(0.02, 0.02, TOP, 8), M.steel); rulerPost.position.set(0.45, TOP / 2, -0.24);
  const jack = mesh(new RoundedBoxGeometry(0.7, 1, 0.7, 2, 0.03), M.dark);
  Gs.add(ruler, rulerPost, jack);
  /* motor (drive) */
  const motor = new THREE.Group();
  const mbox = mesh(new RoundedBoxGeometry(0.5, 0.36, 0.4, 2, 0.04), M.blue);
  const disc = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.04, 28), M.steel); disc.rotation.x = Math.PI / 2; disc.position.z = 0.22;
  const pin = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.06, 10), M.dark); pin.rotation.x = Math.PI / 2;
  motor.add(mbox, disc, pin);
  motor.position.set(0.05, TOP + 0.2, 0.0);
  const lever = mesh(new THREE.BoxGeometry(0.04, 0.3, 0.04), M.steel);
  Gs.add(motor, lever);
  bench.pickable(motor, () => flat.toggleRun(), { isEnabled: () => flat.state.mode === 'drive' && !locked('run') });
  const motorLab = bench.label(motor, { offset: new THREE.Vector3(0, 0.45, 0) });
  /* spring + body */
  const spring = mesh(helixGeo(1, 22, 0.09, 0.012), MAT.spring);
  const hookTop = mesh(new THREE.TorusGeometry(0.04, 0.01, 6, 14), M.steel);
  const body = new THREE.Group();
  const bmesh = mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 28), M.brass);
  const bgrip = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.6, 12), new THREE.MeshBasicMaterial({ visible: false }));
  const vane = mesh(new THREE.BoxGeometry(0.5, 0.02, 0.5), M.dark);
  const vaneRod = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), M.steel);
  body.add(bmesh, bgrip, vane, vaneRod);
  Gs.add(spring, hookTop, body);
  bench.pickable(body, () => flat.toggleRun(), { isEnabled: () => flat.state.mode === 'spring' && !locked('run') });
  const bodyLab = bench.label(body, { offset: new THREE.Vector3(-0.75, 0.05, 0) });
  const beaker = new THREE.Group();
  const bglass = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.75, 32, 1, true), M.glass, { cast: false });
  const bwater = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.6, 32), M.water, { cast: false }); bwater.position.y = -0.06;
  beaker.add(bglass, bwater);
  Gs.add(beaker);

  /* wave machine */
  const NB = 61, X0 = -2.2, WL = 4.4, YB = 1.95, RT = 1.2;   // ball rest height, rail top
  const rail = mesh(new RoundedBoxGeometry(WL + 0.4, 0.08, 0.3, 2, 0.02), M.wood); rail.position.set(0, RT - 0.04, 0);
  const legs = [-2.3, 2.3].map(x => { const l = mesh(new THREE.BoxGeometry(0.1, RT - 0.08, 0.3), M.dark); l.position.set(x, (RT - 0.08) / 2, 0); return l; });
  Gw.add(rail, ...legs);
  const ballGeo = new THREE.SphereGeometry(0.045, 14, 10);
  const balls = new THREE.InstancedMesh(ballGeo, M.blue, NB); balls.castShadow = true;
  const rods = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), M.steel, NB);
  const marked = mesh(new THREE.SphereGeometry(0.065, 16, 12), M.red);
  Gw.add(balls, rods, marked);
  const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NB * 3), 3));
  const line = new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0x555555 }));
  Gw.add(line);
  const crank = new THREE.Group();
  const cbox = mesh(new RoundedBoxGeometry(0.3, 0.5, 0.3, 2, 0.03), M.dark); cbox.position.y = RT + 0.25;
  const clever = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), M.red); clever.position.set(0, RT + 0.65, 0.1);
  crank.add(cbox, clever); crank.position.set(X0 - 0.3, 0, 0);
  Gw.add(crank);
  const endClamp = mesh(new RoundedBoxGeometry(0.16, 1.1, 0.3, 2, 0.03), M.dark); endClamp.position.set(X0 + WL + 0.1, RT + 0.55, 0);
  Gw.add(endClamp);
  bench.pickable(crank, () => flat.toggleRun(), { isEnabled: () => (flat.state.mode === 'wave' || flat.state.mode === 'standing') && !locked('run') });
  const lamLab = bench.label(new THREE.Vector3(0, 2.75, 0));
  const dummy = new THREE.Object3D();

  bench.onFrame(() => {
    const st = flat.state, mode = st.mode;
    const isW = mode === 'wave' || mode === 'standing';
    Gs.visible = !isW; Gw.visible = isW; endClamp.visible = mode === 'standing';
    if (!isW) {
      const drive = mode === 'drive';
      motor.visible = lever.visible = drive;
      const m = drive ? 0.2 : st.m / 1000, D = drive ? 20 : st.D;
      const s = drive && st.run ? flat.S0 * Math.cos(2 * Math.PI * flat.FD[st.fi] * st.t) : 0;
      const top = TOP + s * SC;
      const ext = m * G / D;
      const yMass = TOP - (L0 + ext) * SC + st.x * SC;
      const hB = 0.15 + m * 0.9;
      spring.position.set(0, top, 0);
      spring.scale.y = Math.max(0.1, top - yMass);
      hookTop.position.set(0, top + 0.03, 0);
      body.position.set(0, yMass - hB / 2, 0);
      bmesh.scale.set(1, hB, 1);
      bgrip.position.y = 0;
      const strong = drive && st.damp === 'strong';
      vane.visible = vaneRod.visible = beaker.visible = strong;
      vaneRod.position.y = -hB / 2 - 0.25; vane.position.y = -hB / 2 - 0.5;
      beaker.position.set(0, TOP - (L0 + ext) * SC - hB - 0.5, 0);
      const bb = beaker.position.y - 0.375; beaker.visible = jack.visible = strong && bb > 0;
      jack.scale.y = Math.max(0.01, bb); jack.position.set(0, bb / 2, 0);
      if (drive) {
        const a = 2 * Math.PI * flat.FD[st.fi] * st.t;
        pin.position.set(Math.sin(a) * 0.1, Math.cos(a) * 0.1, 0.25);
        lever.position.set(0, top + 0.12, 0);
      }
    } else {
      const pos = lineGeo.attributes.position.array;
      for (let i = 0; i < NB; i++) {
        const xm = i / (NB - 1) * flat.LEN, u = flat.waveY(xm);
        const x = X0 + xm / flat.LEN * WL + (st.kind === 'long' ? u * 0.08 : 0);
        const y = YB + (st.kind === 'trans' ? u * 0.25 : 0);
        dummy.position.set(x, y, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); balls.setMatrixAt(i, dummy.matrix);
        dummy.position.set(x, (RT + y) / 2, 0); dummy.scale.set(1, y - RT, 1); dummy.updateMatrix(); rods.setMatrixAt(i, dummy.matrix);
        pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = 0;
        if (i === 20) marked.position.set(x, y, 0);
      }
      balls.instanceMatrix.needsUpdate = true; rods.instanceMatrix.needsUpdate = true; lineGeo.attributes.position.needsUpdate = true;
      clever.rotation.z = st.run ? 0.4 * Math.sin(2 * Math.PI * st.wf * st.t) : 0;
    }
  });

  function sync() {
    const st = flat.state;
    bodyLab.text = st.mode === 'drive' ? '200 g · 20 N/m' : `${st.m} g · ${st.D} N/m`;
    bodyLab.show(st.mode !== 'wave' && st.mode !== 'standing');
    motorLab.text = `f = ${I18N.num(flat.FD[st.fi], 1)} Hz`; motorLab.show(st.mode === 'drive');
    const lam = (st.tension === 'high' ? 2.4 : 1.2) / st.wf;
    lamLab.text = `f = ${I18N.num(st.wf, 1)} Hz · λ = ${I18N.num(lam, 2)} m`; lamLab.show(st.mode === 'wave');
    if (st.mode === 'standing') { lamLab.text = `f = ${I18N.num(st.fs, 1)} Hz · λ = ${I18N.num(6 / st.fs, 2)} m`; lamLab.show(true); }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.oscillator3d = function (init) {
  const flat = window.Sims.oscillator(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { const m = flat.state.mode; hint.textContent = T(STR[m]); schemTitle.textContent = T(m === 'wave' || m === 'standing' ? STR.side : STR.graph); };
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
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
