/* Organische Chemie – Reaktionsmechanismen / 反应机理 / reaction mechanisms (ES module).
   One engine for several mechanisms. A scheme is a list of frames (atom positions in ångström, bonds, charges,
   radical electrons, curved arrows for the NEXT move); the view interpolates between frames.
   Schemes: 'radsub'  CH₄ + Cl₂ (light): chain start, two propagation steps, chain termination
            'add'     CH₂=CH₂ + Br₂: polarisation, bromonium ion, back-side attack of Br⁻, anti product
            'sn2'     OH⁻ + CH₃Br: one step through the transition state, Walden inversion
            'sn1'     (CH₃)₃C–Br + H₂O: carbocation, attack, oxonium ion, loss of H⁺
            'sear'    C₆H₆ + Br₂ / FeBr₃: polarisation, σ complex (arenium ion), loss of H⁺ → bromobenzene
            'e2'      OH⁻ + CH₃CH₂Br: anti-periplanar H, one step → ethene;  'sn2e' the same start → ethanol
            'e1'      (CH₃)₃C–Br + H₂O: carbocation, water takes H⁺ → 2-methylpropene;  'e2t' OH⁻ + (CH₃)₃CBr in one step
            'an'      CH₃CHO + ⁻CN: nucleophilic attack on the carbonyl C (δ+), alkoxide, protonation by HCN → 2-hydroxypropanenitrile
            'radpol'  R• + 2 CH₂=CH₂ + •R: chain initiation, chain growth, termination by combination (R drawn as CH₃)
   Arrows: full head = electron pair moves; one-barbed head ("fishhook") = one electron moves.
   Bonds: order 1, 2, 3 or 0.5 (partial bond in a transition state, dashed).
   apply(cfg) keys: scheme, f (jump to frame), light (radsub: frame 0 → 1 needs light), reset,
   locked (any of 'scheme', 'light', 'nav', 'pick'), schemes (list offered in the scheme switch), noArrows (hide the arrows and the titles and equations of later steps – for predictions),
   pick (true: choose halogenoalkane sub = 'me' | 'pr' | 'te' and route way = 'S' | 'E' instead of a scheme – see PICK), sub, way
   seen: '<scheme>:<frame>' when a frame is reached, 'pick:<sub>-<way>' when a combination is chosen. Registers window.Sims.mech3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { ELEM } from '../../shared/molecules.js';
import { V, tetraFrom, sp3Two } from './orgkit.js';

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
  sn2: L3('SN2 · CH₃Br', 'SN2 · CH₃Br', 'SN2 · CH₃Br'), sn1: L3('SN1 · (CH₃)₃CBr', 'SN1 · (CH₃)₃CBr', 'SN1 · (CH₃)₃CBr'),
  e2: L3('E2 · CH₃CH₂Br', 'E2 · CH₃CH₂Br', 'E2 · CH₃CH₂Br'), e1: L3('E1 · (CH₃)₃CBr', 'E1 · (CH₃)₃CBr', 'E1 · (CH₃)₃CBr'),
  sn2e: L3('SN2 · CH₃CH₂Br', 'SN2 · CH₃CH₂Br', 'SN2 · CH₃CH₂Br'), e2t: L3('E2 · (CH₃)₃CBr', 'E2 · (CH₃)₃CBr', 'E2 · (CH₃)₃CBr'),
  an: L3('AN · Ethanal', 'AN · 乙醛', 'AN · ethanal'), radpol: L3('Polymerisation · Ethen', '聚合 · 乙烯', 'Polymerisation · ethene'),
  sear: L3('SE · Benzol', 'SE · 苯', 'SE · benzene'), radsub: L3('SR · CH₄', 'SR · CH₄', 'SR · CH₄'), add: L3('AE · Ethen', 'AE · 乙烯', 'AE · ethene'),
  sub: L3('Halogenalkan (mit OH⁻)', '卤代烷（与 OH⁻）', 'Halogenoalkane (with OH⁻)'), way: L3('Weg', '途径', 'Route'),
  me: L3('CH₃Br', 'CH₃Br', 'CH₃Br'), pr: L3('CH₃CH₂Br (primär)', 'CH₃CH₂Br（伯）', 'CH₃CH₂Br (primary)'), te: L3('(CH₃)₃CBr (tertiär)', '(CH₃)₃CBr（叔）', '(CH₃)₃CBr (tertiary)'),
  S: L3('Substitution', '取代', 'Substitution'), E: L3('Eliminierung', '消除', 'Elimination'),
  'me-S': L3('Hauptweg: SN2 – Methanol entsteht.', '主要途径：SN2——生成甲醇。', 'Main route: SN2 – methanol forms.'),
  'me-E': L3('Nicht möglich: In CH₃Br gibt es kein Nachbar-C-Atom, das ein H-Atom abgeben könnte.', '不可能：CH₃Br 中没有能失去 H 原子的相邻 C 原子。', 'Not possible: CH₃Br has no neighbouring C atom that could give up an H atom.'),
  'pr-S': L3('Hauptweg: SN2 – Ethanol entsteht.', '主要途径：SN2——生成乙醇。', 'Main route: SN2 – ethanol forms.'),
  'pr-E': L3('Nebenweg: E2 – nur wenig Ethen entsteht.', '次要途径：E2——只生成少量乙烯。', 'Minor route: E2 – only a little ethene forms.'),
  'te-S': L3('Kaum möglich: Drei Methylgruppen versperren die Rückseite – kein SN2.', '几乎不可能：三个甲基挡住了背面——不能发生 SN2。', 'Hardly possible: three methyl groups block the back side – no SN2.'),
  'te-E': L3('Hauptweg: E2 – 2-Methylpropen entsteht.', '主要途径：E2——生成 2-甲基丙烯。', 'Main route: E2 – 2-methylpropene forms.')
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
/* ---------- shared builders for eliminations ---------- */
// the three H atoms of a methyl group at M (bond from the parent along u); the first one turned as close as possible to ref
function methylH(M, u, ref, l = 1.09) {
  u = u.clone().normalize();
  const e1 = ref.clone().addScaledVector(u, -ref.dot(u)).normalize(), e2 = u.clone().cross(e1);
  return [0, 120, 240].map(a => { const f = a * Math.PI / 180; return M.clone().addScaledVector(u.clone().multiplyScalar(1 / 3).addScaledVector(e1, 0.9428 * Math.cos(f)).addScaledVector(e2, 0.9428 * Math.sin(f)), l); });
}
const MX = V(-1, 0, 0);
const lerpPos = (A, B, t) => { const o = {}; for (const k in A) o[k] = A[k].clone().lerp(B[k], t); return o; };
const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
// bromoethane: Br along +x, C2 above C1; H2a on C2 points straight to −x (anti to Br)
function ethylPos() {
  const C1 = P(0, 0, 0), d = umb(1, 0), C2 = add(C1, d[0], 1.53), [a, b, c] = methylH(C2, d[0], MX);
  return { C1, C2, Br: P(1.94, 0, 0), Ha: add(C1, d[1], 1.09), Hb: add(C1, d[2], 1.09), H2a: a, H2b: b, H2c: c };
}
const ETHYL_ATOMS = { C1: 'C', C2: 'C', Br: 'Br', Ha: 'H', Hb: 'H', H2a: 'H', H2b: 'H', H2c: 'H', O: 'O', Ho: 'H' };
const ethylBonds = () => [['C1', 'C2', 1], ['C1', 'Ha', 1], ['C1', 'Hb', 1], ['C2', 'H2a', 1], ['C2', 'H2b', 1], ['C2', 'H2c', 1]];
const OH0 = { O: P(-4.0, 0.75, 0), Ho: P(-4.75, 1.35, 0) };
// tert-butyl skeleton: central C, methyls M1–M3 (H atoms Hka, Hkb, Hkc; H1a anti to the Br / along the empty p orbital)
function tertPos(dirs, len) {
  const pos = { C: P(0, 0, 0) };
  dirs.forEach((d, i) => { const k = String(i + 1), M = add(pos.C, d, len); pos['M' + k] = M; methylH(M, d, MX).forEach((h, j) => { pos['H' + k + 'abc'[j]] = h; }); });
  return pos;
}
const TERT_ATOMS = (() => { const a = { C: 'C', Br: 'Br' }; ['1', '2', '3'].forEach(k => { a['M' + k] = 'C'; ['a', 'b', 'c'].forEach(h => { a['H' + k + h] = 'H'; }); }); return a; })();
const tertBonds = (skip) => { const b = []; ['1', '2', '3'].forEach(k => { b.push(['C', 'M' + k, 1]); ['a', 'b', 'c'].forEach(h => { if (skip !== 'H' + k + h) b.push(['M' + k, 'H' + k + h, 1]); }); }); return b; };
function alkenePos() {
  const pos = tertPos(flatDirs(0), 1.50), M1 = P(0, 1.34, 0);
  pos.M1 = M1; pos.H1b = add(M1, V(0, 0.5, 0.866), 1.09); pos.H1c = add(M1, V(0, 0.5, -0.866), 1.09);
  return pos;
}
const alkeneBonds = () => [['C', 'M1', 2], ['C', 'M2', 1], ['C', 'M3', 1], ['M1', 'H1b', 1], ['M1', 'H1c', 1], ...['2', '3'].flatMap(k => ['a', 'b', 'c'].map(h => ['M' + k, 'H' + k + h, 1]))];

function e2() {
  const r = ethylPos(), f0p = Object.assign({}, r, OH0);
  const u = r.C2.clone().sub(r.C1).normalize(), n = V(1, 0, 0).addScaledVector(u, -u.x).normalize(), w = u.clone().cross(n);
  const mid = r.C1.clone().add(r.C2).multiplyScalar(0.5), C1 = add(mid, u, -0.67), C2 = add(mid, u, 0.67);
  const hOn = (Cp, along, ref, from) => Cp.clone().addScaledVector(along.clone().multiplyScalar(0.5).addScaledVector(w, 0.866 * Math.sign(ref.clone().sub(from).dot(w))), 1.09);
  const um = u.clone().negate(), Ow = P(-3.6, 1.7, 0);
  const f2p = { C1, C2, Ha: hOn(C1, um, r.Ha, r.C1), Hb: hOn(C1, um, r.Hb, r.C1), H2b: hOn(C2, u, r.H2b, r.C2), H2c: hOn(C2, u, r.H2c, r.C2),
    O: Ow, H2a: add(Ow, V(1, 0, 0), 0.96), Ho: add(Ow, V(-0.25, 0.97, 0), 0.96), Br: P(4.6, -0.3, 0) };
  const f1p = Object.assign(lerpPos(f0p, f2p, 0.5), { O: P(-3.35, 1.5, 0), H2a: P(-2.1, 1.5, 0), Ho: P(-3.8, 2.35, 0), Br: P(2.45, -0.05, 0) });
  const f0 = { pos: f0p, bonds: [...ethylBonds(), ['C1', 'Br', 1], ['O', 'Ho', 1]], charge: { O: '−' },
    arrows: [{ from: 'O', to: 'H2a', bend: [0, 1, 0] }, { from: ['C2', 'H2a'], to: ['C1', 'C2'], bend: [0, 0, 1] }, { from: ['C1', 'Br'], to: 'Br', bend: [0, -1, 0] }] };
  const f1 = { pos: f1p, bonds: [['C1', 'C2', 1], ['C1', 'Ha', 1], ['C1', 'Hb', 1], ['C2', 'H2b', 1], ['C2', 'H2c', 1], ['C2', 'H2a', 0.5], ['O', 'H2a', 0.5], ['C1', 'Br', 0.5], ['O', 'Ho', 1]], charge: { O: 'δ−', Br: 'δ−' } };
  const f2 = { pos: f2p, bonds: [['C1', 'C2', 2], ['C1', 'Ha', 1], ['C1', 'Hb', 1], ['C2', 'H2b', 1], ['C2', 'H2c', 1], ['O', 'H2a', 1], ['O', 'Ho', 1]], charge: { Br: '−' } };
  [f0, f1, f2].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'HO⁻  +  H–CH₂–CH₂–Br'),
    T0('Übergangszustand', '过渡态', 'Transition state', '[ HO ··· H ··· C₂H₄ ··· Br ]⁻'),
    T0('Produkte', '产物', 'Products', 'H₂O  +  CH₂=CH₂  +  Br⁻')][i]));
  return { atoms: ETHYL_ATOMS, frames: [f0, f1, f2], center: [-0.6, 0.8, 0], scale: 0.17, rotY: -0.75 };
}

function sn2e() {
  const r = ethylPos(), f0p = Object.assign({}, r, OH0);
  const fl = flatDirs(0), C2t = add(P(0, 0, 0), fl[0], 1.53), [ta, tb, tc] = methylH(C2t, fl[0], MX);
  const f1p = { C1: P(0, 0, 0), C2: C2t, Ha: add(P(0, 0, 0), fl[1], 1.08), Hb: add(P(0, 0, 0), fl[2], 1.08), H2a: ta, H2b: tb, H2c: tc, Br: P(2.35, 0, 0), O: P(-2.05, 0, 0), Ho: P(-2.35, -0.9, 0) };
  const d = umb(-1, 0), C2p = add(P(0, 0, 0), d[0], 1.53), [pa, pb, pc] = methylH(C2p, d[0], MX);
  const f2p = { C1: P(0, 0, 0), C2: C2p, Ha: add(P(0, 0, 0), d[1], 1.09), Hb: add(P(0, 0, 0), d[2], 1.09), H2a: pa, H2b: pb, H2c: pc, Br: P(4.6, 0, 0), O: P(-1.43, 0, 0), Ho: P(-1.75, -0.9, 0) };
  const f0 = { pos: f0p, bonds: [...ethylBonds(), ['C1', 'Br', 1], ['O', 'Ho', 1]], charge: { O: '−' },
    arrows: [{ from: 'O', to: 'C1', bend: [0, -1, 0] }, { from: ['C1', 'Br'], to: 'Br', bend: [0, -1, 0] }] };
  const f1 = { pos: f1p, bonds: [...ethylBonds(), ['C1', 'Br', 0.5], ['C1', 'O', 0.5], ['O', 'Ho', 1]], charge: { O: 'δ−', Br: 'δ−' } };
  const f2 = { pos: f2p, bonds: [...ethylBonds(), ['C1', 'O', 1], ['O', 'Ho', 1]], charge: { Br: '−' } };
  [f0, f1, f2].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'HO⁻  +  CH₃CH₂–Br'),
    T0('Übergangszustand', '过渡态', 'Transition state', '[ HO ··· CH₂(CH₃) ··· Br ]⁻'),
    T0('Produkte', '产物', 'Products', 'CH₃CH₂–OH  +  Br⁻')][i]));
  return { atoms: ETHYL_ATOMS, frames: [f0, f1, f2], center: [-0.6, 0.6, 0], scale: 0.17, rotY: -0.75 };
}

function e1() {
  const atoms = Object.assign({}, TERT_ATOMS, { O: 'O', W1: 'H', W2: 'H' });
  const Wr1 = V(-0.55, -0.25, 0.8).normalize().multiplyScalar(0.98), Wr2 = V(-0.55, -0.25, -0.8).normalize().multiplyScalar(0.98);
  const water = O => ({ O, W1: O.clone().add(Wr1), W2: O.clone().add(Wr2) });
  const O2 = P(-2.95, 2.45, 0);
  const f0p = Object.assign(tertPos(umb(1, 0), 1.54), { Br: P(1.94, 0, 0) }, water(P(-5.0, 3.2, 0)));
  const f1p = Object.assign(tertPos(flatDirs(0), 1.48), { Br: P(4.9, 0, 0) }, water(P(-3.5, 2.7, 0)));
  const f2p = Object.assign(alkenePos(), { Br: P(4.9, 0, 0) }, water(O2), { H1a: add(O2, V(0.936, -0.352, 0), 0.98) });
  const WB = [['O', 'W1', 1], ['O', 'W2', 1]];
  const f0 = { pos: f0p, bonds: [...tertBonds(), ['C', 'Br', 1], ...WB], arrows: [{ from: ['C', 'Br'], to: 'Br', bend: [0, 1, 0] }] };
  const f1 = { pos: f1p, bonds: [...tertBonds(), ...WB], charge: { C: '+', Br: '−' },
    arrows: [{ from: 'O', to: 'H1a', bend: [0, 1, 0] }, { from: ['M1', 'H1a'], to: ['C', 'M1'], bend: [0, 0, 1] }] };
  const f2 = { pos: f2p, bonds: [...alkeneBonds(), ['O', 'H1a', 1], ...WB], charge: { O: '+', Br: '−' } };
  [f0, f1, f2].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', '(CH₃)₃C–Br  +  H₂O'),
    T0('Carbokation (langsam)', '碳正离子（慢）', 'Carbocation (slow)', L3('(CH₃)₃C⁺ + Br⁻ · H₂O nimmt ein H⁺', '(CH₃)₃C⁺ + Br⁻ · H₂O 夺取一个 H⁺', '(CH₃)₃C⁺ + Br⁻ · H₂O takes an H⁺')),
    T0('Produkte', '产物', 'Products', 'CH₂=C(CH₃)₂  +  H₃O⁺  +  Br⁻')][i]));
  return { atoms, frames: [f0, f1, f2], center: [-0.8, 0.9, 0], scale: 0.15, rotY: -0.8 };
}

function e2t() {
  const atoms = Object.assign({}, TERT_ATOMS, { O: 'O', Ho: 'H' });
  const t0 = tertPos(umb(1, 0), 1.54), O0 = t0.H1a.clone().add(V(-2.5, 0.4, 0));
  const f0p = Object.assign(t0, { Br: P(1.94, 0, 0), O: O0, Ho: O0.clone().add(V(-0.6, 0.75, 0)) });
  const O2 = P(-2.95, 2.45, 0);
  const f2p = Object.assign(alkenePos(), { Br: P(4.6, -0.3, 0), O: O2, H1a: add(O2, V(0.936, -0.352, 0), 0.96), Ho: O2.clone().add(V(0, 0.96, 0)) });
  const f1p = lerpPos(f0p, f2p, 0.5), Ot = P(-3.0, 1.9, 0);
  Object.assign(f1p, { O: Ot, H1a: f1p.M1.clone().add(Ot).multiplyScalar(0.5), Ho: Ot.clone().add(V(-0.3, 0.91, 0)), Br: P(2.45, 0, 0) });
  const f0 = { pos: f0p, bonds: [...tertBonds(), ['C', 'Br', 1], ['O', 'Ho', 1]], charge: { O: '−' },
    arrows: [{ from: 'O', to: 'H1a', bend: [0, 1, 0] }, { from: ['M1', 'H1a'], to: ['C', 'M1'], bend: [0, 0, 1] }, { from: ['C', 'Br'], to: 'Br', bend: [0, -1, 0] }] };
  const f1 = { pos: f1p, bonds: [...tertBonds('H1a'), ['M1', 'H1a', 0.5], ['O', 'H1a', 0.5], ['C', 'Br', 0.5], ['O', 'Ho', 1]], charge: { O: 'δ−', Br: 'δ−' } };
  const f2 = { pos: f2p, bonds: [...alkeneBonds(), ['O', 'H1a', 1], ['O', 'Ho', 1]], charge: { Br: '−' } };
  [f0, f1, f2].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'HO⁻  +  (CH₃)₃C–Br'),
    T0('Übergangszustand', '过渡态', 'Transition state', '[ HO ··· H ··· C₄H₈ ··· Br ]⁻'),
    T0('Produkte', '产物', 'Products', 'H₂O  +  CH₂=C(CH₃)₂  +  Br⁻')][i]));
  return { atoms, frames: [f0, f1, f2], center: [-0.9, 0.8, 0], scale: 0.15, rotY: -0.8 };
}

/* benzene + Br₂ with FeBr₃: ring in the x–y plane, C1 on top; Br₂ comes in along +z */
function sear() {
  const atoms = { Ba: 'Br', Bb: 'Br', Fe: 'Fe', X1: 'Br', X2: 'Br', X3: 'Br' };
  const ring = {};
  for (let i = 1; i <= 6; i++) {
    const a = (90 + 60 * (i - 1)) * Math.PI / 180, c = V(Math.cos(a), Math.sin(a), 0);
    atoms['C' + i] = 'C'; atoms['H' + i] = 'H'; ring['C' + i] = c.clone().multiplyScalar(1.39); ring['H' + i] = c.clone().multiplyScalar(2.48);
  }
  const kek = [['C1', 'C2', 2], ['C2', 'C3', 1], ['C3', 'C4', 2], ['C4', 'C5', 1], ['C5', 'C6', 2], ['C6', 'C1', 1]];
  const CHs = k => [1, 2, 3, 4, 5, 6].filter(i => i !== k).map(i => ['C' + i, 'H' + i, 1]);
  const FX = [['Fe', 'X1', 1], ['Fe', 'X2', 1], ['Fe', 'X3', 1]];
  const C1 = ring.C1, ang = [90, 210, 330].map(a => a * Math.PI / 180);
  const flatFe = Fe => { const o = { Fe }; ang.forEach((a, i) => { o['X' + (i + 1)] = Fe.clone().add(V(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0)); }); return o; };
  const pyrFe = Fe => { const o = { Fe }; ang.forEach((a, i) => { o['X' + (i + 1)] = Fe.clone().add(V(0.943 * Math.cos(a), 0.943 * Math.sin(a), 0.333).multiplyScalar(2.34)); }); return o; };
  const f0p = Object.assign({}, ring, { Ba: C1.clone().add(V(0, 0, 3.6)), Bb: C1.clone().add(V(0, 0, 5.88)) }, flatFe(C1.clone().add(V(0, 0, 8.6))));
  const f1p = Object.assign({}, ring, { Ba: C1.clone().add(V(0, 0, 3.1)), Bb: C1.clone().add(V(0, 0, 5.4)) }, pyrFe(C1.clone().add(V(0, 0, 7.9))));
  const Bb2 = P(2.9, 3.6, -0.6);
  const f2p = Object.assign({}, ring, { Ba: add(C1, V(0, 0.577, 0.816), 1.97), H1: add(C1, V(0, 0.577, -0.816), 1.10), Bb: Bb2 }, pyrFe(Bb2.clone().add(V(0, 0, 2.34))));
  const Bb3 = P(3.3, 3.9, -0.6);
  const Fe3 = P(4.4, 2.2, 3.6), f3p = Object.assign({}, ring, { Ba: add(C1, V(0, 1, 0), 1.89), Bb: Bb3, H1: add(Bb3, V(-1, -0.3, 0), 1.41), Fe: Fe3 });
  ang.forEach((a, i) => { f3p['X' + (i + 1)] = Fe3.clone().add(V(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0)); });
  const f0 = { pos: f0p, bonds: [...kek, ...CHs(0), ['Ba', 'Bb', 1], ...FX], arrows: [{ from: 'Bb', to: 'Fe', bend: [1, 0, 0] }] };
  const f1 = { pos: f1p, bonds: [...kek, ...CHs(0), ['Ba', 'Bb', 1], ['Bb', 'Fe', 1], ...FX], charge: { Ba: 'δ+', Fe: 'δ−' },
    arrows: [{ from: ['C1', 'C2'], to: 'Ba', bend: [0, 1, 0] }, { from: ['Ba', 'Bb'], to: 'Bb', bend: [1, 0, 0] }] };
  const sig = [['C1', 'C2', 1], ['C2', 'C3', 1], ['C3', 'C4', 2], ['C4', 'C5', 1], ['C5', 'C6', 2], ['C6', 'C1', 1]];
  const f2 = { pos: f2p, bonds: [...sig, ...CHs(0), ['C1', 'Ba', 1], ['Bb', 'Fe', 1], ...FX], charge: { C2: '+', Fe: '−' },
    arrows: [{ from: 'Bb', to: 'H1', bend: [0, 1, 0] }, { from: ['C1', 'H1'], to: ['C1', 'C2'], bend: [-1, 0, 0] }] };
  const f3 = { pos: f3p, bonds: [...kek, ...CHs(1), ['C1', 'Ba', 1], ['H1', 'Bb', 1], ...FX] };
  [f0, f1, f2, f3].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'C₆H₆  +  Br₂  +  FeBr₃'),
    T0('Polarisierung durch FeBr₃', 'FeBr₃ 使 Br₂ 极化', 'Polarisation by FeBr₃', 'Brᵟ⁺–Br–FeBr₃ᵟ⁻'),
    T0('σ-Komplex', 'σ 络合物', 'σ complex', 'C₆H₆Br⁺  +  FeBr₄⁻'),
    T0('Produkte', '产物', 'Products', 'C₆H₅Br  +  HBr  +  FeBr₃')][i]));
  return { atoms, frames: [f0, f1, f2, f3], center: [1.6, 2.4, 3.4], scale: 0.135, rotY: 0.9 };
}

/* nucleophilic addition: ethanal + CN⁻ → alkoxide → + HCN → 2-hydroxypropanenitrile + CN⁻ (carbonyl plane = y–z plane, attack from −x) */
function nucAdd() {
  const C = P(0, 0, 0);
  const atoms = { C: 'C', O: 'O', Cm: 'C', Hm1: 'H', Hm2: 'H', Hm3: 'H', Hk: 'H', Cn: 'C', N: 'N', Ha: 'H', Cb: 'C', Nb: 'N' };
  const sub = (dirs, lO) => {
    const pos = { C, O: add(C, dirs[0], lO), Cm: add(C, dirs[1], 1.51), Hk: add(C, dirs[2], 1.10) };
    tetraFrom(dirs[1].clone().negate(), 0.5).forEach((d, i) => { pos['Hm' + (i + 1)] = add(pos.Cm, d, 1.09); });
    return pos;
  };
  const MB = [['C', 'Cm', 1], ['C', 'Hk', 1], ['Cm', 'Hm1', 1], ['Cm', 'Hm2', 1], ['Cm', 'Hm3', 1]];
  const p0 = Object.assign(sub(flatDirs(0), 1.21), { Cn: P(-3.3, 0, 0), N: P(-4.46, 0, 0) });
  const hcn = (o, d) => ({ Ha: add(o, d, 0), Cb: add(o, d, 1.07), Nb: add(o, d, 2.23) });
  const s1 = sub(umb(-1, 0), 1.40), u = V(1, 0, 0);
  Object.assign(p0, hcn(add(s1.O, u, 2.6), u));
  const f0 = { pos: p0, bonds: [...MB, ['C', 'O', 2], ['Cn', 'N', 3], ['Ha', 'Cb', 1], ['Cb', 'Nb', 3]], charge: { C: 'δ+', O: 'δ−', Cn: '−' },
    arrows: [{ from: 'Cn', to: 'C', bend: [0, -1, 0] }, { from: ['C', 'O'], to: 'O', bend: [-1, 0, 0] }] };
  const p1 = Object.assign({}, s1, { Cn: P(-1.47, 0, 0), N: P(-2.63, 0, 0) }, hcn(add(s1.O, u, 1.95), u));
  const f1 = { pos: p1, bonds: [...MB, ['C', 'O', 1], ['C', 'Cn', 1], ['Cn', 'N', 3], ['Ha', 'Cb', 1], ['Cb', 'Nb', 3]], charge: { O: '−' },
    arrows: [{ from: 'O', to: 'Ha', bend: [0, 1, 0] }, { from: ['Ha', 'Cb'], to: 'Cb', bend: [0, -1, 0] }] };
  const p2 = Object.assign({}, p1, { Ha: add(s1.O, u, 0.96), Cb: add(s1.O, u, 3.6), Nb: add(s1.O, u, 4.76) });
  const f2 = { pos: p2, bonds: [...MB, ['C', 'O', 1], ['C', 'Cn', 1], ['Cn', 'N', 3], ['O', 'Ha', 1], ['Cb', 'Nb', 3]], charge: { Cb: '−' } };
  const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
  [f0, f1, f2].forEach((fr, i) => Object.assign(fr, [
    T0('Ausgangsstoffe', '反应物', 'Starting materials', 'CH₃–CHO  +  ⁻CN   (+ HCN)'),
    T0('Nukleophiler Angriff', '亲核进攻', 'Nucleophilic attack', 'CH₃–CHO  +  ⁻CN  →  CH₃–CH(O⁻)–CN'),
    T0('Protonierung', '质子化', 'Protonation', 'CH₃–CH(O⁻)–CN  +  HCN  →  CH₃–CH(OH)–CN  +  ⁻CN')][i]));
  return { atoms, frames: [f0, f1, f2], center: [-0.2, 0.8, 0], scale: 0.15, rotY: -0.55 };
}

/* radical polymerisation of ethene: start radical R• (drawn as CH₃•), two growth steps, termination by combination with a second R• */
function radPol() {
  const dx = 1.258, dy = 0.889, cp = k => P(dx * k, k % 2 ? dy : 0, 0), dir = (a, b) => b.clone().sub(a).normalize();
  const atoms = { R: 'C', S: 'C', A1: 'C', A2: 'C', B1: 'C', B2: 'C' };
  ['R', 'S'].forEach(k => [1, 2, 3].forEach(i => { atoms['H' + k + i] = 'H'; }));
  ['A1', 'A2', 'B1', 'B2'].forEach(k => [1, 2].forEach(i => { atoms['H' + k + i] = 'H'; }));
  const methyl = (pos, k, at, nb, spin = 0.5) => { pos[k] = at; tetraFrom(dir(at, nb), spin).forEach((d, i) => { pos['H' + k + (i + 1)] = add(at, d, 1.09); }); };
  const mid = (pos, k, at, a, b) => { pos[k] = at; sp3Two(dir(at, a), dir(at, b)).forEach((d, i) => { pos['H' + k + (i + 1)] = add(at, d, 1.09); }); };
  const rad = (pos, k, at, nb) => { pos[k] = at; const a = dir(at, nb); [120, -120].forEach((g, i) => { pos['H' + k + (i + 1)] = add(at, a.clone().applyAxisAngle(V(0, 0, 1), g * Math.PI / 180), 1.08); }); };
  const ethene = (pos, k1, k2, at) => { const b = add(at, V(1, 0, 0), 1.34); pos[k1] = at; pos[k2] = b;
    [120, 240].forEach((g, i) => { const f = g * Math.PI / 180; pos['H' + k1 + (i + 1)] = add(at, V(Math.cos(f), Math.sin(f), 0), 1.08); pos['H' + k2 + (i + 1)] = add(b, V(-Math.cos(f), Math.sin(f), 0), 1.08); }); };
  const HB = k => [1, 2, 3].filter(i => atoms['H' + k + i]).map(i => [k, 'H' + k + i, 1]);
  const allH = ['R', 'S', 'A1', 'A2', 'B1', 'B2'].flatMap(HB);
  const p0 = {}; methyl(p0, 'R', cp(0), cp(1)); ethene(p0, 'A1', 'A2', P(2.0, 2.7, 0)); ethene(p0, 'B1', 'B2', P(5.2, 3.3, 0)); methyl(p0, 'S', P(9.6, -0.6, 0), P(8, 0.4, 0));
  const p1 = Object.assign({}, p0); mid(p1, 'A1', cp(1), cp(0), cp(2)); rad(p1, 'A2', cp(2), cp(1)); ethene(p1, 'B1', 'B2', P(4.0, 2.5, 0));
  const p2 = Object.assign({}, p1); mid(p2, 'A2', cp(2), cp(1), cp(3)); mid(p2, 'B1', cp(3), cp(2), cp(4)); rad(p2, 'B2', cp(4), cp(3)); methyl(p2, 'S', P(7.9, 1.9, 0), cp(4));
  const p3 = Object.assign({}, p2); mid(p3, 'B2', cp(4), cp(3), cp(5)); methyl(p3, 'S', cp(5), cp(4), 0.2);
  const f0 = { pos: p0, bonds: [...allH, ['A1', 'A2', 2], ['B1', 'B2', 2]], rad: { R: [0.45, 0.45, 0], S: [-0.5, 0.4, 0] },
    arrows: [{ from: 'R', to: ['R', 'A1'], fish: true, bend: [-1, 0, 0], at: [1.0, 1.35, 0] }, { from: ['A1', 'A2'], to: ['R', 'A1'], fish: true, bend: [0, 1, 0], at: [1.1, 1.45, 0] }, { from: ['A1', 'A2'], to: 'A2', fish: true, bend: [0, 1, 0] }] };
  const f1 = { pos: p1, bonds: [...allH, ['R', 'A1', 1], ['A1', 'A2', 1], ['B1', 'B2', 2]], rad: { A2: [0.4, 0.45, 0], S: [-0.5, 0.4, 0] },
    arrows: [{ from: 'A2', to: ['A2', 'B1'], fish: true, bend: [1, 0, 0], at: [3.3, 1.2, 0] }, { from: ['B1', 'B2'], to: ['A2', 'B1'], fish: true, bend: [0, 1, 0], at: [3.4, 1.3, 0] }, { from: ['B1', 'B2'], to: 'B2', fish: true, bend: [0, 1, 0] }] };
  const f2 = { pos: p2, bonds: [...allH, ['R', 'A1', 1], ['A1', 'A2', 1], ['A2', 'B1', 1], ['B1', 'B2', 1]], rad: { B2: [0.45, 0.4, 0], S: [-0.5, -0.3, 0] },
    arrows: [{ from: 'B2', to: 'S', fish: true, bend: [0, -1, 0] }, { from: 'S', to: 'B2', fish: true, bend: [0, 1.6, 0] }] };
  const f3 = { pos: p3, bonds: [...allH, ['R', 'A1', 1], ['A1', 'A2', 1], ['A2', 'B1', 1], ['B1', 'B2', 1], ['B2', 'S', 1]] };
  const T0 = (de, zh, en, eq) => ({ t: L3(de, zh, en), eq });
  [f0, f1, f2, f3].forEach((fr, i) => Object.assign(fr, [
    T0('Startradikal und Monomere', '引发剂自由基与单体', 'Start radical and monomers', 'R•  +  CH₂=CH₂  +  CH₂=CH₂  +  •R'),
    T0('Kettenstart', '链引发', 'Chain initiation', 'R•  +  CH₂=CH₂  →  R–CH₂–CH₂•'),
    T0('Kettenwachstum', '链增长', 'Chain growth', 'R–CH₂–CH₂•  +  CH₂=CH₂  →  R–CH₂–CH₂–CH₂–CH₂•'),
    T0('Kettenabbruch', '链终止', 'Chain termination', 'R–(CH₂)₄•  +  •R  →  R–(CH₂)₄–R')][i]));
  return { atoms, frames: [f0, f1, f2, f3], center: [4.6, 1.4, 0], scale: 0.12, rotY: 0 };
}

export const SCHEMES = { radsub: radsub(), add: addBr(), sn2: sn2(), sn1: sn1(), sear: sear(), e2: e2(), e1: e1(), sn2e: sn2e(), e2t: e2t(), an: nucAdd(), radpol: radPol() };
/* pick mode (substitution or elimination?): halogenoalkane × route → scheme; ok: main / minor / no (not possible) */
export const PICK = {
  'me-S': { scheme: 'sn2', ok: 'main' }, 'me-E': { scheme: 'sn2', ok: 'no' },
  'pr-S': { scheme: 'sn2e', ok: 'main' }, 'pr-E': { scheme: 'e2', ok: 'minor' },
  'te-S': { scheme: 'e2t', ok: 'no' }, 'te-E': { scheme: 'e2t', ok: 'main' }
};

/* ---------- flat part ---------- */
const EQ = x => typeof x === 'string' ? x : T(x);
function makeFlat(init) {
  const st = Object.assign({ scheme: 'radsub', schemes: null, p: 0, target: null, light: false, seen: [], locked: [], noArrows: false, pick: false, sub: 'pr', way: 'S', hideArr: false }, init);
  let api = null, svg, readout, bNext, bBack, bAgain, row, tLight, sScheme, sSub, sWay;
  const S = () => SCHEMES[st.scheme];
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const pk = () => st.sub + '-' + st.way, blocked = () => st.pick && PICK[pk()].ok === 'no';
  const run = animator(st, 'p', 0.55, () => { if (st.target == null) see(st.scheme + ':' + Math.round(st.p)); update(); });
  const busy = () => st.target != null;
  const f = () => Math.round(st.p);
  const canNext = () => !busy() && !blocked() && f() < S().frames.length - 1 && !(S().frames[f()].need === 'light' && !st.light);
  function setPick() { st.scheme = PICK[pk()].scheme; st.target = null; st.p = 0; }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    bBack = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!locked('nav') && !busy() && f() > 0) { st.p = f() - 1; see(st.scheme + ':' + f()); update(); } } });
    bNext = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!locked('nav') && canNext()) run(f() + 1); } });
    bAgain = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!locked('nav') && !busy()) { st.p = 0; update(); } } });
    row = el('div', { class: 'lens-ctl' }, bBack, bNext, bAgain);
    tLight = Controls.toggle({ label: () => T(STR.light), value: st.light, onChange: v => { if (locked('light')) { tLight.set(st.light); return; } st.light = v; update(); } });
    sScheme = Controls.segmented({ label: () => T(STR.scheme), value: st.scheme, options: (st.schemes || ['sn2', 'sn1']).map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('scheme') || busy()) { sScheme.set(st.scheme); return; } st.scheme = v; st.p = 0; see(v + ':0'); update(); } });
    const onPick = (k, ctl) => v => { if (locked('pick') || busy()) { ctl().set(st[k]); return; } st[k] = v; setPick(); see('pick:' + pk()); if (!blocked()) see(st.scheme + ':0'); update(); };
    sSub = Controls.segmented({ label: () => T(STR.sub), value: st.sub, options: ['me', 'pr', 'te'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: onPick('sub', () => sSub) });
    sWay = Controls.segmented({ label: () => T(STR.way), value: st.way, options: ['S', 'E'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: onPick('way', () => sWay) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sScheme.el, sSub.el, sWay.el, tLight.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), fr = S().frames, n = fr.length, rh = Math.min(36, 180 / n), cur = blocked() ? -1 : f();
    if (blocked()) svg.style.opacity = '0.45'; else svg.style.opacity = '';
    fr.forEach((x, i) => {
      const y = 8 + rh * i, on = i === cur && !busy(), done = i < cur || (i === cur && busy());
      if (i < n - 1) s.el('line', { x1: 16, y1: y + 10, x2: 16, y2: y + rh + 2, style: 'stroke:var(--muted);stroke-width:1.2;stroke-opacity:0.5' });
      s.el('circle', { cx: 16, cy: y + 10, r: 9, style: `fill:${on ? '#d0632c' : done ? '#2f6fae' : 'var(--surface, #fff)'};stroke:${on ? '#d0632c' : done ? '#2f6fae' : 'var(--muted)'};stroke-width:1.4` });
      s.txt(16, y + 14, String(i + 1), 10, 'middle', on || done ? '#fff' : 'var(--muted)', 700);
      const hid = st.noArrows && i > cur;
      s.txt(32, y + 11, hid ? '?' : T(x.t), 11, 'start', on ? 'var(--text)' : 'var(--muted)', on ? 800 : 600);
      s.txt(32, y + 25, hid ? '' : EQ(x.eq), 10, 'start', on ? '#b4521f' : 'var(--muted)', 600);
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
    sScheme.el.style.display = !st.pick && st.schemes && st.schemes.length > 1 && !locked('scheme') ? '' : 'none';
    sSub.set(st.sub); sWay.set(st.way);
    sSub.el.style.display = sWay.el.style.display = st.pick && !locked('pick') ? '' : 'none';
    st.hideArr = st.noArrows || blocked();
    if (blocked()) row.style.display = 'none';
    const cur = fr[f()];
    const step = (cur.need === 'light' && !st.light && !busy()) ? T(STR.dark) : T(STR.ro).replace('{i}', f() + 1).replace('{n}', fr.length).replace('{t}', T(cur.t) + ' – ' + EQ(cur.eq));
    readout.textContent = st.pick ? T(STR[pk()]) + (blocked() ? '' : ' · ' + step) : step;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('schemes' in cfg) st.schemes = cfg.schemes;
      st.noArrows = !!cfg.noArrows;
      st.pick = !!cfg.pick;
      if ('sub' in cfg) st.sub = cfg.sub;
      if ('way' in cfg) st.way = cfg.way;
      if (st.pick) setPick();
      else if ('scheme' in cfg) { st.scheme = cfg.scheme; st.target = null; st.p = 0; }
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
    const ak = rest && !st.hideArr ? st.scheme + ':' + Math.round(p) : '';
    if (ak !== arrowKey) { arrows.forEach(a => holder.remove(a)); arrows = []; arrowKey = ak; if (ak && F.arrows && !(F.need === 'light' && !st.light)) arrows = F.arrows.map(a => makeArrow(a, pos)); }
    if (rest && F.need === 'light' && arrows.length === 0 && st.light) { arrowKey = ''; }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.mech3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
