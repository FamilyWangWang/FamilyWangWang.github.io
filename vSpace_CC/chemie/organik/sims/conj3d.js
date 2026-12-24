/* Organische Chemie – Konjugation und Farbe / 共轭与颜色 / conjugation and colour (ES module).
   Polyenes with k C=C double bonds, measured absorption maxima λ_max (in hexane / gas phase, rounded):
     eth   ethene                         k 1   171 nm
     but   buta-1,3-diene                 k 2   217 nm   (conjugated)
     hex   hexa-1,3,5-triene              k 3   258 nm   (conjugated)
     iso   hexa-1,5-diene                 k 2   178 nm   (two ISOLATED C=C, separated by two CH₂ groups)
     car   β-carotene                     k 11  450 nm   (11 conjugated C=C; only the chain is drawn, the end rings and methyl groups are left out)
   3D: planar zigzag carbon chain (C=C 1.34 Å, C–C 1.46 Å conjugated / 1.54 Å sp3, 120°), π clouds above and below each conjugated
   section (one cloud per conjugated system – the isolated diene gets two separate clouds), a test tube in the colour of the
   solution and a light beam.
   SVG: electron-in-a-box energy levels of the conjugated system (free-electron model, schematic: E_n ∝ n²/L², L ∝ 2k+1),
   HOMO → LUMO arrow, spectrum bar 150–750 nm with λ_max, perceived colour (complementary to the absorbed one).
   apply(cfg) keys: mol, hideL (hide λ, colour and level gap – for predictions), reset, locked ('mol')
   seen: 'mol:<m>' (only when not hidden). Registers window.Sims.conj3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { ELEM } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  mol: L3('Molekül', '分子', 'Molecule'),
  eth: L3('Ethen', '乙烯', 'ethene'), but: L3('Butadien', '丁二烯', 'butadiene'), hex: L3('Hexatrien', '己三烯', 'hexatriene'),
  iso: L3('Hexa-1,5-dien', '1,5-己二烯', 'hexa-1,5-diene'), car: L3('β-Carotin', 'β-胡萝卜素', 'β-carotene'),
  ro: L3('{m}: {k} C=C, {c} · λ_max = {l} nm ({r}) · Farbe: {col}', '{m}：{k} 个 C=C，{c} · λ_max = {l} nm（{r}）· 颜色：{col}', '{m}: {k} C=C, {c} · λ_max = {l} nm ({r}) · colour: {col}'),
  conj: L3('konjugiert', '共轭', 'conjugated'), isol: L3('isoliert', '孤立', 'isolated'), one: L3('eine Doppelbindung', '一个双键', 'one double bond'),
  uv: L3('UV, unsichtbar', '紫外，不可见', 'UV, invisible'), vis: L3('sichtbar: blau absorbiert', '可见光：吸收蓝光', 'visible: blue absorbed'),
  none: L3('farblos', '无色', 'colourless'), orange: L3('orange', '橙色', 'orange'),
  levels: L3('π-Energieniveaus (Modell)', 'π 能级（模型）', 'π energy levels (model)'), absorbed: L3('absorbiert', '吸收', 'absorbed'),
  chainNote: L3('nur die Kette gezeigt', '只显示碳链', 'chain only'),
  hint: L3('Ziehen: drehen · blau: π-Elektronenwolke', '拖动：旋转 · 蓝色：π 电子云', 'Drag: rotate · blue: π electron cloud'),
  schem: L3('Energieniveaus und Spektrum', '能级与光谱', 'Energy levels and spectrum')
};
// pattern: list of bonds along the chain, 2 = C=C, 1 = conjugated single bond, 0 = sp3 single bond (CH₂–CH₂)
export const MOLS = {
  eth: { k: 1, lam: 171, pat: [2] },
  but: { k: 2, lam: 217, pat: [2, 1, 2] },
  hex: { k: 3, lam: 258, pat: [2, 1, 2, 1, 2] },
  iso: { k: 2, lam: 178, pat: [2, 0, 0, 0, 2] },
  car: { k: 11, lam: 450, pat: [2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1, 2] }
};
const LIST = ['eth', 'but', 'hex', 'iso', 'car'];
// rough visible-spectrum colour for a wavelength (for the spectrum bar)
function wlRGB(l) {
  let r = 0, g = 0, b = 0;
  if (l < 380) return [0.55, 0.5, 0.65];
  if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
  return [r, g, b];
}
const hex = ([r, g, b]) => '#' + [r, g, b].map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');

function makeFlat(init) {
  const st = Object.assign({ mol: 'eth', hideL: false, seen: [], locked: [], list: LIST }, init);
  let api = null, svg, readout, sMol;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sMol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: st.list.map(m => ({ value: m, label: () => T(STR[m]) })),
      onChange: v => { if (locked('mol')) { sMol.set(st.mol); return; } st.mol = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sMol.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), M = MOLS[st.mol];
    // levels: largest conjugated system; for the isolated diene each C=C is its own box (like ethene)
    const kc = st.mol === 'iso' ? 1 : M.k, Lb = 2 * kc + 1, E = n => n * n / (Lb * Lb);
    const nMax = kc + 2, Emax = E(nMax), X0 = 20, Y0 = 150, H = 120, py = e => Y0 - H * e / Emax;
    s.txt(X0, 12, T(STR.levels), 9.5, 'start', 'var(--muted)', 600);
    for (let n = 1; n <= nMax; n++) {
      const y = py(E(n));
      s.el('line', { x1: X0 + 10, y1: y, x2: X0 + 60, y2: y, style: `stroke:var(--ink);stroke-width:${n === kc || n === kc + 1 ? 1.8 : 1}` });
      if (n <= kc && kc <= 5) s.txt(X0 + 35, y - 1.5, '↑↓', 9, 'middle', '#2f6fae', 700);
    }
    if (kc > 5) s.txt(X0 + 12, Y0 + 14, `${kc} × ↑↓`, 9, 'start', '#2f6fae', 700);
    if (st.mol === 'iso') s.txt(X0 + 64, py(E(1)) + 3, '× 2', 9, 'start', 'var(--muted)', 700);
    if (!st.hideL) {
      const yH = py(E(kc)), yL = py(E(kc + 1));
      s.el('line', { x1: X0 + 72, y1: yH, x2: X0 + 72, y2: yL + 3, style: 'stroke:#d0632c;stroke-width:1.6' });
      s.el('path', { d: `M${X0 + 72},${yL} l-3,6 h6 Z`, style: 'fill:#d0632c' });
      s.txt(X0 + 77, (yH + yL) / 2 + 3, 'ΔE', 10, 'start', '#b4521f', 700);
    }
    // spectrum bar
    const SX = 130, SW = 160, SY = 60, lx = l => SX + SW * (l - 150) / 600;
    for (let l = 150; l < 750; l += 5) s.el('rect', { x: lx(l), y: SY, width: SW / 120 + 0.4, height: 16, style: `fill:${l < 380 ? '#d9d6e0' : hex(wlRGB(l))}` });
    s.el('rect', { x: SX, y: SY, width: SW, height: 16, style: 'fill:none;stroke:var(--muted)' });
    [200, 400, 600].forEach(l => s.txt(lx(l), SY + 28, String(l), 8.5, 'middle', 'var(--muted)', 600));
    s.txt(lx(265), SY - 5, 'UV', 9, 'middle', 'var(--muted)', 700); s.txt(lx(565), SY - 5, T(L3('sichtbar', '可见光', 'visible')), 9, 'middle', 'var(--muted)', 700);
    s.txt(SX + SW, SY + 40, 'λ in nm', 8.5, 'end', 'var(--muted)', 600);
    if (!st.hideL) {
      s.el('path', { d: `M${lx(M.lam)},${SY - 2} l-4,-7 h8 Z`, style: 'fill:#b4521f' });
      s.el('line', { x1: lx(M.lam), y1: SY, x2: lx(M.lam), y2: SY + 16, style: 'stroke:#000;stroke-width:1.5' });
      s.txt(Math.max(SX, lx(M.lam) - 12), SY + 52, `${M.lam} nm ${T(STR.absorbed)}`, 9.5, 'start', '#b4521f', 700);
      const vis = M.lam >= 380;
      s.el('rect', { x: SX + 40, y: 130, width: 80, height: 30, rx: 6, style: `fill:${vis ? '#f08a1c' : '#fbfbf8'};stroke:var(--muted)` });
      s.txt(SX + 80, 175, T(vis ? STR.orange : STR.none), 9.5, 'middle', 'var(--ink)', 700);
    } else s.txt(SX + SW / 2, 140, 'λ_max = ?', 13, 'middle', 'var(--muted)', 700);
  }
  function update() {
    sMol.el.style.display = locked('mol') ? 'none' : '';
    sMol.set(st.mol);
    const M = MOLS[st.mol];
    if (!st.hideL) see('mol:' + st.mol);
    const c = M.k === 1 ? T(STR.one) : st.mol === 'iso' ? T(STR.isol) : T(STR.conj), vis = M.lam >= 380;
    readout.textContent = T(STR.ro).replace('{m}', T(STR[st.mol])).replace('{k}', M.k).replace('{c}', c)
      .replace('{l}', st.hideL ? '?' : M.lam).replace('{r}', st.hideL ? '?' : T(vis ? STR.vis : STR.uv)).replace('{col}', st.hideL ? '?' : T(vis ? STR.orange : STR.none));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('mol' in cfg) st.mol = cfg.mol;
      st.hideL = !!cfg.hideL;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.0, 2.3), target: V(0, 0.45, 0), fov: 34, minDistance: 1, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(-0.1, 0.45, 0); holder.rotation.x = -1.15; scene.add(holder);   // molecule plane tilted towards the table: π lobes above and below
  const sph = new THREE.SphereGeometry(1, 18, 12), cyl = new THREE.CylinderGeometry(1, 1, 1, 10);
  const cM = new THREE.MeshStandardMaterial({ color: ELEM.C.color, roughness: 0.5 }), hM = new THREE.MeshStandardMaterial({ color: ELEM.H.color, roughness: 0.5 }), bM = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.5 });
  const piM = new THREE.MeshStandardMaterial({ color: 0x4f8fe0, transparent: true, opacity: 0.35, depthWrite: false });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.42, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }));
  tube.position.set(0.98, 0.27, 0.1); scene.add(tube);
  const solM = new THREE.MeshStandardMaterial({ color: 0xfbfbf8, transparent: true, opacity: 0.85, depthWrite: false });
  const sol = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.24, 24), solM); sol.position.set(0.98, 0.18, 0.1); scene.add(sol);
  const beamM = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 8), beamM); beam.rotation.z = Math.PI / 2; beam.position.set(0.98, 0.2, 0.1); scene.add(beam);
  const lab = bench.label(V(0, 0.18, 0), { offset: V(0, 0, 0) });
  const stick = (A, B, r, m) => { const d = B.clone().sub(A), s = new THREE.Mesh(cyl, m); s.position.copy(A).add(B).multiplyScalar(0.5); s.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); s.scale.set(r, d.length(), r); holder.add(s); };
  let key = '';
  function buildMol(id) {
    holder.clear();
    const pat = MOLS[id].pat, n = pat.length + 1, pts = [V(0, 0, 0)];
    for (let i = 0; i < pat.length; i++) {
      const l = pat[i] === 2 ? 1.34 : pat[i] === 1 ? 1.46 : 1.54, a = (i % 2 ? -30 : 30) * Math.PI / 180;
      pts.push(pts[i].clone().add(V(Math.cos(a) * l, Math.sin(a) * l, 0)));
    }
    const cx = (pts[0].x + pts[n - 1].x) / 2, S = Math.min(0.13, 1.6 / (pts[n - 1].x + 2));
    holder.scale.setScalar(S); pts.forEach(p => { p.x -= cx; p.y -= 0.4; });
    pts.forEach((p, i) => {
      const m = new THREE.Mesh(sph, cM); m.scale.setScalar(ELEM.C.r * 0.5); m.position.copy(p); holder.add(m);
      // H atoms: outward in the plane (sp2), for sp3 CH₂ two H atoms above/below the plane
      const prev = pts[i - 1], next = pts[i + 1];
      const sp3 = prev && next && pat[i - 1] === 0 && pat[i] === 0;
      const dirs = [];
      if (!prev || !next) {
        const o = (prev || next).clone().sub(p).normalize();
        [120, -120].forEach(g => dirs.push(o.clone().applyAxisAngle(V(0, 0, 1), g * Math.PI / 180)));
      } else if (sp3) {
        const out = p.clone().multiplyScalar(2).sub(prev).sub(next).normalize();
        [1, -1].forEach(sz => dirs.push(out.clone().multiplyScalar(0.58).add(V(0, 0, 0.82 * sz)).normalize()));
      } else dirs.push(p.clone().multiplyScalar(2).sub(prev).sub(next).normalize());
      dirs.forEach(d => { const h = new THREE.Mesh(sph, hM); h.scale.setScalar(ELEM.H.r * 0.5); h.position.copy(p).addScaledVector(d, 1.08); holder.add(h); stick(p, h.position, 0.09, bM); });
    });
    pat.forEach((o, i) => {
      if (o === 2) { const w = V(0, 0, 1); [-1, 1].forEach(s => stick(pts[i].clone().addScaledVector(w, 0.13 * s), pts[i + 1].clone().addScaledVector(w, 0.13 * s), 0.07, bM)); }
      else stick(pts[i], pts[i + 1], 0.1, bM);
    });
    // π clouds: one per conjugated section (runs of bonds with pattern 2/1)
    let start = null;
    const cloud = (a, b) => {
      const path = new THREE.CatmullRomCurve3(pts.slice(a, b + 1).map(p => p.clone()));
      [-1, 1].forEach(sz => { const g = new THREE.Mesh(new THREE.TubeGeometry(path, 12 * (b - a), 0.42, 12), piM); g.position.z = 0.75 * sz; g.scale.set(1, 1, 0.8); holder.add(g); });
    };
    for (let i = 0; i <= pat.length; i++) {
      const on = i < pat.length && pat[i] > 0;
      if (on && start === null) start = i;
      if (!on && start !== null) { cloud(start, i); start = null; }
    }
  }
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mol !== key) { key = st.mol; buildMol(st.mol); }
    const M = MOLS[st.mol], vis = M.lam >= 380 && !st.hideL;
    solM.color.setHex(vis ? 0xf07a10 : 0xfbfbf8);
    lab.text = st.mol === 'car' ? T(STR.car) + ' (' + T(STR.chainNote) + ')' : T(STR[st.mol]);
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.conj3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
