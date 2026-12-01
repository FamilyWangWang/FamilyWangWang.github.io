/* Elektrik – 3D bench for fields and induction (ES module). Physics, 2D views and controls from sims/emlab.js.
   tube: fine-beam tube (glass bulb with a glowing electron beam) between two Helmholtz coils, dark room
         (1 cm = 0.06 units: coil radius 15 cm = 0.9).
   ramp: long field coil (acrylic tube with copper windings) with the induction coil inside, function generator and
         an oscilloscope whose screen shows the 2D view.
   ring: Thomson's jumping ring on a coil with an iron core; click the switch on the power supply.
   lc  : capacitor, coil with iron core and an oscilloscope; capacitor and coil glow with their share of the energy
         (slow motion 1 : 100).
   Registers window.Sims.emlab3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  ring:  { de: 'Schalter am Netzgerät anklicken · sonst ziehen: drehen', zh: '点击电源上的开关 · 拖动其他地方：旋转视角', en: 'Click the switch on the power supply · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: {
    tube: { de: 'Fadenstrahlrohr von vorn', zh: '细电子束管正视图', en: 'Fine-beam tube from the front' },
    ramp: { de: 'Oszilloskop', zh: '示波器', en: 'Oscilloscope' },
    ring: { de: 'Schnittbild', zh: '剖面图', en: 'Cross-section' },
    lc:   { de: 'Oszilloskop: U (blau) und I (gelb)', zh: '示波器：U（蓝）和 I（黄）', en: 'Oscilloscope: U (blue) and I (yellow)' }
  },
  gen:   { de: 'Funktionsgenerator', zh: '函数发生器', en: 'Function generator' },
  ps:    { de: 'Netzgerät', zh: '电源', en: 'Power supply' },
  closed:{ de: 'Alu-Ring, geschlossen', zh: '铝环（闭合）', en: 'aluminium ring, closed' },
  slit:  { de: 'Alu-Ring, geschlitzt', zh: '铝环（开口）', en: 'aluminium ring, slit' }
};
const CY = 1.0, SU = 0.06;

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
function box(w, h, d, mat, r = 0.03) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc4cad1, metalness: 0.8, roughness: 0.3 }),
  iron: new THREE.MeshStandardMaterial({ color: 0x7d8790, metalness: 0.6, roughness: 0.45 }),
  alu: new THREE.MeshStandardMaterial({ color: 0xdfe3e7, metalness: 0.7, roughness: 0.3 }),
  copper: new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.7, roughness: 0.35 }),
  copperDark: new THREE.MeshStandardMaterial({ color: 0x8a4f22, metalness: 0.6, roughness: 0.4 }),
  coilBody: new THREE.MeshStandardMaterial({ color: 0x1f2328, roughness: 0.6 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  acryl: new THREE.MeshPhysicalMaterial({ color: 0xf4f8ff, transparent: true, opacity: 0.25, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }),
  beam: new THREE.MeshBasicMaterial({ color: 0x6f8dff, toneMapped: false }),
  halo: new THREE.MeshBasicMaterial({ color: 0x4060ff, transparent: true, opacity: 0.25, toneMapped: false, depthWrite: false }),
  cloth: new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.95 }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  cable: new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.6 }),
  board: new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.6 }),
  capBox: new THREE.MeshStandardMaterial({ color: 0x3e6fb0, roughness: 0.5, emissive: 0x2a7bff, emissiveIntensity: 0 }),
  lcCoil: new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.6, roughness: 0.4, emissive: 0xffb040, emissiveIntensity: 0 })
};
function cable(group, pts, mat = M.cable) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  const m = mesh(new THREE.TubeGeometry(curve, 40, 0.014, 6, false), mat, { receive: false });
  group.add(m);
  return m;
}
function screenFor(group, tex, w, h, pos, rotY = 0) {
  const body = box(w + 0.16, h + 0.2, 0.3, M.dark, 0.03);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  scr.position.z = 0.152;
  const g = new THREE.Group(); g.add(body, scr); g.position.set(...pos); g.rotation.y = rotY;
  group.add(g);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 2.3, 4.6), target: new THREE.Vector3(0, 0.7, 0),
    fov: 36, minDistance: 2, maxDistance: 12, designAspect: 1.5, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const roomBg = scene.background, darkBg = new THREE.Color(0x111418);
  const G = { tube: new THREE.Group(), ramp: new THREE.Group(), ring: new THREE.Group(), lc: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const scopeTex = new THREE.CanvasTexture(flat.canvas); scopeTex.colorSpace = THREE.SRGBColorSpace;

  /* ---------- tube ---------- */
  const hcoils = [-1, 1].map(s => {
    const t = mesh(new THREE.TorusGeometry(15 * SU, 0.07, 16, 64), M.coilBody); t.position.set(0, CY, s * 7.5 * SU);
    const w = mesh(new THREE.TorusGeometry(15 * SU, 0.05, 12, 64), M.copper); w.position.set(0, CY, s * 7.5 * SU + s * 0.03);
    G.tube.add(t, w);
    return t;
  });
  const tbase = box(2.2, 0.08, 1.0, M.dark, 0.02); tbase.position.set(0, 0.04, 0);
  const posts = [-1, 1].map(s => { const p = mesh(new THREE.CylinderGeometry(0.035, 0.035, CY - 15 * SU, 10), M.dark); p.position.set(0, (CY - 15 * SU) / 2 + 0.05, s * 7.5 * SU); return p; });
  const bulb = mesh(new THREE.SphereGeometry(8 * SU, 40, 28), M.glass, { cast: false }); bulb.position.set(0, CY, 0);
  const bneck = mesh(new THREE.CylinderGeometry(0.06, 0.09, CY - 8 * SU - 0.05, 16), M.glass, { cast: false }); bneck.position.set(0, (CY - 8 * SU) / 2 + 0.05, 0);
  const gun = mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.2 * SU, 14), M.steel); gun.rotation.z = Math.PI / 2; gun.position.set(-1.1 * SU, CY + flat.Y0 * SU, 0);
  const ladder = mesh(new THREE.CylinderGeometry(0.006, 0.006, 10.6 * SU, 6), M.steel); ladder.position.set(0, CY + (flat.Y0 + 5.3) * SU, -0.02);
  const markMat = flat.MARKS.map(() => new THREE.MeshBasicMaterial({ color: 0x9aa4ad, toneMapped: false }));
  const marks = flat.MARKS.map((mk, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.012, 0.02), markMat[i]); m.position.set(0, CY + (flat.Y0 + mk) * SU, -0.02); return m; });
  const beam = new THREE.Mesh(new THREE.BufferGeometry(), M.beam);
  const halo = new THREE.Mesh(new THREE.BufferGeometry(), M.halo);
  // dark cloth behind and under the tube, as in a darkened room
  const backdrop = mesh(new THREE.PlaneGeometry(5, 3.2), M.cloth, { cast: false }); backdrop.position.set(0, 1.6, -1.3);
  const tcloth = mesh(new THREE.PlaneGeometry(5, 2.6), M.cloth, { cast: false }); tcloth.rotation.x = -Math.PI / 2; tcloth.position.set(0, 0.003, 0);
  const glowLight = new THREE.PointLight(0x6a90ff, 0.4, 1.2); glowLight.position.set(0, CY, 0.2);
  G.tube.add(backdrop, tcloth, tbase, ...posts, bulb, bneck, gun, ladder, ...marks, beam, halo, glowLight);
  const hcLab = bench.label(hcoils[1], { offset: new THREE.Vector3(1.0, 0.9, 0) });
  let beamKey = '';

  /* ---------- ramp ---------- */
  const FL = 2.4, FR = 0.3, FY = 0.6;
  const ftube = mesh(new THREE.CylinderGeometry(FR, FR, FL, 40, 1, true), M.acryl, { cast: false }); ftube.rotation.z = Math.PI / 2; ftube.position.set(-0.3, FY, 0);
  G.ramp.add(ftube);
  for (let i = 0; i < 60; i++) { const w = mesh(new THREE.TorusGeometry(FR + 0.01, 0.012, 6, 40), M.copper, { cast: false }); w.rotation.y = Math.PI / 2; w.position.set(-0.3 - FL / 2 + 0.04 + i * (FL - 0.08) / 59, FY, 0); G.ramp.add(w); }
  [-1, 1].forEach(s => { const sd = box(0.12, FY - FR + 0.05, 0.5, M.dark, 0.02); sd.position.set(-0.3 + s * (FL / 2 - 0.15), (FY - FR + 0.05) / 2, 0); G.ramp.add(sd); });
  const icoil = mesh(new THREE.CylinderGeometry(1, 1, 0.3, 32), M.copperDark); icoil.rotation.z = Math.PI / 2; icoil.position.set(-0.3, FY, 0);
  const icore = mesh(new THREE.CylinderGeometry(1, 1, 0.32, 24), M.coilBody); icore.rotation.z = Math.PI / 2; icore.position.copy(icoil.position);
  G.ramp.add(icoil, icore);
  const fgen = box(0.9, 0.4, 0.6, M.case); fgen.position.set(-1.8, 0.2, -1.0);
  const scopeR = screenFor(G.ramp, scopeTex, 1.2, 0.9, [1.65, 0.75, -0.9], -0.45);
  const scopeFoot = box(0.6, 0.3, 0.4, M.dark, 0.02); scopeFoot.position.set(1.65, 0.15, -0.9); scopeFoot.rotation.y = -0.45;
  G.ramp.add(fgen, scopeFoot);
  cable(G.ramp, [[-1.5, 0.25, -0.69], [-1.5, 0.3, -0.2], [-1.5, FY, 0]], M.red);
  cable(G.ramp, [[-0.3, FY + 0.02, 0.05], [-0.1, FY + FR + 0.1, 0.2], [0.8, 0.3, 0.1], [1.4, 0.3, -0.6]]);
  const genLab = bench.label(fgen, { offset: new THREE.Vector3(0, 0.4, 0) });
  const icLab = bench.label(icoil, { offset: new THREE.Vector3(0, FR + 0.25, 0) });

  /* ---------- ring ---------- */
  const RS = 0.04;   // units per cm
  const coilR = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.42, 40), M.copper); coilR.position.set(0, 0.21, 0);
  const coilCap = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.03, 40), M.coilBody); coilCap.position.set(0, 0.435, 0);
  const core = mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.7, 24), M.iron); core.position.set(0, 0.85, 0);
  const ringClosed = mesh(new THREE.TorusGeometry(0.16, 0.035, 14, 48), M.alu);
  const ringSlit = mesh(new THREE.TorusGeometry(0.16, 0.035, 14, 48, 2 * Math.PI - 0.3), M.alu);
  [ringClosed, ringSlit].forEach(r => { r.rotation.x = Math.PI / 2; });
  const ps = box(0.9, 0.42, 0.55, M.case); ps.position.set(1.4, 0.21, 0.2);
  const swBase = box(0.18, 0.06, 0.12, M.dark, 0.01); swBase.position.set(1.4, 0.45, 0.3);
  const lever = mesh(new THREE.BoxGeometry(0.04, 0.12, 0.04), M.red); lever.position.set(1.4, 0.5, 0.3);
  const swGrip = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.35, 0.4), new THREE.MeshBasicMaterial({ visible: false })); swGrip.position.set(1.4, 0.48, 0.3);
  G.ring.add(coilR, coilCap, core, ringClosed, ringSlit, ps, swBase, lever, swGrip);
  cable(G.ring, [[1.0, 0.2, 0.3], [0.6, 0.05, 0.4], [0.3, 0.1, 0.2]], M.red);
  cable(G.ring, [[1.0, 0.25, 0.1], [0.6, 0.05, -0.2], [0.3, 0.1, -0.15]]);
  bench.pickable(swGrip, () => flat.toggle(), { isEnabled: () => flat.state.mode === 'ring' && !locked('switch') });
  const psLab = bench.label(ps, { offset: new THREE.Vector3(0, 0.55, 0) });
  const ringLab = bench.label(ringClosed, { offset: new THREE.Vector3(-0.45, 0.1, 0) });

  /* ---------- lc ---------- */
  const lboard = box(2.2, 0.05, 1.0, M.board, 0.01); lboard.position.set(-0.4, 0.025, 0.3);
  const capB = box(0.5, 0.4, 0.3, M.capBox, 0.03); capB.position.set(-1.1, 0.25, 0.3);
  const ucore = new THREE.Group();
  const uA = mesh(new THREE.BoxGeometry(0.12, 0.5, 0.12), M.iron); uA.position.set(-0.15, 0.3, 0);
  const uB = mesh(new THREE.BoxGeometry(0.12, 0.5, 0.12), M.iron); uB.position.set(0.15, 0.3, 0);
  const uC = mesh(new THREE.BoxGeometry(0.42, 0.1, 0.12), M.iron); uC.position.set(0, 0.1, 0);
  const uD = mesh(new THREE.BoxGeometry(0.42, 0.1, 0.12), M.iron); uD.position.set(0, 0.6, 0);
  const lcoil = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.32, 28), M.lcCoil); lcoil.position.set(-0.15, 0.32, 0);
  ucore.add(uA, uB, uC, uD, lcoil); ucore.position.set(0.1, 0.05, 0.3);
  G.lc.add(lboard, capB, ucore);
  cable(G.lc, [[-0.85, 0.3, 0.3], [-0.5, 0.2, 0.45], [-0.2, 0.37, 0.4]], M.red);
  cable(G.lc, [[-0.85, 0.2, 0.2], [-0.5, 0.08, 0.1], [-0.05, 0.25, 0.2]]);
  const scopeL = screenFor(G.lc, scopeTex, 1.3, 0.97, [1.35, 0.75, -0.5], -0.4);
  const scopeLFoot = box(0.6, 0.28, 0.4, M.dark, 0.02); scopeLFoot.position.set(1.35, 0.14, -0.5); scopeLFoot.rotation.y = -0.4;
  G.lc.add(scopeLFoot);
  cable(G.lc, [[-0.85, 0.45, 0.3], [0.2, 0.9, 0.0], [1.0, 0.4, -0.4]]);
  const capLab = bench.label(capB, { offset: new THREE.Vector3(0, 0.35, 0) });
  const coilLab = bench.label(lcoil, { offset: new THREE.Vector3(0, 0.5, 0) });

  bench.onFrame(() => {
    const st = flat.state, m = st.mode;
    if (m === 'ring') {
      const y = 0.45 + 0.035 + st.h * 100 * RS;
      ringClosed.position.set(0, y, 0); ringSlit.position.set(0, y, 0);
      lever.rotation.x = st.on ? -0.6 : 0.6;
    } else if (m === 'lc') {
      const ts = st.tl % 0.1, p = flat.lcPar(), iMax = p.C * 10 * p.w0;
      const u = flat.lcU(ts) / 10, i = flat.lcI(ts) / iMax;
      M.capBox.emissiveIntensity = 1.2 * u * u; M.lcCoil.emissiveIntensity = 1.0 * i * i;
      scopeTex.needsUpdate = true;
    } else if (m === 'ramp') scopeTex.needsUpdate = false;
  });

  const allLabels = { tube: [hcLab], ramp: [genLab, icLab], ring: [psLab, ringLab], lc: [capLab, coilLab] };
  function sync() {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    Object.keys(allLabels).forEach(k => allLabels[k].forEach(l => l.show(k === m)));
    scene.background = m === 'tube' ? darkBg : roomBg;
    if (m === 'tube') {
      const key = st.U + '|' + st.I;
      if (key !== beamKey) {
        beamKey = key;
        const bp = flat.beamPath();
        const pts = bp.pts.map(([x, y]) => new THREE.Vector3(x * SU, CY + y * SU, 0));
        beam.geometry.dispose(); halo.geometry.dispose();
        const curve = pts.length > 1 ? new THREE.CatmullRomCurve3(pts) : null;
        beam.geometry = curve ? new THREE.TubeGeometry(curve, Math.max(20, pts.length), 0.008, 8, false) : new THREE.BufferGeometry();
        halo.geometry = curve ? new THREE.TubeGeometry(curve, Math.max(20, pts.length), 0.022, 8, false) : new THREE.BufferGeometry();
        flat.MARKS.forEach((mk, i) => { markMat[i].color.set(isFinite(r.d) && !bp.hit && Math.abs(r.d - mk) < 0.15 ? 0xa8f0ff : 0x9aa4ad); });
      }
      hcLab.text = `I = ${I18N.num(st.I, 2)} A  ·  B = ${I18N.num(r.B * 1000, 3)} mT`;
    } else if (m === 'ramp') {
      const rad = Math.sqrt(st.A / Math.PI) * 0.1;
      icoil.scale.set(rad, 1, rad); icore.scale.set(rad * 0.8, 1, rad * 0.8);
      genLab.text = T(STR.gen); icLab.text = `N = ${st.N}, A = ${st.A} cm²`;
      scopeTex.needsUpdate = true;
    } else if (m === 'ring') {
      ringClosed.visible = st.ring === 'closed'; ringSlit.visible = st.ring === 'slit';
      psLab.text = `${T(STR.ps)}: ${st.src === 'dc' ? 'DC' : 'AC'}`;
      ringLab.text = T(st.ring === 'closed' ? STR.closed : STR.slit);
    } else {
      capLab.text = `C = ${st.C} µF`; coilLab.text = `L = ${I18N.num(st.L, 2)} H`;
      scopeTex.needsUpdate = true;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.emlab3d = function (init) {
  const flat = window.Sims.emlab(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { const m = flat.state.mode; hint.textContent = T(m === 'ring' ? STR.ring : STR.view); schemTitle.textContent = T(STR.schem[m]); };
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
