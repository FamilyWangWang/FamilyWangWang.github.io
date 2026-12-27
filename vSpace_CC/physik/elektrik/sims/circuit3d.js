/* Elektrizität – 3D circuit bench (ES module).
   A school-style plug-in board (Steckplatte) with circuit blocks, a DC lab power supply and
   red/blue test leads. The physics, controls and schematic come from the 2D sim (sims/circuit.js),
   which must be loaded first; this module renders its state in 3D and forwards clicks to it.
   Registers window.Sims.circuit3d(init) with the same interface as Sims.circuit. */
import { THREE, RoundedBoxGeometry, createBench, glowTexture, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Scrollen: zoomen', zh: '拖动：旋转视角 · 滚轮：缩放', en: 'Drag: rotate · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Schaltplan', zh: '电路图', en: 'Circuit diagram' }
};

/* ---------- geometry constants (1 unit = one board cell ≈ 5 cm) ---------- */
const ORIGIN = { x: 3.5, z: 2 };          // board centre in cell coordinates
const BOARD_Y = 0.12;                      // board top
const BLOCK_H = 0.3;
const TOP = BOARD_Y + BLOCK_H;             // block top
const wx = cx => cx - ORIGIN.x;
const wz = cz => cz - ORIGIN.z;

const SERIES = { W: 6, xs: { 1: [3], 2: [2, 4], 3: [1, 3, 5] }, sw: [3, 0] };
const PARALLEL = { xs: { 1: [3], 2: [3, 5], 3: [3, 5, 7] }, sw: [1, 0] };
const TERM_PLUS = [0, 1], TERM_MINUS = [0, 3];
// Measuring points (ids match sims/circuit.js); `up` = side the current comes from (red socket).
const SPOTS3D = {
  series:   { A: { c: [6, 2], up: 'N' }, B: { c: [3, 4], up: 'E' }, C: { c: [1, 4], up: 'E' } },
  parallel: { main: { c: [2, 0], up: 'W' }, b1: { c: [3, 3], up: 'N' }, b2: { c: [5, 3], up: 'N' } }
};

/* ---------- materials (shared) ---------- */
const M = {
  board:   new THREE.MeshStandardMaterial({ color: 0xc9ced3, roughness: 0.55 }),
  boardEdge: new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.5 }),
  block:   new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.38, metalness: 0.05 }),
  print:   new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.55 }),
  contact: new THREE.MeshStandardMaterial({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9 }),
  brass:   new THREE.MeshStandardMaterial({ color: 0xc8a24e, roughness: 0.32, metalness: 0.9 }),
  red:     new THREE.MeshStandardMaterial({ color: 0xc62a24, roughness: 0.4 }),
  black:   new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.42 }),
  yellow:  new THREE.MeshStandardMaterial({ color: 0xf0b622, roughness: 0.55 }),
  blue:    new THREE.MeshStandardMaterial({ color: 0x1f4fb0, roughness: 0.4 }),
  hole:    new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 }),
  psu:     new THREE.MeshStandardMaterial({ color: 0xd3d6d9, roughness: 0.48 }),
  psuDark: new THREE.MeshStandardMaterial({ color: 0x33373c, roughness: 0.5 }),
  knob:    new THREE.MeshStandardMaterial({ color: 0x1c1e21, roughness: 0.35 }),
  glass:   new THREE.MeshPhysicalMaterial({ color: 0xeef3fa, roughness: 0.08, transmission: 0.55, thickness: 0.35, ior: 1.5, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.85, envMapIntensity: 1.6 }),
  flow:    new THREE.MeshBasicMaterial({ color: 0xffffff })
};

const G = {
  block:  new RoundedBoxGeometry(0.9, BLOCK_H, 0.9, 3, 0.035),
  arm:    new THREE.BoxGeometry(1, 0.012, 0.07),
  nub:    new THREE.BoxGeometry(0.14, 0.016, 0.1),
  dot:    new THREE.CylinderGeometry(0.065, 0.065, 0.014, 20),
  hit:    new THREE.BoxGeometry(1, 1.1, 1)
};
const HIT_MAT = new THREE.MeshBasicMaterial({ visible: false });

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}

/* ---------- board layout from circuit state ---------- */
const DIRS = { E: [1, 0], W: [-1, 0], S: [0, 1], N: [0, -1] };
const OPP = { E: 'W', W: 'E', S: 'N', N: 'S' };

function boardLayout(st, sol) {
  const cells = new Map();
  const key = (x, z) => x + ',' + z;
  const cell = (x, z) => {
    const k = key(x, z);
    if (!cells.has(k)) cells.set(k, { x, z, dirs: new Set(), type: 'wire' });
    return cells.get(k);
  };
  const addPath = pts => {
    for (let i = 1; i < pts.length; i++) {
      let [x, z] = pts[i - 1];
      const [x1, z1] = pts[i];
      const dx = Math.sign(x1 - x), dz = Math.sign(z1 - z);
      const d = dx > 0 ? 'E' : dx < 0 ? 'W' : dz > 0 ? 'S' : 'N';
      while (x !== x1 || z !== z1) {
        cell(x, z).dirs.add(d);
        x += dx; z += dz;
        cell(x, z).dirs.add(OPP[d]);
      }
    }
  };
  const segs = [];
  const n = st.n;
  let sw, bulbs;
  if (st.mode === 'series') {
    const W = SERIES.W;
    const loop = [TERM_PLUS, [0, 0], [W, 0], [W, 4], [0, 4], TERM_MINUS];
    addPath(loop);
    segs.push({ pts: loop, I: sol.I });
    sw = SERIES.sw;
    bulbs = SERIES.xs[n].map(x => [x, 4]);
  } else {
    const xs = PARALLEL.xs[n], xe = xs[n - 1];
    const after = k => sol.Ib.slice(k).reduce((a, c) => a + c, 0);
    addPath([TERM_PLUS, [0, 0], [xe, 0]]);
    addPath([TERM_MINUS, [0, 4], [xe, 4]]);
    xs.forEach(x => addPath([[x, 0], [x, 4]]));
    segs.push({ pts: [TERM_PLUS, [0, 0], [xs[0], 0]], I: sol.I });
    for (let k = 1; k < n; k++) segs.push({ pts: [[xs[k - 1], 0], [xs[k], 0]], I: after(k) });
    xs.forEach((x, k) => segs.push({ pts: [[x, 0], [x, 4]], I: sol.Ib[k] }));
    for (let k = n - 1; k >= 1; k--) segs.push({ pts: [[xs[k], 4], [xs[k - 1], 4]], I: after(k) });
    segs.push({ pts: [[xs[0], 4], [0, 4], TERM_MINUS], I: sol.I });
    sw = PARALLEL.sw;
    bulbs = xs.map(x => [x, 2]);
  }
  cell(...TERM_PLUS).type = 'plus';
  cell(...TERM_MINUS).type = 'minus';
  cell(...sw).type = 'switch';
  bulbs.forEach(([x, z], i) => { const c = cell(x, z); c.type = 'bulb'; c.idx = i; });
  const spotList = flatSpots(st);
  spotList.forEach(p => {
    const d = SPOTS3D[st.mode][p.id];
    const c = cell(...d.c);
    Object.assign(c, { type: 'spot', spot: p, up: d.up, meter: st.meterAt === p.id });
  });

  // world-space flow paths
  segs.forEach(s => {
    s.w = s.pts.map(([x, z]) => new THREE.Vector3(wx(x), TOP + 0.03, wz(z)));
    s.cum = [0];
    for (let i = 1; i < s.w.length; i++) s.cum.push(s.cum[i - 1] + s.w[i].distanceTo(s.w[i - 1]));
    s.len = s.cum[s.cum.length - 1];
  });
  return { cells, segs, sigKey: [st.mode, n, spotList.length, st.meterAt].join('|') };
}

let flatSpots = () => [];

/* ---------- part builders ---------- */
function printedArms(group, dirs, inner = 0) {
  // white printed conductor from the block centre (or from `inner`) to each connected edge
  dirs.forEach(d => {
    const len = 0.45 - inner;
    const arm = mesh(G.arm, M.print, { cast: false });
    arm.scale.x = len;
    const [dx, dz] = DIRS[d];
    arm.position.set(dx * (inner + len / 2), BLOCK_H / 2 + 0.006, dz * (inner + len / 2));
    if (dz) arm.rotation.y = Math.PI / 2;
    group.add(arm);
    const nub = mesh(G.nub, M.contact, { cast: false });
    nub.position.set(dx * 0.39, BLOCK_H / 2 + 0.009, dz * 0.39);
    if (dz) nub.rotation.y = Math.PI / 2;
    group.add(nub);
  });
}

function makeBlock(c) {
  const g = new THREE.Group();
  g.position.set(wx(c.x), BOARD_Y + BLOCK_H / 2, wz(c.z));
  const body = mesh(G.block, c.type === 'switch' || c.type === 'bulb' || c.type === 'spot' ? M.block.clone() : M.block);
  g.add(body);
  g.userData.body = body;
  if (c.type === 'switch' || c.type === 'bulb' || c.type === 'spot') {
    // generous invisible click target, easier to hit than the small parts
    const hit = new THREE.Mesh(G.hit, HIT_MAT);
    hit.position.y = 0.35;
    g.add(hit);
  }
  if (c.type === 'wire') {
    printedArms(g, c.dirs);
    if (c.dirs.size >= 3) { const d = mesh(G.dot, M.print, { cast: false }); d.position.y = BLOCK_H / 2 + 0.008; g.add(d); }
    else { const s = mesh(new THREE.BoxGeometry(0.07, 0.012, 0.07), M.print, { cast: false }); s.position.y = BLOCK_H / 2 + 0.006; g.add(s); }
  } else if (c.type === 'plus' || c.type === 'minus') {
    printedArms(g, c.dirs, 0.1);
    const mat = c.type === 'plus' ? M.red : M.blue;
    const sock = mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.12, 28), mat);
    sock.position.y = BLOCK_H / 2 + 0.06;
    g.add(sock);
    const hole = mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.01, 16), M.hole, { cast: false });
    hole.position.y = BLOCK_H / 2 + 0.121;
    g.add(hole);
    g.userData.socketTop = new THREE.Vector3(0, BLOCK_H / 2 + 0.12, 0);
  } else if (c.type === 'switch') {
    const horiz = c.dirs.has('E') || c.dirs.has('W');
    const inner = new THREE.Group();
    if (!horiz) inner.rotation.y = Math.PI / 2;
    g.add(inner);
    printedArms(inner, new Set(['E', 'W']), 0.22);
    [-0.22, 0.22].forEach(x => {
      const post = mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.08, 16), M.contact);
      post.position.set(x, BLOCK_H / 2 + 0.04, 0);
      inner.add(post);
    });
    const pivot = new THREE.Group();
    pivot.position.set(-0.22, BLOCK_H / 2 + 0.085, 0);
    const lever = mesh(new THREE.BoxGeometry(0.5, 0.03, 0.09), M.contact);
    lever.position.x = 0.25;
    pivot.add(lever);
    const knob = mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.14, 20), M.red);
    knob.position.set(0.44, 0.08, 0);
    pivot.add(knob);
    inner.add(pivot);
    g.userData.pivot = pivot;
  } else if (c.type === 'spot') {
    const [ux, uz] = DIRS[c.up];
    printedArms(g, c.dirs, 0.3);
    const top = BLOCK_H / 2;
    const sockets = {};
    [['up', 1, M.red], ['down', -1, M.black]].forEach(([k, sgn, mat]) => {
      const s = mesh(new THREE.CylinderGeometry(0.065, 0.07, 0.08, 20), mat);
      s.position.set(ux * 0.2 * sgn, top + 0.04, uz * 0.2 * sgn);
      g.add(s);
      const h = mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.01, 12), M.hole, { cast: false });
      h.position.set(s.position.x, top + 0.081, s.position.z);
      g.add(h);
      sockets[k] = new THREE.Vector3(s.position.x, top + 0.08, s.position.z);
    });
    // short-circuit bridge plug: closes the gap while no meter is connected
    const bridge = new THREE.Group();
    const cap = mesh(new RoundedBoxGeometry(0.56, 0.1, 0.15, 2, 0.03), M.black);
    cap.position.y = top + 0.16;
    bridge.add(cap);
    if (uz) bridge.rotation.y = Math.PI / 2;
    bridge.visible = !c.meter;
    g.add(bridge);
    Object.assign(g.userData, { sockets, bridge });
  } else if (c.type === 'bulb') {
    printedArms(g, c.dirs, 0.18);
    const sock = mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.14, 32), M.contact);
    sock.position.y = BLOCK_H / 2 + 0.07;
    g.add(sock);
    const bulb = new THREE.Group();
    bulb.position.y = BLOCK_H / 2 + 0.12;
    bulb.scale.setScalar(1.55);
    const thread = mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.13, 20), M.brass);
    thread.position.y = 0.065;
    bulb.add(thread);
    for (let k = 0; k < 4; k++) {
      const ring = mesh(new THREE.TorusGeometry(0.077, 0.008, 6, 20), M.brass, { cast: false });
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.02 + k * 0.03;
      bulb.add(ring);
    }
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 24), M.glass);
    glass.position.y = 0.3;
    glass.castShadow = false;
    bulb.add(glass);
    const filMat = new THREE.MeshStandardMaterial({ color: 0x555555, emissive: 0xffa040, emissiveIntensity: 0, roughness: 0.6 });
    const fil = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 6, 24, Math.PI * 1.4), filMat);
    fil.position.y = 0.3; fil.rotation.z = Math.PI * 0.8;
    bulb.add(fil);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffd27a, transparent: true, opacity: 0, depthWrite: false });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), coreMat);
    core.position.y = 0.3;
    bulb.add(core);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xffd080, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    halo.position.y = 0.3;
    bulb.add(halo);
    const light = new THREE.PointLight(0xffc070, 0, 5, 2);
    light.position.y = 0.3;
    bulb.add(light);
    g.add(bulb);
    Object.assign(g.userData, { bulb, filMat, coreMat, halo, light, glow: 0 });
  }
  return g;
}

let _glow;
const glowTex = () => (_glow = _glow || glowTexture());

/* ---------- power supply ---------- */
function makePSU() {
  const g = new THREE.Group();
  g.position.set(-6.1, 0, -0.9);
  g.rotation.y = 0.18;
  const body = mesh(new RoundedBoxGeometry(2.3, 1.25, 1.7, 4, 0.08), M.psu);
  body.position.y = 0.625;
  g.add(body);
  const front = mesh(new THREE.BoxGeometry(2.1, 1.05, 0.02), M.psuDark, { cast: false });
  front.position.set(0, 0.64, 0.855);
  g.add(front);
  // display
  const dispCanvas = document.createElement('canvas');
  dispCanvas.width = 512; dispCanvas.height = 160;
  const dispTex = new THREE.CanvasTexture(dispCanvas);
  dispTex.colorSpace = THREE.SRGBColorSpace;
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.47), new THREE.MeshBasicMaterial({ map: dispTex, toneMapped: false }));
  disp.position.set(-0.15, 0.86, 0.867);
  g.add(disp);
  // knob
  const knob = mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.12, 28), M.knob);
  knob.rotation.x = Math.PI / 2;
  knob.position.set(0.8, 0.86, 0.92);
  g.add(knob);
  const mark = mesh(new THREE.BoxGeometry(0.02, 0.1, 0.01), M.print, { cast: false });
  mark.position.set(0.8, 0.92, 0.985);
  mark.rotation.z = -0.6;
  g.add(mark);
  // label plate
  const labTex = makeCanvasTexture(512, 64, (c, w, h) => {
    c.fillStyle = '#33373c'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#e8eaec'; c.font = '600 30px "Segoe UI", Arial, sans-serif';
    c.textBaseline = 'middle';
    c.fillText('DC  0 – 12 V   2 A', 16, h / 2);
  });
  const lab = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.19), new THREE.MeshBasicMaterial({ map: labTex }));
  lab.position.set(-0.15, 0.5, 0.867);
  g.add(lab);
  // sockets
  const sockets = {};
  [['plus', -0.5, M.red], ['minus', 0.1, M.blue]].forEach(([k, x, mat]) => {
    const s = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.12, 24), mat);
    s.rotation.x = Math.PI / 2;
    s.position.set(x, 0.24, 0.91);
    g.add(s);
    sockets[k] = s;
  });
  // feet
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
    const f = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.05, 12), M.knob);
    f.position.set(a * 0.95, 0.025, b * 0.7);
    g.add(f);
  });
  body.position.y += 0.05; front.position.y += 0.05; disp.position.y += 0.05; knob.position.y += 0.05; mark.position.y += 0.05; lab.position.y += 0.05;

  let lastText = '';
  const setDisplay = (U, I) => {
    const text = U.toFixed(1) + '|' + I.toFixed(2);
    if (text === lastText) return;
    lastText = text;
    const c = dispCanvas.getContext('2d');
    c.fillStyle = '#0d0f0e'; c.fillRect(0, 0, 512, 160);
    c.font = 'bold 76px "Consolas", "Courier New", monospace';
    c.textBaseline = 'middle';
    c.fillStyle = '#5dff8a'; c.textAlign = 'right';
    c.fillText(U.toFixed(1).padStart(4, ' '), 196, 82);
    c.fillStyle = '#ff5a4a';
    c.fillText(I.toFixed(2), 440, 82);
    c.font = '600 30px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'left';
    c.fillStyle = '#5dff8a'; c.fillText('V', 206, 98);
    c.fillStyle = '#ff5a4a'; c.fillText('A', 450, 98);
    dispTex.needsUpdate = true;
  };
  return { group: g, sockets, setDisplay };
}

/* ---------- multimeter (ammeter mode) ---------- */
function makeMultimeter() {
  const g = new THREE.Group();
  g.position.set(6.25, 0, 0.75);
  g.rotation.y = -0.32;
  const tilt = new THREE.Group();
  tilt.rotation.x = 0.2;
  tilt.position.y = 0.2;
  g.add(tilt);
  const body = mesh(new RoundedBoxGeometry(1.55, 0.34, 2.3, 4, 0.1), M.yellow);
  tilt.add(body);
  const panelTex = makeCanvasTexture(512, 760, (c, w, h) => {
    c.fillStyle = '#2b2e33'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#121416'; c.fillRect(36, 40, w - 72, 210);
    c.strokeStyle = '#9aa0a6'; c.lineWidth = 3;
    c.beginPath(); c.arc(w / 2, 430, 120, Math.PI * 0.8, Math.PI * 2.2); c.stroke();
    c.fillStyle = '#e8eaec'; c.font = '600 34px "Segoe UI", Arial, sans-serif'; c.textAlign = 'center';
    [['OFF', 0.8], ['V⎓', 1.15], ['A⎓', 1.5], ['Ω', 1.85], ['V~', 2.2]].forEach(([t, a]) => {
      c.fillText(t, w / 2 + Math.cos(Math.PI * a) * 165, 440 + Math.sin(Math.PI * a) * 165);
    });
    c.font = '700 30px "Segoe UI", Arial, sans-serif';
    c.fillStyle = '#e8eaec'; c.fillText('COM', w * 0.3, 700);
    c.fillStyle = '#ff6b5e'; c.fillText('A', w * 0.7, 700);
  });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.93), new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.6 }));
  panel.rotation.x = -Math.PI / 2;
  panel.position.y = 0.172;
  tilt.add(panel);
  // live display
  const dc = document.createElement('canvas'); dc.width = 512; dc.height = 200;
  const dTex = new THREE.CanvasTexture(dc); dTex.colorSpace = THREE.SRGBColorSpace;
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.42), new THREE.MeshBasicMaterial({ map: dTex, toneMapped: false }));
  disp.rotation.x = -Math.PI / 2;
  disp.position.set(0, 0.175, -0.68);
  tilt.add(disp);
  // rotary dial pointing at "A"
  const dial = mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.08, 32), M.knob);
  dial.position.set(0, 0.21, 0.13);
  tilt.add(dial);
  const ptr = mesh(new THREE.BoxGeometry(0.05, 0.02, 0.26), M.print, { cast: false });
  ptr.position.set(0, 0.255, 0.13);
  ptr.rotation.y = 0;
  tilt.add(ptr);
  // sockets
  const sockets = {};
  [['com', -0.26, M.black], ['a', 0.26, M.red]].forEach(([k, x, mat]) => {
    const s = mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.06, 20), mat);
    s.position.set(x, 0.2, 0.83);
    tilt.add(s);
    sockets[k] = s;
  });
  let last = '';
  const setValue = (I, on) => {
    const t = on ? I.toFixed(2) : '0.00';
    if (t === last) return;
    last = t;
    const c = dc.getContext('2d');
    c.fillStyle = '#b9c7a8'; c.fillRect(0, 0, 512, 200);
    c.fillStyle = '#1d2418';
    c.font = 'bold 128px "Consolas", "Courier New", monospace';
    c.textAlign = 'right'; c.textBaseline = 'middle';
    c.fillText(t, 400, 108);
    c.font = '700 48px "Segoe UI", Arial, sans-serif';
    c.textAlign = 'left';
    c.fillText('A', 416, 128);
    c.font = '600 30px "Segoe UI", Arial, sans-serif';
    c.fillText('DC', 24, 40);
    dTex.needsUpdate = true;
  };
  setValue(0, false);
  return { group: g, sockets, setValue };
}

/** Flexible lead between two vertical sockets, sagging onto the table. */
function makeHangingLead(a, b, mat) {
  const up = new THREE.Vector3(0, 1, 0);
  // arch over the blocks (block tops are at y ≈ 0.42), dipping a little in the middle
  const mid = a.clone().lerp(b, 0.5); mid.y = 0.62;
  mid.z += 0.35;
  const q1 = a.clone().lerp(b, 0.22); q1.y = 0.8;
  const q3 = a.clone().lerp(b, 0.8); q3.y = 0.85;
  const pts = [a.clone().add(up.clone().multiplyScalar(0.22)), a.clone().add(up.clone().multiplyScalar(0.5)), q1, mid, q3,
    b.clone().add(up.clone().multiplyScalar(0.5)), b.clone().add(up.clone().multiplyScalar(0.22))];
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const g = new THREE.Group();
  g.add(mesh(new THREE.TubeGeometry(curve, 90, 0.032, 10), mat));
  [a, b].forEach(p => {
    const plug = mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.24, 18), mat);
    plug.position.copy(p).add(new THREE.Vector3(0, 0.12, 0));
    g.add(plug);
  });
  return g;
}

/* ---------- test leads ---------- */
function makeLead(from, to, mat) {
  const up = new THREE.Vector3(0, 1, 0);
  const a = from.clone(), b = to.clone();
  const out = a.clone().add(new THREE.Vector3(0.15, -0.05, 0.45));
  const mid = a.clone().lerp(b, 0.5); mid.y = 0.05; mid.z += 0.9;
  const pre = b.clone().add(up.clone().multiplyScalar(0.55)); pre.x -= 0.35;
  const curve = new THREE.CatmullRomCurve3([a, out, mid, pre, b.clone().add(new THREE.Vector3(0, 0.22, 0))], false, 'centripetal');
  const g = new THREE.Group();
  const tube = mesh(new THREE.TubeGeometry(curve, 80, 0.035, 10), mat);
  g.add(tube);
  // plug into the board socket
  const plug = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.26, 18), mat);
  plug.position.copy(b).add(new THREE.Vector3(0, 0.12, 0));
  g.add(plug);
  return g;
}

/* ---------- the view ---------- */
function createView(container, flat, opts = {}) {
  const withMeter = !!opts.meter;
  flatSpots = st => (flat.spots ? flat.spots() : []);
  const bench = createBench(container, withMeter ? {
    cameraPos: new THREE.Vector3(-0.3, 11.2, 12.3),
    target: new THREE.Vector3(-0.35, 0, 0.45),
    fov: 33, minDistance: 6, maxDistance: 24
  } : {
    cameraPos: new THREE.Vector3(-1.3, 9.6, 10.6),
    target: new THREE.Vector3(-1.25, 0, 0.2),
    fov: 33, minDistance: 6, maxDistance: 22
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  // board
  const board = mesh(new RoundedBoxGeometry(8.7, BOARD_Y, 5.7, 2, 0.04), M.board);
  board.position.y = BOARD_Y / 2;
  scene.add(board);
  const holes = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, 0.004, 10), M.hole, 8 * 5 * 4);
  let hi = 0;
  const dm = new THREE.Object3D();
  for (let x = 0; x < 8; x++) for (let z = 0; z < 5; z++) {
    [[0.39, 0], [-0.39, 0], [0, 0.39], [0, -0.39]].forEach(([dx, dz]) => {
      dm.position.set(wx(x) + dx, BOARD_Y + 0.001, wz(z) + dz);
      dm.updateMatrix();
      holes.setMatrixAt(hi++, dm.matrix);
    });
  }
  scene.add(holes);

  const psu = makePSU();
  scene.add(psu.group);
  const meter = withMeter ? makeMultimeter() : null;
  if (meter) scene.add(meter.group);
  let meterLeads = null;
  const spotLabels = [];

  let blocksGroup = null, leads = null, layoutKey = '', layout = null;
  let switchBlock = null, bulbBlocks = [];
  const labelL = [];

  // flow dots
  const MAX_DOTS = 160;
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 10, 8), M.flow, MAX_DOTS);
  dots.frustumCulled = false;
  scene.add(dots);
  const flowOn = new THREE.Color(0x2f7bff), flowOff = new THREE.Color(0x7d8794);
  let dotPlan = [];

  function rebuild(st) {
    if (blocksGroup) {
      scene.remove(blocksGroup);
      blocksGroup.traverse(o => { if (o.userData && o.userData.body) bench.unpick(o); });
    }
    if (leads) scene.remove(leads);
    if (meterLeads) { scene.remove(meterLeads); meterLeads = null; }
    labelL.forEach(l => l.remove()); labelL.length = 0;
    spotLabels.forEach(l => l.remove()); spotLabels.length = 0;

    blocksGroup = new THREE.Group();
    switchBlock = null; bulbBlocks = [];
    const anchors = {};
    layout.cells.forEach(c => {
      const b = makeBlock(c);
      blocksGroup.add(b);
      if (c.type === 'switch') switchBlock = b;
      if (c.type === 'bulb') bulbBlocks[c.idx] = b;
      if (c.type === 'plus' || c.type === 'minus') anchors[c.type] = b.position.clone().add(b.userData.socketTop);
      if (c.type === 'spot') {
        bench.pickable(b, () => flat.placeMeter(c.spot.id), {
          isEnabled: () => !flat.state.locked.includes('meter') && !c.meter,
          onHover: on => b.userData.body.material.emissive.setHex(on ? 0x2a3a55 : 0x000000)
        });
        const lab = bench.label(b, { offset: new THREE.Vector3(0, 0.62, 0), className: 'is-spot' + (c.meter ? ' is-active' : '') });
        lab.text = c.spot.label;
        spotLabels.push(lab);
        if (c.meter && meter) {
          meter.group.updateMatrixWorld(true);
          const ma = new THREE.Vector3(), mc = new THREE.Vector3();
          meter.sockets.a.getWorldPosition(ma); meter.sockets.com.getWorldPosition(mc);
          ma.y += 0.03; mc.y += 0.03;
          const su = b.position.clone().add(b.userData.sockets.up);
          const sd = b.position.clone().add(b.userData.sockets.down);
          meterLeads = new THREE.Group();
          meterLeads.add(makeHangingLead(ma, su, M.red));
          meterLeads.add(makeHangingLead(mc, sd, M.black));
        }
      }
    });
    scene.add(blocksGroup);
    if (meterLeads) scene.add(meterLeads);

    // leads from PSU sockets to the board terminals
    leads = new THREE.Group();
    psu.group.updateMatrixWorld(true);
    const sp = new THREE.Vector3(), sm = new THREE.Vector3();
    psu.sockets.plus.getWorldPosition(sp); psu.sockets.minus.getWorldPosition(sm);
    sp.z += 0.06; sm.z += 0.06;
    leads.add(makeLead(sp, anchors.plus, M.red));
    leads.add(makeLead(sm, anchors.minus, M.blue));
    scene.add(leads);

    // interactions
    const hover = b => on => b.userData.body.material.emissive.setHex(on ? 0x2a3a55 : 0x000000);
    bench.pickable(switchBlock, () => flat.toggleSwitch(), { isEnabled: () => !flat.state.locked.includes('switch'), onHover: hover(switchBlock) });
    bulbBlocks.forEach((b, i) => {
      bench.pickable(b, () => flat.toggleBulb(i), { isEnabled: () => !flat.state.locked.includes('bulbs'), onHover: hover(b) });
      const lab = bench.label(b, { offset: new THREE.Vector3(0, 1.4, 0), className: 'is-bulb' });
      labelL.push(lab);
    });

    // dots
    let total = 0;
    dotPlan = layout.segs.map(s => {
      const count = Math.max(1, Math.round(s.len / 0.3));
      const d = { seg: s, start: total, count, phase: 0, spacing: s.len / count };
      total += count;
      return d;
    });
    dots.count = Math.min(total, MAX_DOTS);
  }

  function pointAt(seg, d, out) {
    let k = 1;
    while (k < seg.cum.length - 1 && seg.cum[k] < d) k++;
    const t = (d - seg.cum[k - 1]) / ((seg.cum[k] - seg.cum[k - 1]) || 1);
    return out.copy(seg.w[k - 1]).lerp(seg.w[k], t);
  }

  function sync() {
    const st = flat.state, sol = st.sol;
    const next = boardLayout(st, sol);
    const changed = next.sigKey !== layoutKey;
    layout = next;
    if (changed) { layoutKey = next.sigKey; rebuild(st); }
    // currents for dots
    dotPlan.forEach((d, i) => { d.seg = layout.segs[i]; });
    dotPlan.forEach(d => {
      for (let j = 0; j < d.count && d.start + j < MAX_DOTS; j++) dots.setColorAt(d.start + j, d.seg.I > 1e-9 ? flowOn : flowOff);
    });
    if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
    // labels
    bulbBlocks.forEach((b, i) => {
      const present = st.present[i];
      b.userData.bulb.visible = present;
      const name = 'L' + (i + 1);
      const lab = labelL[i];
      if (st.meters && present) lab.html = `<strong>${name}</strong><span>${I18N.num(sol.Ib[i], 2)} A</span><span>${I18N.num(sol.Ub[i], 1)} V</span>`;
      else lab.html = `<strong>${name}</strong>`;
    });
    dots.visible = !st.hideFlow;
    psu.setDisplay(st.U, sol.I);
    if (meter) meter.setValue(sol.meterI || 0, !!st.meterAt);
  }

  const tmp = new THREE.Vector3();
  bench.onFrame(dt => {
    const st = flat.state;
    if (!st.sol) return;
    // switch lever
    if (switchBlock) {
      const p = switchBlock.userData.pivot;
      const target = st.closed ? 0 : 0.6;
      p.rotation.z += (target - p.rotation.z) * Math.min(1, dt * 14);
    }
    // lamp glow
    bulbBlocks.forEach((b, i) => {
      const u = b.userData;
      const want = st.present[i] ? Math.min(1.2, st.sol.b[i]) : 0;
      u.glow += (want - u.glow) * Math.min(1, dt * 10);
      const g = Math.sqrt(Math.max(0, u.glow));
      u.filMat.emissiveIntensity = 6 * g;
      u.coreMat.opacity = 0.85 * g;
      u.halo.material.opacity = 0.9 * g;
      const s = 0.6 + 1.4 * g;
      u.halo.scale.set(s, s, 1);
      u.light.intensity = 2.2 * u.glow;
    });
    // flow dots
    dotPlan.forEach(d => {
      const v = Math.min(2.2, d.seg.I * 1.0);
      d.phase = (d.phase + v * dt) % d.seg.len;
      for (let j = 0; j < d.count && d.start + j < MAX_DOTS; j++) {
        pointAt(d.seg, (d.phase + j * d.spacing) % d.seg.len, tmp);
        dm.position.copy(tmp);
        dm.scale.setScalar(d.seg.I > 1e-9 ? 1 : 0.75);
        dm.updateMatrix();
        dots.setMatrixAt(d.start + j, dm.matrix);
      }
    });
    dots.instanceMatrix.needsUpdate = true;
  });

  return { sync, bench };
}

/* ---------- composite sim: 3D bench + 2D schematic + shared controls ---------- */
window.Sims = window.Sims || {};
window.Sims.circuit3d = function (init) {
  const flat = window.Sims.circuit(init);
  let view = null, hint, resetBtn, schemTitle;
  return {
    get state() { return flat.state; },
    mount(stage, controls, api) {
      stage.classList.add('stage-3d');
      const benchEl = el('div', { class: 'bench' });
      const schem = el('div', { class: 'schematic' });
      schemTitle = el('div', { class: 'schematic-title' });
      schem.append(schemTitle);
      const schemBody = el('div', { class: 'schematic-body' });
      schem.append(schemBody);
      hint = el('div', { class: 'bench-hint' });
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat, { meter: !!flat.state.spots });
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
