/* Organische Chemie – Stereochemie: Cyclohexan, CIP-Regeln, Diastereomere, Polarimeter (ES module). Coordinates in Å.
   mode 'ring': cyclohexane C6H12 (or methylcyclohexane), C–C 1.54 Å, ring atoms at radius 1.457 Å, alternately ±0.25 Å
       (C–C–C ≈ 110°). conf 'chair' · 'boat' (atom C4 reflected through the plane of C2, C3, C5, C6) · 'chair2' (ring flip).
       sub 'none' / 'me': CH3 on C1, always on the upper face (chair: axial, chair2: equatorial, boat: flagpole).
       mark: axial H red, equatorial H blue. Energies (textbook): boat ≈ 29 kJ/mol above the chair; axial CH3 7.3 kJ/mol
       above equatorial → K = e^(7300/(8.314·298)) ≈ 19, about 95 % equatorial at 25 °C.
   mode 'cip': one stereocentre, slots [up, back, front-right, front-left]; mol bcf (CHBrClF), milch (lactic acid),
       ala (alanine), but (butan-2-ol); form 'a' / 'b' (mirror image, x → −x). CIP sense from the directions a, b, c of
       priorities 1, 2, 3: (a × b) · c < 0 → R, greater than 0 → S. prio: numbers 1–4; view: camera so that 4 points away;
       guess '' / 'R' / 'S'.
   mode 'dia': tartaric acid HOOC–C2H(OH)–C3H(OH)–COOH, eclipsed Fischer-like model (C2 above C3, COOH backwards,
       H and OH to the front). c2, c3 ∈ R, S. (2R,3R) = L-(+) (+12°), (2S,3S) = D-(−) (−12°), (2R,3S) = (2S,3R) = meso (0°).
       mir: mirror image beside it.
   mode 'pol': polarimeter, sodium light (589 nm). α = [α]·c·l: [α] sucrose +66.5, D-glucose +52.7, D-fructose −92.4,
       invert sugar −19.9, water 0 (° mL g⁻¹ dm⁻¹); c 0.05 … 0.3 g/mL, l 1 or 2 dm. Analyzer angle an (−90 … 90, step 0.5),
       brightness cos²(an − α). Positive α: turned clockwise for an observer looking towards the lamp. ev: E-vector arrows.
   apply(cfg) keys: mode, conf, sub, mark, mol, form, prio, view, guess, c2, c3, mir, sp, c, l, an, ev, hide, reset, locked
   seen: ring 'cf:<conf>:<sub>' · 'mark' · cip 'm:<mol>:<form>' · 'pr' · 'v' · 'ok:<mol>:<form>' (right guess)
         dia 'tc:<c2><c3>' · 'mir:<c2><c3>' · pol 'br:<sp>:<c>:<l>' (|an − α| ≤ 1°) · 'ev'.
   Registers window.Sims.stereo3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel, ELEM } from '../../shared/molecules.js';
import { V, tetraFrom, sp3Two, bondLen } from './orgkit.js';

ELEM.Ha = ELEM.Ha || { color: 0xe0533a, r: 0.30 };
ELEM.He = ELEM.He || { color: 0x3a7fd0, r: 0.30 };
ELEM.F = ELEM.F || { color: 0xc9e26a, r: 0.36 };
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  conf: L3('Konformation', '构象', 'Conformation'), cO: { chair: L3('Sessel', '椅式', 'chair'), boat: L3('Wanne', '船式', 'boat'), chair2: L3('Sessel nach dem Umklappen', '翻转后的椅式', 'chair after ring flip') },
  sub: L3('Substituent an C1', 'C1 上的取代基', 'Substituent on C1'), sO: { none: L3('nur H', '只有 H', 'H only'), me: L3('CH₃', 'CH₃', 'CH₃') },
  mark: L3('axiale H rot, äquatoriale H blau', '直立键 H 红色，平伏键 H 蓝色', 'axial H red, equatorial H blue'),
  mol: L3('Molekül', '分子', 'Molecule'), mO: { bcf: L3('CHBrClF', 'CHBrClF', 'CHBrClF'), milch: L3('Milchsäure', '乳酸', 'lactic acid'), ala: L3('Alanin', '丙氨酸', 'alanine'), but: L3('Butan-2-ol', '2-丁醇', 'butan-2-ol') },
  form: L3('Form', '构型', 'Form'), fO: { a: L3('Original', '原分子', 'original'), b: L3('Spiegelbild', '镜像', 'mirror image') },
  prio: L3('Rangfolge der Substituenten anzeigen', '显示取代基的优先次序', 'Show the priorities of the substituents'), view: L3('so drehen, dass Rang 4 nach hinten zeigt', '转到优先级 4 朝后的方向', 'turn so that rank 4 points backwards'),
  guess: L3('Deine Antwort', '你的答案', 'Your answer'), gO: { '': L3('–', '–', '–'), R: L3('R', 'R', 'R'), S: L3('S', 'S', 'S') },
  c2: L3('Konfiguration an C2', 'C2 的构型', 'Configuration at C2'), c3: L3('Konfiguration an C3', 'C3 的构型', 'Configuration at C3'), mir: L3('Spiegelbild daneben zeigen', '在旁边显示镜像', 'Show the mirror image beside it'),
  sp: L3('Probe', '样品', 'Sample'), spO: { sac: L3('Saccharose', '蔗糖', 'sucrose'), glc: L3('Glucose', '葡萄糖', 'glucose'), fru: L3('Fructose', '果糖', 'fructose'), inv: L3('Invertzucker', '转化糖', 'invert sugar'), h2o: L3('Wasser', '水', 'water') },
  c: L3('Konzentration c (g/mL)', '浓度 c（g/mL）', 'Concentration c (g/mL)'), l: L3('Länge des Rohrs', '样品管长度', 'Length of the tube'), an: L3('Analysator drehen (Grad)', '转动检偏器（度）', 'Turn the analyser (degrees)'),
  ev: L3('Schwingungsrichtung des Lichts zeigen', '显示光的振动方向', 'Show the direction of oscillation of the light'),
  roChair: L3('Sesselform: alle Bindungen gestaffelt, keine Ringspannung – die energieärmste Form', '椅式：所有键都是交叉式，没有环张力——能量最低的构象', 'Chair: all bonds staggered, no ring strain – the form lowest in energy'),
  roBoat: L3('Wannenform: etwa 29 kJ/mol energiereicher als der Sessel (ekliptische Bindungen, Fahnenmast-H nur {d} Å voneinander entfernt)', '船式：比椅式能量高约 29 kJ/mol（重叠式键，旗杆 H 之间仅相距 {d} Å）', 'Boat: about 29 kJ/mol higher in energy than the chair (eclipsed bonds, flagpole H only {d} Å apart)'),
  roBoatMe: L3('Wannenform: etwa 29 kJ/mol energiereicher als der Sessel; die CH₃-Gruppe steht als „Fahnenmast“', '船式：比椅式能量高约 29 kJ/mol；CH₃ 基团处于“旗杆”位置', 'Boat: about 29 kJ/mol higher in energy than the chair; the CH₃ group stands as the “flagpole”'),
  roAx: L3('CH₃ axial: 7,3 kJ/mol energiereicher als äquatorial (1,3-diaxiale Abstoßung mit zwei axialen H)', 'CH₃ 处于直立键：比平伏键能量高 7.3 kJ/mol（与两个直立 H 的 1,3-双直立排斥）', 'CH₃ axial: 7.3 kJ/mol higher in energy than equatorial (1,3-diaxial repulsion with two axial H)'),
  roEq: L3('CH₃ äquatorial: die stabilste Form – bei 25 °C liegen etwa 95 % der Moleküle so vor', 'CH₃ 处于平伏键：最稳定的构象——25 °C 时约 95% 的分子处于这种构象', 'CH₃ equatorial: the most stable form – at 25 °C about 95 % of the molecules are in this form'),
  roCip: L3('{m} · {f}', '{m} · {f}', '{m} · {f}'), roPr: L3(' · Rangfolge: {p}', ' · 优先次序：{p}', ' · priorities: {p}'),
  right: L3(' · richtig: ({c})', ' · 正确：({c})', ' · right: ({c})'), wrong: L3(' · nicht richtig', ' · 不正确', ' · not right'),
  roDia: L3('({a})-Weinsäure{n} · {k} · Spiegelbild: {m} · spezifische Drehung {r}', '({a})-酒石酸{n} · {k} · 镜像：{m} · 比旋光度 {r}', '({a})-tartaric acid{n} · {k} · mirror image: {m} · specific rotation {r}'),
  chiral: L3('chiral', '手性', 'chiral'), achiral: L3('achiral (innere Spiegelebene)', '非手性（分子内有对称面）', 'achiral (internal mirror plane)'),
  enan: L3('({c}), ihr Enantiomer', '({c})，它的对映体', '({c}), its enantiomer'), same: L3('dasselbe Molekül', '同一个分子', 'the same molecule'),
  nL: L3(' = L-(+)-Weinsäure', ' = L-(+)-酒石酸', ' = L-(+)-tartaric acid'), nD: L3(' = D-(−)-Weinsäure', ' = D-(−)-酒石酸', ' = D-(−)-tartaric acid'), nM: L3(' = meso-Weinsäure', ' = 内消旋酒石酸', ' = meso-tartaric acid'),
  roPol: L3('Helligkeit hinter dem Analysator: {p} %', '检偏器后的亮度：{p}%', 'Brightness behind the analyser: {p} %'),
  tRing: L3('Energie der Formen (kJ/mol)', '各构象的能量（kJ/mol）', 'Energy of the forms (kJ/mol)'), tCip: L3('Blick so, dass Rang 4 nach hinten zeigt', '使优先级 4 朝后时看到的样子', 'View with rank 4 pointing backwards'),
  tDia: L3('Fischer-Projektion', '费歇尔投影式', 'Fischer projection'), tPol: L3('Blick gegen den Lichtstrahl', '迎着光线看', 'Looking against the light beam'),
  anl: L3('Analysator', '检偏器', 'analyser'), bright: L3('Helligkeit', '亮度', 'brightness'), lamp: L3('Natriumlampe', '钠灯', 'sodium lamp'), polz: L3('Polarisator', '起偏器', 'polariser'), tube: L3('Probenrohr', '样品管', 'sample tube'), eye: L3('Auge', '眼睛', 'eye'),
  orig: L3('Original', '原分子', 'original'), mirr: L3('Spiegelbild', '镜像', 'mirror image'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const R = Math.PI / 180;
/* ---------- small builder ---------- */
function build(atoms, bonds, parent, pos, back, spec) {
  const i = atoms.length; atoms.push([spec.e, pos.clone()]); if (parent != null) bonds.push([parent, i, spec.o || 1]);
  const ch = spec.c || []; if (!ch.length) return i;
  let dirs;
  if (spec.h === 2) { const ref = Math.abs(back.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0), n = back.clone().cross(ref).normalize(); dirs = [120, -120].map(a => back.clone().applyAxisAngle(n, a * R)); }
  else dirs = tetraFrom(back, spec.spin || 0);
  ch.forEach((c, j) => { const d = dirs[j]; build(atoms, bonds, i, pos.clone().addScaledVector(d, bondLen(spec, c, c.o || 1)), d.clone().negate(), c); });
  return i;
}
const H_ = { e: 'H' }, OH_ = { e: 'O', c: [H_] }, CH3_ = { e: 'C', c: [H_, H_, H_] }, COOH_ = { e: 'C', h: 2, c: [{ e: 'O', o: 2 }, { e: 'O', c: [H_] }] };
const GRP = { Br: { e: 'Br' }, Cl: { e: 'Cl' }, F: { e: 'F' }, H: H_, OH: OH_, CH3: CH3_, COOH: COOH_, NH2: { e: 'N', c: [H_, H_] }, C2H5: { e: 'C', c: [CH3_, H_, H_] } };
const GTX = { Br: 'Br', Cl: 'Cl', F: 'F', H: 'H', OH: 'OH', CH3: 'CH₃', COOH: 'COOH', NH2: 'NH₂', C2H5: 'C₂H₅' };
const SLOT = [V(0, 1, 0), V(0, -1 / 3, -0.9428), V(0.8165, -1 / 3, 0.4714), V(-0.8165, -1 / 3, 0.4714)];
export const CIPM = { // slots [up, back, front-right, front-left] and priority order (slot indices)
  bcf: { g: ['Br', 'H', 'Cl', 'F'], p: [0, 2, 3, 1] }, milch: { g: ['COOH', 'H', 'OH', 'CH3'], p: [2, 0, 3, 1] },
  ala: { g: ['COOH', 'H', 'NH2', 'CH3'], p: [2, 0, 3, 1] }, but: { g: ['C2H5', 'H', 'OH', 'CH3'], p: [2, 0, 3, 1] }
};
const mirX = v => V(-v.x, v.y, v.z);
export function cipOf(mol, form) { const M = CIPM[mol], d = k => form === 'b' ? mirX(SLOT[M.p[k]]) : SLOT[M.p[k]]; return d(0).clone().cross(d(1)).dot(d(2)) < 0 ? 'R' : 'S'; }
function cipMol(mol, form) {
  const atoms = [['C', V(0, 0, 0)]], bonds = [], first = [];
  CIPM[mol].g.forEach((g, k) => { const d = SLOT[k]; first.push(build(atoms, bonds, 0, d.clone().multiplyScalar(bondLen({ e: 'C' }, GRP[g], 1)), d.clone().negate(), GRP[g])); });
  if (form === 'b') atoms.forEach(a => { a[1] = mirX(a[1]); });
  return { atoms, bonds, first };
}
/* tartaric acid: OH side per centre; C2: OH right → R; C3: OH right → S */
export const TART = { RR: 'L', SS: 'D', RS: 'M', SR: 'M' };
function tartMol(c2, c3, mirror) {
  const atoms = [], bonds = []; const s2 = c2 === 'R' ? 1 : -1, s3 = c3 === 'S' ? 1 : -1;
  const a = build(atoms, bonds, null, V(0, 0.77, 0), V(0, -1, 0), { e: 'C' }), b = build(atoms, bonds, null, V(0, -0.77, 0), V(0, 1, 0), { e: 'C' }); bonds.push([a, b, 1]);
  [[a, 1, s2], [b, -1, s3]].forEach(([i, sy, s]) => { const p = atoms[i][1];
    const back = V(0, sy / 3, -0.9428), right = V(0.8165, sy / 3, 0.4714), left = V(-0.8165, sy / 3, 0.4714), oh = s > 0 ? right : left, h = s > 0 ? left : right;
    build(atoms, bonds, i, p.clone().addScaledVector(back, 1.52), back.clone().negate(), COOH_);
    build(atoms, bonds, i, p.clone().addScaledVector(oh, 1.43), oh.clone().negate(), OH_);
    build(atoms, bonds, i, p.clone().addScaledVector(h, 1.09), h.clone().negate(), H_); });
  if (mirror) atoms.forEach(x => { x[1] = mirX(x[1]); });
  return { atoms, bonds };
}
/* cyclohexane */
const RR = 1.457, Z0 = 0.25;
export function ringMol(conf, sub, mark) {
  const P = []; for (let k = 0; k < 6; k++) P.push(V(RR * Math.cos(k * 60 * R), (k % 2 ? -Z0 : Z0) * (conf === 'chair2' ? -1 : 1), -RR * Math.sin(k * 60 * R)));
  if (conf === 'boat') { const n = P[2].clone().sub(P[1]).cross(P[4].clone().sub(P[1])).normalize(), d = P[3].clone().sub(P[1]).dot(n); P[3].addScaledVector(n, -2 * d); }
  const atoms = P.map(p => ['C', p]), bonds = []; for (let k = 0; k < 6; k++) bonds.push([k, (k + 1) % 6, 1]);
  const up = [], free = [];
  for (let k = 0; k < 6; k++) { const a = P[(k + 5) % 6].clone().sub(P[k]).normalize(), b = P[(k + 1) % 6].clone().sub(P[k]).normalize(); const two = sp3Two(a, b).sort((u, v) => v.y - u.y); free.push(two); }
  const axial = []; // index of the free direction that is axial (larger |y|)
  for (let k = 0; k < 6; k++) axial.push(Math.abs(free[k][0].y) >= Math.abs(free[k][1].y) ? 0 : 1);
  const flag = [];
  for (let k = 0; k < 6; k++) free[k].forEach((d, j) => {
    if (k === 0 && j === 0 && sub === 'me') { build(atoms, bonds, 0, P[0].clone().addScaledVector(d, 1.54), d.clone().negate(), CH3_); return; }
    const e = mark ? (axial[k] === j ? 'Ha' : 'He') : 'H'; const q = P[k].clone().addScaledVector(d, 1.09); atoms.push([e, q]); bonds.push([k, atoms.length - 1, 1]); if (j === 0 && (k === 0 || k === 3)) flag.push(q);
  });
  const meAx = sub === 'me' && conf !== 'boat' ? axial[0] === 0 : null;
  return { atoms, bonds, flagD: flag.length === 2 ? flag[0].distanceTo(flag[1]) : null, meAx };
}
export const SPEC = { sac: 66.5, glc: 52.7, fru: -92.4, inv: -19.9, h2o: 0 };
export const alphaOf = (sp, c, l) => SPEC[sp] * c * l;

function makeFlat(init) {
  const st = Object.assign({ mode: 'ring', conf: 'chair', sub: 'none', mark: false, mol: 'milch', form: 'a', prio: false, view: false, guess: '', c2: 'R', c3: 'R', mir: false, sp: 'sac', c: 0.2, l: 1, an: 0, ev: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function mount(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab, num) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = num ? +v : v; if (k === 'mol' || k === 'form') st.guess = ''; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.conf = seg('conf', ['chair', 'boat', 'chair2'], v => T(STR.cO[v])); ctl.sub = seg('sub', ['none', 'me'], v => T(STR.sO[v])); ctl.mark = tg('mark');
    ctl.mol = seg('mol', ['bcf', 'milch', 'ala', 'but'], v => T(STR.mO[v])); ctl.form = seg('form', ['a', 'b'], v => T(STR.fO[v])); ctl.prio = tg('prio'); ctl.view = tg('view'); ctl.guess = seg('guess', ['', 'R', 'S'], v => T(STR.gO[v]));
    ctl.c2 = seg('c2', ['R', 'S'], v => '2' + v); ctl.c3 = seg('c3', ['R', 'S'], v => '3' + v); ctl.mir = tg('mir');
    ctl.sp = seg('sp', ['sac', 'glc', 'fru', 'inv', 'h2o'], v => T(STR.spO[v])); ctl.c = Controls.slider({ label: () => T(STR.c), min: 0.05, max: 0.3, step: 0.05, value: st.c, format: v => N(v, 2), onChange: guard('c', v => { st.c = Math.round(v * 20) / 20; }) });
    ctl.l = seg('l', [1, 2], v => v + ' dm', true); ctl.an = Controls.slider({ label: () => T(STR.an), min: -90, max: 90, step: 0.5, value: st.an, format: v => N(v, 1) + '°', onChange: guard('an', v => { st.an = Math.round(v * 2) / 2; }) }); ctl.ev = tg('ev');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { ring: ['conf', 'sub', 'mark'], cip: ['mol', 'form', 'prio', 'view', 'guess'], dia: ['c2', 'c3', 'mir'], pol: ['sp', 'c', 'l', 'an', 'ev'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'ring') {
      see(`cf:${st.conf}:${st.sub}`); if (st.mark) see('mark');
      const r = ringMol(st.conf, st.sub, false);
      ro = st.conf === 'boat' ? (st.sub === 'me' ? T(STR.roBoatMe) : T(STR.roBoat).replace('{d}', N(r.flagD, 1))) : st.sub === 'me' ? T(r.meAx ? STR.roAx : STR.roEq) : T(STR.roChair);
    } else if (M === 'cip') {
      see(`m:${st.mol}:${st.form}`); if (st.prio) see('pr'); if (st.view) see('v');
      const C = CIPM[st.mol], cf = cipOf(st.mol, st.form); if (st.guess === cf) see(`ok:${st.mol}:${st.form}`);
      ro = T(STR.roCip).replace('{m}', T(STR.mO[st.mol])).replace('{f}', T(STR.fO[st.form]));
      if (st.prio) ro += T(STR.roPr).replace('{p}', C.p.map((s, k) => (k + 1) + ' ' + GTX[C.g[s]]).join(', '));
      if (st.guess && !st.hide) ro += st.guess === cf ? T(STR.right).replace('{c}', cf) : T(STR.wrong);
    } else if (M === 'dia') {
      const k = st.c2 + st.c3, t = TART[k], mk = (st.c2 === 'R' ? 'S' : 'R') + (st.c3 === 'R' ? 'S' : 'R'); see('tc:' + k); if (st.mir) see('mir:' + k);
      ro = T(STR.roDia).replace('{a}', `2${st.c2},3${st.c3}`).replace('{n}', T(t === 'L' ? STR.nL : t === 'D' ? STR.nD : STR.nM)).replace('{k}', T(t === 'M' ? STR.achiral : STR.chiral))
        .replace('{m}', t === 'M' ? T(STR.same) : T(STR.enan).replace('{c}', `2${mk[0]},3${mk[1]}`)).replace('{r}', t === 'L' ? '+12°' : t === 'D' ? '−12°' : '0°');
    } else {
      const a = alphaOf(st.sp, st.c, st.l), I = Math.cos((st.an - a) * R) ** 2; if (Math.abs(st.an - a) <= 1 + 1e-9) see(`br:${st.sp}:${st.c}:${st.l}`); if (st.ev) see('ev');
      ro = T(STR.roPol).replace('{p}', N(I * 100, 0));
    }
    if (st.hide) ro = M === 'cip' ? ro : '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    if (M === 'ring') {
      s.txt(170, 13, T(STR.tRing), 9.5, 'middle', 'var(--muted)', 600);
      if (st.hide) return;
      const lv = st.sub === 'me' ? [['chair2', 0, STR.cO.chair2], ['chair', 7.3, STR.cO.chair], ['boat', 29, STR.cO.boat]] : [['chair', 0, STR.cO.chair], ['boat', 29, STR.cO.boat]];
      const Y = e => 150 - e * 3.9; line(40, 152, 40, 22, 'stroke:var(--muted)');
      [0, 10, 20, 30].forEach(e => s.txt(35, Y(e) + 3, String(e), 8, 'end', 'var(--muted)', 500));
      lv.forEach(([k, e, lab], i) => { const x = 70 + i * 90, on = k === st.conf || (st.sub !== 'me' && k === 'chair' && st.conf === 'chair2'); line(x, Y(e), x + 60, Y(e), `stroke:${on ? '#c0392b' : 'var(--text)'};stroke-width:${on ? 3 : 1.6}`);
        s.txt(x + 30, Y(e) - 5, T(lab) + (st.sub === 'me' && k !== 'boat' ? (k === 'chair' ? ' (ax)' : ' (eq)') : ''), 8.5, 'middle', on ? '#c0392b' : 'var(--text)', 600); });
    } else if (M === 'cip') {
      s.txt(170, 13, T(STR.tCip), 9.5, 'middle', 'var(--muted)', 600);
      const C = CIPM[st.mol], f = SLOT[1].clone(), u0 = V(0, 1, 0), u = u0.clone().addScaledVector(f, -u0.dot(f)).normalize(), r = f.clone().cross(u), cx = 170, cy = 95, K = 52;
      s.el('circle', { cx, cy, r: 5, style: 'fill:#3a3d42' }); s.el('circle', { cx, cy, r: 15, style: 'fill:none;stroke:var(--muted);stroke-dasharray:2 2' }); s.txt(cx + 18, cy + 16, 'H', 9, 'start', 'var(--muted)', 600);
      const pts = {};
      [0, 2, 3].forEach(k => { const d = st.form === 'b' ? mirX(SLOT[k]) : SLOT[k], x = cx + K * d.dot(r), y = cy - K * d.dot(u); pts[k] = [x, y]; line(cx, cy, x, y, 'stroke:var(--text);stroke-width:2');
        const rk = C.p.indexOf(k) + 1; s.txt(x + (x > cx + 5 ? 8 : x < cx - 5 ? -8 : 0), y + (y < cy ? -6 : 14), GTX[C.g[k]] + (st.prio ? ' (' + rk + ')' : ''), 10, x > cx + 5 ? 'start' : x < cx - 5 ? 'end' : 'middle', 'var(--text)', 700); });
      if (st.guess && st.guess === cipOf(st.mol, st.form) && !st.hide) { const order = C.p.slice(0, 3).map(k => pts[k]); let d = ''; for (let i = 0; i < 3; i++) { const a = order[i], b = order[(i + 1) % 3]; const am = Math.atan2(a[1] - cy, a[0] - cx), bm = Math.atan2(b[1] - cy, b[0] - cx); let db = bm - am; const cw = st.guess === 'R'; if (cw && db < 0) db += 2 * Math.PI; if (!cw && db > 0) db -= 2 * Math.PI; for (let j = 0; j <= 20; j++) { const t = am + db * (0.15 + 0.7 * j / 20); d += (i || j ? 'L' : 'M') + (cx + 36 * Math.cos(t)).toFixed(1) + ',' + (cy + 36 * Math.sin(t)).toFixed(1); } }
        s.el('path', { d, style: 'fill:none;stroke:#c0392b;stroke-width:1.8' }); s.txt(cx + 120, cy - 40, st.guess, 18, 'middle', '#c0392b', 700); }
    } else if (M === 'dia') {
      s.txt(170, 13, T(STR.tDia), 9.5, 'middle', 'var(--muted)', 600);
      const fis = (x, c2, c3, lab) => { const y0 = 40; line(x, y0, x, y0 + 90, 'stroke:var(--text);stroke-width:1.6'); [[y0 + 30, c2 === 'R' ? 1 : -1], [y0 + 60, c3 === 'S' ? 1 : -1]].forEach(([y, sgn]) => { line(x - 28, y, x + 28, y, 'stroke:var(--text);stroke-width:1.6'); s.txt(x + 32, y + 4, sgn > 0 ? 'OH' : 'H', 10, 'start', sgn > 0 ? '#d8392c' : 'var(--text)', 700); s.txt(x - 32, y + 4, sgn > 0 ? 'H' : 'HO', 10, 'end', sgn > 0 ? 'var(--text)' : '#d8392c', 700); });
        s.txt(x, y0 - 4, 'COOH', 10, 'middle', 'var(--text)', 700); s.txt(x, y0 + 102, 'COOH', 10, 'middle', 'var(--text)', 700); s.txt(x, y0 + 120, lab, 9, 'middle', 'var(--muted)', 600); };
      const mx = st.mir ? 95 : 170; fis(mx, st.c2, st.c3, `(2${st.c2},3${st.c3})`);
      if (st.mir) { line(170, 26, 170, 160, 'stroke:#7fa7c9;stroke-width:2;stroke-dasharray:5 4'); const a = st.c2 === 'R' ? 'S' : 'R', b = st.c3 === 'R' ? 'S' : 'R'; fis(245, a, b, `(2${a},3${b})`); }
      if (!st.hide && TART[st.c2 + st.c3] === 'M') line(mx - 50, 85, mx + 50, 85, 'stroke:#2e8a4e;stroke-width:1.5;stroke-dasharray:4 3');
    } else {
      s.txt(170, 13, T(STR.tPol), 9.5, 'middle', 'var(--muted)', 600);
      const cx = 120, cy = 92, K = 55; s.el('circle', { cx, cy, r: K, style: 'fill:#efe9d8;stroke:#555b66;stroke-width:3' });
      const dirP = a => [Math.sin(a * R), -Math.cos(a * R)];
      const [ax, ay] = dirP(st.an); s.el('rect', { x: cx - 4, y: cy - K + 4, width: 8, height: 2 * K - 8, transform: `rotate(${st.an} ${cx} ${cy})`, style: 'fill:#1d2230;opacity:0.85' }); void ax; void ay;
      s.txt(cx, cy + K + 13, T(STR.anl), 9, 'middle', 'var(--muted)', 600);
      if (st.ev && !st.hide) { const a = alphaOf(st.sp, st.c, st.l), [ex, ey] = dirP(a); line(cx - K * ex, cy - K * ey, cx + K * ex, cy + K * ey, 'stroke:#e0a21e;stroke-width:2;stroke-dasharray:5 3'); }
      if (!st.hide) { const I = Math.cos((st.an - alphaOf(st.sp, st.c, st.l)) * R) ** 2; s.el('rect', { x: 250, y: 40, width: 30, height: 104, style: 'fill:none;stroke:var(--muted)' }); s.el('rect', { x: 251, y: 143 - 102 * I, width: 28, height: 102 * I, style: 'fill:#f2c230' }); s.txt(265, 156, T(STR.bright), 9, 'middle', 'var(--muted)', 600); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { mount(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('mol' in cfg || 'form' in cfg) st.guess = '';
      ['mode', 'conf', 'sub', 'mark', 'mol', 'form', 'prio', 'view', 'guess', 'c2', 'c3', 'mir', 'sp', 'c', 'l', 'an', 'ev'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const SC = 0.2, CY = 0.5, DX = 0.62;
const CAM = { ring: [V(0.2, 1.35, 2.3), V(0, CY, 0)], cip: [V(2.15, 1.25, 0.8), V(0, CY + 0.17, 0)], dia: [V(0.4, 0.95, 2.4), V(0, CY, 0)], pol: [V(0.9, 1.25, 2.3), V(0, 0.42, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.ring[0], target: CAM.ring[1], fov: 34, minDistance: 0.8, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { ring: new THREE.Group(), cip: new THREE.Group(), dia: new THREE.Group(), pol: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const toArr = m => ({ atoms: m.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: m.bonds });
  /* ring */ const ringG = new THREE.Group(); ringG.position.y = CY; G.ring.add(ringG);
  /* cip */ const cipG = new THREE.Group(); cipG.position.y = CY; G.cip.add(cipG); const cLab = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0), fixed: true }));
  /* dia */ const diaL = new THREE.Group(), diaR = new THREE.Group(); G.dia.add(diaL, diaR);
  const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.95, 1.0), new THREE.MeshStandardMaterial({ color: 0xa9cbe6, transparent: true, opacity: 0.22, roughness: 0.05, depthWrite: false })); mirror.position.set(0, 0.5, 0); G.dia.add(mirror);
  const inner = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.75), new THREE.MeshStandardMaterial({ color: 0x5fbf7a, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })); inner.rotation.x = -Math.PI / 2; G.dia.add(inner);
  const dLab = [bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }), bench.label(V(0, 0, 0), { offset: V(0, 0, 0) })];
  /* pol */
  const PY = 0.42, mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.03, 0.08), mat(0x555b66)); rail.position.set(0, 0.015, 0); G.pol.add(rail);
  const post = x => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, PY, 8), mat(0x777d88)); m.position.set(x, PY / 2, 0); G.pol.add(m); };
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 14), new THREE.MeshStandardMaterial({ color: 0xffd54a, emissive: 0xffb300, emissiveIntensity: 0.9 })); lamp.position.set(-0.9, PY, 0); G.pol.add(lamp); post(-0.9);
  const disc = (x, col) => { const g = new THREE.Group(); g.position.set(x, PY, 0); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 40), mat(col)); ring.rotation.y = Math.PI / 2; const glass = new THREE.Mesh(new THREE.CircleGeometry(0.11, 32), new THREE.MeshStandardMaterial({ color: 0x9fb7c9, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); glass.rotation.y = Math.PI / 2;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.2, 0.012), mat(0x1d2230)); g.add(ring, glass, bar); G.pol.add(g); post(x); return g; };
  const polz = disc(-0.65, 0x555b66), anl = disc(0.62, 0x8a4a22);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xcfe3ef, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })); tube.rotation.z = Math.PI / 2; G.pol.add(tube);
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 1, 24), new THREE.MeshStandardMaterial({ color: 0xf3e3a8, transparent: true, opacity: 0.45, depthWrite: false })); liquid.rotation.z = Math.PI / 2; G.pol.add(liquid);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 8), new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.6 })); beam.rotation.z = Math.PI / 2; G.pol.add(beam);
  const beam2 = beam.clone(); beam2.material = beam.material.clone(); G.pol.add(beam2);
  const eye = new THREE.Mesh(new THREE.CircleGeometry(0.08, 32), new THREE.MeshBasicMaterial({ color: 0xffd54a })); eye.rotation.y = -Math.PI / 2; eye.position.set(0.88, PY, 0); G.pol.add(eye); post(0.88);
  const evG = new THREE.Group(); G.pol.add(evG);
  const pLab = [['lamp', V(-0.9, PY + 0.12, 0)], ['polz', V(-0.65, PY + 0.17, 0)], ['tube', V(0, PY + 0.12, 0)], ['anl', V(0.62, PY + 0.17, 0)], ['eye', V(0.88, PY + 0.14, 0)]].map(([k, p]) => ({ k, l: bench.label(p, { offset: V(0, 0, 0) }) }));
  const evDir = a => V(0, Math.cos(a * R), -Math.sin(a * R));
  const dbl = (x, a, len, c) => { const d = evDir(a).multiplyScalar(len / 2), o = V(x, PY, 0); if (len < 0.01) return; [1, -1].forEach(sg => evG.add(new THREE.ArrowHelper(d.clone().multiplyScalar(sg).normalize(), o, len / 2, c, Math.min(0.03, len / 4), 0.02))); };
  let mode0 = '', k0 = '', view0 = null;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); view0 = null; }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    cLab.forEach(l => l.show(M === 'cip')); dLab.forEach((l, i) => l.show(M === 'dia' && (i === 0 || st.mir))); pLab.forEach(p => p.l.show(M === 'pol'));
    if (M === 'cip' && st.view !== view0) { view0 = st.view; if (st.view) { const d = SLOT[1].clone().negate().normalize(); camera.position.copy(V(0, CY, 0).addScaledVector(d, 2.4)); } else camera.position.copy(CAM.cip[0]); controls.target.copy(CAM.cip[1]); controls.update(); }
    const key = JSON.stringify([M, st.conf, st.sub, st.mark, st.mol, st.form, st.prio, st.c2, st.c3, st.mir, st.sp, st.c, st.l, st.an, st.ev, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'ring') { ringG.clear(); ringG.add(buildModel(toArr(ringMol(st.conf, st.sub, st.mark)), SC).group); }
    else if (M === 'cip') {
      cipG.clear(); const m = cipMol(st.mol, st.form); cipG.add(buildModel(toArr(m), SC).group); const C = CIPM[st.mol];
      m.first.forEach((i, k) => { const p = m.atoms[i][1].clone().multiplyScalar(SC).add(V(0, CY, 0)); cLab[k].retarget(p); cLab[k].text = GTX[C.g[k]] + (st.prio ? ' · ' + (C.p.indexOf(k) + 1) : ''); });
    } else if (M === 'dia') {
      diaL.clear(); diaR.clear(); diaL.add(buildModel(toArr(tartMol(st.c2, st.c3, false)), SC).group); diaL.position.set(st.mir ? -DX : 0, CY, 0);
      if (st.mir) { diaR.add(buildModel(toArr(tartMol(st.c2, st.c3, true)), SC).group); diaR.position.set(DX, CY, 0); }
      mirror.visible = st.mir; inner.visible = !st.hide && TART[st.c2 + st.c3] === 'M'; inner.position.set(st.mir ? -DX : 0, CY, 0.02);
      dLab[0].retarget(V(st.mir ? -DX : 0, CY + 0.52, 0)); dLab[0].text = `(2${st.c2},3${st.c3})`; const a = st.c2 === 'R' ? 'S' : 'R', b = st.c3 === 'R' ? 'S' : 'R'; dLab[1].retarget(V(DX, CY + 0.52, 0)); dLab[1].text = `(2${a},3${b})`;
    } else {
      pLab.forEach(p => { p.l.text = T(STR[p.k]); });
      const L = 0.38 * st.l, x0 = -0.5, x1 = x0 + L; tube.scale.y = L; tube.position.set((x0 + x1) / 2, PY, 0); liquid.scale.y = L - 0.02; liquid.position.copy(tube.position); 
      liquid.material.color.set(st.sp === 'h2o' ? 0xcfe8f5 : 0xf3e3a8);
      anl.position.x = Math.max(0.62, x1 + 0.12); pLab[3].l.retarget(V(anl.position.x, PY + 0.17, 0)); eye.position.x = anl.position.x + 0.26; pLab[4].l.retarget(V(eye.position.x, PY + 0.14, 0));
      anl.rotation.x = -st.an * R; polz.rotation.x = 0;
      const a = alphaOf(st.sp, st.c, st.l), I = Math.cos((st.an - a) * R) ** 2;
      beam.scale.y = anl.position.x - (-0.9); beam.position.set((anl.position.x - 0.9) / 2, PY, 0);
      beam2.scale.y = eye.position.x - anl.position.x; beam2.position.set((eye.position.x + anl.position.x) / 2, PY, 0); beam2.material.opacity = 0.05 + 0.6 * I; beam2.visible = !st.hide;
      eye.material.color.setRGB(0.15 + 0.85 * I * (st.hide ? 0 : 1), 0.13 + 0.7 * I * (st.hide ? 0 : 1), 0.1 + 0.2 * I * (st.hide ? 0 : 1));
      evG.clear(); if (st.ev && !st.hide) { dbl(-0.56, 0, 0.18, 0xe0a21e); for (let k = 1; k <= 4; k++) dbl(x0 + L * k / 5, a * k / 5, 0.18, 0xe0a21e); dbl(x1 + 0.06, a, 0.18, 0xe0a21e); dbl(eye.position.x - 0.12, st.an, 0.18 * Math.abs(Math.cos((st.an - a) * R)), 0xc0392b); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.stereo3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
