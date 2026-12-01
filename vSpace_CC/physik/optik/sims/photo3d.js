/* Optik / Quanten – 3D set-ups for the photoelectric effect and for counting photons (ES module).
   Physics, controls and 2D views from sims/photo.js.
   zinc : an electroscope (metal housing with glass windows and a pointer) carrying a zinc plate, a mercury-vapour
          lamp or a bright LED lamp aimed at the plate, optionally a glass plate in between.
   cell : a lamp with a colour filter, a vacuum photocell (glass bulb, curved cathode, anode ring), a voltage supply
          for the counter voltage and a nano-ammeter.
   count: a light-tight black box (lid open for the view) with a weak lamp, grey attenuators and a photomultiplier;
          a counter flashes an LED for every photon. Registers window.Sims.photo3d(init). */
import { THREE, RoundedBoxGeometry, createBench, labCable, instrumentPanel } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { zinc: { de: 'Elektroskop mit Zinkplatte', zh: '带锌板的验电器', en: 'Electroscope with zinc plate' }, cell: { de: 'I-U-Kennlinie und U₀-f-Diagramm', zh: 'I-U 曲线和 U₀-f 图', en: 'I-U curve and U₀-f diagram' }, count: { de: 'Zählimpulse', zh: '计数脉冲', en: 'Counts' } }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  black: new THREE.MeshStandardMaterial({ color: 0x111316, roughness: 0.8 }),
  metal: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  zinc: new THREE.MeshStandardMaterial({ color: 0xd5dbe0, metalness: 0.9, roughness: 0.2 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 }),
  pointer: new THREE.MeshStandardMaterial({ color: 0xf1c40f, roughness: 0.4 }),
  cathode: new THREE.MeshStandardMaterial({ color: 0x6b5a3a, metalness: 0.6, roughness: 0.4, side: THREE.DoubleSide }),
  grey: new THREE.MeshPhysicalMaterial({ color: 0x555b60, transparent: true, opacity: 0.6, roughness: 0.3 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 2.0, 3.8), target: new THREE.Vector3(0, 0.55, 0),
    fov: 36, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const G = { zinc: new THREE.Group(), cell: new THREE.Group(), count: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xc8b8ff, transparent: true, opacity: 0.35, depthWrite: false });
  function beam(group, mat) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12), mat); group.add(m); return m; }
  function setBeam(b, a, c) { const d = c.clone().sub(a); b.position.copy(a).add(c).multiplyScalar(0.5); b.scale.set(1, d.length(), 1); b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }

  /* zinc */
  const housing = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 40), M.metal); housing.rotation.x = Math.PI / 2; housing.position.set(0.4, 0.55, 0);
  const win = mesh(new THREE.CircleGeometry(0.29, 40), M.glass, { cast: false }); win.position.set(0.4, 0.55, 0.1);
  const ptr = mesh(new THREE.BoxGeometry(0.03, 0.42, 0.01), M.pointer);
  const face = mesh(new THREE.CircleGeometry(0.29, 40), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.8 })); face.position.set(0.4, 0.55, 0.082); ptr.position.set(0.4, 0.55, 0.088);
  const rod = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 10), M.metal); rod.position.set(0.4, 0.95, 0);
  const zplate = mesh(new THREE.BoxGeometry(0.5, 0.02, 0.35), M.zinc); zplate.position.set(0.4, 1.2, 0);
  const efoot = box(0.5, 0.06, 0.3, M.dark, 0.01); efoot.position.set(0.4, 0.2, 0);
  const estem = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 10), M.dark); estem.position.set(0.4, 0.3, 0);
  const lampZ = box(0.3, 0.3, 0.3, M.dark, 0.03); lampZ.position.set(-1.1, 1.0, 0);
  const lampGlow = mesh(new THREE.CircleGeometry(0.1, 24), new THREE.MeshBasicMaterial({ color: 0xc8b8ff })); lampGlow.position.set(-0.94, 1.0, 0); lampGlow.rotation.y = Math.PI / 2;
  const lampStem = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 10), M.dark); lampStem.position.set(-1.1, 0.43, 0);
  const gplate = mesh(new THREE.BoxGeometry(0.02, 0.4, 0.35), M.glass, { cast: false }); gplate.position.set(-0.55, 1.08, 0);
  const zBeamMat = beamMat.clone(); const zb = beam(G.zinc, zBeamMat);
  G.zinc.add(housing, face, win, ptr, rod, zplate, efoot, estem, lampZ, lampGlow, lampStem, gplate);
  const zLab = bench.label(zplate, { offset: new THREE.Vector3(0, 0.15, 0) });

  /* cell */
  const lampC = box(0.3, 0.3, 0.3, M.dark, 0.03); lampC.position.set(-1.2, 0.7, 0);
  const lcStem = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.55, 10), M.dark); lcStem.position.set(-1.2, 0.28, 0);
  const filter = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 24), new THREE.MeshBasicMaterial({ color: 0x3d7bff, transparent: true, opacity: 0.8 })); filter.rotation.z = Math.PI / 2; filter.position.set(-1.03, 0.7, 0);
  const bulb = mesh(new THREE.SphereGeometry(0.22, 32, 24), M.glass, { cast: false }); bulb.position.set(-0.2, 0.7, 0);
  const cath = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.22, 24, 1, true, Math.PI / 2, Math.PI), M.cathode); cath.position.set(-0.17, 0.7, 0); cath.rotation.y = Math.PI;
  const anode = mesh(new THREE.TorusGeometry(0.05, 0.006, 8, 24), M.metal); anode.position.set(-0.25, 0.7, 0); anode.rotation.y = Math.PI / 2;
  const cbase = mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.4, 20), M.dark); cbase.position.set(-0.2, 0.3, 0);
  const supply = box(0.5, 0.3, 0.4, M.case); supply.position.set(0.55, 0.15, 0.3);
  const ammeter = box(0.5, 0.3, 0.4, M.case); ammeter.position.set(1.15, 0.15, 0.3);
  const cBeamMat = new THREE.MeshBasicMaterial({ color: 0x3d7bff, transparent: true, opacity: 0.4, depthWrite: false });
  const cb = beam(G.cell, cBeamMat);
  G.cell.add(lampC, lcStem, filter, bulb, cath, anode, cbase, supply, ammeter);
  { // front panels and cables: cell → supply → ammeter → cell
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    [supply, ammeter].forEach(b => { const p = instrumentPanel(0.5, 0.3); p.position.set(b.position.x, b.position.y, b.position.z + 0.201); G.cell.add(p); });
    G.cell.add(labCable(V(-0.15, 0.12, 0.06), V(0.46, 0.066, 0.51), 0xc0392b),
               labCable(V(0.64, 0.066, 0.51), V(1.06, 0.066, 0.51), 0x222222),
               labCable(V(1.24, 0.066, 0.51), V(-0.25, 0.12, 0.06), 0x2266aa));
  }
  const supLab = bench.label(supply, { offset: new THREE.Vector3(0, 0.3, 0) });
  const ampLab = bench.label(ammeter, { offset: new THREE.Vector3(0, 0.3, 0), className: 'is-big' });
  const cellLab = bench.label(bulb, { offset: new THREE.Vector3(0, 0.35, 0) });

  /* count */
  // open light-tight box (lid lifted for the view, front wall low)
  const floorB = mesh(new THREE.BoxGeometry(2.0, 0.03, 0.7), M.black); floorB.position.set(-0.2, 0.015, -0.05);
  const wallBk = mesh(new THREE.BoxGeometry(2.0, 0.45, 0.03), M.black); wallBk.position.set(-0.2, 0.225, -0.4);
  const wallFr = mesh(new THREE.BoxGeometry(2.0, 0.12, 0.03), M.black); wallFr.position.set(-0.2, 0.06, 0.3);
  const wallL = mesh(new THREE.BoxGeometry(0.03, 0.45, 0.7), M.black); wallL.position.set(-1.2, 0.225, -0.05);
  const wallR = mesh(new THREE.BoxGeometry(0.03, 0.45, 0.7), M.black); wallR.position.set(0.8, 0.225, -0.05);
  const lid = box(2.0, 0.03, 0.7, M.black, 0.01); lid.position.set(-0.2, 0.62, -0.62); lid.rotation.x = -1.2;
  const boxB = new THREE.Group(); boxB.add(floorB, wallBk, wallFr, wallL, wallR);
  const inner = new THREE.Group();
  const weakLamp = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 16), M.dark); weakLamp.rotation.z = Math.PI / 2; weakLamp.position.set(-1.05, 0.15, -0.05);
  const att = [0, 1].map(i => { const a = mesh(new THREE.BoxGeometry(0.02, 0.18, 0.18), M.grey, { cast: false }); a.position.set(-0.6 + i * 0.15, 0.15, -0.05); return a; });
  const pmt = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.5, 24), M.metal); pmt.rotation.z = Math.PI / 2; pmt.position.set(0.45, 0.15, -0.05);
  const counter = box(0.55, 0.3, 0.35, M.case); counter.position.set(1.35, 0.15, 0.3);
  const led = mesh(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshBasicMaterial({ color: 0x224422 })); led.position.set(1.15, 0.32, 0.45);
  G.count.add(boxB, lid, inner, weakLamp, ...att, pmt, counter, led);
  { const p = instrumentPanel(0.55, 0.3); p.position.set(1.35, 0.15, 0.476); G.count.add(p);
    G.count.add(labCable(new THREE.Vector3(0.7, 0.15, -0.05), new THREE.Vector3(1.25, 0.066, 0.48), 0x222222)); }
  const cntLab = bench.label(counter, { offset: new THREE.Vector3(0, 0.32, 0), className: 'is-big' });
  let lastClicks = 0, flash = 0;

  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode === 'zinc') ptr.rotation.z = -st.D * 0.9;
    if (st.mode === 'count') {
      const last = st.clicks.length ? st.clicks[st.clicks.length - 1] : -1;
      if (last !== lastClicks) { lastClicks = last; flash = 1; }
      flash *= 0.85; led.material.color.setRGB(0.15 + 0.85 * flash, 0.3 + 0.7 * flash, 0.15 + 0.5 * flash);
      cntLab.text = `N = ${st.gate.n}`;
    }
  });

  function sync() {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    zLab.show(m === 'zinc'); supLab.show(m === 'cell'); ampLab.show(m === 'cell'); cellLab.show(m === 'cell'); cntLab.show(m === 'count');
    if (m === 'zinc') {
      const on = st.lamp !== 'off';
      zb.visible = on; gplate.visible = st.lamp === 'glass';
      lampGlow.material.color.set(!on ? 0x333333 : st.lamp === 'led' ? 0xfffbe6 : 0xc8b8ff);
      zBeamMat.color.set(st.lamp === 'led' ? 0xfffbe6 : 0xc8b8ff);
      setBeam(zb, new THREE.Vector3(-0.94, 1.0, 0), new THREE.Vector3(0.3, 1.2, 0));
      zLab.text = st.charge === 'neg' ? '− − −' : '+ + +';
    } else if (m === 'cell') {
      const c = flat.colOf(st.lam);
      filter.material.color.set(c); cBeamMat.color.set(c); cBeamMat.opacity = 0.2 + 0.3 * st.k;
      setBeam(cb, new THREE.Vector3(-1.03, 0.7, 0), new THREE.Vector3(-0.2, 0.7, 0));
      supLab.text = `U = ${I18N.num(st.U, 2)} V`; ampLab.text = `I = ${I18N.num(r.I, 2)} nA`; cellLab.text = `${st.lam} nm`;
    } else {
      att[0].visible = st.k <= 0.1; att[1].visible = st.k <= 0.01;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.photo3d = function (init) {
  const flat = window.Sims.photo(init);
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
