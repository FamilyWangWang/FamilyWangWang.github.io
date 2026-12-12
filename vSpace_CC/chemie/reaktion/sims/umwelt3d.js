/* Reaktionen – Umweltchemie / 环境化学 / environmental chemistry (ES module).
   mode 'ozone': scene 'chap' – Chapman cycle as a story, step s = 0 … 3: 6 O₂ · UV-C splits 2 O₂ → 4 O · 4 O + 4 O₂ → 4 O₃ ·
       UV-B is absorbed: O₃ → O₂ + O (the UV does not reach the ground); scene 'cl' – catalytic cycle with one Cl atom
       (set free from a CFC by UV): 8 O₃ + 8 O; n = 0 … 8 in half steps: Cl + O₃ → ClO + O₂ (half step), ClO + O → Cl + O₂.
   mode 'ghg': molecule N2 / O2 / CO2 / H2O / CH4, normal mode index vib; partial charges (CO₂ C +0,7 O −0,35; H₂O O −0,8
       H +0,4; CH₄ C −0,6 H +0,15) give the dipole moment μ = Σ q·r; IR-active ⇔ μ changes during the vibration.
       Wavenumbers (gas phase): CO₂ 1388 (sym. stretch), 667 (bend), 2349 (asym.); H₂O 3657, 1595, 3756;
       CH₄ 2917 (sym. stretch), 1306 (bend), 3019 (asym.); N₂ 2331; O₂ 1556. dip shows the dipole arrow.
       Diagram: Earth’s thermal emission (Planck, 288 K) over the wavenumber with the band.
   mode 'kalk': scene 'lime' – 1 mmol Ca(OH)₂ in 1 L, co2 (mmol) bubbled in: CaCO₃ = co2 (≤ 1), then 2 − co2 (Ca(HCO₃)₂);
       scene 'cave' – CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻, c(Ca²⁺) = (K·p(CO₂)/4)^(1/3), K = 10^−5,97 (mol/L)³/atm (25 °C);
       pS: CO₂ in soil air (%), pC: CO₂ in cave air (%); deposit = (c(pS) − c(pC)) · 100 g/mol.
   mode 'ocean': seawater 25 °C, S = 35, total alkalinity 2300 µmol/kg, borate 416 µmol/kg; K₀ = 0,0284 mol/(kg·atm),
       pK₁ = 5,85, pK₂ = 8,97, pK_B = 8,60, pK_W = 13,22; Ca²⁺ 10,3 mmol/kg, K_sp(aragonite) = 6,65·10⁻⁷ mol²/kg².
       ppm = p(CO₂) in the air; Ω = c(Ca²⁺)·c(CO₃²⁻)/K_sp – shells of aragonite dissolve below 1.
   apply(cfg) keys: mode, scene, s, n, mol, vib, dip, co2, pS, pC, ppm, hide, reset, locked
   seen: 'z:chap:<s>' · 'z:cl:<n>' · 'g:<mol>:<vib>:<dip 0|1>' · 'l:<co2>' · 'c:<pS>:<pC>' · 'o:<ppm>'
   Registers window.Sims.umwelt3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { MOL, buildModel, pretty } from '../../shared/molecules.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  scene: L3('Versuch', '实验', 'Experiment'), sceneO: { chap: L3('Ozon entsteht', '臭氧的生成', 'ozone forms'), cl: L3('Chlor aus FCKW', '来自氟氯烃的氯', 'chlorine from CFCs'), lime: L3('Kalkwasser', '石灰水', 'limewater'), cave: L3('Tropfsteinhöhle', '钟乳石洞', 'stalactite cave') },
  s: L3('Schritt', '步骤', 'Step'), n: L3('Zyklen des Chloratoms', '氯原子的循环次数', 'Cycles of the chlorine atom'),
  mol: L3('Molekül', '分子', 'Molecule'), vib: L3('Schwingung', '振动', 'Vibration'), dip: L3('Dipolmoment zeigen', '显示偶极矩', 'Show the dipole moment'),
  co2: L3('eingeleitetes CO₂ (mmol)', '通入的 CO₂（mmol）', 'CO₂ bubbled in (mmol)'), pS: L3('CO₂ in der Bodenluft (%)', '土壤空气中的 CO₂（%）', 'CO₂ in the soil air (%)'), pC: L3('CO₂ in der Höhlenluft (%)', '洞穴空气中的 CO₂（%）', 'CO₂ in the cave air (%)'),
  ppm: L3('CO₂ in der Luft (ppm)', '空气中的 CO₂（ppm）', 'CO₂ in the air (ppm)'),
  chap: [L3('Sauerstoff O₂ in 25 km Höhe', '25 km 高空的氧气 O₂', 'Oxygen O₂ at a height of 25 km'), L3('O₂ + UV-C → O + O', 'O₂ + UV-C → O + O', 'O₂ + UV-C → O + O'), L3('O + O₂ → O₃', 'O + O₂ → O₃', 'O + O₂ → O₃'), L3('O₃ + UV-B → O₂ + O (UV-B wird verschluckt, es entsteht Wärme)', 'O₃ + UV-B → O₂ + O（UV-B 被吸收，产生热）', 'O₃ + UV-B → O₂ + O (the UV-B is swallowed and heat is produced)')],
  roCl: L3('{o3} O₃ · {o} O · {o2} O₂ · {cl}', '{o3} 个 O₃ · {o} 个 O · {o2} 个 O₂ · {cl}', '{o3} O₃ · {o} O · {o2} O₂ · {cl}'),
  clF: L3('1 Cl-Atom (frei)', '1 个 Cl 原子（自由）', '1 Cl atom (free)'), clO: L3('Cl steckt in ClO', 'Cl 在 ClO 中', 'Cl is bound in ClO'),
  eq1: L3('Cl + O₃ → ClO + O₂', 'Cl + O₃ → ClO + O₂', 'Cl + O₃ → ClO + O₂'), eq2: L3('ClO + O → Cl + O₂', 'ClO + O → Cl + O₂', 'ClO + O → Cl + O₂'),
  modes: { sym: L3('symmetrische Streckschwingung', '对称伸缩振动', 'symmetric stretch'), bend: L3('Biegeschwingung', '弯曲振动', 'bending'), asym: L3('asymmetrische Streckschwingung', '不对称伸缩振动', 'asymmetric stretch'), str: L3('Streckschwingung', '伸缩振动', 'stretch') },
  roG: L3('{m}: {mode}, {wn} cm⁻¹ (λ = {l} µm) · Dipolmoment {d} → {r}', '{m}：{mode}，{wn} cm⁻¹（λ = {l} µm）· 偶极矩{d} → {r}', '{m}: {mode}, {wn} cm⁻¹ (λ = {l} µm) · dipole moment {d} → {r}'),
  dCh: L3('ändert sich', '发生变化', 'changes'), dSt: L3('bleibt 0', '保持为零', 'stays zero'), act: L3('IR-aktiv: absorbiert Wärmestrahlung', '红外活性：吸收热辐射', 'IR-active: absorbs thermal radiation'), inact: L3('IR-inaktiv', '红外非活性', 'IR-inactive'),
  roL: L3('{c} mmol CaCO₃ ausgefallen{t} · gelöst: {ca} mmol Ca²⁺{h}', '析出 {c} mmol CaCO₃{t} · 溶解：{ca} mmol Ca²⁺{h}', '{c} mmol CaCO₃ precipitated{t} · dissolved: {ca} mmol Ca²⁺{h}'),
  turbid: L3(' – trüb', ' ——浑浊', ' – cloudy'), clear: L3(' – klar', ' ——澄清', ' – clear'), hco3: L3(' und {x} mmol HCO₃⁻', ' 和 {x} mmol HCO₃⁻', ' and {x} mmol HCO₃⁻'), oh: L3(' und {x} mmol OH⁻', ' 和 {x} mmol OH⁻', ' and {x} mmol OH⁻'),
  roC: L3('Sickerwasser löst {s} mg/L Kalk · im Gleichgewicht mit der Höhlenluft: {c} mg/L → {r}', '渗流水溶解 {s} mg/L 石灰 · 与洞穴空气平衡时：{c} mg/L → {r}', 'Seepage water dissolves {s} mg/L of limestone · in equilibrium with the cave air: {c} mg/L → {r}'),
  dep: L3('{d} mg Kalk pro Liter scheiden sich ab', '每升析出 {d} mg 石灰', '{d} mg of limestone per litre are deposited'), nodep: L3('nichts scheidet sich ab', '没有析出', 'nothing is deposited'),
  roO: L3('pH {ph} · Carbonat CO₃²⁻ {co3} µmol/kg · Sättigung Ω(Aragonit) = {om}{w}', 'pH {ph} · 碳酸根 CO₃²⁻ {co3} µmol/kg · 饱和度 Ω（文石）= {om}{w}', 'pH {ph} · carbonate CO₃²⁻ {co3} µmol/kg · saturation Ω(aragonite) = {om}{w}'),
  under: L3(' – untersättigt: Kalkschalen lösen sich auf', ' ——不饱和：钙质外壳溶解', ' – undersaturated: lime shells dissolve'),
  tChap: L3('Anzahl der Teilchen', '粒子数', 'Number of particles'), tCl: L3('Ozon und Chlor', '臭氧与氯', 'Ozone and chlorine'), tG: L3('Wärmestrahlung der Erde (288 K) und Absorptionsbande', '地球的热辐射（288 K）与吸收带', 'Earth’s thermal radiation (288 K) and absorption band'),
  tL: L3('Feststoff CaCO₃ im Becherglas', '烧杯中的 CaCO₃ 固体', 'Solid CaCO₃ in the beaker'), tC: L3('Gelöster Kalk im Gleichgewicht', '平衡时溶解的石灰', 'Dissolved limestone at equilibrium'), tO: L3('Anteile von CO₂, HCO₃⁻ und CO₃²⁻ (Meerwasser)', 'CO₂、HCO₃⁻ 和 CO₃²⁻ 的比例（海水）', 'Fractions of CO₂, HCO₃⁻ and CO₃²⁻ (seawater)'),
  wn: L3('Wellenzahl (cm⁻¹)', '波数（cm⁻¹）', 'Wavenumber (cm⁻¹)'), soil: L3('Boden', '土壤', 'soil'), rock: L3('Kalkstein', '石灰岩', 'limestone'), cave: L3('Höhle', '洞穴', 'cave'), ground: L3('Erdboden', '地面', 'ground'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- chemistry ---------- */
export const chapCounts = s => [{ O2: 6, O: 0, O3: 0 }, { O2: 4, O: 4, O3: 0 }, { O2: 0, O: 0, O3: 4 }, { O2: 1, O: 1, O3: 3 }][s];
export function clCounts(n) { const k = Math.floor(n), half = n - k > 0; return { O3: 8 - k - (half ? 1 : 0), O: 8 - k, O2: 2 * k + (half ? 1 : 0), ClO: half ? 1 : 0, Cl: half ? 0 : 1 }; }
const OH = (() => { const a = 104.5 / 2 * Math.PI / 180; return [0.96 * Math.sin(a), 0.96 * Math.cos(a)]; })();
const GEO = {   // atoms [el, x, y, z, q], bonds
  N2: { atoms: [['N', -0.55, 0, 0, 0], ['N', 0.55, 0, 0, 0]], bonds: [[0, 1, 3]] },
  O2: { atoms: [['O', -0.6, 0, 0, 0], ['O', 0.6, 0, 0, 0]], bonds: [[0, 1, 2]] },
  CO2: { atoms: [['C', 0, 0, 0, 0.7], ['O', -1.16, 0, 0, -0.35], ['O', 1.16, 0, 0, -0.35]], bonds: [[0, 1, 2], [0, 2, 2]] },
  H2O: { atoms: [['O', 0, -0.25, 0, -0.8], ['H', -OH[0], OH[1] - 0.25, 0, 0.4], ['H', OH[0], OH[1] - 0.25, 0, 0.4]], bonds: [[0, 1, 1], [0, 2, 1]] },
  CH4: { atoms: MOL.CH4.atoms.map((a, i) => [a[0], a[1], a[2], a[3], i ? 0.15 : -0.6]), bonds: MOL.CH4.bonds }
};
const u = (a, b) => { const d = [b[1] - a[1], b[2] - a[2], b[3] - a[3]], l = Math.hypot(...d); return d.map(x => x / l); };
function h2oModes() {
  const A = GEO.H2O.atoms, b1 = u(A[0], A[1]), b2 = u(A[0], A[2]), p1 = [b1[1], -b1[0], 0], p2 = [-b2[1], b2[0], 0];   // in-plane perpendiculars, both towards closing the angle
  const ox = (v1, v2) => [-(v1[0] + v2[0]) / 16, -(v1[1] + v2[1]) / 16, 0];
  return {
    sym: [ox(b1, b2), b1, b2], bend: [ox(p1, p2), p1, p2], asym: [ox(b1, b2.map(x => -x)), b1, b2.map(x => -x)]
  };
}
function ch4Modes() {
  const A = GEO.CH4.atoms, dirs = A.slice(1).map(a => u(A[0], a));
  const sym = [[0, 0, 0], ...dirs];
  const umb = [[0, -0.75, 0], [0, 0, 0], ...dirs.slice(1).map(() => [0, 1, 0])];   // lower three H swing up (bending)
  const asym = [[0, -1 / 12 * 2, 0], [0, 1, 0], ...dirs.slice(1).map(d => d.map(x => -x / 3))];
  return { sym, bend: umb, asym };
}
const HM = h2oModes(), CM = ch4Modes();
export const MODES = {
  N2: [{ k: 'str', wn: 2331, d: [[-1, 0, 0], [1, 0, 0]] }],
  O2: [{ k: 'str', wn: 1556, d: [[-1, 0, 0], [1, 0, 0]] }],
  CO2: [{ k: 'sym', wn: 1388, d: [[0, 0, 0], [-1, 0, 0], [1, 0, 0]] }, { k: 'bend', wn: 667, d: [[0, 1, 0], [0, -0.375, 0], [0, -0.375, 0]] }, { k: 'asym', wn: 2349, d: [[1, 0, 0], [-0.375, 0, 0], [-0.375, 0, 0]] }],
  H2O: [{ k: 'sym', wn: 3657, d: HM.sym }, { k: 'bend', wn: 1595, d: HM.bend }, { k: 'asym', wn: 3756, d: HM.asym }],
  CH4: [{ k: 'sym', wn: 2917, d: CM.sym }, { k: 'bend', wn: 1306, d: CM.bend }, { k: 'asym', wn: 3019, d: CM.asym }]
};
export function displaced(mol, vib, x) { const g = GEO[mol], m = MODES[mol][vib]; return g.atoms.map((a, i) => [a[0], a[1] + x * m.d[i][0], a[2] + x * m.d[i][1], a[3] + x * m.d[i][2], a[4]]); }
export const dipole = atoms => [0, 1, 2].map(k => atoms.reduce((s, a) => s + a[4] * a[k + 1], 0));
export function irActive(mol, vib) { const a = dipole(displaced(mol, vib, 0.05)), b = dipole(displaced(mol, vib, -0.05)); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > 1e-6; }
export const planck = wn => wn ** 3 / (Math.exp(1.4388 * wn / 288) - 1);
/* limewater */
export function lime(co2) { const c = co2 <= 1 ? co2 : Math.max(0, 2 - co2), ca = 1 - c, hco3 = co2 <= 1 ? 0 : 2 * Math.min(1, co2 - 1), oh = co2 <= 1 ? 2 * (1 - co2) : 0; return { caco3: c, ca, hco3, oh }; }
/* cave: mmol/L of Ca²⁺ in equilibrium with p (atm) */
export const K_KALK = 10 ** -5.97;
export const caEq = pPercent => 1000 * Math.cbrt(K_KALK * pPercent / 100 / 4);
/* ocean carbonate system */
const OC = { K0: 0.0284, K1: 10 ** -5.85, K2: 10 ** -8.97, KB: 10 ** -8.60, KW: 10 ** -13.22, TA: 2300e-6, TB: 416e-6, Ca: 0.0103, Ksp: 6.65e-7 };
export function ocean(ppm) {
  const co2 = OC.K0 * ppm * 1e-6, ta = h => co2 * OC.K1 / h + 2 * co2 * OC.K1 * OC.K2 / (h * h) + OC.TB * OC.KB / (OC.KB + h) + OC.KW / h - h;
  let lo = 6, hi = 10; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (ta(10 ** -m) > OC.TA) hi = m; else lo = m; }
  const pH = (lo + hi) / 2, h = 10 ** -pH, hco3 = co2 * OC.K1 / h, co3 = hco3 * OC.K2 / h;
  return { pH, co2, hco3, co3, dic: co2 + hco3 + co3, omega: OC.Ca * co3 / OC.Ksp };
}
export const bjerrum = pH => { const h = 10 ** -pH, a = h * h, b = h * OC.K1, c = OC.K1 * OC.K2, s = a + b + c; return [a / s, b / s, c / s]; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'ozone', scene: 'chap', s: 0, n: 0, mol: 'CO2', vib: 0, dip: false, co2: 0, pS: 3, pC: 0.04, ppm: 280, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const SC = ['chap', 'cl', 'lime', 'cave'];
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, d) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.scene = Controls.segmented({ label: () => T(STR.scene), value: st.scene, options: SC.map(v => ({ value: v, label: () => T(STR.sceneO[v]) })), onChange: guard('scene', v => { st.scene = v; }) });
    ctl.s = sl('s', 0, 3, 1, 0); ctl.n = sl('n', 0, 8, 0.5, 1);
    ctl.mol = Controls.segmented({ label: () => T(STR.mol), value: st.mol, options: ['N2', 'O2', 'CO2', 'H2O', 'CH4'].map(v => ({ value: v, label: () => pretty(v) })), onChange: guard('mol', v => { st.mol = v; st.vib = Math.min(st.vib, MODES[v].length - 1); }) });
    ctl.vib = Controls.segmented({ label: () => T(STR.vib), value: st.vib, options: [0, 1, 2].map(i => ({ value: i, label: () => { const m = MODES[st.mol][i]; return m ? T(STR.modes[m.k]) : '–'; } })), onChange: guard('vib', v => { st.vib = Math.min(v, MODES[st.mol].length - 1); }) });
    ctl.dip = Controls.toggle({ label: () => T(STR.dip), value: st.dip, onChange: guard('dip', v => { st.dip = !!v; }) });
    ctl.co2 = sl('co2', 0, 3, 0.25, 2); ctl.pS = sl('pS', 0.5, 5, 0.5, 1); ctl.pC = sl('pC', 0.04, 1, 0.04, 2); ctl.ppm = sl('ppm', 200, 1200, 40, 0);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ ozone: ['scene', st.scene === 'chap' ? 's' : 'n'], ghg: ['mol', 'vib', 'dip'], kalk: ['scene', st.scene === 'lime' ? 'co2' : 'pS', ...(st.scene === 'cave' ? ['pC'] : [])], ocean: ['ppm'] })[st.mode];
  function update() {
    const M = st.mode;
    if (M === 'ozone' && !['chap', 'cl'].includes(st.scene)) st.scene = 'chap';
    if (M === 'kalk' && !['lime', 'cave'].includes(st.scene)) st.scene = 'lime';
    const VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    ctl.scene.el.querySelectorAll('button').forEach((b, i) => { b.style.display = (M === 'ozone' ? i < 2 : i >= 2) ? '' : 'none'; });
    ctl.vib.el.querySelectorAll('button').forEach((b, i) => { b.style.display = i < MODES[st.mol].length ? '' : 'none'; });
    let ro = '';
    if (M === 'ozone' && st.scene === 'chap') { see(`z:chap:${st.s}`); ro = T(STR.chap[st.s]); }
    else if (M === 'ozone') { see(`z:cl:${st.n}`); const c = clCounts(st.n); ro = (st.n > 0 ? T(st.n % 1 ? STR.eq1 : STR.eq2) + ' · ' : '') + T(STR.roCl).replace('{o3}', c.O3).replace('{o}', c.O).replace('{o2}', c.O2).replace('{cl}', T(c.Cl ? STR.clF : STR.clO)); }
    else if (M === 'ghg') {
      see(`g:${st.mol}:${st.vib}:${st.dip ? 1 : 0}`); const m = MODES[st.mol][st.vib], a = irActive(st.mol, st.vib);
      ro = T(STR.roG).replace('{m}', pretty(st.mol)).replace('{mode}', T(STR.modes[m.k])).replace('{wn}', m.wn).replace('{l}', N(1e4 / m.wn, 1)).replace('{d}', T(a ? STR.dCh : STR.dSt)).replace('{r}', T(a ? STR.act : STR.inact));
    } else if (M === 'kalk' && st.scene === 'lime') {
      see(`l:${st.co2}`); const L = lime(st.co2);
      ro = T(STR.roL).replace('{c}', N(L.caco3, 2)).replace('{t}', T(L.caco3 > 0.001 ? STR.turbid : STR.clear)).replace('{ca}', N(L.ca, 2)).replace('{h}', L.hco3 > 0 ? T(STR.hco3).replace('{x}', N(L.hco3, 2)) : L.oh > 0 ? T(STR.oh).replace('{x}', N(L.oh, 2)) : '');
    } else if (M === 'kalk') {
      see(`c:${st.pS}:${st.pC}`); const s = caEq(st.pS) * 100, c = caEq(st.pC) * 100, d = s - c;
      ro = T(STR.roC).replace('{s}', N(s, 0)).replace('{c}', N(c, 0)).replace('{r}', d > 0.5 ? T(STR.dep).replace('{d}', N(d, 0)) : T(STR.nodep));
    } else {
      see(`o:${st.ppm}`); const O = ocean(st.ppm);
      ro = T(STR.roO).replace('{ph}', N(O.pH, 2)).replace('{co3}', N(O.co3 * 1e6, 0)).replace('{om}', N(O.omega, 2)).replace('{w}', O.omega < 1 ? T(STR.under) : '');
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const bars = rows => { const mx = Math.max(1, ...rows.map(r => r[1])); rows.forEach(([lab, v, col], i) => { const y = 26 + i * 26; s.txt(110, y + 12, lab, 9.5, 'end', 'var(--text)', 600); if (st.hide) return; s.el('rect', { x: 116, y: y + 2, width: Math.max(1, v / mx * 180), height: 15, style: `fill:${col}` }); s.txt(122 + v / mx * 180, y + 13, String(v), 9, 'start', 'var(--text)', 700); }); };
    if (M === 'ozone' && st.scene === 'chap') { title('tChap'); const c = chapCounts(st.s); bars([['O₂', c.O2, '#d8392c'], ['O', c.O, '#f08a7c'], ['O₃', c.O3, '#5a7bd6']]); }
    else if (M === 'ozone') { title('tCl'); const c = clCounts(st.n); bars([['O₃', c.O3, '#5a7bd6'], ['O', c.O, '#f08a7c'], ['O₂', c.O2, '#d8392c'], ['Cl', c.Cl, '#3fae4a'], ['ClO', c.ClO, '#8bc34a']]); }
    else if (M === 'ghg') {
      title('tG'); const X = w => 40 + w / 4000 * 280, mx = planck(565), Y = v => 150 - v / mx * 110;
      line(40, 150, 320, 150, 'stroke:var(--muted)'); s.txt(320, 163, T(STR.wn), 8.5, 'end', 'var(--muted)', 600);
      [1000, 2000].forEach(w => s.txt(X(w), 162, String(w), 7.5, 'middle', 'var(--muted)', 500));
      const pts = []; for (let w = 20; w <= 4000; w += 20) pts.push([X(w), Y(planck(w))]); path(pts, 'fill:none;stroke:#e08a3c;stroke-width:1.6');
      if (st.hide) return; const m = MODES[st.mol][st.vib], a = irActive(st.mol, st.vib);
      s.el('rect', { x: X(m.wn - 40), y: 30, width: X(80) - 40, height: 120, style: `fill:${a ? '#c0392b' : 'var(--muted)'};fill-opacity:${a ? 0.35 : 0.15}` });
      s.txt(X(m.wn), 26, m.wn + ' cm⁻¹', 8, 'middle', a ? '#c0392b' : 'var(--muted)', 700);
    } else if (M === 'kalk' && st.scene === 'lime') {
      title('tL'); const X = c => 40 + c / 3 * 280, Y = v => 150 - v * 110; line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 30, 40, 150, 'stroke:var(--muted)');
      s.txt(320, 163, 'CO₂ (mmol)', 8.5, 'end', 'var(--muted)', 600); s.txt(44, 36, 'CaCO₃ (mmol)', 8.5, 'start', 'var(--muted)', 600); [1, 2].forEach(c => s.txt(X(c), 162, String(c), 7.5, 'middle', 'var(--muted)', 500)); s.txt(36, Y(1) + 3, '1', 7.5, 'end', 'var(--muted)', 500);
      if (st.hide) return; const pts = []; for (let c = 0; c <= st.co2 + 1e-9; c += 0.05) pts.push([X(c), Y(lime(c).caco3)]); if (pts.length > 1) path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.8');
      s.el('circle', { cx: X(st.co2), cy: Y(lime(st.co2).caco3), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'kalk') {
      title('tC'); const X = p => 40 + p / 5 * 280, mx = caEq(5) * 100, Y = v => 150 - v / mx * 110;
      line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 30, 40, 150, 'stroke:var(--muted)'); s.txt(320, 163, 'CO₂ (%)', 8.5, 'end', 'var(--muted)', 600); s.txt(44, 36, 'mg/L', 8.5, 'start', 'var(--muted)', 600);
      [1, 2, 3, 4].forEach(p => s.txt(X(p), 162, String(p), 7.5, 'middle', 'var(--muted)', 500)); [100, 200].forEach(v => s.txt(36, Y(v) + 3, String(v), 7.5, 'end', 'var(--muted)', 500));
      const pts = []; for (let p = 0.01; p <= 5; p += 0.05) pts.push([X(p), Y(caEq(p) * 100)]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.6');
      if (st.hide) return; const ys = Y(caEq(st.pS) * 100), yc = Y(caEq(st.pC) * 100);
      s.el('circle', { cx: X(st.pS), cy: ys, r: 3.5, style: 'fill:#8a6a3a' }); s.el('circle', { cx: X(st.pC), cy: yc, r: 3.5, style: 'fill:#c0392b' });
      if (st.pS > st.pC) line(X(st.pC), ys, X(st.pC), yc, 'stroke:#c0392b;stroke-width:2');
    } else {
      title('tO'); const X = ph => 40 + (ph - 4) / 7 * 280, Y = f => 150 - f * 110;
      line(40, 150, 320, 150, 'stroke:var(--muted)'); s.txt(320, 163, 'pH', 8.5, 'end', 'var(--muted)', 600); [5, 6, 7, 8, 9, 10].forEach(p => s.txt(X(p), 162, String(p), 7.5, 'middle', 'var(--muted)', 500));
      const cols = ['#8a8f99', '#2f6fae', '#c0392b'], labs = ['CO₂', 'HCO₃⁻', 'CO₃²⁻'];
      [0, 1, 2].forEach(i => { const pts = []; for (let p = 4; p <= 11; p += 0.05) pts.push([X(p), Y(bjerrum(p)[i])]); path(pts, `fill:none;stroke:${cols[i]};stroke-width:1.6`); });
      s.txt(X(4.6), Y(0.92), labs[0], 8.5, 'start', cols[0], 700); s.txt(X(6.3), Y(0.8), labs[1], 8.5, 'end', cols[1], 700); s.txt(X(10.6), Y(0.92), labs[2], 8.5, 'end', cols[2], 700);
      if (st.hide) return; const O = ocean(st.ppm); line(X(O.pH), 26, X(O.pH), 150, 'stroke:var(--text);stroke-dasharray:3 3'); s.txt(X(O.pH) + 3, 144, 'pH ' + N(O.pH, 2), 8, 'start', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'scene', 's', 'n', 'mol', 'vib', 'dip', 'co2', 'pS', 'pC', 'ppm'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const C0 = V(0, 1.0, 0);
const CAM = { chap: [V(0, 1.35, 3.9), V(0, 1.1, 0)], cl: [V(0, 1.35, 3.9), V(0, 1.1, 0)], ghg: [V(0.3, 1.25, 1.9), V(0, 1.0, 0)], lime: [V(0.6, 1.0, 2.0), V(0, 0.45, 0)], cave: [V(0.3, 1.25, 4.3), V(0, 1.05, 0)], ocean: [V(1.3, 1.6, 3.3), V(0, 0.9, 0)] };
const ATOM = { O: [['O', 0, 0, 0]], Cl: [['Cl', 0, 0, 0]] };
const MOLX = {
  O2: MOL.O2, O: { atoms: ATOM.O, bonds: [] }, Cl: { atoms: ATOM.Cl, bonds: [] },
  O3: (() => { const a = 58.4 * Math.PI / 180, r = 1.28; return { atoms: [['O', 0, 0.3, 0], ['O', -r * Math.sin(a), 0.3 - r * Math.cos(a), 0], ['O', r * Math.sin(a), 0.3 - r * Math.cos(a), 0]], bonds: [[0, 1, 2], [0, 2, 1]] }; })(),
  ClO: { atoms: [['Cl', -0.6, 0, 0], ['O', 0.97, 0, 0]], bonds: [[0, 1, 1]] }
};
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.chap[0], target: CAM.chap[1], fov: 34, minDistance: 0.5, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(), vibG = new THREE.Group(); scene.add(dyn, vibG);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry && !c.geometry.userData.shared) c.geometry.dispose(); }); } };
  const box = (w, h, d, col, op = 1) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: col, transparent: op < 1, opacity: op, roughness: 0.8, depthWrite: op >= 1 }));
  const place = (mol, pos, sc = 0.09, rot = 0) => { const m = buildModel(MOLX[mol] || MOL[mol], sc); m.group.position.copy(pos); m.group.rotation.set(rot * 0.7, rot, rot * 0.4); dyn.add(m.group); return m; };
  const ray = (from, to, col) => { const d = to.clone().sub(from); const a = new THREE.ArrowHelper(d.clone().normalize(), from, d.length(), col, 0.07, 0.04); dyn.add(a); };
  const lb = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const rng = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let mode0 = '', k0 = '', vibT = 0, dipArrow = null;
  const grid = (k, n) => { const cols = 4, r = Math.floor(k / cols), c = k % cols; return V(-0.9 + c * 0.6 + (r % 2) * 0.15, 1.55 - r * 0.42, -0.1 + 0.2 * rng(k)); };
  function sync() {
    const st = flat.state, M = st.mode === 'ozone' || st.mode === 'kalk' ? st.scene : st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.s, st.n, st.mol, st.vib, st.dip, st.co2, st.pS, st.pC, st.ppm, st.hide]); if (key === k0) return; k0 = key;
    clear(dyn); clear(vibG); dipArrow = null; lb.forEach(l => l.show(false));
    if (M === 'chap' || M === 'cl') {
      const ground = box(2.6, 0.04, 1.2, 0x7a9a5a); ground.position.set(0, 0.02, 0); dyn.add(ground); label(0, V(-1.05, 0.06, 0.5), T(STR.ground));
      const strat = box(2.8, 1.3, 0.9, 0x9fc4ef, 0.18); strat.position.set(0, 1.4, 0); dyn.add(strat);
      if (M === 'chap') {
        const c = chapCounts(st.s), list = [];
        if (st.s === 0) for (let i = 0; i < 6; i++) list.push('O2');
        if (st.s === 1) { for (let i = 0; i < 4; i++) list.push('O2'); for (let i = 0; i < 4; i++) list.push('O'); }
        if (st.s === 2) for (let i = 0; i < 4; i++) list.push('O3');
        if (st.s === 3) { list.push('O3', 'O3', 'O3', 'O2', 'O'); }
        void c; list.forEach((m, i) => place(m, grid(i), 0.2, i));
        if (st.s === 1) { ray(V(-0.75, 2.15, 0), V(-0.55, 1.68, 0), 0x8e44ad); ray(V(0.0, 2.15, 0), V(0.1, 1.68, 0), 0x8e44ad); label(1, V(-0.75, 2.17, 0), 'UV-C'); }
        if (st.s === 3) { ray(V(1.25, 2.15, 0.1), V(0.6, 1.28, 0.1), 0x8e44ad); label(1, V(1.25, 2.17, 0.1), 'UV-B'); const glow = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), new THREE.MeshBasicMaterial({ color: 0xff9a3c, transparent: true, opacity: 0.35 })); glow.position.set(0.55, 1.2, 0.1); dyn.add(glow); }
        if (st.s === 2) { ray(V(1.25, 2.15, 0.1), V(1.0, 1.8, 0.1), 0x8e44ad); label(1, V(1.25, 2.17, 0.1), 'UV-B'); }
        if (st.s < 2) { ray(V(1.25, 2.15, 0.1), V(0.7, 0.08, 0.1), 0x8e44ad); label(1, V(1.25, 2.17, 0.1), 'UV-B'); }
      } else {
        const c = clCounts(st.n), list = [];
        for (let i = 0; i < c.O3; i++) list.push('O3'); for (let i = 0; i < c.O; i++) list.push('O'); for (let i = 0; i < c.O2; i++) list.push('O2');
        list.forEach((m, i) => place(m, V(-1.0 + (i % 8) * 0.29, 1.85 - Math.floor(i / 8) * 0.3, -0.15 + 0.3 * rng(i)), 0.13, i));
        const cp = V(0.0, 0.75, 0.3); place(c.Cl ? 'Cl' : 'ClO', cp, 0.2, 0.3); label(2, cp.clone().add(V(0, 0.2, 0)), c.Cl ? 'Cl' : 'ClO');
      }
    } else if (M === 'ghg') {
      const g = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.03, 40), new THREE.MeshStandardMaterial({ color: 0x5a6070 })); g.position.set(0, 0.6, 0); dyn.add(g);
    } else if (M === 'lime') {
      const L = lime(st.co2);
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.3, 0.75, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); glass.position.set(0, 0.375, 0); dyn.add(glass);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.29, 0.55, 48), new THREE.MeshStandardMaterial({ color: st.hide ? 0xbfe0f0 : new THREE.Color(0xbfe0f0).lerp(new THREE.Color(0xf4f4f0), L.caco3 * 0.95), transparent: true, opacity: 0.45 + 0.5 * (st.hide ? 0 : L.caco3), depthWrite: false })); water.position.set(0, 0.285, 0); dyn.add(water);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 10), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.6 })); tube.position.set(0.12, 0.55, 0.05); dyn.add(tube);
      if (st.co2 > 0) for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.012 + 0.008 * rng(i), 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); b.position.set(0.12 + 0.06 * (rng(i + 5) - 0.5), 0.17 + 0.38 * rng(i + 9), 0.05 + 0.06 * (rng(i + 3) - 0.5)); dyn.add(b); }
      label(0, V(0.12, 0.98, 0.05), 'CO₂');
    } else if (M === 'cave') {
      const soil = box(2.4, 0.3, 0.6, 0x6b4a2e); soil.position.set(0, 1.85, 0); dyn.add(soil);
      const rock1 = box(2.4, 0.55, 0.6, 0xb9b4a6); rock1.position.set(0, 1.43, 0); dyn.add(rock1);
      const floor = box(2.4, 0.3, 0.6, 0xb9b4a6); floor.position.set(0, 0.15, 0); dyn.add(floor);
      [-1.05, 1.05].forEach(x => { const w = box(0.3, 1.0, 0.6, 0xb9b4a6); w.position.set(x, 0.65, 0); dyn.add(w); });
      const nS = Math.round(st.pS * 6); for (let i = 0; i < nS; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshStandardMaterial({ color: 0xe7e2d6 })); b.position.set(-1.1 + 2.2 * rng(i), 1.72 + 0.26 * rng(i + 40), 0.31); dyn.add(b); }
      label(0, V(0.85, 2.02, 0.3), T(STR.soil)); label(1, V(-0.95, 1.5, 0.32), T(STR.rock)); label(2, V(-0.6, 0.45, 0.3), T(STR.cave));
      const d = st.hide ? 0 : Math.max(0, caEq(st.pS) - caEq(st.pC)), len = Math.min(0.7, d * 0.28);
      if (len > 0.005) { const tite = new THREE.Mesh(new THREE.ConeGeometry(0.06 + len * 0.1, len, 20), new THREE.MeshStandardMaterial({ color: 0xe9e2cf, roughness: 0.6 })); tite.rotation.x = Math.PI; tite.position.set(0.1, 1.15 - len / 2, 0); dyn.add(tite);
        const mite = new THREE.Mesh(new THREE.ConeGeometry(0.08 + len * 0.12, len * 0.7, 20), new THREE.MeshStandardMaterial({ color: 0xe9e2cf, roughness: 0.6 })); mite.position.set(0.1, 0.3 + len * 0.35, 0); dyn.add(mite); }
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.025, 14, 10), new THREE.MeshStandardMaterial({ color: 0x8fc3ea, transparent: true, opacity: 0.8 })); drop.position.set(0.1, 1.1 - len - 0.08, 0); dyn.add(drop);
      const nC = Math.round(st.pC * 30); for (let i = 0; i < nC; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), new THREE.MeshStandardMaterial({ color: 0x8a8f99 })); b.position.set(-0.8 + 1.6 * rng(i + 70), 0.4 + 0.65 * rng(i + 90), -0.2 + 0.4 * rng(i + 20)); dyn.add(b); }
    } else {
      const O = ocean(st.ppm), sea = box(2.0, 0.9, 1.2, new THREE.Color().setHSL(0.55 - (8.25 - O.pH) * 0.12, 0.55, 0.45), 0.55); sea.position.set(0, 0.47, 0); dyn.add(sea);
      const nC = Math.round(st.ppm / 40); for (let i = 0; i < nC; i++) { const m = buildModel(MOL.CO2, 0.05); m.group.position.set(-0.9 + 1.8 * rng(i), 1.05 + 0.6 * rng(i + 30), -0.5 + rng(i + 60)); m.group.rotation.set(rng(i + 1) * 3, rng(i + 2) * 3, 0); dyn.add(m.group); }
      const om = st.hide ? 3 : O.omega, sc = Math.max(0.25, Math.min(1, 0.45 + 0.18 * om));
      const shell = new THREE.Mesh(new THREE.TorusKnotGeometry(0.1, 0.035, 80, 10, 2, 3), new THREE.MeshStandardMaterial({ color: 0xf2e6d0, roughness: 0.5, transparent: om < 1, opacity: om < 1 ? 0.35 + 0.6 * om : 1 })); shell.scale.setScalar(sc); shell.position.set(0.3, 0.2, 0.2); dyn.add(shell);
      label(0, V(0.3, 0.42, 0.2), 'CaCO₃');
    }
  }
  bench.onFrame(dt => {
    const st = flat.state; if (st.mode !== 'ghg') return;
    vibT += dt; const x = 0.16 * Math.sin(vibT * 5), atoms = displaced(st.mol, st.vib, x);
    clear(vibG); const m = buildModel({ atoms: atoms.map(a => [a[0], a[1], a[2], a[3]]), bonds: GEO[st.mol].bonds }, 0.28); m.group.position.copy(C0); vibG.add(m.group);
    if (st.dip && !st.hide) { const mu = dipole(atoms), base = dipole(displaced(st.mol, st.vib, 0)), l = Math.hypot(...mu); void base;
      if (l > 1e-3) { const a = new THREE.ArrowHelper(V(...mu).normalize(), C0.clone().add(V(0, 0, 0.25)), Math.min(0.6, 0.15 + l * 1.2), 0x2e8b57, 0.06, 0.04); vibG.add(a); } }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.umwelt3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
