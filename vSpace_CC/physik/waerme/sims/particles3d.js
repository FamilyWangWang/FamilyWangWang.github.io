/* Wärmelehre – 3D particle model (ES module).
   'diffuse': two glass beakers (cold and hot water) with purple ink spreading out (one sphere per dye particle).
   'brown':   a microscope above a slide; the round field of view floats above it and shows the jiggling pollen grain.
   'gas':     a horizontal glass cylinder with a piston and handle, gas particles flying about (speed ∝ √T),
              a pressure gauge (0…3 bar), a hot plate with a knob (drag: temperature) and a T display.
   Drag the piston handle to change the volume when the temperature is kept constant.
   Physics, controls and 2D view from sims/particles.js. Registers window.Sims.particles3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Kolbengriff ziehen: Volumen · Knopf an der Heizplatte ziehen: Temperatur · sonst ziehen: drehen', zh: '拖动活塞把手：体积 · 拖动加热板旋钮：温度 · 拖动其他地方：旋转视角', en: 'Drag the piston handle: volume · drag the hot-plate knob: temperature · drag elsewhere: rotate' },
  view2: { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Teilchenmodell', zh: '粒子模型', en: 'Particle model' }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  dark: new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  white: new THREE.MeshStandardMaterial({ color: 0xeceeef, roughness: 0.5 }),
  dye: new THREE.MeshStandardMaterial({ color: 0x8e2a8f, roughness: 0.4 }),
  gas: new THREE.MeshStandardMaterial({ color: 0x1f5fd6, roughness: 0.4 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 3.8, 6.4), target: new THREE.Vector3(0, 1.0, 0),
    fov: 36, minDistance: 2.5, maxDistance: 18, designAspect: 1.7, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { diffuse: new THREE.Group(), brown: new THREE.Group(), gas: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* ---- beakers with ink ---- */
  const BR = 1.0, BH = 1.6, SC = BR / 3.5;
  const inks = {};
  ['cold', 'hot'].forEach((k, i) => {
    const g = new THREE.Group(); g.position.x = i ? 1.6 : -1.6;
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(BR + 0.03, BR + 0.03, BH, 40, 1, true), M.glass); wall.position.y = BH / 2; wall.renderOrder = 6;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(BR, BR, BH * 0.85, 40), new THREE.MeshPhysicalMaterial({ color: k === 'cold' ? 0x8fc6ee : 0xeeb08f, transparent: true, opacity: 0.3, depthWrite: false })); water.position.y = BH * 0.425; water.renderOrder = 3;
    g.add(wall, water);
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.045, 8, 6), M.dye, 60); im.renderOrder = 5;
    g.add(im);
    inks[k] = { im, hs: Array.from({ length: 60 }, (_, j) => 0.3 + ((j * 37) % 60) / 60 * 0.9) };
    G.diffuse.add(g);
  });
  const lab = ['cold', 'hot'].map((k, i) => { const l = bench.label(new THREE.Vector3(i ? 1.6 : -1.6, BH + 0.3, 0), {}); l.k = k; return l; });

  /* ---- microscope ---- */
  const mic = new THREE.Group();
  const foot = mesh(new RoundedBoxGeometry(1.0, 0.12, 0.8, 2, 0.03), M.dark); foot.position.y = 0.06;
  const arm = mesh(new THREE.BoxGeometry(0.18, 1.5, 0.2), M.dark); arm.position.set(0, 0.8, -0.3);
  const stage = mesh(new THREE.BoxGeometry(0.8, 0.05, 0.6), M.dark); stage.position.set(0, 0.6, 0);
  const slide = mesh(new THREE.BoxGeometry(0.6, 0.01, 0.2), M.glass); slide.position.set(0, 0.63, 0);
  const tube = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.8, 18), M.white); tube.position.set(0, 1.25, -0.05); tube.rotation.x = 0.15;
  mic.add(foot, arm, stage, slide, tube);
  mic.position.set(-1.4, 0, 0);
  G.brown.add(mic);
  const viewDisc = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48), new THREE.MeshBasicMaterial({ color: 0xe9f3fa }));
  viewDisc.position.set(1.1, 1.4, 0);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 0.97, 48), M.dark); ring.position.copy(viewDisc.position).add(new THREE.Vector3(0, 0, 0.001));
  const grain = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshBasicMaterial({ color: 0xd9a21b }));
  grain.position.z = 0.002;
  viewDisc.add(grain);
  G.brown.add(viewDisc, ring);

  /* ---- gas cylinder ---- */
  const CX0 = -2.0, CL = 3.2, CR = 0.55, CY = 1.2;      // closed end at CX0, max length CL (2 L)
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, CL + 0.3, 40, 1, true), M.glass); cyl.rotation.z = Math.PI / 2; cyl.position.set(CX0 + (CL + 0.3) / 2, CY, 0); cyl.renderOrder = 6;
  const endcap = mesh(new THREE.CylinderGeometry(CR + 0.03, CR + 0.03, 0.08, 40), M.steel); endcap.rotation.z = Math.PI / 2; endcap.position.set(CX0 - 0.04, CY, 0);
  const piston = new THREE.Group();
  const disc = mesh(new THREE.CylinderGeometry(CR - 0.01, CR - 0.01, 0.12, 40), M.steel); disc.rotation.z = Math.PI / 2;
  const rod = mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 12), M.steel); rod.rotation.z = Math.PI / 2; rod.position.x = 1.0;
  const handle = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.6, 16), M.dark); handle.position.x = 2.0;
  const hgrip = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.8, 0.5), new THREE.MeshBasicMaterial({ visible: false })); hgrip.position.x = 2.0;
  piston.add(disc, rod, handle, hgrip);
  piston.position.y = CY;
  const supports = [-1.6, 0.6].map(x => { const s = mesh(new THREE.BoxGeometry(0.15, CY - CR, 0.6), M.dark); s.position.set(x, (CY - CR) / 2, 0); return s; });
  G.gas.add(cyl, endcap, piston, ...supports);
  const NG = 70;
  const gasIm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.04, 8, 6), M.gas, NG); gasIm.renderOrder = 5;
  G.gas.add(gasIm);
  const gp = Array.from({ length: NG }, () => ({ p: new THREE.Vector3(Math.random(), Math.random() * 2 - 1, Math.random() * 2 - 1), v: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize() }));
  // hot plate under the cylinder
  const plate = mesh(new RoundedBoxGeometry(1.4, 0.2, 0.9, 3, 0.04), M.white); plate.position.set(-0.6, 0.1, 0.9);
  const hk = mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.08, 20), M.dark); hk.rotation.x = Math.PI / 2;
  const knob = new THREE.Group(); knob.add(hk); const kg = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.35), new THREE.MeshBasicMaterial({ visible: false })); knob.add(kg);
  knob.position.set(-0.2, 0.12, 1.36);
  G.gas.add(plate, knob);
  // pressure gauge
  const gauge = new THREE.Group();
  const gface = new THREE.Mesh(new THREE.CircleGeometry(0.45, 40), new THREE.MeshStandardMaterial({ map: makeCanvasTexture(256, 256, (c, w) => {
    c.fillStyle = '#f7f5ee'; c.beginPath(); c.arc(w / 2, w / 2, w / 2, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#1d1f22'; c.fillStyle = '#1d1f22'; c.font = '700 26px "Segoe UI", Arial'; c.textAlign = 'center';
    for (let b = 0; b <= 30; b++) { const a = Math.PI * (0.75 + 1.5 * b / 30); const L = b % 10 === 0 ? 22 : b % 5 === 0 ? 15 : 8; c.lineWidth = b % 5 ? 2 : 4; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 112, w / 2 + Math.sin(a) * 112); c.lineTo(w / 2 + Math.cos(a) * (112 - L), w / 2 + Math.sin(a) * (112 - L)); c.stroke(); if (b % 10 === 0) c.fillText(String(b / 10), w / 2 + Math.cos(a) * 72, w / 2 + Math.sin(a) * 72 + 9); }
    c.font = '600 22px "Segoe UI", Arial'; c.fillText('bar', w / 2, w / 2 + 60);
  }), roughness: 0.6 }));
  const needle = mesh(new THREE.BoxGeometry(0.02, 0.36, 0.01), new THREE.MeshStandardMaterial({ color: 0xc0392b }), { cast: false }); needle.geometry.translate(0, 0.16, 0);
  needle.position.z = 0.01;
  const gbody = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.12, 40), M.steel); gbody.rotation.x = Math.PI / 2; gbody.position.z = -0.07;
  const gpipe = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 10), M.steel); gpipe.position.set(0, -0.85, -0.1);
  gauge.add(gbody, gface, needle, gpipe);
  gauge.position.set(CX0 + 0.2, CY + CR + 1.0, 0);
  G.gas.add(gauge);
  const gasLab = bench.label(gauge, { offset: new THREE.Vector3(0.85, -0.2, 0) });
  const tLab = bench.label(plate, { offset: new THREE.Vector3(0, 0.35, 0.4) });

  let v0 = 1, x0 = 0, t0 = 300;
  bench.draggable(piston, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { v0 = flat.state.V; x0 = p.x; },
    onDrag: p => flat.setV(v0 + (p.x - x0) / CL * 2),
    isEnabled: () => !locked('V') && flat.state.mode === 'gas' && flat.state.hold === 'T'
  });
  bench.draggable(knob, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { t0 = flat.state.T; x0 = p.x; },
    onDrag: p => flat.setT(t0 + (p.x - x0) * 300),
    isEnabled: () => !locked('T') && flat.state.mode === 'gas' && flat.state.hold !== 'T'
  });

  const tm = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), pos = new THREE.Vector3();
  let pX = CX0 + CL / 2;
  bench.onFrame(dt => {
    const st = flat.state, mode = st.mode, r = st.res;
    Object.entries(G).forEach(([k, g]) => { g.visible = k === mode; });
    lab.forEach(l => { l.show(mode === 'diffuse'); });
    gasLab.show(mode === 'gas'); tLab.show(mode === 'gas');
    if (mode === 'diffuse') {
      ['cold', 'hot'].forEach(k => {
        const d = flat.dye[k], { im, hs } = inks[k];
        d.forEach(([x, y], i) => { pos.set(x * SC, hs[i] * 0.9 + 0.05, y * SC); tm.compose(pos, q, one); im.setMatrixAt(i, tm); });
        im.instanceMatrix.needsUpdate = true;
      });
    }
    if (mode === 'brown') grain.position.set(flat.pollen.x / 3.8 * 0.85, -flat.pollen.y / 3.8 * 0.85, 0.002);
    if (mode === 'gas') {
      const L = st.V / 2 * CL;
      pX += (CX0 + L - pX) * Math.min(1, dt * 6);
      piston.position.x = pX + 0.06;
      const sp = 1.2 * Math.sqrt(st.T / 300);
      const len = pX - CX0;
      gp.forEach((g, i) => {
        g.p.x += g.v.x * sp * dt / Math.max(0.3, len) * 1.0; g.p.y += g.v.y * sp * dt / CR * 0.5; g.p.z += g.v.z * sp * dt / CR * 0.5;
        if (g.p.x < 0) { g.p.x = -g.p.x; g.v.x = Math.abs(g.v.x); } if (g.p.x > 1) { g.p.x = 2 - g.p.x; g.v.x = -Math.abs(g.v.x); }
        if (g.p.y * g.p.y + g.p.z * g.p.z > 0.8) { const n = new THREE.Vector3(0, g.p.y, g.p.z).normalize(); g.v.addScaledVector(n, -2 * g.v.dot(n)); g.p.y *= 0.98; g.p.z *= 0.98; }
        pos.set(CX0 + 0.06 + g.p.x * (len - 0.12), CY + g.p.y * CR, g.p.z * CR);
        tm.compose(pos, q, one); gasIm.setMatrixAt(i, tm);
      });
      gasIm.instanceMatrix.needsUpdate = true;
      needle.rotation.z = 1.5 * Math.PI - Math.PI * (0.75 + 1.5 * Math.min(3, r.p) / 3);   // same angle as the printed scale
      knob.rotation.z = -((st.T - 200) / 300) * Math.PI * 1.5 + Math.PI * 0.75;
      gasLab.text = `p = ${I18N.num(r.p, 2)} bar`;
      tLab.text = `T = ${I18N.num(st.T, 0)} K`;
    }
  });

  function sync() {
    lab.forEach(l => { l.text = T({ cold: { de: 'kalt (10 °C)', zh: '冷水（10 °C）', en: 'cold (10 °C)' }, hot: { de: 'heiß (70 °C)', zh: '热水（70 °C）', en: 'hot (70 °C)' } }[l.k]); });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.particles3d = function (init) {
  const flat = window.Sims.particles(init);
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
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot is-wide' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); hint.textContent = T(flat.state.mode === 'gas' ? STR.view : STR.view2); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(flat.state.mode === 'gas' ? STR.view : STR.view2);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
