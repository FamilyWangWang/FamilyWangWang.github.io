/* Chemische Reaktionen – Gleichgewicht in 3D (ES module). Logic, controls and 2D panel from equil.js.
   'model': two measuring cylinders A (left) and B (right), 100 mL = 0.3 units of height; a wide glass tube belongs to A,
            a narrow one to B. One round (u 0…1): both tubes lift out with a liquid column as high as their cylinder's
            level, swap sides, release (volumes change at u = 0.55), swap back and sink in again. Labels show the volumes.
   'no2'  : an ice bath (left), a free place (middle) and a hot-water bath (right); a sealed ampoule moves to the chosen
            place and its gas turns pale or brown (state.col). Registers window.Sims.equil3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { model: { de: 'Volumen in A und B', zh: 'A 和 B 中的体积', en: 'Volumes in A and B' }, no2: { de: 'Das Gleichgewicht', zh: '这个平衡', en: 'The equilibrium' } }
};
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
const H100 = 0.3, CR = 0.06, XA = -0.22, XB = 0.22, TW = 0.022, TN = 0.012;
const ease = u => u * u * (3 - 2 * u);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.1, 0.72, 1.45), target: V3(0, 0.25, 0),
    fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const water = new THREE.MeshStandardMaterial({ color: 0x5b9bd5, transparent: true, opacity: 0.75, roughness: 0.1 });
  // model
  const M = new THREE.Group(); scene.add(M);
  const cyl = x => { const g = new THREE.Group(); g.position.x = x; g.add(mesh(new THREE.CylinderGeometry(CR, CR, 0.44, 32, 1, true), glass).translateY(0.23)); g.add(mesh(new THREE.CylinderGeometry(CR + 0.02, CR + 0.02, 0.01, 32), glass).translateY(0.005)); const l = new THREE.Mesh(new THREE.CylinderGeometry(CR - 0.003, CR - 0.003, 1, 32), water); g.add(l); M.add(g); return l; };
  const liqA = cyl(XA), liqB = cyl(XB);
  const tube = (r) => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(r, r, 0.5, 20, 1, true), glass).translateY(0.25)); const l = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.85, r * 0.85, 1, 16), water); g.add(l); M.add(g); return { g, l }; };
  const tA = tube(TW), tB = tube(TN);
  const marks = [V3(XA, 0.52, 0), V3(XB, 0.52, 0)].map(p => { const o = new THREE.Object3D(); o.position.copy(p); M.add(o); return o; });
  const labs = marks.map(o => bench.label(o, { offset: V3(0, 0, 0), className: 'is-big' }));
  // no2
  const N = new THREE.Group(); N.scale.setScalar(1.6); scene.add(N); // the baths are drawn 1.6 × larger to fill the view
  const beaker = (x, col) => { const g = new THREE.Group(); g.position.x = x; g.add(mesh(new THREE.CylinderGeometry(0.11, 0.1, 0.2, 32, 1, true), glass).translateY(0.1)); const w = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.095, 0.15, 32), new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.45, roughness: 0.1 })); w.position.y = 0.077; g.add(w); N.add(g); return g; };
  const ice = beaker(-0.32, 0xbfe0f5); beaker(0.32, 0xf2a46b);
  for (let k = 0; k < 5; k++) { const c = mesh(new THREE.BoxGeometry(0.035, 0.03, 0.035), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, roughness: 0.1 })); c.position.set(-0.32 + Math.cos(k * 1.3) * 0.05, 0.14, Math.sin(k * 1.3) * 0.05); c.rotation.set(k, k * 0.7, 0); N.add(c); }
  const amp = new THREE.Group(); N.add(amp);
  amp.add(mesh(new THREE.CapsuleGeometry(0.03, 0.16, 8, 20), glass));
  const gasMat = new THREE.MeshStandardMaterial({ color: 0x8a3d12, transparent: true, opacity: 0.4, roughness: 0.4, depthWrite: false });
  amp.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.155, 8, 20), gasMat));
  const tip = mesh(new THREE.ConeGeometry(0.008, 0.04, 12), glass); tip.position.y = 0.12; amp.add(tip);
  const ampX = { ice: -0.32, room: 0, hot: 0.32 };
  let ax = 0;

  function sync() {
    const st = flat.state;
    M.visible = st.mode === 'model'; N.visible = !M.visible;
    labs.forEach(l => l.show(M.visible));
  }
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode === 'model') {
      const hA = st.VA / 100 * H100, hB = st.VB / 100 * H100;
      liqA.scale.y = Math.max(0.001, hA); liqA.position.y = 0.01 + hA / 2; liqB.scale.y = Math.max(0.001, hB); liqB.position.y = 0.01 + hB / 2;
      labs[0].text = 'A: ' + I18N.num(st.VA, 1) + ' mL'; labs[1].text = 'B: ' + I18N.num(st.VB, 1) + ' mL';
      const u = st.queue > 0 ? st.u : 0;
      // phases: lift 0–0.2, across 0.2–0.45, release 0.45–0.6, back 0.6–0.85, lower 0.85–1
      const lift = u < 0.2 ? ease(u / 0.2) : u < 0.85 ? 1 : 1 - ease((u - 0.85) / 0.15);
      const across = u < 0.2 ? 0 : u < 0.45 ? ease((u - 0.2) / 0.25) : u < 0.6 ? 1 : u < 0.85 ? 1 - ease((u - 0.6) / 0.25) : 0;
      const carry = u > 0 && u < 0.55;
      [[tA, XA, XB, st.VA, -0.025], [tB, XB, XA, st.VB, 0.025]].forEach(([t, from, to, V, z]) => {
        t.g.position.set(from + (to - from) * across, 0.01 + 0.36 * lift, z);
        const col = carry ? V / 100 * H100 : 0;
        t.l.visible = col > 0.002; t.l.scale.y = Math.max(0.001, col); t.l.position.y = col / 2;
      });
    } else {
      ax += (ampX[st.bath] - ax) * 0.08;
      amp.position.set(ax, st.bath === 'room' ? 0.16 : 0.15 + 0.06 * Math.min(1, Math.abs(ampX[st.bath] - ax) * 8), 0);
      gasMat.opacity = 0.05 + 0.75 * st.col;
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.equil3d = function (init) {
  const flat = window.Sims.equil(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem[flat.state.mode]); };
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
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); labels(); api.changed(); } });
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
