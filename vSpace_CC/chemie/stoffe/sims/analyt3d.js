/* Stoffe und Teilchen – Analytik / 仪器分析 / chemical analysis (ES module).
   mode 'flame': Bunsen burner flame coloured by a salt (none, Li, Na, K, Ca, Sr, Ba, Cu, Na + K). spec shows the line
       spectrum (main visible emission lines, simplified; for Ca, Sr, Ba and Cu partly bands of molecules in the flame).
       cobalt: blue cobalt glass in front of the flame, transmits only λ < 500 nm and λ > 650 nm (Na yellow is absorbed).
       ref: a hidden sample 'X' (its spectrum is shown as a reference row; X = Li). 'match' when the chosen salt has the
       same lines as X and the spectroscope is on.
   mode 'beer': photometer with KMnO₄ solution, c = 0 … 0.40 mmol/L, path d = 0.5 / 1 / 2 cm, λ = 450 / 525 / 600 nm.
       Lambert–Beer A = ε · c · d with ε(450) = 250, ε(525) = 2400, ε(600) = 400 L·mol⁻¹·cm⁻¹ (rounded model values);
       T = 10^(−A). sample 'X' has c = 0.25 mmol/L (not shown).
   mode 'ms': schematic 180° magnetic-sector mass spectrometer and the spectrum of HCl, Cl₂, Br₂, CH₃Br (molecular ions
       only, ¹³C neglected; isotopes ³⁵Cl 75.8 %, ³⁷Cl 24.2 %, ⁷⁹Br 50.7 %, ⁸¹Br 49.3 %) or ethanol (M⁺ and main fragments,
       rounded). The landing points are spread out for clarity (not to scale).
   apply(cfg) keys: mode, salt, spec, cobalt, ref, c, d, lam, sample, sub, hide, reset, locked (any control key)
   seen: 'f:<salt>', 'sp:<salt>' (spec on), 'co:<salt>' (cobalt on), 'match' · 'b:<c>:<d>:<lam>', 'x:<d>:<lam>' · 'm:<sub>'.
   Registers window.Sims.analyt3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { rod } from '../../../mathe/vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  salt: L3('Salz', '盐', 'Salt'), none: L3('ohne', '无', 'none'), NaK: L3('Na + K', 'Na + K', 'Na + K'),
  spec: L3('Spektroskop', '分光镜', 'Spectroscope'), cobalt: L3('Cobaltglas', '钴玻璃', 'Cobalt glass'),
  c: L3('Konzentration c in mmol/L', '浓度 c（mmol/L）', 'Concentration c in mmol/L'), d: L3('Schichtdicke d', '液层厚度 d', 'Path length d'), lam: L3('Wellenlänge λ', '波长 λ', 'Wavelength λ'),
  sample: L3('Probe', '样品', 'Sample'), std: L3('Standard', '标准溶液', 'Standard'), X: L3('Probe X', '样品 X', 'Sample X'),
  sub: L3('Stoff', '物质', 'Substance'), ethanol: L3('Ethanol', '乙醇', 'ethanol'),
  col: { none: L3('fast farblos (blassblau)', '几乎无色（淡蓝）', 'almost colourless (pale blue)'), Li: L3('karminrot', '洋红色', 'crimson'), Na: L3('gelb', '黄色', 'yellow'), K: L3('fahlviolett', '浅紫色', 'pale violet'),
    Ca: L3('ziegelrot', '砖红色', 'brick red'), Sr: L3('rot', '红色', 'red'), Ba: L3('fahlgrün', '黄绿色', 'pale green'), Cu: L3('grün', '绿色', 'green'), NaK: L3('gelb', '黄色', 'yellow') },
  roF: L3('Flammenfarbe: {c}.', '焰色：{c}。', 'Flame colour: {c}.'), roCo: L3(' Durch das Cobaltglas: {c}.', '透过钴玻璃：{c}。', ' Through the cobalt glass: {c}.'),
  coNone: L3('kaum etwas zu sehen', '几乎看不到颜色', 'hardly anything visible'), coViolet: L3('violett-rosa', '紫红色', 'violet-pink'), coRed: L3('purpurrot', '紫红色', 'purple-red'),
  roLines: L3(' Linien: {l} nm.', '谱线：{l} nm。', ' Lines: {l} nm.'), match: L3(' Gleiche Linien wie Probe X ✓', '与样品 X 的谱线相同 ✓', ' Same lines as sample X ✓'),
  specOff: L3('Spektroskop einschalten, um das Spektrum zu sehen', '打开分光镜即可看到光谱', 'Switch on the spectroscope to see the spectrum'),
  roB: L3('A = lg(I₀/I) = {A} · Transmission T = I/I₀ = {T} %', 'A = lg(I₀/I) = {A} · 透光率 T = I/I₀ = {T} %', 'A = lg(I₀/I) = {A} · transmission T = I/I₀ = {T} %'),
  roBX: L3('Probe X: A = {A}', '样品 X：A = {A}', 'Sample X: A = {A}'),
  calib: L3('Kalibriergerade A(c) bei d = {d} cm, λ = {l} nm', '校准曲线 A(c)，d = {d} cm，λ = {l} nm', 'Calibration line A(c) at d = {d} cm, λ = {l} nm'),
  roM: L3('{s}: Peaks bei m/z = {p}', '{s}：峰位于 m/z = {p}', '{s}: peaks at m/z = {p}'), base: L3('Basispeak', '基峰', 'base peak'),
  msK: L3('Massenspektrum: relative Häufigkeit über m/z', '质谱图：相对丰度与 m/z', 'Mass spectrum: relative abundance vs m/z'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Messung', '测量', 'Measurement')
};
/* ---------- data ---------- */
export const SALTS = ['none', 'Li', 'Na', 'K', 'Ca', 'Sr', 'Ba', 'Cu', 'NaK'];
export const LINES = {
  none: [], Li: [[670.8, 1], [610.4, 0.25]], Na: [[589.0, 1]], K: [[766.5, 1], [769.9, 0.8], [404.4, 0.35]],
  Ca: [[622, 1], [554, 0.6], [422.7, 0.4]], Sr: [[606, 0.6], [650, 0.7], [662, 0.8], [675, 0.6], [460.7, 0.5]],
  Ba: [[524, 1], [514, 0.7], [553.5, 0.6]], Cu: [[510, 0.6], [515, 0.8], [522, 1], [529, 0.7], [538, 0.5]]
};
LINES.NaK = [...LINES.Na, ...LINES.K];
const FLAME = { none: 0x4f6fff, Li: 0xd4143c, Na: 0xffb000, K: 0xc08cff, Ca: 0xff5a1f, Sr: 0xff2020, Ba: 0xa6e86a, Cu: 0x22d6a0, NaK: 0xffb000 };
const coPass = l => l < 500 || l > 650;
function coColour(salt) {
  const ls = LINES[salt].filter(([l]) => coPass(l));
  if (!ls.length) return ['coNone', 0x2a3a90];
  const red = ls.some(([l]) => l > 650), blue = ls.some(([l]) => l < 500);
  return red && blue ? ['coViolet', 0xb05cff] : red ? ['coRed', 0xa0205a] : ['coViolet', 0x7a5cff];
}
export function wl2rgb(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else r = 1;
  const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
  return `rgb(${Math.round(255 * r * f)},${Math.round(255 * g * f)},${Math.round(255 * b * f)})`;
}
const EPS = { 450: 250, 525: 2400, 600: 400 };
export const absorb = (cm, d, lam) => EPS[lam] * cm / 1000 * d;     // c in mmol/L
const CX = 0.25;
const ISO = { Cl: [[35, 0.758], [37, 0.242]], Br: [[79, 0.5069], [81, 0.4931]] };
function combos(parts) {       // parts: list of [[m, p], ...] per atom → peaks {m: p}
  let acc = { 0: 1 };
  parts.forEach(iso => { const nx = {}; for (const m in acc) iso.forEach(([mi, pi]) => { const k = +m + mi; nx[k] = (nx[k] || 0) + acc[m] * pi; }); acc = nx; });
  return acc;
}
export function peaks(sub) {
  let P;
  if (sub === 'HCl') P = combos([[[1, 1]], ISO.Cl]);
  else if (sub === 'Cl2') P = combos([ISO.Cl, ISO.Cl]);
  else if (sub === 'Br2') P = combos([ISO.Br, ISO.Br]);
  else if (sub === 'CH3Br') P = combos([[[15, 1]], ISO.Br]);
  else P = { 46: 22, 45: 50, 31: 100, 29: 25, 27: 22, 15: 8 };
  const mx = Math.max(...Object.values(P));
  return Object.keys(P).map(Number).sort((a, b) => a - b).map(m => [m, P[m] / mx * 100]);
}
export const SUBS = ['HCl', 'Cl2', 'Br2', 'CH3Br', 'ethanol'];
const subName = s => s === 'ethanol' ? T(STR.ethanol) : { HCl: 'HCl', Cl2: 'Cl₂', Br2: 'Br₂', CH3Br: 'CH₃Br' }[s];

/* ---------- flat ---------- */
function makeFlat(init) {
  const st = Object.assign({ mode: 'flame', salt: 'Na', spec: false, cobalt: false, ref: false, c: 0.2, d: 1, lam: 525, sample: 'std', sub: 'ethanol', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const guard = (k, f) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } f(v); update(); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.salt = Controls.segmented({ label: () => T(STR.salt), value: st.salt, options: SALTS.map(s => ({ value: s, label: () => s === 'none' ? T(STR.none) : s === 'NaK' ? T(STR.NaK) : s })), onChange: guard('salt', v => { st.salt = v; }) });
    ctl.salt.el.classList.add('ctl-wrap');
    ['spec', 'cobalt'].forEach(k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = v; }) }); });
    ctl.sample = Controls.segmented({ label: () => T(STR.sample), value: st.sample, options: ['std', 'X'].map(s => ({ value: s, label: () => T(STR[s]) })), onChange: guard('sample', v => { st.sample = v; }) });
    ctl.c = Controls.slider({ label: () => T(STR.c), min: 0, max: 0.4, step: 0.05, value: st.c, format: v => N(v, 2), onChange: v => { if (locked('c')) return; st.c = Math.round(v * 20) / 20; update(); } });
    ctl.d = Controls.segmented({ label: () => T(STR.d), value: st.d, options: [0.5, 1, 2].map(v => ({ value: v, label: () => N(v, v < 1 ? 1 : 0) + ' cm' })), onChange: guard('d', v => { st.d = v; }) });
    ctl.lam = Controls.segmented({ label: () => T(STR.lam), value: st.lam, options: [450, 525, 600].map(v => ({ value: v, label: () => v + ' nm' })), onChange: guard('lam', v => { st.lam = v; }) });
    ctl.sub = Controls.segmented({ label: () => T(STR.sub), value: st.sub, options: SUBS.map(s => ({ value: s, label: () => subName(s) })), onChange: guard('sub', v => { st.sub = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.salt.el, ctl.spec.el, ctl.cobalt.el, ctl.sample.el, ctl.c.el, ctl.d.el, ctl.lam.el, ctl.sub.el, readout);
  }
  function update() {
    const M = st.mode, H = st.hide, vis = (k, on) => { ctl[k].el.style.display = on && !locked(k) ? '' : 'none'; };
    ['salt', 'spec', 'cobalt'].forEach(k => vis(k, M === 'flame')); ['sample', 'd', 'lam'].forEach(k => vis(k, M === 'beer')); vis('c', M === 'beer' && st.sample === 'std'); vis('sub', M === 'ms');
    ['salt', 'spec', 'cobalt', 'sample', 'c', 'd', 'lam', 'sub'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'flame') {
      see('f:' + st.salt); if (st.spec) see('sp:' + st.salt); if (st.cobalt) see('co:' + st.salt);
      const match = st.ref && st.spec && st.salt === 'Li'; if (match) see('match');
      ro = T(STR.roF).replace('{c}', T(STR.col[st.salt])) + (st.cobalt ? T(STR.roCo).replace('{c}', T(STR[coColour(st.salt)[0]])) : '')
        + (st.spec && LINES[st.salt].length ? T(STR.roLines).replace('{l}', [...new Set(LINES[st.salt].map(([l]) => Math.round(l)))].sort((a, b) => b - a).join(', ')) : '') + (match ? T(STR.match) : '');
    } else if (M === 'beer') {
      const cm = st.sample === 'X' ? CX : st.c, A = absorb(cm, st.d, st.lam);
      if (st.sample === 'X') { see(`x:${st.d}:${st.lam}`); ro = T(STR.roBX).replace('{A}', N(A, 2)); }
      else { see(`b:${st.c}:${st.d}:${st.lam}`); ro = T(STR.roB).replace('{A}', N(A, 2)).replace('{T}', N(100 * Math.pow(10, -A), 0)); }
    } else {
      see('m:' + st.sub); const P = peaks(st.sub), top = P.reduce((a, b) => b[1] > a[1] ? b : a);
      ro = T(STR.roM).replace('{s}', subName(st.sub)).replace('{p}', P.map(([m, p]) => `${m} (${N(p, 0)} %)`).join(', ')) + ` · ${T(STR.base)}: ${top[0]}`;
    }
    if (H) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function specRow(s, y, lines, label) {
    const X = l => 40 + (l - 380) / 400 * 290;
    s.txt(36, y + 13, label, 9, 'end', 'var(--muted)', 700);
    s.el('rect', { x: 40, y, width: 290, height: 20, style: 'fill:#111' });
    lines.forEach(([l, w]) => s.el('rect', { x: X(l) - 1.2, y, width: 2.4, height: 20, style: `fill:${wl2rgb(l)};opacity:${0.35 + 0.65 * w}` }));
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg), M = st.mode, H = st.hide;
    if (M === 'flame') {
      svg.setAttribute('viewBox', '0 0 340 130');
      // continuous reference spectrum
      const X = l => 40 + (l - 380) / 400 * 290;
      for (let l = 380; l < 780; l += 4) s.el('rect', { x: X(l), y: 14, width: 290 / 100 + 0.3, height: 12, style: `fill:${wl2rgb(l)}` });
      [400, 500, 600, 700].forEach(l => s.txt(X(l), 10, l + ' nm', 8, 'middle', 'var(--muted)', 500));
      if (st.spec && !H) specRow(s, 40, LINES[st.salt], st.salt === 'none' ? '–' : st.salt === 'NaK' ? 'Na+K' : st.salt);
      else s.txt(185, 54, T(STR.specOff), 9, 'middle', 'var(--muted)', 500);
      if (st.ref) specRow(s, 78, LINES.Li, 'X');
    } else if (M === 'beer') {
      svg.setAttribute('viewBox', '0 0 340 170');
      const x0 = 46, x1 = 320, y0 = 140, y1 = 24, X = c => x0 + c / 0.4 * (x1 - x0), Amax = Math.max(1, absorb(0.4, st.d, st.lam)), Y = a => y0 - a / Amax * (y0 - y1);
      s.txt(183, 14, T(STR.calib).replace('{d}', N(st.d, st.d < 1 ? 1 : 0)).replace('{l}', st.lam), 9, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1 - 4, style: 'stroke:var(--muted)' });
      [0, 0.1, 0.2, 0.3, 0.4].forEach(c => s.txt(X(c), y0 + 12, N(c, 1), 8.5, 'middle', 'var(--muted)', 500)); s.txt(x1, y0 + 24, 'c / (mmol/L)', 8.5, 'end', 'var(--muted)', 600);
      for (let a = 0; a <= Amax + 1e-9; a += Amax > 1.5 ? 0.5 : 0.2) s.txt(x0 - 4, Y(a) + 3, N(a, 1), 8.5, 'end', 'var(--muted)', 500); s.txt(x0 - 4, y1 - 8, 'A', 9, 'end', 'var(--muted)', 700);
      s.el('line', { x1: X(0), y1: Y(0), x2: X(0.4), y2: Y(absorb(0.4, st.d, st.lam)), style: 'stroke:#8a3f8f;stroke-width:1.6' });
      if (!H) {
        if (st.sample === 'X') { const A = absorb(CX, st.d, st.lam); s.el('line', { x1: x0, y1: Y(A), x2: x1, y2: Y(A), style: 'stroke:#c44832;stroke-dasharray:4 3' }); s.txt(x1, Y(A) - 4, `X: A = ${N(A, 2)}`, 9, 'end', '#c44832', 700); }
        else { const A = absorb(st.c, st.d, st.lam); s.el('circle', { cx: X(st.c), cy: Y(A), r: 4, style: 'fill:#c44832' }); }
      }
    } else {
      svg.setAttribute('viewBox', '0 0 340 160');
      const P = peaks(st.sub), lo = P[0][0], hi = P[P.length - 1][0], pad = Math.max(3, (hi - lo) * 0.12), x0 = 30, x1 = 325, y0 = 128, X = m => x0 + (m - lo + pad) / (hi - lo + 2 * pad) * (x1 - x0);
      s.txt(178, 14, T(STR.msK), 9.5, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.txt(x1, y0 + 26, 'm/z', 9, 'end', 'var(--muted)', 700);
      if (H) { s.txt(178, 80, '?', 22, 'middle', 'var(--muted)', 700); return; }
      let lastX = -99, low = false;
      P.forEach(([m, p]) => { const h = p / 100 * 95, x = X(m); low = x - lastX < 14 ? !low : false; lastX = x; s.el('rect', { x: x - 3, y: y0 - h, width: 6, height: h, style: 'fill:#2f6fae' }); s.txt(x, y0 + (low ? 22 : 12), String(m), 8.5, 'middle', 'var(--text)', 600); s.txt(x + (low ? 7 : 0), y0 - h - 4, N(p, 0), 8, low ? 'start' : 'middle', 'var(--muted)', 500); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'salt', 'spec', 'cobalt', 'ref', 'c', 'd', 'lam', 'sample', 'sub'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { flame: [V(0.05, 0.62, 1.4), V(0, 0.36, 0)], beer: [V(0.25, 0.8, 1.35), V(0, 0.33, 0)], ms: [V(0.5, 1.25, 1.35), V(0.5, 0.25, 0.1)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.flame[0], target: CAM.flame[1], fov: 34, minDistance: 0.5, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5, metalness: 0.1 }, o));
  const glow = (c, op) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false });
  const box = (w, h, d, m, x, y, z, parent) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); parent.add(b); return b; };
  /* flame */
  const fl = new THREE.Group(); scene.add(fl);
  { const base = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.03, 32), std(0x555b63, { metalness: 0.5 })); base.position.y = 0.015; fl.add(base);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.3, 24), std(0x9aa0a8, { metalness: 0.7, roughness: 0.3 })); tube.position.y = 0.18; fl.add(tube); }
  const flm = (c, op) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide });
  const outer = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.3, 32, 1, true), flm(0xffb000, 0.6)); outer.position.y = 0.33 + 0.15; fl.add(outer);
  const outer2 = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.22, 32, 1, true), flm(0xffb000, 0.5)); outer2.position.y = 0.33 + 0.11; fl.add(outer2);
  const inner = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.07, 24, 1, true), glow(0x3a6aff, 0.8)); inner.position.y = 0.33 + 0.035; fl.add(inner);
  fl.add(rod(V(0.34, 0.56, 0.05), V(0.035, 0.43, 0.0), 0x8d939b, 0.004));
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 8), std(0xeeeeee)); bead.position.set(0.035, 0.43, 0); fl.add(bead);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.34, 0.006), new THREE.MeshStandardMaterial({ color: 0x1d3cc0, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false })); glass.position.set(0, 0.45, 0.24); fl.add(glass);
  /* photometer */
  const ph = new THREE.Group(); scene.add(ph);
  box(1.3, 0.04, 0.24, std(0x3c4148), 0, 0.02, 0, ph);
  box(0.14, 0.16, 0.16, std(0x2c3138), -0.56, 0.16, 0, ph);
  const lampGlow = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), glow(0xfff3c0, 0.9)); lampGlow.position.set(-0.48, 0.2, 0); ph.add(lampGlow);
  const filt = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.01, 32), new THREE.MeshBasicMaterial({ color: 0x40ff40, transparent: true, opacity: 0.7 })); filt.rotation.z = Math.PI / 2; filt.position.set(-0.33, 0.2, 0); ph.add(filt);
  box(0.13, 0.17, 0.16, std(0x2c3138), 0.55, 0.16, 0, ph);
  const beam1 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 16), glow(0x40ff40, 0.55)); beam1.rotation.z = Math.PI / 2; ph.add(beam1);
  const beam2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 16), glow(0x40ff40, 0.55)); beam2.rotation.z = Math.PI / 2; ph.add(beam2);
  const cuv = new THREE.Group(); ph.add(cuv);
  const cuvGlass = new THREE.Mesh(new THREE.BoxGeometry(1, 0.26, 0.11), new THREE.MeshStandardMaterial({ color: 0xdde8f0, transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false })); cuvGlass.position.y = 0.2; cuv.add(cuvGlass);
  const liq = new THREE.Mesh(new THREE.BoxGeometry(1, 0.2, 0.1), new THREE.MeshStandardMaterial({ color: 0x8a1a8a, transparent: true, opacity: 0.5, roughness: 0.2, depthWrite: false })); liq.position.y = 0.17; cuv.add(liq);
  const lab = bench.label(V(0.55, 0.26, 0.08), { offset: V(0, 0.07, 0) });
  /* mass spectrometer */
  const ms = new THREE.Group(); scene.add(ms);
  const MY = 0.22, Z0 = 0.35;
  box(1.25, 0.03, 0.95, std(0x3c4148), 0.5, 0.015, 0.0, ms);
  box(0.1, 0.1, 0.18, std(0x2c3138), 0, MY, Z0 + 0.2, ms);
  [-1, 1].forEach(s => { const p = box(1.08, 0.012, 0.62, new THREE.MeshStandardMaterial({ color: s > 0 ? 0xb84a3a : 0x3a5fb8, transparent: true, opacity: 0.22, depthWrite: false }), 0.52, MY + s * 0.07, Z0 - 0.31, ms); p.renderOrder = 2; });
  box(1.0, 0.04, 0.02, std(0x777e86), 0.55, MY, Z0 + 0.02, ms);
  const msDyn = new THREE.Group(); ms.add(msDyn);
  let ions = [];
  let k0 = '', mode0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    fl.visible = M === 'flame'; ph.visible = M === 'beer'; ms.visible = M === 'ms'; lab.show(M === 'beer');
    const k = JSON.stringify([M, st.salt, st.cobalt, st.c, st.d, st.lam, st.sample, st.sub, st.hide]);
    if (k === k0) return; k0 = k;
    if (M === 'flame') {
      const c = st.cobalt ? coColour(st.salt)[1] : FLAME[st.salt];
      outer.material.color.setHex(c); outer2.material.color.setHex(c);
      outer.material.opacity = st.salt === 'none' || (st.cobalt && coColour(st.salt)[0] === 'coNone') ? 0.2 : 0.7; outer2.material.opacity = outer.material.opacity * 0.85;
      glass.visible = st.cobalt; bead.visible = st.salt !== 'none';
    } else if (M === 'beer') {
      const cm = st.sample === 'X' ? CX : st.c, A = absorb(cm, st.d, st.lam), Tr = Math.pow(10, -A);
      const lc = new THREE.Color(wl2rgb(st.lam)); filt.material.color.copy(lc); beam1.material.color.copy(lc); beam2.material.color.copy(lc);
      const w = st.d * 0.09; cuv.position.x = 0; cuvGlass.scale.x = w + 0.012; liq.scale.x = w;
      liq.material.opacity = Math.min(0.92, 0.08 + 2.0 * cm); liq.visible = cm > 0;
      const xa = -0.33, xb = -w / 2, xc = w / 2, xd = 0.49;
      beam1.scale.y = xb - xa; beam1.position.set((xa + xb) / 2, 0.2, 0);
      beam2.scale.y = xd - xc; beam2.position.set((xc + xd) / 2, 0.2, 0); beam2.material.opacity = 0.55 * Tr; beam2.visible = Tr > 0.01;
      lab.text = st.hide ? 'A = ?' : `A = ${N(A, 2)}`;
    } else {
      msDyn.clear(); ions = [];
      if (!st.hide) {
        const P = peaks(st.sub), lo = P[0][0], hi = P[P.length - 1][0];
        P.forEach(([m, p], i) => {
          const xl = hi === lo ? 0.6 : 0.2 + 0.8 * (m - lo) / (hi - lo), r = xl / 2, col = new THREE.Color().setHSL(0.6 - 0.5 * (hi === lo ? 0 : (m - lo) / (hi - lo)), 0.75, 0.5);
          const h = 0.02 + 0.3 * p / 100; const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, h, 0.025), new THREE.MeshStandardMaterial({ color: col })); bar.position.set(xl, MY + 0.03 + h / 2, Z0 + 0.04); msDyn.add(bar);
          const pts = []; for (let a = 0; a <= 64; a++) { const t = Math.PI * a / 64; pts.push(V(r - r * Math.cos(t), MY, Z0 - r * Math.sin(t))); }
          const path = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.35 + 0.5 * p / 100 })); msDyn.add(path);
          const n = Math.max(1, Math.round(6 * p / 100));
          for (let j = 0; j < n; j++) { const dot = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 8), new THREE.MeshBasicMaterial({ color: col })); msDyn.add(dot); ions.push({ dot, r, ph: j / n + i * 0.137 }); }
        });
      }
    }
  }
  bench.onFrame(() => {
    const t = performance.now() / 1000;
    if (fl.visible) { const f = 1 + 0.06 * Math.sin(t * 13) + 0.04 * Math.sin(t * 7.3); outer.scale.set(1, f, 1); outer2.scale.set(1, 2 - f, 1); }
    if (ms.visible) ions.forEach(o => { const u = ((t * 0.35 + o.ph) % 1); if (u < 0.25) o.dot.position.set(0, MY, Z0 + 0.2 - 0.8 * u); else { const a = Math.PI * (u - 0.25) / 0.75; o.dot.position.set(o.r - o.r * Math.cos(a), MY, Z0 - o.r * Math.sin(a)); } });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.analyt3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
