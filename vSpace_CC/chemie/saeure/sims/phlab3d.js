/* Säuren und Basen – pH-Labor in 3D (ES module). Logic, controls and colour scale from phlab.js.
   A wooden rack with test tubes (eight samples, or the dilution series); the liquid shows the indicator colour (or its
   own colour without indicator). Clicking a tube lowers the pH electrode into it; its reading floats above the tube.
   Registers window.Sims.phlab3d(init). */
import { THREE, RoundedBoxGeometry, createBench, woodTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · Klick auf ein Reagenzglas: messen', zh: '拖动：旋转 · 点击试管：测量', en: 'Drag: rotate · click a test tube to measure' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Farben und pH-Werte', zh: '颜色与 pH 值', en: 'Colours and pH values' }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const DX = 0.12, X0 = -0.42, RY = 0.07, LH = 0.12;

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.0, 0.62, 1.25), target: V3(0, 0.15, 0),
    fov: 34, minDistance: 0.7, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  let wood; try { wood = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.8 }); } catch (e) { wood = new THREE.MeshStandardMaterial({ color: 0xb98b5a, roughness: 0.8 }); }
  const rack = mesh(new RoundedBoxGeometry(1.06, 0.03, 0.12, 2, 0.006), wood); rack.position.set(0, RY, 0);
  const base = mesh(new RoundedBoxGeometry(1.06, 0.02, 0.12, 2, 0.006), wood); base.position.set(0, 0.01, 0);
  [-0.52, 0.52].forEach(x => { const p = mesh(new THREE.BoxGeometry(0.02, RY, 0.1), wood); p.position.set(x, RY / 2, 0); scene.add(p); });
  scene.add(rack, base);
  const tubes = [];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(X0 + i * DX, 0.02, 0);
    const t = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.22, 24, 1, true), glass); t.position.y = 0.11; g.add(t);
    const bot = mesh(new THREE.SphereGeometry(0.028, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass); g.add(bot);
    const mat = new THREE.MeshStandardMaterial({ color: 0xeef6fb, transparent: true, opacity: 0.85, roughness: 0.2 });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, LH, 20), mat); liq.position.y = LH / 2; g.add(liq);
    const lb = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat); g.add(lb);
    bench.pickable(t, () => { const st = flat.state; flat.pick(st.mode === 'house' ? flat.SAMPLES[i].id : i); }, { isEnabled: () => g.visible && !flat.state.locked.includes('pick') });
    scene.add(g); tubes.push({ g, mat });
  }
  // pH meter with electrode
  const meter = mesh(new RoundedBoxGeometry(0.16, 0.1, 0.1, 2, 0.01), new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.6 })); meter.position.set(0.66, 0.05, 0.12);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.04), new THREE.MeshStandardMaterial({ color: 0x1c2a22, emissive: 0x0b2a14, emissiveIntensity: 0.6 })); scr.position.set(0.66, 0.065, 0.171);
  scene.add(meter, scr);
  const probe = new THREE.Group();
  probe.add(mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.26, 12), new THREE.MeshPhysicalMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.7, roughness: 0.1 })).translateY(0.13));
  probe.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x2b2f34 })).translateY(0.28));
  scene.add(probe);
  const tag = new THREE.Object3D(); scene.add(tag);
  const lab = bench.label(tag, { offset: V3(0, 0, 0), className: 'is-big' });
  let px = 0.66, py = 0.34;

  function sync() {
    const st = flat.state, house = st.mode === 'house';
    tubes.forEach((t, i) => {
      const vis = house || i <= st.n; t.g.visible = vis;
      if (!vis) return;
      const c = house ? flat.color(st.ind, flat.SAMPLES[i].pH, flat.SAMPLES[i].base) : flat.color(st.ind, flat.dilPH(i));
      t.mat.color.setRGB(c[0] / 255, c[1] / 255, c[2] / 255);
      t.mat.opacity = st.ind === 'none' ? 0.55 : 0.9;
    });
    const i = st.sel == null ? -1 : house ? flat.SAMPLES.findIndex(s => s.id === st.sel) : st.sel;
    if (i >= 0) {
      const pH = house ? flat.SAMPLES[i].pH : flat.dilPH(i);
      tag.position.set(X0 + i * DX, 0.33, 0); lab.text = 'pH ' + I18N.num(pH, house ? 1 : 2); lab.show(true);
    } else lab.show(false);
  }
  bench.onFrame(() => {
    const st = flat.state, house = st.mode === 'house';
    const i = st.sel == null ? -1 : house ? flat.SAMPLES.findIndex(s => s.id === st.sel) : st.sel;
    const tx = i >= 0 ? X0 + i * DX : 0.66, ty = i >= 0 ? 0.045 : 0.13;
    px += (tx - px) * 0.15; py += (ty - py) * 0.15;
    probe.position.set(px, py + 0.04 * Math.min(1, Math.abs(tx - px) * 10), 0);
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.phlab3d = function (init) {
  const flat = window.Sims.phlab(init);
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
