/* Organische Chemie – Reaktionsmechanismen / 反应机理 / reaction mechanisms (ES module).
   One engine for several mechanisms. A scheme is a list of frames (atom positions in ångström, bonds, charges,
   radical electrons, curved arrows for the NEXT move); the view interpolates between frames.
   Schemes: 'radsub'  CH₄ + Cl₂ (light): chain start, two propagation steps, chain termination
            'add'     CH₂=CH₂ + Br₂: polarisation, bromonium ion, back-side attack of Br⁻, anti product
            'sn2'     OH⁻ + CH₃Br: one step through the transition state, Walden inversion
            'sn1'     (CH₃)₃C–Br + H₂O: carbocation, attack, oxonium ion, loss of H⁺
   Arrows: full head = electron pair moves; one-barbed head ("fishhook") = one electron moves.
   Bonds: order 1, 2 or 0.5 (partial bond in a transition state, dashed).
   apply(cfg) keys: scheme, f (jump to frame), light (radsub: frame 0 → 1 needs light), reset,
   locked (any of 'scheme', 'light', 'nav'), schemes (list offered in the scheme switch)
   seen: '<scheme>:<frame>' when a frame is reached. Registers window.Sims.mech3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { ELEM } from '../../shared/molecules.js';
import { V, tetraFrom } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  next: L3('Weiter ▶', '下一步 ▶', 'Next ▶'), back: L3('◀ Zurück', '◀ 上一步', '◀ Back'), again: L3('↺ Von vorn', '↺ 重新开始', '↺ From the start'),
  light: L3('Belichten (UV-Licht)', '光照（紫外光）', 'Light (UV)'), scheme: L3('Mechanismus', '机理', 'Mechanism'),
  dark: L3('Im Dunkeln reagiert das Gemisch nicht – schalte das Licht ein.', '在黑暗中混合物不反应——请打开光源。', 'In the dark the mixture does not react – switch the light on.'),
  ro: L3('Schritt {i} von {n}: {t}', '第 {i} 步，共 {n} 步：{t}', 'Step {i} of {n}: {t}'),
  hint: L3('Ziehen: drehen · Pfeil mit voller Spitze: Elektronenpaar · halbe Spitze: ein Elektron · gelber Punkt: ungepaartes Elektron', '拖动：旋转 · 全箭头：电子对移动 · 半箭头：单个电子移动 · 黄点：未成对电子', 'Drag: rotate · full arrowhead: electron pair · half arrowhead: one electron · yellow dot: unpaired electron'),
  schem: L3('Ablauf', '步骤', 'Steps'),
  sn2: L3('SN2 · CH₃Br', 'SN2 · CH₃Br', 'SN2 · CH₃Br'), sn1: L3('SN1 · (CH₃)₃CBr', 'SN1 · (CH₃)₃CBr', 'SN1 · (CH₃)₃CBr')
};

/* ---------- geometry ---------- */
const P = (x, y, z) => V(x, y, z);
const add = (a, d, l) => a.clone().addScaledVector(d.clone().normalize(), l);
// the three directions at an sp3 atom whose fourth bond points along ±x, first one turned to angle phi0 (deg, from +y towards +z)
const umb = (sx, phi0 = 0) => [0, 120, 240].map(a => { const f = (a + phi0) * Math.PI / 180; return V(-sx / 3, 0.9428 * Math.cos(f), 0.9428 * Math.sin(f)); });
const flatDirs = (phi0 = 0) => [0, 120, 240].map(a => { const f = (a + phi0) * Math.PI / 180; return V(0, Math.cos(f), Math.sin(f)); });

function radsub() {
  const C = P(0, 0, 0);
  const h0 = [P(-1.09, 0, 0), ...umb(-1).map(d => add(C, d, 1.09))]; // H1 points to −x, H2–H4 to the +x side
  const hPl = flatDirs().map(d => add(C, d, 1.08));
  const hInv = umb(1).map(d => add(C, d, 1.09));
  const a0 = P(-3.4, 0, 0), b0 = P(-5.39, 0, 0), c0 = P(3.3, 0.9, 0), d0 = add(c0, V(0.94, 0.34, 0), 1.99);
  const atoms = { C: 'C', H1: 'H', H2: 'H', H3: 'H', H4: 'H', Ca: 'Cl', Cb: 'Cl', Cc: 'Cl', Cd: 'Cl' };
  const base = { C: C, H1: h0[0], H2: h0[1], H3: h0[2], H4: h0[3], Ca: a0, Cb: b0, Cc: c0, Cd: d0 };
  const f = (pos, bonds, extra) => Object.assign({ pos: Object.assign({}, base, pos), bonds }, extra);
  const CH = ['H1', 'H2', 'H3', 'H4'].map(h => ['C', h, 1]);
  const f0 = f({}, [...CH, ['Ca', 'Cb', 1], ['Cc', 'Cd', 1]], { arrows: [{ from: ['Ca', 'Cb'], to: 'Ca', fish: true, bend: [0, 1, 0] }, { from: ['Ca', 'Cb'], to: 'Cb', fish: true, bend: [0, -1, 0] }], need: 'light' });
  const p1 = { Ca: P(-3.2, 0.3, 0), Cb: P(-5.8, -0.6, 0) };
  const f1 = f(p1, [...CH, ['Cc', 'Cd', 1]], { rad: { Ca: [0.5, 0.6, 0], Cb: [-0.6, -0.5, 0] },
    arrows: [{ from: 'Ca', to: ['Ca', 'H1'], fish: true, bend: [0, 1, 0], at: [-2.6, 0.2, 0] }, { from: ['C', 'H1'], to: ['Ca', 'H1'], fish: true, bend: [0, -1, 0], at: [-2.4, 0, 0] }, { from: ['C', 'H1'], to: 'C', fish: true, bend: [0, 0, 1] }] });
  const p2 = Object.assign({}, p1, { H1: P(-2.0, 0, 0), Ca: P(-3.27, 0, 0), H2: hPl[0], H3: hPl[1], H4: hPl[2] });
  const f2 = f(p2, [['C', 'H2', 1], ['C', 'H3', 1], ['C', 'H4', 1], ['Ca', 'H1', 1], ['Cc', 'Cd', 1]], { rad: { C: [0.55, 0, 0], Cb: [-0.6, -0.5, 0] },
    arrows: [{ from: 'C', to: ['C', 'Cc'], fish: true, bend: [0, 1, 0], at: [1.6, 0.4, 0] }, { from: ['Cc', 'Cd'], to: 'Cc', fish: true, bend: [0, 1, 0] }, { from: ['Cc', 'Cd'], to: 'Cd', fish: true, bend: [0, -1, 0] }] });
  const p3 = Object.assign({}, p2, { Cc: P(1.77, 0, 0), Cd: P(4.6, 1.9, 0), H2: hInv[0], H3: hInv[1], H4: hInv[2] });
  const f3 = f(p3, [['C', 'H2', 1], ['C', 'H3', 1], ['C', 'H4', 1], ['C', 'Cc', 1], ['Ca', 'H1', 1]], { rad: { Cd: [0.6, 0.5, 0], Cb: [-0.6, -0.5, 0] },
    arrows: [{ from: 'Cb', to: 'Cd', fish: true, bend: [0, 1, 0] }, { from: 'Cd', to: 'Cb', fish: true, bend: [0, 1.6, 0] }] });
  const p4 = Object.assign({}, p3, { Cb: P(-1.0, 3.0, 0), Cd: P(0.99, 3.0, 0) });
  const f4 = f(p4, [['C', 'H2', 1], ['C', 'H3', 1], ['C', 'H4', 1], ['C', 'Cc', 1], ['Ca', 'H1', 1], ['Cb', 'Cd', 1]], {});
  const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
  [f0, f1, f2, f3, f4].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'CH₄ + Cl₂'),
    T0('Kettenstart', '链引发', 'Chain initiation', L3('Cl–Cl  →  Cl• + •Cl   (Licht)', 'Cl–Cl  →  Cl• + •Cl   （光照）', 'Cl–Cl  →  Cl• + •Cl   (light)')),
    T0('Kettenfortpflanzung 1', '链增长 1', 'Chain propagation 1', 'Cl• + H–CH₃  →  H–Cl + •CH₃'),
    T0('Kettenfortpflanzung 2', '链增长 2', 'Chain propagation 2', '•CH₃ + Cl–Cl  →  CH₃–Cl + Cl•'),
    T0('Kettenabbruch', '链终止', 'Chain termination', 'Cl• + •Cl  →  Cl–Cl')][i]));
  return { atoms, frames: [f0, f1, f2, f3, f4], center: [-0.4, 1.0, 0], scale: 0.16, rotY: -0.3 };
}

function addBr() {
  const s60 = 0.866;
  const C1 = P(-0.67, 0, 0), C2 = P(0.67, 0, 0);
  const atoms = { C1: 'C', C2: 'C', Ha: 'H', Hb: 'H', Hc: 'H', Hd: 'H', Ba: 'Br', Bb: 'Br' };
  const pl = { C1, C2, Ha: add(C1, V(-0.5, 0, s60), 1.09), Hb: add(C1, V(-0.5, 0, -s60), 1.09), Hc: add(C2, V(0.5, 0, s60), 1.09), Hd: add(C2, V(0.5, 0, -s60), 1.09) };
  const CHb = [['C1', 'Ha', 1], ['C1', 'Hb', 1], ['C2', 'Hc', 1], ['C2', 'Hd', 1]];
  const f0 = { pos: Object.assign({}, pl, { Ba: P(0, 3.1, 0), Bb: P(0, 5.38, 0) }), bonds: [['C1', 'C2', 2], ...CHb, ['Ba', 'Bb', 1]] };
  const f1 = { pos: Object.assign({}, pl, { Ba: P(0, 2.6, 0), Bb: P(0, 4.95, 0) }), bonds: [['C1', 'C2', 2], ...CHb, ['Ba', 'Bb', 1]], charge: { Ba: 'δ+', Bb: 'δ−' },
    arrows: [{ from: ['C1', 'C2'], to: 'Ba', bend: [-1, 0, 0] }, { from: ['Ba', 'Bb'], to: 'Bb', bend: [1, 0, 0] }] };
  const C1b = P(-0.74, 0, 0), C2b = P(0.74, 0, 0), bend = (sx, sz) => V(sx * 0.5, -0.35, sz * 0.79);
  const br = { C1: C1b, C2: C2b, Ha: add(C1b, bend(-1, 1), 1.09), Hb: add(C1b, bend(-1, -1), 1.09), Hc: add(C2b, bend(1, 1), 1.09), Hd: add(C2b, bend(1, -1), 1.09), Ba: P(0, 1.85, 0) };
  const brB = [['C1', 'C2', 1], ...CHb, ['Ba', 'C1', 1], ['Ba', 'C2', 1]];
  const f2 = { pos: Object.assign({}, br, { Bb: P(3.8, 2.0, 2.2) }), bonds: brB, charge: { Ba: '+', Bb: '−' } };
  const f3 = { pos: Object.assign({}, br, { Bb: P(2.0, -2.4, 0) }), bonds: brB, charge: { Ba: '+', Bb: '−' },
    arrows: [{ from: 'Bb', to: 'C2', bend: [1, 0, 0] }, { from: ['C2', 'Ba'], to: 'Ba', bend: [1, 0.3, 0] }] };
  const D1 = P(-0.77, 0, 0), D2 = P(0.77, 0, 0), u1 = f => V(-1 / 3, 0.9428 * Math.cos(f * Math.PI / 180), 0.9428 * Math.sin(f * Math.PI / 180)), u2 = f => V(1 / 3, 0.9428 * Math.cos(f * Math.PI / 180), 0.9428 * Math.sin(f * Math.PI / 180));
  const f4 = { pos: { C1: D1, C2: D2, Ba: add(D1, u1(0), 1.94), Ha: add(D1, u1(120), 1.09), Hb: add(D1, u1(240), 1.09), Bb: add(D2, u2(180), 1.94), Hc: add(D2, u2(60), 1.09), Hd: add(D2, u2(300), 1.09) },
    bonds: [['C1', 'C2', 1], ...CHb, ['Ba', 'C1', 1], ['Bb', 'C2', 1]] };
  const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
  [f0, f1, f2, f3, f4].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'CH₂=CH₂ + Br–Br'),
    T0('Polarisierung', '极化', 'Polarisation', 'C=C  ···  Brᵟ⁺–Brᵟ⁻'),
    T0('Bromonium-Ion', '溴鎓离子', 'Bromonium ion', 'C₂H₄Br⁺  +  Br⁻'),
    T0('Angriff von der Rückseite', '从背面进攻', 'Attack from the back', L3('Br⁻  →  C (gegenüber vom Br⁺)', 'Br⁻  →  C（Br⁺ 的对侧）', 'Br⁻  →  C (opposite the Br⁺)')),
    T0('Produkt', '产物', 'Product', L3('BrCH₂–CH₂Br  (1,2-Dibromethan)', 'BrCH₂–CH₂Br（1,2-二溴乙烷）', 'BrCH₂–CH₂Br  (1,2-dibromoethane)'))][i]));
  return { atoms, frames: [f0, f1, f2, f3, f4], center: [0.6, 0.8, 0], scale: 0.12, rotY: 0.35 };
}

function sn2() {
  const C = P(0, 0, 0);
  const atoms = { C: 'C', Br: 'Br', H1: 'H', H2: 'H', H3: 'H', O: 'O', Ho: 'H' };
  const hs = (dirs, l) => ({ H1: add(C, dirs[0], l), H2: add(C, dirs[1], l), H3: add(C, dirs[2], l) });
  const CH = [['C', 'H1', 1], ['C', 'H2', 1], ['C', 'H3', 1]];
  const f0 = { pos: Object.assign({ C, Br: P(1.94, 0, 0), O: P(-4.2, 0, 0), Ho: P(-5.1, 0.33, 0) }, hs(umb(1, 0), 1.09)).valueOf(), bonds: [...CH, ['C', 'Br', 1], ['O', 'Ho', 1]], charge: { O: '−' },
    arrows: [{ from: 'O', to: 'C', bend: [0, 1, 0] }, { from: ['C', 'Br'], to: 'Br', bend: [0, -1, 0] }] };
  // hs(umb(1)) points the H atoms to −x? umb(sx) has x = −sx/3: with sx = 1 the H atoms lean away from Br (to −x)
  const f1 = { pos: Object.assign({ C, Br: P(2.35, 0, 0), O: P(-2.05, 0, 0), Ho: P(-2.95, 0.33, 0) }, hs(flatDirs(0), 1.08)), bonds: [...CH, ['C', 'Br', 0.5], ['C', 'O', 0.5], ['O', 'Ho', 1]], charge: { O: 'δ−', Br: 'δ−' } };
  const f2 = { pos: Object.assign({ C, Br: P(4.6, 0, 0), O: P(-1.43, 0, 0), Ho: P(-1.73, 0.91, 0) }, hs(umb(-1, 0), 1.09)), bonds: [...CH, ['C', 'O', 1], ['O', 'Ho', 1]], charge: { Br: '−' } };
  const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
  [f0, f1, f2].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'HO⁻  +  CH₃–Br'),
    T0('Übergangszustand', '过渡态', 'Transition state', '[ HO ··· CH₃ ··· Br ]⁻'),
    T0('Produkte', '产物', 'Products', 'HO–CH₃  +  Br⁻')][i]));
  return { atoms, frames: [f0, f1, f2], center: [0, 0.3, 0], scale: 0.17, rotY: -0.45 };
}

function sn1() {
  const C = P(0, 0, 0);
  const atoms = { C: 'C', Br: 'Br', O: 'O', W1: 'H', W2: 'H' };
  ['1', '2', '3'].forEach(k => { atoms['M' + k] = 'C'; ['a', 'b', 'c'].forEach(h => { atoms['H' + k + h] = 'H'; }); });
  const methyls = (dirs, pos) => dirs.forEach((d, i) => {
    const M = add(C, d, 1.54), k = String(i + 1); pos['M' + k] = M;
    tetraFrom(d.clone().negate(), 0.4).forEach((h, j) => { pos['H' + k + 'abc'[j]] = add(M, h, 1.09); });
  });
  const mb = []; ['1', '2', '3'].forEach(k => { mb.push(['C', 'M' + k, 1]); ['a', 'b', 'c'].forEach(h => mb.push(['M' + k, 'H' + k + h, 1])); });
  const water = (O, a = 52) => ({ O, W1: add(O, V(-Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180), 0), 0.96), W2: add(O, V(-Math.cos(a * Math.PI / 180), -Math.sin(a * Math.PI / 180), 0), 0.96) });
  const fr = (dirs, extra) => { const pos = Object.assign({ C }, extra); methyls(dirs, pos); return pos; };
  const WB = [['O', 'W1', 1], ['O', 'W2', 1]];
  const f0 = { pos: fr(umb(1, 0), Object.assign({ Br: P(1.94, 0, 0) }, water(P(-5.0, 0, 0)))), bonds: [...mb, ['C', 'Br', 1], ...WB], arrows: [{ from: ['C', 'Br'], to: 'Br', bend: [0, 1, 0] }] };
  const f1 = { pos: fr(flatDirs(0), Object.assign({ Br: P(4.9, 0, 0) }, water(P(-5.0, 0, 0)))), bonds: [...mb, ...WB], charge: { C: '+', Br: '−' } };
  const f2 = { pos: fr(flatDirs(0), Object.assign({ Br: P(4.9, 0, 0) }, water(P(-3.1, 0, 0)))), bonds: [...mb, ...WB], charge: { C: '+', Br: '−' }, arrows: [{ from: 'O', to: 'C', bend: [0, 0, 1] }] };
  const f3 = { pos: fr(umb(-1, 0), Object.assign({ Br: P(4.9, 0, 0) }, water(P(-1.47, 0, 0), 56))), bonds: [...mb, ['C', 'O', 1], ...WB], charge: { O: '+', Br: '−' },
    arrows: [{ from: ['O', 'W2'], to: 'O', bend: [0, 0, 1] }] };
  const w4 = water(P(-1.47, 0, 0), 56);
  const f4 = { pos: fr(umb(-1, 0), { Br: P(4.9, 0, 0), O: w4.O, W1: w4.W1, W2: P(-3.6, -2.6, 0) }), bonds: [...mb, ['C', 'O', 1], ['O', 'W1', 1]], charge: { W2: 'H⁺', Br: '−' } };
  const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
  [f0, f1, f2, f3, f4].forEach((f, i) => Object.assign(f, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', '(CH₃)₃C–Br  +  H₂O'),
    T0('Carbokation (langsam)', '碳正离子（慢）', 'Carbocation (slow)', '(CH₃)₃C⁺  +  Br⁻'),
    T0('Angriff des Wassers', '水分子进攻', 'Water attacks', L3('H₂O  →  C⁺ (eben gebaut)', 'H₂O  →  C⁺（平面结构）', 'H₂O  →  C⁺ (flat)')),
    T0('Oxonium-Ion', '氧鎓离子', 'Oxonium ion', '(CH₃)₃C–OH₂⁺'),
    T0('Produkt', '产物', 'Product', '(CH₃)₃C–OH  +  H⁺')][i]));
  return { atoms, frames: [f0, f1, f2, f3, f4], center: [-0.3, -0.2, 0], scale: 0.155, rotY: -0.6 };
}
export const SCHEMES = { radsub: radsub(), add: addBr(), sn2: sn2(), sn1: sn1() };

/* ---------- flat part ---------- */
const EQ = x => typeof x === 'string' ? x : T(x);
function makeFlat(init) {
  const st = Object.assign({ scheme: 'radsub', schemes: null, p: 0, target: null, light: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, bNext, bBack, bAgain, row, tLight, sScheme;
  const S = () => SCHEMES[st.scheme];
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.55, () => { if (st.target == null) see(st.scheme + ':' + Math.round(st.p)); update(); });
  const busy = () => st.target != null;
  const f = () => Math.round(st.p);
  const canNext = () => !busy() && f() < S().frames.length - 1 && !(S().frames[f()].need === 'light' && !st.light);
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    bBack = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!locked('nav') && !busy() && f() > 0) { st.p = f() - 1; see(st.scheme + ':' + f()); update(); } } });
    bNext = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!locked('nav') && canNext()) run(f() + 1); } });
    bAgain = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!locked('nav') && !busy()) { st.p = 0; update(); } } });
    row = el('div', { class: 'lens-ctl' }, bBack, bNext, bAgain);
    tLight = Controls.toggle({ label: () => T(STR.light), value: st.light, onChange: v => { if (locked('light')) { tLight.set(st.light); return; } st.light = v; update(); } });
    sScheme = Controls.segmented({ label: () => T(STR.scheme), value: st.scheme, options: ['sn2', 'sn1'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('scheme') || busy()) { sScheme.set(st.scheme); return; } st.scheme = v; st.p = 0; see(v + ':0'); update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sScheme.el, tLight.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), fr = S().frames, n = fr.length, rh = Math.min(36, 180 / n), cur = f();
    fr.forEach((x, i) => {
      const y = 8 + rh * i, on = i === cur && !busy(), done = i < cur || (i === cur && busy());
      if (i < n - 1) s.el('line', { x1: 16, y1: y + 10, x2: 16, y2: y + rh + 2, style: 'stroke:var(--muted);stroke-width:1.2;stroke-opacity:0.5' });
      s.el('circle', { cx: 16, cy: y + 10, r: 9, style: `fill:${on ? '#d0632c' : done ? '#2f6fae' : 'var(--surface, #fff)'};stroke:${on ? '#d0632c' : done ? '#2f6fae' : 'var(--muted)'};stroke-width:1.4` });
      s.txt(16, y + 14, String(i + 1), 10, 'middle', on || done ? '#fff' : 'var(--muted)', 700);
      s.txt(32, y + 11, T(x.t), 11, 'start', on ? 'var(--text)' : 'var(--muted)', on ? 800 : 600);
      s.txt(32, y + 25, EQ(x.eq), 10, 'start', on ? '#b4521f' : 'var(--muted)', 600);
    });
  }
  function update() {
    const fr = S().frames;
    bBack.textContent = T(STR.back); bNext.textContent = T(STR.next); bAgain.textContent = T(STR.again);
    bNext.disabled = !canNext(); bBack.disabled = busy() || f() === 0; bAgain.disabled = busy() || f() === 0;
    row.style.display = locked('nav') ? 'none' : '';
    tLight.set(st.light);
    tLight.el.style.display = st.scheme === 'radsub' && !locked('light') ? '' : 'none';
    sScheme.set(st.scheme);
    sScheme.el.style.display = st.schemes && st.schemes.length > 1 && !locked('scheme') ? '' : 'none';
    const cur = fr[f()];
    readout.textContent = (cur.need === 'light' && !st.light && !busy()) ? T(STR.dark) : T(STR.ro).replace('{i}', f() + 1).replace('{n}', fr.length).replace('{t}', T(cur.t) + ' – ' + EQ(cur.eq));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('schemes' in cfg) st.schemes = cfg.schemes;
      if ('scheme' in cfg) { st.scheme = cfg.scheme; st.target = null; st.p = 0; }
      if ('f' in cfg) { st.target = null; st.p = cfg.f; }
      if ('light' in cfg) st.light = cfg.light;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.75, 2.3), target: V(0, 0.48, 0), fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55 });
  const { scene } = bench;
  const holder = new THREE.Group(); scene.add(holder);
  const sph = new THREE.SphereGeometry(1, 28, 20), cyl = new THREE.CylinderGeometry(1, 1, 1, 14);
  const mats = {};
  const matOf = e => mats[e] || (mats[e] = new THREE.MeshStandardMaterial({ color: ELEM[e].color, roughness: 0.35, metalness: 0.05 }));
  const bondM = () => new THREE.MeshStandardMaterial({ color: 0xb9c0c7, roughness: 0.4, transparent: true });
  const dotM = new THREE.MeshStandardMaterial({ color: 0xffc928, emissive: 0x6a4a00, roughness: 0.3, transparent: true });
  const arrM = new THREE.MeshBasicMaterial({ color: 0xe0702a, side: THREE.DoubleSide });
  // lamp for the radical substitution
  const lamp = new THREE.Group(); scene.add(lamp); lamp.position.set(-0.9, 1.02, -0.15);
  const bulbM = new THREE.MeshStandardMaterial({ color: 0xcfd6ff, emissive: 0x000000, roughness: 0.2 });
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.12, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x3b434b, side: THREE.DoubleSide, metalness: 0.4 })); shade.position.y = 0.04; lamp.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 14), bulbM); lamp.add(bulb);
  const beamM = new THREE.MeshBasicMaterial({ color: 0xb69cff, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.9, 32, 1, true), beamM); beam.position.set(0, -0.48, 0); lamp.add(beam);
  lamp.rotation.z = -0.5;
  const uvL = new THREE.PointLight(0xb69cff, 0, 3); lamp.add(uvL);

  let atomsKey = '', atomMesh = {}, bondObj = {}, dots = {}, labs = {}, arrows = [], arrowKey = '';
  function clear() {
    Object.values(atomMesh).forEach(m => holder.remove(m)); Object.values(bondObj).forEach(b => holder.remove(b.g)); Object.values(dots).forEach(d => holder.remove(d));
    Object.values(labs).forEach(l => l.l.remove()); arrows.forEach(a => holder.remove(a));
    atomMesh = {}; bondObj = {}; dots = {}; labs = {}; arrows = []; arrowKey = '';
  }
  function setScheme(sc) {
    clear();
    for (const k in sc.atoms) { const e = sc.atoms[k], m = new THREE.Mesh(sph, matOf(e)); m.scale.setScalar(ELEM[e].r * 0.6); m.castShadow = true; holder.add(m); atomMesh[k] = m; }
    holder.scale.setScalar(sc.scale); holder.rotation.y = sc.rotY || 0;
    const c0 = V(...sc.center).applyAxisAngle(V(0, 1, 0), sc.rotY || 0).multiplyScalar(sc.scale);
    holder.position.set(-c0.x, 0.5 - c0.y, -c0.z);
  }
  function bondGeom(b, order) {
    b.g.clear(); b.parts = [];
    const n = order === 0.5 ? 5 : order;
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(cyl, b.m); m.castShadow = true; b.g.add(m); b.parts.push(m); }
    b.order = order;
  }
  function placeBond(b, A, B) {
    const d = B.clone().sub(A), L = d.length(), u = d.clone().normalize();
    let w = u.clone().cross(V(0, 0, 1)); if (w.length() < 0.2) w = u.clone().cross(V(0, 1, 0)); w.normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), u);
    if (b.order === 0.5) {
      b.parts.forEach((m, i) => { const s = (i + 0.5) / 5; m.position.copy(A).addScaledVector(d, s); m.quaternion.copy(q); m.scale.set(0.07, L / 5 * 0.5, 0.07); });
    } else {
      const off = b.order === 2 ? [-0.12, 0.12] : b.order === 3 ? [-0.16, 0, 0.16] : [0];
      b.parts.forEach((m, i) => { m.position.copy(A).add(B).multiplyScalar(0.5).addScaledVector(w, off[i]); m.quaternion.copy(q); m.scale.set(b.order > 1 ? 0.07 : 0.1, L, b.order > 1 ? 0.07 : 0.1); });
    }
  }
  const ends = (spec, pos) => Array.isArray(spec) ? pos[spec[0]].clone().add(pos[spec[1]]).multiplyScalar(0.5) : pos[spec].clone();
  function makeArrow(a, pos) {
    let A = ends(a.from, pos), B = a.at ? V(...a.at) : ends(a.to, pos);
    const AB = B.clone().sub(A), L = AB.length(), u = AB.clone().normalize();
    let n = V(...(a.bend || [0, 1, 0])); n.addScaledVector(u, -n.dot(u)); if (n.length() < 1e-3) n = V(0, 0, 1); n.normalize();
    if (!Array.isArray(a.from)) A.addScaledVector(n, 0.45).addScaledVector(u, 0.15);
    B.addScaledVector(n, 0.25).addScaledVector(u, Array.isArray(a.to) || a.at ? 0 : -0.45);
    const Cc = A.clone().add(B).multiplyScalar(0.5).addScaledVector(n, Math.max(0.6, 0.35 * L));
    const curve = new THREE.QuadraticBezierCurve3(A, Cc, B);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.055, 8, false), arrM));
    const dir = B.clone().sub(Cc).normalize(), n2 = n.clone().addScaledVector(dir, -n.dot(dir)).normalize();
    const base = B.clone().addScaledVector(dir, -0.42), pts = a.fish ? [B, base, base.clone().addScaledVector(n2, 0.24)] : [B, base.clone().addScaledVector(n2, 0.2), base.clone().addScaledVector(n2, -0.2)];
    const hg = new THREE.BufferGeometry().setFromPoints(pts); hg.setIndex([0, 1, 2]);
    g.add(new THREE.Mesh(hg, arrM));
    // second head face slightly thickened: a thin cone gives the head some body when seen edge-on
    holder.add(g); return g;
  }
  bench.onFrame(() => {
    const st = flat.state, sc = SCHEMES[st.scheme];
    if (st.scheme !== atomsKey) { atomsKey = st.scheme; setScheme(sc); }
    const on = st.scheme === 'radsub' && st.light;
    lamp.visible = st.scheme === 'radsub';
    bulbM.emissive.setHex(on ? 0x8f7bff : 0x000000); beamM.opacity = on ? 0.13 : 0; uvL.intensity = on ? 1.2 : 0;
    const n = sc.frames.length, p = Math.max(0, Math.min(n - 1, st.p)), i = Math.min(n - 2, Math.floor(p)), raw = p - i;
    const t = raw * raw * (3 - 2 * raw), A = sc.frames[i], B = sc.frames[i + 1];
    const pos = {};
    for (const k in sc.atoms) { pos[k] = A.pos[k].clone().lerp(B.pos[k], t); atomMesh[k].position.copy(pos[k]); }
    // bonds: union of both frames, fading in / out
    const want = {};
    A.bonds.forEach(([a, b, o]) => { want[a + '|' + b] = { a, b, oA: o, oB: 0 }; });
    B.bonds.forEach(([a, b, o]) => { const k = want[a + '|' + b] || want[b + '|' + a]; if (k) k.oB = o; else want[a + '|' + b] = { a, b, oA: 0, oB: o }; });
    for (const k in bondObj) if (!want[k]) { holder.remove(bondObj[k].g); delete bondObj[k]; }
    for (const k in want) {
      const w = want[k], order = t < 0.5 ? (w.oA || w.oB) : (w.oB || w.oA), op = w.oA && w.oB ? 1 : w.oA ? 1 - t : t;
      let b = bondObj[k]; if (!b) { b = bondObj[k] = { g: new THREE.Group(), m: bondM(), order: -1 }; holder.add(b.g); }
      if (b.order !== order) bondGeom(b, order);
      b.m.opacity = op; b.g.visible = op > 0.02; placeBond(b, pos[w.a], pos[w.b]);
    }
    // unpaired electrons
    const rk = new Set([...Object.keys(A.rad || {}), ...Object.keys(B.rad || {})]);
    for (const k in dots) if (!rk.has(k)) { holder.remove(dots[k]); delete dots[k]; }
    rk.forEach(k => {
      const ra = A.rad && A.rad[k], rb = B.rad && B.rad[k], wgt = ra && rb ? 1 : ra ? 1 - t : t, d = V(...((t < 0.5 ? ra || rb : rb || ra)));
      let m = dots[k]; if (!m) { m = dots[k] = new THREE.Mesh(sph, dotM); holder.add(m); }
      m.position.copy(pos[k]).addScaledVector(d.normalize(), 0.72); m.scale.setScalar(0.16 * Math.max(0.01, wgt));
    });
    // charges and arrows only while resting on a frame
    const rest = st.target == null && Math.abs(st.p - Math.round(st.p)) < 1e-6, F = sc.frames[Math.round(p)];
    const ch = rest ? (F.charge || {}) : {};
    for (const k in labs) if (!ch[k]) labs[k].l.show(false);
    for (const k in ch) {
      let L = labs[k]; if (!L) { L = labs[k] = { v: V(0, 0, 0), l: bench.label(V(0, 0, 0), { offset: V(0, 0.075, 0) }) }; L.l.retarget(L.v); }
      L.v.copy(pos[k]); holder.localToWorld(L.v); L.l.text = ch[k]; L.l.show(true);
    }
    const ak = rest ? st.scheme + ':' + Math.round(p) : '';
    if (ak !== arrowKey) { arrows.forEach(a => holder.remove(a)); arrows = []; arrowKey = ak; if (rest && F.arrows && !(F.need === 'light' && !st.light)) arrows = F.arrows.map(a => makeArrow(a, pos)); }
    if (rest && F.need === 'light' && arrows.length === 0 && st.light) { arrowKey = ''; }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.mech3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
