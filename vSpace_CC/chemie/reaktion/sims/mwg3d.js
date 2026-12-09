/* Reaktionen – Massenwirkungsgesetz / 质量作用定律 / law of mass action (ES module).
   N₂O₄ ⇌ 2 NO₂ in a closed vessel with a piston (V = 1 L or 0.5 L). Model value K = c²(NO₂)/c(N₂O₄) = 0.10 mol/L
   (about the value near 75 °C; the lesson calls it a model value at one fixed temperature).
   Kinetics (deterministic, in the flat part on a timer so goals work in a hidden frame):
     v_hin = k₁·c(N₂O₄), v_rück = k₋₁·c²(NO₂), k₁ = 0.15 s⁻¹, k₋₁ = k₁/K = 1.5 L/(mol·s).
   Equilibria (V = 1 L): from 0.20 mol N₂O₄ or 0.40 mol NO₂ → 0.141 / 0.119 mol/L; from 0.30 mol N₂O₄ → 0.225 / 0.150.
   Halving V at the 0.20-equilibrium: 0.282 / 0.237 at once, then 0.312 / 0.177 mol/L (fewer particles).
   3D: one molecule per 0.01 mol, molecules wander in the vessel; splitting/joining flashes; brown tint ∝ c(NO₂).
   apply(cfg) keys: start ('A20' | 'B40' | 'A30' | null = empty; only with settled: true it jumps to that equilibrium,
   at V = 0.5 L if V: 0.5), hideQ, reset, locked (any of 'start', 'V')
   seen: 'eq:<start>' (equilibrium reached after a start), 'eq:V05' (equilibrium reached at 0.5 L)
   Registers window.Sims.mwg3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  A20: L3('Start: 0,20 mol N₂O₄', '开始：0.20 mol N₂O₄', 'Start: 0.20 mol N₂O₄'),
  B40: L3('Start: 0,40 mol NO₂', '开始：0.40 mol NO₂', 'Start: 0.40 mol NO₂'),
  A30: L3('Start: 0,30 mol N₂O₄', '开始：0.30 mol N₂O₄', 'Start: 0.30 mol N₂O₄'),
  half: L3('Volumen halbieren', '体积减半', 'Halve the volume'), dbl: L3('Volumen verdoppeln', '体积加倍', 'Double the volume'),
  ro: L3('V = {V} · c(N₂O₄) = {a} · c(NO₂) = {b} · Q = c²(NO₂) / c(N₂O₄) = {q}', 'V = {V} · c(N₂O₄) = {a} · c(NO₂) = {b} · Q = c²(NO₂) / c(N₂O₄) = {q}', 'V = {V} · c(N₂O₄) = {a} · c(NO₂) = {b} · Q = c²(NO₂) / c(N₂O₄) = {q}'),
  run: L3('Reaktion läuft …', '反应进行中……', 'Reaction running …'), eq: L3('Gleichgewicht', '平衡', 'equilibrium'),
  empty: L3('Wähle eine Startmischung.', '选择一种起始混合物。', 'Choose a starting mixture.'),
  t: L3('t in s', 't / s', 't in s'), c: L3('c in mol/L', 'c / (mol/L)', 'c in mol/L'),
  hint: L3('Ziehen: drehen · ein Molekül = 0,01 mol · Braunfärbung durch NO₂', '拖动：旋转 · 一个分子 = 0.01 mol · 棕色来自 NO₂', 'Drag: rotate · one molecule = 0.01 mol · brown colour from NO₂'),
  schem: L3('Konzentrationen', '浓度', 'Concentrations')
};
export const K = 0.10, K1 = 0.15, KM1 = K1 / K;
const START = { A20: [0.20, 0], B40: [0, 0.40], A30: [0.30, 0] };

function makeFlat(init) {
  const st = Object.assign({ start: null, nA: 0, nB: 0, V: 1, t: 0, hist: [], marks: [], running: false, hideQ: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, rowS, rowV, bS = {}, bH, bD, timer = null, last = 0;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const Q = () => st.nA > 1e-9 ? (st.nB / st.V) ** 2 / (st.nA / st.V) : Infinity;
  const atEq = () => Math.abs(Q() - K) / K < 0.004;
  function tick() {
    const now = performance.now(); let dt = Math.min(0.1, (now - last) / 1000); last = now;
    while (dt > 0) {
      const h = Math.min(0.01, dt); dt -= h;
      const cA = st.nA / st.V, cB = st.nB / st.V, r = K1 * cA - KM1 * cB * cB; // net forward rate, mol/(L·s)
      st.nA -= r * st.V * h; st.nB += 2 * r * st.V * h; st.t += h;
      if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] >= 0.2) st.hist.push([st.t, st.nA / st.V, st.nB / st.V]);
    }
    if (atEq()) {
      st.running = false; clearInterval(timer); timer = null;
      see(st.V === 1 ? 'eq:' + st.start : 'eq:V05');
    }
    update();
  }
  function settle() {
    while (!atEq()) {
      const cA = st.nA / st.V, cB = st.nB / st.V, r = K1 * cA - KM1 * cB * cB;
      st.nA -= r * st.V * 0.01; st.nB += 2 * r * st.V * 0.01; st.t += 0.01;
      if (st.t - st.hist[st.hist.length - 1][0] >= 0.2) st.hist.push([st.t, st.nA / st.V, st.nB / st.V]);
    }
  }
  function go() { st.running = true; last = performance.now(); if (!timer) timer = setInterval(tick, 30); }
  function startMix(k) {
    st.start = k; [st.nA, st.nB] = START[k]; st.V = 1; st.t = 0; st.hist = [[0, st.nA, st.nB]]; st.marks = []; go(); update();
  }
  function setV(v) {
    if (st.V === v || !st.start) return;
    st.marks.push(st.t); st.V = v; st.hist.push([st.t, st.nA / st.V, st.nB / st.V]); go(); update();
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    rowS = el('div', { class: 'lens-ctl' });
    ['A20', 'B40', 'A30'].forEach(k => { bS[k] = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!locked('start') && !st.running) startMix(k); } }); rowS.append(bS[k]); });
    bH = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!locked('V') && !st.running) setV(0.5); } });
    bD = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!locked('V') && !st.running) setV(1); } });
    rowV = el('div', { class: 'lens-ctl' }, bH, bD);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(rowS, rowV, readout);
  }
  const N3 = x => I18N.num(x, 3);
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), CA = '#5b6b7a', CB = '#a0521d';
    const X0 = 40, Y0 = 160, W = 244, H = 130, CM = 0.40;
    const tM = Math.max(12, Math.ceil((st.hist.length ? st.hist[st.hist.length - 1][0] : 0) / 4) * 4);
    s.el('path', { d: `M${X0},${Y0 - H - 6} L${X0},${Y0} L${X0 + W + 4},${Y0}`, style: 'fill:none;stroke:var(--muted);stroke-width:1.3' });
    [0, 0.1, 0.2, 0.3, 0.4].forEach(c => { const y = Y0 - H * c / CM; s.el('line', { x1: X0 - 3, y1: y, x2: X0, y2: y, style: 'stroke:var(--muted)' }); s.txt(X0 - 6, y + 4, I18N.num(c, 1), 10, 'end', 'var(--muted)', 600); });
    for (let t = 0; t <= tM; t += tM > 16 ? 8 : 4) { const x = X0 + W * t / tM; s.el('line', { x1: x, y1: Y0, x2: x, y2: Y0 + 3, style: 'stroke:var(--muted)' }); s.txt(x, Y0 + 14, String(t), 10, 'middle', 'var(--muted)', 600); }
    s.txt(X0 + W, Y0 + 27, T(STR.t), 10, 'end', 'var(--muted)', 600);
    s.txt(X0 + 4, 20, T(STR.c), 10, 'start', 'var(--muted)', 600);
    if (!st.hist.length) { s.txt(X0 + W / 2, 90, T(STR.empty), 12, 'middle', 'var(--muted)', 700); return; }
    st.marks.forEach(t => { const x = X0 + W * t / tM; s.el('line', { x1: x, y1: Y0, x2: x, y2: Y0 - H, style: 'stroke:var(--muted);stroke-dasharray:3 3' }); });
    const path = i => st.hist.map((h, j) => (j ? 'L' : 'M') + (X0 + W * h[0] / tM).toFixed(1) + ',' + (Y0 - H * Math.min(CM, h[i]) / CM).toFixed(1)).join(' ');
    s.el('path', { d: path(1), style: `fill:none;stroke:${CA};stroke-width:2.2` });
    s.el('path', { d: path(2), style: `fill:none;stroke:${CB};stroke-width:2.2` });
    // legend top right
    s.el('line', { x1: 200, y1: 18, x2: 218, y2: 18, style: `stroke:${CA};stroke-width:2.2` }); s.txt(222, 22, 'N₂O₄', 11, 'start', CA, 700);
    s.el('line', { x1: 252, y1: 18, x2: 270, y2: 18, style: `stroke:${CB};stroke-width:2.2` }); s.txt(274, 22, 'NO₂', 11, 'start', CB, 700);
    s.txt(200, 40, st.running ? T(STR.run) : '✓ ' + T(STR.eq), 11, 'start', st.running ? 'var(--muted)' : '#2e8a4a', 700);
  }
  function update() {
    ['A20', 'B40', 'A30'].forEach(k => { bS[k].textContent = T(STR[k]); bS[k].disabled = st.running; });
    rowS.style.display = locked('start') ? 'none' : '';
    bH.textContent = T(STR.half); bD.textContent = T(STR.dbl);
    bH.disabled = st.running || !st.start || st.V === 0.5; bD.disabled = st.running || !st.start || st.V === 1;
    rowV.style.display = locked('V') ? 'none' : '';
    readout.textContent = !st.start ? T(STR.empty) : T(STR.ro).replace('{V}', I18N.num(st.V, 1) + ' L').replace('{a}', N3(st.nA / st.V) + ' mol/L').replace('{b}', N3(st.nB / st.V) + ' mol/L')
      .replace('{q}', st.hideQ ? '?' : (isFinite(Q()) ? N3(Q()) + ' mol/L' : '–'));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('hideQ' in cfg) st.hideQ = cfg.hideQ;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      if ('start' in cfg) {
        clearInterval(timer); timer = null; st.running = false; st.t = 0; st.marks = [];
        if (cfg.start && cfg.settled) {
          // jump straight to the equilibrium of that start (and of the halved volume if V = 0.5)
          st.start = cfg.start; [st.nA, st.nB] = START[cfg.start]; st.V = 1; st.hist = [[0, st.nA, st.nB]];
          settle();
          if (cfg.V === 0.5) { st.marks.push(st.t); st.V = 0.5; st.hist.push([st.t, st.nA / st.V, st.nB / st.V]); settle(); }
        } else { st.start = null; st.nA = st.nB = 0; st.V = 1; st.hist = []; }
      }
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const VW = 1.2, VD = 0.6, VH = 0.72, Y0 = 0.02, SC = 0.072, MG = 0.11; // MG: margin of molecule centres from the walls
const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function no2(rot) { const a = 67 * Math.PI / 180; return { atoms: [['N', 0, 0, 0], ['O', -1.2 * Math.sin(a), -1.2 * Math.cos(a), 0], ['O', 1.2 * Math.sin(a), -1.2 * Math.cos(a), 0]], bonds: [[0, 1, 1], [0, 2, 2]] }; }
function n2o4() {
  const a = 67 * Math.PI / 180, dx = 0.89, ox = 1.2 * Math.cos(a), oy = 1.2 * Math.sin(a);
  return { atoms: [['N', -dx, 0, 0], ['N', dx, 0, 0], ['O', -dx - ox, oy, 0], ['O', -dx - ox, -oy, 0], ['O', dx + ox, oy, 0], ['O', dx + ox, -oy, 0]], bonds: [[0, 1, 1], [0, 2, 2], [0, 3, 1], [1, 4, 2], [1, 5, 1]] };
}
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0.15, 1.05, 1.95), target: V(0, 0.36, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const vessel = new THREE.Mesh(new THREE.BoxGeometry(VW, VH + 0.1, VD), glass); vessel.position.set(0, Y0 + (VH + 0.1) / 2, 0); scene.add(vessel);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(vessel.geometry), new THREE.LineBasicMaterial({ color: 0x9fb3c2 })); edges.position.copy(vessel.position); scene.add(edges);
  const base = new THREE.Mesh(new THREE.BoxGeometry(VW + 0.08, 0.02, VD + 0.08), new THREE.MeshStandardMaterial({ color: 0x55606a, roughness: 0.6 })); base.position.set(0, Y0 - 0.01, 0); base.receiveShadow = true; scene.add(base);
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.6, roughness: 0.35 });
  const piston = new THREE.Group(); scene.add(piston);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(VW - 0.02, 0.03, VD - 0.02), steel); plate.castShadow = true; piston.add(plate);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 16), steel); rod.position.y = 0.26; piston.add(rod);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 24), new THREE.MeshStandardMaterial({ color: 0x2b2f34 })); knob.position.y = 0.52; piston.add(knob);
  const gasM = new THREE.MeshBasicMaterial({ color: 0x9a4a12, transparent: true, opacity: 0, depthWrite: false });
  const gas = new THREE.Mesh(new THREE.BoxGeometry(VW - 0.03, 1, VD - 0.03), gasM); scene.add(gas);
  const flashG = new THREE.SphereGeometry(1, 14, 10), flashM = new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.55, depthWrite: false });
  const mols = [], flashes = [];
  let h = VH; // current inner height
  const mk = (type, p) => {
    const g = buildModel(type === 'A' ? n2o4() : no2(), SC).group;
    g.rotation.set(rnd() * 6.3, rnd() * 6.3, rnd() * 6.3); g.position.copy(p); scene.add(g);
    const m = { type, g, p: p.clone(), v: V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize().multiplyScalar(0.12 + 0.1 * rnd()), w: V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5) };
    mols.push(m); return m;
  };
  const drop = m => { scene.remove(m.g); mols.splice(mols.indexOf(m), 1); };
  const flash = p => { const f = new THREE.Mesh(flashG, flashM); f.position.copy(p); f.userData.t = 0; scene.add(f); flashes.push(f); };
  const randP = () => V((rnd() - 0.5) * (VW - 2 * MG), Y0 + MG + rnd() * (h - 2 * MG), (rnd() - 0.5) * (VD - 2 * MG));
  let lastStart = undefined, swapT = 0;
  function reconcile(maxOps) {
    const st = flat.state, TA = Math.round(st.nA * 100), TB = Math.round(st.nB * 100);
    let ops = 0;
    const cnt = t => mols.filter(m => m.type === t).length;
    while (ops < maxOps) {
      const a = cnt('A'), b = cnt('B');
      if (a > TA && b < TB) { const m = mols.find(x => x.type === 'A'); const p = m.p.clone(); drop(m); mk('B', p.clone().add(V(0.04, 0, 0))); mk('B', p.clone().add(V(-0.04, 0, 0))); flash(p); }
      else if (b >= 2 && b > TB && a < TA) {
        const bs = mols.filter(x => x.type === 'B'); let best = null, bd = 1e9;
        for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) { const d = bs[i].p.distanceTo(bs[j].p); if (d < bd) { bd = d; best = [bs[i], bs[j]]; } }
        const p = best[0].p.clone().add(best[1].p).multiplyScalar(0.5); drop(best[0]); drop(best[1]); mk('A', p); flash(p);
      }
      else if (a < TA) mk('A', randP()); else if (a > TA) drop(mols.find(x => x.type === 'A'));
      else if (b < TB) mk('B', randP()); else if (b > TB) drop(mols.find(x => x.type === 'B'));
      else break;
      ops++;
    }
  }
  function sync() {
    const st = flat.state;
    if (st.start !== lastStart || (!st.running && st.hist.length <= 1)) { if (st.start !== lastStart) { mols.slice().forEach(drop); lastStart = st.start; } reconcile(200); }
  }
  bench.onFrame(dt => {
    const st = flat.state;
    const hT = VH * st.V; h += (hT - h) * Math.min(1, dt * 4);
    piston.position.set(0, Y0 + h + 0.015, 0);
    gas.scale.y = h; gas.position.set(0, Y0 + h / 2, 0);
    gasM.opacity = Math.min(0.62, 2.5 * st.nB / st.V);
    sync();
    reconcile(st.running ? 2 : 200);
    // dynamic equilibrium: forward and back reactions keep happening at the same rate (one pair of events per interval)
    if (!st.running && st.start) {
      swapT += dt * K1 * st.nA * 100 * 0.25;
      if (swapT >= 1) { swapT = 0;
        const as = mols.filter(x => x.type === 'A'), bs = mols.filter(x => x.type === 'B');
        if (as.length && bs.length >= 2) {
          const m = as[Math.floor(rnd() * as.length)], p = m.p.clone(); drop(m); mk('B', p.clone().add(V(0.04, 0, 0))); mk('B', p.clone().add(V(-0.04, 0, 0))); flash(p);
          const b1 = bs[Math.floor(rnd() * bs.length)]; let b2 = null, bd = 1e9; bs.forEach(x => { if (x !== b1 && x.p.distanceTo(b1.p) < bd) { bd = x.p.distanceTo(b1.p); b2 = x; } });
          const q = b1.p.clone().add(b2.p).multiplyScalar(0.5); drop(b1); drop(b2); mk('A', q); flash(q);
        }
      }
    }
    for (const m of mols) {
      m.p.addScaledVector(m.v, dt);
      const lim = [VW / 2 - MG, VD / 2 - MG];
      if (Math.abs(m.p.x) > lim[0]) { m.p.x = Math.sign(m.p.x) * lim[0]; m.v.x *= -1; }
      if (Math.abs(m.p.z) > lim[1]) { m.p.z = Math.sign(m.p.z) * lim[1]; m.v.z *= -1; }
      if (m.p.y < Y0 + MG) { m.p.y = Y0 + MG; m.v.y = Math.abs(m.v.y); }
      if (m.p.y > Y0 + h - MG) { m.p.y = Y0 + h - MG; m.v.y = -Math.abs(m.v.y); }
      m.g.position.copy(m.p); m.g.rotation.x += m.w.x * dt; m.g.rotation.y += m.w.y * dt;
    }
    for (let k = flashes.length - 1; k >= 0; k--) { const f = flashes[k]; f.userData.t += dt; f.scale.setScalar(0.03 + 0.12 * f.userData.t); if (f.userData.t > 0.4) { scene.remove(f); flashes.splice(k, 1); } }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mwg3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
