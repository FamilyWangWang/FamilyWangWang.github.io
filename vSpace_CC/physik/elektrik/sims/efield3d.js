/* Elektrik – 3D electrostatics bench (ES module). Physics, 2D view and controls from sims/efield.js.
   field: a flat glass tray with castor oil and semolina (1 cm = 0.1 units: 40 cm × 30 cm = 4 × 3), electrodes wired to
          a high-voltage supply; the semolina pattern is drawn from the real field. A test charge on an insulating rod
          can be dragged over the oil; a green arrow shows the direction of E.
   cap  : two round capacitor plates on insulating stands (plate size to scale 1 cm = 0.045 units, the gap enlarged:
          1 mm = 0.06 units); drag the right plate to change d. Voltage supply and charge meter.
   rc   : a board with the 100 µF capacitor, the resistor and a switch (click it); a monitor shows the U(t) curve.
   beam : an electron deflection tube: gun, deflection plates and a fluorescent screen (1 cm = 0.1 units, to scale).
   Registers window.Sims.efield3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  field: { de: 'Probeladung im Öl ziehen · sonst ziehen: drehen', zh: '在油面上拖动试探电荷 · 拖动其他地方：旋转视角', en: 'Drag the test charge in the oil · drag elsewhere: rotate' },
  cap:   { de: 'Rechte Platte ziehen: Abstand d · sonst ziehen: drehen', zh: '拖动右侧极板：改变间距 d · 拖动其他地方：旋转视角', en: 'Drag the right plate: distance d · drag elsewhere: rotate' },
  rc:    { de: 'Schalter anklicken: entladen · sonst ziehen: drehen', zh: '点击开关：开始放电 · 拖动其他地方：旋转视角', en: 'Click the switch: discharge · drag elsewhere: rotate' },
  beam:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: {
    field: { de: 'Feldlinienbild von oben', zh: '从上方看电场线', en: 'Field lines from above' },
    cap:   { de: 'Plattenkondensator im Schnitt', zh: '平行板电容器剖面图', en: 'Plate capacitor, cross-section' },
    rc:    { de: 'Spannung am Kondensator', zh: '电容器两端的电压', en: 'Voltage across the capacitor' },
    beam:  { de: 'Bahn der Elektronen (maßstäblich)', zh: '电子的轨迹（按比例）', en: 'Path of the electrons (to scale)' }
  },
  hv:    { de: 'Hochspannung', zh: '高压电源', en: 'High voltage' },
  sw:    { de: 'Schalter', zh: '开关', en: 'Switch' },
  meter: { de: 'Ladungsmesser', zh: '电荷计', en: 'Charge meter' }
};
const U = 0.1, OIL = 0.075, CU = 0.045, GU = 0.06, CY = 0.8;

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc4cad1, metalness: 0.9, roughness: 0.25 }),
  alu: new THREE.MeshStandardMaterial({ color: 0xd5dade, metalness: 0.55, roughness: 0.38 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a444, metalness: 0.85, roughness: 0.3 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.2, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  glassPlate: new THREE.MeshPhysicalMaterial({ color: 0xbfe6f2, transparent: true, opacity: 0.45, roughness: 0.08, depthWrite: false }),
  acryl: new THREE.MeshPhysicalMaterial({ color: 0xf4f8ff, transparent: true, opacity: 0.55, roughness: 0.1 }),
  red: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45 }),
  blue: new THREE.MeshStandardMaterial({ color: 0x2c63b8, roughness: 0.45 }),
  cable: new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.6 }),
  elko: new THREE.MeshStandardMaterial({ color: 0x1f4f9a, roughness: 0.4, metalness: 0.2 }),
  board: new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.6 }),
  screen: new THREE.MeshStandardMaterial({ color: 0x5f9a68, roughness: 0.5, emissive: 0x10301a }),
  beam: new THREE.MeshBasicMaterial({ color: 0x6fd0ff, transparent: true, opacity: 0.95, toneMapped: false })
};
function cable(scene, pts, mat = M.cable) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  const m = mesh(new THREE.TubeGeometry(curve, 40, 0.015, 6, false), mat, { receive: false });
  scene.add(m);
  return m;
}
function box(w, h, d, mat, r = 0.03) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 3.4, 4.3), target: new THREE.Vector3(0, 0.45, 0),
    fov: 36, minDistance: 2, maxDistance: 12, designAspect: 1.5, maxPolar: 1.4
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { field: new THREE.Group(), cap: new THREE.Group(), rc: new THREE.Group(), beam: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* ---------- field: semolina tray ---------- */
  const Wt = flat.W * U, Ht = flat.H * U;
  const tray = mesh(new THREE.BoxGeometry(Wt + 0.1, 0.012, Ht + 0.1), M.glass, { cast: false }); tray.position.y = 0.006;
  const walls = [[Wt + 0.1, 0, -(Ht / 2 + 0.05), 0], [Wt + 0.1, 0, Ht / 2 + 0.05, 0], [Ht + 0.1, -(Wt / 2 + 0.05), 0, 1], [Ht + 0.1, Wt / 2 + 0.05, 0, 1]]
    .map(([len, x, z, rot]) => { const w = mesh(new THREE.BoxGeometry(len, 0.1, 0.012), M.glass, { cast: false }); w.position.set(x, 0.05, z); if (rot) w.rotation.y = Math.PI / 2; return w; });
  const oilTex = makeCanvasTexture(1024, 768, () => {});
  oilTex.colorSpace = THREE.SRGBColorSpace;
  const oil = mesh(new THREE.PlaneGeometry(Wt, Ht), new THREE.MeshStandardMaterial({ map: oilTex, roughness: 0.25, metalness: 0 }), { cast: false });
  oil.rotation.x = -Math.PI / 2; oil.position.y = OIL;
  G.field.add(tray, ...walls, oil);
  const hv = box(1.3, 0.55, 0.6, M.case); hv.position.set(0, 0.275, -2.25);
  const hvPanel = mesh(new THREE.PlaneGeometry(1.1, 0.3), new THREE.MeshStandardMaterial({ color: 0x2d3540, roughness: 0.6 })); hvPanel.position.set(0, 0.3, -1.949);
  const sockR = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 14), M.red); sockR.rotation.x = Math.PI / 2; sockR.position.set(-0.35, 0.12, -1.94);
  const sockB = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.05, 14), M.blue); sockB.rotation.x = Math.PI / 2; sockB.position.set(0.35, 0.12, -1.94);
  G.field.add(hv, hvPanel, sockR, sockB);
  const hvLab = bench.label(hv, { offset: new THREE.Vector3(0, 0.5, 0) });
  // electrodes for each arrangement (rebuilt when the arrangement changes)
  const elGroup = new THREE.Group(); G.field.add(elGroup);
  const elLabels = [];
  let builtCfg = '';
  function buildElectrodes() {
    const st = flat.state;
    if (builtCfg === st.cfg + I18N.lang) return;
    builtCfg = st.cfg + I18N.lang;
    elGroup.clear();
    elLabels.forEach(l => l.remove()); elLabels.length = 0;
    const toHV = (x, z, pos) => cable(elGroup, [[x, 0.32, z], [x * 0.7, 0.45, z - 0.6], [pos ? -0.35 : 0.35, 0.3, -1.6], [pos ? -0.35 : 0.35, 0.12, -1.92]], pos ? M.red : M.blue);
    if (st.cfg === 'plates') {
      [[-flat.PX, true], [flat.PX, false]].forEach(([x, pos]) => {
        const p = mesh(new THREE.BoxGeometry(0.03, 0.12, 2 * flat.PL * U), M.steel); p.position.set(x * U, OIL + 0.02, 0);
        const post = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.25, 8), M.steel); post.position.set(x * U, OIL + 0.18, -flat.PL * U + 0.05);
        elGroup.add(p, post);
        toHV(x * U, -flat.PL * U + 0.05, pos);
        const l = bench.label(post, { offset: new THREE.Vector3(0, 0.22, 0) }); l.text = pos ? '+' : '−'; elLabels.push(l);
      });
      hvLab.text = `${T(STR.hv)}: U = 2 kV`;
    } else {
      flat.charges().forEach(([x, y, q]) => {
        const g = new THREE.Group();
        const tip = mesh(new THREE.SphereGeometry(0.045, 16, 12), M.steel); tip.position.y = OIL + 0.01;
        const pin = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.3, 8), M.steel); pin.position.y = OIL + 0.16;
        g.add(tip, pin); g.position.set(x * U, 0, y * U);
        elGroup.add(g);
        toHV(x * U, y * U, q > 0);
        const l = bench.label(pin, { offset: new THREE.Vector3(0, 0.25, 0) }); l.text = `${q > 0 ? '+' : '−'}10 nC`; elLabels.push(l);
      });
      hvLab.text = T(STR.hv);
    }
    const c = oilTex.image.getContext('2d');
    flat.drawField(c, oilTex.image.width, oilTex.image.height);
    oilTex.needsUpdate = true;
  }
  const probe = new THREE.Group();
  const pball = mesh(new THREE.SphereGeometry(0.035, 16, 12), M.brass); pball.position.y = OIL + 0.035;
  const prod = mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.55, 8), M.acryl); prod.position.y = OIL + 0.33;
  const phandle = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 12), M.dark); phandle.position.y = OIL + 0.66;
  const pgrip = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.8, 8), new THREE.MeshBasicMaterial({ visible: false })); pgrip.position.y = OIL + 0.4;
  probe.add(pball, prod, phandle, pgrip);
  G.field.add(probe);
  const arrowE = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 0.45, 0x2ecc71, 0.12, 0.07);
  G.field.add(arrowE);
  const probeLab = bench.label(phandle, { offset: new THREE.Vector3(0, 0.2, 0) });
  bench.draggable(probe, { planeY: OIL, onDrag: p => flat.setProbe(p.x / U, p.z / U), isEnabled: () => flat.state.mode === 'field' && !locked('probe') });

  /* ---------- cap: plate capacitor ---------- */
  G.cap.rotation.y = -0.65;   // turned so that the plates are seen at an angle, not edge-on
  const rail = box(2.4, 0.05, 0.16, M.dark, 0.01); rail.position.set(0, 0.025, 0);
  G.cap.add(rail);
  const plateGeo = new THREE.CylinderGeometry(1, 1, 0.02, 48);
  const mkPlate = mat => {
    const g = new THREE.Group();
    const disk = mesh(plateGeo, M.alu); disk.rotation.z = Math.PI / 2; disk.position.y = CY;
    const stem = mesh(new THREE.CylinderGeometry(0.018, 0.018, CY - 0.1, 10), M.acryl); stem.position.y = (CY - 0.1) / 2 + 0.05;
    const foot = mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.05, 20), M.dark); foot.position.y = 0.075;
    const sock = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 10), mat); sock.position.set(0, 0.075, -0.14); sock.rotation.x = Math.PI / 2;
    g.add(disk, stem, foot, sock); g.userData.disk = disk;
    G.cap.add(g);
    return g;
  };
  const plL = mkPlate(M.red), plR = mkPlate(M.blue);
  const rgrip = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.4, 1.2), new THREE.MeshBasicMaterial({ visible: false })); rgrip.position.y = CY; plR.add(rgrip);
  const glassPl = mesh(new THREE.BoxGeometry(1, 1, 1), M.glassPlate, { cast: false }); G.cap.add(glassPl);
  const src = box(0.9, 0.42, 0.55, M.case); src.position.set(-1.4, 0.21, -0.8);
  const meter = box(0.9, 0.42, 0.55, M.case); meter.position.set(1.4, 0.21, -0.8);
  const meterScr = mesh(new THREE.PlaneGeometry(0.6, 0.18), new THREE.MeshStandardMaterial({ color: 0x0d1a10, emissive: 0x0b2a12 })); meterScr.position.set(1.4, 0.27, -0.524);
  G.cap.add(src, meter, meterScr);
  const srcLab = bench.label(src, { offset: new THREE.Vector3(0, 0.42, 0) });
  const meterLab = bench.label(meterScr, { offset: new THREE.Vector3(0, 0.3, 0), className: 'is-big' });
  const gapLab = bench.label(rail, { offset: new THREE.Vector3(0, 0.12, 0.45) });
  let capCables = [];
  bench.draggable(plR, {
    planeNormal: new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), G.cap.rotation.y),
    onDrag: p => flat.setD(2 * G.cap.worldToLocal(p.clone()).x / GU),
    isEnabled: () => flat.state.mode === 'cap' && !locked('d') && flat.state.diel !== 'glass'
  });

  /* ---------- rc: board, switch and monitor ---------- */
  const board = box(2.0, 0.05, 1.1, M.board, 0.01); board.position.set(0, 0.025, 0.55);
  const elko = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.4, 28), M.elko); elko.position.set(-0.55, 0.25, 0.55);
  const elkoStripe = mesh(new THREE.CylinderGeometry(0.132, 0.132, 0.38, 28, 1, true, 0, 0.5), new THREE.MeshStandardMaterial({ color: 0xdfe6ee, roughness: 0.5 })); elkoStripe.position.copy(elko.position);
  const res = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.26, 16), new THREE.MeshStandardMaterial({ color: 0xc8b48a, roughness: 0.6 })); res.rotation.z = Math.PI / 2; res.position.set(0.15, 0.1, 0.55);
  const resLeads = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 6), M.steel); resLeads.rotation.z = Math.PI / 2; resLeads.position.copy(res.position);
  const swBase = box(0.3, 0.08, 0.2, M.dark, 0.01); swBase.position.set(0.7, 0.09, 0.55);
  const lever = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 10), M.red); lever.position.set(0.7, 0.2, 0.55);
  const swGrip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 0.4), new THREE.MeshBasicMaterial({ visible: false })); swGrip.position.set(0.7, 0.2, 0.55);
  const mon = box(1.9, 1.25, 0.08, M.dark, 0.02); mon.position.set(0, 1.0, -0.45);
  const monStand = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.4, 10), M.dark); monStand.position.set(0, 0.2, -0.45);
  const monFoot = box(0.6, 0.03, 0.3, M.dark, 0.01); monFoot.position.set(0, 0.015, -0.45);
  const monTex = new THREE.CanvasTexture(flat.canvas); monTex.colorSpace = THREE.SRGBColorSpace;
  const monScr = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 1.32 * 0.84), new THREE.MeshBasicMaterial({ map: monTex, toneMapped: false })); monScr.position.set(0, 1.0, -0.405);
  G.rc.add(board, elko, elkoStripe, res, resLeads, swBase, lever, swGrip, mon, monStand, monFoot, monScr);
  cable(G.rc, [[-0.55, 0.46, 0.55], [-0.2, 0.3, 0.55], [0.02, 0.1, 0.55]], M.red);
  cable(G.rc, [[0.28, 0.1, 0.55], [0.5, 0.2, 0.55], [0.62, 0.12, 0.55]], M.red);
  cable(G.rc, [[-0.62, 0.46, 0.5], [-0.8, 0.5, 0], [-0.4, 0.15, -0.4]]);
  const elkoLab = bench.label(elko, { offset: new THREE.Vector3(0, 0.36, 0) });
  const resLab = bench.label(res, { offset: new THREE.Vector3(0, 0.22, 0) });
  const swLab = bench.label(swBase, { offset: new THREE.Vector3(0, 0.35, 0) });
  bench.pickable(swGrip, () => flat.start(), { isEnabled: () => flat.state.mode === 'rc' && !locked('run') && !flat.state.run });

  /* ---------- beam: deflection tube ---------- */
  const BX = xcm => -1.15 + xcm * U, BY = ycm => CY + ycm * U;
  const xs = flat.XP0 + flat.LP + flat.SP;
  const bulb = mesh(new THREE.CylinderGeometry(0.62, 0.62, BX(xs) - BX(-3) + 0.05, 40, 1, true), M.glass, { cast: false });
  bulb.rotation.z = Math.PI / 2; bulb.position.set((BX(xs) + BX(-3)) / 2, CY, 0);
  const neck = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.02, 40), M.glass, { cast: false }); neck.rotation.z = Math.PI / 2; neck.position.set(BX(-3), CY, 0);
  const gun = mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.2 * U * 2, 20), M.steel); gun.rotation.z = Math.PI / 2; gun.position.set(BX(-1.2), CY, 0);
  const anode = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 24), M.steel); anode.rotation.z = Math.PI / 2; anode.position.set(BX(0), CY, 0);
  const pTop = mesh(new THREE.BoxGeometry(flat.LP * U, 0.012, 0.35), M.steel), pBot = mesh(new THREE.BoxGeometry(flat.LP * U, 0.012, 0.35), M.steel);
  pTop.position.set(BX(flat.XP0 + flat.LP / 2), BY(flat.DP / 2) + 0.006, 0); pBot.position.set(BX(flat.XP0 + flat.LP / 2), BY(-flat.DP / 2) - 0.006, 0);
  const scr = mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.02, 40), M.screen); scr.rotation.z = Math.PI / 2; scr.position.set(BX(xs) + 0.01, CY, 0);
  const spot = new THREE.Mesh(new THREE.CircleGeometry(0.05, 24), new THREE.MeshBasicMaterial({ color: 0xeaffe8, toneMapped: false }));
  spot.rotation.y = -Math.PI / 2;
  const stands = [BX(-1), BX(xs) - 0.2].map(x => { const s = mesh(new THREE.CylinderGeometry(0.03, 0.03, CY - 0.6, 10), M.dark); s.position.set(x, (CY - 0.6) / 2, 0); return s; });
  const bfoot = box(2.9, 0.05, 0.5, M.dark, 0.01); bfoot.position.set((BX(xs) + BX(-3)) / 2, 0.025, 0);
  const beamMesh = new THREE.Mesh(new THREE.BufferGeometry(), M.beam);
  G.beam.add(bulb, neck, gun, anode, pTop, pBot, scr, spot, ...stands, bfoot, beamMesh);
  const gunLab = bench.label(gun, { offset: new THREE.Vector3(0, 0.75, 0) });
  const plLab = bench.label(pTop, { offset: new THREE.Vector3(0, 0.75, 0) });
  const scrLab = bench.label(scr, { offset: new THREE.Vector3(0, 0.8, 0) });
  let beamKey = '';

  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode === 'rc' && st.run) monTex.needsUpdate = true;
  });

  const allLabels = { field: [hvLab, probeLab], cap: [srcLab, meterLab, gapLab], rc: [elkoLab, resLab, swLab], beam: [gunLab, plLab, scrLab] };
  function sync() {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    Object.keys(allLabels).forEach(k => allLabels[k].forEach(l => l.show(k === m)));
    elLabels.forEach(l => l.show(m === 'field'));
    if (m === 'field') {
      buildElectrodes();
      probe.position.set(st.px * U, 0, st.py * U);
      if (r.E && !st.hideDir) {
        arrowE.visible = true;
        arrowE.position.set(st.px * U, OIL + 0.035, st.py * U);
        arrowE.setDirection(new THREE.Vector3(r.Ex, 0, r.Ey).normalize());
      } else arrowE.visible = false;
      probeLab.text = r.E == null ? '–' : `E = ${I18N.num(r.E / 1000, 2)} kV/m`;
    } else if (m === 'cap') {
      const rad = Math.sqrt(st.A / Math.PI) * CU, gap = st.d * GU;
      [plL, plR].forEach(p => p.userData.disk.scale.set(rad, 1, rad));
      plL.position.x = -gap / 2 - 0.01; plR.position.x = gap / 2 + 0.01;
      glassPl.visible = st.diel === 'glass';
      glassPl.scale.set(gap, rad * 1.8, rad * 1.8); glassPl.position.set(0, CY, 0);
      capCables.forEach(c => { G.cap.remove(c); c.geometry.dispose(); });
      capCables = [
        cable(G.cap, [[-1.1, 0.25, -0.52], [-0.8, 0.1, -0.3], [plL.position.x, 0.08, -0.17]], M.red),
        cable(G.cap, [[1.1, 0.25, -0.52], [0.8, 0.1, -0.3], [plR.position.x, 0.08, -0.17]], M.blue),
        cable(G.cap, [[-1.7, 0.25, -0.52], [-1.4, 0.02, -0.25], [1.4, 0.02, -0.25], [1.7, 0.25, -0.52]])
      ];
      srcLab.text = `U = ${st.U} V`;
      meterLab.text = `${T(STR.meter)}: Q = ${I18N.num(r.Q, 1)} nC`;
      gapLab.text = `d = ${st.d} mm`;
    } else if (m === 'rc') {
      lever.rotation.z = st.t > 0 ? -0.6 : 0.6;
      elkoLab.text = 'C = 100 µF'; resLab.text = `R = ${st.R} kΩ`; swLab.text = T(STR.sw);
      monTex.needsUpdate = true;
    } else {
      const key = st.UB + '|' + st.Uy;
      if (key !== beamKey) {
        beamKey = key;
        const pts = [new THREE.Vector3(BX(0), BY(0), 0), new THREE.Vector3(BX(flat.XP0), BY(0), 0)];
        const k = st.Uy / (4 * flat.DP * st.UB * 1000);
        for (let i = 1; i <= 30; i++) { const xx = flat.LP * i / 30; pts.push(new THREE.Vector3(BX(flat.XP0 + xx), BY(k * xx * xx), 0)); }
        pts.push(new THREE.Vector3(BX(xs), BY(r.Y), 0));
        beamMesh.geometry.dispose();
        beamMesh.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 120, 0.011, 8, false);
        spot.position.set(BX(xs) - 0.002, BY(r.Y), 0);
      }
      gunLab.text = `U_B = ${st.UB} kV`; plLab.text = `U_y = ${st.Uy} V`; scrLab.text = `Y = ${I18N.num(r.Y, 2)} cm`;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.efield3d = function (init) {
  const flat = window.Sims.efield(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { const m = flat.state.mode; hint.textContent = T(STR[m]); schemTitle.textContent = T(STR.schem[m]); };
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
