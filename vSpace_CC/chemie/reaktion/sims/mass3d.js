/* Chemische Reaktionen – Erhaltung der Masse in 3D (ES module). Logic, controls and table from mass.js.
   A digital balance with its reading above it. wool: tile with a tangle of thin steel fibres; lit by a 9 V battery,
   a glowing front runs through it and leaves it dark blue-grey. open / closed: Erlenmeyer flask with water; the
   tablet starts in the neck (it is weighed with everything else), falls in, fizzes and shrinks; bubbles rise and leave through the neck (open) or stay under the stopper.
   Registers window.Sims.mass3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Messwerte', zh: '测量数据', en: 'Readings' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const TOP = 0.1; // balance plate surface
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const FLASK = [[0, 0], [0.128, 0], [0.138, 0.01], [0.06, 0.2], [0.036, 0.24], [0.036, 0.3], [0.042, 0.305]];

function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.34, 0.62, 1.05), target: V3(0, 0.2, 0),
    fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // balance
  const body = mesh(new RoundedBoxGeometry(0.5, 0.08, 0.42, 3, 0.02), new THREE.MeshStandardMaterial({ color: 0xeeeae1, roughness: 0.5 })); body.position.y = 0.04;
  const plate = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 40), new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 })); plate.position.set(0, 0.086, -0.02);
  const disp = mesh(new THREE.BoxGeometry(0.2, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: 0x1c2a22, emissive: 0x0b2a14, emissiveIntensity: 0.6 })); disp.position.set(0, 0.05, 0.215); disp.rotation.x = -0.35;
  scene.add(body, plate, disp);
  const lab = bench.label(disp, { offset: V3(0, 0.07, 0.04), className: 'is-big' });
  const G = { wool: new THREE.Group(), fizz: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  // steel wool on a tile
  const tile = mesh(new RoundedBoxGeometry(0.22, 0.012, 0.22, 2, 0.003), new THREE.MeshStandardMaterial({ color: 0xc9c2b4, roughness: 0.9 })); tile.position.y = TOP + 0.006; G.wool.add(tile);
  const fibres = [], r = rng(7), fibGeo = new THREE.TorusGeometry(0.03, 0.0016, 4, 24, Math.PI * 1.2);
  for (let k = 0; k < 70; k++) {
    const m = new THREE.Mesh(fibGeo, new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.8, roughness: 0.45 }));
    m.position.set((r() - 0.5) * 0.12, TOP + 0.03 + r() * 0.04, (r() - 0.5) * 0.12); m.rotation.set(r() * 6, r() * 6, r() * 6); m.scale.setScalar(0.7 + r() * 0.8);
    m.userData.k = (m.position.x + 0.06) / 0.12; G.wool.add(m); fibres.push(m);
  }
  const battery = new THREE.Group();
  const bb = mesh(new RoundedBoxGeometry(0.05, 0.1, 0.03, 2, 0.005), new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.5 })); battery.add(bb);
  [-0.012, 0.012].forEach(x => { const t = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.01, 10), new THREE.MeshStandardMaterial({ color: 0xc9ccd1, metalness: 0.8, roughness: 0.3 })); t.position.set(x, -0.055, 0); battery.add(t); });
  G.wool.add(battery);
  // flask with water and tablet
  const flask = mesh(new THREE.LatheGeometry(FLASK.map(([a, b]) => new THREE.Vector2(a, b)), 40), glass); flask.position.y = TOP; G.fizz.add(flask);
  const water = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.004], [0.124, 0.004], [0.11, 0.07], [0, 0.07]].map(([a, b]) => new THREE.Vector2(a, b)), 40), new THREE.MeshStandardMaterial({ color: 0x9cc7ea, transparent: true, opacity: 0.6, roughness: 0.1 }));
  water.position.y = TOP; G.fizz.add(water);
  const tablet = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.008, 24), new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.7 })); G.fizz.add(tablet);
  const stopper = mesh(new THREE.CylinderGeometry(0.044, 0.034, 0.04, 20), new THREE.MeshStandardMaterial({ color: 0xa0522d, roughness: 0.8 })); stopper.position.y = TOP + 0.3; G.fizz.add(stopper);
  const bubGeo = new THREE.SphereGeometry(0.004, 8, 6), bubMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 });
  const bubbles = []; for (let k = 0; k < 40; k++) { const b = new THREE.Mesh(bubGeo, bubMat); b.visible = false; b.userData = { ph: k / 40, x: (r() - 0.5) * 0.05, z: (r() - 0.5) * 0.05 }; G.fizz.add(b); bubbles.push(b); }

  function sync() {
    const st = flat.state;
    G.wool.visible = st.exp === 'wool'; G.fizz.visible = st.exp !== 'wool';
    stopper.visible = st.exp === 'closed';
    lab.text = I18N.num(flat.mass(), 2) + ' g';
  }
  bench.onFrame(() => {
    const st = flat.state, t = st.t, now = performance.now() / 1000;
    lab.text = I18N.num(flat.mass(), 2) + ' g';
    if (st.exp === 'wool') {
      battery.position.set(t > 0 && t < 0.15 ? -0.07 : -0.2, TOP + 0.12, 0.02);
      fibres.forEach(m => {
        const u = t * 1.3 - m.userData.k * 0.9;
        const burnt = u > 0.25, glow = u > 0 && u <= 0.25;
        m.material.color.setHex(burnt ? 0x3b4048 : 0x9aa0a6);
        m.material.emissive.setHex(glow ? 0xff6a00 : 0x000000); m.material.emissiveIntensity = glow ? 0.8 + 0.4 * Math.sin(now * 30 + m.userData.k * 9) : 0;
      });
    } else {
      const drop = Math.min(1, t / 0.12);
      tablet.position.set(0, TOP + 0.26 - (0.26 - 0.02) * drop * drop, 0); // starts in the neck, so it is weighed from the beginning
      tablet.visible = t < 0.95;
      const s = t < 0.12 ? 1 : Math.max(0.05, 1 - (t - 0.12) / 0.83); tablet.scale.set(s, 1, s);
      const fizzing = t > 0.12 && t < 1;
      bubbles.forEach(b => {
        b.visible = fizzing;
        const top = st.exp === 'open' ? 0.42 : 0.07, p = (b.userData.ph + now * 0.7) % 1, y = 0.02 + p * top;
        b.position.set(b.userData.x * (1 - 0.6 * Math.min(1, y / 0.2)), TOP + y, b.userData.z * (1 - 0.6 * Math.min(1, y / 0.2)));
      });
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mass3d = function (init) {
  const flat = window.Sims.mass(init);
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
