/* Organische Chemie – Kunststoffe / 塑料 / plastics (ES module).
   view 'poly': radical polymerisation of ethene. A start radical R• (drawn as a CH3 group) with n ethene units added
     (n = 0…5, zigzag chain, C–C 1.54 Å); a free ethene molecule waits at the chain end. "Monomer anlagern" opens its
     C=C bond and adds it (blend animation p 0 → 1); the radical (yellow) moves to the new chain end.
   view 'struct': a lump of plastic made of chains (seeded random curves) – thermoplastic (no cross-links),
     elastomer (few cross-links), thermoset (many cross-links) – heated with T (20…300 °C, model thresholds):
     thermoplastic softens from 120 °C and flows into a puddle; elastomer and thermoset do not melt and
     decompose (turn dark) from 280 °C. Chains jiggle more with T.
   apply(cfg) keys: view ('poly' | 'struct'), n (0…5, jumps), type ('thermo' | 'elast' | 'duro'), T, reset (clears seen),
                    locked (any of 'view', 'add', 'type', 'T')
   seen: 'n:<n>', 'hot:<type>' (T ≥ 280 reached)
   Registers window.Sims.polymer3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow, blend } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const NMAX = 5, TSOFT = 120, TDEC = 280;
const STR = {
  view: L3('Ansicht', '视图', 'View'),
  poly: L3('Polymerisation', '聚合反应', 'Polymerisation'),
  struct: L3('Kunststoff erhitzen', '加热塑料', 'Heat the plastic'),
  add: L3('Monomer anlagern', '加上一个单体', 'Add a monomer'),
  restart: L3('Neu starten', '重新开始', 'Start again'),
  type: L3('Kunststoff', '塑料', 'Plastic'),
  thermo: L3('Thermoplast', '热塑性塑料', 'thermoplastic'),
  elast: L3('Elastomer', '弹性体', 'elastomer'),
  duro: L3('Duroplast', '热固性塑料', 'thermoset'),
  T: L3('Temperatur', '温度', 'Temperature'),
  roP1: L3('1 Ethen-Molekül angelagert · Kette mit {c} C-Atomen · das Radikal (gelb) sitzt am Kettenende', '已加上 1 个乙烯分子 · 链中有 {c} 个 C 原子 · 自由基（黄色）位于链端', '1 ethene molecule added · chain of {c} C atoms · the radical (yellow) sits at the chain end'),
  roP: L3('{n} Ethen-Moleküle angelagert · Kette mit {c} C-Atomen · das Radikal (gelb) sitzt am Kettenende', '已加上 {n} 个乙烯分子 · 链中有 {c} 个 C 原子 · 自由基（黄色）位于链端', '{n} ethene molecules added · chain of {c} C atoms · the radical (yellow) sits at the chain end'),
  roS: L3('{t} bei {T} °C: {s}', '{t}，{T} °C：{s}', '{t} at {T} °C: {s}'),
  hard: L3('fest', '坚硬', 'solid'),
  soft: L3('erweicht und fließt – die Ketten gleiten aneinander vorbei', '软化并流动——分子链彼此滑开', 'softens and flows – the chains slide past each other'),
  elastic: L3('weich und elastisch, schmilzt nicht', '柔软而有弹性，不熔化', 'soft and elastic, does not melt'),
  dec: L3('schmilzt nicht – es zersetzt sich', '不熔化——而是分解', 'does not melt – it decomposes'),
  hardD: L3('hart, schmilzt nicht', '坚硬，不熔化', 'hard, does not melt'),
  sh: { hard: L3('fest', '坚硬', 'solid'), soft: L3('weich, fließt', '变软、流动', 'soft, flows'), elastic: L3('elastisch', '有弹性', 'elastic'), dec: L3('zersetzt sich', '分解', 'decomposes'), hardD: L3('hart', '坚硬', 'hard') },
  model: L3('Modell: Erweichen ab 120 °C, Zersetzen ab 280 °C', '模型：120 °C 起软化，280 °C 起分解', 'Model: softening from 120 °C, decomposition from 280 °C'),
  linkCap: L3('rot = Vernetzung der Ketten', '红色 = 链之间的交联', 'red = cross-links between chains'),
  none: L3('keine', '无', 'none'),
  few: L3('weitmaschig', '稀疏', 'wide-meshed'),
  many: L3('engmaschig', '紧密', 'close-meshed'),
  radL: L3('R• = Startradikal', 'R• = 引发自由基', 'R• = starting radical'),
  view3P: L3('Ziehen: drehen · grau C, weiß H · gelb: Radikal (ungepaartes Elektron)', '拖动：旋转 · 灰色 C，白色 H · 黄色：自由基（未成对电子）', 'Drag: rotate · grey C, white H · yellow: radical (unpaired electron)'),
  view3S: L3('Ziehen: drehen · Linien: Polymerketten · rot: Vernetzungsstellen', '拖动：旋转 · 线条：聚合物链 · 红色：交联点', 'Drag: rotate · lines: polymer chains · red: cross-links'),
  schemP: L3('Reaktionsgleichung', '反应方程式', 'Equation'),
  schemS: L3('Aufbau und Verhalten beim Erhitzen', '结构与受热时的表现', 'Structure and behaviour on heating')
};
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);

/* ---------- polymerisation geometry ---------- */
const H = k => ({ k, e: 'H' });
/** start radical R (CH3 group) + n ethene units; the last C has a ghost (the radical's free direction) */
function chainMol(n) {
  const total = 2 * n;
  const cnode = i => {
    const rad = { k: 'rad', ghost: true };
    if (i === total) return { k: 'c' + i, e: 'C', zig: i % 2 ? -1 : 1, c: [rad, H('c' + i + 'a'), H('c' + i + 'b')] };
    return { k: 'c' + i, e: 'C', zig: i % 2 ? -1 : 1, c: [cnode(i + 1), H('c' + i + 'a'), H('c' + i + 'b')] };
  };
  const first = V(0.82, -0.57, 0);
  return grow({ k: 'R', e: 'C', first, c: [n ? cnode(1) : { k: 'rad', ghost: true }, H('Ra'), H('Rb'), H('Rc')] });
}
/** free ethene with keys c<i>, c<i+1> near the ghost g of a chain */
function freeEthene(i, g) {
  const a = g.at.clone().addScaledVector(g.dir, 2.3).add(V(0.3, 1.2, 0)), b = a.clone().add(V(1.34, 0, 0));
  const atoms = [['C', a], ['C', b]], bonds = [[0, 1, 2]], keys = { ['c' + i]: 0, ['c' + (i + 1)]: 1 };
  [[a, -1, 'c' + i], [b, 1, 'c' + (i + 1)]].forEach(([p, s, k]) => ['a', 'b'].forEach((x, j) => {
    const ang = s < 0 ? (j ? 2 : 4) * Math.PI / 3 : (j ? 1 : -1) * Math.PI / 3;
    atoms.push(['H', p.clone().add(V(Math.cos(ang) * 1.09, Math.sin(ang) * 1.09, 0))]); keys[k + x] = atoms.length - 1; bonds.push([k === 'c' + i ? 0 : 1, atoms.length - 1, 1]);
  }));
  return { atoms, bonds, keys };
}
function join(a, b) {
  const o = a.atoms.length, keys = { ...a.keys };
  for (const k in b.keys) keys[k] = b.keys[k] + o;
  return { atoms: [...a.atoms, ...b.atoms], bonds: [...a.bonds, ...b.bonds.map(([i, j, x]) => [i + o, j + o, x])], keys, ghosts: a.ghosts };
}
export function polyState(n) {
  const c = chainMol(n);
  return n < NMAX ? join(c, freeEthene(2 * n + 1, c.ghosts.rad)) : c;
}

function makeFlat(init) {
  const st = Object.assign({ view: 'poly', n: 0, p: 0, target: null, type: 'thermo', T: 20, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bA, bR;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.7, () => { if (st.p >= 1 && st.target == null) { st.n += 1; st.p = 0; } update(); });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.view = Controls.segmented({ label: () => T(STR.view), value: st.view, options: ['poly', 'struct'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('view') || st.target != null) { ctl.view.set(st.view); return; } st.view = v; update(); } });
    bA = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('add') || st.target != null || st.n >= NMAX) return; st.p = 0; run(1); update(); } });
    bR = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('add') || st.target != null) return; st.n = 0; st.p = 0; update(); } });
    row = el('div', { class: 'lens-ctl' }, bA, bR);
    ctl.type = Controls.segmented({ label: () => T(STR.type), value: st.type, options: ['thermo', 'elast', 'duro'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('type')) { ctl.type.set(st.type); return; } st.type = v; st.T = 20; update(); } });
    ctl.T = Controls.slider({ label: () => T(STR.T), min: 20, max: 300, step: 20, value: st.T, format: v => v + ' °C', onChange: v => { if (locked('T')) return; st.T = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.view.el, row, ctl.type.el, ctl.T.el, readout);
  }
  function stateKey() {
    if (st.T >= TDEC && st.type !== 'thermo') return 'dec';
    if (st.type === 'thermo') return st.T >= TSOFT ? 'soft' : 'hard';
    return st.type === 'elast' ? 'elastic' : 'hardD';
  }
  const stateText = () => STR[stateKey()];
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg);
    if (st.view === 'poly') {
      const k = Math.max(1, st.n);
      s.txt(170, 50, k + ' CH₂=CH₂  →  –(CH₂–CH₂)' + sub(k) + '–', 15, 'middle', 'var(--text)', 700);
      s.txt(98, 74, T(L3('Ethen (Monomer)', '乙烯（单体）', 'ethene (monomer)')), 11, 'middle', 'var(--muted)', 600);
      s.txt(240, 74, T(L3('Polyethen (Polymer)', '聚乙烯（聚合物）', 'polyethene (polymer)')), 11, 'middle', 'var(--muted)', 600);
      // chain sketch: R–CH2–CH2–…–CH2•
      const units = st.n, x0 = 40, y = 120;
      s.txt(x0, y + 5, 'R', 13, 'middle', 'var(--text)', 700);
      let x = x0 + 10;
      for (let i = 0; i < units; i++) {
        s.el('line', { x1: x, y1: y, x2: x + 8, y2: y, style: 'stroke:var(--text);stroke-width:1.5' });
        s.el('rect', { x: x + 8, y: y - 10, width: 26, height: 20, rx: 4, style: 'fill:rgba(63,125,58,.15);stroke:#3f7d3a;stroke-width:1' });
        s.txt(x + 21, y + 4, 'C₂H₄', 8.5, 'middle', 'var(--text)', 700);
        x += 34;
      }
      s.el('circle', { cx: x + 5, cy: y, r: 5, style: 'fill:#f2c230;stroke:#b8901a;stroke-width:1' });
      s.txt(170, 160, T(STR.radL), 10, 'middle', 'var(--muted)', 600);
      return;
    }
    // structure sketch: three small boxes of chains, the current type framed; thermometer
    const types = ['thermo', 'elast', 'duro'], links = { thermo: 0, elast: 2, duro: 7 };
    types.forEach((t, i) => {
      const x0 = 18 + i * 82, y0 = 24, cur = t === st.type;
      s.el('rect', { x: x0, y: y0, width: 72, height: 62, rx: 6, style: `fill:none;stroke:${cur ? '#3f7d3a' : 'var(--line)'};stroke-width:${cur ? 2 : 1}` });
      for (let c = 0; c < 4; c++) {
        const yy = y0 + 12 + c * 13, d = `M${x0 + 6},${yy} q 10,${c % 2 ? 8 : -8} 20,0 t 20,0 t 20,0`;
        s.el('path', { d, style: 'fill:none;stroke:var(--text);stroke-width:1.4' });
      }
      for (let l = 0; l < links[t]; l++) { const lx = x0 + 12 + (l * 23) % 50, ly = y0 + 18 + (l % 3) * 13; s.el('line', { x1: lx, y1: ly, x2: lx, y2: ly + 8, style: 'stroke:#c4302b;stroke-width:2' }); }
      s.txt(x0 + 36, y0 + 76, T(STR[t]), 10, 'middle', cur ? 'var(--text)' : 'var(--muted)', cur ? 700 : 600);
      s.txt(x0 + 36, y0 + 89, T(STR[['none', 'few', 'many'][i]]), 9, 'middle', 'var(--muted)', 600);
    });
    s.txt(18, 14, T(STR.linkCap), 9.5, 'start', '#c4302b', 700);
    // thermometer
    const tx = 300, ty0 = 30, ty1 = 140, f = (st.T - 20) / 280;
    s.el('rect', { x: tx - 5, y: ty0, width: 10, height: ty1 - ty0, rx: 5, style: 'fill:none;stroke:var(--muted);stroke-width:1.2' });
    s.el('rect', { x: tx - 3, y: ty1 - f * (ty1 - ty0), width: 6, height: f * (ty1 - ty0), rx: 3, style: 'fill:#c4502f' });
    s.el('circle', { cx: tx, cy: ty1 + 7, r: 8, style: 'fill:#c4502f' });
    [[TSOFT, '120'], [TDEC, '280']].forEach(([t, lab]) => { const yy = ty1 - (t - 20) / 280 * (ty1 - ty0); s.el('line', { x1: tx + 6, y1: yy, x2: tx + 12, y2: yy, style: 'stroke:var(--muted);stroke-width:1' }); s.txt(tx + 14, yy + 3, lab, 8.5, 'start', 'var(--muted)', 600); });
    s.txt(140, 138, T(STR.T) + ' ' + st.T + ' °C: ' + T(STR.sh[stateKey()]), 12, 'middle', st.T >= TDEC && st.type !== 'thermo' ? '#8c2f1e' : 'var(--text)', 700);
    s.txt(140, 160, T(STR.model), 9, 'middle', 'var(--muted)', 600);
  }
  function update() {
    see('n:' + st.n);
    if (st.view === 'struct' && st.T >= TDEC) see('hot:' + st.type);
    const busy = st.target != null, P = st.view === 'poly';
    ctl.view.set(st.view); ctl.view.disable(locked('view') || busy);
    ctl.view.el.style.display = locked('view') ? 'none' : '';
    bA.textContent = T(STR.add); bR.textContent = T(STR.restart);
    bA.disabled = locked('add') || busy || st.n >= NMAX; bR.disabled = locked('add') || busy || st.n === 0;
    row.style.display = P && !locked('add') ? '' : 'none';
    ctl.type.set(st.type); ctl.type.disable(locked('type')); ctl.type.el.style.display = P ? 'none' : '';
    ctl.T.set(st.T); ctl.T.disable(locked('T')); ctl.T.el.style.display = P ? 'none' : '';
    readout.textContent = P ? T(st.n === 1 ? STR.roP1 : STR.roP).replace('{n}', st.n).replace('{c}', 2 * st.n + 1)
      : T(STR.roS).replace('{t}', T(STR[st.type])).replace('{T}', st.T).replace('{s}', T(stateText()));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['view', 'type', 'T'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('n' in cfg) { st.n = cfg.n; st.p = 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['view', 'type', 'T'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.5, SC = 0.13, LS = 1.6;
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.3, 2.3), target: V(0, CY - 0.1, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  // polymerisation
  const poly = new THREE.Group(); poly.position.set(-0.92, CY + 0.05, 0); scene.add(poly);
  const radM = new THREE.MeshStandardMaterial({ color: 0xf2c230, emissive: 0x6b5208, transparent: true, opacity: 0.85 });
  const ball = new THREE.SphereGeometry(1, 20, 14);
  // plastic lump
  const lump = new THREE.Group(); lump.position.set(0, 0.01, 0); lump.scale.setScalar(LS); scene.add(lump);
  const r = rng(7), chains = [], NC = 9;
  const chainM = { thermo: new THREE.MeshStandardMaterial({ color: 0x3f7fc0, roughness: 0.5 }), elast: new THREE.MeshStandardMaterial({ color: 0x3f8f4a, roughness: 0.6 }), duro: new THREE.MeshStandardMaterial({ color: 0xc08a2a, roughness: 0.5 }) };
  const burnt = new THREE.Color(0x2a2018);
  const curves = [];
  for (let c = 0; c < NC; c++) {
    const pts = []; let p = V((r() - 0.5) * 0.6, 0.08 + r() * 0.36, (r() - 0.5) * 0.4);
    for (let i = 0; i < 14; i++) { pts.push(p.clone()); p = p.clone().add(V((r() - 0.5) * 0.22, (r() - 0.5) * 0.14, (r() - 0.5) * 0.16)); p.x = Math.max(-0.42, Math.min(0.42, p.x)); p.y = Math.max(0.05, Math.min(0.5, p.y)); p.z = Math.max(-0.3, Math.min(0.3, p.z)); }
    curves.push(new THREE.CatmullRomCurve3(pts));
  }
  const tubeGeo = curves.map(cv => new THREE.TubeGeometry(cv, 140, 0.011, 7));
  for (let c = 0; c < NC; c++) { const g = new THREE.Group(); lump.add(g); chains.push(g); }
  // cross-links: closest point pairs between different chains
  const pairs = [];
  for (let a = 0; a < NC; a++) for (let b = a + 1; b < NC; b++) {
    let best = null;
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) { const pa = curves[a].getPoint(i / 20), pb = curves[b].getPoint(j / 20), d = pa.distanceTo(pb); if (!best || d < best.d) best = { d, pa, pb, a, b }; }
    if (best.d > 0.03) pairs.push(best);
  }
  pairs.sort((x, y) => x.d - y.d);
  const linkM = new THREE.MeshStandardMaterial({ color: 0xc4302b }), stick = new THREE.CylinderGeometry(0.012, 0.012, 1, 8);
  const linkGroup = new THREE.Group(); lump.add(linkGroup);
  let key = '', shape = 1, temp = 20, t0 = performance.now();
  function sync() {
    const st = flat.state, P = st.view === 'poly';
    poly.visible = P; lump.visible = !P;
    if (P) {
      const k2 = 'p' + st.n + '|' + st.p.toFixed(3);
      if (k2 === key) return; key = k2;
      poly.clear();
      const A = polyState(st.n), anim = st.target != null || st.p > 0;
      const m = anim && st.n < NMAX ? blend(A, polyState(st.n + 1), st.p, null) : { atoms: A.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: A.bonds, scale: A.atoms.map(() => 1) };
      const model = buildModel({ atoms: m.atoms, bonds: m.bonds }, SC);
      model.atoms.forEach((a, i) => { a.scale.multiplyScalar(Math.max(0.001, m.scale[i])); a.visible = m.scale[i] > 0.02; });
      poly.add(model.group);
      const g = (anim && st.p >= 0.5 ? chainMol(st.n + 1) : chainMol(st.n)).ghosts.rad;
      const dot = new THREE.Mesh(ball, radM); dot.scale.setScalar(0.32 * SC); dot.position.copy(g.at.clone().addScaledVector(g.dir, 0.75)).multiplyScalar(SC); poly.add(dot);
      return;
    }
    const k2 = 's' + st.type;
    if (k2 !== key) {
      key = k2;
      chains.forEach((g, c) => { g.clear(); const m = new THREE.Mesh(tubeGeo[c], chainM[st.type].clone()); m.castShadow = true; g.add(m); });
      linkGroup.clear();
      pairs.slice(0, { thermo: 0, elast: 6, duro: 24 }[st.type]).forEach(({ pa, pb }) => {
        const m = new THREE.Mesh(stick, linkM), d = pb.clone().sub(pa);
        m.scale.y = Math.max(0.02, d.length()); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); m.position.copy(pa).add(pb).multiplyScalar(0.5); linkGroup.add(m);
      });
    }
  }
  bench.onFrame(() => {
    const st = flat.state;
    if (st.target != null) sync();
    if (st.view !== 'struct') return;
    temp += (st.T - temp) * 0.08;
    const melt = st.type === 'thermo' && st.T >= TSOFT, goal = melt ? 0.35 : 1;
    shape += (goal - shape) * 0.04;
    lump.scale.set(LS * (1 + (1 - shape) * 0.9), LS * shape, LS * (1 + (1 - shape) * 0.9));
    const amp = 0.002 + 0.012 * (temp - 20) / 280, t = (performance.now() - t0) / 1000;
    chains.forEach((g, c) => { g.position.set(Math.sin(t * 7 + c) * amp, Math.sin(t * 9 + c * 2) * amp, Math.cos(t * 8 + c) * amp); });
    linkGroup.position.copy(chains[0].position);
    const dec = st.type !== 'thermo' && temp >= TDEC - 5 ? Math.min(1, (temp - TDEC + 5) / 20) : 0;
    chains.forEach(g => g.children.forEach(m => m.material.color.copy(chainM[st.type].color).lerp(burnt, dec)));
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.polymer3d = init => wrap3d(makeFlat(init), createView, s => s.view === 'poly' ? STR.schemP : STR.schemS, s => s.view === 'poly' ? STR.view3P : STR.view3S);
