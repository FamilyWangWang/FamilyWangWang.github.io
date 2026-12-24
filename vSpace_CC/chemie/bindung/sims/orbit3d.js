/* Atombau – Orbitale, Elektronenkonfiguration, Ionisierungsenergien / 原子轨道、电子排布、逐级电离能 / orbitals, electron configuration, ionisation energies (ES module).
   mode 'shape': hydrogen-like orbital (1s, 2s, 2p, 3s, 3p, 3d_z², 3d_xz) as a cloud of points sampled from |ψ|²
       (exact hydrogen wave functions, lengths in Bohr radii a₀); colour = sign of ψ (blue +, orange −).
       cut: show only a thin slice through the nucleus (the x–z plane) to reveal the nodes.
       Nodes: radial n − l − 1, angular (planes or cones) l.
   mode 'config': electron configuration of the element with atomic number Z (1 … 36) in an energy ladder
       (order 1s 2s 2p 3s 3p 4s 3d 4p; Pauli: max. 2 electrons with opposite spin per box; Hund: boxes of a subshell are filled
       singly first, with parallel spins). Exceptions shown as measured: Cr (Z = 24) [Ar] 3d⁵ 4s¹, Cu (Z = 29) [Ar] 3d¹⁰ 4s¹.
   mode 'ie': successive ionisation energies I₁ … I₆ (kJ/mol, rounded literature values) of Li, Be, Na, Mg, Al, Si, P as 3D columns
       (height ∝ log₁₀ I). The big jump shows how many valence electrons the atom has.
   apply(cfg) keys: mode, orb, cut, Z, el, hide, reset, locked (any of 'orb', 'cut', 'Z', 'el')
   seen: 'o:<orb>' · 'cut:<orb>' · 'Z:<Z>' · 'el:<el>'. Registers window.Sims.orbit3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { sprite, rod } from '../../../mathe/vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  orb: L3('Orbital', '轨道', 'Orbital'), cut: L3('Schnitt durch den Kern', '过原子核的截面', 'Slice through the nucleus'),
  Z: L3('Ordnungszahl Z', '原子序数 Z', 'Atomic number Z'), el: L3('Element', '元素', 'Element'),
  roS: L3('{o}: n = {n}, l = {l} · Knoten: {r} kugelförmig (radial), {a} {at}', '{o}：n = {n}，l = {l} · 节面：{r} 个球形（径向），{a} 个{at}', '{o}: n = {n}, l = {l} · nodes: {r} spherical (radial), {a} {at}'),
  aPl: L3('Knotenebene(n)', '节平面', 'nodal plane(s)'), aCone: L3('Knotenkegel', '节锥面', 'nodal cones'),
  roC: L3('{s} (Z = {z}): {c}', '{s}（Z = {z}）：{c}', '{s} (Z = {z}): {c}'), unp: L3(' · ungepaarte Elektronen: {u}', ' · 未成对电子：{u} 个', ' · unpaired electrons: {u}'),
  exc: L3(' · Ausnahme: halb bzw. ganz gefüllte d-Unterschale ist besonders stabil', ' · 例外：半充满或全充满的 d 亚层特别稳定', ' · exception: a half-filled or full d subshell is especially stable'),
  roI: L3('{s}: ', '{s}：', '{s}: '), jump: L3(' · größter Sprung zwischen I{a} und I{b} (Faktor {f})', ' · 最大跃升在 I{a} 和 I{b} 之间（{f} 倍）', ' · largest jump between I{a} and I{b} (factor {f})'),
  skS: L3('Radiale Aufenthaltswahrscheinlichkeit r² R(r)²', '径向概率分布 r² R(r)²', 'Radial probability r² R(r)²'), skC: L3('Kästchenschreibweise', '轨道表示式', 'Box notation'),
  skI: L3('Ionisierungsenergien (logarithmische Skala)', '逐级电离能（对数坐标）', 'Ionisation energies (log scale)'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
/* ---- hydrogen orbitals ---- */
const SQ = Math.sqrt, EX = Math.exp;
const RAD = {
  '10': r => 2 * EX(-r), '20': r => (2 - r) * EX(-r / 2) / (2 * SQ(2)), '21': r => r * EX(-r / 2) / (2 * SQ(6)),
  '30': r => 2 * (27 - 18 * r + 2 * r * r) * EX(-r / 3) / (81 * SQ(3)), '31': r => 8 * (r - r * r / 6) * EX(-r / 3) / (27 * SQ(6)), '32': r => 4 * r * r * EX(-r / 3) / (81 * SQ(30))
};
export const ORB = {
  '1s': { n: 1, l: 0, ang: () => 1, box: 5, label: '1s' }, '2s': { n: 2, l: 0, ang: () => 1, box: 13, label: '2s' },
  '2p': { n: 2, l: 1, ang: (x, y, z, r) => z / r, box: 12, label: '2p_z' }, '3s': { n: 3, l: 0, ang: () => 1, box: 22, label: '3s' },
  '3p': { n: 3, l: 1, ang: (x, y, z, r) => z / r, box: 22, label: '3p_z' },
  '3dz2': { n: 3, l: 2, ang: (x, y, z, r) => (3 * z * z - r * r) / (r * r), box: 20, label: '3d_z²' }, '3dxz': { n: 3, l: 2, ang: (x, y, z, r) => x * z / (r * r), box: 18, label: '3d_xz' }
};
const ORB_KEYS = Object.keys(ORB);
export const psi = (o, x, y, z) => { const O = ORB[o], r = Math.hypot(x, y, z) || 1e-9; return RAD['' + O.n + O.l](r) * O.ang(x, y, z, r); };
function sample(o, slice, N = 8000) {   // slice: only points with |y| < 3 % of the box (the x–z plane)
  const O = ORB[o], B = O.box, ry = () => slice ? (Math.random() * 2 - 1) * B * 0.03 : (Math.random() * 2 - 1) * B; let max = 0;
  for (let i = 0; i < 40000; i++) { const p = psi(o, (Math.random() * 2 - 1) * B, ry(), (Math.random() * 2 - 1) * B); max = Math.max(max, p * p); }
  const pts = []; let guard = 0;
  while (pts.length < N && guard++ < 4e6) { const x = (Math.random() * 2 - 1) * B, y = ry(), z = (Math.random() * 2 - 1) * B, p = psi(o, x, y, z); if (Math.random() * max * 0.35 < p * p) pts.push([x, y, z, Math.sign(p)]); }
  return pts;
}
/* ---- electron configuration ---- */
const SUBS = [['1s', 1], ['2s', 1], ['2p', 3], ['3s', 1], ['3p', 3], ['4s', 1], ['3d', 5], ['4p', 3]];
const SYM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'];
export function config(Z) {
  const fill = SUBS.map(() => 0); let left = Z;
  for (let i = 0; i < SUBS.length && left > 0; i++) { const c = Math.min(left, 2 * SUBS[i][1]); fill[i] = c; left -= c; }
  if (Z === 24 || Z === 29) { fill[5] = 1; fill[6] += 1; }   // Cr, Cu
  // boxes with spins per Hund
  const boxes = SUBS.map(([, m], i) => { const e = fill[i], b = []; for (let k = 0; k < m; k++) b.push(k < e ? (k + m < e ? 2 : 1) : 0); return b; });
  const unpaired = boxes.flat().filter(x => x === 1).length;
  const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
  const order = Z >= 21 ? [0, 1, 2, 3, 4, 6, 5, 7] : [0, 1, 2, 3, 4, 5, 6, 7];   // write 3d before 4s for transition metals
  const str = order.filter(i => fill[i]).map(i => SUBS[i][0] + sup(fill[i])).join(' ');
  return { fill, boxes, unpaired, str };
}
/* ---- ionisation energies (kJ/mol) ---- */
export const IE = {
  Li: [520, 7298, 11815], Be: [900, 1757, 14849, 21007], Na: [496, 4562, 6910, 9543, 13354, 16613], Mg: [738, 1451, 7733, 10543, 13630, 18020],
  Al: [578, 1817, 2745, 11577, 14842, 18379], Si: [787, 1577, 3232, 4356, 16091, 19805], P: [1012, 1907, 2914, 4964, 6274, 21267]
};
const EL_KEYS = Object.keys(IE);
export function bigJump(e) { const v = IE[e]; let b = 0, f = 0; for (let i = 1; i < v.length; i++) if (v[i] / v[i - 1] > f) { f = v[i] / v[i - 1]; b = i; } return { a: b, b: b + 1, f }; }

function makeFlat(init) {
  const st = Object.assign({ mode: 'shape', orb: '1s', cut: false, Z: 6, el: 'Na', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.orb = Controls.segmented({ label: () => T(STR.orb), value: st.orb, options: ORB_KEYS.map(k => ({ value: k, label: () => ORB[k].label })), onChange: v => { if (locked('orb')) { ctl.orb.set(st.orb); return; } st.orb = v; update(); } });
    ctl.orb.el.classList.add('ctl-wrap');
    ctl.cut = Controls.toggle({ label: () => T(STR.cut), value: st.cut, onChange: b => { if (locked('cut')) { ctl.cut.set(st.cut); return; } st.cut = b; update(); } });
    ctl.Z = Controls.stepper({ label: () => T(STR.Z), min: 1, max: 36, value: st.Z, onChange: v => { if (locked('Z')) { ctl.Z.set(st.Z); return; } st.Z = v; update(); } });
    ctl.el = Controls.segmented({ label: () => T(STR.el), value: st.el, options: EL_KEYS.map(k => ({ value: k, label: () => k })), onChange: v => { if (locked('el')) { ctl.el.set(st.el); return; } st.el = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.orb.el, ctl.cut.el, ctl.Z.el, ctl.el.el, readout);
  }
  function draw() {
    svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'shape') {
      const O = ORB[st.orb], R = RAD['' + O.n + O.l], rmax = O.box * 1.05, X0 = 34, Y0 = 165, W = 250, H = 135;
      const f = r => r * r * R(r) ** 2; let m = 0; for (let i = 1; i <= 300; i++) m = Math.max(m, f(rmax * i / 300));
      s.txt(150, 16, T(STR.skS), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      const pts = []; for (let i = 0; i <= 300; i++) { const r = rmax * i / 300; pts.push(`${X0 + W * i / 300},${Y0 - H * f(r) / m}`); }
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#5a4fb3;stroke-width:1.8' });
      for (let k = 0; k <= rmax; k += (rmax > 12 ? 5 : 2)) s.txt(X0 + W * k / rmax, Y0 + 12, N(k) + (k ? ' a₀' : ''), 8, 'middle', 'var(--muted)', 600);
      s.txt(X0 + W, Y0 - 4, 'r', 10, 'end', 'var(--muted)', 700);
    } else if (st.mode === 'config') {
      const c = config(st.Z); s.txt(150, 16, T(STR.skC), 10, 'middle', 'var(--muted)', 600);
      const LEV = [175, 150, 128, 106, 86, 70, 62, 44];  // y positions (schematic energy)
      SUBS.forEach(([name, m], i) => {
        const y = LEV[i], xs = i === 6 ? 160 : 60; s.txt(xs - 8, y + 4, name, 9, 'end', 'var(--muted)', 700);
        c.boxes[i].forEach((b, k) => {
          const bx = xs + k * 22; s.el('rect', { x: bx, y: y - 9, width: 20, height: 16, style: 'fill:none;stroke:var(--muted)' });
          if (b >= 1) s.txt(bx + 6, y + 4, '↑', 11, 'middle', '#c44832', 700);
          if (b === 2) s.txt(bx + 14, y + 4, '↓', 11, 'middle', '#2c63b8', 700);
        });
      });
      s.txt(290, 30, 'E ↑', 9, 'end', 'var(--muted)', 700);
    } else {
      const v = IE[st.el], X0 = 40, Y0 = 165, H = 130, lg = x => Math.log10(x), lo = 2, hi = 5, py = x => Y0 - H * (lg(x) - lo) / (hi - lo);
      s.txt(150, 16, T(STR.skI), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: 290, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted)' });
      [100, 1000, 10000, 100000].forEach(t => { s.el('line', { x1: X0 - 3, y1: py(t), x2: X0, y2: py(t), style: 'stroke:var(--muted)' }); s.txt(X0 - 5, py(t) + 3, N(t), 7.5, 'end', 'var(--muted)', 600); });
      v.forEach((x, i) => { const bx = X0 + 12 + i * 40; s.el('rect', { x: bx, y: py(x), width: 26, height: Y0 - py(x), style: (i >= bigJump(st.el).b - 1 ? 'fill:#c44832' : 'fill:#5a4fb3') + ';opacity:0.75' }); s.txt(bx + 13, Y0 + 12, 'I' + '₁₂₃₄₅₆'[i], 9, 'middle', 'var(--muted)', 700); if (!st.hide) s.txt(bx + 13, py(x) - 3, N(x), 7.5, 'middle', 'var(--muted)', 600); });
    }
  }
  function update() {
    const M = st.mode, show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
    show(ctl.orb, M === 'shape' && !locked('orb')); show(ctl.cut, M === 'shape' && !locked('cut')); show(ctl.Z, M === 'config' && !locked('Z')); show(ctl.el, M === 'ie' && !locked('el'));
    ['orb', 'cut', 'Z', 'el'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'shape') {
      see('o:' + st.orb); if (st.cut) see('cut:' + st.orb);
      const O = ORB[st.orb], rn = O.n - O.l - 1;
      ro = st.hide ? `${O.label}: n = ${O.n}, l = ${O.l}` : T(STR.roS).replace('{o}', O.label).replace('{n}', O.n).replace('{l}', O.l).replace('{r}', rn).replace('{a}', O.l).replace('{at}', T(st.orb === '3dz2' ? STR.aCone : STR.aPl));
    } else if (M === 'config') {
      see('Z:' + st.Z); const c = config(st.Z);
      ro = T(STR.roC).replace('{s}', SYM[st.Z]).replace('{z}', st.Z).replace('{c}', st.hide ? '?' : c.str) + (st.hide ? '' : T(STR.unp).replace('{u}', c.unpaired)) + (!st.hide && (st.Z === 24 || st.Z === 29) ? T(STR.exc) : '');
    } else {
      see('el:' + st.el); const v = IE[st.el], j = bigJump(st.el);
      ro = T(STR.roI).replace('{s}', st.el) + v.map((x, i) => `I${'₁₂₃₄₅₆'[i]} = ${st.hide ? '?' : N(x)}`).join(' · ') + (st.hide ? '' : T(STR.jump).replace('{a}', '₁₂₃₄₅₆'[j.a - 1]).replace('{b}', '₁₂₃₄₅₆'[j.b - 1]).replace('{f}', N(j.f, 1)));
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'orb', 'cut', 'Z', 'el'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.75, 1.2, 2.15), target: V(0, 0.72, 0), fov: 36, minDistance: 1.0, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const C = V(0, 0.72, 0);
  const gS = new THREE.Group(), gC = new THREE.Group(), gI = new THREE.Group(); scene.add(gS, gC, gI);
  // shape: point cloud
  const cloudGeo = new THREE.BufferGeometry(), cloud = new THREE.Points(cloudGeo, new THREE.PointsMaterial({ size: 0.012, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false }));
  cloud.position.copy(C); gS.add(cloud);
  const nuc = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), new THREE.MeshBasicMaterial({ color: 0x222222 })); nuc.position.copy(C); gS.add(nuc);
  [[V(1, 0, 0), 'x'], [V(0, 1, 0), 'z'], [V(0, 0, 1), 'y']].forEach(([d, n]) => { gS.add(rod(C.clone().addScaledVector(d, -0.6), C.clone().addScaledVector(d, 0.6), 0x9aa3ab, 0.0025)); const s = sprite(n, '#7a8288', 0.07); s.position.copy(C).addScaledVector(d, 0.64); gS.add(s); });
  const slab = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ color: 0x5a4fb3, transparent: true, opacity: 0.035, side: THREE.DoubleSide, depthWrite: false })); slab.position.copy(C); gS.add(slab);
  let pts = [], okey = '';
  const cache = {};
  function setCloud(st) {
    const ck = st.orb + (st.cut ? ':cut' : ''); if (!cache[ck]) cache[ck] = sample(st.orb, st.cut);
    pts = cache[ck]; const S = 0.55 / ORB[st.orb].box, pos = [], col = [];
    pts.forEach(([x, y, z, s]) => { pos.push(x * S, z * S, y * S); col.push(...(s > 0 ? [0.17, 0.39, 0.72] : [0.85, 0.45, 0.15])); });
    cloudGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); cloudGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); cloudGeo.computeBoundingSphere();
    cloud.material.size = st.cut ? 0.014 : 0.012; slab.visible = st.cut;
  }
  // config: energy ladder
  const LEVY = [0.12, 0.3, 0.45, 0.62, 0.76, 0.9, 0.97, 1.12];
  const shelves = [];
  const arrowM = { up: new THREE.MeshStandardMaterial({ color: 0xc44832 }), dn: new THREE.MeshStandardMaterial({ color: 0x2c63b8 }) };
  const mkArrow = up => { const g = new THREE.Group(); g.add(rod(V(0, -0.04, 0), V(0, 0.03, 0), up ? 0xc44832 : 0x2c63b8, 0.005)); const c = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.025, 12), up ? arrowM.up : arrowM.dn); c.position.y = up ? 0.04 : -0.05; if (!up) c.rotation.z = Math.PI; g.add(c); return g; };
  SUBS.forEach(([name, m], i) => {
    const row = []; const x0 = i === 6 ? 0.2 : -0.5, y = LEVY[i];
    for (let k = 0; k < m; k++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.12), new THREE.MeshStandardMaterial({ color: 0xd8d2ea })); box.position.set(x0 + k * 0.14, y, 0); gC.add(box);
      const up = mkArrow(true), dn = mkArrow(false); up.position.set(x0 + k * 0.14 - 0.025, y + 0.05, 0); dn.position.set(x0 + k * 0.14 + 0.025, y + 0.05, 0); gC.add(up, dn); row.push({ up, dn });
    }
    const lab = sprite(name, '#5a4fb3', 0.09); lab.position.set(x0 - 0.12, y + 0.02, 0); gC.add(lab);
    shelves.push(row);
  });
  // ie: columns
  const cols = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1, 0.16), new THREE.MeshStandardMaterial({ color: 0x7a6fc8, roughness: 0.5 })); m.position.set(-0.55 + i * 0.22, 0, 0); gI.add(m); const s = sprite('I' + '₁₂₃₄₅₆'[i], '#5a4fb3', 0.09); s.position.set(-0.55 + i * 0.22, 0.03, 0.14); gI.add(s); cols.push({ m, s }); }
  const ieLab = []; for (let i = 0; i < 6; i++) ieLab.push(bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }));
  let mode = '', ckey = '', ikey = '';
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode !== mode) {
      mode = st.mode; gS.visible = mode === 'shape'; gC.visible = mode === 'config'; gI.visible = mode === 'ie';
      const cam = { shape: [V(0.75, 1.2, 2.15), V(0, 0.72, 0)], config: [V(0, 1.55, 1.9), V(0, 0.55, 0)], ie: [V(0.3, 1.0, 2.4), V(0, 0.5, 0)] }[mode];
      camera.position.copy(cam[0]); controls.target.copy(cam[1]); controls.update();
    }
    ieLab.forEach(l => l.show(mode === 'ie' && !st.hide));
    if (mode === 'shape') { const k = st.orb + st.cut; if (k !== okey) { okey = k; setCloud(st); } }
    else if (mode === 'config') {
      const k = String(st.Z) + st.hide; if (k !== ckey) { ckey = k; const c = config(st.Z); shelves.forEach((row, i) => row.forEach((b, j) => { const n = st.hide ? 0 : c.boxes[i][j]; b.up.visible = n >= 1; b.dn.visible = n === 2; })); }
    } else {
      const k = st.el + st.hide; if (k !== ikey) {
        ikey = k; const v = IE[st.el];
        cols.forEach((c, i) => { const on = i < v.length; c.m.visible = c.s.visible = on; if (!on) { ieLab[i].show(false); return; } const h = 0.25 * (Math.log10(v[i]) - 2) + 0.02; c.m.scale.y = h; c.m.position.y = 0.02 + h / 2; c.m.material = c.m.material.clone(); const j = bigJump(st.el); c.m.material.color.set(i >= j.b - 1 ? 0xc44832 : 0x7a6fc8); ieLab[i].retarget(V(c.m.position.x, 0.02 + h, 0)); ieLab[i].text = N(v[i]); });
      }
      cols.forEach((c, i) => { if (i >= IE[st.el].length) ieLab[i].show(false); });
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.orbit3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
