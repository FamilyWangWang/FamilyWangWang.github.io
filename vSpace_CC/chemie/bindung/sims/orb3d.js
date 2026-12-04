/* Atombau und Bindung – Orbitalmodell und Hybridisierung / 轨道模型与杂化 / orbital model and hybridisation (ES module).
   mode 'atom': the 2s orbital (sphere) and the three 2p orbitals (dumbbells along x, y, z) of the carbon atom.
   mode 'hyb': sp³ (4 lobes, 109.5°), sp² (3 lobes in a plane, 120°, one p left), sp (2 lobes, 180°, two p left);
     arc + label for the angle between two hybrid orbitals (hideAngle → "?").
   mode 'mol': methane (sp³, 4 σ C–H), ethene (sp², σ + π), ethyne (sp, σ + 2 π). For ethene 'twist' turns the right
     CH₂ group about the C–C axis; the readout gives the p overlap ∝ cos(twist), the π cloud fades with cos² (no overlap at 90°).
   Bond lengths in units of 100 pm: C–H 1.09 (ethyne 1.06), C–C 1.54, C=C 1.34, C≡C 1.20.
   Schematic: orbital box diagram of carbon – ground state, excited state, hybridised.
   apply(cfg) keys: mode, orb, hyb, mol, twist, hideAngle, reset, locked (any of 'mode', 'orb', 'hyb', 'mol', 'twist')
   seen: 'orb:<o>' (atom mode), 'hyb:<h>' (hyb mode), 'mol:<m>' (mol mode), 'twist:<deg>' (ethene)
   Registers window.Sims.orb3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const MODES = ['atom', 'hyb', 'mol'];
const ORBS = ['2s', '2px', '2py', '2pz', 'all'];
const HYBS = ['sp3', 'sp2', 'sp'];
const MOLS = ['ch4', 'c2h4', 'c2h2'];
export const ANGLE = { sp3: 109.5, sp2: 120, sp: 180 };
export const PLEFT = { sp3: 0, sp2: 1, sp: 2 };
const MOLHYB = { ch4: 'sp3', c2h4: 'sp2', c2h2: 'sp' };
const SUP = { sp3: 'sp³', sp2: 'sp²', sp: 'sp' };
const STR = {
  mode: L3('Ansicht', '视图', 'View'),
  atom: L3('Atomorbitale', '原子轨道', 'atomic orbitals'),
  hyb: L3('Hybridisierung', '杂化', 'hybridisation'),
  mol: L3('Moleküle', '分子', 'molecules'),
  orb: L3('Orbital', '轨道', 'Orbital'),
  all: L3('alle', '全部', 'all'),
  hybL: L3('Hybridisierung', '杂化方式', 'Hybridisation'),
  molL: L3('Molekül', '分子', 'Molecule'),
  ch4: L3('Methan CH₄', '甲烷 CH₄', 'methane CH₄'),
  c2h4: L3('Ethen C₂H₄', '乙烯 C₂H₄', 'ethene C₂H₄'),
  c2h2: L3('Ethin C₂H₂', '乙炔 C₂H₂', 'ethyne C₂H₂'),
  twist: L3('Verdrehen um die C=C-Achse', '绕 C=C 轴扭转', 'Twist about the C=C axis'),
  roS: L3('2s-Orbital: kugelförmig um den Kern', '2s 轨道：围绕原子核的球形', '2s orbital: spherical round the nucleus'),
  roP: L3('{o}-Orbital: Hantel entlang der {a}-Achse', '{o} 轨道：沿 {a} 轴的哑铃形', '{o} orbital: dumbbell along the {a} axis'),
  roAll: L3('2s + drei 2p-Orbitale: die p-Orbitale stehen im Winkel von 90° zueinander', '2s + 三个 2p 轨道：p 轨道彼此成 90°', '2s + three 2p orbitals: the p orbitals are at 90° to each other'),
  roHyb: L3('{h}: {n} Hybridorbitale · Winkel {w} · {p} p-Orbital(e) übrig', '{h}：{n} 个杂化轨道 · 夹角 {w} · 剩余 {p} 个 p 轨道', '{h}: {n} hybrid orbitals · angle {w} · {p} p orbital(s) left'),
  roCH4: L3('Methan: C {h} · 4 σ-Bindungen C–H (sp³ + 1s)', '甲烷：C 为 {h} 杂化 · 4 个 C–H σ 键（sp³ + 1s）', 'methane: C {h} · 4 σ bonds C–H (sp³ + 1s)'),
  roC2H4: L3('Ethen: C {h} · C=C = 1 σ + 1 π · verdreht {t}° · p-Überlappung {o} %', '乙烯：C 为 {h} 杂化 · C=C = 1 σ + 1 π · 扭转 {t}° · p 轨道重叠 {o}%', 'ethene: C {h} · C=C = 1 σ + 1 π · twisted {t}° · p overlap {o} %'),
  roC2H2: L3('Ethin: C {h} · C≡C = 1 σ + 2 π', '乙炔：C 为 {h} 杂化 · C≡C = 1 σ + 2 π', 'ethyne: C {h} · C≡C = 1 σ + 2 π'),
  ground: L3('Grundzustand', '基态', 'ground state'),
  excited: L3('angeregt', '激发态', 'excited'),
  hybd: L3('hybridisiert', '杂化后', 'hybridised'),
  unpaired: L3('2 ungepaarte Elektronen → nur 2 Bindungen?', '2 个未成对电子 → 只能形成 2 个键？', '2 unpaired electrons → only 2 bonds?'),
  four: L3('4 ungepaarte Elektronen → 4 Bindungen', '4 个未成对电子 → 4 个键', '4 unpaired electrons → 4 bonds'),
  viewA: L3('Ziehen: drehen · orange s-Orbital, blau p-Orbitale', '拖动：旋转 · 橙色 s 轨道，蓝色 p 轨道', 'Drag: rotate · orange s orbital, blue p orbitals'),
  viewH: L3('Ziehen: drehen · grün Hybridorbitale, blau übrige p-Orbitale', '拖动：旋转 · 绿色杂化轨道，蓝色剩余的 p 轨道', 'Drag: rotate · green hybrid orbitals, blue remaining p orbitals'),
  viewM: L3('Ziehen: drehen · grün Hybridorbitale, gelb H-1s, violett π-Elektronenwolke', '拖动：旋转 · 绿色杂化轨道，黄色 H 的 1s 轨道，紫色 π 电子云', 'Drag: rotate · green hybrid orbitals, yellow H 1s, violet π cloud'),
  schem: L3('Kohlenstoff: Orbitalbesetzung', '碳原子：轨道中的电子', 'Carbon: orbital occupation')
};
const AX = { '2px': 'x', '2py': 'y', '2pz': 'z' };
const fmtDeg = w => I18N.num(w, w % 1 ? 1 : 0) + '°';
export const overlap = tw => Math.round(100 * Math.cos(tw * Math.PI / 180));   // p–p overlap ∝ cos(twist)

function makeFlat(init) {
  const st = Object.assign({ mode: 'atom', orb: '2s', hyb: 'sp3', mol: 'ch4', twist: 0, hideAngle: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function seg(k, opts, lab, label) {
    ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: opts.map(v => ({ value: v, label: lab(v) })),
      onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } });
    ctl[k].el.classList.add('ctl-wrap');
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    seg('mode', MODES, v => () => T(STR[v]), STR.mode);
    seg('orb', ORBS, v => v === 'all' ? () => T(STR.all) : () => v, STR.orb);
    seg('hyb', HYBS, v => () => SUP[v], STR.hybL);
    seg('mol', MOLS, v => () => T(STR[v]), STR.molL);
    ctl.twist = Controls.slider({ label: () => T(STR.twist), min: 0, max: 90, step: 15, value: st.twist, format: v => v + '°',
      onChange: v => { if (locked('twist')) { ctl.twist.set(st.twist); return; } st.twist = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, ctl.orb.el, ctl.hyb.el, ctl.mol.el, ctl.twist.el, readout);
  }
  const curHyb = () => st.mode === 'mol' ? MOLHYB[st.mol] : st.hyb;
  const BW = 21;   // box width / pitch
  function box(s, x, y, label, e, col) {
    s.el('rect', { x, y: y - 16, width: BW - 1, height: 19, style: `fill:none;stroke:${col};stroke-width:1.6` });
    s.txt(x + BW / 2, y - 1.5, e, 14, 'middle', 'var(--text)', 700);
    if (label) s.txt(x + BW / 2, y + 16, label, 12, 'middle', col, 700);
  }
  const arrow = (s, x, y) => s.el('path', { d: `M${x},${y} L${x + 13},${y} M${x + 8},${y - 5} L${x + 14},${y} L${x + 8},${y + 5}`, style: 'fill:none;stroke:var(--muted);stroke-width:1.4' });
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 196');
    const s = svgKit(svg), CS = '#d0841c', CP = '#3f6fc0', CH = '#2e8a4a';
    const Y2S = 152, Y2P = 70, yOf = f => Y2S + (Y2P - Y2S) * f;
    // energy axis
    s.el('line', { x1: 15, y1: 166, x2: 15, y2: 40, style: 'stroke:var(--muted);stroke-width:1.2' });
    s.el('path', { d: 'M11,46 L15,38 L19,46', style: 'fill:none;stroke:var(--muted);stroke-width:1.2' });
    s.txt(15, 31, 'E', 12, 'middle', 'var(--muted)', 700);
    const col = (x, title) => s.txt(x, 20, title, 12.5, 'start', 'var(--text)', 700);
    const X1 = 23, X2 = 117, X3 = 212;
    // ground state
    col(X1, T(STR.ground));
    box(s, X1, Y2S, '2s', '↑↓', CS);
    [0, 1, 2].forEach(i => box(s, X1 + i * BW, Y2P, i === 1 ? '2p' : '', i < 2 ? '↑' : '', CP));
    if (st.mode === 'atom') {
      s.txt(X2, 100, '1s² 2s² 2p²', 15, 'start', 'var(--text)', 700);
      T(STR.unpaired).split(' → ').forEach((line, i) => s.txt(X2, 128 + i * 18, (i ? '→ ' : '') + line, 12.5, 'start', 'var(--muted)', 600));
      return;
    }
    arrow(s, X1 + 3 * BW + 6, 112);
    col(X2, T(STR.excited));
    box(s, X2, Y2S, '2s', '↑', CS);
    [0, 1, 2].forEach(i => box(s, X2 + i * BW, Y2P, i === 1 ? '2p' : '', '↑', CP));
    arrow(s, X2 + 3 * BW + 6, 112);
    const h = curHyb(), n = 4 - PLEFT[h], f = (n - 1) / n;
    col(X3, T(STR.hybd));
    for (let i = 0; i < n; i++) box(s, X3 + i * BW, yOf(f), i === Math.floor((n - 1) / 2) ? SUP[h] : '', '↑', CH);
    for (let i = 0; i < PLEFT[h]; i++) box(s, X3 + (n + i) * BW, Y2P, i === 0 ? '2p' : '', '↑', CP);
    s.txt(X1, 190, T(STR.four), 12, 'start', 'var(--muted)', 600);
  }
  function update() {
    for (const k of ['mode', 'orb', 'hyb', 'mol']) ctl[k].set(st[k]);
    ctl.mode.disable(locked('mode'));
    ctl.orb.disable(locked('orb') || st.mode !== 'atom');
    ctl.hyb.disable(locked('hyb') || st.mode !== 'hyb');
    ctl.mol.disable(locked('mol') || st.mode !== 'mol');
    ctl.twist.set(st.twist); ctl.twist.disable(locked('twist') || st.mode !== 'mol' || st.mol !== 'c2h4');
    const vis = (c, on) => { c.el.style.display = on ? '' : 'none'; };
    vis(ctl.orb, st.mode === 'atom'); vis(ctl.hyb, st.mode === 'hyb'); vis(ctl.mol, st.mode === 'mol'); vis(ctl.twist, st.mode === 'mol' && st.mol === 'c2h4');
    let ro = '';
    if (st.mode === 'atom') {
      see('orb:' + st.orb);
      ro = st.orb === '2s' ? T(STR.roS) : st.orb === 'all' ? T(STR.roAll) : T(STR.roP).replace('{o}', st.orb).replace('{a}', AX[st.orb]);
    } else if (st.mode === 'hyb') {
      see('hyb:' + st.hyb);
      ro = T(STR.roHyb).replace('{h}', SUP[st.hyb]).replace('{n}', 4 - PLEFT[st.hyb]).replace('{w}', st.hideAngle ? '?' : fmtDeg(ANGLE[st.hyb])).replace('{p}', PLEFT[st.hyb]);
    } else {
      see('mol:' + st.mol);
      const h = SUP[MOLHYB[st.mol]];
      if (st.mol === 'ch4') ro = T(STR.roCH4).replace('{h}', h);
      else if (st.mol === 'c2h2') ro = T(STR.roC2H2).replace('{h}', h);
      else { see('twist:' + st.twist); ro = T(STR.roC2H4).replace('{h}', h).replace('{t}', st.twist).replace('{o}', overlap(st.twist)); }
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
      for (const k of ['mode', 'orb', 'hyb', 'mol', 'twist', 'hideAngle']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['mode', 'orb', 'hyb', 'mol', 'twist'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- geometry ---------- */
const TH = Math.acos(-1 / 3);
export const DIRS = {
  sp3: [V(0, 1, 0), ...[0, 120, 240].map(a => { const r = a * Math.PI / 180; return V(Math.sin(TH) * Math.cos(r), Math.cos(TH), Math.sin(TH) * Math.sin(r)); })],
  sp2: [0, 120, 240].map(a => { const r = a * Math.PI / 180; return V(Math.cos(r), 0, Math.sin(r)); }),
  sp: [V(1, 0, 0), V(-1, 0, 0)]
};
const PDIRS = { sp3: [], sp2: [V(0, 1, 0)], sp: [V(0, 1, 0), V(0, 0, 1)] };
/** lobe from the origin along +y: polar profile r = L·cos(θ)^p */
function lobeGeo(L, p) {
  const pts = [];
  for (let i = 0; i <= 28; i++) { const th = Math.PI / 2 * (1 - i / 28), r = L * Math.cos(th) ** p; pts.push(new THREE.Vector2(r * Math.sin(th), r * Math.cos(th))); }
  return new THREE.LatheGeometry(pts, 32);
}

/* ---------- 3D ---------- */
const CY = 1.55, SA = 1.45;   // atom/hybrid view scaled by SA; the lowest lobe stays above the table
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(2.7, 3.4, 5.9), target: V(0, CY - 0.1, 0), fov: 34, minDistance: 2.5, maxDistance: 12, designAspect: 1.6, maxPolar: 1.6 });
  const { scene } = bench;
  const root = new THREE.Group(); root.position.y = CY; scene.add(root);
  const mats = {};
  const mat = (c, o = 0.62) => mats[c + '|' + o] || (mats[c + '|' + o] = new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: o, roughness: 0.45, depthWrite: false }));
  const COL = { s: 0xe39a2e, p: 0x4f7fd0, h: 0x3aa36a, H: 0xe6c440, pi: 0x9a5cc8 };
  const G = { p: lobeGeo(0.95, 3), hy: lobeGeo(1.0, 2.8), hyB: lobeGeo(0.3, 2), pm: lobeGeo(0.72, 3), hm: lobeGeo(0.78, 2.8), hmB: lobeGeo(0.22, 2) };
  const ball = new THREE.SphereGeometry(1, 32, 22);
  const nucM = new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.4 });
  const Y = V(0, 1, 0);
  const lobe = (geo, m, dir, at) => { const o = new THREE.Mesh(geo, m); o.quaternion.setFromUnitVectors(Y, dir.clone().normalize()); if (at) o.position.copy(at); return o; };
  const pOrb = (geo, dir, at, m = mat(COL.p)) => { const g = new THREE.Group(); g.add(lobe(geo, m, dir), lobe(geo, m, dir.clone().negate())); if (at) g.position.copy(at); return g; };
  const nucleus = (at, r = 0.07) => { const n = new THREE.Mesh(ball, nucM); n.scale.setScalar(r); n.position.copy(at); return n; };
  const lineM = new THREE.LineBasicMaterial({ color: 0x333a44 });
  const labs = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  let key = '';
  function sync() {
    const st = flat.state;
    const k = [st.mode, st.orb, st.hyb, st.mol, st.twist, st.hideAngle].join('|');
    if (k === key) return; key = k;
    root.clear(); labs.forEach(l => l.show(false));
    const lab = (i, txt, p) => { labs[i].show(true); labs[i].text = txt; labs[i].retarget(p.clone().add(V(0, CY, 0))); };
    if (st.mode === 'atom' || st.mode === 'hyb') {
      const g = new THREE.Group(); g.scale.setScalar(SA); root.add(g);
      g.add(nucleus(V(0, 0, 0), 0.06));
      if (st.mode === 'atom') {
        // axes
        const ax = [[V(1, 0, 0), 'x'], [V(0, 1, 0), 'y'], [V(0, 0, 1), 'z']];
        ax.forEach(([d, n], i) => {
          g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([d.clone().multiplyScalar(-1.15), d.clone().multiplyScalar(1.15)]), lineM));
          lab(i, n, d.clone().multiplyScalar(1.25 * SA));
        });
        const o = st.orb;
        if (o === '2s' || o === 'all') { const sph = new THREE.Mesh(ball, mat(COL.s, o === 'all' ? 0.35 : 0.6)); sph.scale.setScalar(0.42); g.add(sph); }
        ax.forEach(([d, n]) => { if (o === 'all' || o === '2p' + n) g.add(pOrb(G.p, d)); });
      } else {
        const h = st.hyb;
        DIRS[h].forEach(d => { g.add(lobe(G.hy, mat(COL.h), d)); g.add(lobe(G.hyB, mat(COL.h), d.clone().negate())); });
        PDIRS[h].forEach(d => g.add(pOrb(G.p, d)));
        // angle arc between the first two hybrid orbitals
        const a = DIRS[h][0], b = DIRS[h][1], pts = [];
        const perp = h === 'sp' ? V(0, 0, -1) : null;
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          let v;
          if (perp) { const ang = Math.PI * t; v = a.clone().multiplyScalar(Math.cos(ang)).add(perp.clone().multiplyScalar(Math.sin(ang))); }
          else v = a.clone().lerp(b, t).normalize();
          pts.push(v.multiplyScalar(0.55));
        }
        const arcM = new THREE.LineBasicMaterial({ color: 0xb02a2a });
        g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), arcM));
        lab(0, st.hideAngle ? '?' : fmtDeg(ANGLE[h]), pts[12].clone().normalize().multiplyScalar(0.8 * SA));
      }
      return;
    }
    // molecules
    const m = st.mol;
    if (m === 'ch4') {
      const C = V(0, 0, 0); root.add(nucleus(C));
      DIRS.sp3.forEach(d => {
        root.add(lobe(G.hm, mat(COL.h), d, C)); root.add(lobe(G.hmB, mat(COL.h), d.clone().negate(), C));
        const H = d.clone().multiplyScalar(1.09);
        const s = new THREE.Mesh(ball, mat(COL.H, 0.55)); s.scale.setScalar(0.36); s.position.copy(H); root.add(s); root.add(nucleus(H, 0.05));
      });
      lab(0, 'σ', DIRS.sp3[1].clone().multiplyScalar(0.62).add(V(0, 0.22, 0)));
      return;
    }
    const half = m === 'c2h4' ? 0.67 : 0.60, dCH = m === 'c2h4' ? 1.09 : 1.06;
    const tw = m === 'c2h4' ? st.twist * Math.PI / 180 : 0;
    [-1, 1].forEach(side => {
      const grp = new THREE.Group(); root.add(grp);
      const C = V(side * half, 0, 0);
      grp.add(nucleus(C));
      // σ lobe towards the other carbon
      grp.add(lobe(G.hm, mat(COL.h), V(-side, 0, 0), C)); grp.add(lobe(G.hmB, mat(COL.h), V(side, 0, 0), C));
      // ethene: H directions at 120° from the C–C bond, in the xz plane; ethyne: straight on along x
      const hdirs = m === 'c2h4' ? [V(side * 0.5, 0, 0.866), V(side * 0.5, 0, -0.866)] : [V(side, 0, 0)];
      hdirs.forEach(d => {
        grp.add(lobe(G.hm, mat(COL.h), d, C)); grp.add(lobe(G.hmB, mat(COL.h), d.clone().negate(), C));
        const H = C.clone().add(d.clone().multiplyScalar(dCH));
        const s = new THREE.Mesh(ball, mat(COL.H, 0.55)); s.scale.setScalar(0.36); s.position.copy(H); grp.add(s); grp.add(nucleus(H, 0.05));
      });
      const pd = m === 'c2h4' ? [V(0, 1, 0)] : [];   // ethyne: only the two π clouds, the p orbitals would hide them
      pd.forEach(d => grp.add(pOrb(G.pm, d, C, mat(COL.p, 0.42))));
      if (side === 1 && tw) grp.rotation.x = tw;
    });
    // π clouds (sideways overlap) above/below (and front/back for ethyne)
    const piDirs = m === 'c2h4' ? [V(0, 1, 0)] : [V(0, 1, 0), V(0, 0, 1)];
    const ov = m === 'c2h4' ? Math.cos(tw) ** 2 : 1;
    if (ov > 0.01) piDirs.forEach(d0 => {
      const d = d0.clone().applyAxisAngle(V(1, 0, 0), tw / 2);
      [1, -1].forEach(sg => {
        // ellipsoid, long axis along the C–C axis (x), sitting above/below the axis in direction d
        const e = new THREE.Mesh(ball, mat(COL.pi, +(0.5 * ov).toFixed(2))); e.scale.set(half + 0.4, 0.2, 0.26);
        const holder = new THREE.Group(); holder.add(e); holder.position.copy(d.clone().multiplyScalar(sg * 0.5));
        holder.quaternion.setFromAxisAngle(V(1, 0, 0), Math.atan2(d.z, d.y));
        root.add(holder);
      });
    });
    lab(0, 'σ', V(0, -0.12, 0.28));
    if (ov > 0.01) lab(1, 'π', V(0, 0.5 + 0.32, 0).applyAxisAngle(V(1, 0, 0), tw / 2));
    if (m === 'c2h2') lab(2, 'π', V(0, 0, 0.5 + 0.34));
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.orb3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, s => s.mode === 'atom' ? STR.viewA : s.mode === 'hyb' ? STR.viewH : STR.viewM);
