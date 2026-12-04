/* Elektrochemie – galvanische Zelle / 原电池 / galvanic cell (ES module).
   Two half-cells: a metal plate in the solution of its own ions (Zn/ZnSO₄, Fe/FeSO₄, Cu/CuSO₄, Ag/AgNO₃), joined by a
   wire over a voltmeter or a small motor and by a salt bridge (KNO₃). The less noble metal is the negative pole
   (anode, oxidation), the more noble one the positive pole (cathode, reduction).
   Voltage = difference of the standard potentials (Zn −0.76, Fe −0.44, Cu +0.34, Ag +0.80 V; Daniell cell 1.10 V).
   Without the salt bridge – or with the same metal on both sides – the voltage is 0 and no current flows.
   Motor mode: electrons (yellow) run through the wire from − to +, K⁺ and NO₃⁻ ions move through the salt bridge,
   the motor turns faster at higher voltage, metal is deposited on the cathode.
   apply(cfg) keys: left, right ('Zn' | 'Fe' | 'Cu' | 'Ag'), bridge (bool), mode ('volt' | 'motor'),
                    hidePol (hide poles and half-equations), showE (show the E⁰ values on the axis), reset, locked
                    (any of 'left', 'right', 'bridge', 'mode')
   seen: 'U:<left>:<right>' (voltmeter with bridge), 'motor:<left>:<right>:<on|off>'
   Registers window.Sims.cell3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const MET = ['Zn', 'Fe', 'Cu', 'Ag'];
export const E0 = { Zn: -0.76, Fe: -0.44, Cu: 0.34, Ag: 0.8 };
const Z = { Zn: 2, Fe: 2, Cu: 2, Ag: 1 };
const SALT = { Zn: 'ZnSO₄', Fe: 'FeSO₄', Cu: 'CuSO₄', Ag: 'AgNO₃' };
const ION = { Zn: 'Zn²⁺', Fe: 'Fe²⁺', Cu: 'Cu²⁺', Ag: 'Ag⁺' };
const NAME = { Zn: L3('Zink', '锌', 'zinc'), Fe: L3('Eisen', '铁', 'iron'), Cu: L3('Kupfer', '铜', 'copper'), Ag: L3('Silber', '银', 'silver') };
/** cell voltage in V (0 without bridge or with the same metal) */
export const volt = (l, r, bridge) => bridge && l !== r ? Math.round(Math.abs(E0[r] - E0[l]) * 100) / 100 : 0;
const fmt = (x, d = 2) => I18N.num ? I18N.num(x, d) : x.toFixed(d);
const STR = {
  left: L3('Linke Halbzelle', '左边的半电池', 'Left half-cell'),
  right: L3('Rechte Halbzelle', '右边的半电池', 'Right half-cell'),
  bridge: L3('Salzbrücke', '盐桥', 'Salt bridge'),
  mode: L3('Im Stromkreis', '电路中接入', 'In the circuit'),
  volt: L3('Messgerät', '电压表', 'Voltmeter'),
  motor: L3('Motor', '电动机', 'Motor'),
  minus: L3('Minuspol', '负极', 'negative pole'),
  plus: L3('Pluspol', '正极', 'positive pole'),
  anode: L3('Anode: Oxidation', '阳极：氧化', 'anode: oxidation'),
  cathode: L3('Kathode: Reduktion', '阴极：还原', 'cathode: reduction'),
  noBridge: L3('ohne Salzbrücke', '没有盐桥', 'no salt bridge'),
  same: L3('gleiche Metalle', '两边金属相同', 'same metals'),
  axis: L3('Redoxreihe', '氧化还原顺序', 'redox series'),
  axisE: L3('Standardpotential E⁰ in V', '标准电极电势 E⁰（V）', 'standard potential E⁰ in V'),
  roV: L3('Spannung U = {u} V', '电压 U = {u} V', 'Voltage U = {u} V'),
  roRun: L3(' · Der Motor dreht sich, Elektronen fließen vom {m} zum {p}.', '· 电动机在转动，电子从{m}流向{p}。', ' · The motor turns; electrons flow from the {m} to the {p}.'),
  roTurn: L3(' · Der Motor dreht sich.', '· 电动机在转动。', ' · The motor turns.'),
  roStop: L3(' · Der Motor steht still.', '· 电动机不转。', ' · The motor does not turn.'),
  roNoB: L3(' · Ohne Salzbrücke ist der Stromkreis unterbrochen.', '· 没有盐桥，电路是断开的。', ' · Without the salt bridge the circuit is broken.'),
  roSame: L3(' · Beide Halbzellen sind gleich – es gibt keinen Antrieb für die Elektronen.', '· 两个半电池完全相同——没有推动电子的动力。', ' · Both half-cells are the same – nothing drives the electrons.'),
  view: L3('Ziehen: drehen · gelb: Elektronen im Draht · in der Salzbrücke: K⁺ (violett) und NO₃⁻ (orange)', '拖动：旋转 · 黄色：导线中的电子 · 盐桥中：K⁺（紫色）和 NO₃⁻（橙色）', 'Drag: rotate · yellow: electrons in the wire · in the salt bridge: K⁺ (violet) and NO₃⁻ (orange)'),
  schem: L3('Zelldiagramm', '电池示意图', 'Cell diagram')
};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function makeFlat(init) {
  const st = Object.assign({ left: 'Zn', right: 'Cu', bridge: true, mode: 'volt', hidePol: false, showE: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    const metOpts = MET.map(k => ({ value: k, label: () => k + ' / ' + SALT[k] }));
    ctl.left = Controls.segmented({ label: () => T(STR.left), value: st.left, options: metOpts,
      onChange: v => { if (locked('left')) { ctl.left.set(st.left); return; } st.left = v; update(); } });
    ctl.right = Controls.segmented({ label: () => T(STR.right), value: st.right, options: metOpts,
      onChange: v => { if (locked('right')) { ctl.right.set(st.right); return; } st.right = v; update(); } });
    ctl.left.el.classList.add('ctl-wrap'); ctl.right.el.classList.add('ctl-wrap');
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['volt', 'motor'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode); return; } st.mode = v; update(); } });
    ctl.bridge = Controls.toggle({ label: () => T(STR.bridge), value: st.bridge,
      onChange: v => { if (locked('bridge')) { ctl.bridge.set(st.bridge); return; } st.bridge = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.left.el, ctl.right.el, ctl.mode.el, ctl.bridge.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), l = st.left, r = st.right, same = l === r;
    // cell notation
    const lt = `${l} | ${ION[l]}`, rt = `${ION[r]} | ${r}`;
    s.txt(170, 22, st.bridge ? `${lt}  ‖  ${rt}` : `${lt}      ${rt}`, 13, 'middle', 'var(--text)', 700);
    if (!st.bridge) s.txt(170, 38, '(' + T(STR.noBridge) + ')', 10, 'middle', 'var(--muted)', 600);
    // poles and half-equations
    if (!same) {
      const leftAn = E0[l] < E0[r];
      const eq = m => leftAn === (m === l) ? `${m} → ${ION[m]} + ${Z[m]} e⁻` : `${ION[m]} + ${Z[m]} e⁻ → ${m}`;
      [[l, 85], [r, 255]].forEach(([m, x]) => {
        const an = (m === l) === leftAn;
        if (st.hidePol) { s.txt(x, 66, '?', 18, 'middle', 'var(--muted)', 700); return; }
        s.txt(x, 54, T(an ? STR.minus : STR.plus) + (an ? ' (−)' : ' (+)'), 11, 'middle', an ? '#2f6fae' : '#c4502f', 700);
        s.txt(x, 70, T(an ? STR.anode : STR.cathode), 10, 'middle', 'var(--muted)', 600);
        s.txt(x, 88, eq(m), 11, 'middle', 'var(--text)', 700);
      });
    } else s.txt(170, 66, T(STR.same), 11, 'middle', 'var(--muted)', 600);
    // axis: redox series / standard potentials
    const X = e => 40 + (e + 1) / 2 * 260, Y = 138;
    s.el('line', { x1: 30, y1: Y, x2: 312, y2: Y, style: 'stroke:var(--muted);stroke-width:1.2' });
    s.el('path', { d: `M316,${Y} l-7,-3.5 v7 z`, style: 'fill:var(--muted)' });
    if (st.showE) [-1, -0.5, 0, 0.5, 1].forEach(e => { s.el('line', { x1: X(e), y1: Y - 3, x2: X(e), y2: Y + 3, style: 'stroke:var(--muted)' }); s.txt(X(e), Y + 15, fmt(e, 1), 9, 'middle', 'var(--muted)', 600); });
    MET.forEach(m => {
      const on = m === l || m === r;
      s.el('circle', { cx: X(E0[m]), cy: Y, r: on ? 4.5 : 3, style: `fill:${on ? '#b8860b' : 'var(--muted)'}` });
      s.txt(X(E0[m]), Y - 9, m, 11, 'middle', on ? 'var(--text)' : 'var(--muted)', 700);
    });
    const u = volt(l, r, st.bridge);
    if (!same) {
      const a = X(Math.min(E0[l], E0[r])), b = X(Math.max(E0[l], E0[r])), yb = Y - 26;
      s.el('path', { d: `M${a},${yb + 4} V${yb} H${b} V${yb + 4}`, style: 'fill:none;stroke:#b8860b;stroke-width:1.3' });
      s.txt((a + b) / 2, yb - 5, st.bridge ? `U = ${fmt(u)} V` : 'U = 0 V', 10.5, 'middle', '#b8860b', 700);
    }
    s.txt(170, 172, T(st.showE ? STR.axisE : STR.axis), 10, 'middle', 'var(--muted)', 600);
  }
  function update() {
    const l = st.left, r = st.right, u = volt(l, r, st.bridge);
    ctl.left.set(l); ctl.right.set(r); ctl.mode.set(st.mode); ctl.bridge.set(st.bridge);
    ctl.left.disable(locked('left')); ctl.right.disable(locked('right')); ctl.mode.disable(locked('mode')); ctl.bridge.disable(locked('bridge'));
    if (st.mode === 'volt' && st.bridge && l !== r) see(`U:${l}:${r}`);
    if (st.mode === 'motor') see(`motor:${l}:${r}:${u > 0 ? 'on' : 'off'}`);
    let ro = T(STR.roV).replace('{u}', fmt(u));
    if (st.mode === 'motor') {
      if (u > 0) {
        const an = E0[l] < E0[r] ? l : r, ca = an === l ? r : l;
        ro += st.hidePol ? T(STR.roTurn) : T(STR.roRun).replace('{m}', T(NAME[an])).replace('{p}', T(NAME[ca]));
      } else ro += T(STR.roStop);
    }
    if (!st.bridge) ro += T(STR.roNoB); else if (l === r) ro += T(STR.roSame);
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['left', 'right', 'bridge', 'mode']) if (k in cfg) st[k] = cfg[k];
      if ('hidePol' in cfg) st.hidePol = !!cfg.hidePol; if ('showE' in cfg) st.showE = !!cfg.showE;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['left', 'right', 'mode', 'bridge'].forEach(k => ctl[k].relabel && ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const COL = { Zn: 0x9fa9b4, Fe: 0x5d6168, Cu: 0xc0683a, Ag: 0xc9ced4 };
const SOLC = { Zn: 0xe9f1f4, Fe: 0xb9e0b9, Cu: 0x2f78d0, Ag: 0xe9f1f4 };
const BXs = [-0.56, 0.56], EX = [-0.64, 0.64], LIQ = 0.42, TOP = 0.98;
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.25, 2.75), target: V(0, 0.52, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  const halves = BXs.map((bx, k) => {
    const g = new THREE.Group(); scene.add(g);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.56, 36, 1, true), glassM); b.position.set(bx, 0.29, 0); g.add(b);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.25, 36), glassM); bot.rotation.x = -Math.PI / 2; bot.position.set(bx, 0.011, 0); g.add(bot);
    const lm = new THREE.MeshStandardMaterial({ color: SOLC.Cu, transparent: true, opacity: 0.45, roughness: 0.15, depthWrite: false });
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, LIQ - 0.012, 36), lm); liq.position.set(bx, 0.012 + (LIQ - 0.012) / 2, 0); g.add(liq);
    const pm = new THREE.MeshStandardMaterial({ color: COL.Zn, metalness: 0.75, roughness: 0.35 });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.62, 0.016), pm); plate.position.set(EX[k], 0.1 + 0.31, 0); g.add(plate);
    const dm = new THREE.MeshStandardMaterial({ color: COL.Cu, metalness: 0.5, roughness: 0.6 });
    const r0 = rng(11 + k), N = 60, spots = [];
    for (let i = 0; i < N; i++) spots.push({ x: (r0() - 0.5) * 0.11, y: -0.31 + 0.02 + r0() * 0.28, side: r0() < 0.5 ? -1 : 1, s: 0.6 + 0.6 * r0(), b: r0() });
    const depo = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 8, 6), dm, N); plate.add(depo);
    const lab = bench.label(V(EX[k], 0.86, 0), { offset: V(0, 0, 0) });
    const labS = bench.label(V(bx, 0.05, 0.3), { offset: V(0, 0, 0) });
    return { lm, pm, plate, dm, depo, spots, lab, labS };
  });
  // wires: electrode top → up → meter
  const wireM = new THREE.MeshStandardMaterial({ color: 0xb8302a, roughness: 0.5 });
  const wirePts = s => [V(EX[s > 0 ? 1 : 0], 0.72, 0), V(EX[s > 0 ? 1 : 0], TOP, 0), V(0.16 * s, TOP, 0)];
  [-1, 1].forEach(s => { const c = new THREE.CatmullRomCurve3(wirePts(s), false, 'catmullrom', 0.05); scene.add(new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.008, 8), wireM)); });
  // electrons: along the full path from the left plate to the right plate (reversed when the right plate is the anode)
  const path = new THREE.CatmullRomCurve3([V(EX[0], 0.5, 0.02), V(EX[0], 0.72, 0.02), V(EX[0], TOP, 0.02), V(-0.16, TOP, 0.02), V(0, TOP + 0.13, 0.06), V(0.16, TOP, 0.02), V(EX[1], TOP, 0.02), V(EX[1], 0.72, 0.02), V(EX[1], 0.5, 0.02)], false, 'catmullrom', 0.02);
  const eM = new THREE.MeshStandardMaterial({ color: 0xffd21a, emissive: 0xffb000, emissiveIntensity: 0.6 });
  const ball = new THREE.SphereGeometry(1, 14, 10);
  const NE = 16, elecs = []; for (let i = 0; i < NE; i++) { const m = new THREE.Mesh(ball, eM); m.scale.setScalar(0.016); scene.add(m); elecs.push(m); }
  // voltmeter
  const meter = new THREE.Group(); meter.position.set(0, TOP, 0); scene.add(meter);
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.08), new THREE.MeshStandardMaterial({ color: 0x2b3440, roughness: 0.6 })); meter.add(box);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.1), new THREE.MeshStandardMaterial({ color: 0xbfd8b8, emissive: 0x405a3a, emissiveIntensity: 0.4 })); scr.position.set(0, 0.02, 0.041); meter.add(scr);
  const labV = bench.label(V(0, TOP + 0.02, 0.05), { offset: V(0, 0, 0) });
  // motor with fan
  const motor = new THREE.Group(); motor.position.set(0, TOP, 0); scene.add(motor);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.14, 24), new THREE.MeshStandardMaterial({ color: 0x8b98a6, metalness: 0.6, roughness: 0.35 })); body.rotation.x = Math.PI / 2; motor.add(body);
  const fan = new THREE.Group(); fan.position.z = 0.1; motor.add(fan);
  const bladeM = new THREE.MeshStandardMaterial({ color: 0xe0a030, side: THREE.DoubleSide });
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.005), bladeM); b.position.y = 0.1; const p = new THREE.Group(); p.rotation.z = i * 2 * Math.PI / 3; p.add(b); fan.add(p); }
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), bladeM); fan.add(hub);
  // salt bridge
  const bpath = new THREE.CatmullRomCurve3([V(-0.42, 0.2, -0.05), V(-0.42, 0.6, -0.05), V(-0.3, 0.7, -0.05), V(0.3, 0.7, -0.05), V(0.42, 0.6, -0.05), V(0.42, 0.2, -0.05)], false, 'catmullrom', 0.3);
  const bridge = new THREE.Mesh(new THREE.TubeGeometry(bpath, 60, 0.035, 14), new THREE.MeshStandardMaterial({ color: 0xf2f2ee, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false }));
  scene.add(bridge);
  const labB = bench.label(V(0, 0.78, -0.05), { offset: V(0, 0, 0) });
  const kM = new THREE.MeshStandardMaterial({ color: 0x8a5cd0 }), nM = new THREE.MeshStandardMaterial({ color: 0xe0782a });
  const NB = 5, bIons = []; for (let i = 0; i < 2 * NB; i++) { const m = new THREE.Mesh(ball, i < NB ? kM : nM); m.scale.setScalar(0.017); scene.add(m); bIons.push(m); }
  const dummy = new THREE.Object3D();
  let t = 0, q = 0, qKey = '', last = performance.now();
  function sync() {
    const st = flat.state, l = st.left, r = st.right, u = volt(l, r, st.bridge), flow = st.mode === 'motor' && u > 0;
    const leftAn = E0[l] < E0[r], key = l + r;
    if (key !== qKey) { qKey = key; q = 0; }
    [l, r].forEach((m, k) => {
      const h = halves[k], an = (k === 0) === leftAn && l !== r;
      h.pm.color.setHex(COL[m]); h.lm.color.setHex(SOLC[m]); h.lm.opacity = m === 'Cu' ? 0.55 : m === 'Fe' ? 0.4 : 0.3;
      h.lab.text = cap(T(NAME[m])) + (st.hidePol || l === r ? '' : an ? ' (−)' : ' (+)');
      h.labS.text = SALT[m];
      // cathode: deposit of its own metal grows while current flows; anode: thins
      const cath = l !== r && !an;
      h.dm.color.setHex(COL[m]);
      h.depo.visible = cath && q > 0.01;
      if (h.depo.visible) {
        h.spots.forEach((sp, i) => { const g = Math.max(0, Math.min(1, q * 1.6 - sp.b * 0.6)) * sp.s; dummy.position.set(sp.x, sp.y, sp.side * 0.008); dummy.scale.set(Math.max(1e-4, g * 1.4), Math.max(1e-4, g * 1.4), Math.max(1e-4, g * 0.8)); dummy.updateMatrix(); h.depo.setMatrixAt(i, dummy.matrix); });
        h.depo.instanceMatrix.needsUpdate = true;
      }
      h.plate.scale.set(an && l !== r ? 1 - 0.25 * q : 1, 1, an && l !== r ? 1 - 0.3 * q : 1);
    });
    meter.visible = st.mode === 'volt'; motor.visible = st.mode === 'motor';
    labV.show(st.mode === 'volt'); labV.text = fmt(u) + ' V';
    bridge.visible = st.bridge; labB.show(st.bridge); labB.text = T(STR.bridge) + ' (KNO₃)';
    // moving particles
    elecs.forEach((e, i) => {
      e.visible = flow;
      if (!flow) return;
      let f = ((i / NE + t * 0.12 * u) % 1 + 1) % 1;
      if (!leftAn) f = 1 - f;
      e.position.copy(path.getPointAt(f));
    });
    bIons.forEach((b, i) => {
      b.visible = flow;
      if (!flow) return;
      const k = i < NB, j = i % NB;
      // K⁺ moves towards the cathode, NO₃⁻ towards the anode
      const toRight = k ? leftAn : !leftAn;
      let f = 0.08 + 0.84 * (((j / NB + t * 0.05 * u) % 1 + 1) % 1);
      if (!toRight) f = 1 - f;
      b.position.copy(bpath.getPointAt(f)); b.position.z += (k ? 0.012 : -0.012);
    });
  }
  bench.onFrame(() => {
    const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
    const st = flat.state, u = volt(st.left, st.right, st.bridge);
    if (st.mode === 'motor' && u > 0) { t += dt; q = Math.min(1, q + dt * u / 25); fan.rotation.z -= dt * u * 9; sync(); }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.cell3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
