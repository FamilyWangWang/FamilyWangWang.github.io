/* Elektrik – Felder messen / 场的测量 / measuring fields (ES module).
   mode 'coil': a long coil (length l, N turns) lies with its axis east–west; a compass sits in its middle. Earth's
       horizontal field B_h = 20 µT points north. Coil field B = μ₀ N I / l (east or west, 'rev' reverses the current);
       the needle turns by φ with tan φ = B / B_h. I = 0 … 100 mA in 1 mA steps, N = 100/200/300, l = 15/30/45 cm.
   mode 'pot': two point charges of 1 nC at x = ∓4 cm ('pn': +Q and −Q, 'pp': +Q and +Q, 'p': only +Q at x = −4 cm)
       in air (k = 8.99·10⁹ N m²/C²). The electric potential φ = Σ kq/r is shown as a landscape (height ∝ φ, clipped)
       with equipotential lines every 50 V and field lines on the floor. A probe at (px | py) in cm reads φ and |E|.
   apply(cfg) keys: mode, I, N, l, rev, cfg, px, py, land, lines, hide, reset, locked
   seen: 'c:<N>:<l>:<I>' (+ 'r:<N>:<l>:<I>' when reversed) · 'P:<cfg>:<px>:<py>' · 's:<cfg>' (landscape on)
   Registers window.Sims.fields3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  I: L3('Stromstärke I in mA', '电流 I（mA）', 'Current I in mA'), N: L3('Windungszahl N', '匝数 N', 'Number of turns N'), l: L3('Spulenlänge l', '线圈长度 l', 'Coil length l'),
  rev: L3('Strom umpolen', '电流反向', 'Reverse the current'),
  cfg: L3('Ladungen', '电荷', 'Charges'), cP: L3('nur +Q', '只有 +Q', 'only +Q'), cPN: L3('+Q und −Q', '+Q 和 −Q', '+Q and −Q'), cPP: L3('+Q und +Q', '+Q 和 +Q', '+Q and +Q'),
  px: L3('Sonde x in cm', '探针 x（cm）', 'Probe x in cm'), py: L3('Sonde y in cm', '探针 y（cm）', 'Probe y in cm'),
  land: L3('Potentialgebirge', '电势“地形”', 'Potential landscape'), lines: L3('Feldlinien', '电场线', 'Field lines'),
  roC: L3('B_Spule = μ₀·N·I/l = {B} µT · B_h = 20 µT · tan φ = B_Spule/B_h → φ = {phi}°', 'B_线圈 = μ₀·N·I/l = {B} µT · B_h = 20 µT · tan φ = B_线圈/B_h → φ = {phi}°', 'B_coil = μ₀·N·I/l = {B} µT · B_h = 20 µT · tan φ = B_coil/B_h → φ = {phi}°'),
  roP: L3('Sonde bei ({x} cm | {y} cm): Potential φ = {phi} V · Feldstärke |E| = {E} kV/m', '探针位于（{x} cm | {y} cm）：电势 φ = {phi} V · 场强 |E| = {E} kV/m', 'Probe at ({x} cm | {y} cm): potential φ = {phi} V · field strength |E| = {E} kV/m'),
  onQ: L3('Die Sonde sitzt auf einer Ladung – dort ist φ nicht definiert.', '探针正好在电荷上——那里的电势没有定义。', 'The probe sits on a charge – φ is not defined there.'),
  north: L3('Nord', '北', 'North'), east: L3('Ost', '东', 'East'), west: L3('West', '西', 'West'),
  vec: L3('Draufsicht: Magnetfelder am Kompass', '俯视图：罗盘处的磁场', 'Top view: magnetic fields at the compass'),
  bh: L3('B_h (Erde)', 'B_h（地球）', 'B_h (Earth)'), bc: L3('B_Spule', 'B_线圈', 'B_coil'), res: L3('Summe', '合场', 'sum'),
  prof: L3('Potential φ längs der x-Achse (y = 0)', '沿 x 轴（y = 0）的电势 φ', 'Potential φ along the x axis (y = 0)'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schemC: L3('Vektoren', '矢量图', 'Vectors'), schemP: L3('Potentialverlauf', '电势分布', 'Potential profile')
};
const MU0 = 4e-7 * Math.PI, BH = 20e-6, K = 8.99e9, Q = 1e-9, XQ = 0.04;
export function coilField(N, l, ImA, rev) { const B = MU0 * N * (ImA / 1000) / l * (rev ? -1 : 1); return { B, phi: Math.atan2(B, BH) * 180 / Math.PI }; }
export const CHARGES = { p: [[-XQ, 1]], pn: [[-XQ, 1], [XQ, -1]], pp: [[-XQ, 1], [XQ, 1]] };
export function potAt(cfg, x, y) {      // x, y in m → { phi (V), Ex, Ey (V/m) } or null on a charge
  let phi = 0, Ex = 0, Ey = 0;
  for (const [qx, s] of CHARGES[cfg]) { const dx = x - qx, dy = y, r = Math.hypot(dx, dy); if (r < 0.004) return null; phi += K * s * Q / r; const e = K * s * Q / (r * r * r); Ex += e * dx; Ey += e * dy; }
  return { phi, Ex, Ey };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'coil', I: 0, N: 100, l: 0.3, rev: false, cfg: 'pn', px: 0, py: 4, land: true, lines: true, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    ctl.I = Controls.slider({ label: () => T(STR.I), min: 0, max: 100, step: 1, value: st.I, format: v => N(v, 0), onChange: guard('I', v => { st.I = Math.round(v); }) });
    ctl.N = Controls.segmented({ label: () => T(STR.N), value: st.N, options: [100, 200, 300].map(v => ({ value: v, label: () => String(v) })), onChange: guard('N', v => { st.N = v; }) });
    ctl.l = Controls.segmented({ label: () => T(STR.l), value: st.l, options: [0.15, 0.3, 0.45].map(v => ({ value: v, label: () => N(v * 100, 0) + ' cm' })), onChange: guard('l', v => { st.l = v; }) });
    ctl.rev = Controls.toggle({ label: () => T(STR.rev), value: st.rev, onChange: guard('rev', v => { st.rev = v; }) });
    ctl.cfg = Controls.segmented({ label: () => T(STR.cfg), value: st.cfg, options: [['p', STR.cP], ['pn', STR.cPN], ['pp', STR.cPP]].map(([v, l]) => ({ value: v, label: () => T(l) })), onChange: guard('cfg', v => { st.cfg = v; }) });
    ctl.px = Controls.slider({ label: () => T(STR.px), min: -10, max: 10, step: 1, value: st.px, format: v => N(v, 0), onChange: guard('px', v => { st.px = Math.round(v); }) });
    ctl.py = Controls.slider({ label: () => T(STR.py), min: -8, max: 8, step: 1, value: st.py, format: v => N(v, 0), onChange: guard('py', v => { st.py = Math.round(v); }) });
    ctl.land = Controls.toggle({ label: () => T(STR.land), value: st.land, onChange: guard('land', v => { st.land = v; }) });
    ctl.lines = Controls.toggle({ label: () => T(STR.lines), value: st.lines, onChange: guard('lines', v => { st.lines = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...['I', 'N', 'l', 'rev', 'cfg', 'px', 'py', 'land', 'lines'].map(k => ctl[k].el), readout);
  }
  function update() {
    const M = st.mode, C = M === 'coil';
    ['I', 'N', 'l', 'rev'].forEach(k => { ctl[k].el.style.display = C && !locked(k) ? '' : 'none'; });
    ['cfg', 'px', 'py', 'land', 'lines'].forEach(k => { ctl[k].el.style.display = !C && !locked(k) ? '' : 'none'; });
    ['I', 'N', 'l', 'rev', 'cfg', 'px', 'py', 'land', 'lines'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (C) {
      const r = coilField(st.N, st.l, st.I, st.rev); see(`c:${st.N}:${st.l}:${st.I}`); if (st.rev && st.I > 0) see(`r:${st.N}:${st.l}:${st.I}`);
      ro = T(STR.roC).replace('{B}', N(Math.abs(r.B) * 1e6, 1)).replace('{phi}', N(Math.abs(r.phi), 1));
    } else {
      see(`P:${st.cfg}:${st.px}:${st.py}`); if (st.land) see(`s:${st.cfg}`);
      const p = potAt(st.cfg, st.px / 100, st.py / 100);
      ro = p ? T(STR.roP).replace('{x}', N(st.px, 0)).replace('{y}', N(st.py, 0)).replace('{phi}', N(Math.round(p.phi), 0)).replace('{E}', N(Math.hypot(p.Ex, p.Ey) / 1000, 1)) : T(STR.onQ);
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function arrowS(s, x1, y1, x2, y2, col, w = 2.2) {
    const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
    s.el('line', { x1, y1, x2, y2, style: `stroke:${col};stroke-width:${w}` });
    s.el('polygon', { points: [[x2, y2], [x2 - 8 * Math.cos(a - 0.4), y2 - 8 * Math.sin(a - 0.4)], [x2 - 8 * Math.cos(a + 0.4), y2 - 8 * Math.sin(a + 0.4)]].map(p => p.join(',')).join(' '), style: `fill:${col}` });
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170');
    if (st.mode === 'coil') {
      s.txt(170, 14, T(STR.vec), 9.5, 'middle', 'var(--muted)', 600);
      const ox = 170, oy = 140, sc = st.hide ? 4 : Math.min(4, 100 / Math.max(1e-9, Math.abs(coilField(st.N, st.l, st.I, st.rev).B) * 1e6));   // 4 px/µT, smaller if B_Spule > 25 µT (keeps φ true)
      s.txt(ox - 112, oy + 4, T(STR.west), 8.5, 'middle', 'var(--muted)', 500); s.txt(ox + 112, oy + 4, T(STR.east), 8.5, 'middle', 'var(--muted)', 500);
      arrowS(s, ox, oy, ox, oy - BH * 1e6 * sc, '#2f8a3a'); s.txt(ox - 4, oy - BH * 1e6 * sc - 4, T(STR.bh), 8.5, 'end', '#2f8a3a', 700);
      if (st.hide) return;
      const r = coilField(st.N, st.l, st.I, st.rev), bx = r.B * 1e6 * sc;
      if (Math.abs(bx) >= 2) { arrowS(s, ox, oy, ox + bx, oy, '#c44832'); s.txt(ox + bx, oy + 14, T(STR.bc), 8.5, 'middle', '#c44832', 700); }
      const rx = ox + bx, ry = oy - BH * 1e6 * sc; arrowS(s, ox, oy, rx, ry, '#2c3e66', 1.6);
      if (Math.abs(bx) >= 2) { s.el('line', { x1: ox, y1: ry, x2: rx, y2: ry, style: 'stroke:#c44832;stroke-dasharray:3 3' }); s.el('line', { x1: rx, y1: oy, x2: rx, y2: ry, style: 'stroke:#2f8a3a;stroke-dasharray:3 3' }); }
      s.txt(ox + (bx >= 0 ? 8 : -8), oy - 50, `φ = ${N(Math.abs(r.phi), 1)}°`, 9, bx >= 0 ? 'start' : 'end', 'var(--text)', 700);
    } else {
      s.txt(170, 14, T(STR.prof), 9.5, 'middle', 'var(--muted)', 600);
      const X = x => 30 + (x + 10) / 20 * 290, Y = p => 90 - Math.max(-600, Math.min(600, p)) / 600 * 60;
      s.el('line', { x1: 30, y1: 90, x2: 320, y2: 90, style: 'stroke:var(--muted)' });
      [-10, -4, 0, 4, 10].forEach(x => s.txt(X(x), 162, N(x, 0).replace('-', '−'), 8, 'middle', 'var(--muted)', 500)); s.txt(320, 150, 'x / cm', 8, 'end', 'var(--muted)', 500);
      [600, 0, -600].forEach(p => s.txt(26, Y(p) + 3, N(p, 0).replace('-', '−'), 8, 'end', 'var(--muted)', 500)); s.txt(30, 24, 'φ / V', 8, 'start', 'var(--muted)', 500);
      if (st.hide) return;
      let d = '', up = false;
      for (let i = 0; i <= 400; i++) { const x = -10 + i * 20 / 400, p = potAt(st.cfg, x / 100, 0); if (!p || Math.abs(p.phi) > 600) { up = false; continue; } d += (up ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(p.phi).toFixed(1); up = true; }
      s.el('path', { d, style: 'fill:none;stroke:#b07c14;stroke-width:1.8' });
      if (st.py === 0) { const p = potAt(st.cfg, st.px / 100, 0); if (p && Math.abs(p.phi) <= 600) s.el('circle', { cx: X(st.px), cy: Y(p.phi), r: 3.5, style: 'fill:#2c3e66' }); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'I', 'N', 'l', 'rev', 'cfg', 'px', 'py', 'land', 'lines'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { coil: [V(0.3, 1.15, 0.95), V(0, 0.2, 0)], pot: [V(0, 1.6, 1.95), V(0, 0.18, -0.05)] };
const CM = 0.08;                                    // pot: 1 cm = 0.08 units
function contourSegs(f, n, lo, hi, level) {        // marching squares on an n×n grid over [lo,hi]²
  const h = (hi - lo) / (n - 1), segs = [];
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
    const v = [f[j * n + i], f[j * n + i + 1], f[(j + 1) * n + i + 1], f[(j + 1) * n + i]];
    if (v.some(x => !isFinite(x))) continue;
    const P = [[lo + i * h, lo + j * h], [lo + (i + 1) * h, lo + j * h], [lo + (i + 1) * h, lo + (j + 1) * h], [lo + i * h, lo + (j + 1) * h]], cut = [];
    for (let e = 0; e < 4; e++) { const a = v[e], b = v[(e + 1) % 4]; if ((a < level) !== (b < level)) { const t = (level - a) / (b - a); cut.push([P[e][0] + t * (P[(e + 1) % 4][0] - P[e][0]), P[e][1] + t * (P[(e + 1) % 4][1] - P[e][1])]); } }
    if (cut.length === 2) segs.push(cut); else if (cut.length === 4) segs.push([cut[0], cut[1]], [cut[2], cut[3]]);
  }
  return segs;
}
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.coil[0], target: CAM.coil[1], fov: 34, minDistance: 0.6, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  /* coil */
  const cg = new THREE.Group(); scene.add(cg);
  const CY = 0.28, CR = 0.16;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(CR * 0.97, CR * 0.97, 1, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xe9eef2, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
  tube.rotation.z = Math.PI / 2; tube.position.y = CY; cg.add(tube);
  let wind = null; const copper = new THREE.MeshStandardMaterial({ color: 0xb8692e, metalness: 0.6, roughness: 0.35 });
  [-1, 1].forEach(sd => { const f = new THREE.Mesh(new THREE.BoxGeometry(0.03, CY - CR + 0.01, 0.2), new THREE.MeshStandardMaterial({ color: 0x8a6a48 })); f.position.set(sd * 0.25, (CY - CR) / 2, 0); cg.add(f); });
  const table = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, CY - 0.03, 12), new THREE.MeshStandardMaterial({ color: 0x9aa2aa })); table.position.y = (CY - 0.03) / 2; cg.add(table);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.012, 48), new THREE.MeshStandardMaterial({ color: 0xf4f1e8 })); dial.position.y = CY - 0.03; cg.add(dial);
  const needle = new THREE.Group(); needle.position.y = CY - 0.018; cg.add(needle);
  const nN = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.075, 4), new THREE.MeshStandardMaterial({ color: 0xc0302a })); nN.rotation.x = -Math.PI / 2; nN.position.z = -0.0375; needle.add(nN);
  const nS = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.075, 4), new THREE.MeshStandardMaterial({ color: 0x9aa4ae })); nS.rotation.x = Math.PI / 2; nS.position.z = 0.0375; needle.add(nS);
  const northA = new THREE.ArrowHelper(V(0, 0, -1), V(-0.55, 0.005, 0.25), 0.35, 0x2f8a3a, 0.06, 0.035); cg.add(northA);
  const lN = bench.label(V(-0.55, 0.02, -0.12), { offset: V(0, 0.03, 0) });
  const psu = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.14), new THREE.MeshStandardMaterial({ color: 0x3a4048 })); psu.position.set(0.5, 0.06, -0.2); cg.add(psu);
  const lI = bench.label(V(0.5, 0.13, -0.2), { offset: V(0, 0.04, 0) });
  const bArrow = new THREE.ArrowHelper(V(1, 0, 0), V(0, CY + 0.06, 0), 0.2, 0xc44832, 0.05, 0.03); cg.add(bArrow);
  let wk = '', phiNow = 0;
  /* pot */
  const pg = new THREE.Group(); scene.add(pg);
  const BASE = 0.42, HS = 0.28 / 450, CLIP = 0.32;
  const plate = new THREE.Mesh(new THREE.BoxGeometry(20 * CM, 0.012, 16 * CM), new THREE.MeshStandardMaterial({ color: 0xf2efe6 })); plate.position.y = 0.006; pg.add(plate);
  const pdyn = new THREE.Group(); pg.add(pdyn);
  const probe = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshStandardMaterial({ color: 0x2c3e66 })); pg.add(probe);
  const probeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1, 8), new THREE.MeshBasicMaterial({ color: 0x2c3e66 })); pg.add(probeStem);
  const lP = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) });
  let pk = '', mode0 = '';
  const potCol = p => { const c = new THREE.Color(), t = Math.max(-1, Math.min(1, p / 450)); if (t >= 0) c.setRGB(1, 1 - 0.65 * t, 1 - 0.75 * t); else c.setRGB(1 + 0.7 * t, 1 + 0.45 * t, 1); return c; };
  const hOf = p => Math.max(-CLIP, Math.min(CLIP, p * HS));
  function buildPot(st) {
    pdyn.clear();
    const n = 121, lo = -10, hi = 10, f = new Float64Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = lo + (hi - lo) * i / (n - 1), y = lo + (hi - lo) * j / (n - 1), p = potAt(st.cfg, x / 100, y / 100); f[j * n + i] = p ? p.phi : NaN; }
    const yIn = y => Math.abs(y) <= 8;
    // charges
    CHARGES[st.cfg].forEach(([qx, s]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 14), new THREE.MeshStandardMaterial({ color: s > 0 ? 0xc44832 : 0x2c63b8 })); b.position.set(qx * 100 * CM, 0.03, 0); pdyn.add(b); });
    // landscape
    if (st.land) {
      const m = 81, pos = [], col = [], idx = [];
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const x = -10 + 20 * i / (m - 1), y = -8 + 16 * j / (m - 1), p = potAt(st.cfg, x / 100, y / 100), ph = p ? p.phi : (CHARGES[st.cfg].find(c => Math.abs(c[0] * 100 - x) < 1)?.[1] || 1) * 1e5; pos.push(x * CM, BASE + hOf(ph), -y * CM); const c = potCol(ph); col.push(c.r, c.g, c.b); }
      for (let j = 0; j < m - 1; j++) for (let i = 0; i < m - 1; i++) { const a = j * m + i; idx.push(a, a + 1, a + m, a + 1, a + m + 1, a + m); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      pdyn.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })));
    }
    // equipotential lines on the floor (and on the landscape)
    const lm = new THREE.LineBasicMaterial({ color: 0x6b4a18 }), lm0 = new THREE.LineBasicMaterial({ color: 0x111111 });
    for (let lev = -400; lev <= 400; lev += 50) {
      const segs = contourSegs(f, n, lo, hi, lev).filter(sg => yIn(sg[0][1]) && yIn(sg[1][1])); if (!segs.length) continue;
      const fl = [], sl = []; segs.forEach(([a, b]) => { fl.push(a[0] * CM, 0.014, -a[1] * CM, b[0] * CM, 0.014, -b[1] * CM); sl.push(a[0] * CM, BASE + hOf(lev) + 0.002, -a[1] * CM, b[0] * CM, BASE + hOf(lev) + 0.002, -b[1] * CM); });
      const gf = new THREE.BufferGeometry(); gf.setAttribute('position', new THREE.Float32BufferAttribute(fl, 3)); pdyn.add(new THREE.LineSegments(gf, lev === 0 ? lm0 : lm));
      if (st.land && Math.abs(lev * HS) < CLIP) { const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.Float32BufferAttribute(sl, 3)); pdyn.add(new THREE.LineSegments(gs, lm)); }
    }
    // field lines on the floor
    if (st.lines) {
      const fm = new THREE.LineBasicMaterial({ color: 0x2f6fae, transparent: true, opacity: 0.75 });
      CHARGES[st.cfg].filter(c => c[1] > 0).forEach(([qx]) => { for (let k = 0; k < 16; k++) {
        const a = (k + 0.5) / 16 * 2 * Math.PI; let x = qx * 100 + 0.5 * Math.cos(a), y = 0.5 * Math.sin(a); const pts = [V(x * CM, 0.016, -y * CM)];
        for (let n2 = 0; n2 < 800; n2++) {
          const e1 = potAt(st.cfg, x / 100, y / 100); if (!e1) break; let L = Math.hypot(e1.Ex, e1.Ey); const xm = x + 0.05 * e1.Ex / L, ym = y + 0.05 * e1.Ey / L;
          const e2 = potAt(st.cfg, xm / 100, ym / 100); if (!e2) break; L = Math.hypot(e2.Ex, e2.Ey); x += 0.1 * e2.Ex / L; y += 0.1 * e2.Ey / L;
          if (Math.abs(x) > 10 || Math.abs(y) > 8) break; pts.push(V(x * CM, 0.016, -y * CM));
          if (CHARGES[st.cfg].some(c => c[1] < 0 && Math.hypot(x - c[0] * 100, y) < 0.4)) break;
        }
        pdyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), fm));
      } });
    }
  }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    cg.visible = M === 'coil'; pg.visible = M === 'pot';
    lN.show(M === 'coil'); lI.show(M === 'coil'); lP.show(M === 'pot' && !st.hide);
    lN.text = T(STR.north);
    if (M === 'coil') {
      const k = st.N + '|' + st.l;
      if (k !== wk) { wk = k; if (wind) cg.remove(wind);
        const turns = Math.round(st.N / 20), len = st.l * 1.6, pts = [];
        for (let i = 0; i <= turns * 24; i++) { const t = i / 24, a = t * 2 * Math.PI; pts.push(V(-len / 2 + len * t / turns, CY + CR * Math.cos(a), CR * Math.sin(a))); }
        wind = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, 0.006, 6, false), copper); cg.add(wind);
        tube.scale.y = len + 0.04; }
      const r = coilField(st.N, st.l, st.I, st.rev); phiNow = st.hide ? 0 : r.phi;
      lI.text = `I = ${N(st.I, 0)} mA`;
      bArrow.visible = !st.hide && st.I > 0; if (bArrow.visible) { bArrow.setDirection(V(r.B > 0 ? 1 : -1, 0, 0)); bArrow.setLength(Math.min(0.3, 0.06 + Math.abs(r.B) * 1e6 * 0.004), 0.05, 0.03); }
      needle.visible = !st.hide;
    } else {
      const k = JSON.stringify([st.cfg, st.land, st.lines]);
      if (k !== pk) { pk = k; buildPot(st); }
      const p = potAt(st.cfg, st.px / 100, st.py / 100), ph = p ? p.phi : 0, y = st.land ? BASE + hOf(ph) : 0.03;
      probe.position.set(st.px * CM, y + 0.018, -st.py * CM); probeStem.visible = st.land; probeStem.scale.y = Math.max(0.001, y); probeStem.position.set(st.px * CM, y / 2, -st.py * CM);
      lP.retarget(probe.position.clone()); lP.text = p ? `φ = ${N(Math.round(ph), 0)} V` : '—';
    }
  }
  bench.onFrame(() => { if (cg.visible) needle.rotation.y += (-phiNow * Math.PI / 180 - needle.rotation.y) * 0.08; });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.fields3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'coil' ? STR.schemC : STR.schemP, STR.hint);
