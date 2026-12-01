/* Chemische Reaktionen – Kennzeichen einer Reaktion in 3D (ES module). Logic, controls and journal from signs.js.
   A Bunsen burner (flame only while heating) on a mat. wax: porcelain dish on a tripod with gauze; fes: test tube held
   at an angle, contents glow from the bottom up and turn black; mg: ribbon held by tongs into the flame, white flash
   and a white crumbly remnant; cu: copper sheet held by tongs, darkens from the middle. A bar magnet can be held
   next to the iron/sulfur sample. Registers window.Sims.signs3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Protokoll', zh: '实验记录', en: 'Lab journal' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const FY = 0.33; // top of the burner tube
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const steel = new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 });
const dark = new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 });
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const lerpC = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, t)));

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.42, 0.72, 1.2), target: V3(0.04, 0.4, 0),
    fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // burner
  const mat = mesh(new RoundedBoxGeometry(0.5, 0.012, 0.4, 2, 0.004), new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.9 })); mat.position.y = 0.006;
  const foot = mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.025, 24), dark); foot.position.y = 0.025;
  const tube = mesh(new THREE.CylinderGeometry(0.016, 0.016, FY - 0.04, 16), steel); tube.position.y = 0.04 + (FY - 0.04) / 2;
  const hose = mesh(new THREE.TorusGeometry(0.12, 0.008, 8, 24, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.5 })); hose.position.set(0.12, 0.04, 0); hose.rotation.y = Math.PI / 2;
  scene.add(mat, foot, tube, hose);
  const flame = new THREE.Group(); flame.position.y = FY; scene.add(flame);
  const fo = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.16, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x7fa8ff, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide })); fo.position.y = 0.08;
  const fi = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.06, 16), new THREE.MeshBasicMaterial({ color: 0x2f5fd6, transparent: true, opacity: 0.7, depthWrite: false })); fi.position.y = 0.03;
  flame.add(fo, fi);
  const light = new THREE.PointLight(0xffffff, 0, 2.5); light.position.y = FY + 0.12; scene.add(light);
  const flash = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); scene.add(flash);
  // experiments
  const G = { wax: new THREE.Group(), fes: new THREE.Group(), mg: new THREE.Group(), cu: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const tongs = () => { const g = new THREE.Group(); [-1, 1].forEach(s => { const r = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.36, 8), steel); r.rotation.z = Math.PI / 2; r.position.set(0.24, 0, s * 0.008); g.add(r); }); return g; };
  // wax on a tripod
  [0, 1, 2].forEach(k => { const a = k * 2 * Math.PI / 3, leg = mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.48, 8), steel); leg.position.set(Math.cos(a) * 0.1, 0.24, Math.sin(a) * 0.1); G.wax.add(leg); });
  const ring = mesh(new THREE.TorusGeometry(0.1, 0.006, 8, 32), steel); ring.rotation.x = Math.PI / 2; ring.position.y = 0.48; G.wax.add(ring);
  const gauze = mesh(new THREE.BoxGeometry(0.22, 0.004, 0.22), new THREE.MeshStandardMaterial({ color: 0x8a8f95, roughness: 0.7, metalness: 0.4 })); gauze.position.y = 0.485; G.wax.add(gauze);
  const dish = mesh(new THREE.CylinderGeometry(0.075, 0.05, 0.035, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.4, side: THREE.DoubleSide })); dish.position.y = 0.505; G.wax.add(dish);
  const waxMat = new THREE.MeshStandardMaterial({ color: 0xf8f6ef, roughness: 0.6, transparent: true, opacity: 1 });
  const wax = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 24), waxMat); wax.position.y = 0.505; G.wax.add(wax);
  // iron + sulfur in a test tube
  const tt = new THREE.Group(); tt.position.set(0, FY + 0.12, 0); tt.rotation.z = -0.55; G.fes.add(tt);
  tt.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.24, 20, 1, true), glass).translateY(0.1));
  const fill = []; for (let k = 0; k < 6; k++) { const m = mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.012, 16), new THREE.MeshStandardMaterial({ color: 0xa89a4e, roughness: 0.8 })); m.position.y = -0.012 + k * 0.012; tt.add(m); fill.push(m); }
  const ttHold = tongs(); ttHold.rotation.z = 0.55; ttHold.position.set(0.02, 0.12, 0); tt.add(ttHold);
  const magnet = new THREE.Group(); [[0xc0392b, 0], [0x7f8c8d, 0.06]].forEach(([c, x]) => { const m = mesh(new THREE.BoxGeometry(0.06, 0.025, 0.025), new THREE.MeshStandardMaterial({ color: c, roughness: 0.4 })); m.position.x = x; magnet.add(m); });
  magnet.position.set(-0.2, FY + 0.12, 0.05); G.fes.add(magnet);
  const chips = []; for (let k = 0; k < 8; k++) { const c = mesh(new THREE.BoxGeometry(0.006, 0.006, 0.006), dark); c.visible = false; G.fes.add(c); chips.push(c); }
  // magnesium ribbon
  const mgHold = tongs(); mgHold.position.set(0, FY + 0.1, 0); G.mg.add(mgHold);
  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xc9ccd1, metalness: 0.7, roughness: 0.35 });
  const ribbon = mesh(new THREE.BoxGeometry(0.16, 0.004, 0.012), ribbonMat); ribbon.position.set(0.0, FY + 0.1, 0); G.mg.add(ribbon);
  // copper sheet
  const cuHold = tongs(); cuHold.position.set(0, FY + 0.1, 0); G.cu.add(cuHold);
  const sheetMat = new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.8, roughness: 0.3 });
  const sheet = mesh(new THREE.BoxGeometry(0.16, 0.004, 0.1), sheetMat); sheet.position.set(0.02, FY + 0.1, 0); G.cu.add(sheet);

  function sync() {
    const st = flat.state;
    Object.entries(G).forEach(([k, g]) => { g.visible = k === st.exp; });
  }
  bench.onFrame(() => {
    const st = flat.state, t = st.t, heating = st.target === 1, now = performance.now() / 1000, e = st.exp;
    flame.visible = heating && (e !== 'fes' || t < 0.3); // iron + sulfur: the flame is taken away, the glow runs on by itself
    flame.scale.set(1, 1 + 0.06 * Math.sin(now * 23), 1);
    light.intensity = 0; flash.material.opacity = 0;
    if (e === 'wax') {
      const melt = t;
      wax.scale.set(1 + 0.9 * melt, 1 - 0.75 * melt, 1 + 0.9 * melt); wax.position.y = 0.505 - 0.008 * melt;
      waxMat.opacity = 1 - 0.55 * melt; waxMat.color.copy(lerpC(0xf8f6ef, 0xe9e2c0, melt));
    }
    if (e === 'fes') {
      const front = st.phase === 'heated' ? 2 : t * 1.4; // glow front moves up the column
      fill.forEach((m, k) => {
        const u = front - k / 6;
        const c = u <= 0 ? lerpC(0xa89a4e, 0xa89a4e, 0) : u < 0.35 ? lerpC(0xff7a1a, 0xffb347, u / 0.35) : lerpC(0xff7a1a, 0x1f1f22, (u - 0.35) / 0.3);
        m.material.color.copy(c); m.material.emissive.copy(u > 0 && u < 0.65 ? lerpC(0x5a1d00, 0xff5a00, 1 - Math.abs(u - 0.3) / 0.35) : new THREE.Color(0));
      });
      magnet.position.set(st.magnet ? -0.065 : -0.2, FY + 0.12 + (st.magnet ? 0.035 : 0), 0.05);
      chips.forEach((c, k) => { c.visible = st.magnet && st.phase === 'start'; c.position.set(-0.03 - (k % 4) * 0.004, FY + 0.15 + Math.floor(k / 4) * 0.008, 0.05 + (k % 3) * 0.004); });
    }
    if (e === 'mg') {
      const burning = heating && t > 0.35;
      if (burning) { flash.material.opacity = 0.55 + 0.25 * Math.sin(now * 37); flash.scale.setScalar(0.05 + 0.02 * Math.sin(now * 29)); flash.position.set(-0.04 + 0.08 * (t - 0.35) / 0.65, FY + 0.1, 0); light.intensity = 6; }
      const done = st.phase === 'heated' ? 1 : Math.max(0, (t - 0.35) / 0.65);
      ribbonMat.color.copy(lerpC(0xc9ccd1, 0xf4f4f0, done)); ribbonMat.metalness = 0.7 * (1 - done); ribbonMat.roughness = 0.35 + 0.6 * done;
      ribbon.scale.set(1, 1 + 1.5 * done, 1);
    }
    if (e === 'cu') {
      const k = st.phase === 'heated' ? 1 : t;
      sheetMat.color.copy(lerpC(0xb87333, 0x231c1a, k)); sheetMat.metalness = 0.8 - 0.5 * k; sheetMat.roughness = 0.3 + 0.4 * k;
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.signs3d = function (init) {
  const flat = window.Sims.signs(init);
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
