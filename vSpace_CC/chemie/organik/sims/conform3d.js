/* Organische Chemie – Konformationen / 构象 / conformations (ES module).
   Ethane or butane; the back half of the molecule turns about the C2–C3 (ethane: C–C) bond by the dihedral angle θ
   (0…360°, steps of 15°) between the two marked groups (ethane: two marked H, butane: the two CH3 groups).
   Torsional energy relative to the most stable form, kJ/mol (textbook values):
     ethane  E = 6 (1 + cos 3θ)                         eclipsed 12, staggered 0
     butane  E = a(1 + cos θ) + b(1 − cos 2θ) + c(1 + cos 3θ), a = 2.267, b = 0.267, c = 7.233 (fit through
             syn 0° → 19, gauche 60° → 3.8, eclipsed 120° → 16, anti 180° → 0)
   The schematic shows the Newman projection (view along the bond, front carbon = centre, back carbon = circle) and the
   energy curve. Toggle 'axis' turns the model so you look along the bond.
   apply(cfg) keys: mol ('ethan' | 'butan'), theta, axis, hide (no energy curve/value, for predict steps), reset (clears seen), locked (any of 'mol', 'theta', 'axis')
   seen: '<mol>:<θ>', 'ethan:ecl', 'ethan:stag'
   Registers window.Sims.conform3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, CC, CH, tetraFrom } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mol: { de: 'Molekül', zh: '分子', en: 'Molecule' },
  ethan: { de: 'Ethan', zh: '乙烷', en: 'Ethane' },
  butan: { de: 'Butan', zh: '丁烷', en: 'Butane' },
  theta: { de: 'Drehwinkel θ', zh: '扭转角 θ', en: 'Dihedral angle θ' },
  axis: { de: 'Blick entlang der Bindung', zh: '沿着键的方向看', en: 'Look along the bond' },
  ro: { de: 'θ = {t}° · {name} · Energie {e} kJ/mol über der stabilsten Form', zh: 'θ = {t}° · {name} · 能量比最稳定的构象高 {e} kJ/mol', en: 'θ = {t}° · {name} · energy {e} kJ/mol above the most stable form' },
  ecl: { de: 'ekliptisch (verdeckt)', zh: '重叠式', en: 'eclipsed' },
  stag: { de: 'gestaffelt', zh: '交叉式', en: 'staggered' },
  between: { de: 'Zwischenstellung', zh: '中间位置', en: 'in between' },
  syn: { de: 'syn: CH₃ genau hintereinander', zh: '顺叠式：两个 CH₃ 正好前后重叠', en: 'syn: CH₃ exactly behind each other' },
  gauche: { de: 'gauche (gestaffelt, CH₃ benachbart)', zh: '邻位交叉式（交叉，CH₃ 相邻）', en: 'gauche (staggered, CH₃ next to each other)' },
  anti: { de: 'anti (gestaffelt, CH₃ gegenüber)', zh: '对位交叉式（交叉，CH₃ 相对）', en: 'anti (staggered, CH₃ opposite)' },
  eAx: { de: 'Energie in kJ/mol', zh: '能量（kJ/mol）', en: 'energy in kJ/mol' },
  view: { de: 'Ziehen: drehen · grau C, weiß H', zh: '拖动：旋转 · 灰色 C，白色 H', en: 'Drag: rotate · grey C, white H' },
  schem: { de: 'Newman-Projektion und Energie', zh: '纽曼投影与能量', en: 'Newman projection and energy' }
};
const A_ = 2.267, B_ = 0.267, C_ = 7.233;
export function energy(mol, deg) {
  const t = deg * Math.PI / 180;
  return mol === 'ethan' ? 6 * (1 + Math.cos(3 * t)) : A_ * (1 + Math.cos(t)) + B_ * (1 - Math.cos(2 * t)) + C_ * (1 + Math.cos(3 * t));
}
const fmt = (x, d = 1) => I18N.num(Math.abs(x) < 0.05 ? 0 : x, d);

function makeFlat(init) {
  const st = Object.assign({ mol: 'ethan', theta: 60, axis: false, hide: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const th = () => ((st.theta % 360) + 360) % 360;
  function name() {
    const t = th();
    if (st.mol === 'ethan') return T(t % 120 === 0 ? STR.ecl : t % 120 === 60 ? STR.stag : STR.between);
    if (t === 0) return T(STR.syn);
    if (t === 180) return T(STR.anti);
    if (t === 60 || t === 300) return T(STR.gauche);
    if (t === 120 || t === 240) return T(STR.ecl);
    return T(STR.between);
  }
  function compute() {
    const t = th();
    see(st.mol + ':' + t);
    if (st.mol === 'ethan') { if (t % 120 === 0) see('ethan:ecl'); if (t % 120 === 60) see('ethan:stag'); }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.mol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: ['ethan', 'butan'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('mol')) { ctl.mol.set(st.mol); return; } st.mol = v; update(); } });
    ctl.theta = Controls.slider({ label: () => T(STR.theta), min: 0, max: 360, step: 15, value: st.theta, format: v => v + '°', onChange: v => { if (locked('theta')) return; st.theta = v; update(); } });
    ctl.axis = Controls.toggle({ label: () => T(STR.axis), value: st.axis, onChange: v => { if (locked('axis')) return; st.axis = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mol.el, ctl.theta.el, ctl.axis.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), t = th(), but = st.mol === 'butan';
    // Newman projection: front bonds from the centre, back bonds from the circle
    const cx = 76, cy = 92, R = 26, L = 44;
    const lab = (ang, r, txt, col) => s.txt(cx + r * Math.sin(ang), cy - r * Math.cos(ang) + 5, txt, 13, 'middle', col, 700);
    // eclipsed back bonds are drawn a little turned (as in textbooks), so they do not hide behind the front ones
    const shift = (t % 120 < 8 || t % 120 > 112) ? 10 : 0;
    [0, 120, 240].forEach((p, i) => { // back
      const a = (p + t + shift) * Math.PI / 180, ref = i === 0;
      s.el('line', { x1: cx + R * Math.sin(a), y1: cy - R * Math.cos(a), x2: cx + L * Math.sin(a), y2: cy - L * Math.cos(a), style: `stroke:${ref ? '#c4502f' : 'var(--muted)'};stroke-width:2.4` });
      lab(a, L + 26, ref && but ? 'CH₃' : 'H', ref ? '#c4502f' : 'var(--muted)');
    });
    s.el('circle', { cx, cy, r: R, style: 'fill:var(--surface-2);fill-opacity:.0;stroke:var(--text);stroke-width:2' });
    [0, 120, 240].forEach((p, i) => { // front
      const a = p * Math.PI / 180, ref = i === 0;
      s.el('line', { x1: cx, y1: cy, x2: cx + L * Math.sin(a), y2: cy - L * Math.cos(a), style: `stroke:${ref ? '#2f6fae' : 'var(--text)'};stroke-width:2.6` });
      lab(a, L + 10, ref && but ? 'CH₃' : 'H', ref ? '#2f6fae' : 'var(--text)');
    });
    s.el('circle', { cx, cy, r: 3, style: 'fill:var(--text)' });
    // energy curve
    const X0 = 152, W = 176, Y0 = 150, H = 120, EM = 20, X = d => X0 + d / 360 * W, Y = e => Y0 - e / EM * H;
    [0, 10, 20].forEach(e => { s.el('line', { x1: X0, y1: Y(e), x2: X0 + W, y2: Y(e), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 5, Y(e) + 4, String(e), 10, 'end', 'var(--muted)', 500); });
    [0, 60, 120, 180, 240, 300, 360].forEach(d => s.txt(X(d), Y0 + 13, d + '°', 9, 'middle', 'var(--muted)', 500));
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(EM), style: 'stroke:var(--text);stroke-width:1.2' });
    const pts = []; for (let d = 0; d <= 360; d += 5) pts.push(X(d).toFixed(1) + ',' + Y(energy(st.mol, d)).toFixed(1));
    if (!st.hide) s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#c4502f;stroke-width:1.8' });
    if (!st.hide) s.el('circle', { cx: X(t), cy: Y(energy(st.mol, t)), r: 4.5, style: 'fill:#2f6fae;stroke:#fff;stroke-width:1.2' });
    s.txt(X0 + 4, Y(EM) - 4, T(STR.eAx), 10, 'start', 'var(--muted)', 600);
  }
  function update() {
    compute();
    ctl.mol.set(st.mol); ctl.mol.disable(locked('mol'));
    ctl.theta.set(st.theta); ctl.theta.disable(locked('theta'));
    ctl.axis.set(st.axis); ctl.axis.disable(locked('axis'));
    readout.textContent = st.hide ? 'θ = ' + th() + '°' : T(STR.ro).replace('{t}', th()).replace('{name}', name()).replace('{e}', fmt(energy(st.mol, th())));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mol', 'theta', 'axis', 'hide'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['mol', 'theta', 'axis'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.62, SC = 0.24;
const REF_H = 0xf2a35a;
/** atoms of one half (carbon at c, bond partner along +x or −x), substituent 0 at angle phi0 from +y towards +z */
function half(c, sx, butyl, phi0) {
  const atoms = [], bonds = [], s = Math.sqrt(8 / 9);
  [0, 120, 240].forEach((p, i) => {
    const a = (p + phi0) * Math.PI / 180, d = V(-sx / 3, s * Math.cos(a), s * Math.sin(a));
    if (i === 0 && butyl) {
      const m = c.clone().addScaledVector(d, CC);
      atoms.push(['C', m]); const mi = atoms.length - 1; bonds.push([-1, mi]);
      tetraFrom(d.clone().negate(), Math.PI / 3 + a).forEach(h => { atoms.push(['H', m.clone().addScaledVector(h, CH)]); bonds.push([mi, atoms.length - 1]); });
    } else { atoms.push([i === 0 ? 'Href' : 'H', c.clone().addScaledVector(d, CH)]); bonds.push([-1, atoms.length - 1]); }
  });
  return { atoms, bonds };
}
export function conformer(mol, theta) {
  const c1 = V(-0.77, 0, 0), c2 = V(0.77, 0, 0), but = mol === 'butan';
  const atoms = [['C', c1], ['C', c2]], bonds = [[0, 1, 1]];
  [[c1, 1, 0, 0], [c2, -1, theta, 1]].forEach(([c, sx, ph, ci]) => {
    const h = half(c, sx, but, ph), base = atoms.length;
    h.atoms.forEach(a => atoms.push(a));
    h.bonds.forEach(([i, j]) => bonds.push([i < 0 ? ci : base + i, base + j, 1]));
  });
  return { atoms, bonds };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.2, 1.0, 2.3), target: V(0, CY - 0.02, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.y = CY; scene.add(holder);
  const refMat = new THREE.MeshStandardMaterial({ color: REF_H, roughness: 0.35 });
  const clashMat = new THREE.MeshStandardMaterial({ color: 0xd8392c, transparent: true, opacity: 0.13, depthWrite: false });
  let key = '', turn = 0.35, target = 0.35;
  function sync() {
    const st = flat.state, k2 = st.mol + '|' + st.theta;
    target = st.axis ? Math.PI / 2 : 0.35;
    if (k2 === key) return; key = k2;
    holder.clear();
    const m = conformer(st.mol, st.theta);
    const mol = { atoms: m.atoms.map(([e, p]) => [e === 'Href' ? 'H' : e, p.x, p.y, p.z]), bonds: m.bonds };
    const model = buildModel(mol, SC); holder.add(model.group);
    m.atoms.forEach(([e], i) => { if (e === 'Href') model.atoms[i].material = refMat; });
    if (st.mol === 'butan') {
      const me = m.atoms.map((a, i) => i).filter(i => i > 1 && m.atoms[i][0] === 'C');
      const d = m.atoms[me[0]][1].distanceTo(m.atoms[me[1]][1]);
      if (d < 2.8) me.forEach(i => { const sp = new THREE.Mesh(new THREE.SphereGeometry(0.8 * SC, 24, 16), clashMat); sp.position.copy(m.atoms[i][1]).multiplyScalar(SC); holder.add(sp); });
    }
  }
  bench.onFrame(() => { turn += (target - turn) * 0.12; holder.rotation.y = turn; });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.conform3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
