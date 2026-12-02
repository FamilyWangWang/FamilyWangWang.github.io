/* Stoffe und Teilchen – Dichte in 3D (ES module). Logic, controls and table from density.js.
   A balance (left), a 100 mL measuring cylinder with 50 mL water (right, 1 mL = 0.004 units of height) and the chosen
   object on the table in front. The object glides to the balance or into the cylinder; there it sinks to the bottom,
   or (wood) floats with 72 % of its height under water. Labels show the balance reading and the water level.
   Registers window.Sims.density3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Messwerte', zh: '测量数据', en: 'Measurements' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const BX = -0.3, CX = 0.3, CB = 0.03, ML = 0.004, CR = 0.055, S = 0.06;

function scaleTex() {
  return makeCanvasTexture(64, 512, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = '#1d2724'; g.font = '600 22px "Chakra Petch", sans-serif'; g.textBaseline = 'middle';
    for (let ml = 0; ml <= 100; ml += 2) { const y = h - 6 - (h - 12) * ml / 100; g.fillRect(0, y - 1, ml % 10 ? 10 : 22, 2); if (ml % 20 === 0) g.fillText(String(ml), 26, y); }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 0.62, 1.3), target: V3(0, 0.18, 0),
    fov: 34, minDistance: 0.7, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  // balance
  const body = mesh(new RoundedBoxGeometry(0.3, 0.07, 0.26, 3, 0.015), new THREE.MeshStandardMaterial({ color: 0xeeeae1, roughness: 0.5 })); body.position.set(BX, 0.035, 0);
  const plate = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.01, 32), new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 })); plate.position.set(BX, 0.075, -0.01);
  const disp = mesh(new THREE.BoxGeometry(0.14, 0.035, 0.01), new THREE.MeshStandardMaterial({ color: 0x1c2a22, emissive: 0x0b2a14, emissiveIntensity: 0.6 })); disp.position.set(BX, 0.04, 0.132);
  scene.add(body, plate, disp);
  const balLab = bench.label(disp, { offset: V3(0, 0.06, 0.03), className: 'is-big' });
  // measuring cylinder
  scene.add(mesh(new THREE.CylinderGeometry(CR + 0.004, CR + 0.004, 0.46, 32, 1, true), glass).translateX(CX).translateY(CB + 0.23));
  scene.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.012, 32), glass).translateX(CX).translateY(0.006));
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 0.4 * 512 / 500), new THREE.MeshBasicMaterial({ map: scaleTex(), transparent: true })); sc.position.set(CX + 0.012, CB + 0.2 + 0.003, CR + 0.006); scene.add(sc);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, 1, 32), new THREE.MeshStandardMaterial({ color: 0x9cc7ea, transparent: true, opacity: 0.55, roughness: 0.1, depthWrite: false }));
  scene.add(water);
  const levelMark = new THREE.Object3D(); scene.add(levelMark);
  const cylLab = bench.label(levelMark, { offset: V3(0.12, 0, 0), className: 'is-big' });
  // objects
  const objs = {};
  Object.entries(flat.OBJ).forEach(([k, o]) => {
    const g = o.cube ? new RoundedBoxGeometry(S, S, S, 2, 0.004) : new THREE.DodecahedronGeometry(S * 0.56, 0);
    const m = mesh(g, new THREE.MeshStandardMaterial({ color: o.color, metalness: k === 'wood' ? 0 : 0.75, roughness: k === 'wood' ? 0.8 : 0.35 }));
    if (!o.cube) m.scale.set(1.2, 0.8, 1); m.visible = false; scene.add(m); objs[k] = m;
  });
  let pos = V3(0, S / 2, 0.15), cur = null, anim = null;

  function target() {
    const st = flat.state, o = flat.OBJ[st.obj], h = o.cube ? S / 2 : S * 0.45;
    if (st.place === 'balance') return V3(BX, 0.08 + h, -0.01);
    if (st.place === 'cyl') { const lv = CB + flat.level() * ML; return o.rho < 1 ? V3(CX, lv - S * (0.72 - 0.5), 0) : V3(CX, CB + h + 0.002, 0); }
    return V3(0, h, 0.15);
  }
  function sync() {
    const st = flat.state;
    if (cur !== st.obj) { Object.values(objs).forEach(m => { m.visible = false; }); cur = st.obj; pos = target(); anim = null; }
    objs[st.obj].visible = true;
    const m = st.place === 'balance' ? flat.mass(st.obj) : 0;
    balLab.text = I18N.num(m, 1) + ' g';
    const lv = st.place === 'cyl' ? flat.level() : 50;
    water.scale.y = lv * ML; water.position.set(CX, CB + lv * ML / 2, 0);
    levelMark.position.set(CX, CB + lv * ML, 0); cylLab.text = I18N.num(lv, 1) + ' mL';
  }
  // the object moves on an arc (lifted over the cylinder rim) whenever its target changes
  bench.onFrame(() => {
    const tg = target();
    if (!anim || anim.to.distanceTo(tg) > 1e-4) anim = { from: pos.clone(), to: tg, t0: performance.now() };
    const u = Math.min(1, (performance.now() - anim.t0) / 700), e = u * u * (3 - 2 * u);
    pos.lerpVectors(anim.from, anim.to, e); pos.y += Math.sin(Math.PI * e) * (anim.from.distanceTo(anim.to) > 0.02 ? 0.5 : 0);
    objs[flat.state.obj].position.copy(pos);
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.density3d = function (init) {
  const flat = window.Sims.density(init);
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
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
