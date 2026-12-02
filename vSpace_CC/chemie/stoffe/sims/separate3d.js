/* Stoffe und Teilchen – Trennverfahren in 3D (ES module). Logic, controls and flow chart from separate.js.
   Four stations from left to right: beaker with the mixture; funnel with filter paper on an Erlenmeyer flask; evaporating
   dish on a tripod over a burner; distillation (round flask over a burner, delivery tube into a test tube standing in
   cold water). Liquids move between the stations as the actions run (state.t). Registers window.Sims.separate3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Trennungsgang', zh: '分离步骤', en: 'Separation steps' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const steel = new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 });
const XA = -0.5, XB = -0.17, XC = 0.17, XD = 0.5;
const ease = u => u * u * (3 - 2 * u);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 0.6, 1.2), target: V3(0, 0.18, 0),
    fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const liqMat = () => new THREE.MeshStandardMaterial({ color: 0xa9cdea, transparent: true, opacity: 0.6, roughness: 0.1, depthWrite: false });
  const sandMat = new THREE.MeshStandardMaterial({ color: 0xc2a06a, roughness: 0.95 });
  const saltMat = new THREE.MeshStandardMaterial({ color: 0xfafaf7, roughness: 0.6 });
  // A: beaker
  scene.add(mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.18, 32, 1, true), glass).translateX(XA).translateY(0.09));
  const sandA = mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.025, 32), sandMat); sandA.position.set(XA, 0.013, 0); scene.add(sandA);
  const grains = []; for (let k = 0; k < 40; k++) { const g = mesh(new THREE.BoxGeometry(0.007, 0.007, 0.007), saltMat); const a = k * 2.4, r = 0.065 * Math.sqrt((k + 0.5) / 40); g.position.set(XA + Math.cos(a) * r, 0.03, Math.sin(a) * r); g.rotation.set(k, k * 1.3, 0); scene.add(g); grains.push(g); }
  const liqA = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.078, 1, 32), liqMat()); scene.add(liqA);
  // B: filter
  const FL = [[0, 0], [0.075, 0], [0.08, 0.006], [0.035, 0.13], [0.022, 0.15], [0.022, 0.18]];
  scene.add(mesh(new THREE.LatheGeometry(FL.map(([a, b]) => new THREE.Vector2(a, b)), 32), glass).translateX(XB));
  const funnel = mesh(new THREE.CylinderGeometry(0.075, 0.008, 0.11, 32, 1, true), glass); funnel.position.set(XB, 0.25, 0); scene.add(funnel);
  scene.add(mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 10, 1, true), glass).translateX(XB).translateY(0.17));
  const paper = mesh(new THREE.CylinderGeometry(0.068, 0.006, 0.1, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.9, side: THREE.DoubleSide })); paper.position.set(XB, 0.255, 0); scene.add(paper);
  const sandB = mesh(new THREE.CylinderGeometry(0.035, 0.006, 0.05, 24), sandMat); sandB.position.set(XB, 0.232, 0); scene.add(sandB);
  const liqB = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1, 32), liqMat()); scene.add(liqB);
  // C: evaporation
  [0, 1, 2].forEach(k => { const a = k * 2 * Math.PI / 3, leg = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.24, 8), steel); leg.position.set(XC + Math.cos(a) * 0.07, 0.12, Math.sin(a) * 0.07); scene.add(leg); });
  const ring = mesh(new THREE.TorusGeometry(0.07, 0.005, 8, 32), steel); ring.rotation.x = Math.PI / 2; ring.position.set(XC, 0.24, 0); scene.add(ring);
  const dish = mesh(new THREE.SphereGeometry(0.075, 32, 10, 0, Math.PI * 2, Math.PI * 0.6, Math.PI * 0.4), new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.4, side: THREE.DoubleSide })); dish.position.set(XC, 0.31, 0); scene.add(dish);
  const liqC = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.012, 32), liqMat()); liqC.position.set(XC, 0.25, 0); scene.add(liqC);
  const crystals = []; for (let k = 0; k < 18; k++) { const c = mesh(new THREE.BoxGeometry(0.008, 0.008, 0.008), saltMat); const a = k * 2.1, r = 0.035 * Math.sqrt((k + 0.5) / 18); c.position.set(XC + Math.cos(a) * r, 0.243, Math.sin(a) * r); c.rotation.set(k, k, 0); scene.add(c); crystals.push(c); }
  // D: distillation
  const flask = mesh(new THREE.SphereGeometry(0.06, 24, 16), glass); flask.position.set(XD - 0.05, 0.25, 0); scene.add(flask);
  scene.add(mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.31, 6), steel).translateX(XD - 0.05 + 0.05).translateY(0.155).translateZ(-0.06));
  const neck = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.07, 12, 1, true), glass); neck.position.set(XD - 0.05, 0.33, 0); scene.add(neck);
  const tubePts = [V3(XD - 0.05, 0.36, 0), V3(XD - 0.03, 0.38, 0), V3(XD + 0.12, 0.3, 0), V3(XD + 0.15, 0.14, 0)];
  scene.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tubePts), 24, 0.005, 8, false), glass));
  const cold = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 24, 1, true), glass); cold.position.set(XD + 0.15, 0.06, 0); scene.add(cold);
  const coldW = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.09, 24), new THREE.MeshStandardMaterial({ color: 0xbfe0f5, transparent: true, opacity: 0.45, depthWrite: false })); coldW.position.set(XD + 0.15, 0.047, 0); scene.add(coldW);
  const tt = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.16, 16, 1, true), glass); tt.position.set(XD + 0.15, 0.1, 0); scene.add(tt);
  const liqD = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), liqMat()); liqD.position.set(XD - 0.05, 0.25, 0); scene.add(liqD);
  const saltD = mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.006, 16), saltMat); saltD.position.set(XD - 0.05, 0.198, 0); scene.add(saltD);
  const dist = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 12), new THREE.MeshStandardMaterial({ color: 0xe6f2fb, transparent: true, opacity: 0.7, depthWrite: false })); scene.add(dist);
  // burners (flames only while heating)
  const burner = x => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.015, 16), new THREE.MeshStandardMaterial({ color: 0x2b2f34 })).translateY(0.008)); g.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 10), steel).translateY(0.06)); const f = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.07, 14), new THREE.MeshBasicMaterial({ color: 0x5f8fff, transparent: true, opacity: 0.6, depthWrite: false })); f.position.y = 0.145; g.add(f); g.position.x = x; scene.add(g); return f; };
  const flameC = burner(XC), flameD = burner(XD - 0.05);
  const steam = []; for (let k = 0; k < 10; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })); s.userData.ph = k / 10; scene.add(s); steam.push(s); }

  const setH = (m, x, y0, h) => { m.visible = h > 0.002; m.scale.y = Math.max(0.001, h); m.position.set(x, y0 + h / 2, 0); };
  function sync() {}
  bench.onFrame(() => {
    const st = flat.state, a = st.act, u = a ? ease(st.t) : 0, s = st.stage, now = performance.now() / 1000;
    // A
    const inA = s === 0 ? (a === 'water' ? u : 0) : s === 1 ? (a === 'filter' ? 1 - u : 1) : 0;
    setH(liqA, XA, 0.002, 0.13 * inA);
    grains.forEach((g, i) => { g.visible = s === 0 && !(a === 'water' && u > (i + 1) / 40); });
    sandA.visible = s <= 1 && !(a === 'filter' && u > 0.8);
    // B
    const inB = s === 1 && a === 'filter' ? u : s === 2 ? (a === 'evap' || a === 'distill' ? 1 - u : 1) : 0;
    setH(liqB, XB, 0.004, 0.08 * inB);
    sandB.visible = s >= 2 || (a === 'filter' && u > 0.5);
    // C
    const inC = a === 'evap' ? (u < 0.25 ? u / 0.25 : 1 - (u - 0.25) / 0.75) : 0;
    liqC.visible = inC > 0.02; liqC.scale.set(0.4 + 0.6 * inC, Math.max(0.05, inC), 0.4 + 0.6 * inC);
    crystals.forEach((c, i) => { c.visible = s === 3 || (a === 'evap' && u > 0.4 + 0.5 * i / 18); });
    flameC.visible = a === 'evap';
    // D
    const inD = a === 'distill' ? (u < 0.2 ? u / 0.2 : 1 - (u - 0.2) / 0.8) : 0;
    liqD.visible = inD > 0.02; liqD.scale.set(1, Math.max(0.05, inD), 1);
    saltD.visible = s === 4 || (a === 'distill' && u > 0.6);
    const dh = s === 4 ? 0.07 : a === 'distill' ? 0.07 * Math.max(0, (u - 0.2) / 0.8) : 0;
    dist.visible = dh > 0.002; dist.scale.y = Math.max(0.001, dh); dist.position.set(XD + 0.15, 0.022 + dh / 2, 0);
    flameD.visible = a === 'distill';
    // steam
    steam.forEach(sm => {
      const on = (a === 'evap' && u > 0.25 && u < 0.98) || (a === 'distill' && u > 0.2 && u < 0.98), p = (sm.userData.ph + now * 0.5) % 1;
      sm.visible = on && a === 'evap';
      if (sm.visible) { sm.position.set(XC + Math.sin(p * 9 + sm.userData.ph * 20) * 0.02, 0.27 + p * 0.25, 0); sm.material.opacity = 0.35 * (1 - p); }
    });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.separate3d = function (init) {
  const flat = window.Sims.separate(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem); };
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
      const foot = el('div', { class: 'stage-foot' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    finish() { flat.finish(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
