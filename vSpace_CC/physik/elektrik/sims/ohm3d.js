/* Elektrizität – 3D set-up for Ohm's law (ES module). A power supply with a knob (drag it left/right to set 0…12 V),
   a test object on a holder (resistor with colour bands or a small bulb that glows), an ammeter in series and a
   voltmeter in parallel (two yellow multimeters), connected by red, black and blue leads. Click the test object to
   swap it. Physics, controls and graph from sims/ohm.js. Registers window.Sims.ohm3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Drehknopf ziehen: Spannung · Klick auf das Bauteil: wechseln · sonst ziehen: drehen', zh: '拖动旋钮：调电压 · 点击元件：更换 · 拖动其他地方：旋转视角', en: 'Drag the knob: voltage · click the component: swap · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Diagramm', zh: '图像', en: 'Graph' },
  amp:   { de: 'Amperemeter', zh: '电流表', en: 'ammeter' },
  volt:  { de: 'Voltmeter', zh: '电压表', en: 'voltmeter' }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  board:  new THREE.MeshStandardMaterial({ color: 0xc9ced3, roughness: 0.55 }),
  block:  new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.38 }),
  contact:new THREE.MeshStandardMaterial({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9 }),
  red:    new THREE.MeshStandardMaterial({ color: 0xc62a24, roughness: 0.4 }),
  black:  new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.42 }),
  blue:   new THREE.MeshStandardMaterial({ color: 0x1f4fb0, roughness: 0.4 }),
  yellow: new THREE.MeshStandardMaterial({ color: 0xf0b622, roughness: 0.55 }),
  psu:    new THREE.MeshStandardMaterial({ color: 0xd3d6d9, roughness: 0.48 }),
  psuDark:new THREE.MeshStandardMaterial({ color: 0x33373c, roughness: 0.5 }),
  knob:   new THREE.MeshStandardMaterial({ color: 0x1c1e21, roughness: 0.35 }),
  beige:  new THREE.MeshStandardMaterial({ color: 0xd9c59a, roughness: 0.5 }),
  glass:  new THREE.MeshPhysicalMaterial({ color: 0xeef3fa, roughness: 0.08, transparent: true, opacity: 0.45 })
};

function lcd(w, h) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 200;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return { c, tex, mesh: new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })) };
}

/* ---------- power supply with a draggable knob ---------- */
function makePSU() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(2.3, 1.25, 1.7, 4, 0.08), M.psu);
  body.position.y = 0.675;
  const front = mesh(new THREE.BoxGeometry(2.1, 1.05, 0.02), M.psuDark, { cast: false });
  front.position.set(0, 0.69, 0.855);
  const d = lcd(1.1, 0.43);
  d.mesh.position.set(-0.35, 0.92, 0.867);
  const knobG = new THREE.Group();
  knobG.position.set(0.65, 0.9, 0.92);
  const knob = mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.14, 28), M.knob);
  knob.rotation.x = Math.PI / 2;
  const mark = mesh(new THREE.BoxGeometry(0.03, 0.14, 0.01), new THREE.MeshStandardMaterial({ color: 0xf2f2ee }), { cast: false });
  mark.position.set(0, 0.08, 0.075);
  knobG.add(knob, mark);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.4), new THREE.MeshBasicMaterial({ visible: false }));
  knobG.add(grip);
  const sockets = {};
  [['plus', -0.55, M.red], ['minus', 0.05, M.blue]].forEach(([k, x, mat]) => {
    const s = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.12, 24), mat);
    s.rotation.x = Math.PI / 2;
    s.position.set(x, 0.29, 0.91);
    g.add(s);
    sockets[k] = s;
  });
  g.add(body, front, d.mesh, knobG);
  let last = '';
  const set = U => {
    const t = U.toFixed(1);
    if (t === last) return;
    last = t;
    const c = d.c.getContext('2d');
    c.fillStyle = '#0d0f0e'; c.fillRect(0, 0, 512, 200);
    c.font = 'bold 120px "Consolas", "Courier New", monospace'; c.textBaseline = 'middle';
    c.fillStyle = '#5dff8a'; c.textAlign = 'right'; c.fillText(t, 380, 104);
    c.font = '600 56px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left'; c.fillText('V', 400, 120);
    d.tex.needsUpdate = true;
    knobG.rotation.z = -(U / 12) * Math.PI * 1.5 + Math.PI * 0.75;
  };
  return { group: g, sockets, knobG, set };
}

/* ---------- multimeter (fixed mode) ---------- */
function makeMultimeter(mode) {
  const g = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.rotation.x = 0.25;
  tilt.position.y = 0.2;
  g.add(tilt);
  tilt.add(mesh(new RoundedBoxGeometry(1.55, 0.34, 2.3, 4, 0.1), M.yellow));
  const ang = mode === 'V' ? 1.15 : 1.5;
  const panelTex = makeCanvasTexture(512, 760, (c, w, h) => {
    c.fillStyle = '#2b2e33'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#121416'; c.fillRect(36, 40, w - 72, 210);
    c.strokeStyle = '#9aa0a6'; c.lineWidth = 3;
    c.beginPath(); c.arc(w / 2, 430, 120, Math.PI * 0.8, Math.PI * 2.2); c.stroke();
    c.fillStyle = '#e8eaec'; c.font = '600 34px "Segoe UI", Arial, sans-serif'; c.textAlign = 'center';
    [['OFF', 0.8], ['V⎓', 1.15], ['mA⎓', 1.5], ['Ω', 1.85], ['V~', 2.2]].forEach(([t, a]) => c.fillText(t, w / 2 + Math.cos(Math.PI * a) * 165, 440 + Math.sin(Math.PI * a) * 165));
    c.font = '700 30px "Segoe UI", Arial, sans-serif';
    c.fillStyle = '#e8eaec'; c.fillText('COM', w * 0.3, 700);
    c.fillStyle = '#ff6b5e'; c.fillText(mode === 'V' ? 'V' : 'mA', w * 0.7, 700);
  });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.93), new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.6 }));
  panel.rotation.x = -Math.PI / 2;
  panel.position.y = 0.172;
  tilt.add(panel);
  const d = lcd(1.08, 0.42);
  d.mesh.rotation.x = -Math.PI / 2;
  d.mesh.position.set(0, 0.175, -0.68);
  tilt.add(d.mesh);
  const dial = mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.08, 32), M.knob);
  dial.position.set(0, 0.21, 0.13);
  const ptr = mesh(new THREE.BoxGeometry(0.05, 0.02, 0.26), new THREE.MeshStandardMaterial({ color: 0xf2f2ee }), { cast: false });
  ptr.position.set(0, 0.255, 0.13);
  // pointer towards the chosen mode (panel angle a → direction in the panel plane)
  ptr.rotation.y = -(Math.PI * ang) - Math.PI / 2;
  ptr.position.x += Math.cos(Math.PI * ang) * 0.06; ptr.position.z += Math.sin(Math.PI * ang) * 0.06;
  tilt.add(dial, ptr);
  const sockets = {};
  [['com', -0.26, M.black], ['hi', 0.26, M.red]].forEach(([k, x, mat]) => {
    const s = mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.06, 20), mat);
    s.position.set(x, 0.2, 0.83);
    tilt.add(s);
    sockets[k] = s;
  });
  let last = '';
  const set = v => {
    const t = mode === 'V' ? v.toFixed(2) : v.toFixed(1);
    if (t === last) return;
    last = t;
    const c = d.c.getContext('2d');
    c.fillStyle = '#b9c7a8'; c.fillRect(0, 0, 512, 200);
    c.fillStyle = '#1d2418';
    c.font = 'bold 104px "Consolas", "Courier New", monospace'; c.textAlign = 'right'; c.textBaseline = 'middle';
    c.fillText(t, 370, 108);
    c.font = '700 48px "Segoe UI", Arial, sans-serif'; c.textAlign = 'left';
    c.fillText(mode === 'V' ? 'V' : 'mA', 392, 128);
    c.font = '600 30px "Segoe UI", Arial, sans-serif'; c.fillText('DC', 24, 40);
    d.tex.needsUpdate = true;
  };
  set(0);
  return { group: g, sockets, set };
}

/** Lead with plugs, arching from a to b. */
function makeLead(a, b, mat, lift = 0.6, bow = 0) {
  const up = new THREE.Vector3(0, 1, 0);
  const mid = a.clone().lerp(b, 0.5); mid.y = Math.max(a.y, b.y) + lift * 0.4; mid.z += bow;
  const pts = [a.clone().add(up.clone().multiplyScalar(0.2)), a.clone().add(up.clone().multiplyScalar(0.45)), mid, b.clone().add(up.clone().multiplyScalar(0.45)), b.clone().add(up.clone().multiplyScalar(0.2))];
  const g = new THREE.Group();
  g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 60, 0.03, 8), mat));
  [a, b].forEach(p => { const plug = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat); plug.position.copy(p).add(new THREE.Vector3(0, 0.11, 0)); g.add(plug); });
  return g;
}
/** Lead into a horizontal socket on a front panel: leaves along +z first. */
function makeFrontLead(a, b, mat) {
  const pts = [a.clone(), a.clone().add(new THREE.Vector3(0, -0.05, 0.35)), a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, 0, 0.5)).setY(0.18), b.clone().add(new THREE.Vector3(0, 0.45, 0)), b.clone().add(new THREE.Vector3(0, 0.2, 0))];
  const g = new THREE.Group();
  g.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 60, 0.03, 8), mat));
  const plug = mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.22, 16), mat); plug.position.copy(b).add(new THREE.Vector3(0, 0.11, 0)); g.add(plug);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 8.0, 9.6), target: new THREE.Vector3(0.2, 0.3, 0.6),
    fov: 34, minDistance: 5, maxDistance: 22, designAspect: 1.6
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  /* ---------- holder with the test object ---------- */
  const holder = new THREE.Group();
  const hb = mesh(new RoundedBoxGeometry(2.2, 0.3, 0.9, 3, 0.04), M.block);
  hb.position.y = 0.15;
  holder.add(hb);
  const posts = [-0.8, 0.8].map(x => { const p = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 14), M.contact); p.position.set(x, 0.5, 0); holder.add(p); const s = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.1, 18), M.contact); s.position.set(x, 0.32, 0.32); holder.add(s); return s; });
  const resistor = new THREE.Group();
  const rBody = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.9, 24), M.beige);
  rBody.rotation.z = Math.PI / 2;
  rBody.position.y = 0.72;
  const wire = mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.6, 8), M.contact);
  wire.rotation.z = Math.PI / 2;
  wire.position.y = 0.72;
  resistor.add(rBody, wire);
  const bandMats = [0, 1, 2, 3].map(() => new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.5 }));
  const bands = [-0.27, -0.12, 0.03, 0.3].map((x, i) => { const b = mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.06, 24), bandMats[i]); b.rotation.z = Math.PI / 2; b.position.set(x, 0.72, 0); resistor.add(b); return b; });
  void bands;
  const lamp = new THREE.Group();
  const sock = mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.3, 24), M.contact);
  sock.position.y = 0.45;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 20), M.glass);
  bulb.position.y = 0.88;
  const filMat = new THREE.MeshStandardMaterial({ color: 0x553311, emissive: 0x000000 });
  const fil = mesh(new THREE.TorusGeometry(0.08, 0.012, 6, 16, Math.PI), filMat, { cast: false });
  fil.position.y = 0.86;
  const glow = new THREE.PointLight(0xffc870, 0, 4);
  glow.position.y = 0.9;
  const lw = [-1, 1].map(s => { const w = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.7, 6), M.contact); w.rotation.z = s * 1.1; w.position.set(s * 0.45, 0.55, 0); return w; });
  lamp.add(sock, bulb, fil, glow, ...lw);
  holder.add(resistor, lamp);
  holder.position.set(0.4, 0, 0);
  scene.add(holder);
  const compLab = bench.label(holder, { offset: new THREE.Vector3(0, 1.45, 0) });
  bench.pickable(holder, () => flat.nextComp(), { isEnabled: () => !flat.state.locked.includes('comp') });

  /* ---------- power supply and meters ---------- */
  const psu = makePSU();
  psu.group.position.set(-4.2, 0, -0.9);
  psu.group.rotation.y = 0.15;
  scene.add(psu.group);
  const am = makeMultimeter('A');
  am.group.position.set(4.6, 0, -0.5);
  am.group.rotation.y = -0.3;
  const vm = makeMultimeter('V');
  vm.group.position.set(0.4, 0, 2.6);
  scene.add(am.group, vm.group);
  const amLab = bench.label(am.group, { offset: new THREE.Vector3(0, 1.0, -0.6) });
  const vmLab = bench.label(vm.group, { offset: new THREE.Vector3(0, 0.9, -0.7) });

  let u0 = 0, x0d = 0;
  bench.draggable(psu.knobG, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { u0 = flat.state.U; x0d = p.x; },
    onDrag: p => flat.setU(u0 + (p.x - x0d) * 6),
    isEnabled: () => !flat.state.locked.includes('U')
  });

  // leads (built once all groups have their world matrices)
  scene.updateMatrixWorld(true);
  const wp = o => o.getWorldPosition(new THREE.Vector3());
  const [pl, pr] = posts.map(wp);
  scene.add(makeFrontLead(wp(psu.sockets.plus), wp(am.sockets.hi), M.red));
  scene.add(makeLead(wp(am.sockets.com), pr, M.black, 1.2, -0.6));
  scene.add(makeFrontLead(wp(psu.sockets.minus), pl, M.blue));
  scene.add(makeLead(wp(vm.sockets.hi), pl.clone().add(new THREE.Vector3(-0.12, 0, 0)), M.red, 0.6, 0.4));
  scene.add(makeLead(wp(vm.sockets.com), pr.clone().add(new THREE.Vector3(0.12, 0, 0)), M.black, 0.6, 0.4));

  const BAND = { r50: [0x2e8b57, 0x000000, 0x000000, 0xc9a04a], r100: [0x8b4513, 0x000000, 0x8b4513, 0xc9a04a] };
  bench.onFrame(() => {
    const st = flat.state, r = st.res;
    psu.set(st.U);
    am.set(r.shownI);
    vm.set(r.shownU);
    amLab.text = `${T(STR.amp)}: ${I18N.num(r.shownI, 1)} mA`;
    vmLab.text = `${T(STR.volt)}: ${I18N.num(r.shownU, 2)} V`;
    const k = Math.min(1, r.P / 1.2);
    filMat.emissive.setRGB(1.0 * k, 0.6 * k, 0.2 * k);
    glow.intensity = st.comp === 'lamp' ? 3 * k * k : 0;
  });

  function sync() {
    const st = flat.state;
    const isLamp = st.comp === 'lamp';
    resistor.visible = !isLamp;
    lamp.visible = isLamp;
    if (!isLamp) BAND[st.comp].forEach((c, i) => bandMats[i].color.setHex(c));
    compLab.text = T(flat.COMPS[st.comp].name);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ohm3d = function (init) {
  const flat = window.Sims.ohm(init);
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
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};

export { M, mesh, lcd, makePSU, makeMultimeter, makeLead, makeFrontLead };
