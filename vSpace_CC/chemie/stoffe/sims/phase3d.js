/* Physikalische Chemie im Raum – Phasendiagramm, Siedediagramm, Osmose, Kolloide (ES module).
   mode 'pd': phase diagrams of H₂O and CO₂ (p logarithmic, 10⁻³ … 10³ bar). Boundaries:
       vapour pressure ln p = A − B/(T + C) through triple point, one point and the critical point
       (H₂O: 273.16 K / 0.00612 bar, 373.15 K / 1.01325 bar, 647.1 K / 220.6 bar; CO₂: 216.58 K / 5.185 bar, 273.15 K / 34.85 bar, 304.13 K / 73.77 bar),
       sublimation by Clausius–Clapeyron (H₂O: B = 6141 K; CO₂: through 194.65 K / 1.01325 bar), melting lines straight
       (H₂O −135 bar/K, CO₂ +52 bar/K). T: H₂O 250 … 700 K, CO₂ 170 … 330 K (step 1 K); lp = log₁₀(p/bar), step 0.05.
   mode 'dist': benzene–toluene at 1.013 bar, Raoult + Antoine (mmHg, °C; benzene 6.90565/1211.033/220.79, toluene 6.95464/1344.8/219.482).
       Feed x0 = 0.05 … 0.95 (benzene mole fraction), n = 0 … 6 theoretical plates: x_{k+1} = y(x_k).
   mode 'osm': semipermeable membrane, solution right: sugar (i = 1) or NaCl (i = 2), c = 0 … 1 mol/L (step 0.05), T = 298 K;
       π = i·c·R·T (R = 0.08314 L·bar/(mol·K)); piston pressure pext = 0 … 40 bar (step 0.1). Net water flow into the solution if pext < π.
   mode 'coll': particle diameter d = 10^ld nm, ld = −0.5 … 4 (step 0.1), laser 450 | 650 nm; scattering per mass S ~ (x³/λ)/(1 + (x/2)⁴), x = πd/λ (small: d³/λ⁴, large: 1/d for every colour);
       beam brightness b = clamp((log₁₀(S/Smax) + 6)/5); solution d < 1 nm, colloid 1 nm … 1 µm, suspension > 1 µm.
       Stokes settling (Δρ = 1000 kg/m³, η = 1 mPa·s): v = Δρ·g·d²/(18η).
   apply(cfg) keys: mode, sub, T, lp, x0, n, solute, c, pext, ld, laser, hide, reset, locked
   seen: 'ph:<sub>:<T>:<lp>' + 'st:<sub>:<phase>:<lp>' (phase solid|liquid|gas|sc) · 'd:<x0>:<n>' + 'top95' (top ≥ 0.95) ·
         'o:<solute>:<c>:<pext>' + 'eq:<solute>:<c>' (|pext − π| ≤ 0.1) + 'rev:<solute>:<c>' (pext > π + 0.1, c > 0) ·
         'k:<ld>:<laser>' + 'cls:<sol|col|sus>' + 'ty' (beam clearly visible, b ≥ 0.15). Registers window.Sims.phase3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/* ---------- phase diagrams ---------- */
function antoine3(p1, p2, p3) { // ln p = A − B/(T + C) through three points
  const f = C => { const a = 1 / (p1[0] + C) - 1 / (p2[0] + C), b = 1 / (p2[0] + C) - 1 / (p3[0] + C); return (Math.log(p2[1]) - Math.log(p1[1])) / (Math.log(p3[1]) - Math.log(p2[1])) - a / b; };
  let lo = -150, hi = 150; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === Math.sign(f(lo))) lo = m; else hi = m; }
  const C = (lo + hi) / 2, B = (Math.log(p2[1]) - Math.log(p1[1])) / (1 / (p1[0] + C) - 1 / (p2[0] + C)), A = Math.log(p1[1]) + B / (p1[0] + C); return T => Math.exp(A - B / (T + C));
}
export const SUB = {
  H2O: { Tt: 273.16, pt: 0.00612, Tc: 647.1, pc: 220.6, T0: 250, T1: 700, vap: antoine3([273.16, 0.00612], [373.15, 1.01325], [647.1, 220.6]), Bs: 6141, melt: -135 },
  CO2: { Tt: 216.58, pt: 5.185, Tc: 304.13, pc: 73.77, T0: 170, T1: 330, vap: antoine3([216.58, 5.185], [273.15, 34.85], [304.13, 73.77]), Bs: Math.log(5.185 / 1.01325) / (1 / 194.65 - 1 / 216.58), melt: 52 }
};
export const psub = (s, T) => { const S = SUB[s]; return S.pt * Math.exp(-S.Bs * (1 / T - 1 / S.Tt)); };
export const pmelt = (s, T) => SUB[s].pt + SUB[s].melt * (T - SUB[s].Tt);
export function phaseAt(s, T, p) {
  const S = SUB[s];
  if (T > S.Tc && p > S.pc) return 'sc';
  if (T < S.Tt) { if (p < psub(s, T)) return 'gas'; if (s === 'H2O' && p > pmelt(s, T)) return 'liquid'; return 'solid'; }
  if (T > S.Tc) return 'gas';
  if (p < S.vap(T)) return 'gas';
  if (s === 'CO2' && p > pmelt(s, T)) return 'solid';
  return 'liquid';
}
/* ---------- boiling diagram ---------- */
const ANT = { b: [6.90565, 1211.033, 220.79], t: [6.95464, 1344.8, 219.482] };
const Pv = (k, t) => Math.pow(10, ANT[k][0] - ANT[k][1] / (ANT[k][2] + t));
export function bubbleT(x) { let lo = 70, hi = 120; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (x * Pv('b', m) + (1 - x) * Pv('t', m) > 760) hi = m; else lo = m; } return (lo + hi) / 2; }
export const yOf = x => x * Pv('b', bubbleT(x)) / 760;
export function dewT(y) { let lo = 70, hi = 120; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (y * 760 / Pv('b', m) + (1 - y) * 760 / Pv('t', m) > 1) lo = m; else hi = m; } return (lo + hi) / 2; }
export function stages(x0, n) { const X = [x0]; for (let k = 0; k < n; k++) X.push(yOf(X[X.length - 1])); return X; }
/* ---------- osmosis ---------- */
export const piOsm = (solute, c) => (solute === 'NaCl' ? 2 : 1) * c * 0.08314 * 298;
/* ---------- colloids ---------- */
const Sraw = (d, l) => { const x = Math.PI * d / l; return x * x * x * (450 / l) / (1 + Math.pow(x / 2, 4)); };
let SMAX = 0; for (let ld = -1; ld <= 4.5; ld += 0.01) SMAX = Math.max(SMAX, Sraw(Math.pow(10, ld), 450));
export const scat = (ld, l) => Sraw(Math.pow(10, ld), l) / SMAX;
export const beamB = (ld, l) => Math.max(0, Math.min(1, (Math.log10(scat(ld, l)) + 6) / 5));
export const cls = ld => ld < 0 ? 'sol' : ld <= 3 ? 'col' : 'sus';
export const settle = ld => { const d = Math.pow(10, ld) * 1e-9; return 1000 * 9.81 * d * d / (18 * 1e-3) * 1000 * 3600; }; // mm/h

const STR = {
  sub: L3('Stoff', '物质', 'Substance'), T: L3('Temperatur T', '温度 T', 'Temperature T'), lp: L3('Druck p', '压强 p', 'Pressure p'),
  phO: { solid: L3('fest', '固态', 'solid'), liquid: L3('flüssig', '液态', 'liquid'), gas: L3('gasförmig', '气态', 'gas'), sc: L3('überkritisch', '超临界', 'supercritical') },
  x0: L3('Benzolanteil im Gemisch x₀', '混合物中苯的摩尔分数 x₀', 'Benzene fraction in the mixture x₀'), n: L3('Zahl der Destillationsstufen (Böden)', '蒸馏级数（塔板数）', 'Number of distillation stages (plates)'),
  solute: L3('gelöster Stoff', '溶质', 'Solute'), soluteO: { sugar: L3('Zucker', '糖', 'sugar'), NaCl: L3('Kochsalz NaCl', '食盐 NaCl', 'salt NaCl') },
  c: L3('Konzentration c', '浓度 c', 'Concentration c'), pext: L3('Druck auf die Lösung (Kolben)', '施加在溶液上的压强（活塞）', 'Pressure on the solution (piston)'),
  ld: L3('Teilchendurchmesser d', '粒子直径 d', 'Particle diameter d'), laser: L3('Laser', '激光', 'Laser'),
  roPd: L3('{sub}: T = {T} K ({C} °C), p = {p} bar → {ph}', '{sub}：T = {T} K（{C} °C），p = {p} bar → {ph}', '{sub}: T = {T} K ({C} °C), p = {p} bar → {ph}'),
  roPdT: L3(' · Tripelpunkt {Tt} K / {pt} bar · kritischer Punkt {Tc} K / {pc} bar', ' · 三相点 {Tt} K / {pt} bar · 临界点 {Tc} K / {pc} bar', ' · triple point {Tt} K / {pt} bar · critical point {Tc} K / {pc} bar'),
  roD: L3('Gemisch: {x0} % Benzol, siedet bei {Tb} °C · nach {n} Stufe(n): {xn} % Benzol, Siedetemperatur {Tn} °C', '混合物：{x0} % 苯，沸点 {Tb} °C · 经过 {n} 级后：{xn} % 苯，沸点 {Tn} °C', 'mixture: {x0} % benzene, boils at {Tb} °C · after {n} stage(s): {xn} % benzene, boiling temperature {Tn} °C'),
  roO: L3('osmotischer Druck π = {i}·c·R·T = {pi} bar · Kolbendruck {p} bar → {flow}', '渗透压 π = {i}·c·R·T = {pi} bar · 活塞压强 {p} bar → {flow}', 'osmotic pressure π = {i}·c·R·T = {pi} bar · piston pressure {p} bar → {flow}'),
  flowIn: L3('Wasser strömt in die Lösung (Osmose)', '水流入溶液（渗透）', 'water flows into the solution (osmosis)'), flowOut: L3('Wasser wird aus der Lösung gepresst (Umkehrosmose)', '水被压出溶液（反渗透）', 'water is pressed out of the solution (reverse osmosis)'),
  flowEq: L3('kein Netto-Wasserstrom (Gleichgewicht)', '没有净水流（平衡）', 'no net water flow (equilibrium)'), flowNone: L3('kein Konzentrationsunterschied, kein Netto-Strom', '没有浓度差，没有净水流', 'no concentration difference, no net flow'),
  roK: L3('d = {d} · {cls} · Streulicht (relativ) {S} · Absinken {v}', 'd = {d} · {cls} · 散射光（相对值）{S} · 沉降 {v}', 'd = {d} · {cls} · scattered light (relative) {S} · settling {v}'),
  clsO: { sol: L3('echte Lösung (d < 1 nm)', '真溶液（d < 1 nm）', 'true solution (d < 1 nm)'), col: L3('Kolloid (1 nm … 1 µm)', '胶体（1 nm … 1 µm）', 'colloid (1 nm … 1 µm)'), sus: L3('Suspension (d > 1 µm)', '悬浊液（d > 1 µm）', 'suspension (d > 1 µm)') },
  vNone: L3('praktisch nicht (Brownsche Bewegung überwiegt)', '几乎不沉降（布朗运动占主导）', 'practically not (Brownian motion dominates)'), vMm: L3('{v} mm pro Stunde', '每小时 {v} mm', '{v} mm per hour'),
  tPd: L3('Phasendiagramm (Druck logarithmisch)', '相图（压强为对数坐标）', 'Phase diagram (pressure logarithmic)'), tD: L3('Siedediagramm Benzol–Toluol bei 1,013 bar', '苯–甲苯沸点图（1.013 bar）', 'Boiling diagram benzene–toluene at 1.013 bar'),
  tO: L3('osmotischer Druck π in Abhängigkeit von c', '渗透压 π 与 c 的关系', 'Osmotic pressure π against c'), tK: L3('Streulicht in Abhängigkeit von der Teilchengröße', '散射光与粒子大小的关系', 'Scattered light against particle size'),
  liqC: L3('Siedekurve (Flüssigkeit)', '沸点线（液相）', 'boiling curve (liquid)'), vapC: L3('Taukurve (Dampf)', '露点线（气相）', 'dew curve (vapour)'),
  solid: L3('fest', '固', 'solid'), liquid: L3('flüssig', '液', 'liquid'), gasL: L3('Gas', '气', 'gas'), tp: L3('Tripelpunkt', '三相点', 'triple point'), cp: L3('kritischer Punkt', '临界点', 'critical point'),
  water: L3('reines Wasser', '纯水', 'pure water'), sol: L3('Lösung', '溶液', 'solution'), membrane: L3('halbdurchlässige Membran', '半透膜', 'semipermeable membrane'),
  top: L3('Kopf', '塔顶', 'top'), still: L3('Blase', '蒸馏釜', 'still'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const fmtP = p => p >= 100 ? N(p, 0) : p >= 10 ? N(p, 1) : p >= 1 ? N(p, 2) : p >= 0.01 ? N(p, 3) : N(p, 4);
const fmtD = ld => { const d = Math.pow(10, ld); return d < 1000 ? N(d, d < 1 ? 2 : d < 10 ? 1 : 0) + ' nm' : N(d / 1000, d < 10000 ? 1 : 0) + ' µm'; };
const sgn = x => (x < 0 ? '−' : '') + Math.abs(x);
const COL = { solid: '#9fc4e8', liquid: '#3d7fc4', gas: '#f2e6c8', sc: '#b48ad0' };

function makeFlat(init) {
  const st = Object.assign({ mode: 'pd', sub: 'H2O', T: 300, lp: 0, x0: 0.3, n: 0, solute: 'sugar', c: 0.1, pext: 0, ld: 1, laser: 650, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { update(); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T_(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    const sl = (k, min, max, step, fmt, d = 0) => Controls.slider({ label: () => T_(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = +(Math.round(v / step) * step).toFixed(d); }) });
    ctl.sub = seg('sub', ['H2O', 'CO2'], v => v === 'H2O' ? 'H₂O' : 'CO₂');
    ctl.TH = Controls.slider({ label: () => T_(STR.T), min: 250, max: 700, step: 1, value: st.T, format: v => N(v, 0) + ' K', onChange: guard('T', v => { st.T = Math.round(v); }) });
    ctl.TC = Controls.slider({ label: () => T_(STR.T), min: 170, max: 330, step: 1, value: st.T, format: v => N(v, 0) + ' K', onChange: guard('T', v => { st.T = Math.round(v); }) });
    ctl.lp = sl('lp', -3, 3, 0.05, v => fmtP(Math.pow(10, v)) + ' bar', 2);
    ctl.x0 = sl('x0', 0.05, 0.95, 0.05, v => N(v * 100, 0) + ' %', 2);
    ctl.n = sl('n', 0, 6, 1, v => String(v));
    ctl.solute = seg('solute', ['sugar', 'NaCl'], v => T_(STR.soluteO[v]));
    ctl.c = sl('c', 0, 1, 0.05, v => N(v, 2) + ' mol/L', 2);
    ctl.pext = sl('pext', 0, 40, 0.1, v => N(v, 1) + ' bar', 1);
    ctl.ld = sl('ld', -0.5, 4, 0.1, v => fmtD(v), 1);
    ctl.laser = seg('laser', [450, 650], v => v + ' nm');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { pd: ['sub', 'TH', 'TC', 'lp'], dist: ['x0', 'n'], osm: ['solute', 'c', 'pext'], coll: ['ld', 'laser'] };
  function update() {
    const M = st.mode;
    if (M === 'pd') { const S = SUB[st.sub]; st.T = Math.max(S.T0, Math.min(S.T1, st.T)); }
    const vk = k => k === 'TH' || k === 'TC' ? 'T' : k;
    Object.keys(ctl).forEach(k => { const show = VIS[M].includes(k) && !locked(vk(k)) && !(k === 'TH' && st.sub !== 'H2O') && !(k === 'TC' && st.sub !== 'CO2'); ctl[k].el.style.display = show ? '' : 'none'; ctl[k].set(st[vk(k)]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'pd') { const S = SUB[st.sub], p = Math.pow(10, st.lp), ph = phaseAt(st.sub, st.T, p); see(`ph:${st.sub}:${st.T}:${st.lp}`); see(`st:${st.sub}:${ph}:${st.lp}`);
      ro = T_(STR.roPd).replace('{sub}', st.sub === 'H2O' ? 'H₂O' : 'CO₂').replace('{T}', st.T).replace('{C}', sgn(Math.round(st.T - 273.15))).replace('{p}', fmtP(p)).replace('{ph}', T_(STR.phO[ph]))
        + T_(STR.roPdT).replace('{Tt}', N(S.Tt, 1)).replace('{pt}', fmtP(S.pt)).replace('{Tc}', N(S.Tc, 0)).replace('{pc}', N(S.pc, 0)); }
    else if (M === 'dist') { const X = stages(st.x0, st.n), xn = X[X.length - 1]; see(`d:${st.x0}:${st.n}`); if (xn >= 0.95) see('top95');
      ro = T_(STR.roD).replace('{x0}', N(st.x0 * 100, 0)).replace('{Tb}', N(bubbleT(st.x0), 1)).replace('{n}', st.n).replace('{xn}', N(xn * 100, 1)).replace('{Tn}', N(bubbleT(Math.min(1, xn)), 1)); }
    else if (M === 'osm') { const pi = piOsm(st.solute, st.c); see(`o:${st.solute}:${st.c}:${st.pext}`);
      let fl; if (st.c === 0) fl = st.pext > 0.05 ? STR.flowOut : STR.flowNone; else if (Math.abs(st.pext - pi) <= 0.1) { fl = STR.flowEq; see(`eq:${st.solute}:${st.c}`); } else if (st.pext > pi) { fl = STR.flowOut; see(`rev:${st.solute}:${st.c}`); } else fl = STR.flowIn;
      ro = T_(STR.roO).replace('{i}', st.solute === 'NaCl' ? 2 : 1).replace('{pi}', N(pi, 2)).replace('{p}', N(st.pext, 1)).replace('{flow}', T_(fl)); }
    else { const c = cls(st.ld), b = beamB(st.ld, st.laser), v = settle(st.ld); see(`k:${st.ld}:${st.laser}`); see('cls:' + c); if (b >= 0.15) see('ty');
      ro = T_(STR.roK).replace('{d}', fmtD(st.ld)).replace('{cls}', T_(STR.clsO[c])).replace('{S}', scat(st.ld, st.laser) < 1e-4 ? N(scat(st.ld, st.laser) * 1e6, 2) + ' · 10⁻⁶' : N(scat(st.ld, st.laser), 4)).replace('{v}', v < 0.5 ? T_(STR.vNone) : T_(STR.vMm).replace('{v}', N(v, v < 10 ? 1 : 0))); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const path = (pts, style) => { let d = ''; pts.forEach((p, i) => { d += (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }); s.el('path', { d, style }); };
    const ax = (x0, x1, y0, y1, xl) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); s.txt(x1, y0 - 5, xl, 8, 'end', 'var(--muted)', 600); };
    if (M === 'pd') {
      s.txt(170, 13, T_(STR.tPd), 9.5, 'middle', 'var(--muted)', 600); const S = SUB[st.sub], X = t => 44 + (t - S.T0) / (S.T1 - S.T0) * 280, Y = lp => 150 - (lp + 3) / 6 * 128;
      for (let i = 0; i < 70; i++) for (let j = 0; j < 32; j++) { const t = S.T0 + (i + 0.5) / 70 * (S.T1 - S.T0), lp = -3 + (j + 0.5) / 32 * 6; s.el('rect', { x: X(S.T0 + i / 70 * (S.T1 - S.T0)), y: Y(-3 + (j + 1) / 32 * 6), width: 4.1, height: 4.1, style: `fill:${COL[phaseAt(st.sub, t, Math.pow(10, lp))]};opacity:0.55` }); }
      ax(44, 324, 150, 22, 'T in K'); [-3, -2, -1, 0, 1, 2, 3].forEach(lp => s.txt(40, Y(lp) + 3, lp === 0 ? '1' : '10' + (lp < 0 ? '⁻' : '') + ['⁰', '¹', '²', '³'][Math.abs(lp)], 7.5, 'end', 'var(--muted)', 500));
      const tk = st.sub === 'H2O' ? [300, 400, 500, 600, 700] : [200, 250, 300]; tk.forEach(t => s.txt(X(t), 160, String(t), 7.5, 'middle', 'var(--muted)', 500));
      s.el('line', { x1: 44, y1: Y(0), x2: 324, y2: Y(0), style: 'stroke:var(--muted);stroke-dasharray:3 3' });
      s.el('circle', { cx: X(S.Tt), cy: Y(Math.log10(S.pt)), r: 2.5, style: 'fill:#222' }); s.el('circle', { cx: X(S.Tc), cy: Y(Math.log10(S.pc)), r: 2.5, style: 'fill:#222' });
      if (st.hide) return; s.el('circle', { cx: X(st.T), cy: Y(st.lp), r: 4, style: 'fill:#c0392b;stroke:#fff;stroke-width:1' });
    } else if (M === 'dist') {
      s.txt(170, 13, T_(STR.tD), 9.5, 'middle', 'var(--muted)', 600); const X = x => 44 + x * 280, Y = t => 150 - (t - 78) / 35 * 125; ax(44, 324, 150, 22, T_({ de: 'x (Benzol)', zh: 'x（苯）', en: 'x (benzene)' }));
      [0, 0.25, 0.5, 0.75, 1].forEach(x => s.txt(X(x), 160, N(x * 100, 0) + ' %', 7.5, 'middle', 'var(--muted)', 500)); [80, 90, 100, 110].forEach(t => s.txt(40, Y(t) + 3, t + ' °C', 7.5, 'end', 'var(--muted)', 500));
      const B = [], D = []; for (let k = 0; k <= 50; k++) { const x = k / 50; B.push([X(x), Y(bubbleT(x))]); D.push([X(x), Y(dewT(x))]); }
      path(B, 'fill:none;stroke:#2f6fae;stroke-width:1.8'); path(D, 'fill:none;stroke:#c0392b;stroke-width:1.8');
      s.txt(X(0.42), Y(bubbleT(0.42)) + 12, T_(STR.liqC), 7.5, 'end', '#2f6fae', 600); s.txt(X(0.55), Y(dewT(0.55)) - 6, T_(STR.vapC), 7.5, 'start', '#c0392b', 600);
      if (st.hide) return; const Xs = stages(st.x0, st.n); let P = [[X(Xs[0]), Y(bubbleT(Xs[0]))]];
      for (let k = 1; k < Xs.length; k++) { const t = bubbleT(Xs[k - 1]); P.push([X(Xs[k]), Y(t)]); P.push([X(Xs[k]), Y(bubbleT(Xs[k]))]); }
      path(P, 'fill:none;stroke:#222;stroke-width:1.4'); Xs.forEach((x, k) => s.el('circle', { cx: X(x), cy: Y(bubbleT(x)), r: k === Xs.length - 1 ? 3.5 : 2.5, style: 'fill:#222' }));
    } else if (M === 'osm') {
      s.txt(170, 13, T_(STR.tO), 9.5, 'middle', 'var(--muted)', 600); const X = c => 44 + c * 280, Y = p => 150 - p / 50 * 125; ax(44, 324, 150, 22, 'c in mol/L');
      [0, 0.25, 0.5, 0.75, 1].forEach(c => s.txt(X(c), 160, N(c, 2), 7.5, 'middle', 'var(--muted)', 500)); [10, 20, 30, 40, 50].forEach(p => s.txt(40, Y(p) + 3, p + ' bar', 7.5, 'end', 'var(--muted)', 500));
      [['sugar', '#e08a2c'], ['NaCl', '#6b4fb3']].forEach(([k, col], i) => { s.el('line', { x1: X(0), y1: Y(0), x2: X(1), y2: Y(piOsm(k, 1)), style: `stroke:${col};stroke-width:${k === st.solute ? 2.2 : 1}` }); s.txt(60 + i * 80, 32, '■ ' + T_(STR.soluteO[k]), 8, 'start', col, 700); });
      s.el('line', { x1: 44, y1: Y(st.pext), x2: 324, y2: Y(st.pext), style: 'stroke:#444;stroke-dasharray:3 3' });
      if (!st.hide) s.el('circle', { cx: X(st.c), cy: Y(piOsm(st.solute, st.c)), r: 3.5, style: 'fill:#c0392b' });
    } else {
      s.txt(170, 13, T_(STR.tK), 9.5, 'middle', 'var(--muted)', 600); const X = ld => 44 + (ld + 0.5) / 4.5 * 280, Y = lg => 150 - (lg + 9) / 9 * 125; ax(44, 324, 150, 22, 'd');
      [[0, '1 nm'], [1, '10 nm'], [2, '100 nm'], [3, '1 µm'], [4, '10 µm']].forEach(([ld, t]) => s.txt(X(ld), 160, t, 7.5, 'middle', 'var(--muted)', 500));
      [[0, 3, 'rgba(160,67,110,0.1)']].forEach(([a, b, f]) => s.el('rect', { x: X(a), y: 22, width: X(b) - X(a), height: 128, style: `fill:${f}` }));
      [[-0.25, 'sol'], [1.5, 'col'], [3.5, 'sus']].forEach(([ld, k]) => s.txt(X(ld), 32, T_(STR.clsO[k]).split(' (')[0], 7.5, 'middle', 'var(--muted)', 700));
      [[450, '#3b5bdb'], [650, '#c0392b']].forEach(([l, col]) => { const P = []; for (let ld = -0.5; ld <= 4; ld += 0.05) P.push([X(ld), Y(Math.log10(scat(ld, l)))]); path(P, `fill:none;stroke:${col};stroke-width:${l === st.laser ? 2 : 1}`); });
      if (!st.hide) s.el('circle', { cx: X(st.ld), cy: Y(Math.log10(scat(st.ld, st.laser))), r: 3.5, style: 'fill:#222' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'sub', 'T', 'lp', 'x0', 'n', 'solute', 'c', 'pext', 'ld', 'laser'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { pd: [V3(0.15, 0.5, 1.55), V3(0.1, 0.32, 0)], dist: [V3(0.2, 0.55, 1.6), V3(0.05, 0.35, 0)], osm: [V3(0.25, 0.65, 1.35), V3(0, 0.2, 0)], coll: [V3(0.35, 0.45, 1.2), V3(0, 0.2, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.pd[0], target: CAM.pd[1], fov: 34, minDistance: 0.3, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { pd: new THREE.Group(), dist: new THREE.Group(), osm: new THREE.Group(), coll: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const glass = op => new THREE.MeshStandardMaterial({ color: 0xdfeaf0, transparent: true, opacity: op, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const canvasTex = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, ctx: c.getContext('2d'), t }; };
  const dots = (n, r, col) => { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 8, 6), new THREE.MeshStandardMaterial({ color: col }), n); m.frustumCulled = false; return m; };
  const mtx = new THREE.Matrix4(), rnd = (a, b) => a + Math.random() * (b - a);
  /* pd: diagram board + cylinder */
  const pdT = canvasTex(256, 192); const board = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: pdT.t })); board.position.set(-0.25, 0.36, 0); G.pd.add(board);
  const pdMark = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc0392b })); G.pd.add(pdMark);
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.5, 32, 1, true), glass(0.25)); cyl.position.set(0.48, 0.3, 0); G.pd.add(cyl);
  const NP = 160, pdDots = dots(NP, 0.012, 0x3d7fc4); G.pd.add(pdDots); const pdP = []; for (let i = 0; i < NP; i++) pdP.push({ x: rnd(-0.08, 0.08), y: rnd(0, 0.3), z: rnd(-0.08, 0.08), vx: rnd(-1, 1), vy: rnd(-1, 1), vz: rnd(-1, 1), gx: 0, gy: 0, gz: 0 });
  { let k = 0; for (let j = 0; j < 8 && k < NP; j++) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { if (a * a + b * b > 5 || k >= NP) continue; pdP[k].gx = a * 0.042; pdP[k].gz = b * 0.042; pdP[k].gy = 0.025 + j * 0.034; k++; } for (; k < NP; k++) { pdP[k].gx = 0; pdP[k].gy = 0.3; pdP[k].gz = 0; } }
  const lTp = bench.label(V3(0, 0, 0), { offset: V3(0, 0.03, 0.01), fixed: true }), lCp = bench.label(V3(0, 0, 0), { offset: V3(-0.1, -0.06, 0.01), fixed: true });
  /* dist: diagram board + column */
  const dT = canvasTex(256, 192); const dBoard = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.6), new THREE.MeshBasicMaterial({ map: dT.t })); dBoard.position.set(-0.3, 0.36, 0); G.dist.add(dBoard);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.62, 24, 1, true), glass(0.3)); col.position.set(0.42, 0.42, 0); G.dist.add(col);
  const flask = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), glass(0.35)); flask.position.set(0.42, 0.06, 0); G.dist.add(flask);
  const flaskLiq = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd9b26a, transparent: true, opacity: 0.85 })); flaskLiq.position.copy(flask.position); G.dist.add(flaskLiq);
  const plates = []; for (let k = 0; k < 6; k++) { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.012, 24), new THREE.MeshStandardMaterial({ color: 0xd9b26a })); pl.position.set(0.42, 0.2 + k * 0.08, 0); G.dist.add(pl); plates.push(pl); }
  const lTop = bench.label(V3(0.42, 0.68, 0), { offset: V3(0.13, 0, 0), fixed: true }), lStill = bench.label(V3(0.42, 0.06, 0.12), { offset: V3(0.14, 0, 0), fixed: true });
  /* osm: tank with membrane */
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.3), glass(0.2)); tank.position.set(0, 0.2, 0); G.osm.add(tank);
  const tankE = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.8, 0.4, 0.3)), new THREE.LineBasicMaterial({ color: 0x8aa0b0 })); tankE.position.copy(tank.position); G.osm.add(tankE);
  const memb = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.38), new THREE.MeshStandardMaterial({ color: 0xc9a46a, transparent: true, opacity: 0.55, side: THREE.DoubleSide })); memb.rotation.y = Math.PI / 2; memb.position.set(0, 0.2, 0); G.osm.add(memb);
  const piston = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.025, 0.28), new THREE.MeshStandardMaterial({ color: 0x777777, metalness: 0.4 })); piston.position.set(0.2, 0.33, 0); G.osm.add(piston);
  const pRod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 12), new THREE.MeshStandardMaterial({ color: 0x777777 })); pRod.position.set(0.2, 0.44, 0); G.osm.add(pRod);
  const wL = new THREE.Mesh(new THREE.BoxGeometry(0.39, 1, 0.29), new THREE.MeshStandardMaterial({ color: 0x7fb6e6, transparent: true, opacity: 0.28, depthWrite: false })), wR = wL.clone(); wR.material = wL.material.clone(); wR.material.color.set(0xd8b98a); G.osm.add(wL, wR);
  const NW = 70, NS = 40, wDots = dots(NW, 0.009, 0x2f6fae), sDots = dots(NS, 0.016, 0xe08a2c); G.osm.add(wDots, sDots);
  const wP = []; for (let i = 0; i < NW; i++) wP.push({ x: rnd(-0.38, 0.38), y: rnd(0.02, 0.3), z: rnd(-0.13, 0.13) }); const sP = []; for (let i = 0; i < NS; i++) sP.push({ x: rnd(0.02, 0.38), y: rnd(0.02, 0.3), z: rnd(-0.13, 0.13) });
  const flowArrow = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: 0x2f6fae }); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 12), m), hd = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.05, 16), m); sh.rotation.z = -Math.PI / 2; hd.rotation.z = -Math.PI / 2; hd.position.x = 0.09; flowArrow.add(sh, hd); } flowArrow.position.set(0, 0.47, 0); G.osm.add(flowArrow);
  const lWat = bench.label(V3(-0.2, 0.42, 0.15), { offset: V3(0, 0.02, 0), fixed: true }), lSol = bench.label(V3(0.2, 0.55, 0.15), { offset: V3(0, 0.02, 0), fixed: true }), lMem = bench.label(V3(0, 0.02, 0.15), { offset: V3(0, -0.04, 0), fixed: true });
  /* coll: beaker + laser */
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.36, 40, 1, true), glass(0.22)); beaker.position.set(0, 0.18, 0); G.coll.add(beaker);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.3, 40), new THREE.MeshStandardMaterial({ color: 0xe6eef3, transparent: true, opacity: 0.25, depthWrite: false })); liq.position.set(0, 0.15, 0); G.coll.add(liq);
  const laserBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: 0x333a42 })); laserBox.position.set(-0.36, 0.16, 0); G.coll.add(laserBox);
  const beamIn = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.11, 8), new THREE.MeshBasicMaterial({ color: 0xff2020 })); beamIn.rotation.z = Math.PI / 2; beamIn.position.set(-0.225, 0.16, 0); G.coll.add(beamIn);
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.33, 12), new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0, depthWrite: false })); glow.rotation.z = Math.PI / 2; glow.position.set(0, 0.16, 0); G.coll.add(glow);
  const NC = 120, cDots = dots(NC, 1, 0xb08060); G.coll.add(cDots); const cP = []; for (let i = 0; i < NC; i++) { const a = rnd(0, Math.PI * 2), r = Math.sqrt(Math.random()) * 0.15; cP.push({ x: r * Math.cos(a), z: r * Math.sin(a), y: rnd(0.02, 0.29), y0: 0 }); cP[i].y0 = cP[i].y; }
  let mode0 = '', k0 = '', tim = 0;
  function drawPd(st) { const { ctx, c, t } = pdT, S = SUB[st.sub], W = c.width, H = c.height, img = ctx.createImageData(W, H), hx = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const T = S.T0 + (i + 0.5) / W * (S.T1 - S.T0), lp = 3 - (j + 0.5) / H * 6, rgb = hx(COL[phaseAt(st.sub, T, Math.pow(10, lp))]), q = (j * W + i) * 4; img.data[q] = rgb[0]; img.data[q + 1] = rgb[1]; img.data[q + 2] = rgb[2]; img.data[q + 3] = 255; }
    ctx.putImageData(img, 0, 0); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#1d2a36'; ctx.font = 'bold 13px sans-serif'; const lab = (txt, T, lp) => { const x = (T - S.T0) / (S.T1 - S.T0) * W, y = (3 - lp) / 6 * H; ctx.fillText(txt, x, y); };
    if (st.sub === 'H2O') { lab(T_(STR.solid), 252, 1.5); lab(T_(STR.liquid), 420, 2.2); lab(T_(STR.gasL), 520, -1.5); } else { lab(T_(STR.solid), 175, 2.3); lab(T_(STR.liquid), 255, 2.5); lab(T_(STR.gasL), 260, -1.5); }
    t.needsUpdate = true; }
  const pdPos = (st, T, lp) => { const S = SUB[st.sub]; return V3(-0.65 + (T - S.T0) / (S.T1 - S.T0) * 0.8, 0.06 + (lp + 3) / 6 * 0.6, 0.006); };
  function drawDist(st) { const { ctx, c, t } = dT, W = c.width, H = c.height, X = x => 46 + x * (W - 56), Y = T => H - 18 - (T - 78) / 35 * (H - 30);
    ctx.fillStyle = '#fbf8f1'; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#999'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(46, 8); ctx.lineTo(46, H - 18); ctx.lineTo(W - 8, H - 18); ctx.stroke();
    const curve = (f, col) => { ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); for (let k = 0; k <= 50; k++) { const x = k / 50; (k ? ctx.lineTo : ctx.moveTo).call(ctx, X(x), Y(f(x))); } ctx.stroke(); };
    curve(bubbleT, '#2f6fae'); curve(dewT, '#c0392b');
    if (!st.hide) { const Xs = stages(st.x0, st.n); ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(Xs[0]), Y(bubbleT(Xs[0]))); for (let k = 1; k < Xs.length; k++) { ctx.lineTo(X(Xs[k]), Y(bubbleT(Xs[k - 1]))); ctx.lineTo(X(Xs[k]), Y(bubbleT(Xs[k]))); } ctx.stroke(); }
    ctx.fillStyle = '#555'; ctx.font = '11px sans-serif'; ctx.fillText('0 %', 38, H - 4); ctx.fillText('100 %', W - 40, H - 4); ctx.fillText('80 °C', 2, Y(80) + 4); ctx.fillText('110 °C', 2, Y(110) + 4); t.needsUpdate = true; }
  const mixCol = x => new THREE.Color(0xc98a3a).lerp(new THREE.Color(0x4f8fd0), x);
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    lTp.text = T_(STR.tp); lCp.text = T_(STR.cp); lTop.text = T_(STR.top); lStill.text = T_(STR.still); lWat.text = T_(STR.water); lSol.text = T_(STR.sol); lMem.text = T_(STR.membrane);
    [lTp, lCp].forEach(l => l.show(M === 'pd')); [lTop, lStill].forEach(l => l.show(M === 'dist')); [lWat, lSol, lMem].forEach(l => l.show(M === 'osm'));
    const key = JSON.stringify([M, st.sub, st.T, st.lp, st.x0, st.n, st.solute, st.c, st.pext, st.ld, st.laser, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'pd') { drawPd(st); const S = SUB[st.sub]; pdMark.position.copy(pdPos(st, st.T, st.lp)); pdMark.visible = !st.hide; lTp.retarget(pdPos(st, S.Tt, Math.log10(S.pt))); lCp.retarget(pdPos(st, S.Tc, Math.log10(S.pc)));
      const ph = phaseAt(st.sub, st.T, Math.pow(10, st.lp)); pdDots.material.color.set({ solid: 0x8fb8e0, liquid: 0x2f6fae, gas: 0xb9a26a, sc: 0x8a5bbf }[ph]); }
    else if (M === 'dist') { drawDist(st); const Xs = stages(st.x0, 6); flaskLiq.material.color.copy(mixCol(st.x0)); plates.forEach((p, k) => { p.visible = k < st.n; p.material.color.copy(mixCol(Xs[k + 1])); }); }
    else if (M === 'osm') { const pi = piOsm(st.solute, st.c), net = st.c === 0 ? -st.pext : pi - st.pext; flowArrow.visible = !st.hide && Math.abs(net) > 0.1; flowArrow.rotation.y = net > 0 ? 0 : Math.PI; flowArrow.scale.setScalar(0.6 + Math.min(1, Math.abs(net) / 20));
      sDots.count = Math.round(NS * Math.min(1, st.c)); sDots.material.color.set(st.solute === 'NaCl' ? 0x6b4fb3 : 0xe08a2c); piston.position.y = 0.33; pRod.scale.y = 1; }
    else { const b = beamB(st.ld, st.laser), lc = st.laser === 450 ? 0x3050ff : 0xff2020; glow.material.color.setHex(lc); beamIn.material.color.setHex(lc); glow.material.opacity = st.hide ? 0 : b * 0.75; glow.scale.set(1 + 1.2 * b, 1, 1 + 1.2 * b);
      const vis = 0.002 + 0.006 * Math.max(0, st.ld - 2.5) / 1.5; cDots.visible = st.ld >= 2.5; cDots.userData.r = vis; liq.material.opacity = 0.2 + 0.5 * b; liq.material.color.set(st.ld < 0 ? 0xe6eef3 : 0xeae2d6);
      cP.forEach(p => { p.y = p.y0; }); }
  }
  bench.onFrame(dt => {
    const st = flat.state, M = st.mode; tim += dt;
    if (M === 'pd') { const ph = phaseAt(st.sub, st.T, Math.pow(10, st.lp)), base = V3(0.48, 0.05, 0), sp = ph === 'solid' ? 0 : ph === 'liquid' ? 0.15 : 0.5;
      pdP.forEach((p, i) => { let x, y, z;
        if (ph === 'solid') { x = p.gx + 0.004 * Math.sin(tim * 30 + i); y = p.gy + 0.004 * Math.cos(tim * 27 + i * 1.3); z = p.gz + 0.004 * Math.sin(tim * 25 + i * 0.7); }
        else { const top = ph === 'liquid' ? 0.3 : 0.48, n = ph === 'liquid' ? 0.85 : 1; p.x += p.vx * dt * sp; p.y += p.vy * dt * sp; p.z += p.vz * dt * sp;
          if (Math.hypot(p.x, p.z) > 0.11) { p.vx = -p.vx; p.vz = -p.vz; p.x *= 0.98; p.z *= 0.98; } if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); } if (p.y > top) { p.y = top; p.vy = -Math.abs(p.vy); } x = p.x; y = p.y; z = p.z; void n; }
        mtx.makeTranslation(base.x + x, base.y + y, base.z + z); pdDots.setMatrixAt(i, mtx); }); pdDots.instanceMatrix.needsUpdate = true; }
    else if (M === 'osm') { const pi = piOsm(st.solute, st.c), net = st.c === 0 ? -st.pext : pi - st.pext;
      wP.forEach((p, i) => { p.x += rnd(-1, 1) * 0.004 + Math.sign(net) * Math.min(1, Math.abs(net) / 15) * 0.0015; p.y += rnd(-1, 1) * 0.004; p.z += rnd(-1, 1) * 0.004; if (p.x < -0.38) p.x = 0.38; if (p.x > 0.38) p.x = -0.38; p.y = Math.max(0.02, Math.min(0.3, p.y)); p.z = Math.max(-0.13, Math.min(0.13, p.z)); mtx.makeTranslation(p.x, p.y, p.z); wDots.setMatrixAt(i, mtx); });
      sP.forEach((p, i) => { p.x = Math.max(0.02, Math.min(0.38, p.x + rnd(-1, 1) * 0.004)); p.y = Math.max(0.02, Math.min(0.3, p.y + rnd(-1, 1) * 0.004)); p.z = Math.max(-0.13, Math.min(0.13, p.z + rnd(-1, 1) * 0.004)); mtx.makeTranslation(p.x, p.y, p.z); sDots.setMatrixAt(i, mtx); });
      wDots.instanceMatrix.needsUpdate = true; sDots.instanceMatrix.needsUpdate = true;
      const lv = 0.32; wL.scale.y = lv; wL.position.set(-0.2, lv / 2, 0); wR.scale.y = lv; wR.position.set(0.2, lv / 2, 0); }
    else if (M === 'coll') { const r = cDots.userData.r || 0.003, v = Math.min(0.06, settle(st.ld) / 3600 / 1000 * 2000), br = st.ld < 3 ? 0.003 * Math.min(1, 2 / Math.max(0.5, st.ld)) : 0;
      cP.forEach((p, i) => { p.y = Math.max(0.005 + r, p.y - v * dt); p.x += rnd(-1, 1) * br; p.z += rnd(-1, 1) * br; const rr = Math.hypot(p.x, p.z); if (rr > 0.15) { p.x *= 0.15 / rr; p.z *= 0.15 / rr; }
        mtx.makeScale(r, r, r).setPosition(p.x, p.y, p.z); cDots.setMatrixAt(i, mtx); }); cDots.instanceMatrix.needsUpdate = true; }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.phase3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
