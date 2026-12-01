/* Chemische Reaktionen – Reaktionsgeschwindigkeit in 3D (ES module). Logic, controls and V–t diagram from rate.js.
   An Erlenmeyer flask with hydrochloric acid in a water bath (its colour shows the temperature), closed with a
   stopper; a hose leads to a horizontal gas syringe whose plunger moves out with V(H₂) (60 mL = 0.3 units).
   The magnesium (ribbon or powder) waits on a watch glass and is in the flask when a run starts and shrinks as it reacts; bubbles rise in proportion to
   the momentary rate. A stopwatch label shows the experiment time. Registers window.Sims.rate3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · die Zeit läuft 24-mal schneller', zh: '拖动：旋转视角 · 时间以 24 倍速流逝', en: 'Drag: rotate the view · time runs 24 times faster' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Volumen-Zeit-Diagramm', zh: '体积–时间图', en: 'Volume–time diagram' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const FLASK = [[0, 0], [0.1, 0], [0.108, 0.008], [0.048, 0.16], [0.028, 0.19], [0.028, 0.24], [0.033, 0.244]];
const BY = 0.02, SX = 0.38, SY = 0.32;

function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.32, 0.75, 1.35), target: V3(0.16, 0.2, 0),
    fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // water bath
  const bathMat = new THREE.MeshStandardMaterial({ color: 0x9cc7ea, transparent: true, opacity: 0.35, roughness: 0.1, depthWrite: false });
  const bath = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 40, 1, true), glass); bath.position.y = BY + 0.05;
  const bathWater = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.085, 40), bathMat); bathWater.position.y = BY + 0.043;
  scene.add(bath, bathWater);
  // flask with acid
  const flask = mesh(new THREE.LatheGeometry(FLASK.map(([a, b]) => new THREE.Vector2(a, b)), 40), glass); flask.position.y = BY;
  const acid = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.004], [0.097, 0.004], [0.075, 0.07], [0, 0.07]].map(([a, b]) => new THREE.Vector2(a, b)), 40), new THREE.MeshStandardMaterial({ color: 0xe2eef6, transparent: true, opacity: 0.55, roughness: 0.1 }));
  acid.position.y = BY;
  const stopper = mesh(new THREE.CylinderGeometry(0.034, 0.026, 0.035, 20), new THREE.MeshStandardMaterial({ color: 0xa0522d, roughness: 0.8 })); stopper.position.y = BY + 0.245;
  scene.add(flask, acid, stopper);
  // hose to the syringe
  const hosePts = [V3(0, BY + 0.27, 0), V3(0, BY + 0.34, 0), V3(0.1, SY + 0.06, 0), V3(0.2, SY, 0)];
  scene.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hosePts), 30, 0.006, 8, false), new THREE.MeshStandardMaterial({ color: 0xc8a06a, roughness: 0.6 })));
  // gas syringe on a stand (barrel along +x)
  const barrel = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 24, 1, true), glass); barrel.rotation.z = Math.PI / 2; barrel.position.set(SX, SY, 0);
  const nozzle = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.03, 10), glass); nozzle.rotation.z = Math.PI / 2; nozzle.position.set(SX - 0.185, SY, 0);
  const plunger = new THREE.Group();
  const head = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.012, 24), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.2 })); head.rotation.z = Math.PI / 2;
  const rod = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 12), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.2 })); rod.rotation.z = Math.PI / 2; rod.position.x = 0.17;
  const grip = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, roughness: 0.2 })); grip.rotation.z = Math.PI / 2; grip.position.x = 0.34;
  plunger.add(head, rod, grip); plunger.position.set(SX - 0.165, SY, 0);
  const stand = mesh(new RoundedBoxGeometry(0.04, SY - 0.03, 0.04, 2, 0.006), new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5 })); stand.position.set(SX, (SY - 0.03) / 2, 0);
  scene.add(barrel, nozzle, plunger, stand);
  const watch = new THREE.Object3D(); watch.position.set(SX, SY + 0.1, 0); scene.add(watch);
  const lab = bench.label(watch, { offset: V3(0, 0, 0), className: 'is-big' });
  // magnesium
  const mgMat = new THREE.MeshStandardMaterial({ color: 0xbfc3c8, metalness: 0.7, roughness: 0.35 });
  const ribbon = mesh(new THREE.BoxGeometry(0.07, 0.003, 0.01), mgMat);
  const powder = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.004, 20), new THREE.MeshStandardMaterial({ color: 0x8f949a, roughness: 0.9 }));
  const watchGlass = mesh(new THREE.SphereGeometry(0.06, 24, 8, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.08), glass); watchGlass.position.set(-0.27, 0.06, 0.08);
  scene.add(ribbon, powder, watchGlass);
  const r = rng(11), bubGeo = new THREE.SphereGeometry(0.0035, 8, 6), bubMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.75 });
  const bubbles = []; for (let k = 0; k < 60; k++) { const b = new THREE.Mesh(bubGeo, bubMat); b.visible = false; b.userData = { ph: r(), x: (r() - 0.5) * 0.12, z: (r() - 0.5) * 0.12 }; scene.add(b); bubbles.push(b); }

  function sync() {}
  bench.onFrame(() => {
    const st = flat.state, t = st.t, now = performance.now() / 1000;
    const hot = (st.temp - 20) / 20; bathMat.color.setRGB(0.61 + 0.35 * hot, 0.78 - 0.25 * hot, 0.92 - 0.45 * hot);
    const v = st.running || t ? flat.vol(t) : 0, frac = v / flat.VMAX;
    plunger.position.x = SX - 0.165 + 0.3 * v / 60;
    lab.text = I18N.num(t, 0) + ' s · ' + I18N.num(v, 1) + ' mL';
    const inFlask = st.running || t > 0, isP = st.form === 'powder';
    ribbon.visible = !isP && frac < 0.995; powder.visible = isP && frac < 0.995;
    // before the start the magnesium lies on a watch glass next to the bath
    if (inFlask) { ribbon.position.set(0, BY + 0.008, 0); powder.position.set(0, BY + 0.006, 0); }
    else { ribbon.position.set(-0.27, 0.012, 0.08); powder.position.set(-0.27, 0.01, 0.08); }
    ribbon.scale.set(Math.max(0.05, 1 - frac), 1, 1); powder.scale.set(Math.max(0.05, Math.sqrt(1 - frac)), 1, Math.max(0.05, Math.sqrt(1 - frac)));
        const rate = st.running ? flat.VMAX * flat.k() * Math.exp(-flat.k() * t) : 0, n = Math.min(60, Math.round(rate * 9));
    bubbles.forEach((b, i) => {
      b.visible = i < n;
      if (!b.visible) return;
      const p = (b.userData.ph + now * 1.4) % 1;
      b.position.set(b.userData.x * (isP ? 1 : 0.4) * (1 - 0.3 * p), BY + 0.01 + p * 0.06, b.userData.z * (isP ? 1 : 0.4) * (1 - 0.3 * p));
    });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.rate3d = function (init) {
  const flat = window.Sims.rate(init);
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
