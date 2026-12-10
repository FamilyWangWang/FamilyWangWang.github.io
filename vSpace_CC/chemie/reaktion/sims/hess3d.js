/* Reaktionen – Satz von Hess / 盖斯定律 / Hess's law (ES module).
   Enthalpy staircase with three levels and two routes (standard enthalpies of formation, 25 °C, kJ/mol):
     ex 'c': C(s) + O₂ → CO₂ (−393.5)   via   C + ½ O₂ → CO (−110.5),  CO + ½ O₂ → CO₂ (−283.0)
     ex 'w': H₂ + ½ O₂ → H₂O(l) (−285.8)  via   H₂ + ½ O₂ → H₂O(g) (−241.8),  H₂O(g) → H₂O(l) (−44.0)
   Route A: directly, route B: over the middle level. A ball runs along the chosen route (animator, state p 0…1).
   apply(cfg) keys: ex, ask (hide the middle level and route B – for a prediction), reset, locked (any of 'ex', 'A', 'B')
   seen: '<ex>:A' / '<ex>:B' when a route has been run to the end. Registers window.Sims.hess3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { MOL, buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  ex: L3('Beispiel', '例子', 'Example'), c: L3('Kohlenstoff verbrennt', '碳燃烧', 'Carbon burns'), w: L3('Wasser bildet sich', '生成水', 'Water forms'),
  runA: L3('Weg A: direkt', '途径 A：直接', 'Route A: directly'),
  runBc: L3('Weg B: über CO', '途径 B：经过 CO', 'Route B: via CO'), runBw: L3('Weg B: über Wasserdampf', '途径 B：经过水蒸气', 'Route B: via steam'),
  roIdle: L3('Wähle einen Weg von oben nach unten.', '选择一条从上到下的途径。', 'Choose a route from top to bottom.'),
  roA: L3('Weg A: ΔH = {a} kJ/mol', '途径 A：ΔH = {a} kJ/mol', 'Route A: ΔH = {a} kJ/mol'),
  roB: L3('Weg B: ΔH₁ + ΔH₂ = {b1} + {b2} = {s} kJ/mol', '途径 B：ΔH₁ + ΔH₂ = {b1} + {b2} = {s} kJ/mol', 'Route B: ΔH₁ + ΔH₂ = {b1} + {b2} = {s} kJ/mol'),
  hA: L3('Weg A', '途径 A', 'Route A'), hB: L3('Weg B', '途径 B', 'Route B'),
  axis: L3('Enthalpie H', '焓 H', 'Enthalpy H'),
  hint: L3('Ziehen: drehen · Höhe der Ebenen = Enthalpie · Kugel: der gewählte Weg', '拖动：旋转 · 平台高度 = 焓 · 小球：所选途径', 'Drag: rotate · height of the levels = enthalpy · ball: the chosen route'),
  schem: L3('Bilanz', '计算', 'Balance')
};
export const EX = {
  c: { lv: [{ t: 'C(s) + O₂(g)', H: 0 }, { t: 'CO(g) + ½ O₂(g)', H: -110.5 }, { t: 'CO₂(g)', H: -393.5 }] },
  w: { lv: [{ t: 'H₂(g) + ½ O₂(g)', H: 0 }, { t: 'H₂O(g)', H: -241.8 }, { t: 'H₂O(l)', H: -285.8 }] }
};
const fmt = x => (x > 0 ? '+' : x < 0 ? '−' : '') + I18N.num(Math.abs(x), 1);
const par = x => x < 0 ? '(' + fmt(x) + ')' : fmt(x);

function makeFlat(init) {
  const st = Object.assign({ ex: 'c', route: null, p: 0, target: null, ask: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, sEx, bA, bB, row;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.45, () => { if (st.target == null && st.p >= 1) see(st.ex + ':' + st.route); update(); });
  const busy = () => st.target != null;
  const go = r => { if (locked(r) || busy()) return; st.route = r; st.p = 0; run(1); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sEx = Controls.segmented({ label: () => T(STR.ex), value: st.ex, options: ['c', 'w'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('ex') || busy()) { sEx.set(st.ex); return; } st.ex = v; st.route = null; st.p = 0; update(); } });
    bA = el('button', { type: 'button', class: 'btn btn-small', onclick: () => go('A') });
    bB = el('button', { type: 'button', class: 'btn btn-small', onclick: () => go('B') });
    row = el('div', { class: 'lens-ctl' }, bA, bB);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sEx.el, row, readout);
  }
  const vals = () => { const L = EX[st.ex].lv; return { a: L[2].H - L[0].H, b1: L[1].H - L[0].H, b2: L[2].H - L[1].H }; };
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), L = EX[st.ex].lv, v = vals();
    const H0 = 0, H1 = L[2].H, py = h => 26 + 128 * (h - H0) / (H1 - H0);
    s.el('line', { x1: 14, y1: py(0) - 10, x2: 14, y2: py(H1) + 10, style: 'stroke:var(--muted);stroke-width:1.2' });
    s.el('path', { d: `M10,${py(0) - 4} L14,${py(0) - 12} L18,${py(0) - 4} Z`, style: 'fill:var(--muted)' });
    s.txt(20, 12, T(STR.axis), 10, 'start', 'var(--muted)', 600);
    // levels
    const lv = [[30, 270], [160, 270], [30, 270]];
    L.forEach((l, i) => {
      if (st.ask && i === 1) return;
      s.el('line', { x1: lv[i][0], y1: py(l.H), x2: lv[i][1], y2: py(l.H), style: 'stroke:var(--text);stroke-width:2' });
      s.txt(i === 1 ? 266 : 150, py(l.H) - 4, l.t, 10, i === 1 ? 'end' : 'middle', 'var(--text)', 700);
    });
    const arrow = (x, y1, y2, col, lab, w) => {
      s.el('line', { x1: x, y1: y1 + 2, x2: x, y2: y2 - 7, style: `stroke:${col};stroke-width:${w}` });
      s.el('path', { d: `M${x - 4},${y2 - 8} L${x},${y2 - 1} L${x + 4},${y2 - 8} Z`, style: `fill:${col}` });
      s.txt(x + 6, (y1 + y2) / 2 + 4, lab, 10, 'start', col, 700);
    };
    const onA = st.route === 'A', onB = st.route === 'B';
    arrow(70, py(0), py(H1), '#2f6fae', 'ΔH = ' + fmt(v.a), onA ? 3 : 1.6);
    if (!st.ask) {
      arrow(190, py(0), py(L[1].H), '#d0632c', 'ΔH₁ = ' + fmt(v.b1), onB ? 3 : 1.6);
      arrow(190, py(L[1].H), py(H1), '#d0632c', 'ΔH₂ = ' + fmt(v.b2), onB ? 3 : 1.6);
    } else s.txt(200, (py(0) + py(H1)) / 2 + 4, 'ΔH₁ + ΔH₂', 10, 'start', '#d0632c', 700);
    s.txt(70, py(H1) + 16, T(STR.hA), 10, 'middle', '#2f6fae', 700);
    s.txt(190, py(H1) + 16, T(STR.hB), 10, 'middle', '#d0632c', 700);
    s.txt(284, py(H1) + 16, 'kJ/mol', 9, 'end', 'var(--muted)', 600);
  }
  function update() {
    const v = vals();
    sEx.set(st.ex);
    sEx.el.style.display = locked('ex') ? 'none' : '';
    bA.textContent = T(STR.runA); bB.textContent = T(st.ex === 'c' ? STR.runBc : STR.runBw);
    bA.style.display = locked('A') ? 'none' : ''; bB.style.display = locked('B') ? 'none' : '';
    bA.disabled = bB.disabled = busy();
    row.style.display = locked('A') && locked('B') ? 'none' : '';
    if (!st.route || (busy() && st.p < 1)) readout.textContent = st.route ? '…' : T(STR.roIdle);
    else if (st.route === 'A') readout.textContent = T(STR.roA).replace('{a}', fmt(v.a));
    else readout.textContent = T(STR.roB).replace('{b1}', st.ask ? '?' : par(v.b1)).replace('{b2}', par(v.b2)).replace('{s}', st.ask ? '?' : fmt(v.b1 + v.b2));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('ex' in cfg && cfg.ex !== st.ex) { st.ex = cfg.ex; st.route = null; st.p = 0; st.target = null; }
      st.ask = !!cfg.ask;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// small molecule models standing on each level: [MOL key | 'C' (graphite flake) | 'CO' | 'H2Ol' (droplet of 3 molecules), x, scale]
const SCENE = {
  c: [[['C', -0.14], ['O2', 0.16]], [['CO', -0.12], ['O2', 0.16, 0.7]], [['CO2', 0]]],
  w: [[['H2', -0.14], ['O2', 0.16, 0.7]], [['H2O', 0]], [['H2Ol', 0]]]
};
const extra = {
  CO: { atoms: [['C', -0.56, 0, 0], ['O', 0.57, 0, 0]], bonds: [[0, 1, 3]] },
  C: (() => { const a = [], b = []; for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; a.push(['C', 0.72 * Math.cos(t), 0, 0.72 * Math.sin(t)]); b.push([i, (i + 1) % 6, 1]); } for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3 + Math.PI / 6; a.push(['C', 1.25 * Math.cos(t), 0, 1.25 * Math.sin(t)]); b.push([i, 6 + i, 1]); } return { atoms: a, bonds: b }; })()
};
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.85, 2.25), target: V(0, 0.5, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const g = new THREE.Group(); scene.add(g);
  const slabM = [0xd9dde3, 0xf2d6b8, 0xbfd6ee].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, transparent: true, opacity: 0.92 }));
  const postM = new THREE.MeshStandardMaterial({ color: 0x8a8f96, roughness: 0.5 });
  const colA = 0x2f6fae, colB = 0xd0632c;
  const arrM = { A: new THREE.MeshStandardMaterial({ color: colA, roughness: 0.4, transparent: true }), B: new THREE.MeshStandardMaterial({ color: colB, roughness: 0.4, transparent: true }) };
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffc928, emissive: 0x6a4a00, roughness: 0.3 }));
  ball.castShadow = true; scene.add(ball);
  const labs = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) }));
  const dLab = ['A', 'B1', 'B2'].map(() => bench.label(V(0, 0, 0), { offset: V(0.12, 0, 0) }));
  let key = '', Y = [], paths = {};
  const midG = new THREE.Group(); scene.add(midG);
  const yOf = (H, L) => 0.12 + 0.82 * (H - L[2].H) / (L[0].H - L[2].H);
  // level extents in x: top and bottom wide, middle only on the right (route B)
  const XL = [[-0.62, 0.62], [0.02, 0.62], [-0.62, 0.62]];
  function arrow(a, b, mat) {
    const grp = new THREE.Group(), d = b.clone().sub(a), L = d.length(), u = d.clone().normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), u);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, L - 0.06, 12), mat); shaft.position.copy(a).addScaledVector(u, (L - 0.06) / 2); shaft.quaternion.copy(q);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 16), mat); head.position.copy(b).addScaledVector(u, -0.03); head.quaternion.copy(q);
    grp.add(shaft, head); return grp;
  }
  function rebuild(ex) {
    g.clear(); midG.clear();
    const L = EX[ex].lv; Y = L.map(l => yOf(l.H, L));
    L.forEach((l, i) => {
      const tg = i === 1 ? midG : g, [x0, x1] = XL[i], slab = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.016, 0.34), slabM[i]);
      slab.position.set((x0 + x1) / 2, Y[i], 0); slab.castShadow = slab.receiveShadow = true; tg.add(slab);
      [x0 + 0.03, x1 - 0.03].forEach(x => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, Y[i], 8), postM); post.position.set(x, Y[i] / 2, -0.15); tg.add(post); });
      SCENE[ex][i].forEach(([k, x, sc]) => {
        const xm = i === 1 ? 0.32 + x : x;
        if (k === 'H2Ol') {
          [[-0.06, 0, 0], [0.06, 0.01, 0.03], [0, 0.02, -0.06]].forEach(([dx, dy, dz], j) => { const m = buildModel(MOL.H2O, 0.07).group; m.position.set(xm + dx, Y[i] + 0.04 + dy, dz); m.rotation.y = j * 2; tg.add(m); });
          return;
        }
        const mol = extra[k] || MOL[k], m = buildModel(mol, 0.07 * (sc || 1)).group;
        m.position.set(xm, Y[i] + (k === 'C' ? 0.03 : 0.06), 0.02); tg.add(m);
      });
    });
    const zA = 0.1, xA = -0.38, xB = 0.24;
    paths = { A: [V(xA, Y[0], zA), V(xA, Y[2], zA)], B: [V(xB, Y[0], zA), V(xB, Y[1], zA), V(xB, Y[2], zA)] };
    g.add(arrow(V(xA, Y[0] + 0.01, zA), V(xA, Y[2] + 0.02, zA), arrM.A));
    midG.add(arrow(V(xB, Y[0] + 0.01, zA), V(xB, Y[1] + 0.02, zA), arrM.B));
    midG.add(arrow(V(xB, Y[1] + 0.01, zA), V(xB, Y[2] + 0.02, zA), arrM.B));
  }
  const tmp = V(0, 0, 0);
  bench.onFrame(() => {
    const st = flat.state, L = EX[st.ex].lv;
    if (st.ex !== key) { key = st.ex; rebuild(st.ex); }
    midG.visible = !st.ask;
    L.forEach((l, i) => { labs[i].retarget(V(XL[i][0] + 0.12, Y[i], -0.12)); labs[i].text = l.t; labs[i].show(!(st.ask && i === 1)); });
    const dA = L[2].H - L[0].H, d1 = L[1].H - L[0].H, d2 = L[2].H - L[1].H;
    const pos = [V(-0.38, (Y[0] + Y[2]) / 2, 0.1), V(0.24, (Y[0] + Y[1]) / 2, 0.1), V(0.24, (Y[1] + Y[2]) / 2, 0.1)];
    ['ΔH = ' + fmt(dA), 'ΔH₁ = ' + fmt(d1), 'ΔH₂ = ' + fmt(d2)].forEach((t, i) => { dLab[i].retarget(pos[i]); dLab[i].text = t; dLab[i].show(i === 0 || !st.ask); });
    arrM.A.opacity = st.route === 'B' ? 0.35 : 1; arrM.B.opacity = st.route === 'A' ? 0.35 : 1;
    if (!st.route) { ball.position.set(0, Y[0] + 0.045, 0.1); ball.visible = false; return; }
    ball.visible = true;
    const P = paths[st.route], n = P.length - 1, x = Math.min(0.9999, st.p) * n, i = Math.floor(x);
    tmp.copy(P[i]).lerp(P[Math.min(n, i + 1)], x - i);
    ball.position.set(tmp.x, tmp.y + 0.045, tmp.z);
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.hess3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
