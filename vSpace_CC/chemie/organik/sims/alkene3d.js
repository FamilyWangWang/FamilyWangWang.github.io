/* Organische Chemie – Alkene: die starre Doppelbindung / 烯烃：不能转动的双键 / alkenes: the rigid double bond (ES module).
   But-2-ene CH3–CH=CH–CH3, planar (sp2, 120°, C=C 1.34 Å, C–CH3 1.50 Å, C–H 1.08 Å) in the x–z plane; the p orbitals
   stand along y. The back half (C3 with its H and CH3) can be twisted about the C=C axis by φ (0…180°): the π overlap
   shrinks with cos φ, the share of the π bond energy left is shown as cos²φ, the energy rises like E = 265 · sin²φ kJ/mol (textbook barrier of but-2-ene ≈ 265 kJ/mol);
   at φ = 180° the cis isomer has become the trans isomer (and vice versa). Boiling points: cis 3.7 °C, trans 0.9 °C.
   Addition: a Br2 molecule comes down onto the double bond (animated, p 0 → 1), then the molecule is
   2,3-dibromobutane with a C–C single bond (sp3, C–Br 1.94 Å) – φ now turns freely. The test tube of bromine water
   loses its brown colour with p.
   apply(cfg) keys: iso ('cis' | 'trans'), twist, hide (no energy curve/value, for predict steps), added (bool, jumps without animation), reset (clears seen),
                    locked (any of 'iso', 'twist', 'add')
   seen: 'iso:cis', 'iso:trans', 'twist:<φ>', 'add', 'addtwist' (φ changed after the addition)
   Registers window.Sims.alkene3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel, ELEM } from '../../shared/molecules.js';
import { V, CH, tetraFrom, rotAbout } from './orgkit.js';

ELEM.Br = ELEM.Br || { color: 0x8a4a22, r: 0.57 };
const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  iso: { de: 'Isomer', zh: '异构体', en: 'Isomer' },
  cis: { de: 'cis', zh: '顺式', en: 'cis' },
  trans: { de: 'trans', zh: '反式', en: 'trans' },
  twist: { de: 'Verdrehung φ der hinteren Hälfte', zh: '后半部分的扭转角 φ', en: 'Twist φ of the back half' },
  add: { de: 'Br₂ zugeben', zh: '加入 Br₂', en: 'Add Br₂' },
  undo: { de: 'Neues Alken', zh: '换一个新的烯烃', en: 'New alkene' },
  roA: { de: 'φ = {p}° · π-Bindung noch zu {o} % erhalten · Energie {e} kJ/mol', zh: 'φ = {p}° · π 键还剩 {o}% · 能量 {e} kJ/mol', en: 'φ = {p}° · π bond still {o} % intact · energy {e} kJ/mol' },
  roB: { de: '2,3-Dibrombutan: Zwischen C2 und C3 ist jetzt eine Einfachbindung – φ = {p}°, frei drehbar.', zh: '2,3-二溴丁烷：C2 和 C3 之间现在是单键——φ = {p}°，可以自由转动。', en: '2,3-dibromobutane: C2 and C3 are now joined by a single bond – φ = {p}°, free to turn.' },
  cisN: { de: 'cis-But-2-en', zh: '顺-2-丁烯', en: 'cis-but-2-ene' },
  transN: { de: 'trans-But-2-en', zh: '反-2-丁烯', en: 'trans-but-2-ene' },
  prodN: { de: '2,3-Dibrombutan', zh: '2,3-二溴丁烷', en: '2,3-dibromobutane' },
  bp: { de: 'Siedetemperatur {t} °C', zh: '沸点 {t} °C', en: 'boiling point {t} °C' },
  eAx: { de: 'Energie in kJ/mol', zh: '能量（kJ/mol）', en: 'energy in kJ/mol' },
  eth: { de: 'Ethan: 12', zh: '乙烷：12', en: 'ethane: 12' },
  free1: { de: 'Einfachbindung:', zh: '单键：', en: 'single bond:' },
  free2: { de: 'frei drehbar', zh: '可以自由转动', en: 'free to turn' },
  view: { de: 'Ziehen: drehen · grau C, weiß H, braun Br', zh: '拖动：旋转 · 灰色 C，白色 H，棕色 Br', en: 'Drag: rotate · grey C, white H, brown Br' },
  schem: { de: 'Strukturformel und Energie', zh: '结构式与能量', en: 'Structural formula and energy' }
};
export const EB = 265;
export const energyTwist = deg => EB * Math.sin(deg * Math.PI / 180) ** 2;

function makeFlat(init) {
  const st = Object.assign({ iso: 'cis', twist: 0, added: false, hide: false, p: 0, target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, btnAdd, btnUndo;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.8, () => { if (st.p >= 1) { st.added = true; see('add'); } update(); });
  /** isomer you see now (a twist past 90° turns cis into trans) */
  const shown = () => st.twist > 90 ? (st.iso === 'cis' ? 'trans' : 'cis') : st.iso;
  function compute() {
    if (!st.added) { see('twist:' + st.twist); if (st.twist === 0) see('iso:' + st.iso); }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.iso = Controls.segmented({ label: () => T(STR.iso), value: st.iso, options: ['cis', 'trans'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('iso') || st.added || st.target != null) { ctl.iso.set(st.iso); return; } st.iso = v; st.twist = 0; update(); } });
    ctl.twist = Controls.slider({ label: () => T(STR.twist), min: 0, max: 180, step: 15, value: st.twist, format: v => v + '°', onChange: v => { if (locked('twist') || st.target != null) return; st.twist = v; if (st.added) see('addtwist'); update(); } });
    btnAdd = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('add') || st.added || st.target != null) return; st.twist = 0; st.p = 0; run(1); update(); } });
    btnUndo = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('add') || st.target != null) return; st.added = false; st.p = 0; st.twist = 0; update(); } });
    row = el('div', { class: 'lens-ctl' }, btnAdd, btnUndo);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.iso.el, ctl.twist.el, row, readout);
  }
  function formula(s, x0, y0, iso, prod) {
    // skeletal-like structural formula: C2=C3 horizontal, substituents at 120°
    const k = 30, c2 = [x0 - 18, y0], c3 = [x0 + 18, y0], col = 'var(--text)';
    const ln = (a, b, w = 2) => s.el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: `stroke:${col};stroke-width:${w}` });
    ln(c2, c3); if (!prod) s.el('line', { x1: c2[0] + 4, y1: y0 - 5, x2: c3[0] - 4, y2: y0 - 5, style: `stroke:${col};stroke-width:2` });
    const sub = (c, sx, sy, txt, color = col) => { const e = [c[0] + sx * k * 0.5, c[1] + sy * k * 0.866]; ln(c, [c[0] + sx * k * 0.38, c[1] + sy * k * 0.66], 1.6); s.txt(e[0] + sx * 6, e[1] + (sy > 0 ? 10 : -2), txt, 13, 'middle', color, 700); };
    const up = iso === 'cis';
    if (prod) { // sp3: CH3 sideways, H and Br up/down
      const lab = (c, dx, dy, txt, color) => { ln(c, [c[0] + dx * 0.7, c[1] + dy * 0.7], 1.6); s.txt(c[0] + dx, c[1] + dy + 4, txt, 13, 'middle', color, 700); };
      lab(c2, -30, 0, 'H₃C', '#2f6fae'); lab(c2, 0, -26, 'H', col); lab(c2, 0, 26, 'Br', '#8c2f1e');
      lab(c3, 30, 0, 'CH₃', '#c4502f'); lab(c3, 0, up ? 26 : -26, 'H', col); lab(c3, 0, up ? -26 : 26, 'Br', '#8c2f1e');
      return;
    }
    sub(c2, -1, -1, 'CH₃', '#2f6fae'); sub(c2, -1, 1, 'H', col);
    sub(c3, 1, up ? -1 : 1, 'CH₃', '#c4502f'); sub(c3, 1, up ? 1 : -1, 'H', col);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg);
    if (st.added) {
      formula(s, 76, 84, st.iso, true);
      s.txt(76, 150, T(STR.prodN), 13, 'middle', 'var(--text)', 700);
      s.txt(262, 82, T(STR.free1), 14, 'middle', 'var(--muted)', 600);
      s.txt(262, 102, T(STR.free2), 14, 'middle', 'var(--muted)', 600);
      return;
    }
    const iso = shown();
    formula(s, 74, 82, iso, false);
    s.txt(74, 152, T(STR[iso + 'N']), 13, 'middle', 'var(--text)', 700);
    s.txt(74, 168, T(STR.bp).replace('{t}', I18N.num(iso === 'cis' ? 3.7 : 0.9, 1)), 11, 'middle', 'var(--muted)', 600);
    const X0 = 172, W = 156, Y0 = 150, H = 120, EM = 300, X = d => X0 + d / 180 * W, Y = e => Y0 - e / EM * H;
    [0, 100, 200, 300].forEach(e => { s.el('line', { x1: X0, y1: Y(e), x2: X0 + W, y2: Y(e), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 5, Y(e) + 4, String(e), 10, 'end', 'var(--muted)', 500); });
    [0, 90, 180].forEach(d => s.txt(X(d), Y0 + 13, d + '°', 9, 'middle', 'var(--muted)', 500));
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(EM), style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y(12), x2: X0 + W, y2: Y(12), style: 'stroke:#2f6fae;stroke-width:1.2;stroke-dasharray:4 3' });
    s.txt(X0 + W, Y(12) - 4, T(STR.eth), 9, 'end', '#2f6fae', 600);
    const pts = []; for (let d = 0; d <= 180; d += 5) pts.push(X(d).toFixed(1) + ',' + Y(energyTwist(d)).toFixed(1));
    if (st.hide) return;
    s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#c4502f;stroke-width:1.8' });
    s.el('circle', { cx: X(st.twist), cy: Y(energyTwist(st.twist)), r: 4.5, style: 'fill:#2f6fae;stroke:#fff;stroke-width:1.2' });
    s.txt(X0 + 4, Y(EM) - 4, T(STR.eAx), 10, 'start', 'var(--muted)', 600);
  }
  function update() {
    compute();
    const busy = st.target != null;
    ctl.iso.set(st.iso); ctl.iso.disable(locked('iso') || st.added || busy);
    ctl.twist.set(st.twist); ctl.twist.disable(locked('twist') || busy);
    btnAdd.textContent = T(STR.add); btnAdd.disabled = locked('add') || st.added || busy;
    btnUndo.textContent = T(STR.undo); btnUndo.disabled = locked('add') || !st.added || busy;
    row.style.display = locked('add') ? 'none' : '';
    const ov = Math.round(Math.cos(st.twist * Math.PI / 180) ** 2 * 100);
    readout.textContent = st.hide ? 'φ = ' + st.twist + '°' : st.added ? T(STR.roB).replace('{p}', st.twist)
      : T(STR.roA).replace('{p}', st.twist).replace('{o}', ov).replace('{e}', Math.round(energyTwist(st.twist)));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['iso', 'twist', 'hide'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('added' in cfg) { st.added = cfg.added; st.p = cfg.added ? 1 : 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['iso', 'twist'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.55, SC = 0.22;
const X_ = V(1, 0, 0);
/** but-2-ene (sp2) or 2,3-dibromobutane (sp3); the C3 half turned by twist (deg) about the C2–C3 axis */
export function butene(iso, twist, prod) {
  const half = prod ? 0.77 : 0.67, c2 = V(-half, 0, 0), c3 = V(half, 0, 0), atoms = [['C', c2], ['C', c3]], bonds = [[0, 1, prod ? 1 : 2]];
  const add = (el, p, to) => { atoms.push([el, p]); bonds.push([to, atoms.length - 1, 1]); return atoms.length - 1; };
  const methyl = (c, d, to) => { const m = c.clone().addScaledVector(d, 1.5); const mi = add('C', m, to); tetraFrom(d.clone().negate(), 0.4).forEach(h => add('H', m.clone().addScaledVector(h, CH), mi)); };
  const phi = twist * Math.PI / 180;
  // substituent directions: sp2 in the x–z plane; sp3 tetrahedral around the bond axis
  const dirs = (sx, ang) => prod
    ? [0, 120, 240].map(a => { const r = (a + ang) * Math.PI / 180, s = Math.sqrt(8 / 9); return V(sx / 3, s * Math.sin(r), s * Math.cos(r)); })
    : [V(sx * 0.5, 0, 0.866), V(sx * 0.5, 0, -0.866)];
  // C2: CH3 towards +z, H (or Br) towards −z; product: CH3 at 0°, Br at 120°, H at 240° (0° = +z)
  const d2 = dirs(-1, 0);
  methyl(c2, d2[0], 0);
  if (prod) { add('Br', c2.clone().addScaledVector(d2[1], 1.94), 0); add('H', c2.clone().addScaledVector(d2[2], CH), 0); }
  else add('H', c2.clone().addScaledVector(d2[1], CH), 0);
  const start = atoms.length, cisUp = iso === 'cis';
  const d3 = dirs(1, prod ? (cisUp ? 0 : 180) : 0);
  if (prod) { methyl(c3, d3[0], 1); add('Br', c3.clone().addScaledVector(d3[2], 1.94), 1); add('H', c3.clone().addScaledVector(d3[1], CH), 1); }
  else { methyl(c3, cisUp ? d3[0] : d3[1], 1); add('H', c3.clone().addScaledVector(cisUp ? d3[1] : d3[0], CH), 1); }
  for (let i = start; i < atoms.length; i++) atoms[i][1] = rotAbout(atoms[i][1], c3, X_, phi);
  return { atoms, bonds, c2, c3 };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.35, 1.75, 1.95), target: V(0.05, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(-0.2, CY, 0); holder.rotation.y = 0.25; scene.add(holder);
  const lobeM = new THREE.MeshStandardMaterial({ color: 0x5f86e8, transparent: true, opacity: 0.32, depthWrite: false, roughness: 0.3 });
  const piM = new THREE.MeshStandardMaterial({ color: 0x3c63d6, transparent: true, opacity: 0.3, depthWrite: false, roughness: 0.3 });
  const ball = new THREE.SphereGeometry(1, 28, 18);
  // test tube with bromine water
  const tube = new THREE.Group(); tube.position.set(0.92, 0, -0.15); scene.add(tube);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.55, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.y = 0.33; tube.add(glass);
  const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass.material); bottom.position.y = 0.055; tube.add(bottom);
  const liqM = new THREE.MeshStandardMaterial({ color: 0xc0702a, transparent: true, opacity: 0.85, roughness: 0.2 });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.26, 28), liqM); liq.position.y = 0.185; tube.add(liq);
  const liqB = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), liqM); liqB.position.y = 0.055; tube.add(liqB);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.02, 28), new THREE.MeshStandardMaterial({ color: 0x6d5a44 })); stand.position.y = 0.01; tube.add(stand);
  const tubeLab = bench.label(V(0.92, 0.68, -0.15), { offset: V(0, 0, 0) });
  const brown = new THREE.Color(0xc0702a), clear = new THREE.Color(0xf1ecd9);
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.iso, st.twist, st.added, st.p.toFixed(3), I18N.lang].join('|');
    liqM.color.copy(brown).lerp(clear, st.added ? 1 : st.p);
    tubeLab.text = T({ de: 'Bromwasser', zh: '溴水', en: 'bromine water' });
    if (k2 === key) return; key = k2;
    holder.clear();
    const m = butene(st.iso, st.twist, st.added);
    const model = buildModel({ atoms: m.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: m.bonds }, SC); holder.add(model.group);
    if (!st.added) {
      const phi = st.twist * Math.PI / 180;
      [[m.c2, 0], [m.c3, phi]].forEach(([c, a]) => [1, -1].forEach(sg => {
        const d = V(0, Math.cos(a), Math.sin(a)).multiplyScalar(sg), lobe = new THREE.Mesh(ball, lobeM);
        lobe.scale.set(0.24 * SC, 0.5 * SC, 0.24 * SC); lobe.quaternion.setFromUnitVectors(V(0, 1, 0), d);
        lobe.position.copy(c).addScaledVector(d, 0.55).multiplyScalar(SC); holder.add(lobe);
      }));
      const ov = Math.cos(phi) ** 2;
      if (ov > 0.02) [1, -1].forEach(sg => {
        const pi = new THREE.Mesh(ball, piM.clone()); pi.material.opacity = 0.3 * ov;
        pi.scale.set(0.75 * SC, 0.2 * SC * (0.4 + 0.6 * ov), 0.25 * SC); pi.position.set(0, sg * 0.62 * SC, 0); holder.add(pi);
      });
      if (st.target != null || st.p > 0) { // Br2 coming down
        const h = 0.75 + (1 - st.p) * 2.6;
        const br = buildModel({ atoms: [['Br', 0, h, 0], ['Br', 0, h + 2.28, 0]], bonds: [[0, 1, 1]] }, SC); holder.add(br.group);
      }
    }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alkene3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
