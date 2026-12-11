/* Quantenphysik – gebundene Zustände und Laser / 束缚态与激光 / bound states and the laser (ES module).
   mode 'box1': electron in a 1D box with infinitely high walls, width L = 0.2 … 1.0 nm, state n = 1 … 5.
       ψ_n = √(2/L) sin(nπx/L), E_n = n² h²/(8 m_e L²) = 0.376 eV · n² / (L/nm)². 3D: ψ (blue/red) and |ψ|² (filled) in a trough,
       energy ladder on the back wall, dots sampled from |ψ|² (where the electron is found on repeated measurements).
   mode 'box2': 2D box a × b (a = 1 nm, b = 1 or 1.5 nm), quantum numbers nx, ny = 1 … 3; ψ = sin(nx πx/a) sin(ny πy/b),
       E = 0.376 eV · (nx²/a² + ny²/b²) (a, b in nm); surface = ψ or |ψ|² (toggle).
   mode 'hatom': hydrogen atom; n = 1 … 3, l = 0 … n−1, real orbital (s; px py pz; dz² dxz dyz dxy dx²−y²);
       E_n = −13.6 eV / n²; 6000 points sampled from |ψ|² (red ψ > 0, blue ψ < 0); radial probability P(r) = r²R² in the SVG.
   mode 'laser': rate-equation model (times in units of the lifetime τ of the upper laser level). 3-level: pump rate W lifts
       atoms from level 1 to level 3, which decays at once to the metastable level 2; 2 → 1 spontaneous (rate 1) and
       stimulated (B·φ·(N₂ − N₁), B = 50); photons leave through the output mirror at κ = 0.5 (R = 99 %) or 5 (R = 90 %).
       2-level: the pump acts both ways (W·(N₁ − N₂)), so N₂ never exceeds 50 %. Steady state by integration.
   apply(cfg) keys: mode, L, n, a, b, nx, ny, prob, hn, hl, orb, W, R, three, hide, reset, locked
   seen: 'b:<L>:<n>' · 'q:<b>:<nx>:<ny>' (+ 'p:…' with prob) · 'h:<n>:<l>:<orb>' · 'l:<three>:<R>:<W>' (+ 'las' when lasing)
   Registers window.Sims.qbox3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  L: L3('Kastenbreite L in nm', '势阱宽度 L（nm）', 'Box width L in nm'), n: L3('Quantenzahl n', '量子数 n', 'Quantum number n'),
  b: L3('Seite b', '边长 b', 'Side b'), nx: L3('Quantenzahl n_x', '量子数 n_x', 'Quantum number n_x'), ny: L3('Quantenzahl n_y', '量子数 n_y', 'Quantum number n_y'),
  prob: L3('Aufenthaltswahrscheinlichkeit |ψ|² zeigen', '显示概率密度 |ψ|²', 'Show probability density |ψ|²'),
  hn: L3('Hauptquantenzahl n', '主量子数 n', 'Principal quantum number n'), hl: L3('Nebenquantenzahl l', '角量子数 l', 'Angular quantum number l'), orb: L3('Orbital', '轨道', 'Orbital'),
  W: L3('Pumprate W (in 1/τ)', '抽运速率 W（单位 1/τ）', 'Pump rate W (in 1/τ)'), R: L3('Reflexionsgrad des Auskoppelspiegels', '输出镜反射率', 'Reflectivity of the output mirror'),
  three: L3('Drei-Niveau-System (statt zwei Niveaus)', '三能级系统（而非二能级）', 'Three-level system (instead of two levels)'),
  roB: L3('E_{n} = {E} eV · Knoten im Innern: {k} · Grundzustand E₁ = {E1} eV', 'E_{n} = {E} eV · 内部节点数：{k} · 基态 E₁ = {E1} eV', 'E_{n} = {E} eV · nodes inside: {k} · ground state E₁ = {E1} eV'),
  roQ: L3('E = 0,376 eV · ({nx}²/{a}² + {ny}²/{b}²) = {E} eV · Knotenlinien: {kx} senkrecht, {ky} waagerecht', 'E = 0.376 eV · ({nx}²/{a}² + {ny}²/{b}²) = {E} eV · 节线：竖直 {kx} 条，水平 {ky} 条', 'E = 0.376 eV · ({nx}²/{a}² + {ny}²/{b}²) = {E} eV · nodal lines: {kx} vertical, {ky} horizontal'),
  roH: L3('{name}: E = −13,6 eV / {n}² = {E} eV · {rn} kugelförmige und {an} ebene/kegelförmige Knotenflächen · wahrscheinlichster Abstand ≈ {rmax} nm', '{name}：E = −13.6 eV / {n}² = {E} eV · {rn} 个球形节面，{an} 个平面/锥形节面 · 最概然距离 ≈ {rmax} nm', '{name}: E = −13.6 eV / {n}² = {E} eV · {rn} spherical and {an} planar/conical nodal surfaces · most probable distance ≈ {rmax} nm'),
  roL: L3('Besetzung: oberes Laserniveau N₂ = {n2} %, Grundzustand N₁ = {n1} % · {inv} · Laserleistung: {P}', '粒子数：上能级 N₂ = {n2} %，基态 N₁ = {n1} % · {inv} · 激光功率：{P}', 'Populations: upper laser level N₂ = {n2} %, ground state N₁ = {n1} % · {inv} · laser power: {P}'),
  inv: L3('Besetzungsinversion (N₂ > N₁)', '粒子数反转（N₂ > N₁）', 'population inversion (N₂ > N₁)'), noinv: L3('keine Inversion', '没有反转', 'no inversion'),
  rel: L3('(relative Einheiten)', '（相对单位）', '(relative units)'),
  off: L3('keine (nur schwaches spontanes Leuchten)', '无（只有微弱的自发辐射）', 'none (only weak spontaneous glow)'),
  ladder: L3('Energieniveaus E_n (eV)', '能级 E_n（eV）', 'Energy levels E_n (eV)'), lad2: L3('Energieniveaus (eV), Kasten {a} nm × {b} nm', '能级（eV），势阱 {a} nm × {b} nm', 'Energy levels (eV), box {a} nm × {b} nm'),
  radial: L3('radiale Wahrscheinlichkeit P(r) = r²·R(r)²', '径向概率 P(r) = r²·R(r)²', 'radial probability P(r) = r²·R(r)²'),
  lasT: L3('Besetzung der Niveaus', '各能级的粒子数', 'Populations of the levels'), lev: L3(['Grundzustand 1', 'oberes Laserniveau 2', 'Pumpniveau 3'], ['基态 1', '激光上能级 2', '抽运能级 3'], ['ground state 1', 'upper laser level 2', 'pump level 3']),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Energie', '能量', 'Energy'), schemH: L3('Radialverteilung', '径向分布', 'Radial distribution'), schemL: L3('Besetzung', '粒子数', 'Populations')
};
export const E1 = 0.376;
export const boxE = (n, L) => E1 * n * n / (L * L);
export const box2E = (nx, ny, a, b) => E1 * (nx * nx / (a * a) + ny * ny / (b * b));
/* hydrogen: r in Bohr radii (a₀ = 0.0529 nm) */
const RAD = { '1:0': r => Math.exp(-r), '2:0': r => (2 - r) * Math.exp(-r / 2), '2:1': r => r * Math.exp(-r / 2), '3:0': r => (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3), '3:1': r => r * (6 - r) * Math.exp(-r / 3), '3:2': r => r * r * Math.exp(-r / 3) };
const ANG = { s: () => 1, px: (x, y, z, r) => x / r, py: (x, y, z, r) => y / r, pz: (x, y, z, r) => z / r, dz2: (x, y, z, r) => (3 * z * z - r * r) / (r * r), dxz: (x, y, z, r) => x * z / (r * r), dyz: (x, y, z, r) => y * z / (r * r), dxy: (x, y, z, r) => x * y / (r * r), dx2y2: (x, y, z, r) => (x * x - y * y) / (r * r) };
export const ORBS = { 0: ['s'], 1: ['px', 'py', 'pz'], 2: ['dz2', 'dxz', 'dyz', 'dxy', 'dx2y2'] };
const ONAME = { s: 's', px: 'p_x', py: 'p_y', pz: 'p_z', dz2: 'd_z²', dxz: 'd_xz', dyz: 'd_yz', dxy: 'd_xy', dx2y2: 'd_x²−y²' };
export const A0 = 0.0529;
export function rmax(n, l) { const R = RAD[n + ':' + l]; let best = 0, bv = 0; for (let r = 0.01; r < 40; r += 0.01) { const v = r * r * R(r) ** 2; if (v > bv) { bv = v; best = r; } } return best; }
/* laser steady state */
export function laser(W, R, three) {
  const B = 50, kap = R === 0.99 ? 0.5 : 5, beta = 1e-4; let n2 = 0, ph = 0; const dt = 0.002;
  for (let i = 0; i < 60000; i++) {
    const n1 = 1 - n2, stim = B * ph * (n2 - n1);
    const pump = three ? W * n1 : W * (n1 - n2);
    n2 += dt * (pump - n2 - stim); ph += dt * (stim - kap * ph + beta * n2); if (ph < 0) ph = 0;
  }
  return { n2, n1: 1 - n2, ph, P: kap * ph };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'box1', L: 0.6, n: 1, a: 1, b: 1, nx: 1, ny: 1, prob: false, hn: 1, hl: 0, orb: 's', W: 0.5, R: 0.99, three: true, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {}; let las = null, lasK = '';
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const getLaser = () => { const k = st.W + '|' + st.R + '|' + st.three; if (k !== lasK) { lasK = k; las = laser(st.W, st.R, st.three); } return las; };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    ctl.L = Controls.slider({ label: () => T(STR.L), min: 0.2, max: 1, step: 0.1, value: st.L, format: v => N(v, 1), onChange: guard('L', v => { st.L = Math.round(v * 10) / 10; }) });
    ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 5, value: st.n, onChange: guard('n', v => { st.n = v; }) });
    ctl.b = Controls.segmented({ label: () => T(STR.b), value: st.b, options: [1, 1.5].map(v => ({ value: v, label: () => N(v, 1) + ' nm' })), onChange: guard('b', v => { st.b = v; }) });
    ctl.nx = Controls.stepper({ label: () => T(STR.nx), min: 1, max: 3, value: st.nx, onChange: guard('nx', v => { st.nx = v; }) });
    ctl.ny = Controls.stepper({ label: () => T(STR.ny), min: 1, max: 3, value: st.ny, onChange: guard('ny', v => { st.ny = v; }) });
    ctl.prob = Controls.toggle({ label: () => T(STR.prob), value: st.prob, onChange: guard('prob', v => { st.prob = v; }) });
    ctl.hn = Controls.stepper({ label: () => T(STR.hn), min: 1, max: 3, value: st.hn, onChange: guard('hn', v => { st.hn = v; if (st.hl > v - 1) st.hl = v - 1; if (!ORBS[st.hl].includes(st.orb)) st.orb = ORBS[st.hl][0]; }) });
    ctl.hl = Controls.stepper({ label: () => T(STR.hl), min: 0, max: 2, value: st.hl, onChange: guard('hl', v => { st.hl = Math.min(v, st.hn - 1); st.orb = ORBS[st.hl][ORBS[st.hl].length > 1 ? (st.hl === 1 ? 2 : 0) : 0]; }) });
    ctl.orb = Controls.segmented({ label: () => T(STR.orb), value: st.orb, options: Object.keys(ONAME).map(k => ({ value: k, label: () => ONAME[k] })), onChange: guard('orb', v => { if (ORBS[st.hl].includes(v)) st.orb = v; }) });
    ctl.W = Controls.slider({ label: () => T(STR.W), min: 0, max: 3, step: 0.1, value: st.W, format: v => N(v, 1), onChange: guard('W', v => { st.W = Math.round(v * 10) / 10; }) });
    ctl.R = Controls.segmented({ label: () => T(STR.R), value: st.R, options: [0.99, 0.9].map(v => ({ value: v, label: () => N(v * 100, 0) + ' %' })), onChange: guard('R', v => { st.R = v; }) });
    ctl.three = Controls.toggle({ label: () => T(STR.three), value: st.three, onChange: guard('three', v => { st.three = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { box1: ['L', 'n'], box2: ['b', 'nx', 'ny', 'prob'], hatom: ['hn', 'hl', 'orb'], laser: ['W', 'R', 'three'] };
  function update() {
    const M = st.mode;
    if (st.hl > st.hn - 1) st.hl = st.hn - 1; if (!ORBS[st.hl].includes(st.orb)) st.orb = ORBS[st.hl][0];
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    // only the orbitals of the current l are offered
    [...ctl.orb.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = ORBS[st.hl].includes(Object.keys(ONAME)[i]) ? '' : 'none'; });
    let ro = '';
    if (M === 'box1') { see(`b:${st.L}:${st.n}`); ro = T(STR.roB).replace('{n}', st.n).replace('{E}', N(boxE(st.n, st.L), 2)).replace('{k}', st.n - 1).replace('{E1}', N(boxE(1, st.L), 2)); }
    else if (M === 'box2') { see(`q:${st.b}:${st.nx}:${st.ny}`); if (st.prob) see(`p:${st.b}:${st.nx}:${st.ny}`);
      ro = T(STR.roQ).replace('{nx}', st.nx).replace('{ny}', st.ny).replace('{a}', N(st.a, 0)).replace('{b}', N(st.b, st.b % 1 ? 1 : 0)).replace('{E}', N(box2E(st.nx, st.ny, st.a, st.b), 2)).replace('{kx}', st.nx - 1).replace('{ky}', st.ny - 1); }
    else if (M === 'hatom') { see(`h:${st.hn}:${st.hl}:${st.orb}`);
      ro = T(STR.roH).replace('{name}', st.hn + ONAME[st.orb]).replace('{n}', st.hn).replace('{E}', N(-13.6 / st.hn ** 2, 2)).replace('{rn}', st.hn - st.hl - 1).replace('{an}', st.hl).replace('{rmax}', N(rmax(st.hn, st.hl) * A0, 2)); }
    else { const r = getLaser(); see(`l:${st.three ? 3 : 2}:${st.R}:${st.W}`); const lasing = r.P > 0.01; if (lasing) see('las');
      ro = T(STR.roL).replace('{n2}', N(r.n2 * 100, 0)).replace('{n1}', N(r.n1 * 100, 0)).replace('{inv}', T(r.n2 > r.n1 ? STR.inv : STR.noinv)).replace('{P}', lasing ? N(r.P * 100, 0) + ' ' + T(STR.rel) : T(STR.off)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170');
    const M = st.mode;
    if (M === 'box1' || M === 'box2') {
      const lv = [];
      if (M === 'box1') { for (let n = 1; n <= 5; n++) lv.push({ E: boxE(n, st.L), lab: 'n = ' + n, cur: n === st.n }); s.txt(170, 13, T(STR.ladder), 9.5, 'middle', 'var(--muted)', 600); }
      else { for (let i = 1; i <= 3; i++) for (let j = 1; j <= 3; j++) lv.push({ E: box2E(i, j, st.a, st.b), lab: `(${i},${j})`, cur: i === st.nx && j === st.ny }); s.txt(170, 13, T(STR.lad2).replace('{a}', N(st.a, 0)).replace('{b}', N(st.b, st.b % 1 ? 1 : 0)), 9.5, 'middle', 'var(--muted)', 600); }
      const Emax = M === 'box1' ? Math.max(10, boxE(5, st.L)) : 7.6, Y = E => 150 - Math.min(E, Emax) / Emax * 125;
      s.el('line', { x1: 60, y1: 150, x2: 60, y2: 20, style: 'stroke:var(--muted)' });
      const tk = M === 'box1' ? (Emax > 40 ? [0, 20, 40, 60, 80, 100] : Emax > 15 ? [0, 5, 10, 15, 20, 25] : [0, 2, 4, 6, 8, 10]) : [0, 2, 4, 6];
      tk.filter(e => e <= Emax).forEach(e => s.txt(56, Y(e) + 3, String(e), 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      // group equal energies (degeneracy)
      const groups = []; lv.forEach(l => { const g = groups.find(g => Math.abs(g.E - l.E) < 1e-6); g ? g.items.push(l) : groups.push({ E: l.E, items: [l] }); });
      groups.forEach((g, gi) => { if (g.E > Emax) return; const y = Y(g.E), cur = g.items.some(i => i.cur);
        s.el('line', { x1: 70, y1: y, x2: 170, y2: y, style: `stroke:${cur ? '#b03a2e' : '#555'};stroke-width:${cur ? 2.4 : 1.2}` });
        s.txt(176 + (M === 'box2' ? gi % 3 : gi % 2) * (M === 'box2' ? 54 : 70), y + 3, g.items.map(i => i.lab).join(' ') + ' · ' + N(g.E, 2), 8, 'start', cur ? '#b03a2e' : 'var(--muted)', cur ? 700 : 500); });
    } else if (M === 'hatom') {
      s.txt(170, 13, T(STR.radial), 9.5, 'middle', 'var(--muted)', 600);
      const rM = 25, X = r => 34 + r / rM * 290, R = RAD[st.hn + ':' + st.hl];
      let pm = 0; for (let r = 0; r < rM; r += 0.05) pm = Math.max(pm, r * r * R(r) ** 2);
      s.el('line', { x1: 30, y1: 145, x2: 326, y2: 145, style: 'stroke:var(--muted)' });
      [0, 0.25, 0.5, 0.75, 1, 1.25].forEach(nm => { const r = nm / A0; if (r <= rM) s.txt(X(r), 157, N(nm, 2), 8, 'middle', 'var(--muted)', 500); }); s.txt(326, 168, 'r / nm', 8, 'end', 'var(--muted)', 600);
      if (st.hide) return;
      let d = ''; for (let r = 0; r <= rM; r += 0.05) d += (r ? 'L' : 'M') + X(r).toFixed(1) + ',' + (145 - r * r * R(r) ** 2 / pm * 115).toFixed(1);
      s.el('path', { d, style: 'fill:none;stroke:#8a3f8f;stroke-width:1.8' });
      const rm = rmax(st.hn, st.hl); s.el('line', { x1: X(rm), y1: 145, x2: X(rm), y2: 30, style: 'stroke:#8a3f8f;stroke-dasharray:3 3' });
    } else {
      s.txt(170, 13, T(STR.lasT), 9.5, 'middle', 'var(--muted)', 600);
      const r = getLaser(), rows = st.three ? [[r.n1, 0], [r.n2, 1], [0, 2]] : [[r.n1, 0], [r.n2, 1]];
      rows.forEach(([p, i]) => { const y = 140 - i * 45; s.txt(14, y + 4, T(STR.lev)[i], 8.5, 'start', 'var(--muted)', 600);
        s.el('rect', { x: 130, y: y - 8, width: 180, height: 16, style: 'fill:none;stroke:var(--muted)' });
        if (!st.hide) { s.el('rect', { x: 130, y: y - 8, width: 180 * p, height: 16, style: `fill:${i === 1 ? '#e08a2c' : i === 2 ? '#8a3f8f' : '#7a8794'}` }); s.txt(316, y + 4, N(p * 100, 0) + ' %', 8.5, 'start', 'var(--text)', 600); } });
    }
  }
  return {
    get state() { return st; }, getLaser,
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'L', 'n', 'a', 'b', 'nx', 'ny', 'prob', 'hn', 'hl', 'orb', 'W', 'R', 'three'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { box1: [V(0.1, 0.75, 1.55), V(0, 0.4, 0)], box2: [V(0.9, 1.0, 1.2), V(0, 0.3, 0)], hatom: [V(0.55, 0.85, 1.15), V(0, 0.42, 0)], laser: [V(0.35, 0.7, 1.3), V(0, 0.3, 0)] };
function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.box1[0], target: CAM.box1[1], fov: 34, minDistance: 0.4, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const groups = { box1: new THREE.Group(), box2: new THREE.Group(), hatom: new THREE.Group(), laser: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));
  const lineMat = c => new THREE.LineBasicMaterial({ color: c });
  /* box1 */
  const B1 = groups.box1, US = 1.0, Y0 = 0.4, AMP = 0.18;     // 1 nm = 1 unit
  const wallM = new THREE.MeshStandardMaterial({ color: 0x5a6470, roughness: 0.5 });
  const wl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.22), wallM), wr = wl.clone(); B1.add(wl, wr);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(1, 0.02, 0.22), new THREE.MeshStandardMaterial({ color: 0xd9dde2 })); B1.add(floor);
  const b1dyn = new THREE.Group(); B1.add(b1dyn);
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: 0x8a3f8f }), 60); B1.add(dots);
  let dotX = [];
  /* box2 */
  const B2 = groups.box2; let b2mesh = null;
  const frame2 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 0.001, 1)), lineMat(0x333333)); B2.add(frame2);
  /* hatom */
  const HA = groups.hatom; const nucleus = new THREE.Mesh(new THREE.SphereGeometry(0.012, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc8463a })); nucleus.position.y = 0.4; HA.add(nucleus);
  let cloud = null;
  const axes = new THREE.Group(); HA.add(axes); [[V(1, 0, 0), 'x'], [V(0, 0, 1), 'y'], [V(0, 1, 0), 'z']].forEach(([d]) => { axes.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([d.clone().multiplyScalar(-0.42).add(V(0, 0.4, 0)), d.clone().multiplyScalar(0.42).add(V(0, 0.4, 0))]), new THREE.LineBasicMaterial({ color: 0x999999, transparent: true, opacity: 0.6 }))); });
  const axL = [['x', V(0.45, 0.4, 0)], ['y', V(0, 0.4, 0.45)], ['z', V(0, 0.84, 0)]].map(([t, p]) => { const l = bench.label(p, { offset: V(0, 0.01, 0), fixed: true }); l.text = t; return l; });
  const lScale = bench.label(V(0, 0.4, 0), { offset: V(0, -0.47, 0) });
  /* laser */
  const LA = groups.laser;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf3b5b5, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })); rod.rotation.z = Math.PI / 2; rod.position.y = 0.3; LA.add(rod);
  const mirM = new THREE.MeshStandardMaterial({ color: 0xc8d2dc, metalness: 0.9, roughness: 0.1 });
  const m1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.015, 32), mirM); m1.rotation.z = Math.PI / 2; m1.position.set(-0.45, 0.3, 0); LA.add(m1);
  const m2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.015, 32), new THREE.MeshStandardMaterial({ color: 0xc8d2dc, metalness: 0.6, roughness: 0.1, transparent: true, opacity: 0.55 })); m2.rotation.z = Math.PI / 2; m2.position.set(0.45, 0.3, 0); LA.add(m2);
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.8, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x9fb8ff, emissiveIntensity: 0 })); lamp.rotation.z = Math.PI / 2; lamp.position.set(0, 0.42, -0.06); LA.add(lamp);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 16), new THREE.MeshBasicMaterial({ color: 0xff2a2a, transparent: true, opacity: 0.8 })); beam.rotation.z = Math.PI / 2; beam.position.set(0.76, 0.3, 0); LA.add(beam);
  [-0.4, 0.4].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.12), new THREE.MeshStandardMaterial({ color: 0x5a6470 })); s.position.set(x, 0.11, 0); LA.add(s); });
  const NAT = 120, rndA = seeded(7), atomPos = [...Array(NAT)].map(() => { const a = rndA() * 2 * Math.PI, r = Math.sqrt(rndA()) * 0.05; return V(-0.38 + rndA() * 0.76, 0.3 + r * Math.cos(a), r * Math.sin(a)); });
  const atoms = new THREE.InstancedMesh(new THREE.SphereGeometry(0.007, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff }), NAT); LA.add(atoms);
  atomPos.forEach((p, i) => { const m = new THREE.Matrix4().setPosition(p); atoms.setMatrixAt(i, m); });
  const NPH = 80, phots = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.009, 0.009), new THREE.MeshBasicMaterial({ color: 0xff1a1a }), NPH); phots.frustumCulled = false; LA.add(phots);
  const phState = [...Array(NPH)].map((_, i) => ({ x: -0.4 + (i * 0.37 % 0.8), dir: i % 2 ? 1 : -1, y: 0.3 + ((i * 0.61) % 1 - 0.5) * 0.08, z: ((i * 0.83) % 1 - 0.5) * 0.08 }));
  let nPh = 0;
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(groups).forEach(k => { groups[k].visible = k === M; });
    axL.forEach(l => l.show(M === 'hatom')); lScale.show(M === 'hatom');
    const k = JSON.stringify([M, st.L, st.n, st.b, st.nx, st.ny, st.prob, st.hn, st.hl, st.orb, st.W, st.R, st.three, st.hide]);
    if (k === k0) return; k0 = k;
    if (M === 'box1') {
      const L = st.L * US; wl.position.set(-L / 2 - 0.015, Y0 - 0.1, 0); wr.position.set(L / 2 + 0.015, Y0 - 0.1, 0); floor.scale.x = L; floor.position.set(0, Y0 - 0.41 + 0.01, 0);
      b1dyn.clear();
      const ps = [], pq = []; for (let i = 0; i <= 200; i++) { const x = i / 200, s = Math.sin(st.n * Math.PI * x); ps.push(V((x - 0.5) * L, Y0 + AMP * s, 0.05)); pq.push(V((x - 0.5) * L, Y0 - 0.25 + AMP * 0.9 * s * s, -0.05)); }
      if (!st.hide) {
        const g = new THREE.BufferGeometry().setFromPoints(ps); const cols = []; ps.forEach(p => { const c = new THREE.Color(p.y >= Y0 ? 0x2c63b8 : 0xc44832); cols.push(c.r, c.g, c.b); }); g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
        b1dyn.add(new THREE.Line(g, new THREE.LineBasicMaterial({ vertexColors: true })));
        const shape = new THREE.Shape(); shape.moveTo(pq[0].x, 0); pq.forEach(p => shape.lineTo(p.x, p.y - (Y0 - 0.25))); shape.lineTo(pq[pq.length - 1].x, 0);
        const fill = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: 0x8a3f8f, transparent: true, opacity: 0.35, side: THREE.DoubleSide })); fill.position.set(0, Y0 - 0.25, -0.05); b1dyn.add(fill);
      }
      [Y0, Y0 - 0.25].forEach(y => b1dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(-L / 2, y, 0), V(L / 2, y, 0)]), new THREE.LineBasicMaterial({ color: 0xaaaaaa }))));
      dotX = []; const rnd = seeded(st.n * 101 + Math.round(st.L * 10));
      for (let i = 0; i < 60; i++) { let x; do { x = rnd(); } while (rnd() > Math.sin(st.n * Math.PI * x) ** 2); dotX.push(x); }
      dots.visible = !st.hide; dotX.forEach((x, i) => { dots.setMatrixAt(i, new THREE.Matrix4().setPosition((x - 0.5) * L, Y0 - 0.39, (i % 7 - 3) * 0.02)); }); dots.instanceMatrix.needsUpdate = true;
    } else if (M === 'box2') {
      if (b2mesh) { B2.remove(b2mesh); b2mesh.geometry.dispose(); }
      const a = st.a * 0.8, b = st.b * 0.8, nx = 60, ny = Math.round(60 * st.b / st.a), pos = [], col = [], idx = [];
      frame2.scale.set(a, 1, b); frame2.position.y = 0.3;
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; let p = Math.sin(st.nx * Math.PI * u) * Math.sin(st.ny * Math.PI * v); if (st.hide) p = 0; const h = st.prob ? p * p : p;
        pos.push((u - 0.5) * a, 0.3 + h * 0.18, (v - 0.5) * b); const c = new THREE.Color(st.prob ? 0x8a3f8f : p >= 0 ? 0x2c63b8 : 0xc44832).lerp(new THREE.Color(0xffffff), 1 - Math.min(1, Math.abs(h) * 1.2 + 0.15)); col.push(c.r, c.g, c.b); }
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const q = j * (nx + 1) + i; idx.push(q, q + nx + 1, q + 1, q + 1, q + nx + 1, q + nx + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      b2mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.6 })); B2.add(b2mesh);
    } else if (M === 'hatom') {
      if (cloud) { HA.remove(cloud); cloud.geometry.dispose(); }
      const R = RAD[st.hn + ':' + st.hl], A = ANG[st.orb], rLim = st.hn === 1 ? 6 : st.hn === 2 ? 14 : 26, S = 0.4 / rLim;
      let pm = 0; for (let i = 0; i < 4000; i++) { const r = Math.random() * rLim; pm = Math.max(pm, R(r) ** 2); }
      pm *= 1.05; const rnd = seeded(st.hn * 1000 + st.hl * 100 + Object.keys(ANG).indexOf(st.orb)), pos = [], col = []; let tries = 0;
      while (pos.length < 6000 * 3 && tries < 3e6) { tries++; const x = (rnd() * 2 - 1) * rLim, y = (rnd() * 2 - 1) * rLim, z = (rnd() * 2 - 1) * rLim, r = Math.hypot(x, y, z); if (r > rLim || r < 1e-6) continue;
        const psi = R(r) * A(x, y, z, r); if (rnd() * pm > psi * psi) continue; pos.push(x * S, 0.4 + z * S, y * S); const c = new THREE.Color(psi >= 0 ? 0xd0533e : 0x3a73c4); col.push(c.r, c.g, c.b); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      cloud = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.011, vertexColors: true, transparent: true, opacity: 0.8, depthWrite: false })); cloud.visible = !st.hide; HA.add(cloud);
      lScale.text = '↔ ' + N(2 * rLim * A0, 1) + ' nm';
    } else {
      const r = flat.getLaser(); const excited = Math.round(r.n2 * NAT); const cE = new THREE.Color(0xff9a2c), cG = new THREE.Color(0x8a96a3);
      for (let i = 0; i < NAT; i++) atoms.setColorAt(i, i < excited ? cE : cG); atoms.instanceColor.needsUpdate = true;
      nPh = Math.min(NPH, Math.round(Math.sqrt(r.P) * 40)); phots.count = nPh;
      beam.visible = r.P > 0.01; beam.material.opacity = Math.min(0.9, 0.25 + r.P * 2);
      lamp.material.emissiveIntensity = Math.min(2, st.W * 0.7);
      rod.material.color.setHex(st.three ? 0xf3b5b5 : 0xd8d8f0);
    }
  }
  const m4 = new THREE.Matrix4();
  bench.onFrame(dt => {
    if (groups.laser.visible) { for (let i = 0; i < nPh; i++) { const p = phState[i]; p.x += p.dir * 0.012; if (p.x > 0.43) { p.x = 0.43; p.dir = -1; } if (p.x < -0.43) { p.x = -0.43; p.dir = 1; } m4.setPosition(p.x, p.y, p.z); phots.setMatrixAt(i, m4); } phots.instanceMatrix.needsUpdate = true; }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.qbox3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'hatom' ? STR.schemH : st.mode === 'laser' ? STR.schemL : STR.schem, STR.hint);
