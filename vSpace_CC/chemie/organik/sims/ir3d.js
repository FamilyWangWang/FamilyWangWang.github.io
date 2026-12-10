/* Organische Chemie – IR-Spektroskopie / 红外光谱 / IR spectroscopy (ES module).
   mode 'vib': a two-atom bond as balls on a spring, vibrating. Wavenumber of the stretching vibration (harmonic oscillator)
       ν̃ = 1/(2πc) · √(k/μ)   ⇒   ν̃ / cm⁻¹ = 1302 · √( (k / (N/cm)) / (μ / u) ),   μ = m₁m₂/(m₁+m₂).
       Model force constants k (N/cm): C–H 5.0, C–D 5.0, O–H 7.0, C–C 4.5, C–O 5.0, C=O 12.0, C≡C 15.6.
       Results (rounded to 10): C–H 3030, C–D 2220, O–H 3550, C–C 1130, C–O 1110, C=O 1720, C≡C 2100 cm⁻¹.
   mode 'spec': schematic IR spectra (transmission over ν̃, 4000 → 500 cm⁻¹) of hexane, ethanol, propanone and
       ethanoic acid as a 3D curve on a board; the characteristic bands are labelled (hide → no labels).
       Bands (centre / half width / depth): hexane C–H 2930, C–H bend 1460 · ethanol O–H 3350 broad, C–H 2970, C–O 1050 ·
       propanone C–H 3000 weak, C=O 1715, 1360, 1220 · ethanoic acid O–H 3000 very broad, C=O 1710, C–O 1290.
   apply(cfg) keys: mode, bond, mol, hide, reset, locked (any of 'bond', 'mol')
   seen: 'b:<bond>' · 'm:<mol>'. Registers window.Sims.ir3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { rod } from '../../../mathe/vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d), NW = v => String(Math.round(v));
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  bond: L3('Bindung', '化学键', 'Bond'), mol: L3('Stoff', '物质', 'Substance'),
  hexane: L3('Hexan', '己烷', 'hexane'), ethanol: L3('Ethanol', '乙醇', 'ethanol'), propanone: L3('Propanon (Aceton)', '丙酮', 'propanone (acetone)'), acid: L3('Ethansäure', '乙酸', 'ethanoic acid'),
  roV: L3('{b}: k = {k} N/cm · μ = {m} u · ν̃ = 1302 · √(k/μ) cm⁻¹ = {v}', '{b}：k = {k} N/cm · μ = {m} u · ν̃ = 1302 · √(k/μ) cm⁻¹ = {v}', '{b}: k = {k} N/cm · μ = {m} u · ν̃ = 1302 · √(k/μ) cm⁻¹ = {v}'),
  roS: L3('{s}: Banden bei {b}', '{s}：吸收带位于 {b}', '{s}: bands at {b}'),
  br: L3('breit', '宽', 'broad'), bend: L3('C–H-Deformation', 'C–H 弯曲', 'C–H bending'),
  trans: L3('Transmission', '透过率', 'transmission'), sk: L3('Bereiche im IR-Spektrum', '红外光谱的区域', 'Regions of the IR spectrum'),
  rXH: L3('X–H', 'X–H', 'X–H'), rTr: L3('Dreifach', '三键', 'triple'), rDb: L3('Doppel', '双键', 'double'), rFp: L3('Fingerabdruck', '指纹区', 'fingerprint'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
export const BONDS = {
  CH: { lab: 'C–H', k: 5.0, a: ['C', 12], b: ['H', 1] }, CD: { lab: 'C–D', k: 5.0, a: ['C', 12], b: ['D', 2] }, OH: { lab: 'O–H', k: 7.0, a: ['O', 16], b: ['H', 1] },
  CC: { lab: 'C–C', k: 4.5, a: ['C', 12], b: ['C', 12] }, CO: { lab: 'C–O', k: 5.0, a: ['C', 12], b: ['O', 16] }, C2O: { lab: 'C=O', k: 12.0, a: ['C', 12], b: ['O', 16] },
  C3C: { lab: 'C≡C', k: 15.6, a: ['C', 12], b: ['C', 12] }
};
export const mu = b => { const B = BONDS[b]; return B.a[1] * B.b[1] / (B.a[1] + B.b[1]); };
export const nu = b => 1302 * Math.sqrt(BONDS[b].k / mu(b));
export const nu10 = b => Math.round(nu(b) / 10) * 10;
export const SPEC = {
  hexane: [[2930, 90, 0.85, 'C–H'], [1460, 35, 0.45, 'bend'], [1380, 20, 0.3, '']],
  ethanol: [[3350, 220, 0.75, 'O–H'], [2970, 60, 0.55, 'C–H'], [1050, 40, 0.85, 'C–O']],
  propanone: [[3000, 50, 0.25, ''], [1715, 35, 0.95, 'C=O'], [1360, 30, 0.5, ''], [1220, 35, 0.6, '']],
  acid: [[3000, 400, 0.65, 'O–H'], [1710, 40, 0.95, 'C=O'], [1290, 45, 0.6, 'C–O']]
};
export const trans = (m, v) => Math.max(0.03, 1 - SPEC[m].reduce((s, [c, w, d]) => s + d * Math.exp(-(((v - c) / w) ** 2)), 0));
const ACOL = { C: 0x505860, H: 0xf2f2f2, D: 0xbfe0ff, O: 0xd23a2a }, AR = { C: 0.07, H: 0.045, D: 0.05, O: 0.068 };
const BKEYS = Object.keys(BONDS), MKEYS = Object.keys(SPEC);

function makeFlat(init) {
  const st = Object.assign({ mode: 'vib', bond: 'CH', mol: 'hexane', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.bond = Controls.segmented({ label: () => T(STR.bond), value: st.bond, options: BKEYS.map(k => ({ value: k, label: () => BONDS[k].lab })), onChange: v => { if (locked('bond')) { ctl.bond.set(st.bond); return; } st.bond = v; update(); } });
    ctl.bond.el.classList.add('ctl-wrap');
    ctl.mol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: MKEYS.map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('mol')) { ctl.mol.set(st.mol); return; } st.mol = v; update(); } });
    ctl.mol.el.classList.add('ctl-wrap');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.bond.el, ctl.mol.el, readout);
  }
  function draw() {
    svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 300 150');
    const s = svgKit(svg), X0 = 20, W = 260, px = v => X0 + W * (4000 - v) / 3500, Y = 70;
    s.txt(150, 14, T(STR.sk), 10, 'middle', 'var(--muted)', 600);
    [[4000, 2500, STR.rXH, '#d9e8f6'], [2300, 2000, STR.rTr, '#e9e0f5'], [1850, 1600, STR.rDb, '#f6e4d4'], [1500, 500, STR.rFp, '#eeeeee']].forEach(([a, b, lab, c]) => {
      s.el('rect', { x: px(a), y: Y - 25, width: px(b) - px(a), height: 34, style: `fill:${c}` }); s.txt((px(a) + px(b)) / 2, Y - 2, T(lab), 8, 'middle', 'var(--text)', 600);
    });
    s.el('line', { x1: X0, y1: Y + 9, x2: X0 + W, y2: Y + 9, style: 'stroke:var(--muted)' });
    [4000, 3000, 2000, 1500, 1000, 500].forEach(v => { s.el('line', { x1: px(v), y1: Y + 9, x2: px(v), y2: Y + 13, style: 'stroke:var(--muted)' }); s.txt(px(v), Y + 23, NW(v), 7.5, 'middle', 'var(--muted)', 600); });
    s.txt(X0 + W, Y + 34, 'ν̃ / cm⁻¹', 8, 'end', 'var(--muted)', 700);
    if (st.mode === 'vib' && !st.hide) { const x = px(nu(st.bond)); s.el('path', { d: `M${x},${Y - 28} l-5,-8 h10 z`, style: 'fill:#c44832' }); s.txt(x, Y - 40, BONDS[st.bond].lab, 9, 'middle', '#c44832', 700); }
    if (st.mode === 'spec' && !st.hide) SPEC[st.mol].forEach(([c, , d]) => s.el('line', { x1: px(c), y1: Y + 42, x2: px(c), y2: Y + 42 + 40 * d, style: 'stroke:#5a4fb3;stroke-width:2' }));
  }
  function update() {
    const M = st.mode;
    ctl.bond.el.style.display = M === 'vib' && !locked('bond') ? '' : 'none'; ctl.mol.el.style.display = M === 'spec' && !locked('mol') ? '' : 'none';
    ['bond', 'mol'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro;
    if (M === 'vib') {
      see('b:' + st.bond); const B = BONDS[st.bond];
      ro = T(STR.roV).replace('{b}', B.lab).replace('{k}', N(B.k, 1)).replace('{m}', N(mu(st.bond), 2)).replace('{v}', st.hide ? '?' : NW(nu10(st.bond)) + ' cm⁻¹');
    } else {
      see('m:' + st.mol);
      ro = T(STR.roS).replace('{s}', T(STR[st.mol])).replace('{b}', st.hide ? '?' : SPEC[st.mol].map(([c, w, , l]) => `${NW(c)} cm⁻¹${l ? ' (' + (l === 'bend' ? T(STR.bend) : l) + (w > 150 ? ', ' + T(STR.br) : '') + ')' : ''}`).join(', '));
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
      ['mode', 'bond', 'mol'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.55, 1.5), target: V(0, 0.38, 0), fov: 34, minDistance: 0.7, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45 });
  const { scene, camera, controls } = bench;
  /* --- vib --- */
  const gV = new THREE.Group(); scene.add(gV);
  const balls = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.35 })); gV.add(m); return m; });
  const springPts = 120, springGeo = new THREE.BufferGeometry(); springGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(springPts * 3), 3));
  const spring = new THREE.Line(springGeo, new THREE.LineBasicMaterial({ color: 0x8a6a2a })); gV.add(spring);
  const albl = [bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) }), bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) })];
  /* --- spec --- */
  const gS = new THREE.Group(); scene.add(gS);
  const BW = 1.3, BH = 0.5, BX = -BW / 2, BY = 0.12;
  const board = new THREE.Mesh(new THREE.BoxGeometry(BW + 0.12, BH + 0.16, 0.02), new THREE.MeshStandardMaterial({ color: 0xf7f6f1, roughness: 0.9 })); board.position.set(0, BY + BH / 2, -0.02); gS.add(board);
  const vx = v => BX + BW * (4000 - v) / 3500, ty = t => BY + BH * t;
  gS.add(rod(V(BX, BY, 0), V(BX + BW, BY, 0), 0x777777, 0.003)); gS.add(rod(V(BX, BY, 0), V(BX, BY + BH, 0), 0x777777, 0.003));
  const ticks = [4000, 3000, 2000, 1500, 1000, 500].map(v => { gS.add(rod(V(vx(v), BY - 0.012, 0), V(vx(v), BY, 0), 0x777777, 0.002)); const l = bench.label(V(vx(v), BY - 0.035, 0.01), { offset: V(0, 0, 0) }); l.text = NW(v); return l; });
  const ax = bench.label(V(BX + BW - 0.02, BY - 0.075, 0.01), { offset: V(0, 0, 0) }); ax.text = 'ν̃ / cm⁻¹'; ticks.push(ax);
  const ayl = bench.label(V(BX - 0.03, BY + BH + 0.03, 0.01), { offset: V(0, 0, 0) });
  let curve = null;
  const blbl = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  const vmark = [0, 1, 2, 3].map(() => { const g = new THREE.Mesh(new THREE.BoxGeometry(0.002, BH * 0.98, 0.001), new THREE.MeshBasicMaterial({ color: 0x5a4fb3, transparent: true, opacity: 0.25 })); g.position.set(0, BY + BH * 0.51, 0.006); g.visible = false; gS.add(g); return g; });
  let mode = '', skey = '', bkey = '';
  const t0 = performance.now();
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode !== mode) {
      mode = st.mode; skey = ''; gV.visible = mode === 'vib'; gS.visible = mode === 'spec';
      const cam = mode === 'vib' ? [V(0, 0.42, 1.0), V(0, 0.3, 0)] : [V(0, 0.45, 1.45), V(0, 0.38, 0)];
      camera.position.copy(cam[0]); controls.target.copy(cam[1]); controls.update();
    }
    albl.forEach(l => l.show(mode === 'vib')); ayl.show(mode === 'spec'); ticks.forEach(l => l.show(mode === 'spec')); ayl.text = T(STR.trans);
    if (mode === 'vib') {
      const B = BONDS[st.bond];
      if (st.bond !== bkey) { bkey = st.bond; [B.a, B.b].forEach(([e], i) => { balls[i].material.color.set(ACOL[e]); balls[i].scale.setScalar(AR[e]); albl[i].text = e; }); }
      const m1 = B.a[1], m2 = B.b[1], amp = 0.05, time = (performance.now() - t0) / 1000;
      const w = 2 * Math.PI * nu(st.bond) / 1500;   // visual: 3000 cm⁻¹ ↔ 2 Hz
      const x = amp * Math.sin(w * time), r0 = 0.26;
      const xa = -r0 * m2 / (m1 + m2) - x * m2 / (m1 + m2), xb = r0 * m1 / (m1 + m2) + x * m1 / (m1 + m2);   // centre of mass fixed
      balls[0].position.set(xa, 0.34, 0); balls[1].position.set(xb, 0.34, 0);
      albl[0].retarget(balls[0].position); albl[1].retarget(balls[1].position);
      const a = xa + AR[B.a[0]], b = xb - AR[B.b[0]], P = springGeo.attributes.position, turns = 3 + Math.round(B.k / 2);
      for (let i = 0; i < springPts; i++) { const u = i / (springPts - 1), ph = u * turns * 2 * Math.PI, rr = 0.022; P.setXYZ(i, a + (b - a) * u, 0.34 + rr * Math.sin(ph), rr * Math.cos(ph)); }
      P.needsUpdate = true;
    } else {
      const k = st.mol + st.hide;
      if (k !== skey) {
        skey = k; if (curve) { gS.remove(curve); curve.geometry.dispose(); }
        const pts = []; for (let v = 4000; v >= 500; v -= 10) pts.push(V(vx(v), ty(trans(st.mol, v)), 0.01));
        curve = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 700, 0.005, 6), new THREE.MeshStandardMaterial({ color: 0x5a4fb3 })); gS.add(curve);
        const named = SPEC[st.mol].filter(b => b[3]); vmark.forEach(m => { m.visible = false; });
        blbl.forEach((l, i) => { const b = named[i]; if (!b || st.hide) { l.show(false); return; } l.show(true); l.retarget(V(vx(b[0]), ty(1) + 0.04, 0.02)); vmark[i].visible = true; vmark[i].position.x = vx(b[0]); l.text = (b[3] === 'bend' ? T(STR.bend) : b[3]) + ' ' + NW(b[0]); });
      }
    }
    if (mode !== 'spec') blbl.forEach(l => l.show(false));
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.ir3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
