/* Elektrochemie – Wasserstoff-Sauerstoff-Brennstoffzelle / 氢氧燃料电池 / hydrogen–oxygen fuel cell (ES module).
   A cell with two gas chambers; in the middle the electrolyte with a porous, catalyst-coated electrode on each side.
   Left: hydrogen (anode, negative pole), right: oxygen (cathode, positive pole). Both gases are fed from cylinders
   (valves = toggles). Current flows only while both gases are supplied; then electrons run through the wire and the
   motor from the anode to the cathode, ions move through the electrolyte and water drips out.
     el 'acid' (proton-exchange membrane): anode H₂ → 2 H⁺ + 2 e⁻, cathode O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O; H⁺ move left → right,
            water forms at the cathode (oxygen side).
     el 'alk'  (potassium hydroxide solution): anode H₂ + 2 OH⁻ → 2 H₂O + 2 e⁻, cathode O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻;
            OH⁻ move right → left, net water forms at the anode (hydrogen side).
   Overall 2 H₂ + O₂ → 2 H₂O; theoretical cell voltage 1.23 V (standard conditions).
   apply(cfg) keys: el, h2, o2, reset, locked (any of 'el', 'h2', 'o2')
   seen: 'run:<el>' (both gases), 'half:<el>' (only H₂), 'oonly:<el>' (only O₂)
   Registers window.Sims.fuel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const EQ = {
  acid: { an: 'H₂ → 2 H⁺ + 2 e⁻', cat: 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', ion: 'H⁺', water: 'cat' },
  alk: { an: 'H₂ + 2 OH⁻ → 2 H₂O + 2 e⁻', cat: 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻', ion: 'OH⁻', water: 'an' }
};
const STR = {
  el: L3('Elektrolyt', '电解质', 'Electrolyte'),
  acid: L3('saure Membran (PEM)', '酸性质子交换膜（PEM）', 'acidic membrane (PEM)'),
  alk: L3('Kalilauge (alkalisch)', '氢氧化钾溶液（碱性）', 'potassium hydroxide (alkaline)'),
  h2: L3('Wasserstoff zuführen', '通入氢气', 'Supply hydrogen'),
  o2: L3('Sauerstoff zuführen', '通入氧气', 'Supply oxygen'),
  anode: L3('Anode (−)', '负极（阳极）', 'anode (−)'),
  cathode: L3('Kathode (+)', '正极（阴极）', 'cathode (+)'),
  ox: L3('Oxidation', '氧化', 'oxidation'), red: L3('Reduktion', '还原', 'reduction'), tot: L3('Gesamt', '总反应', 'overall'),
  memb: L3('Membran: nur H⁺ kommen durch', '质子交换膜：只有 H⁺ 能通过', 'membrane: only H⁺ pass'),
  koh: L3('Kalilauge: OH⁻ wandern', '氢氧化钾溶液：OH⁻ 迁移', 'KOH solution: OH⁻ move'),
  water: L3('Wasser', '水', 'water'),
  roRun: L3('Strom fließt: Elektronen wandern durch den Motor von der Anode zur Kathode, {i} durch den Elektrolyten · theoretische Spannung 1,23 V', '有电流：电子经过电动机从负极流向正极，{i} 穿过电解质 · 理论电压 1.23 V', 'Current flows: electrons go through the motor from the anode to the cathode, {i} through the electrolyte · theoretical voltage 1.23 V'),
  roH: L3('Kein Strom: An der Kathode fehlt der Sauerstoff, der die Elektronen aufnehmen könnte', '没有电流：正极缺少能接受电子的氧气', 'No current: at the cathode there is no oxygen to take up the electrons'),
  roO: L3('Kein Strom: An der Anode fehlt der Wasserstoff, der Elektronen abgeben könnte', '没有电流：负极缺少能给出电子的氢气', 'No current: at the anode there is no hydrogen to give away electrons'),
  ro0: L3('Beide Ventile geschlossen – kein Strom', '两个阀门都关着——没有电流', 'Both valves closed – no current'),
  view: L3('Ziehen: drehen · gelb Elektronen, rot H⁺, blau OH⁻ · Paare: weiß H₂, rot O₂', '拖动：旋转 · 黄色为电子，红色为 H⁺，蓝色为 OH⁻ · 成对小球：白色 H₂，红色 O₂', 'Drag: rotate · yellow electrons, red H⁺, blue OH⁻ · pairs: white H₂, red O₂'),
  schem: L3('Elektrodenreaktionen', '电极反应', 'Electrode reactions')
};

function makeFlat(init) {
  const st = Object.assign({ el: 'acid', h2: false, o2: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.el = Controls.segmented({ label: () => T(STR.el), value: st.el, options: ['acid', 'alk'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('el')) { ctl.el.set(st.el); return; } st.el = v; update(); } });
    ctl.el.el.classList.add('ctl-wrap');
    ['h2', 'o2'].forEach(k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } }); });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.el.el, ctl.h2.el, ctl.o2.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 182');
    const s = svgKit(svg), e = EQ[st.el], on = st.h2 && st.o2;
    const c = x => on ? x : 'var(--muted)';
    s.txt(10, 22, `${T(STR.anode)} · ${T(STR.ox)}`, 12, 'start', c('#2f6fae'), 700);
    s.txt(10, 44, e.an, 15, 'start', c('var(--text)'), 700);
    s.txt(10, 76, `${T(STR.cathode)} · ${T(STR.red)}`, 12, 'start', c('#c0392b'), 700);
    s.txt(10, 98, e.cat, 15, 'start', c('var(--text)'), 700);
    s.el('line', { x1: 10, y1: 116, x2: 290, y2: 116, style: 'stroke:var(--line);stroke-width:1.2' });
    s.txt(10, 138, T(STR.tot), 12, 'start', 'var(--muted)', 700);
    s.txt(10, 160, '2 H₂ + O₂ → 2 H₂O', 15, 'start', c('var(--text)'), 700);
    s.txt(290, 160, 'U₀ = ' + I18N.num(1.23, 2) + ' V', 13, 'end', 'var(--muted)', 700);
  }
  function update() {
    ctl.el.set(st.el); ctl.el.disable(locked('el'));
    ['h2', 'o2'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
    if (st.h2 && st.o2) see('run:' + st.el);
    else if (st.h2) see('half:' + st.el);
    else if (st.o2) see('oonly:' + st.el);
    readout.textContent = st.h2 && st.o2 ? T(STR.roRun).replace('{i}', EQ[st.el].ion) : st.h2 ? T(STR.roH) : st.o2 ? T(STR.roO) : T(STR.ro0);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['el', 'h2', 'o2']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['el', 'h2', 'o2'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const W2 = 0.5, Y0 = 0.06, Y1 = 0.56, ZD = 0.2, EXL = -0.07, EXR = 0.07, TOP = 0.98, BX = 1.0;
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.25, 1.35, 3.0), target: V(0, 0.5, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const frameM = new THREE.MeshStandardMaterial({ color: 0x5d6670, roughness: 0.5, metalness: 0.3 });
  // housing: transparent box with a frame
  const H = Y1 - Y0;
  const box = new THREE.Mesh(new THREE.BoxGeometry(2 * W2, H, 2 * ZD), glassM); box.position.set(0, Y0 + H / 2, 0); scene.add(box);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * W2, H, 2 * ZD)), new THREE.LineBasicMaterial({ color: 0x6b7480 })); edges.position.copy(box.position); scene.add(edges);
  const foot = new THREE.Mesh(new THREE.BoxGeometry(2 * W2 + 0.06, 0.05, 2 * ZD + 0.06), frameM); foot.position.set(0, 0.025, 0); scene.add(foot);
  // electrolyte between the electrodes + electrodes
  const membM = new THREE.MeshStandardMaterial({ color: 0xeedc8a, transparent: true, opacity: 0.85, roughness: 0.4 });
  const memb = new THREE.Mesh(new THREE.BoxGeometry(EXR - EXL - 0.03, H - 0.04, 2 * ZD - 0.02), membM); memb.position.set(0, Y0 + H / 2, 0); scene.add(memb);
  const elecM = new THREE.MeshStandardMaterial({ color: 0x2f3237, roughness: 0.9 });
  [EXL, EXR].forEach(x => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.03, H - 0.04, 2 * ZD - 0.02), elecM); p.position.set(x, Y0 + H / 2, 0); scene.add(p); });
  // gas cylinders and hoses
  const cyl = (x, cap) => {
    const g = new THREE.Group(); g.position.set(x, 0, -0.12); scene.add(g);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.62, 28), new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.5, roughness: 0.4 })); b.position.y = 0.31; g.add(b);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: cap, roughness: 0.5 })); top.position.y = 0.62; g.add(top);
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x777777 })); valve.position.y = 0.76; g.add(valve);
    return valve;
  };
  const vH = cyl(-BX, 0xc0392b), vO = cyl(BX, 0x2f6fae);
  const hoseM = new THREE.MeshStandardMaterial({ color: 0x3b4048, roughness: 0.6 });
  const hose = pts => scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.2), 40, 0.014, 8), hoseM));
  hose([V(-BX, 0.8, -0.12), V(-BX, 0.88, -0.12), V(-0.6, 0.8, -0.06), V(-0.3, Y1 + 0.08, 0), V(-0.3, Y1, 0)]);
  hose([V(BX, 0.8, -0.12), V(BX, 0.88, -0.12), V(0.6, 0.8, -0.06), V(0.3, Y1 + 0.08, 0), V(0.3, Y1, 0)]);
  // water outlets low at the outer walls + dishes
  const outM = new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.4, roughness: 0.4 });
  [-1, 1].forEach(sg => { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 12), outM); o.rotation.z = Math.PI / 2; o.position.set(sg * (W2 + 0.05), Y0 + 0.07, 0.08); scene.add(o); });
  // wires and motor
  const wireM = new THREE.MeshStandardMaterial({ color: 0xb8302a, roughness: 0.5 });
  const wl = [V(EXL, Y1 - 0.02, 0.12), V(EXL, Y1 + 0.1, 0.12), V(-0.12, TOP - 0.06, 0.12), V(-0.07, TOP, 0.12)];
  const wr = [V(EXR, Y1 - 0.02, 0.12), V(EXR, Y1 + 0.1, 0.12), V(0.12, TOP - 0.06, 0.12), V(0.07, TOP, 0.12)];
  [wl, wr].forEach(p => scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, false, 'catmullrom', 0.1), 30, 0.008, 8), wireM)));
  const ePath = new THREE.CatmullRomCurve3([...wl, V(0, TOP + 0.09, 0.16), ...wr.slice().reverse()], false, 'catmullrom', 0.1);
  const motor = new THREE.Group(); motor.position.set(0, TOP, 0.12); scene.add(motor);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.13, 24), new THREE.MeshStandardMaterial({ color: 0x8b98a6, metalness: 0.6, roughness: 0.35 })); body.rotation.x = Math.PI / 2; motor.add(body);
  const fan = new THREE.Group(); fan.position.z = 0.09; motor.add(fan);
  const bladeM = new THREE.MeshStandardMaterial({ color: 0xe0a030, side: THREE.DoubleSide });
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.17, 0.005), bladeM); b.position.y = 0.085; const p = new THREE.Group(); p.rotation.z = i * 2 * Math.PI / 3; p.add(b); fan.add(p); }
  // particles
  const ball = new THREE.SphereGeometry(1, 12, 8);
  const eM = new THREE.MeshStandardMaterial({ color: 0xffd21a, emissive: 0xffb000, emissiveIntensity: 0.6 });
  const hM = new THREE.MeshStandardMaterial({ color: 0xf4f4f0, roughness: 0.4 }), oM = new THREE.MeshStandardMaterial({ color: 0xd8392c, roughness: 0.4 });
  const ipM = new THREE.MeshStandardMaterial({ color: 0xe0402a, emissive: 0x601010, emissiveIntensity: 0.4 }), inM = new THREE.MeshStandardMaterial({ color: 0x3f6fd8, emissive: 0x102060, emissiveIntensity: 0.4 });
  const wM = new THREE.MeshStandardMaterial({ color: 0x5aa8e0, transparent: true, opacity: 0.8 });
  const NE = 14, elecs = []; for (let i = 0; i < NE; i++) { const m = new THREE.Mesh(ball, eM); m.scale.setScalar(0.014); scene.add(m); elecs.push(m); }
  const diatomic = (mat) => { const g = new THREE.Group(); [-1, 1].forEach(s => { const a = new THREE.Mesh(ball, mat); a.scale.setScalar(0.022); a.position.x = s * 0.016; g.add(a); }); scene.add(g); return g; };
  const r0 = rng(7);
  const NG = 12;
  const gasH = [], gasO = [];
  for (let i = 0; i < NG; i++) { gasH.push({ m: diatomic(hM), y: Y0 + 0.06 + r0() * (H - 0.12), z: (r0() - 0.5) * 0.3, ph: r0(), rx: r0() * 6 }); gasO.push({ m: diatomic(oM), y: Y0 + 0.06 + r0() * (H - 0.12), z: (r0() - 0.5) * 0.3, ph: r0(), rx: r0() * 6 }); }
  const NI = 8, ions = []; for (let i = 0; i < NI; i++) { const m = new THREE.Mesh(ball, ipM); m.scale.setScalar(0.016); scene.add(m); ions.push({ m, y: Y0 + 0.06 + r0() * (H - 0.12), z: (r0() - 0.5) * 0.3, ph: r0() }); }
  const ND = 3, drops = []; for (let i = 0; i < ND; i++) { const m = new THREE.Mesh(ball, wM); m.scale.set(0.014, 0.019, 0.014); scene.add(m); drops.push({ m, ph: i / ND }); }
  const labA = bench.label(V(-0.28, Y1 + 0.06, 0.22), { offset: V(0, 0, 0) }), labC = bench.label(V(0.28, Y1 + 0.06, 0.22), { offset: V(0, 0, 0) });
  const labM = bench.label(V(0, Y0 - 0.02, ZD + 0.02), { offset: V(0, 0, 0) });
  const labH = bench.label(V(-BX, 0.45, 0.02), { offset: V(0, 0, 0) }), labO = bench.label(V(BX, 0.45, 0.02), { offset: V(0, 0, 0) });
  const labW = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) });
  let t = 0, last = performance.now();
  function sync() {
    const st = flat.state, on = st.h2 && st.o2, alk = st.el === 'alk';
    labA.text = T(STR.anode); labA.show(true); labC.text = T(STR.cathode); labC.show(true);
    labM.text = T(alk ? STR.koh : STR.memb); labM.show(true);
    labH.text = 'H₂'; labH.show(true); labO.text = 'O₂'; labO.show(true);
    membM.color.setHex(alk ? 0xbfe0f0 : 0xeedc8a);
    vH.material.color.setHex(st.h2 ? 0x2e9a4a : 0x777777); vO.material.color.setHex(st.o2 ? 0x2e9a4a : 0x777777);
    ions.forEach(o => { o.m.material = alk ? inM : ipM; });
    const wSide = EQ[st.el].water === 'cat' ? 1 : -1;
    labW.retarget(V(wSide * (W2 + 0.13), Y0 + 0.13, 0.08)); labW.text = T(STR.water) + ' (H₂O)'; labW.show(on);
    // moving parts (time only advances while frames run; purely visual)
    gasH.forEach((g, i) => { g.m.visible = st.h2; });
    gasO.forEach((g, i) => { g.m.visible = st.o2; });
    elecs.forEach(e => { e.visible = on; }); ions.forEach(o => { o.m.visible = on; }); drops.forEach(d => { d.m.visible = on; });
    place();
  }
  function place() {
    const st = flat.state, on = st.h2 && st.o2, alk = st.el === 'alk';
    const drift = (g, sg) => {
      // a gas molecule drifts towards its electrode (and is used up there) while current flows, else it wanders
      const f = ((g.ph + t * (on ? 0.12 : 0.03)) % 1);
      const x = on ? sg * (W2 - 0.04) + (sg * (Math.abs(EXL) + 0.04) - sg * (W2 - 0.04)) * f : sg * (0.2 + 0.25 * Math.abs(Math.sin(6.28 * f)));
      g.m.position.set(x, g.y + 0.02 * Math.sin(t * 2 + g.rx), g.z); g.m.rotation.set(g.rx + t, g.rx, 0);
    };
    gasH.forEach(g => drift(g, -1)); gasO.forEach(g => drift(g, 1));
    if (!on) return;
    elecs.forEach((e, i) => e.position.copy(ePath.getPointAt(((i / NE + t * 0.18) % 1 + 1) % 1)));
    ions.forEach(o => { const f = (o.ph + t * 0.25) % 1, x = alk ? EXR - (EXR - EXL) * f : EXL + (EXR - EXL) * f; o.m.position.set(x, o.y, o.z); });
    const wSide = EQ[st.el].water === 'cat' ? 1 : -1;
    drops.forEach(d => { const f = (d.ph + t * 0.6) % 1; d.m.position.set(wSide * (W2 + 0.12), Y0 + 0.06 - 0.1 * f * f, 0.08); d.m.visible = f < 0.95; });
    fan.rotation.z = -t * 9;
  }
  bench.onFrame(() => { const now = performance.now(); t += Math.min(0.05, (now - last) / 1000); last = now; place(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.fuel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
