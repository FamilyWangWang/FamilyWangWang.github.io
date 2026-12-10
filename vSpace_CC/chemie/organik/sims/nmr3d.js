/* Organische Chemie – ¹H-NMR-Spektroskopie / 核磁共振氢谱 / ¹H NMR spectroscopy (ES module).
   A molecule (ball-and-stick, built with orgkit grow) and its schematic ¹H-NMR spectrum (δ 10 … 0 ppm, TMS at 0).
   Each set of equivalent H atoms (group a, b, c) gives one signal; integral ∝ number of H; with 'split' the signal is
   split by the n neighbouring H on adjacent C atoms into n + 1 lines (Pascal intensities). O–H couples with nobody
   (fast exchange) and its δ depends on concentration (typical value shown). Typical shifts (CDCl₃, rounded):
     ethanol   CH₃ 1.2 t 3H · CH₂ 3.7 q 2H · OH 2.6 s 1H
     dme       CH₃ 3.3 s 6H
     prop2     CH₃ 1.2 d 6H · CH 4.0 sept 1H · OH 2.2 s 1H
     ethanal   CH₃ 2.2 d 3H · CHO 9.8 q 1H
     etac      CH₃CO 2.0 s 3H · OCH₂ 4.1 q 2H · CH₃ 1.3 t 3H
   colour: H atoms coloured by group (same colours as the signals).
   apply(cfg) keys: mol, colour, split, hide (no spectrum, no readout), reset, locked (any of 'mol', 'colour', 'split')
   seen: 'n:<mol>', 'col:<mol>' (colour on), 'sp:<mol>' (split on). Registers window.Sims.nmr3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { grow, V } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  mol: L3('Stoff', '物质', 'Substance'), colour: L3('H-Atome nach Umgebung färben', '按化学环境给 H 原子着色', 'Colour H atoms by environment'), split: L3('Aufspaltung zeigen', '显示裂分', 'Show splitting'),
  ethanol: L3('Ethanol', '乙醇', 'ethanol'), dme: L3('Dimethylether', '二甲醚', 'dimethyl ether'), prop2: L3('Propan-2-ol', '2-丙醇', 'propan-2-ol'),
  ethanal: L3('Ethanal', '乙醛', 'ethanal'), etac: L3('Ethylethanoat', '乙酸乙酯', 'ethyl ethanoate'),
  m1: L3('Singulett', '单峰', 'singlet'), m2: L3('Dublett', '二重峰', 'doublet'), m3: L3('Triplett', '三重峰', 'triplet'), m4: L3('Quartett', '四重峰', 'quartet'), m7: L3('Septett', '七重峰', 'septet'),
  sig: L3('{n} Signale: ', '{n} 组信号：', '{n} signals: '), sig1: L3('1 Signal: ', '1 组信号：', '1 signal: '),
  axis: L3('chemische Verschiebung δ in ppm', '化学位移 δ（ppm）', 'chemical shift δ in ppm'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('¹H-NMR-Spektrum', '核磁共振氢谱', '¹H NMR spectrum')
};
const ZZ = V(0.8165, 0.5774, 0);
const H = g => ({ e: 'H', k: g + Math.random().toString(36).slice(2, 7) });
const CH3 = (g, zig) => ({ e: 'C', zig, c: [H(g), H(g), H(g)] });
const SPEC = {
  ethanol: () => grow({ e: 'C', first: ZZ, c: [{ e: 'C', zig: 1, c: [{ e: 'O', zig: -1, c: [H('c')] }, H('b'), H('b')] }, H('a'), H('a'), H('a')] }),
  dme: () => grow({ e: 'C', first: ZZ, c: [{ e: 'O', zig: 1, c: [CH3('a', -1)] }, H('a'), H('a'), H('a')] }),
  prop2: () => grow({ e: 'C', spin: 0.3, c: [{ e: 'O', c: [H('c')] }, CH3('a'), CH3('a'), H('b')] }),
  ethanal: () => grow({ e: 'C', first: ZZ, c: [{ e: 'C', h: 2, c: [{ e: 'O', o: 2 }, H('b')] }, H('a'), H('a'), H('a')] }),
  etac: () => grow({ e: 'C', h: 2, c: [{ e: 'O', o: 2 }, CH3('a'), { e: 'O', zig: -1, c: [{ e: 'C', zig: 1, c: [CH3('c', -1), H('b'), H('b')] }] }] })
};
// signals: [group, δ, number of H, number of coupling neighbours, label]
export const SIG = {
  ethanol: [['a', 1.2, 3, 2, 'CH₃'], ['b', 3.7, 2, 3, 'CH₂'], ['c', 2.6, 1, 0, 'OH']],
  dme: [['a', 3.3, 6, 0, 'CH₃']],
  prop2: [['a', 1.2, 6, 1, 'CH₃'], ['b', 4.0, 1, 6, 'CH'], ['c', 2.2, 1, 0, 'OH']],
  ethanal: [['a', 2.2, 3, 1, 'CH₃'], ['b', 9.8, 1, 3, 'CHO']],
  etac: [['a', 2.0, 3, 0, 'CH₃CO'], ['b', 4.1, 2, 3, 'OCH₂'], ['c', 1.3, 3, 2, 'CH₃']]
};
const MOLS = Object.keys(SIG);
const GCOL = { a: '#e09a00', b: '#2c63b8', c: '#3f9a4a' };
const binom = n => { let r = [1]; for (let i = 0; i < n; i++) r = [...r, 0].map((x, k) => x + (k ? r[k - 1] : 0)); return r; };
const multName = n => STR['m' + n];

function makeFlat(init) {
  const st = Object.assign({ mol: 'ethanol', colour: false, split: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.mol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: MOLS.map(m => ({ value: m, label: () => T(STR[m]) })), onChange: v => { if (locked('mol')) { ctl.mol.set(st.mol); return; } st.mol = v; update(); } });
    ctl.mol.el.classList.add('ctl-wrap');
    ['colour', 'split'].forEach(k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } }); });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mol.el, ctl.colour.el, ctl.split.el, readout);
  }
  function update() {
    ['mol', 'colour', 'split'].forEach(k => { ctl[k].el.style.display = locked(k) ? 'none' : ''; ctl[k].set(st[k]); ctl[k].relabel(); });
    see('n:' + st.mol); if (st.colour) see('col:' + st.mol); if (st.split) see('sp:' + st.mol);
    const S = SIG[st.mol];
    const ro = st.hide ? '' : (S.length === 1 ? T(STR.sig1) : T(STR.sig).replace('{n}', S.length)) + S.map(([, d, n, nb, lab]) => `δ = ${N(d)} ppm: ${st.split ? T(multName(nb + 1)) + ', ' : ''}${n} H (${lab})`).join(' · ');
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 340 170');
    const s = svgKit(svg), x0 = 20, x1 = 320, base = 128, X = d => x1 - d / 10 * (x1 - x0);
    s.el('line', { x1: x0, y1: base, x2: x1, y2: base, style: 'stroke:var(--muted)' });
    for (let d = 0; d <= 10; d++) { s.el('line', { x1: X(d), y1: base, x2: X(d), y2: base + 4, style: 'stroke:var(--muted)' }); s.txt(X(d), base + 15, String(d), 9, 'middle', 'var(--muted)', 500); }
    s.txt(170, base + 31, T(STR.axis), 9.5, 'middle', 'var(--muted)', 600);
    s.el('line', { x1: X(0), y1: base, x2: X(0), y2: base - 18, style: 'stroke:#888;stroke-width:1.5' }); s.txt(X(0), base - 22, 'TMS', 8, 'middle', '#888', 600);
    if (st.hide) { s.txt(170, 70, '?', 22, 'middle', 'var(--muted)', 700); return; }
    const S = SIG[st.mol], unit = 90 / Math.max(...S.map(x => x[2]));
    S.forEach(([g, d, n, nb, lab]) => {
      const col = st.colour ? GCOL[g] : 'var(--text)', h = n * unit;
      if (!st.split) s.el('line', { x1: X(d), y1: base, x2: X(d), y2: base - h, style: `stroke:${col};stroke-width:2` });
      else { const b = binom(nb), hmax = Math.max(...b), sp = nb >= 6 ? 2.6 : 3.6;
        b.forEach((w, k) => { const x = X(d) + (k - nb / 2) * sp; s.el('line', { x1: x, y1: base, x2: x, y2: base - h * w / hmax, style: `stroke:${col};stroke-width:1.3` }); }); }
      s.txt(X(d), base - h - 5, `${n}H`, 9, 'middle', col, 700);
    });
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mol', 'colour', 'split'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.6, SC = 0.13;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: new THREE.Vector3(0.1, 0.88, 1.3), target: new THREE.Vector3(0, CY, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.6 });
  const { scene } = bench;
  const root = new THREE.Group(); scene.add(root);
  const gm = {}; Object.entries(GCOL).forEach(([g, c]) => { gm[g] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.35 }); });
  const cache = {};
  let k0 = '';
  function sync() {
    const st = flat.state, k = st.mol + '|' + st.colour;
    if (k === k0) return; k0 = k;
    root.clear();
    const m = cache[st.mol] || (cache[st.mol] = SPEC[st.mol]());
    const pts = m.atoms.map(a => a[1].clone()), c = pts.reduce((s, p) => s.add(p), V(0, 0, 0)).multiplyScalar(1 / pts.length);
    const keyOf = []; for (const kk in m.keys) keyOf[m.keys[kk]] = kk;
    const model = buildModel({ atoms: m.atoms.map(([e], i) => { const p = pts[i].sub(c); return [e, p.x, p.y, p.z]; }), bonds: m.bonds }, SC);
    if (st.colour) model.atoms.forEach((a, i) => { const kk = keyOf[i]; if (m.atoms[i][0] === 'H' && kk) a.material = gm[kk[0]]; });
    model.group.position.y = CY; root.add(model.group);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.nmr3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
