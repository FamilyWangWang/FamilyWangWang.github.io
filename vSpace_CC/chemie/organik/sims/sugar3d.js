/* Organische Chemie – Glucose: Kette und Ring / 葡萄糖：链状与环状 / glucose: chain and ring (ES module).
   D-glucopyranose in the ⁴C₁ chair, built on a cylinder (ring radius 1.43 Å, atoms alternately ±0.25 Å): ring O5 back
   right, C1 right (down), C2 front right, C3 front left, C4 left (up), C5 back left. Axial bonds point straight up/down,
   equatorial ones outwards (tilted 19.5° against the axial side). β-D: every OH and the CH₂OH equatorial; α-D: the OH
   at C1 axial (down). This matches the Haworth projection (β: C1-OH up, C2 down, C3 up, C4 down, CH₂OH up).
   The open chain is made from the ring: the C1–O5 bond opens, C1 turns about the C2–C3 axis away from O5, becomes an
   aldehyde group (C=O 1.21 Å, trigonal) and the H of the C1 OH moves to O5 – so C2…C5 keep their (D) configuration.
   Ring closure: animation p 0 → 1 (orgkit.blend). Equilibrium in water (25 °C): α 36 %, β 64 %, open chain < 0.1 %.
   apply(cfg) keys: closed (bool, no animation), an ('a' | 'b'), hideEq, reset, locked (any of 'close', 'an')
   seen: 'close:<an>', 'ring:<an>'
   Registers window.Sims.sugar3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, blend, tetraFrom } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  close: L3('Ring schließen', '成环', 'Close the ring'), open: L3('Ring öffnen', '开环', 'Open the ring'),
  an: L3('Form am C1-Atom', 'C1 原子上的构型', 'Form at C1'),
  a: L3('α (OH axial)', 'α（OH 直立键）', 'α (OH axial)'), b: L3('β (OH äquatorial)', 'β（OH 平伏键）', 'β (OH equatorial)'),
  roC: L3('Offenkettige D-Glucose: Aldehydgruppe am C1, OH-Gruppen an C2–C6', '链状 D-葡萄糖：C1 上是醛基，C2–C6 上是 OH 基团', 'Open-chain D-glucose: aldehyde group at C1, OH groups at C2–C6'),
  roR: L3('{n}-D-Glucose (Sechsring mit O, Sesselform) · OH am C1 {p} · Anteil in Wasser: {x}', '{n}-D-葡萄糖（含 O 的六元环，椅式）· C1 上的 OH 为{p} · 在水中所占比例：{x}', '{n}-D-glucose (six-membered ring with O, chair) · OH at C1 {p} · share in water: {x}'),
  ax: L3('axial (nach unten)', '直立键（朝下）', 'axial (down)'), eq: L3('äquatorial (zur Seite)', '平伏键（朝外侧）', 'equatorial (sideways)'),
  ald: L3('Aldehydgruppe', '醛基', 'aldehyde group'), ringO: L3('Ring-O', '环上的 O', 'ring O'),
  eqT: L3('Gleichgewicht in Wasser', '在水中的平衡', 'Equilibrium in water'),
  chainT: L3('offen', '链状', 'open'),
  fischer: L3('Fischer-Projektion', '费歇尔投影式', 'Fischer projection'), haworth: L3('Haworth-Projektion', '哈沃斯投影式', 'Haworth projection'),
  view: L3('Ziehen: drehen · grau C, weiß H, rot O · gelb: C1-Atom', '拖动：旋转 · 灰色 C，白色 H，红色 O · 黄色：C1 原子', 'Drag: rotate · grey C, white H, red O · yellow: C1 atom'),
  schem: L3('Formel', '结构式', 'Formula')
};
export const SHARE = { a: 36, b: 64 };

function makeFlat(init) {
  const st = Object.assign({ closed: false, p: 0, target: null, an: 'b', hideEq: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bC, bO;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const busy = () => st.target != null;
  const run = animator(st, 'p', 0.45, () => { if (st.target == null) { if (st.p >= 1) { st.closed = true; see('close:' + st.an); } else if (st.p <= 0) st.closed = false; } update(); });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    bC = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('close') || st.closed || busy()) return; st.p = 0; run(1); update(); } });
    bO = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('close') || !st.closed || busy()) return; st.p = 1; st.closed = false; run(0); update(); } });
    row = el('div', { class: 'lens-ctl' }, bC, bO);
    ctl.an = Controls.segmented({ label: () => T(STR.an), value: st.an, options: ['a', 'b'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('an') || busy()) { ctl.an.set(st.an); return; } st.an = v; update(); } });
    ctl.an.el.classList.add('ctl-wrap');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(row, ctl.an.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), CO = '#c0392b', CY1 = '#b07a12';
    if (!st.closed) {
      // Fischer projection of D-glucose
      s.txt(10, 18, T(STR.fischer), 12, 'start', 'var(--muted)', 700);
      const x = 150, y0 = 34, dy = 25;
      s.txt(x, y0 + 6, 'CHO', 16, 'middle', CY1, 700);
      const rows = [['H', 'OH'], ['HO', 'H'], ['H', 'OH'], ['H', 'OH']];
      rows.forEach(([l, r], i) => {
        const y = y0 + dy * (i + 1) + 6;
        s.txt(x, y, 'C', 16, 'middle', 'var(--text)', 700);
        s.el('line', { x1: x - 30, y1: y - 5, x2: x - 9, y2: y - 5, style: 'stroke:var(--text);stroke-width:1.4' });
        s.el('line', { x1: x + 9, y1: y - 5, x2: x + 30, y2: y - 5, style: 'stroke:var(--text);stroke-width:1.4' });
        s.txt(x - 34, y, l, 15, 'end', l === 'HO' ? CO : 'var(--text)', 700); s.txt(x + 34, y, r, 15, 'start', r === 'OH' ? CO : 'var(--text)', 700);
        s.el('line', { x1: x, y1: y - 22, x2: x, y2: y - 14, style: 'stroke:var(--text);stroke-width:1.4' });
      });
      const y = y0 + dy * 5 + 6;
      s.el('line', { x1: x, y1: y - 22, x2: x, y2: y - 14, style: 'stroke:var(--text);stroke-width:1.4' });
      s.txt(x, y, 'CH₂OH', 16, 'middle', 'var(--text)', 700);
      s.txt(244, 140, 'C₆H₁₂O₆', 14, 'middle', 'var(--muted)', 700);
      return;
    }
    // Haworth projection
    s.txt(10, 18, T(STR.haworth), 12, 'start', 'var(--muted)', 700);
    const P = { O: [168, 52], C1: [214, 82], C2: [182, 112], C3: [114, 112], C4: [82, 82], C5: [116, 52] };
    const ring = ['O', 'C1', 'C2', 'C3', 'C4', 'C5', 'O'];
    for (let i = 0; i < 6; i++) { const a = P[ring[i]], b = P[ring[i + 1]]; s.el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: `stroke:var(--text);stroke-width:${i >= 1 && i <= 3 ? 3.2 : 1.4}` }); }
    s.txt(P.O[0] + 2, P.O[1] - 5, 'O', 15, 'middle', CO, 700);
    const sub = (c, up, dn) => {
      const [x, y] = P[c];
      s.el('line', { x1: x, y1: y - 20, x2: x, y2: y + 20, style: 'stroke:var(--text);stroke-width:1.3' });
      s.txt(x, y - 24, up, 13, 'middle', up.includes('O') ? CO : 'var(--text)', 700);
      s.txt(x, y + 34, dn, 13, 'middle', dn.includes('O') ? CO : 'var(--text)', 700);
    };
    sub('C1', st.an === 'b' ? 'OH' : 'H', st.an === 'b' ? 'H' : 'OH');
    sub('C2', 'H', 'OH'); sub('C3', 'OH', 'H'); sub('C4', 'H', 'OH');
    const [x5, y5] = P.C5; s.el('line', { x1: x5, y1: y5, x2: x5, y2: y5 - 18, style: 'stroke:var(--text);stroke-width:1.3' }); s.txt(x5, y5 - 22, 'CH₂OH', 13, 'middle', 'var(--text)', 700);
    s.txt(P.C1[0] + 12, P.C1[1] + 4, '1', 10, 'start', CY1, 700);
    // equilibrium bar
    const y = 168;
    s.txt(10, y - 8, T(STR.eqT), 11, 'start', 'var(--muted)', 700);
    if (st.hideEq) { s.txt(220, y - 8, '?', 15, 'middle', 'var(--muted)', 700); return; }
    const X0 = 10, W = 280;
    s.el('rect', { x: X0, y: y - 2, width: W * 0.36, height: 16, style: `fill:${st.an === 'a' ? '#b07a12' : '#d9c58f'}` });
    s.el('rect', { x: X0 + W * 0.36, y: y - 2, width: W * 0.64, height: 16, style: `fill:${st.an === 'b' ? '#b07a12' : '#d9c58f'}` });
    s.txt(X0 + W * 0.18, y + 10, 'α 36 %', 11, 'middle', '#fff', 700);
    s.txt(X0 + W * 0.68, y + 10, 'β 64 %', 11, 'middle', '#fff', 700);
    s.txt(290, y - 8, `${T(STR.chainT)} < ${I18N.num(0.1, 1)} %`, 10, 'end', 'var(--muted)', 600);
  }
  function update() {
    const b = busy();
    bC.textContent = T(STR.close); bO.textContent = T(STR.open);
    bC.disabled = locked('close') || st.closed || b; bO.disabled = locked('close') || !st.closed || b;
    row.style.display = locked('close') ? 'none' : '';
    ctl.an.set(st.an); ctl.an.disable(b); ctl.an.el.style.display = locked('an') ? 'none' : '';
    if (st.closed) see('ring:' + st.an);
    readout.textContent = st.closed
      ? T(STR.roR).replace('{n}', st.an === 'a' ? 'α' : 'β').replace('{p}', T(st.an === 'a' ? STR.ax : STR.eq)).replace('{x}', st.hideEq ? '?' : SHARE[st.an] + ' %')
      : T(STR.roC);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['an', 'hideEq']) if (k in cfg) st[k] = cfg[k];
      if ('closed' in cfg) { st.closed = cfg.closed; st.p = cfg.closed ? 1 : 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.an.relabel(); update(); }
  };
}

/* ---------- geometry ---------- */
const RR = 1.43, HZ = 0.25, rad = d => d * Math.PI / 180;
// ring positions: [key, polar angle in the x–z plane (0 = right, 90 = front), height sign]
const RING = [['C1', 0, -1], ['C2', 60, 1], ['C3', 120, -1], ['C4', 180, 1], ['C5', 240, -1], ['O5', 300, 1]];
function mol() { return { atoms: [], bonds: [], keys: {} }; }
function add(m, k, e, p, to, o = 1) { m.keys[k] = m.atoms.length; m.atoms.push([e, p]); if (to) m.bonds.push([m.keys[to], m.keys[k], o]); }
export function ring(an) {
  const m = mol(), pos = {}, ax = {}, eq = {};
  RING.forEach(([k, a, s]) => {
    const r = V(Math.cos(rad(a)), 0, Math.sin(rad(a)));
    pos[k] = r.clone().multiplyScalar(RR).add(V(0, s * HZ, 0));
    ax[k] = V(0, s, 0);
    eq[k] = r.clone().multiplyScalar(Math.cos(rad(19.5))).add(V(0, -s * Math.sin(rad(19.5)), 0)).normalize();
  });
  add(m, 'C1', 'C', pos.C1); add(m, 'C2', 'C', pos.C2, 'C1'); add(m, 'C3', 'C', pos.C3, 'C2'); add(m, 'C4', 'C', pos.C4, 'C3'); add(m, 'C5', 'C', pos.C5, 'C4'); add(m, 'O5', 'O', pos.O5, 'C5'); m.bonds.push([m.keys.O5, m.keys.C1, 1]);
  const oh = (c, dir, ko, kh) => {
    const o = pos[c].clone().addScaledVector(dir, 1.43); add(m, ko, 'O', o, c);
    const d = tetraFrom(pos[c].clone().sub(o).normalize(), 0.4)[0]; add(m, kh, 'H', o.clone().addScaledVector(d, 0.96), ko);
  };
  // C1: β → OH equatorial, H axial; α → OH axial, H equatorial
  oh('C1', an === 'b' ? eq.C1 : ax.C1, 'O1', 'Hx'); add(m, 'H1', 'H', pos.C1.clone().addScaledVector(an === 'b' ? ax.C1 : eq.C1, 1.09), 'C1');
  ['C2', 'C3', 'C4'].forEach((c, i) => { oh(c, eq[c], 'O' + (i + 2), 'Ho' + (i + 2)); add(m, 'H' + (i + 2), 'H', pos[c].clone().addScaledVector(ax[c], 1.09), c); });
  // C5: CH₂OH equatorial, H axial
  const c6 = pos.C5.clone().addScaledVector(eq.C5, 1.52); add(m, 'C6', 'C', c6, 'C5'); add(m, 'H5', 'H', pos.C5.clone().addScaledVector(ax.C5, 1.09), 'C5');
  const t6 = tetraFrom(pos.C5.clone().sub(c6).normalize(), 1.1);
  const o6 = c6.clone().addScaledVector(t6[0], 1.43); add(m, 'O6', 'O', o6, 'C6');
  add(m, 'H6a', 'H', c6.clone().addScaledVector(t6[1], 1.09), 'C6'); add(m, 'H6b', 'H', c6.clone().addScaledVector(t6[2], 1.09), 'C6');
  add(m, 'Ho6', 'H', o6.clone().addScaledVector(tetraFrom(c6.clone().sub(o6).normalize(), 0.3)[0], 0.96), 'O6');
  return m;
}
/** open chain from the β ring: C1 turns about C2–C3 away from O5 and becomes CHO; Hx goes to O5 */
export function chain() {
  const r = ring('b'), P = k => r.atoms[r.keys[k]][1];
  const c2 = P('C2').clone(), axis = P('C3').clone().sub(c2).normalize(), o5 = P('O5').clone(), c1old = P('C1').clone();
  const turn = (p, a) => p.clone().sub(c2).applyAxisAngle(axis, a).add(c2);
  let best = 0, bd = -1;
  for (let a = 0; a < 360; a += 5) { const d = turn(c1old, rad(a)).distanceTo(o5); if (d > bd) { bd = d; best = rad(a); } }
  const m = mol();
  r.atoms.forEach(([e, p], i) => { const k = Object.keys(r.keys).find(kk => r.keys[kk] === i); m.keys[k] = m.atoms.length; m.atoms.push([e, p.clone()]); });
  m.bonds = r.bonds.filter(([i, j]) => !((i === r.keys.O5 && j === r.keys.C1) || (i === r.keys.C1 && j === r.keys.O5)) && i !== r.keys.Hx && j !== r.keys.Hx && !((i === r.keys.C1 && j === r.keys.O1) || (i === r.keys.O1 && j === r.keys.C1)));
  const c1 = turn(c1old, best); m.atoms[m.keys.C1][1] = c1;
  // trigonal aldehyde: O1 and H1 at ±120° from C1→C2, in the plane through C2, C1 and the old O5 direction
  const back = c2.clone().sub(c1).normalize(), ref = o5.clone().sub(c1).normalize();
  const nrm = back.clone().cross(ref).normalize();
  const d1 = back.clone().applyAxisAngle(nrm, rad(120)), d2 = back.clone().applyAxisAngle(nrm, rad(-120));
  m.atoms[m.keys.O1][1] = c1.clone().addScaledVector(d1, 1.21);
  m.atoms[m.keys.H1][1] = c1.clone().addScaledVector(d2, 1.10);
  m.bonds.push([m.keys.C1, m.keys.O1, 2]);
  // H of the old C1-OH now sits on O5, where C1 was
  m.atoms[m.keys.Hx][1] = o5.clone().addScaledVector(c1old.clone().sub(o5).normalize(), 0.96);
  m.bonds.push([m.keys.O5, m.keys.Hx, 1]);
  return m;
}

/* ---------- 3D ---------- */
const CY = 0.6, SC = 0.26;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.72, 1.3, 2.55), target: V(0, CY, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(0, CY, 0); scene.add(holder);
  const ball = new THREE.SphereGeometry(1, 20, 14);
  const c1M = new THREE.MeshStandardMaterial({ color: 0xf0b030, transparent: true, opacity: 0.35, depthWrite: false });
  const labs = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  let key = '', ctr = null;
  function sync() {
    const st = flat.state, p = st.closed ? 1 : st.p;
    const k = [p.toFixed(3), st.an, I18N.lang].join('|');
    if (k === key) return; key = k;
    holder.clear(); labs.forEach(l => l.show(false));
    const A = chain(), B = ring(st.an), m = blend(A, B, p, null);
    if (!ctr) { const xs = [...A.atoms, ...B.atoms].map(a => a[1]); ctr = xs.reduce((s, q) => s.add(q), V(0, 0, 0)).multiplyScalar(1 / xs.length); }
    holder.add(buildModel({ atoms: m.atoms.map(([e, x, y, z]) => [e, x - ctr.x, y - ctr.y, z - ctr.z]), bonds: m.bonds }, SC).group);
    const P = kk => { const i = A.keys[kk]; return V(m.atoms[i][1] - ctr.x, m.atoms[i][2] - ctr.y, m.atoms[i][3] - ctr.z).multiplyScalar(SC); };
    const g = new THREE.Mesh(ball, c1M); g.scale.setScalar(0.42 * SC); g.position.copy(P('C1')); holder.add(g);
    const lab = (i, t, q) => { labs[i].retarget(q.clone().add(holder.position)); labs[i].text = t; labs[i].show(true); };
    if (p === 0) { lab(0, T(STR.ald), P('O1').add(V(0, 0.12, 0))); lab(1, 'O5–H', P('O5').add(V(0.06, 0.08, -0.14))); }
    if (p === 1) { lab(0, 'C1', P('C1').add(V(0.05, -0.12, 0.05))); lab(1, T(STR.ringO), P('O5').add(V(0.06, 0.08, -0.14))); lab(2, st.an === 'a' ? 'α' : 'β', P('O1').add(V(0.13, 0.03, 0))); }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.sugar3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
