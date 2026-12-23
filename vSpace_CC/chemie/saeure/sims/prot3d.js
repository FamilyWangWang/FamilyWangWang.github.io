/* Säuren und Basen – Protonenübergänge nach Brønsted / 质子转移（布朗斯特酸碱理论）/ proton transfer (Brønsted) (ES module).
   Four reactions, each a proton (H⁺, an H nucleus without its electron) moving from a donor to a lone pair of an acceptor:
     hcl_w   HCl + H₂O → Cl⁻ + H₃O⁺        w_nh3   H₂O + NH₃ → OH⁻ + NH₄⁺
     hcl_nh3 HCl + NH₃ → Cl⁻ + NH₄⁺ (gas)  h3o_oh  H₃O⁺ + OH⁻ → H₂O + H₂O
   Geometry in ångström (H–Cl 1.27, O–H 0.96/0.98, N–H 1.01/1.02; H₂O and NH₃ from chemie/shared/molecules.js). The donor
   is turned so that the H to be given points along +x, the acceptor so that the lone pair used points along −x. The
   products keep the other atoms where they were (the bond angles of H₃O⁺ / NH₄⁺ are therefore only approximate).
   Animation p 0 → 1: 0…0.6 the proton moves (bond switches at the middle, the electron pair stays at the donor as a new
   lone pair), 0.6…1 the two particles move apart.
   apply(cfg) keys: rx, done (bool, no animation), pairs (show conjugate acid–base pairs), reset, locked (any of 'rx', 'run', 'pairs')
   seen: 'run:<rx>', 'pairs:<rx>'
   Registers window.Sims.prot3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel, MOL } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const RX = {
  hcl_w: { D: 'HCl', A: 'H₂O', Dp: 'Cl⁻', Ap: 'H₃O⁺', d: 'HCl', a: 'H2O' },
  w_nh3: { D: 'H₂O', A: 'NH₃', Dp: 'OH⁻', Ap: 'NH₄⁺', d: 'H2O', a: 'NH3' },
  hcl_nh3: { D: 'HCl', A: 'NH₃', Dp: 'Cl⁻', Ap: 'NH₄⁺', d: 'HCl', a: 'NH3' },
  h3o_oh: { D: 'H₃O⁺', A: 'OH⁻', Dp: 'H₂O', Ap: 'H₂O', d: 'H3O', a: 'OH' }
};
const RXS = Object.keys(RX);
const STR = {
  rx: L3('Reaktion', '反应', 'Reaction'),
  run: L3('Proton übertragen', '转移质子', 'Transfer the proton'),
  back: L3('Zurück', '复原', 'Back'),
  pairs: L3('Säure-Base-Paare zeigen', '显示共轭酸碱对', 'Show acid–base pairs'),
  acid: L3('Säure', '酸', 'acid'), base: L3('Base', '碱', 'base'),
  donor: L3('Protonendonator', '质子给予体', 'proton donor'), acceptor: L3('Protonenakzeptor', '质子接受体', 'proton acceptor'),
  pair: L3('Paar {n}', '酸碱对 {n}', 'pair {n}'),
  gas: L3('in der Gasphase: weißer Rauch aus Ammoniumchlorid', '在气相中：生成氯化铵白烟', 'in the gas phase: white smoke of ammonium chloride'),
  ro0: L3('{d} und {a} – noch keine Reaktion', '{d} 和 {a}——尚未反应', '{d} and {a} – no reaction yet'),
  ro1: L3('{d} hat ein Proton an {a} abgegeben: es entstehen {dp} und {ap}', '{d} 把一个质子交给了 {a}：生成 {dp} 和 {ap}', '{d} has given a proton to {a}: {dp} and {ap} form'),
  view: L3('Ziehen: drehen · rot umrandet das wandernde Proton, blau das beteiligte freie Elektronenpaar', '拖动：旋转 · 红色光晕为移动的质子，蓝色为参与反应的孤电子对', 'Drag: rotate · red glow: the moving proton, blue: the lone pair involved'),
  schem: L3('Protonenübergang', '质子转移', 'Proton transfer')
};

function makeFlat(init) {
  const st = Object.assign({ rx: 'hcl_w', p: 0, target: null, done: false, pairs: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bR, bB;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const busy = () => st.target != null;
  const run = animator(st, 'p', 0.5, () => { if (st.p >= 1 && st.target == null) st.done = true; update(); });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.rx = Controls.segmented({ label: () => T(STR.rx), value: st.rx, options: RXS.map(k => ({ value: k, label: () => RX[k].D + ' + ' + RX[k].A })),
      onChange: v => { if (locked('rx') || busy()) { ctl.rx.set(st.rx); return; } st.rx = v; st.done = false; st.p = 0; update(); } });
    ctl.rx.el.classList.add('ctl-wrap');
    bR = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('run') || st.done || busy()) return; st.p = 0; run(1); update(); } });
    bB = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('run') || busy()) return; st.done = false; st.p = 0; update(); } });
    row = el('div', { class: 'lens-ctl' }, bR, bB);
    ctl.pairs = Controls.toggle({ label: () => T(STR.pairs), value: st.pairs, onChange: v => { if (locked('pairs')) { ctl.pairs.set(st.pairs); return; } st.pairs = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.rx.el, row, ctl.pairs.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 172');
    const s = svgKit(svg), r = RX[st.rx], done = st.done;
    const CA = '#c0392b', CB = '#2f6fae';
    const X = { D: 34, p1: 72, A: 110, ar: 150, Dp: 190, p2: 228, Ap: 266 }, Y = 62, F = 19;
    s.txt(X.D, Y, r.D, F, 'middle', 'var(--text)', 700);
    s.txt(X.p1, Y, '+', F, 'middle', 'var(--muted)', 700);
    s.txt(X.A, Y, r.A, F, 'middle', 'var(--text)', 700);
    s.txt(X.ar, Y, '→', F, 'middle', 'var(--muted)', 700);
    s.txt(X.Dp, Y, done ? r.Dp : '?', F, 'middle', 'var(--text)', 700);
    s.txt(X.p2, Y, '+', F, 'middle', 'var(--muted)', 700);
    s.txt(X.Ap, Y, done ? r.Ap : '?', F, 'middle', 'var(--text)', 700);
    if (!done) return;
    // proton arrow from donor to acceptor
    s.el('path', { d: `M${X.D},${Y - 20} Q${(X.D + X.A) / 2},${Y - 48} ${X.A - 4},${Y - 22}`, style: `fill:none;stroke:${CA};stroke-width:1.6` });
    s.el('path', { d: `M${X.A - 12},${Y - 27} L${X.A - 3},${Y - 21} L${X.A - 6},${Y - 31}`, style: `fill:none;stroke:${CA};stroke-width:1.6` });
    s.txt((X.D + X.A) / 2, Y - 38, 'H⁺', 15, 'middle', CA, 700);
    s.txt(X.D, Y + 23, T(STR.acid), 14, 'middle', CA, 700);
    s.txt(X.A, Y + 23, T(STR.base), 14, 'middle', CB, 700);
    if (!st.pairs) return;
    s.txt(X.Dp, Y + 23, T(STR.base), 14, 'middle', CB, 700);
    s.txt(X.Ap, Y + 23, T(STR.acid), 14, 'middle', CA, 700);
    // brackets joining the conjugate pairs
    const br = (x1, x2, y, c) => s.el('path', { d: `M${x1},${y - 8} L${x1},${y} L${x2},${y} L${x2},${y - 8}`, style: `fill:none;stroke:${c};stroke-width:1.4` });
    br(X.D, X.Dp, Y + 40, '#8a5a1e'); br(X.A, X.Ap, Y + 54, '#2e8a4a');
    s.txt(12, Y + 82, `${T(STR.pair).replace('{n}', 1)}: ${r.D} / ${r.Dp}`, 15, 'start', '#8a5a1e', 700);
    s.txt(12, Y + 104, `${T(STR.pair).replace('{n}', 2)}: ${r.Ap} / ${r.A}`, 15, 'start', '#2e8a4a', 700);
  }
  function update() {
    const r = RX[st.rx], b = busy();
    ctl.rx.set(st.rx); ctl.rx.disable(locked('rx') || b);
    bR.textContent = T(STR.run); bB.textContent = T(STR.back);
    bR.disabled = locked('run') || st.done || b; bB.disabled = locked('run') || !st.done || b;
    row.style.display = locked('run') ? 'none' : '';
    ctl.pairs.set(st.pairs); ctl.pairs.disable(locked('pairs'));
    if (st.done) { see('run:' + st.rx); if (st.pairs) see('pairs:' + st.rx); }
    readout.textContent = st.done
      ? T(STR.ro1).replace('{d}', r.D).replace('{a}', r.A).replace('{dp}', r.Dp).replace('{ap}', r.Ap) + (st.rx === 'hcl_nh3' ? ' – ' + T(STR.gas) : '')
      : T(STR.ro0).replace('{d}', r.D).replace('{a}', r.A);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('rx' in cfg) st.rx = cfg.rx;
      if ('pairs' in cfg) st.pairs = cfg.pairs;
      if ('done' in cfg) { st.done = cfg.done; st.p = cfg.done ? 1 : 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.rx.relabel(); ctl.pairs.relabel(); update(); }
  };
}

/* ---------- species: atoms relative to the central atom, the H to give (donor) or the lone pair to use (acceptor) ---------- */
const rel = (m, c) => m.atoms.map(([e, x, y, z]) => [e, V(x, y, z).sub(V(m.atoms[c][1], m.atoms[c][2], m.atoms[c][3]))]);
const W = rel(MOL.H2O, 0), N3 = rel(MOL.NH3, 0);
const lpW = V(...MOL.H2O.lps[0]).normalize();
const SPEC = {
  HCl: { atoms: [['Cl', V(0, 0, 0)], ['H', V(1.27, 0, 0)]], h: 1 },
  H2O: { atoms: W, h: 1, lp: lpW, len: 0.98 },
  NH3: { atoms: N3, lp: V(0, 1, 0), len: 1.02 },
  H3O: { atoms: [...W, ['H', lpW.clone().multiplyScalar(0.98)]], h: 3 },
  OH: { atoms: [['O', V(0, 0, 0)], ['H', V(0, -0.97, 0)]], lp: V(Math.sqrt(8 / 9), 1 / 3, 0), len: 0.96 }
};
/** turn the species so that dir (from the central atom) points along to; returns [[el, Vector3]] */
function orient(sp, dir, to) {
  const q = new THREE.Quaternion().setFromUnitVectors(dir.clone().normalize(), to);
  return sp.atoms.map(([e, p]) => [e, p.clone().applyQuaternion(q)]);
}
const DX = -1.55, AX = 1.45;
/** atoms/bonds of the scene at animation p; also the positions of interest */
export function scene(rx, p) {
  const r = RX[rx], d = SPEC[r.d], a = SPEC[r.a];
  const dAt = orient(d, d.atoms[d.h][1], V(1, 0, 0)).map(([e, q]) => [e, q.add(V(DX, 0, 0))]);
  const aAt = orient(a, a.lp, V(-1, 0, 0)).map(([e, q]) => [e, q.add(V(AX, 0, 0))]);
  const u = Math.min(1, p / 0.6), s = Math.max(0, (p - 0.6) / 0.4);
  const ease = x => x * x * (3 - 2 * x);
  const h0 = dAt[d.h][1].clone(), h1 = V(AX - a.len, 0, 0);
  const H = h0.clone().lerp(h1, ease(u));
  const sd = -0.9 * ease(s), sa = 0.9 * ease(s);
  const atoms = [], bonds = [];
  dAt.forEach(([e, q], i) => { if (i !== d.h) atoms.push([e, q.clone().add(V(sd, 0, 0))]); });
  const nD = atoms.length;
  aAt.forEach(([e, q]) => atoms.push([e, q.clone().add(V(sa, 0, 0))]));
  const iH = atoms.length; atoms.push(['H', H.clone().add(V(u >= 0.5 ? sa : sd, 0, 0))]);
  for (let i = 1; i < nD; i++) bonds.push([0, i, 1]);
  for (let i = nD + 1; i < iH; i++) bonds.push([nD, i, 1]);
  bonds.push([u < 0.5 ? 0 : nD, iH, 1]);
  return { atoms, bonds, iH, dC: atoms[0][1], aC: atoms[nD][1], u, s };
}

/* ---------- 3D ---------- */
const CY = 0.62, SC = 0.38;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.25, 2.9), target: V(0, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene: sc } = bench;
  const holder = new THREE.Group(); holder.position.set(0, CY, 0); sc.add(holder);
  const ball = new THREE.SphereGeometry(1, 24, 16);
  const glowM = new THREE.MeshStandardMaterial({ color: 0xe0402a, transparent: true, opacity: 0.3, depthWrite: false });
  const lpM = new THREE.MeshStandardMaterial({ color: 0x3f6fff, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false });
  const labD = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }), labA = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) });
  const labRD = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }), labRA = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) });
  const labH = bench.label(V(0, 0, 0), { offset: V(0, 0, 0), className: 'is-spot' });
  let key = '';
  function sync() {
    const st = flat.state, p = st.done ? 1 : st.p;
    const k = [st.rx, p.toFixed(3), I18N.lang].join('|');
    if (k === key) return; key = k;
    holder.clear();
    const S = scene(st.rx, p), r = RX[st.rx];
    const m = buildModel({ atoms: S.atoms.map(([e, q]) => [e, q.x, q.y, q.z]), bonds: S.bonds }, SC);
    holder.add(m.group);
    const W3 = q => q.clone().multiplyScalar(SC).add(holder.position);
    const H = S.atoms[S.iH][1];
    const g = new THREE.Mesh(ball, glowM); g.scale.setScalar(0.3 * SC); g.position.copy(H).multiplyScalar(SC); holder.add(g);
    // lone pair: on the acceptor until the proton arrives, then a new one on the donor
    const lobe = (c, dir) => { const o = new THREE.Mesh(ball, lpM); o.scale.set(0.2 * SC, 0.42 * SC, 0.2 * SC); o.quaternion.setFromUnitVectors(V(0, 1, 0), dir); o.position.copy(c).addScaledVector(dir, 0.62).multiplyScalar(SC); holder.add(o); };
    if (S.u < 0.5) lobe(S.aC, V(-1, 0, 0)); else lobe(S.dC, V(1, 0, 0));
    const after = S.u >= 1;
    labD.retarget(W3(S.dC).add(V(0, -0.4, 0))); labD.text = after ? r.Dp : r.D; labD.show(true);
    labA.retarget(W3(S.aC).add(V(0, -0.4, 0))); labA.text = after ? r.Ap : r.A; labA.show(true);
    labRD.retarget(W3(S.dC).add(V(0, 0.42, 0))); labRD.text = T(STR.acid) + ' · ' + T(STR.donor); labRD.show(st.done);
    labRA.retarget(W3(S.aC).add(V(0, 0.42, 0))); labRA.text = T(STR.base) + ' · ' + T(STR.acceptor); labRA.show(st.done);
    labH.retarget(W3(H).add(V(0, 0.14, 0))); labH.text = 'H⁺'; labH.show(p > 0 && S.u < 1);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.prot3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
