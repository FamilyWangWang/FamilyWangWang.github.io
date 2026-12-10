/* Reaktionen – Reaktionsenthalpie aus Bindungsenthalpien / 由键焓计算反应焓 / enthalpy of reaction from bond enthalpies (ES module).
   Mean bond enthalpies (kJ/mol): H–H 436, Cl–Cl 242, H–Cl 431, C–H 413, O=O 498, C=O (in CO₂) 799, O–H 463, N≡N 945, N–H 391.
     ex 'hcl': H₂ + Cl₂ → 2 HCl             678 − 862   = −184 kJ/mol
     ex 'ch4': CH₄ + 2 O₂ → CO₂ + 2 H₂O(g)  2648 − 3450 = −802 kJ/mol
     ex 'nh3': N₂ + 3 H₂ → 2 NH₃            2253 − 2346 = −93 kJ/mol
   k = number of steps done: first every bond of the reactants is broken (energy put in), then every bond of the products
   is formed (energy given off). An atom stands at its product place once one of its product bonds is formed, at its free
   place once all its reactant bonds are broken, otherwise at its reactant place (the view eases it there).
   apply(cfg) keys: ex, k, reset, locked (any of 'ex', 'step')
   seen: '<ex>:top' (all bonds broken), '<ex>:end' (all formed). Registers window.Sims.bond3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { ELEM, MOL } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  ex: L3('Reaktion', '反应', 'Reaction'),
  brk: L3('Bindung spalten', '断开一个键', 'Break a bond'), mk: L3('Bindung knüpfen', '形成一个键', 'Form a bond'),
  all: L3('Alle Schritte', '全部步骤', 'All steps'), again: L3('↺ Von vorn', '↺ 重新开始', '↺ From the start'),
  ro: L3('gespalten: {a} von {na} (+{ea} kJ) · geknüpft: {b} von {nb} (−{eb} kJ) · Bilanz: {s} kJ/mol', '已断开：{a}/{na}（+{ea} kJ）· 已形成：{b}/{nb}（−{eb} kJ）· 合计：{s} kJ/mol', 'broken: {a} of {na} (+{ea} kJ) · formed: {b} of {nb} (−{eb} kJ) · balance: {s} kJ/mol'),
  axis: L3('Energie in kJ/mol', '能量 / (kJ/mol)', 'Energy in kJ/mol'), start: L3('Ausgangsstoffe', '反应物', 'Reactants'),
  atoms: L3('einzelne Atome', '单个原子', 'single atoms'), prod: L3('Produkte', '生成物', 'Products'),
  hint: L3('Ziehen: drehen · Bindungen werden einzeln gespalten und geknüpft', '拖动：旋转 · 键被逐个断开和形成', 'Drag: rotate · bonds are broken and formed one at a time'),
  schem: L3('Energiebilanz', '能量计算', 'Energy balance')
};
const P = (x, y, z) => [x, y, z];
// helpers for product geometry
const water = (O, s = 1) => ({ O, H1: [O[0] - 0.76 * s, O[1] - 0.59, O[2]], H2: [O[0] + 0.76 * s, O[1] - 0.59, O[2]] });
const nh3 = N => { const a = MOL.NH3.atoms; return [1, 2, 3].map(i => [N[0] + a[i][1], N[1] + a[i][2] - a[0][2], N[2] + a[i][3]]); };
const ch4 = MOL.CH4.atoms.slice(1).map(a => [a[1], a[2], a[3]]);
export const EX = {
  hcl: {
    eq: 'H₂ + Cl₂ → 2 HCl',
    atoms: { Ha: 'H', Hb: 'H', Ca: 'Cl', Cb: 'Cl' },
    R: { Ha: P(-2.3, 0, 0), Hb: P(-1.56, 0, 0), Ca: P(0.9, 0, 0), Cb: P(2.89, 0, 0) },
    F: { Ha: P(-2.6, 1.0, 0.7), Hb: P(-1.0, -0.6, -0.9), Ca: P(0.6, 1.0, -0.8), Cb: P(2.7, -0.5, 0.8) },
    Pp: { Ha: P(-1.9, 0, 0.9), Ca: P(-0.63, 0, 0.9), Hb: P(0.6, 0, -0.9), Cb: P(1.87, 0, -0.9) },
    brk: [['Ha', 'Hb', 1, 'H–H', 436], ['Ca', 'Cb', 1, 'Cl–Cl', 242]],
    mk: [['Ha', 'Ca', 1, 'H–Cl', 431], ['Hb', 'Cb', 1, 'H–Cl', 431]]
  },
  ch4: (() => {
    const R = { C: P(0, 0, 0), O1: P(-3.6, 0, 0.4), O2: P(-2.39, 0, 0.4), O3: P(2.39, 0, 0.4), O4: P(3.6, 0, 0.4) };
    ch4.forEach((h, i) => { R['H' + (i + 1)] = h; });
    const w1 = water(P(-3.4, 0.2, -0.3)), w2 = water(P(3.4, 0.2, -0.3));
    return {
      eq: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O',
      atoms: { C: 'C', H1: 'H', H2: 'H', H3: 'H', H4: 'H', O1: 'O', O2: 'O', O3: 'O', O4: 'O' },
      R,
      F: { C: P(0, 0.3, 0), H1: P(-1.2, 1.7, 0.8), H2: P(1.3, 1.6, -0.7), H3: P(-0.9, -1.4, 1.2), H4: P(1.2, -1.3, -1.1), O1: P(-3.0, 0.9, -0.7), O2: P(-2.6, -1.0, 1.0), O3: P(2.8, 1.0, 0.8), O4: P(3.0, -0.9, -0.9) },
      Pp: { C: P(0, 0, 0), O1: P(-1.16, 0, 0), O3: P(1.16, 0, 0), O2: w1.O, H1: w1.H1, H2: w1.H2, O4: w2.O, H3: w2.H1, H4: w2.H2 },
      brk: [['C', 'H1', 1, 'C–H', 413], ['C', 'H2', 1, 'C–H', 413], ['C', 'H3', 1, 'C–H', 413], ['C', 'H4', 1, 'C–H', 413], ['O1', 'O2', 2, 'O=O', 498], ['O3', 'O4', 2, 'O=O', 498]],
      mk: [['C', 'O1', 2, 'C=O', 799], ['C', 'O3', 2, 'C=O', 799], ['O2', 'H1', 1, 'O–H', 463], ['O2', 'H2', 1, 'O–H', 463], ['O4', 'H3', 1, 'O–H', 463], ['O4', 'H4', 1, 'O–H', 463]]
    };
  })(),
  nh3: (() => {
    const hp = [[-2.6, 0.9, 0.9], [-2.4, -0.9, -0.8], [2.5, 0.9, -0.9]];
    const R = { N1: P(-0.55, 0, 0), N2: P(0.55, 0, 0) };
    hp.forEach((c, i) => { R['H' + (2 * i + 1)] = P(c[0] - 0.37, c[1], c[2]); R['H' + (2 * i + 2)] = P(c[0] + 0.37, c[1], c[2]); });
    const a = nh3(P(-1.7, 0.3, 0)), b = nh3(P(1.7, 0.3, 0));
    return {
      eq: 'N₂ + 3 H₂ → 2 NH₃',
      atoms: { N1: 'N', N2: 'N', H1: 'H', H2: 'H', H3: 'H', H4: 'H', H5: 'H', H6: 'H' },
      R,
      F: { N1: P(-0.8, 0.5, 0.4), N2: P(0.8, -0.4, -0.4), H1: P(-2.9, 1.2, 0.9), H2: P(-1.9, 0.9, -1.1), H3: P(-2.8, -1.1, -0.6), H4: P(-1.6, -1.2, 1.0), H5: P(2.2, 1.3, -1.0), H6: P(2.9, 0.2, 0.9) },
      Pp: { N1: P(-1.7, 0.3, 0), H1: a[0], H2: a[1], H3: a[2], N2: P(1.7, 0.3, 0), H4: b[0], H5: b[1], H6: b[2] },
      brk: [['N1', 'N2', 3, 'N≡N', 945], ['H1', 'H2', 1, 'H–H', 436], ['H3', 'H4', 1, 'H–H', 436], ['H5', 'H6', 1, 'H–H', 436]],
      mk: [['N1', 'H1', 1, 'N–H', 391], ['N1', 'H2', 1, 'N–H', 391], ['N1', 'H3', 1, 'N–H', 391], ['N2', 'H4', 1, 'N–H', 391], ['N2', 'H5', 1, 'N–H', 391], ['N2', 'H6', 1, 'N–H', 391]]
    };
  })()
};
export const sums = (ex, k) => {
  const e = EX[ex], na = e.brk.length, a = Math.min(k, na), b = Math.max(0, k - na);
  const ea = e.brk.slice(0, a).reduce((s, x) => s + x[4], 0), eb = e.mk.slice(0, b).reduce((s, x) => s + x[4], 0);
  return { a, b, na, nb: e.mk.length, ea, eb, s: ea - eb };
};
/** where each atom stands after k steps and which bonds are drawn */
export function layout(ex, k) {
  const e = EX[ex], { a, b } = sums(ex, k), pos = {}, bonds = [];
  for (const at in e.atoms) {
    const formed = e.mk.slice(0, b).some(x => x[0] === at || x[1] === at);
    const mine = e.brk.filter(x => x[0] === at || x[1] === at), allBroken = mine.every(x => e.brk.indexOf(x) < a);
    pos[at] = formed ? e.Pp[at] : allBroken ? e.F[at] : e.R[at];
  }
  e.brk.slice(a).forEach(x => bonds.push(x));
  e.mk.slice(0, b).forEach(x => bonds.push(x));
  return { pos, bonds };
}
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '±') + Math.abs(x);

function makeFlat(init) {
  const st = Object.assign({ ex: 'hcl', k: 0, seen: [], locked: [] }, init);
  let api = null, svg, readout, sEx, bB, bM, bAll, bAgain, row;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const N = () => EX[st.ex].brk.length + EX[st.ex].mk.length;
  const step = to => { if (locked('step')) return; st.k = Math.max(0, Math.min(N(), to)); update(); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sEx = Controls.segmented({ label: () => T(STR.ex), value: st.ex, options: ['hcl', 'ch4', 'nh3'].map(k => ({ value: k, label: () => EX[k].eq })),
      onChange: v => { if (locked('ex')) { sEx.set(st.ex); return; } st.ex = v; st.k = 0; update(); } });
    bB = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (st.k < EX[st.ex].brk.length) step(st.k + 1); } });
    bM = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (st.k >= EX[st.ex].brk.length) step(st.k + 1); } });
    bAll = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => step(N()) });
    bAgain = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => step(0) });
    row = el('div', { class: 'lens-ctl' }, bB, bM, bAll, bAgain);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sEx.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), e = EX[st.ex], nb = e.brk.length, n = N(), all = sums(st.ex, n);
    const top = all.ea, bot = st.locked.includes('step') ? -0.3 * top : Math.min(0, all.s), X0 = 40, W = 250, Y0 = 32, H = 130;
    const py = v => Y0 + H * (top - v) / (top - bot), px = i => X0 + W * i / n;
    s.txt(4, 12, T(STR.axis), 9.5, 'start', 'var(--muted)', 600);
    s.el('line', { x1: X0 - 4, y1: py(0), x2: X0 + W, y2: py(0), style: 'stroke:var(--muted);stroke-dasharray:3 3;stroke-opacity:0.6' });
    s.txt(X0 - 6, py(0) + 3, '0', 9, 'end', 'var(--muted)', 600);
    s.txt(X0 - 6, py(top) + 3, String(top), 9, 'end', 'var(--muted)', 600);
    let v = 0;
    for (let i = 0; i < n; i++) {
      const brk = i < nb, x = brk ? e.brk[i] : e.mk[i - nb], v2 = v + (brk ? x[4] : -x[4]), done = i < st.k;
      const col = done ? (brk ? '#2f6fae' : '#d0632c') : 'var(--muted)';
      if (!done && st.locked.includes('step')) { v = v2; continue; }
      s.el('line', { x1: px(i), y1: py(v), x2: px(i + 1), y2: py(v), style: `stroke:${col};stroke-width:${done ? 2 : 1};stroke-opacity:${done ? 1 : 0.35}` });
      s.el('line', { x1: px(i + 1), y1: py(v), x2: px(i + 1), y2: py(v2), style: `stroke:${col};stroke-width:${done ? 2 : 1};stroke-opacity:${done ? 1 : 0.35}` });
      if (n <= 6 || done) s.txt(px(i + 0.5), py(v) - 3, x[3], 8.5, 'middle', col, 600);
      v = v2;
    }
    if (st.k === n || !st.locked.includes('step')) s.el('line', { x1: px(n), y1: py(all.s), x2: X0 + W + 6, y2: py(all.s), style: `stroke:${st.k === n ? '#d0632c' : 'var(--muted)'};stroke-width:1.5` });
    const cur = sums(st.ex, st.k);
    s.el('circle', { cx: px(st.k), cy: py(cur.s), r: 4, style: 'fill:#ffc928;stroke:#6a4a00;stroke-width:1' });
    s.txt(X0, Y0 + H + 16, T(STR.start), 9.5, 'start', 'var(--muted)', 600);
    s.txt(px(nb), py(top) - 15, T(STR.atoms), 9.5, 'middle', 'var(--muted)', 600);
    s.txt(X0 + W, Y0 + H + 16, T(STR.prod) + (st.k === n ? ': ΔH = ' + sgn(all.s) : ''), 9.5, 'end', st.k === n ? '#b4521f' : 'var(--muted)', 700);
  }
  function update() {
    const e = EX[st.ex], nb = e.brk.length, n = N(), c = sums(st.ex, st.k);
    if (st.k >= nb) see(st.ex + ':top');
    if (st.k >= n) see(st.ex + ':end');
    sEx.set(st.ex); sEx.el.style.display = locked('ex') ? 'none' : '';
    row.style.display = locked('step') ? 'none' : '';
    bB.textContent = T(STR.brk) + (st.k < nb ? ` (${e.brk[st.k][3]})` : '');
    bM.textContent = T(STR.mk) + (st.k >= nb && st.k < n ? ` (${e.mk[st.k - nb][3]})` : '');
    bAll.textContent = T(STR.all); bAgain.textContent = T(STR.again);
    bB.disabled = st.k >= nb; bM.disabled = st.k < nb || st.k >= n; bAll.disabled = st.k >= n; bAgain.disabled = st.k === 0;
    readout.textContent = T(STR.ro).replace('{a}', c.a).replace('{na}', c.na).replace('{ea}', c.ea).replace('{b}', c.b).replace('{nb}', c.nb).replace('{eb}', c.eb).replace('{s}', sgn(c.s));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('ex' in cfg && cfg.ex !== st.ex) { st.ex = cfg.ex; st.k = 0; }
      if ('k' in cfg) st.k = cfg.k;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0, 0.8, 2.2), target: V(0, 0.5, 0), fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55 });
  const { scene } = bench;
  const S = 0.19, holder = new THREE.Group(); holder.scale.setScalar(S); holder.position.set(0, 0.55, 0); scene.add(holder);
  const sph = new THREE.SphereGeometry(1, 28, 20), cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
  const mats = {}, matOf = e => mats[e] || (mats[e] = new THREE.MeshStandardMaterial({ color: ELEM[e].color, roughness: 0.35, metalness: 0.05 }));
  const bondM = new THREE.MeshStandardMaterial({ color: 0xb9c0c7, roughness: 0.4 });
  let key = '', atoms = {}, cur = {}, bondG = new THREE.Group(); holder.add(bondG);
  const flash = [];
  const flashM = new THREE.MeshBasicMaterial({ color: 0xffd25a, transparent: true, opacity: 0.8, depthWrite: false });
  let lastK = -1;
  bench.onFrame(dt => {
    const st = flat.state, e = EX[st.ex];
    if (st.ex !== key) {
      key = st.ex; Object.values(atoms).forEach(m => holder.remove(m)); atoms = {}; cur = {};
      for (const k in e.atoms) { const m = new THREE.Mesh(sph, matOf(e.atoms[k])); m.scale.setScalar(ELEM[e.atoms[k]].r * 0.85); m.castShadow = true; holder.add(m); atoms[k] = m; cur[k] = V(...e.R[k]); }
      lastK = st.k;
    }
    const L = layout(st.ex, st.k), f = Math.min(1, dt * 5);
    // a flash where a bond was just broken or formed
    if (st.k !== lastK) {
      const nb = e.brk.length, i = Math.max(st.k, lastK) - 1, x = i < nb ? e.brk[i] : e.mk[i - nb];
      if (x && Math.abs(st.k - lastK) === 1) { const m = new THREE.Mesh(sph, flashM.clone()); m.position.copy(cur[x[0]]).lerp(cur[x[1]], 0.5); m.scale.setScalar(0.2); holder.add(m); flash.push(m); }
      lastK = st.k;
    }
    for (let i = flash.length - 1; i >= 0; i--) { const m = flash[i]; m.scale.multiplyScalar(1 + dt * 4); m.material.opacity -= dt * 1.6; if (m.material.opacity <= 0) { holder.remove(m); flash.splice(i, 1); } }
    for (const k in atoms) { cur[k].lerp(V(...L.pos[k]), f); atoms[k].position.copy(cur[k]); }
    bondG.clear();
    L.bonds.forEach(([a, b, o]) => {
      const A = cur[a], B = cur[b], d = B.clone().sub(A), len = d.length(), u = d.clone().normalize();
      let w = u.clone().cross(V(0, 0, 1)); if (w.length() < 0.2) w = u.clone().cross(V(0, 1, 0)); w.normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), u), off = o === 2 ? [-0.12, 0.12] : o === 3 ? [-0.17, 0, 0.17] : [0];
      off.forEach(dx => { const m = new THREE.Mesh(cyl, bondM); m.position.copy(A).add(B).multiplyScalar(0.5).addScaledVector(w, dx); m.quaternion.copy(q); m.scale.set(o > 1 ? 0.06 : 0.09, len, o > 1 ? 0.06 : 0.09); bondG.add(m); });
    });
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.bond3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
