/* Wärmelehre – 3D thermal expansion (ES module).
   'rod': a rail with a metal tube on two roller supports, a clamp (fixed point) at 30 or 60 cm from a dial gauge whose
   plunger touches the free end, and a thermostat bath (display, draggable knob) pumping water through hoses into the
   tube. Click the tube to change the material, click the clamp to change the length.
   'bimetal': a bimetallic strip (copper below, iron above) clamped on a stand over a Bunsen burner, with a mm scale at its
   tip; drag the knob on the burner to heat it (or below 20 °C: cold spray). Bent true to scale.
   Physics, controls and 2D view from sims/expand.js. Registers window.Sims.expand3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Knopf ziehen: Temperatur · Klick auf Rohr / Klemme: Material / Länge · sonst ziehen: drehen', zh: '拖动旋钮：温度 · 点击金属管 / 夹子：材料 / 长度 · 拖动其他地方：旋转视角', en: 'Drag the knob: temperature · click tube / clamp: material / length · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' },
  thermo:{ de: 'Thermostat', zh: '恒温水浴', en: 'thermostat' },
  gauge: { de: 'Messuhr', zh: '百分表', en: 'dial gauge' },
  fixed: { de: 'Festpunkt', zh: '固定点', en: 'fixed point' },
  strip: { de: 'Bimetall', zh: '双金属片', en: 'bimetal' }
};
const U = 0.1;                 // units per cm
const END = 3.0;               // x of the free tube end (touching the gauge)

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  rail:  new THREE.MeshStandardMaterial({ color: 0xb9bfc6, metalness: 0.7, roughness: 0.35 }),
  dark:  new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  white: new THREE.MeshStandardMaterial({ color: 0xeceeef, roughness: 0.5 }),
  hose:  new THREE.MeshStandardMaterial({ color: 0x3a6fb0, roughness: 0.6 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.85, roughness: 0.3 }),
  cu:    new THREE.MeshStandardMaterial({ color: 0xc8743a, metalness: 0.8, roughness: 0.3 }),
  fe:    new THREE.MeshStandardMaterial({ color: 0x7d848c, metalness: 0.8, roughness: 0.35 })
};
const TUBE_COLOR = { al: 0xc7ced6, cu: 0xc8743a, fe: 0x6f767e };

function setOn(obj, on) { obj.traverse(o => o.layers.set(on ? 0 : 1)); }

function knob() {
  const g = new THREE.Group();
  const k = mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.12, 24), new THREE.MeshStandardMaterial({ color: 0x1c1e21, roughness: 0.35 }));
  k.rotation.x = Math.PI / 2;
  const mark = mesh(new THREE.BoxGeometry(0.03, 0.12, 0.01), new THREE.MeshStandardMaterial({ color: 0xf2f2ee }), { cast: false });
  mark.position.set(0, 0.07, 0.065);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.35), new THREE.MeshBasicMaterial({ visible: false }));
  g.add(k, mark, grip);
  return g;
}
function lcd(w, h) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return { c, tex, mesh: new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })) };
}
function dialTex() {
  return makeCanvasTexture(512, 512, (c, w) => {
    const cx = w / 2, R = 230;
    c.fillStyle = '#f7f5ee'; c.beginPath(); c.arc(cx, cx, R + 20, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#1d1f22'; c.fillStyle = '#1d1f22';
    for (let k = 0; k < 100; k++) {
      const a = -Math.PI / 2 + k / 100 * Math.PI * 2, L = k % 10 === 0 ? 36 : k % 5 === 0 ? 24 : 14;
      c.lineWidth = k % 10 === 0 ? 5 : 2.5;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * R, cx + Math.sin(a) * R); c.lineTo(cx + Math.cos(a) * (R - L), cx + Math.sin(a) * (R - L)); c.stroke();
      if (k % 10 === 0) { c.font = '700 34px "Segoe UI", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(k), cx + Math.cos(a) * (R - 64), cx + Math.sin(a) * (R - 64)); }
    }
    c.font = '600 28px "Segoe UI", Arial, sans-serif'; c.fillText('0,01 mm', cx, cx + 120);
    c.lineWidth = 3; c.beginPath(); c.arc(cx, cx - 80, 42, 0, Math.PI * 2); c.stroke();
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k / 5 * Math.PI * 2; c.font = '600 20px "Segoe UI", Arial'; c.fillText(String(k), cx + Math.cos(a) * 30, cx - 80 + Math.sin(a) * 30); }
  });
}
function scaleTex() {
  return makeCanvasTexture(128, 1024, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d1f22'; c.font = '700 30px "Segoe UI", Arial, sans-serif';
    const px = h / 70;   // −20 … +50 mm
    for (let mm = -20; mm <= 50; mm++) {
      const y = h - (mm + 20) * px;
      const L = mm % 10 === 0 ? 60 : mm % 5 === 0 ? 40 : 22;
      c.fillRect(0, y - 1.5, L, 3);
      if (mm % 10 === 0) c.fillText(String(mm), 66, y + 11);
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 4.6, 9.0), target: new THREE.Vector3(0.2, 0.6, 0),
    fov: 34, minDistance: 2.5, maxDistance: 20, designAspect: 1.7, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  /* =================== rod apparatus =================== */
  const rodG = new THREE.Group();
  scene.add(rodG);
  const rail = mesh(new RoundedBoxGeometry(7.6, 0.14, 0.6, 3, 0.03), M.rail);
  rail.position.set(0, 0.07, 0);
  rodG.add(rail);
  [-3.6, 3.6].forEach(x => { const f = mesh(new THREE.BoxGeometry(0.2, 0.06, 1.0), M.dark); f.position.set(x, 0.03, 0); rodG.add(f); });
  const TY = 0.62, TR = 0.06;
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0xc7ced6, metalness: 0.85, roughness: 0.28 });
  const tube = new THREE.Group();
  const tubeBody = mesh(new THREE.CylinderGeometry(TR, TR, 6.6, 20), tubeMat);
  tubeBody.rotation.z = Math.PI / 2;
  tubeBody.position.x = -0.3;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.35, 0.35), new THREE.MeshBasicMaterial({ visible: false }));
  grip.position.x = -0.3;
  tube.add(tubeBody, grip);
  // hose nozzles near both ends
  [-3.45, 2.75].forEach(x => { const n = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 12), M.brass); n.position.set(x, 0.13, 0); tube.add(n); });
  tube.position.y = TY;
  rodG.add(tube);
  bench.pickable(tube, () => flat.nextMat(), { isEnabled: () => !locked('mat') });
  // roller supports
  [-1.6, 1.8].forEach(x => {
    const s = mesh(new THREE.BoxGeometry(0.16, TY - 0.14 - TR, 0.4), M.dark); s.position.set(x, 0.14 + (TY - 0.14 - TR) / 2 - 0.02, 0); rodG.add(s);
    const r = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.36, 14), M.steel); r.rotation.x = Math.PI / 2; r.position.set(x, TY - TR - 0.05, 0); rodG.add(r);
  });
  // clamp (fixed point)
  const clamp = new THREE.Group();
  const cBase = mesh(new RoundedBoxGeometry(0.34, TY + 0.15, 0.5, 2, 0.04), M.dark);
  cBase.position.y = 0.14 + (TY + 0.15) / 2 - 0.05;
  const screw = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 12), M.steel);
  screw.position.y = TY + 0.4;
  const wing = mesh(new THREE.BoxGeometry(0.3, 0.05, 0.06), M.steel);
  wing.position.y = TY + 0.66;
  clamp.add(cBase, screw, wing);
  rodG.add(clamp);
  bench.pickable(clamp, () => flat.nextL0(), { isEnabled: () => !locked('l0') });
  const clampLab = bench.label(clamp, { offset: new THREE.Vector3(0, 1.25, 0) });
  // dial gauge
  const gauge = new THREE.Group();
  const gBody = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.22, 40), M.steel);
  gBody.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.46, 48), new THREE.MeshStandardMaterial({ map: dialTex(), roughness: 0.6 }));
  face.position.z = 0.115;
  const needle = new THREE.Group();
  const nd = mesh(new THREE.BoxGeometry(0.022, 0.4, 0.01), new THREE.MeshStandardMaterial({ color: 0xc0392b }), { cast: false });
  nd.position.y = 0.17;
  needle.add(nd);
  needle.position.z = 0.125;
  const small = new THREE.Group();
  const sn = mesh(new THREE.BoxGeometry(0.014, 0.07, 0.01), new THREE.MeshStandardMaterial({ color: 0xc0392b }), { cast: false });
  sn.position.y = 0.03;
  small.add(sn);
  small.position.set(0, 0.144, 0.125);
  const stem = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 12), M.steel);
  stem.rotation.z = Math.PI / 2;
  stem.position.set(-0.6, -0.0, 0);
  const plunger = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 10), M.steel);
  plunger.rotation.z = Math.PI / 2;
  plunger.position.x = -0.9;   // touches the tube end; its real travel (≤ 1.2 mm) is far too small to see
  gauge.add(gBody, face, needle, small, stem, plunger);
  gauge.position.set(END + 1.05, TY, 0);
  const gStand = mesh(new THREE.BoxGeometry(0.3, TY - 0.08, 0.4), M.dark);
  gStand.position.set(END + 1.05, 0.14 + (TY - 0.5 - 0.14) / 2, 0);
  gStand.scale.y = 0.5;
  rodG.add(gauge, gStand);
  const gaugeLab = bench.label(gauge, { offset: new THREE.Vector3(0, 0.75, 0) });
  // thermostat bath with knob
  const bath = new THREE.Group();
  const bBody = mesh(new RoundedBoxGeometry(1.8, 1.2, 1.3, 4, 0.08), M.white);
  bBody.position.y = 0.6;
  const bLcd = lcd(0.95, 0.37);
  bLcd.mesh.position.set(-0.3, 0.86, 0.655);
  const bKnob = knob();
  bKnob.position.set(0.55, 0.86, 0.68);
  const lid = mesh(new THREE.BoxGeometry(1.5, 0.05, 1.0), M.dark);
  lid.position.y = 1.225;
  bath.add(bBody, bLcd.mesh, bKnob, lid);
  bath.position.set(-2.3, 0, -2.2);
  rodG.add(bath);
  const bathLab = bench.label(bath, { offset: new THREE.Vector3(0, 1.6, 0) });
  let t0 = 20, x0 = 0;
  bench.draggable(bKnob, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { t0 = flat.state.T; x0 = p.x; },
    onDrag: p => flat.setT(t0 + (p.x - x0) * 60),
    isEnabled: () => !locked('T') && flat.state.mode === 'rod'
  });
  // hoses: bath → left nozzle, right nozzle → bath
  const hoseMat = M.hose.clone();
  const hose = pts => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 70, 0.05, 8), hoseMat);
  rodG.add(hose([new THREE.Vector3(-2.7, 1.25, -2.2), new THREE.Vector3(-2.9, 1.6, -1.6), new THREE.Vector3(-3.45, 1.3, -0.3), new THREE.Vector3(-3.45, TY + 0.27, 0)]));
  rodG.add(hose([new THREE.Vector3(2.75, TY + 0.27, 0), new THREE.Vector3(2.75, 1.4, -0.4), new THREE.Vector3(0.5, 1.6, -2.0), new THREE.Vector3(-1.9, 1.35, -2.2), new THREE.Vector3(-1.9, 1.25, -2.2)]));

  /* =================== bimetal on a stand =================== */
  const biG = new THREE.Group();
  scene.add(biG);
  const SY = 1.6, SL = 20 * U, NSEG = 40;
  const stand = mesh(new RoundedBoxGeometry(0.5, SY + 0.3, 0.5, 2, 0.04), M.dark);
  stand.position.set(-1.25, (SY + 0.3) / 2, 0);
  const jaw = mesh(new RoundedBoxGeometry(0.4, 0.3, 0.4, 2, 0.04), M.steel);
  jaw.position.set(-0.98, SY, 0);
  biG.add(stand, jaw);
  const segs = [];
  for (let i = 0; i < NSEG; i++) {
    const seg = new THREE.Group();
    const fe = mesh(new THREE.BoxGeometry(SL / NSEG + 0.004, 0.03, 0.18), M.fe); fe.position.y = 0.015;
    const cu = mesh(new THREE.BoxGeometry(SL / NSEG + 0.004, 0.03, 0.18), M.cu); cu.position.y = -0.015;
    seg.add(fe, cu);
    biG.add(seg); segs.push(seg);
  }
  const biLab = bench.label(new THREE.Vector3(-0.2, SY + 0.35, 0), { offset: new THREE.Vector3(0, 0, 0) });
  // mm scale behind the tip
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.7 * 1.0), new THREE.MeshStandardMaterial({ map: scaleTex(), roughness: 0.7 }));
  // 70 mm span: −20…+50 mm → plane height 0.70 units (1 mm = 0.01 units)
  sc.position.set(-0.9 + SL + 0.05, SY - 0.2 + 0.35, -0.16);
  const scPost = mesh(new THREE.CylinderGeometry(0.02, 0.02, SY + 0.2, 10), M.steel);
  scPost.position.set(-0.9 + SL + 0.05, (SY + 0.2) / 2, -0.2);
  biG.add(sc, scPost);
  // Bunsen burner with knob, flame
  const burner = new THREE.Group();
  const bb = mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.12, 28), M.dark); bb.position.y = 0.06;
  const pipe = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.75, 16), M.brass); pipe.position.y = 0.48;
  const bKnob2 = knob(); bKnob2.position.set(0, 0.12, 0.38); bKnob2.scale.setScalar(0.7);
  burner.add(bb, pipe, bKnob2);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x5a8cff, transparent: true, opacity: 0.7, depthWrite: false });
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.5, 18, 1, true), flameMat);
  flame.position.y = 0.85 + 0.25;
  const flameIn = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.22, 14, 1, true), new THREE.MeshBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.8, depthWrite: false }));
  flameIn.position.y = 0.85 + 0.11;
  burner.add(flame, flameIn);
  burner.position.set(0.2, 0, 0.0);
  biG.add(burner);
  // cold spray can
  const can = new THREE.Group();
  const cb = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0x2c7fd0, roughness: 0.4 }));
  cb.position.y = 0.35;
  const nz = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 10), M.white); nz.position.y = 0.76;
  can.add(cb, nz);
  can.position.set(1.6, 0, 0.7);
  biG.add(can);
  bench.draggable(bKnob2, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { t0 = flat.state.T; x0 = p.x; },
    onDrag: p => flat.setT(t0 + (p.x - x0) * 100),
    isEnabled: () => !locked('T') && flat.state.mode === 'bimetal'
  });
  const stripMats = [M.cu, M.fe];

  // camera per experiment
  const VIEWS = {
    rod: { pos: new THREE.Vector3(0.4, 4.4, 8.8), target: new THREE.Vector3(0.3, 0.5, -0.3) },
    bimetal: { pos: new THREE.Vector3(0.6, 2.6, 5.2), target: new THREE.Vector3(0.1, 1.2, 0) }
  };
  let framed = null;
  function frame(force) {
    const key = flat.state.mode;
    if (framed === key && !force) return;
    framed = key;
    const v = VIEWS[key];
    const f = Math.max(1, 1.7 / bench.camera.aspect);
    bench.camera.position.copy(v.target).addScaledVector(v.pos.clone().sub(v.target), f);
    bench.controls.target.copy(v.target);
    bench.controls.update();
    bench.camera.updateMatrixWorld();
  }

  let lastT = '';
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    // gauge
    const frac = (r.dl * 100) % 100 / 100;
    needle.rotation.z = -frac * Math.PI * 2;
    small.rotation.z = -Math.floor(r.dl + 1e-9) / 5 * Math.PI * 2;
    const t = `${st.T}`;
    if (t !== lastT) {
      lastT = t;
      const c = bLcd.c.getContext('2d');
      c.fillStyle = '#0d0f0e'; c.fillRect(0, 0, 512, 200);
      c.fillStyle = '#ff9a5d'; c.textBaseline = 'middle';
      c.font = 'bold 120px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.fillText(String(st.mode === 'rod' ? st.T : 20), 360, 104);
      c.font = '600 60px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('°C', 380, 110);
      bLcd.tex.needsUpdate = true;
      const k = Math.max(0, Math.min(1, (st.T - 20) / 80));
      hoseMat.color.setRGB(0.23 + 0.55 * k, 0.44 - 0.2 * k, 0.69 - 0.5 * k);
      bKnob.rotation.z = -((st.T - 20) / 80) * Math.PI * 1.5 + Math.PI * 0.75;
      bKnob2.rotation.z = -((st.T + 20) / 220) * Math.PI * 1.5 + Math.PI * 0.75;
    }
    // bimetal: arc with tip deflection d (mm → units 0.01), copper below → bends up when warm
    const d = r.d * 0.01;
    const kap = 2 * d / (SL * SL);            // curvature (small deflection)
    for (let i = 0; i < NSEG; i++) {
      const s = (i + 0.5) / NSEG * SL;
      const y = kap * s * s / 2, slope = kap * s;
      segs[i].position.set(-0.9 + s, SY + y, 0);
      segs[i].rotation.z = Math.atan(slope);
    }
    const heat = Math.max(0, (st.T - 20) / 180);
    flame.visible = flameIn.visible = st.mode === 'bimetal' && st.T > 25;
    flame.scale.set(1, 0.4 + heat * 1.4, 1); flame.position.y = 0.85 + 0.25 * (0.4 + heat * 1.4);
    can.visible = st.T < 20 && st.mode === 'bimetal';
    const frost = Math.max(0, (20 - st.T) / 40);
    stripMats.forEach(m => m.emissive && m.emissive.setRGB(0.25 * frost, 0.32 * frost, 0.4 * frost));
  });

  function sync() {
    const st = flat.state, r = st.res;
    frame();
    setOn(rodG, st.mode === 'rod');
    setOn(biG, st.mode === 'bimetal');
    tubeMat.color.setHex(TUBE_COLOR[st.mat]);
    clamp.position.x = END - st.l0 * 100 * U;
    const isRod = st.mode === 'rod';
    [clampLab, gaugeLab, bathLab].forEach(l => l.show(isRod));
    biLab.show(!isRod);
    clampLab.text = `${T(STR.fixed)} · l₀ = ${I18N.num(st.l0 * 100, 0)} cm`;
    gaugeLab.text = `${T(STR.gauge)}: ${I18N.num(r.dlShown, 2)} mm`;
    bathLab.text = `${T(STR.thermo)}: ${I18N.num(st.T, 0)} °C`;
    biLab.text = `${T(STR.strip)}: ${I18N.num(st.T, 0)} °C · ${I18N.num(r.dShown, 1)} mm`;
  }
  return { sync, bench, frame };
}

window.Sims = window.Sims || {};
window.Sims.expand3d = function (init) {
  const flat = window.Sims.expand(init);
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
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.frame(true) });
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
