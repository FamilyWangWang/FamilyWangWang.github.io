/* Elektrik – 3D induction bench (ES module). One setup per mode, all at the centre of the bench; only the current one
   is shown.
   magnet: coil on a stand, centre-zero voltmeter with a moving needle, bar magnet on the coil axis (drag it along the
           axis; 1 m = 6 scene units, so the 25 cm travel is 1.5 units).
   gen   : two magnet blocks, a coil that turns about the vertical axis with a crank on top (click: start / stop),
           slip rings or a commutator with brushes, an oscilloscope.
   trafo : U-shaped iron core with primary (red) and secondary (blue) coil, a yoke (click: put on / take off),
           power supply, voltmeter and a lamp.
   Physics, controls and 2D views from sims/induction.js. Registers window.Sims.induction3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  magnet: { de: 'Magnet entlang der Spulenachse ziehen · sonst ziehen: drehen', zh: '沿线圈轴线拖动磁铁 · 拖动其他地方：旋转视角', en: 'Drag the magnet along the coil axis · drag elsewhere: rotate' },
  gen:    { de: 'Kurbel anklicken: drehen / anhalten · sonst ziehen: drehen', zh: '点击手柄：转动 / 停下 · 拖动其他地方：旋转视角', en: 'Click the crank: turn / stop · drag elsewhere: rotate' },
  motor:  { de: 'Spule anklicken: Strom ein / aus · sonst ziehen: drehen', zh: '点击线圈：接通 / 断开电流 · 拖动其他地方：旋转视角', en: 'Click the coil: current on / off · drag elsewhere: rotate' },
  lorentz:{ de: 'Magnete anklicken: umdrehen · Leiter anklicken: Stromrichtung umkehren · sonst ziehen: drehen', zh: '点击磁铁：调头 · 点击导体：改变电流方向 · 拖动其他地方：旋转视角', en: 'Click the magnets: turn round · click the conductor: reverse the current · drag elsewhere: rotate' },
  trafo:  { de: 'Joch anklicken: auflegen / abnehmen · sonst ziehen: drehen', zh: '点击铁轭：装上 / 取下 · 拖动其他地方：旋转视角', en: 'Click the yoke: put on / take off · drag elsewhere: rotate' },
  reset:  { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem:  { de: 'Schema', zh: '示意图', en: 'Diagram' }
};
const SC = 6;          // scene units per metre (magnet mode)
const CX = 0.25;       // coil centre x

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark:   new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45, metalness: 0.2 }),
  steel:  new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  copper: new THREE.MeshStandardMaterial({ color: 0xb8692c, metalness: 0.7, roughness: 0.35 }),
  red:    new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  green:  new THREE.MeshStandardMaterial({ color: 0x27ae60, roughness: 0.45 }),
  blue:   new THREE.MeshStandardMaterial({ color: 0x1f5fd6, roughness: 0.45 }),
  case:   new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }),
  iron:   new THREE.MeshStandardMaterial({ color: 0x6d737a, metalness: 0.6, roughness: 0.45 }),
  wireR:  new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.6 }),
  wireB:  new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.6 }),
  base:   new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.7 })
};
function screen(w, h, pw, ph) {
  const tex = makeCanvasTexture(w, h, () => {});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  let shown = '';
  return { mesh: m, draw(key, fn) { if (key === shown) return; shown = key; fn(tex.image.getContext('2d'), w, h); tex.needsUpdate = true; } };
}
function wire(points, mat) {
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), 40, 0.018, 6), mat);
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.2, 2.7, 5.4), target: new THREE.Vector3(0.1, 0.65, 0),
    fov: 34, minDistance: 2.5, maxDistance: 14, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { magnet: new THREE.Group(), gen: new THREE.Group(), trafo: new THREE.Group(), lorentz: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* ---------- magnet + coil ---------- */
  const AX = 0.55;   // axis height
  const coilG = new THREE.Group();
  const tube = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.66, 32, 1, true), M.copper); tube.rotation.z = Math.PI / 2;
  for (let i = 0; i < 2; i++) { const fl = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 32), M.dark); fl.rotation.z = Math.PI / 2; fl.position.x = i ? 0.35 : -0.35; coilG.add(fl); }
  const inner = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.7, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x333333, side: THREE.DoubleSide })); inner.rotation.z = Math.PI / 2;
  coilG.add(tube, inner);
  coilG.position.set(CX, AX, 0);
  const coilFoot = mesh(new RoundedBoxGeometry(0.8, 0.2, 0.6, 2, 0.03), M.dark); coilFoot.position.set(CX, 0.1, 0);
  G.magnet.add(coilG, coilFoot);
  const coilLab = bench.label(coilG, { offset: new THREE.Vector3(0, 0.55, 0) });
  // magnet (length 0.72 units = 12 cm), the facing pole at the +x end
  const mag = new THREE.Group();
  const halfA = mesh(new RoundedBoxGeometry(0.36, 0.2, 0.2, 2, 0.02), M.red); halfA.position.x = -0.18;
  const halfB = mesh(new RoundedBoxGeometry(0.36, 0.2, 0.2, 2, 0.02), M.green); halfB.position.x = -0.54;
  const mgrip = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.4), new THREE.MeshBasicMaterial({ visible: false })); mgrip.position.x = -0.36;
  mag.add(halfA, halfB, mgrip);
  G.magnet.add(mag);
  const magLab = bench.label(mag, { offset: new THREE.Vector3(-0.36, 0.4, 0) });
  const rail = mesh(new RoundedBoxGeometry(2.6, 0.05, 0.3, 2, 0.02), M.base); rail.position.set(-0.6, AX - 0.14, 0);
  const railLegs = [-1.7, 0.5].map(x => { const l = mesh(new THREE.CylinderGeometry(0.03, 0.03, AX - 0.14, 8), M.steel); l.position.set(x, (AX - 0.14) / 2, 0); return l; });
  G.magnet.add(rail, ...railLegs);
  let dragT = 0;
  bench.draggable(mag, {
    planeY: AX,
    onDragStart: () => { dragT = performance.now(); },
    onDrag: p => { const now = performance.now(), dt = (now - dragT) / 1000; dragT = now; flat.dragTo((p.x - CX) / SC, dt); },
    onDragEnd: () => flat.dragEnd(),
    isEnabled: () => flat.state.mode === 'magnet' && !locked('move') && !flat.moving
  });
  // voltmeter
  const vm = new THREE.Group();
  const vbox = mesh(new RoundedBoxGeometry(1.1, 0.8, 0.45, 3, 0.05), M.case); vbox.position.y = 0.4;
  const dialS = screen(512, 300, 0.9, 0.53); dialS.mesh.position.set(0, 0.5, 0.228);
  const needle = mesh(new THREE.BoxGeometry(0.012, 0.36, 0.01), M.red, { cast: false }); needle.geometry.translate(0, 0.18, 0);
  needle.position.set(0, 0.3, 0.24);
  vm.add(vbox, dialS.mesh, needle);
  vm.position.set(1.65, 0, 0.2); vm.rotation.y = -0.35;
  G.magnet.add(vm);
  dialS.draw('d', (c, w, h) => {
    c.fillStyle = '#f7f5ef'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#222'; c.fillStyle = '#222'; c.lineWidth = 3; c.font = '700 28px "Segoe UI", Arial'; c.textAlign = 'center';
    const cx = w / 2, cy = h * 0.68, R = 190;
    c.beginPath(); c.arc(cx, cy, R, Math.PI * 1.25, Math.PI * 1.75); c.stroke();
    for (let i = -15; i <= 15; i++) {
      const a = -Math.PI / 2 + i / 15 * Math.PI / 4, L = i % 5 === 0 ? 26 : 14;
      c.lineWidth = i % 5 === 0 ? 3 : 1.5;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.lineTo(cx + Math.cos(a) * (R - L), cy + Math.sin(a) * (R - L)); c.stroke();
      if (i % 5 === 0) c.fillText(String(i), cx + Math.cos(a) * (R + 26), cy + Math.sin(a) * (R + 26) + 8);
    }
    c.font = '700 30px "Segoe UI", Arial'; c.fillText('mV', cx, cy + 50);
  });
  G.magnet.add(wire([[CX + 0.35, AX - 0.25, 0.2], [CX + 0.7, 0.05, 0.4], [1.3, 0.05, 0.5], [1.4, 0.2, 0.42]], M.wireR));
  G.magnet.add(wire([[CX - 0.35, AX - 0.25, 0.2], [CX - 0.1, 0.03, 0.6], [1.2, 0.03, 0.65], [1.55, 0.2, 0.42]], M.wireB));

  /* ---------- generator ---------- */
  const gb = mesh(new RoundedBoxGeometry(2.2, 0.12, 1.2, 2, 0.03), M.base); gb.position.set(-0.4, 0.06, 0);
  const pmN = mesh(new RoundedBoxGeometry(0.3, 0.8, 0.7, 2, 0.03), M.red); pmN.position.set(-1.25, 0.6, 0);
  const pmS = mesh(new RoundedBoxGeometry(0.3, 0.8, 0.7, 2, 0.03), M.green); pmS.position.set(0.45, 0.6, 0);
  G.gen.add(gb, pmN, pmS);
  const rotor = new THREE.Group();
  const frameW = 0.9, frameH = 0.6;
  [[0, frameH / 2, frameW, 0.06], [0, -frameH / 2, frameW, 0.06]].forEach(([x, y, w, t]) => { const b = mesh(new THREE.BoxGeometry(w, t, 0.06), M.copper); b.position.set(x, y, 0); rotor.add(b); });
  [[-frameW / 2], [frameW / 2]].forEach(([x]) => { const b = mesh(new THREE.BoxGeometry(0.06, frameH, 0.06), M.copper); b.position.set(x, 0, 0); rotor.add(b); });
  const shaft = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.3, 10), M.steel); shaft.position.y = 0.05; rotor.add(shaft);
  const crankArm = mesh(new THREE.BoxGeometry(0.3, 0.04, 0.05), M.dark); crankArm.position.set(0.15, 0.72, 0);
  const crankKnob = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.18, 12), M.red); crankKnob.position.set(0.3, 0.8, 0);
  const cgrip = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); cgrip.position.set(0.2, 0.75, 0);
  const rgripG = new THREE.Mesh(new THREE.BoxGeometry(frameW, frameH, 0.25), new THREE.MeshBasicMaterial({ visible: false }));   // easier to click the hollow coil
  rotor.add(crankArm, crankKnob, cgrip, rgripG);
  const ringA = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20), M.copper); ringA.position.y = -0.45;
  const ringB = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20), M.copper); ringB.position.y = -0.53;
  const commut = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 20, 1, false, 0.15, Math.PI - 0.3), M.copper); commut.position.y = -0.49;
  const commut2 = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 20, 1, false, Math.PI + 0.15, Math.PI - 0.3), M.copper); commut2.position.y = -0.49;
  rotor.add(ringA, ringB, commut, commut2);
  rotor.position.set(-0.4, 0.75, 0);
  G.gen.add(rotor);
  const brushA = mesh(new THREE.BoxGeometry(0.12, 0.04, 0.05), M.dark); brushA.position.set(-0.27, 0.3, 0);
  const brushB = mesh(new THREE.BoxGeometry(0.12, 0.04, 0.05), M.dark); brushB.position.set(-0.27, 0.22, 0);
  G.gen.add(brushA, brushB);
  bench.pickable(rotor, () => flat.toggleRun(), { isEnabled: () => (flat.state.mode === 'gen' || flat.state.mode === 'motor') && !locked('run') });
  const genLab = bench.label(rotor, { offset: new THREE.Vector3(0, 0.75, 0) });
  const scope = new THREE.Group();
  const sbox = mesh(new RoundedBoxGeometry(1.2, 0.8, 0.6, 3, 0.05), new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.5 })); sbox.position.y = 0.4;
  const sscr = screen(512, 320, 0.95, 0.6); sscr.mesh.position.set(0, 0.42, 0.302);
  scope.add(sbox, sscr.mesh);
  scope.position.set(1.45, 0, 0.1); scope.rotation.y = -0.4;
  G.gen.add(scope);
  const msup = new THREE.Group();
  const msbox = mesh(new RoundedBoxGeometry(0.9, 0.55, 0.6, 3, 0.05), M.case); msbox.position.y = 0.275;
  const msscr = screen(320, 140, 0.6, 0.26); msscr.mesh.position.set(0, 0.32, 0.302);
  msup.add(msbox, msscr.mesh); msup.position.set(1.45, 0, 0.1); msup.rotation.y = -0.4;
  G.gen.add(msup);
  G.gen.add(wire([[-0.2, 0.3, 0], [0.3, 0.1, 0.4], [0.9, 0.05, 0.5], [1.15, 0.25, 0.35]], M.wireR));
  G.gen.add(wire([[-0.2, 0.22, 0], [0.3, 0.04, 0.55], [0.9, 0.03, 0.65], [1.25, 0.25, 0.38]], M.wireB));

  /* ---------- transformer ---------- */
  const legH = 1.0, legW = 0.26;
  const legL = mesh(new THREE.BoxGeometry(legW, legH, legW), M.iron); legL.position.set(-0.45, 0.2 + legH / 2, 0);
  const legR = mesh(new THREE.BoxGeometry(legW, legH, legW), M.iron); legR.position.set(0.45, 0.2 + legH / 2, 0);
  const bottom = mesh(new THREE.BoxGeometry(1.16, 0.2, legW), M.iron); bottom.position.set(0, 0.1, 0);
  const yoke = mesh(new THREE.BoxGeometry(1.16, 0.2, legW), M.iron);
  G.trafo.add(legL, legR, bottom, yoke);
  bench.pickable(yoke, () => flat.setYoke(!flat.state.yoke), { isEnabled: () => flat.state.mode === 'trafo' && !locked('yoke') });
  const coilP = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.62, 28), M.red); coilP.position.set(-0.45, 0.62, 0);
  const coilS = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.62, 28), M.blue); coilS.position.set(0.45, 0.62, 0);
  G.trafo.add(coilP, coilS);
  const pLab = bench.label(coilP, { offset: new THREE.Vector3(-0.2, -0.75, 0.3) });
  const sLab = bench.label(coilS, { offset: new THREE.Vector3(0.2, -0.75, 0.3) });
  const psu = new THREE.Group();
  const pbox = mesh(new RoundedBoxGeometry(0.8, 0.5, 0.6, 3, 0.05), M.case); pbox.position.y = 0.25;
  const pscr = screen(320, 140, 0.55, 0.24); pscr.mesh.position.set(0, 0.3, 0.302);
  psu.add(pbox, pscr.mesh); psu.position.set(-1.55, 0, 0.3); psu.rotation.y = 0.35;
  const vm2 = new THREE.Group();
  const vbox2 = mesh(new RoundedBoxGeometry(0.8, 0.5, 0.6, 3, 0.05), M.case); vbox2.position.y = 0.25;
  const vscr = screen(320, 140, 0.55, 0.24); vscr.mesh.position.set(0, 0.3, 0.302);
  vm2.add(vbox2, vscr.mesh); vm2.position.set(1.45, 0, 0.45); vm2.rotation.y = -0.35;
  const lampG = new THREE.Group();
  const lbase = mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.12, 16), M.dark); lbase.position.y = 0.06;
  const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff2c0, emissive: 0x000000, transparent: true, opacity: 0.85 });
  const bulb = mesh(new THREE.SphereGeometry(0.12, 20, 14), bulbMat); bulb.position.y = 0.24;
  lampG.add(lbase, bulb); lampG.position.set(1.25, 0, -0.45);
  G.trafo.add(psu, vm2, lampG);
  G.trafo.add(wire([[-1.3, 0.3, 0.4], [-0.9, 0.08, 0.4], [-0.6, 0.35, 0.25]], M.wireR));
  G.trafo.add(wire([[0.6, 0.35, 0.25], [0.9, 0.08, 0.45], [1.2, 0.3, 0.5]], M.wireB));
  const lampWire = wire([[0.6, 0.5, -0.2], [0.95, 0.06, -0.4], [1.2, 0.08, -0.45]], M.wireB);
  G.trafo.add(lampWire);
  const pLabBox = bench.label(psu, { offset: new THREE.Vector3(0, 0.75, 0) });
  const vLabBox = bench.label(vm2, { offset: new THREE.Vector3(0, 0.75, 0) });

  /* ---------- current balance (Lorentz force) ---------- */
  const lz = G.lorentz;
  lz.scale.setScalar(0.82);
  const lzBase = mesh(new RoundedBoxGeometry(1.8, 0.1, 1.0, 2, 0.03), M.dark); lzBase.position.set(-0.2, 0.05, 0);
  const lpost = mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 12), M.steel); lpost.position.set(-0.95, 1.0, -0.3);
  const larm = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 10), M.steel); larm.rotation.z = Math.PI / 2; larm.position.set(-0.45, 1.95, -0.3);
  const sensor = mesh(new RoundedBoxGeometry(0.5, 0.3, 0.3, 2, 0.04), new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.5 })); sensor.position.set(0, 1.85, -0.3);
  const fscr = screen(320, 140, 0.42, 0.18); fscr.mesh.position.set(0, 1.86, -0.145);
  const hangL = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 8), M.steel); hangL.position.set(-0.18, 1.25, -0.3);
  const hangR = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 8), M.steel); hangR.position.set(0.18, 1.25, -0.3);
  const cond = mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 12), M.copper); cond.rotation.z = Math.PI / 2; cond.position.set(0, 0.8, -0.3);
  const cgripL = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.2, 0.2), new THREE.MeshBasicMaterial({ visible: false })); cgripL.position.set(0, 0.8, -0.3);
  lz.add(lzBase, lpost, larm, sensor, fscr.mesh, hangL, hangR, cond, cgripL);
  const magG = new THREE.Group(); lz.add(magG);
  const magMeshes = [];
  for (let i = 0; i < 3; i++) {
    const top = mesh(new RoundedBoxGeometry(0.2, 0.2, 0.22, 2, 0.02), M.green), bot = mesh(new RoundedBoxGeometry(0.2, 0.2, 0.22, 2, 0.02), M.red);
    const yoke = mesh(new THREE.BoxGeometry(0.2, 0.06, 0.6), M.iron);
    top.position.set(0, 0.76, 0.19); bot.position.set(0, 0.76, -0.19); yoke.position.set(0, 0.63, 0);
    const g = new THREE.Group(); g.add(top, bot, yoke); magG.add(g); magMeshes.push({ g, top, bot });
  }
  magG.position.z = -0.3;
  const arrowMat = new THREE.MeshBasicMaterial({ color: 0xf1c40f });
  const arrow = new THREE.Group();
  const ashaft = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 8), arrowMat); ashaft.position.y = 0.5;
  const ahead = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 12), arrowMat);
  arrow.add(ashaft, ahead); arrow.position.set(0.55, 0.8, -0.3);
  lz.add(arrow);
  const lsup = new THREE.Group();
  const lsbox = mesh(new RoundedBoxGeometry(0.8, 0.5, 0.6, 3, 0.05), M.case); lsbox.position.y = 0.25;
  const lsscr = screen(320, 140, 0.55, 0.24); lsscr.mesh.position.set(0, 0.3, 0.302);
  lsup.add(lsbox, lsscr.mesh); lsup.position.set(1.3, 0, 0.35); lsup.rotation.y = -0.35;
  lz.add(lsup);
  lz.add(wire([[0.5, 0.8, -0.3], [0.8, 0.3, 0.1], [1.0, 0.05, 0.4], [1.05, 0.3, 0.5]], M.wireR));
  lz.add(wire([[-0.5, 0.8, -0.3], [-0.6, 0.1, 0.3], [0.6, 0.03, 0.75], [1.15, 0.3, 0.55]], M.wireB));
  bench.pickable(magG, () => flat.swapB(), { isEnabled: () => flat.state.mode === 'lorentz' && !locked('swapB') });
  bench.pickable(cgripL, () => flat.swapI(), { isEnabled: () => flat.state.mode === 'lorentz' && !locked('swapI') });
  const fLab = bench.label(sensor, { offset: new THREE.Vector3(0.75, -0.05, 0) });
  const lLab = bench.label(cond, { offset: new THREE.Vector3(0, -0.55, 0.3) });

  function digits(s, text, color) {
    s.draw(text + color, (c, w, h) => {
      c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, w, h);
      c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '700 70px "Consolas", monospace'; c.fillText(text, w / 2, h / 2 + 4);
    });
  }
  function drawScope(st, r) {
    const key = `${st.run ? Math.round(st.th * 20) : 'off'}|${st.Ng}|${st.f}|${st.comm}`;
    sscr.draw(key, (c, w, h) => {
      c.fillStyle = '#10202a'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#28404d'; c.lineWidth = 1;
      for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(i * w / 8, 0); c.lineTo(i * w / 8, h); c.stroke(); }
      for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, i * h / 4); c.lineTo(w, i * h / 4); c.stroke(); }
      if (!st.run) return;
      c.strokeStyle = '#5dff7a'; c.lineWidth = 4; c.beginPath();
      for (let i = 0; i <= 200; i++) {
        const back = (1 - i / 200) * 2, th = st.th - 2 * Math.PI * st.f * back;
        const s = Math.sin(th), u = r.Uhat * (st.comm ? Math.abs(s) : s);
        const x = i / 200 * w, y = h / 2 - u / (r.Uhat > 1 ? 2 : 1) * h / 2;
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    });
  }

  bench.onFrame(() => {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m || (k === 'gen' && m === 'motor'); });
    if (m === 'magnet') {
      mag.position.set(CX + st.x * SC, AX, 0);
      halfA.material = st.pol > 0 ? M.red : M.green; halfB.material = st.pol > 0 ? M.green : M.red;
      const v = Math.max(-1.1, Math.min(1.1, st.U / 15));
      needle.rotation.z = -v * Math.PI / 4;
    }
    if (m === 'gen' || m === 'motor') {
      rotor.rotation.y = st.th + (m === 'gen' ? Math.PI / 2 : 0);
      scope.visible = crankArm.visible = crankKnob.visible = m === 'gen'; msup.visible = m === 'motor';
      const ringsOn = !st.comm;
      ringA.visible = ringB.visible = ringsOn; commut.visible = commut2.visible = !ringsOn;
      drawScope(st, r);
    }
  });

  function sync() {
    const st = flat.state, r = st.res || {};
    coilLab.text = `N = ${st.N}`; coilLab.show(st.mode === 'magnet');
    magLab.text = st.pol > 0 ? 'S | N →' : 'N | S →'; magLab.show(st.mode === 'magnet');
    genLab.text = `N = ${st.Ng} · ${st.f} Hz`; genLab.show(st.mode === 'gen');
    if (st.mode === 'motor') digits(msscr, st.run ? `${st.upol > 0 ? '+' : '-'}${st.Um}.0 V` : '0.0 V', '#7dff6a');
    if (st.mode === 'lorentz') {
      const L = st.l / 8 * 0.7 + 0.25;
      cond.scale.y = L; cgripL.scale.x = L / 0.8;
      hangL.position.x = -L / 2 + 0.05; hangR.position.x = L / 2 - 0.05;
      magMeshes.forEach((mm, i) => {
        mm.g.visible = i < st.nm; mm.g.position.x = (i - (st.nm - 1) / 2) * 0.24;
        mm.top.material = st.bdir > 0 ? M.green : M.red; mm.bot.material = st.bdir > 0 ? M.red : M.green;
      });
      const F = r.F || 0;
      arrow.visible = Math.abs(F) > 0.01;
      const len = Math.min(0.7, Math.abs(F) / 60 * 0.7 + 0.08);
      arrow.scale.set(1, 1, 1); ashaft.scale.y = len; ashaft.position.y = len / 2; ahead.position.y = len + 0.07;
      arrow.rotation.z = F >= 0 ? 0 : Math.PI;
      arrow.position.set(L / 2 + 0.15, 0.8, -0.3);
      cond.position.y = 0.8 + F / 60 * 0.02;
      digits(fscr, `${I18N.num(Math.abs(F), 1)} mN`, '#7dff6a');
      digits(lsscr, `${st.idir > 0 ? '' : '-'}${I18N.num(st.Ia, 2)} A`, '#7dff6a');
      fLab.text = F === 0 ? 'F = 0' : `F = ${I18N.num(Math.abs(F), 1)} mN ${F > 0 ? '↑' : '↓'}`;
      lLab.text = `l = ${st.l} cm · B = ${I18N.num(r.B, 2)} T`;
    }
    fLab.show(st.mode === 'lorentz'); lLab.show(st.mode === 'lorentz');
    pLab.text = `N₁ = ${st.N1}`; sLab.text = `N₂ = ${st.N2}`;
    pLab.show(st.mode === 'trafo'); sLab.show(st.mode === 'trafo');
    pLabBox.text = `U₁`; vLabBox.text = `U₂`; pLabBox.show(st.mode === 'trafo'); vLabBox.show(st.mode === 'trafo');
    if (st.yoke) { yoke.position.set(0, 0.3 + legH, 0); yoke.rotation.set(0, 0, 0); }
    else { yoke.position.set(-0.2, 0.1, 0.75); yoke.rotation.set(0, 0.3, 0); }
    lampG.visible = lampWire.visible = st.load;
    bulbMat.emissive.setHex(st.load && r.U2 > 0.3 ? 0xffc040 : 0x000000);
    bulbMat.emissiveIntensity = Math.min(2, (r.U2 || 0) / 3);
    digits(pscr, `${I18N.num(6, 1)} V ${st.src === 'ac' ? '~' : '='}`, '#7dff6a');
    digits(vscr, `${I18N.num(r.U2 || 0, 2)} V`, '#7dff6a');
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.induction3d = function (init) {
  const flat = window.Sims.induction(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR[flat.state.mode]); schemTitle.textContent = T(STR.schem); };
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
