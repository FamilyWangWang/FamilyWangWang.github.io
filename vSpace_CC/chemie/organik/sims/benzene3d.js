/* Organische Chemie – Benzol / 苯 / benzene (ES module).
   Three six-membered rings, lying flat (x–z plane), π electrons as clouds above and below:
     hexen  – cyclohexene C6H10, one C=C (134 pm), half-chair (C4 up, C5 down; approximate geometry), one π cloud;
     kekule – the hypothetical "cyclohexatriene" of the Kekulé formula: alternating 134 / 154 pm, three π clouds;
     benzol – real benzene: all six C–C bonds 139 pm, H at 109 pm, a π ring above and below the ring.
   Bromine water test (hexen, benzol; p 0 → 1): cyclohexene decolourises it (addition); with benzene there is no
   reaction – the bromine only moves into the upper benzene layer, which turns orange.
   Hydrogenation enthalpies (kJ/mol): cyclohexene −120, three isolated C=C (Kekulé) −360 (expected), benzene −208
   (measured) → resonance energy ≈ 150 kJ/mol.
   apply(cfg) keys: mol ('hexen' | 'kekule' | 'benzol'), hide (no measured benzene bond length), hideE (no benzene
                    enthalpy and resonance energy),
                    tested (bool, test result without animation), reset (clears seen), locked (any of 'mol', 'test')
   seen: 'mol:<m>', 'test:<m>'
   Registers window.Sims.benzene3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  mol: L3('Ring', '环', 'Ring'),
  hexen: L3('Cyclohexen', '环己烯', 'cyclohexene'),
  kekule: L3('Kekulé-Formel', '凯库勒式', 'Kekulé formula'),
  benzol: L3('Benzol (gemessen)', '苯（实测）', 'benzene (measured)'),
  test: L3('Bromwasser zugeben', '加入溴水', 'Add bromine water'),
  again: L3('Neue Probe', '换新样品', 'New sample'),
  roH: L3('Cyclohexen C₆H₁₀: eine C=C-Doppelbindung (134 pm), sonst Einfachbindungen', '环己烯 C₆H₁₀：一个 C=C 双键（134 pm），其余为单键', 'cyclohexene C₆H₁₀: one C=C double bond (134 pm), single bonds otherwise'),
  roK: L3('Kekulé-Formel C₆H₆ (gedacht): Bindungen abwechselnd 134 pm (C=C) und 154 pm (C–C)', '凯库勒式 C₆H₆（设想）：键长交替为 134 pm（C=C）和 154 pm（C–C）', 'Kekulé formula C₆H₆ (imagined): bonds alternately 134 pm (C=C) and 154 pm (C–C)'),
  roB: L3('Benzol C₆H₆ (gemessen): alle sechs C–C-Bindungen 139 pm', '苯 C₆H₆（实测）：六个 C–C 键都是 139 pm', 'benzene C₆H₆ (measured): all six C–C bonds 139 pm'),
  roBh: L3('Benzol C₆H₆: Bindungslängen?', '苯 C₆H₆：键长？', 'benzene C₆H₆: bond lengths?'),
  tH: L3(' · Bromwasser: entfärbt – Addition an die Doppelbindung', ' · 溴水：褪色——与双键发生加成', ' · bromine water: decolourised – addition to the double bond'),
  tB: L3(' · Bromwasser: nicht entfärbt – das Brom geht nur in die obere Benzolschicht', ' · 溴水：不褪色——溴只是转移到上层的苯中', ' · bromine water: not decolourised – the bromine only moves into the upper benzene layer'),
  bw: L3('Bromwasser', '溴水', 'bromine water'),
  eT: L3('Hydrierung mit H₂: frei werdende Energie', '与 H₂ 加成（氢化）：放出的能量', 'Hydrogenation with H₂: energy released'),
  e1: L3('Cyclohexen', '环己烯', 'cyclohexene'),
  e2: L3('3 × C=C (Kekulé)', '3 × C=C（凯库勒）', '3 × C=C (Kekulé)'),
  e3: L3('Benzol', '苯', 'benzene'),
  exp: L3('erwartet', '预期', 'expected'),
  mes: L3('≈ 150', '≈ 150', '≈ 150'),
  unit: L3('kJ/mol', 'kJ/mol', 'kJ/mol'),
  view: L3('Ziehen: drehen · grau C, weiß H · blau: π-Elektronen', '拖动：旋转 · 灰色 C，白色 H · 蓝色：π 电子', 'Drag: rotate · grey C, white H · blue: π electrons'),
  schem: L3('Hydrierenergie', '氢化热', 'Energy of hydrogenation')
};
export const HYD = { hexen: 120, kekule: 360, benzol: 208 };

/* ---------- geometry (Å) ---------- */
/** ring with the given side lengths (120° inner angles), centred, in the x–z plane; returns 6 Vector3 */
function ring(sides) {
  const pts = [V(0, 0, 0)];
  let a = 0;
  for (let i = 0; i < 5; i++) { const p = pts[i].clone().add(V(Math.cos(a), 0, Math.sin(a)).multiplyScalar(sides[i])); pts.push(p); a += Math.PI / 3; }
  const c = pts.reduce((s, p) => s.add(p), V(0, 0, 0)).multiplyScalar(1 / 6);
  return pts.map(p => p.sub(c));
}
export function molOf(m) {
  const atoms = [], bonds = [];
  const add = (e, p) => { atoms.push([e, p]); return atoms.length - 1; };
  if (m === 'hexen') {
    const C = ring([1.34, 1.50, 1.54, 1.54, 1.54, 1.50]);
    C[3].y += 0.32; C[4].y -= 0.32; // half-chair (approximate)
    C.forEach(p => add('C', p));
    for (let i = 0; i < 6; i++) bonds.push([i, (i + 1) % 6, i === 0 ? 2 : 1]);
    C.forEach((p, i) => {
      const out = V(p.x, 0, p.z).normalize();
      if (i <= 1) bonds.push([i, add('H', p.clone().addScaledVector(out, 1.09)), 1]);
      else [1, -1].forEach(s => bonds.push([i, add('H', p.clone().addScaledVector(out.clone().multiplyScalar(0.58).add(V(0, s * 0.815, 0)).normalize(), 1.09)), 1]));
    });
    return { atoms, bonds, pi: [[0, 1]] };
  }
  const C = m === 'kekule' ? ring([1.34, 1.54, 1.34, 1.54, 1.34, 1.54]) : ring([1.39, 1.39, 1.39, 1.39, 1.39, 1.39]);
  C.forEach(p => add('C', p));
  for (let i = 0; i < 6; i++) bonds.push([i, (i + 1) % 6, m === 'kekule' ? (i % 2 === 0 ? 2 : 1) : 1]);
  C.forEach((p, i) => bonds.push([i, add('H', p.clone().addScaledVector(p.clone().normalize(), 1.09)), 1]));
  return { atoms, bonds, pi: m === 'kekule' ? [[0, 1], [2, 3], [4, 5]] : null };
}

function makeFlat(init) {
  const st = Object.assign({ mol: 'kekule', hide: false, hideE: false, tested: false, p: 0, target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bT, bN;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.6, () => { if (st.p >= 1 && st.target == null) { st.tested = true; see('test:' + st.mol); } update(); });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.mol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: ['hexen', 'kekule', 'benzol'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('mol') || st.target != null) { ctl.mol.set(st.mol); return; } st.mol = v; st.tested = false; st.p = 0; update(); } });
    ctl.mol.el.classList.add('ctl-wrap');
    bT = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('test') || st.tested || st.target != null || st.mol === 'kekule') return; st.p = 0; run(1); update(); } });
    bN = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('test') || st.target != null) return; st.tested = false; st.p = 0; update(); } });
    row = el('div', { class: 'lens-ctl' }, bT, bN);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mol.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), Y0 = 40, k = 0.3, XS = { hexen: 70, kekule: 170, benzol: 270 };
    s.txt(170, 18, T(STR.eT), 11, 'middle', 'var(--text)', 600);
    s.el('line', { x1: 24, y1: Y0, x2: 320, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(22, Y0 + 4, '0', 9, 'end', 'var(--muted)', 500);
    ['hexen', 'kekule', 'benzol'].forEach(m => {
      const x = XS[m], v = HYD[m], cur = m === st.mol, hid = m === 'benzol' && st.hideE;
      const col = m === 'kekule' ? '#8a9590' : m === 'benzol' ? '#2f6fae' : '#c4502f';
      if (hid) { s.el('rect', { x: x - 22, y: Y0, width: 44, height: 40, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 3' }); s.txt(x, Y0 + 26, '?', 16, 'middle', 'var(--muted)', 700); }
      else {
        s.el('rect', { x: x - 22, y: Y0, width: 44, height: v * k, style: `fill:${col};opacity:${m === 'kekule' ? 0.45 : 0.85};${cur ? 'stroke:var(--text);stroke-width:1.5' : ''}` + (m === 'kekule' ? ';stroke-dasharray:4 3;stroke:#8a9590' : '') });
        s.txt(x, Y0 + v * k + 13, '−' + v, 11, 'middle', col, 700);
      }
      s.txt(x, 177, T(STR['e' + (m === 'hexen' ? 1 : m === 'kekule' ? 2 : 3)]) + (m === 'kekule' ? ' (' + T(STR.exp) + ')' : ''), 9.5, 'middle', cur ? 'var(--text)' : 'var(--muted)', cur ? 700 : 600);
    });
    if (!st.hideE) {
      // resonance energy: gap between expected −360 and measured −208
      const x = 300, y1 = Y0 + HYD.benzol * k, y2 = Y0 + HYD.kekule * k;
      s.el('line', { x1: XS.kekule + 22, y1: y2, x2: x + 4, y2: y2, style: 'stroke:#8a9590;stroke-width:1;stroke-dasharray:3 3' });
      s.el('line', { x1: XS.benzol + 22, y1: y1, x2: x + 4, y2: y1, style: 'stroke:#2f6fae;stroke-width:1;stroke-dasharray:3 3' });
      s.el('line', { x1: x, y1: y1 + 2, x2: x, y2: y2 - 2, style: 'stroke:#3f7d3a;stroke-width:1.6' });
      s.el('path', { d: `M${x},${y1 + 2} l-3.5,6 h7 z M${x},${y2 - 2} l-3.5,-6 h7 z`, style: 'fill:#3f7d3a' });
      s.txt(x + 5, (y1 + y2) / 2 + 4, T(STR.mes), 10, 'start', '#3f7d3a', 700);
    }
    s.txt(318, Y0 - 5, T(STR.unit), 9, 'end', 'var(--muted)', 600);
  }
  function update() {
    see('mol:' + st.mol);
    const busy = st.target != null;
    ctl.mol.set(st.mol); ctl.mol.disable(locked('mol') || busy);
    bT.textContent = T(STR.test); bN.textContent = T(STR.again);
    bT.disabled = locked('test') || st.tested || busy || st.mol === 'kekule';
    bN.disabled = locked('test') || !st.tested || busy;
    row.style.display = locked('test') ? 'none' : '';
    const base = st.mol === 'hexen' ? T(STR.roH) : st.mol === 'kekule' ? T(STR.roK) : st.hide ? T(STR.roBh) : T(STR.roB);
    readout.textContent = base + (st.tested ? T(st.mol === 'hexen' ? STR.tH : STR.tB) : '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('mol' in cfg && cfg.mol !== st.mol) { st.mol = cfg.mol; st.tested = false; st.p = 0; }
      if ('hide' in cfg) st.hide = cfg.hide;
      if ('hideE' in cfg) st.hideE = cfg.hideE;
      if ('tested' in cfg) { st.tested = cfg.tested && st.mol !== 'kekule'; st.p = 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.mol.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.5, SC = 0.2;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.1, 1.75, 2.0), target: V(0.1, CY - 0.1, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(-0.3, CY, 0); holder.rotation.x = 0.35; scene.add(holder);
  const piM = new THREE.MeshStandardMaterial({ color: 0x3c63d6, transparent: true, opacity: 0.28, depthWrite: false, roughness: 0.3 });
  const ball = new THREE.SphereGeometry(1, 28, 16);
  const torus = new THREE.TorusGeometry(1.39, 0.26, 16, 48);
  // test tube
  const TX = 0.85, tube = new THREE.Group(); tube.position.set(TX, 0, -0.15); scene.add(tube);
  const glass = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  const w = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.55, 28, 1, true), glass); w.position.y = 0.33; tube.add(w);
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass); b.position.y = 0.055; tube.add(b);
  const lowM = new THREE.MeshStandardMaterial({ color: 0xc0702a, transparent: true, opacity: 0.85, roughness: 0.2 });
  const low = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.2, 28), lowM); low.position.y = 0.155; tube.add(low);
  const lowB = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lowM); lowB.position.y = 0.055; tube.add(lowB);
  const upM = new THREE.MeshStandardMaterial({ color: 0xf1ecd9, transparent: true, opacity: 0.7, roughness: 0.2 });
  const up = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.1, 28), upM); up.position.y = 0.305; tube.add(up);
  const sd = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.02, 28), new THREE.MeshStandardMaterial({ color: 0x6d5a44 })); sd.position.y = 0.01; tube.add(sd);
  const lab = bench.label(V(TX, 0.68, -0.15), { offset: V(0, 0, 0) });
  const brown = new THREE.Color(0xc0702a), clear = new THREE.Color(0xf1ecd9), pale = new THREE.Color(0xe8d9a8), orange = new THREE.Color(0xd8651c);
  let key = '';
  function sync() {
    const st = flat.state, t = st.tested ? 1 : st.p;
    lab.text = T(STR.bw);
    up.visible = t > 0.02; up.scale.y = Math.max(0.02, Math.min(1, t * 1.5));
    up.position.y = 0.255 + 0.05 * up.scale.y;
    if (st.mol === 'hexen') { lowM.color.copy(brown).lerp(clear, t); upM.color.copy(clear); }
    else { lowM.color.copy(brown).lerp(pale, t); upM.color.copy(clear).lerp(orange, t); }
    const k2 = st.mol;
    if (k2 === key) return; key = k2;
    holder.clear();
    const m = molOf(st.mol);
    holder.add(buildModel({ atoms: m.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: m.bonds }, SC).group);
    if (st.mol === 'benzol') [1, -1].forEach(s => { const r = new THREE.Mesh(torus, piM); r.rotation.x = Math.PI / 2; r.scale.set(SC, SC, SC * 0.6); r.position.y = s * 0.6 * SC; holder.add(r); });
    else m.pi.forEach(([i, j]) => [1, -1].forEach(s => {
      const a = m.atoms[i][1], c = m.atoms[j][1], mid = a.clone().add(c).multiplyScalar(0.5), d = c.clone().sub(a).normalize();
      const pi = new THREE.Mesh(ball, piM); pi.scale.set(0.8 * SC, 0.22 * SC, 0.32 * SC);
      pi.quaternion.setFromUnitVectors(V(1, 0, 0), d); pi.position.copy(mid).add(V(0, s * 0.62, 0)).multiplyScalar(SC); holder.add(pi);
    }));
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.benzene3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
