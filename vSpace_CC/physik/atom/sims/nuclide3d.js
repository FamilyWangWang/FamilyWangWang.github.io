/* Atom- & Kernphysik – Nuklidkarte / 核素图 / chart of nuclides (ES module).
   Model: Weizsäcker (liquid-drop) mass formula, a_V = 15.75, a_S = 17.8, a_C = 0.711, a_A = 23.7, a_P = 11.18 MeV
   (pairing ±a_P/√A). Atomic masses M = Z·m_H + N·m_n − B (m_H = 938.783, m_n = 939.565 MeV/c², m_e = 0.511).
   mode 'valley': every nuclide with 6 ≤ A ≤ 260 whose energy lies less than 15 MeV above the lowest isobar (same A) is a
       column on the N–Z plane; height = that energy ΔE, so the β-stable nuclei form the floor of a valley. Colour: black
       β-stable, blue neutron-rich (β⁻), red proton-rich (β⁺/EC), teal both possible (odd-odd), violet stable Z > 83 (all real nuclei there are radioactive,
       mainly α). Slider A highlights an isobar row; slider Z picks a nuclide on it (readout: decay and Q value).
       The model ignores shell effects (e.g. Tc and Pm have no stable isotopes in reality).
   mode 'chain': the uranium-238 series to lead-206 with real half-lives; stepper k = 0 … 14 walks it on the chart.
   mode 'drop': the nucleus as a drop of A nucleons; toggles add the surface, Coulomb, asymmetry and pairing terms to
       the volume term; the SVG shows B/A(A) along the valley and measured values.
   apply(cfg) keys: mode, A, Z, k, surf, coul, asym, pair, hide, reset, locked
   seen: 'v:<A>:<Z>' · 'c:<k>' · 'd:<A>:<terms>' (terms = letters of the active terms, e.g. 'VSCAP').
   Registers window.Sims.nuclide3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const SYM = ['n', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Y', 'Zr', 'Nb', 'Mo', 'Tc', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te', 'I', 'Xe', 'Cs', 'Ba', 'La', 'Ce', 'Pr', 'Nd', 'Pm', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu', 'Hf', 'Ta', 'W', 'Re', 'Os', 'Ir', 'Pt', 'Au', 'Hg', 'Tl', 'Pb', 'Bi', 'Po', 'At', 'Rn', 'Fr', 'Ra', 'Ac', 'Th', 'Pa', 'U', 'Np', 'Pu', 'Am', 'Cm', 'Bk', 'Cf', 'Es', 'Fm'];
const STR = {
  A: L3('Massenzahl A (Isobare)', '质量数 A（同量异位素）', 'Mass number A (isobars)'), Z: L3('Ordnungszahl Z', '质子数 Z', 'Atomic number Z'),
  k: L3('Zerfallsschritt', '衰变步骤', 'Decay step'), Ad: L3('Massenzahl A', '质量数 A', 'Mass number A'),
  surf: L3('Oberflächenterm', '表面项', 'Surface term'), coul: L3('Coulombterm', '库仑项', 'Coulomb term'), asym: L3('Asymmetrieterm', '不对称项', 'Asymmetry term'), pair: L3('Paarungsterm', '对能项', 'Pairing term'),
  both: L3('β⁻-Zerfall zu {to} (Q = {q} MeV) oder β⁺/Elektroneneinfang zu {to2} (Q = {q2} MeV) – beides möglich', 'β⁻ 衰变为 {to}（Q = {q} MeV）或 β⁺/电子俘获为 {to2}（Q = {q2} MeV）——两种都可能', 'β⁻ decay to {to} (Q = {q} MeV) or β⁺/electron capture to {to2} (Q = {q2} MeV) – both are possible'),
  stab: L3('stabil', '稳定', 'stable'),
  stable: L3('stabil (im Modell)', '稳定（模型中）', 'stable (in the model)'), bm: L3('β⁻-Zerfall zu {to}, Q = {q} MeV', 'β⁻ 衰变为 {to}，Q = {q} MeV', 'β⁻ decay to {to}, Q = {q} MeV'),
  bp: L3('β⁺-Zerfall bzw. Elektroneneinfang zu {to}, Q = {q} MeV', 'β⁺ 衰变或电子俘获为 {to}，Q = {q} MeV', 'β⁺ decay or electron capture to {to}, Q = {q} MeV'),
  heavy: L3(' – real zerfallen alle Kerne mit Z > 83 (meist α)', '——实际上 Z > 83 的核都会衰变（多为 α）', ' – in reality all nuclei with Z > 83 decay (mostly α)'),
  roV: L3('{nuc}: Z = {Z}, N = {N} · {E} MeV über dem tiefsten Isobar · {dec} (Werte aus dem Tröpfchenmodell)', '{nuc}：Z = {Z}，N = {N} · 比最低的同量异位素高 {E} MeV · {dec}（液滴模型数值）', '{nuc}: Z = {Z}, N = {N} · {E} MeV above the lowest isobar · {dec} (liquid-drop model values)'),
  none: L3('Zu A = {A} gibt es keinen Kern mit diesem Z im Bild.', 'A = {A} 时图中没有这个 Z 的核。', 'For A = {A} there is no nucleus with this Z in the picture.'),
  roC: L3('{nuc} · Halbwertszeit {t} · bisher {a} α- und {b} β⁻-Zerfälle', '{nuc} · 半衰期 {t} · 到目前为止 {a} 次 α 衰变、{b} 次 β⁻ 衰变', '{nuc} · half-life {t} · so far {a} α and {b} β⁻ decays'),
  roCend: L3('{nuc} ist stabil – Ende der Reihe · insgesamt {a} α- und {b} β⁻-Zerfälle', '{nuc} 是稳定的——衰变系结束 · 共 {a} 次 α 衰变、{b} 次 β⁻ 衰变', '{nuc} is stable – end of the series · in total {a} α and {b} β⁻ decays'),
  roD: L3('A = {A}: B/A = {ba} MeV pro Nukleon · {s} % der Nukleonen liegen an der Oberfläche', 'A = {A}：B/A = {ba} MeV/核子 · {s} % 的核子位于表面', 'A = {A}: B/A = {ba} MeV per nucleon · {s} % of the nucleons lie on the surface'),
  parab: L3('Energie der Isobare A = {A} über dem tiefsten (MeV)', '同量异位素 A = {A} 的能量（比最低者高，MeV）', 'Energy of the isobars A = {A} above the lowest (MeV)'),
  chainT: L3('Uran-Radium-Reihe', '铀–镭衰变系', 'Uranium–radium series'), baT: L3('Bindungsenergie pro Nukleon B/A (MeV)', '比结合能 B/A（MeV）', 'Binding energy per nucleon B/A (MeV)'),
  meas: L3('Messwerte', '实测值', 'measured'), even: L3('Z gerade', 'Z 为偶数', 'Z even'), odd: L3('Z ungerade', 'Z 为奇数', 'Z odd'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schemV: L3('Isobare', '同量异位素', 'Isobars'), schemC: L3('Zerfallsreihe', '衰变系', 'Decay series'), schemD: L3('Tröpfchenmodell', '液滴模型', 'Liquid drop')
};
const aV = 15.75, aS = 17.8, aC = 0.711, aA = 23.7, aP = 11.18, mH = 938.783, mN = 939.565, mE = 0.511;
export function bind(Z, A, t = { S: 1, C: 1, A: 1, P: 1 }) {
  const Nn = A - Z; let B = aV * A;
  if (t.S) B -= aS * A ** (2 / 3);
  if (t.C) B -= aC * Z * (Z - 1) / A ** (1 / 3);
  if (t.A) B -= aA * (Nn - Z) ** 2 / A;
  if (t.P) B += (Z % 2 === 0 && Nn % 2 === 0 ? 1 : Z % 2 === 1 && Nn % 2 === 1 ? -1 : 0) * aP / Math.sqrt(A);
  return B;
}
export const mass = (Z, A) => Z * mH + (A - Z) * mN - bind(Z, A);
export function isobar(A) {                     // Z → ΔE above the lowest isobar, for Z with 1 ≤ Z < A
  const out = []; for (let Z = 1; Z < A && Z <= 100; Z++) out.push([Z, mass(Z, A)]);
  const mn = Math.min(...out.map(o => o[1])); return out.map(([Z, m]) => ({ Z, dE: m - mn }));
}
export function decayOf(Z, A) {
  const m = mass(Z, A), qm = Z < 100 ? m - mass(Z + 1, A) : -1, qp = Z > 1 ? m - mass(Z - 1, A) : -1;
  if (qm > 0 && qp > 0) return { kind: 'both', q: qm, q2: qp, to: Z + 1, to2: Z - 1 };
  if (qm > 0) return { kind: 'bm', q: qm, to: Z + 1 };
  if (qp > 0) return { kind: 'bp', q: qp, to: Z - 1 };
  return { kind: 'st' };
}
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');
export const nucName = (Z, A) => sup(A) + SYM[Z];
export const CHAIN = [[92, 238, 'α', '4,47·10⁹ a'], [90, 234, 'β', '24,1 d'], [91, 234, 'β', '1,17 min'], [92, 234, 'α', '2,45·10⁵ a'], [90, 230, 'α', '7,54·10⁴ a'],
  [88, 226, 'α', '1600 a'], [86, 222, 'α', '3,82 d'], [84, 218, 'α', '3,10 min'], [82, 214, 'β', '26,8 min'], [83, 214, 'β', '19,9 min'], [84, 214, 'α', '164 µs'],
  [82, 210, 'β', '22,2 a'], [83, 210, 'β', '5,01 d'], [84, 210, 'α', '138 d'], [82, 206, '', '']];
const loc = t => t.replace(/,/g, N(1.5, 1)[1]);   // half-lives are written with a decimal comma
const MEAS = [[4, 7.07], [12, 7.68], [16, 7.98], [27, 8.33], [56, 8.79], [90, 8.71], [120, 8.50], [150, 8.26], [208, 7.87], [238, 7.57]];
export const zValley = A => { let best = 1, bm = Infinity; for (let Z = 1; Z < A; Z++) { const m = mass(Z, A); if (m < bm) { bm = m; best = Z; } } return best; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'valley', A: 56, Z: 26, k: 0, surf: true, coul: true, asym: true, pair: true, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const terms = () => 'V' + (st.surf ? 'S' : '') + (st.coul ? 'C' : '') + (st.asym ? 'A' : '') + (st.pair ? 'P' : '');
  const tObj = () => ({ S: st.surf, C: st.coul, A: st.asym, P: st.pair });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    ctl.A = Controls.slider({ label: () => T(st.mode === 'drop' ? STR.Ad : STR.A), min: 6, max: 240, step: 1, value: st.A, format: v => N(v, 0), onChange: guard('A', v => { st.A = Math.round(v); }) });
    ctl.Z = Controls.slider({ label: () => T(STR.Z), min: 1, max: 100, step: 1, value: st.Z, format: v => N(v, 0) + ' (' + (SYM[Math.round(v)] || '') + ')', onChange: guard('Z', v => { st.Z = Math.round(v); }) });
    ctl.k = Controls.stepper({ label: () => T(STR.k), min: 0, max: CHAIN.length - 1, value: st.k, onChange: guard('k', v => { st.k = v; }) });
    ['surf', 'coul', 'asym', 'pair'].forEach(k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = v; }) }); });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...['A', 'Z', 'k', 'surf', 'coul', 'asym', 'pair'].map(k => ctl[k].el), readout);
  }
  function update() {
    const M = st.mode, show = { A: M !== 'chain', Z: M === 'valley', k: M === 'chain', surf: M === 'drop', coul: M === 'drop', asym: M === 'drop', pair: M === 'drop' };
    Object.keys(show).forEach(k => { ctl[k].el.style.display = show[k] && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'valley') {
      see(`v:${st.A}:${st.Z}`);
      const row = isobar(st.A).find(o => o.Z === st.Z);
      if (!row || row.dE > 15) ro = T(STR.none).replace('{A}', st.A);
      else {
        const d = decayOf(st.Z, st.A);
        const dec = d.kind === 'st' ? T(STR.stable) + (st.Z > 83 ? T(STR.heavy) : '') : d.kind === 'both' ? T(STR.both).replace('{to}', nucName(d.to, st.A)).replace('{q}', N(d.q, 2)).replace('{to2}', nucName(d.to2, st.A)).replace('{q2}', N(d.q2, 2)) : T(d.kind === 'bm' ? STR.bm : STR.bp).replace('{to}', nucName(d.to, st.A)).replace('{q}', N(d.q, 1));
        ro = T(STR.roV).replace('{nuc}', nucName(st.Z, st.A)).replace('{Z}', st.Z).replace('{N}', st.A - st.Z).replace('{E}', N(row.dE, 1)).replace('{dec}', dec);
      }
    } else if (M === 'chain') {
      see(`c:${st.k}`);
      const [Z, A, , t] = CHAIN[st.k]; const done = CHAIN.slice(0, st.k), a = done.filter(c => c[2] === 'α').length, b = done.length - a;
      ro = (st.k === CHAIN.length - 1 ? T(STR.roCend) : T(STR.roC).replace('{t}', loc(t))).replace('{nuc}', nucName(Z, A)).replace('{a}', a).replace('{b}', b);
    } else {
      see(`d:${st.A}:${terms()}`);
      const Z = zValley(st.A), ba = bind(Z, st.A, tObj()) / st.A;
      ro = T(STR.roD).replace('{A}', st.A).replace('{ba}', N(ba, 2)).replace('{s}', N(Math.round(surfFrac(st.A) * 100), 0));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170');
    if (st.mode === 'valley') {
      const rows = isobar(st.A).filter(o => o.dE <= 15), z0 = rows[0].Z, z1 = rows[rows.length - 1].Z;
      const X = z => 34 + (z - z0 + 0.5) / (z1 - z0 + 1) * 290, Y = e => 140 - e / 15 * 112;
      s.txt(170, 13, T(STR.parab).replace('{A}', st.A), 9, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: 30, y1: 140, x2: 326, y2: 140, style: 'stroke:var(--muted)' }); [0, 5, 10, 15].forEach(e => s.txt(27, Y(e) + 3, String(e), 8, 'end', 'var(--muted)', 500));
      const step = Math.max(1, Math.ceil((z1 - z0 + 1) / 12));
      rows.forEach(o => { if ((o.Z - z0) % step === 0) s.txt(X(o.Z), 152, SYM[o.Z], 7.5, 'middle', 'var(--muted)', 500); });
      s.txt(326, 164, 'Z →', 8, 'end', 'var(--muted)', 600);
      if (st.hide) return;
      rows.forEach(o => { s.el('circle', { cx: X(o.Z), cy: Y(o.dE), r: o.Z === st.Z ? 4.5 : 3, style: `fill:${o.Z % 2 ? '#c44832' : '#2c63b8'};${o.Z === st.Z ? 'stroke:#111;stroke-width:1.5' : ''}` }); });
      s.el('circle', { cx: 230, cy: 24, r: 3, style: 'fill:#2c63b8' }); s.txt(236, 27, T(STR.even), 8, 'start', 'var(--muted)', 500);
      s.el('circle', { cx: 282, cy: 24, r: 3, style: 'fill:#c44832' }); s.txt(288, 27, T(STR.odd), 8, 'start', 'var(--muted)', 500);
    } else if (st.mode === 'chain') {
      s.txt(170, 13, T(STR.chainT), 9.5, 'middle', 'var(--muted)', 600);
      CHAIN.forEach((c, i) => { const col = i % 2 ? 1 : 0, x = 14 + Math.floor(i / 5) * 110, y = 34 + (i % 5) * 26; const cur = i === st.k, past = i < st.k;
        s.txt(x, y, nucName(c[0], c[1]), 10, 'start', cur ? '#b03a2e' : past ? 'var(--text)' : 'var(--muted)', cur ? 800 : 600);
        if (c[2] && (past || st.k >= CHAIN.length - 1)) s.txt(x + 40, y, '→ ' + c[2] + (c[2] === 'β' ? '⁻' : ''), 9, 'start', c[2] === 'α' ? '#b07c14' : '#2c63b8', 700);
        s.txt(x, y + 10, loc(c[3]) || T(STR.stab), 7.5, 'start', 'var(--muted)', 500); void col; });
    } else {
      const X = a => 34 + a / 240 * 290, Y = b => 140 - (b - 5) / 11 * 120;
      s.txt(170, 13, T(STR.baT), 9, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: 30, y1: 140, x2: 326, y2: 140, style: 'stroke:var(--muted)' });
      [5, 8, 12, 16].forEach(b => s.txt(27, Y(b) + 3, String(b), 8, 'end', 'var(--muted)', 500)); [0, 60, 120, 180, 240].forEach(a => s.txt(X(a), 152, String(a), 8, 'middle', 'var(--muted)', 500)); s.txt(326, 164, 'A →', 8, 'end', 'var(--muted)', 600);
      MEAS.forEach(([a, b]) => s.el('circle', { cx: X(a), cy: Y(b), r: 2.6, style: 'fill:none;stroke:#111;stroke-width:1.2' })); s.txt(320, 30, '○ ' + T(STR.meas), 8, 'end', 'var(--muted)', 500);
      if (st.hide) return;
      let d = ''; for (let a = 6; a <= 240; a += 2) { const b = bind(zValley(a), a, tObj()) / a; d += (a === 6 ? 'M' : 'L') + X(a).toFixed(1) + ',' + Y(Math.max(5, Math.min(16, b))).toFixed(1); }
      s.el('path', { d, style: 'fill:none;stroke:#3e7d3a;stroke-width:1.8' });
      const b0 = bind(zValley(st.A), st.A, tObj()) / st.A; s.el('circle', { cx: X(st.A), cy: Y(Math.max(5, Math.min(16, b0))), r: 4, style: 'fill:#b03a2e' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'A', 'Z', 'k', 'surf', 'coul', 'asym', 'pair'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}
/* nucleons packed as a ball: the A fcc lattice points closest to the centre; surface nucleons have < 12 neighbours */
const dropCache = {};
export function dropPoints(A) {
  if (dropCache[A]) return dropCache[A];
  const pts = []; for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) for (let k = -8; k <= 8; k++) if ((i + j + k) % 2 === 0) pts.push([i / Math.SQRT2, j / Math.SQRT2, k / Math.SQRT2]);
  pts.sort((a, b) => (a[0] ** 2 + a[1] ** 2 + a[2] ** 2) - (b[0] ** 2 + b[1] ** 2 + b[2] ** 2) || a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const sel = pts.slice(0, A);   // nearest-neighbour distance is 1; a nucleon with fewer than 12 neighbours lies on the surface
  const out = sel.map(p => ({ p, surf: sel.filter(q => q !== p && (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 + (q[2] - p[2]) ** 2 < 1.02).length < 12 }));
  return (dropCache[A] = out);
}
const surfFrac = A => { const d = dropPoints(A); return d.filter(o => o.surf).length / d.length; };

/* ---------- 3D ---------- */
const CAM = { valley: [V(0.05, 1.85, 1.05), V(0.05, 0, 0)], chain: [V(0.62, 0.45, 0.04), V(0.6, 0.01, -0.38)], drop: [V(0.12, 0.42, 0.62), V(0, 0.3, 0)] };
const CS = 0.011, NOFF = 80, ZOFF = 50;                              // chart cell, centre (N 80, Z 50)
const cellPos = (Z, Nn) => [(Nn - NOFF) * CS, -(Z - ZOFF) * CS];      // x along N, z towards the viewer for small Z
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.valley[0], target: CAM.valley[1], fov: 34, minDistance: 0.3, maxDistance: 6, designAspect: 1.6, maxPolar: 1.45 });
  const { scene, camera, controls } = bench;
  /* chart */
  const chart = new THREE.Group(); chart.position.y = 0.012; scene.add(chart);
  const base = new THREE.Mesh(new THREE.BoxGeometry(170 * CS, 0.01, 110 * CS), new THREE.MeshStandardMaterial({ color: 0xf2efe6 })); base.position.set((85 - NOFF) * CS, -0.005, -(52 - ZOFF) * CS); chart.add(base);
  const cells = []; for (let A = 6; A <= 260; A++) isobar(A).forEach(o => { if (o.dE <= 15 && A - o.Z >= 0) cells.push({ Z: o.Z, A, dE: o.dE, d: decayOf(o.Z, A) }); });
  const box = new THREE.BoxGeometry(CS * 0.92, 1, CS * 0.92); box.translate(0, 0.5, 0);
  const inst = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ roughness: 0.6 }), cells.length); chart.add(inst);
  const HS = 0.008, m4 = new THREE.Matrix4(), col = new THREE.Color();
  const baseCol = c => c.d.kind === 'st' ? (c.Z > 83 ? 0x8a3fa8 : 0x1a1a1a) : c.d.kind === 'bm' ? 0x3a73c4 : c.d.kind === 'both' ? 0x2a9d8f : 0xd0533e;
  cells.forEach((c, i) => { const [x, z] = cellPos(c.Z, c.A - c.Z); m4.makeScale(1, 0.004 + c.dE * HS, 1).setPosition(x, 0, z); inst.setMatrixAt(i, m4); });
  const marker = new THREE.Mesh(new THREE.ConeGeometry(CS * 1.4, CS * 3, 12), new THREE.MeshStandardMaterial({ color: 0xf2c200, emissive: 0x6a5200 })); marker.rotation.x = Math.PI; chart.add(marker);
  const lM = bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) });
  const axN = bench.label(V((165 - NOFF) * CS, 0, (ZOFF + 2) * CS), { offset: V(0, 0.02, 0) }), axZ = bench.label(V(-NOFF * CS - 0.05, 0, -(100 - ZOFF) * CS), { offset: V(0, 0.02, 0) });
  const nzLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(...[cellPos(0, 0)[0], 0.002, cellPos(0, 0)[1]]), V(cellPos(100, 100)[0], 0.002, cellPos(100, 100)[1])]), new THREE.LineDashedMaterial({ color: 0x666666, dashSize: 0.02, gapSize: 0.012 }));
  nzLine.computeLineDistances(); chart.add(nzLine);
  const lNZ = bench.label(V(cellPos(100, 100)[0], 0.01, cellPos(100, 100)[1]), { offset: V(0, 0.03, 0) }); lNZ.text = 'N = Z';
  const path = new THREE.Group(); chart.add(path);
  const isoLine = new THREE.Mesh(new THREE.BoxGeometry(1, 0.003, CS * 0.9), new THREE.MeshBasicMaterial({ color: 0xf2c200 })); chart.add(isoLine);
  /* drop */
  const dg = new THREE.Group(); scene.add(dg);
  const nucGeo = new THREE.SphereGeometry(0.5, 14, 10);
  const pM = new THREE.MeshStandardMaterial({ color: 0xc8463a, roughness: 0.45 }), nM = new THREE.MeshStandardMaterial({ color: 0x9aa2ab, roughness: 0.45 });
  const pMs = new THREE.MeshStandardMaterial({ color: 0xff9a7a, roughness: 0.45 }), nMs = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, roughness: 0.45 });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); k0 = ''; }
    chart.visible = M !== 'drop'; dg.visible = M === 'drop';
    lM.show(M !== 'drop' && !st.hide); axN.show(M === 'valley'); axZ.show(M === 'valley'); lNZ.show(M === 'valley');
    axN.text = 'N →'; axZ.text = 'Z ↑';
    const k = JSON.stringify([M, st.A, st.Z, st.k, st.surf, st.coul, st.asym, st.pair, st.hide]);
    if (k === k0) return; k0 = k;
    if (M === 'valley' || M === 'chain') {
      const inChain = new Set(CHAIN.map(c => c[0] + ':' + c[1]));
      cells.forEach((c, i) => {
        col.setHex(baseCol(c));
        if (M === 'valley') { if (c.A !== st.A) col.lerp(new THREE.Color(0xf2efe6), 0.2); }
        else if (!inChain.has(c.Z + ':' + c.A)) col.lerp(new THREE.Color(0xf2efe6), 0.8);
        inst.setColorAt(i, col);
      });
      chart.scale.y = M === 'chain' ? 0.25 : 1;
      isoLine.visible = M === 'valley';
      if (M === 'valley') { const zs = isobar(st.A).filter(o => o.dE <= 15).map(o => o.Z), za = Math.min(...zs) - 3, zb = Math.max(...zs) + 3, p1 = cellPos(za, st.A - za), p2 = cellPos(zb, st.A - zb);
        const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]); isoLine.scale.x = L; isoLine.position.set((p1[0] + p2[0]) / 2, 0.002, (p1[1] + p2[1]) / 2); isoLine.rotation.y = -Math.atan2(p2[1] - p1[1], p2[0] - p1[0]); }
      inst.instanceColor.needsUpdate = true;
      path.clear();
      let tZ, tA;
      if (M === 'valley') { tZ = st.Z; tA = st.A; }
      else {
        [tZ, tA] = CHAIN[st.k];
        for (let i = 0; i < st.k; i++) { const [z1, a1, kind] = CHAIN[i], [z2, a2] = CHAIN[i + 1], p1 = cellPos(z1, a1 - z1), p2 = cellPos(z2, a2 - z2);
          const dir = V(p2[0] - p1[0], 0, p2[1] - p1[1]), L = dir.length(); path.add(new THREE.ArrowHelper(dir.normalize(), V(p1[0], 0.06, p1[1]), L, kind === 'α' ? 0xd99a12 : 0x2c63b8, Math.min(0.02, L * 0.4), 0.01)); }
      }
      const cell = cells.find(c => c.Z === tZ && c.A === tA);
      const [x, z] = cellPos(tZ, tA - tZ), h = cell ? 0.004 + cell.dE * HS : 0.004;
      marker.visible = !st.hide && (M === 'chain' || !!cell); marker.position.set(x, h + CS * 2.2, z);
      lM.retarget(V(x, h + CS * 4, z)); lM.text = nucName(tZ, tA);
    } else {
      dg.clear();
      const A = st.A, Z = zValley(A), pts = dropPoints(A), d = 0.05 * Math.min(1, 3.2 / Math.cbrt(A));   // the drop is cut open (front half removed)
      // which nucleons are protons: spread evenly (every A/Z-th)
      pts.forEach((o, i) => { if (A > 12 && o.p[2] > 0.01) return; const isP = Math.floor((i + 1) * Z / A) > Math.floor(i * Z / A); const sm = st.surf && o.surf ? (isP ? pMs : nMs) : (isP ? pM : nM);
        const m = new THREE.Mesh(nucGeo, sm); m.scale.setScalar(d * 0.98); m.position.set(o.p[0] * d, 0.32 + o.p[1] * d, o.p[2] * d); dg.add(m); });
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.nuclide3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'valley' ? STR.schemV : st.mode === 'chain' ? STR.schemC : STR.schemD, STR.hint);
