/* Thermodynamik im Raum – Zustandsfläche, Carnot-Prozess, Wärmepumpe, reales Gas (ES module).
   World: x = volume, depth (−z) = temperature, up = pressure.
   mode 'surf': ideal gas n = 0.04 mol, p = nRT/V (p in bar = 0.0033256·T/V with V in L). V = 0.5 … 2 L (step 0.25),
       T = 150 … 600 K (step 50). Process line through the state: iso 'none' | 'T' (isotherm) | 'p' (isobar) | 'V' (isochore).
   mode 'carnot': same gas, C_V = 5/2 R (γ = 1.4). Th = 400 … 600 K, Tc = 300 … 450 K (step 50, Tc ≤ Th − 50).
       V1 = 0.5 L, V2 = 1.0 L (isothermal at Th), V3 = V2·(Th/Tc)^2.5, V4 = V1·(Th/Tc)^2.5. pos = 0 … 400 (100 per step).
       Q_h = nR·Th·ln 2, Q_c = nR·Tc·ln 2, W = Q_h − Q_c, η = 1 − Tc/Th.
   mode 'pump': ideal heat pump COP = T_in/(T_in − T_out) (kelvin), real COP = 0.5 · ideal (model assumption),
       heating power 6 kW. T_out = −15 … 15 °C (step 5), T_in (flow temperature) 35 | 45 | 55 °C.
   mode 'vdw': 1 mol CO₂, van der Waals a = 3.64 L²·bar/mol², b = 0.04267 L/mol → Tc = 304.0 K, pc = 74.0 bar, Vc = 0.128 L.
       Below Tc the coexistence pressure comes from the Maxwell construction. T = 250 … 350 K (step 2),
       V = 0.06 … 0.5 L (step 0.01). Toggles: loop (show the van der Waals loop), ideal (ideal-gas isotherm for comparison).
   apply(cfg) keys: mode, V, T, iso, Th, Tc, pos, tout, tin, vT, vV, loop, ideal, hide, reset, locked
   seen: 's:<V>:<T>' + 'i:<iso>:<V>:<T>' · 'c:<Th>:<Tc>:<pos>' + 'cyc:<Th>:<Tc>' (pos = 400) · 'hp:<tout>:<tin>' + 'cop5' (real COP ≥ 5) ·
         'v:<vT>:<vV>' + 'st:<liq|two|gas|sc>:<vT>' + 'loop' + 'ideal'. Registers window.Sims.pvt3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/* ---------- physics ---------- */
export const NR = 0.04 * 8.314;                       // J/K
export const pIdeal = (V, T) => 0.04 * 0.08314 * T / V; // bar, V in L
export function carnot(Th, Tc) {
  const k = Math.pow(Th / Tc, 2.5), V = [0.5, 1.0, 1.0 * k, 0.5 * k];
  const Qh = NR * Th * Math.log(2), Qc = NR * Tc * Math.log(2);
  return { V, Qh, Qc, W: Qh - Qc, eta: 1 - Tc / Th };
}
export function carnotAt(Th, Tc, pos) {
  const C = carnot(Th, Tc), Vv = C.V, s = Math.min(3, Math.floor(pos / 100)), f = (pos - s * 100) / 100;
  const ends = [[0, 1], [1, 2], [2, 3], [3, 0]][s], Va = Vv[ends[0]], Vb = Vv[ends[1]], V = Va * Math.pow(Vb / Va, f);
  const Tt = s === 0 ? Th : s === 1 ? Th * Math.pow(Vv[1] / V, 0.4) : s === 2 ? Tc : Tc * Math.pow(Vv[3] / V, 0.4);
  const qin = s === 0 ? NR * Th * Math.log(V / Vv[0]) : C.Qh, qout = s < 2 ? 0 : s === 2 ? NR * Tc * Math.log(Vv[2] / V) : C.Qc;
  const dU = 2.5 * NR * (Tt - Th);
  return { step: s, V, T: Tt, p: pIdeal(V, Tt), qin, qout, w: qin - qout - dU };
}
export function pump(tout, tin) {
  const ideal = (tin + 273.15) / (tin - tout), real = 0.5 * ideal, Pel = 6 / real;
  return { ideal, real, Pel, Qc: 6 - Pel };
}
const RG = 0.08314, A = 3.64, B = 0.04267;
export const TC = 8 * A / (27 * RG * B), PC = A / (27 * B * B);
export const pvdw = (V, T) => RG * T / (V - B) - A / (V * V);
const satCache = {};
export function sat(T) {
  if (T >= TC) return null; if (satCache[T]) return satCache[T];
  let Vmin = 0, Vmax = 0, pmin = 0, pmax = 0, prev = pvdw(B * 1.02, T), dir = -1;
  for (let V = B * 1.02; V < 3; V += 0.0002) { const p = pvdw(V, T); if (dir < 0 && p > prev) { Vmin = V; pmin = prev; dir = 1; } else if (dir > 0 && p < prev) { Vmax = V; pmax = prev; break; } prev = p; }
  const root = (lo, hi, p) => { const f = V => pvdw(V, T) - p; let fl = f(lo); for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2, fm = f(m); if (Math.sign(fm) === Math.sign(fl)) { lo = m; fl = fm; } else hi = m; } return (lo + hi) / 2; };
  let lo = Math.max(pmin, 1e-4), hi = pmax, Vl = 0, Vg = 0, p = 0;
  for (let i = 0; i < 60; i++) { p = (lo + hi) / 2; Vl = root(B * 1.0001, Vmin, p); Vg = root(Vmax, 50, p); const ar = RG * T * Math.log((Vg - B) / (Vl - B)) + A * (1 / Vg - 1 / Vl) - p * (Vg - Vl); if (ar > 0) lo = p; else hi = p; }
  return (satCache[T] = { p, Vl, Vg });
}
export function preal(V, T) { const s = sat(T); return s && V > s.Vl && V < s.Vg ? s.p : pvdw(V, T); }
export function phase(V, T) {
  const s = sat(T);
  if (!s) return { st: preal(V, T) > PC ? 'sc' : 'gas', x: 0 };
  if (V <= s.Vl) return { st: 'liq', x: 1 }; if (V >= s.Vg) return { st: 'gas', x: 0 };
  return { st: 'two', x: (s.Vg - V) / (s.Vg - s.Vl) };
}

const STR = {
  V: L3('Volumen V', '体积 V', 'Volume V'), T: L3('Temperatur T', '温度 T', 'Temperature T'),
  iso: L3('Zustandsänderung durch den Punkt', '通过该点的状态变化', 'Change of state through the point'),
  isoO: { none: L3('keine', '无', 'none'), T: L3('isotherm (T fest)', '等温（T 不变）', 'isothermal (T fixed)'), p: L3('isobar (p fest)', '等压（p 不变）', 'isobaric (p fixed)'), V: L3('isochor (V fest)', '等容（V 不变）', 'isochoric (V fixed)') },
  Th: L3('Temperatur des heißen Reservoirs T_h', '高温热源温度 T_h', 'Hot reservoir temperature T_h'), Tc: L3('Temperatur des kalten Reservoirs T_k', '低温热源温度 T_k', 'Cold reservoir temperature T_c'),
  pos: L3('Fortschritt im Kreisprozess', '循环进度', 'Progress through the cycle'),
  tout: L3('Außentemperatur', '室外温度', 'Outside temperature'), tin: L3('Vorlauftemperatur der Heizung', '供暖供水温度', 'Heating flow temperature'),
  vT: L3('Temperatur T', '温度 T', 'Temperature T'), vV: L3('Volumen V (für 1 mol)', '体积 V（1 mol）', 'Volume V (for 1 mol)'),
  loop: L3('Van-der-Waals-Schleife zeigen', '显示范德瓦耳斯回线', 'Show van der Waals loop'), ideal: L3('Isotherme des idealen Gases zum Vergleich', '对比：理想气体等温线', 'Ideal-gas isotherm for comparison'),
  roS: L3('V = {V} L · T = {T} K · p = n·R·T / V = {p} bar · p·V / T = {k} J/K (bleibt gleich)', 'V = {V} L · T = {T} K · p = n·R·T / V = {p} bar · p·V / T = {k} J/K（保持不变）', 'V = {V} L · T = {T} K · p = n·R·T / V = {p} bar · p·V / T = {k} J/K (stays the same)'),
  step: [L3('Schritt 1: isotherme Expansion bei T_h – Wärme wird aufgenommen', '第 1 步：在 T_h 下等温膨胀——吸收热量', 'Step 1: isothermal expansion at T_h – heat is taken in'),
    L3('Schritt 2: adiabatische Expansion – kein Wärmeaustausch, T sinkt', '第 2 步：绝热膨胀——没有热交换，T 下降', 'Step 2: adiabatic expansion – no heat exchange, T falls'),
    L3('Schritt 3: isotherme Kompression bei T_k – Wärme wird abgegeben', '第 3 步：在 T_k 下等温压缩——放出热量', 'Step 3: isothermal compression at T_c – heat is given off'),
    L3('Schritt 4: adiabatische Kompression – kein Wärmeaustausch, T steigt', '第 4 步：绝热压缩——没有热交换，T 上升', 'Step 4: adiabatic compression – no heat exchange, T rises')],
  roC: L3('{step} · V = {V} L · T = {T} K · p = {p} bar · bisher aufgenommen Q_h = {qin} J, abgegeben Q_k = {qout} J, vom Gas verrichtete Nettoarbeit {w} J · Wirkungsgrad η = 1 − T_k/T_h = {eta} %',
    '{step} · V = {V} L · T = {T} K · p = {p} bar · 到目前为止：吸收 Q_h = {qin} J，放出 Q_k = {qout} J，气体对外做的净功 {w} J · 效率 η = 1 − T_k/T_h = {eta} %',
    '{step} · V = {V} L · T = {T} K · p = {p} bar · so far taken in Q_h = {qin} J, given off Q_c = {qout} J, net work done by the gas {w} J · efficiency η = 1 − T_c/T_h = {eta} %'),
  roP: L3('außen {to} °C, Vorlauf {ti} °C · ideale Leistungszahl T_warm/(T_warm − T_kalt) = {ci} · realistisch (Gütegrad 0,5): {cr} · für 6 kW Heizleistung: {pel} kW Strom + {qc} kW aus der Außenluft',
    '室外 {to} °C，供水 {ti} °C · 理想能效比 T_热/(T_热 − T_冷) = {ci} · 实际（效率系数 0.5）：{cr} · 6 kW 供暖功率需要：{pel} kW 电 + {qc} kW 来自室外空气',
    'outside {to} °C, flow {ti} °C · ideal coefficient of performance T_warm/(T_warm − T_cold) = {ci} · realistic (efficiency factor 0.5): {cr} · for 6 kW of heating: {pel} kW electricity + {qc} kW from the outside air'),
  roV: L3('T = {T} K · V = {V} L · p = {p} bar · {st}', 'T = {T} K · V = {V} L · p = {p} bar · {st}', 'T = {T} K · V = {V} L · p = {p} bar · {st}'),
  roVi: L3(' · ideales Gas hätte {pi} bar', ' · 理想气体则为 {pi} bar', ' · an ideal gas would have {pi} bar'),
  stO: { liq: L3('flüssig', '液态', 'liquid'), gas: L3('gasförmig', '气态', 'gas'), sc: L3('überkritisches Fluid (über T_k und p_k)', '超临界流体（高于 T_k 和 p_k）', 'supercritical fluid (above T_c and p_c)'),
    two: L3('Flüssigkeit und Dampf im Gleichgewicht, {x} % flüssig, Dampfdruck {ps} bar', '液体与蒸气平衡共存，{x} % 为液体，蒸气压 {ps} bar', 'liquid and vapour in equilibrium, {x} % liquid, vapour pressure {ps} bar') },
  tS: L3('p-V-Diagramm: Blick auf die Fläche von vorn', 'p-V 图：从正面看曲面', 'p-V diagram: the surface seen from the front'), tC: L3('p-V-Diagramm: Die eingeschlossene Fläche ist die Arbeit W', 'p-V 图：围成的面积就是功 W', 'p-V diagram: the enclosed area is the work W'),
  tP: L3('Leistungszahl (Gütegrad 0,5) in Abhängigkeit von der Außentemperatur', '能效比（效率系数 0.5）随室外温度的变化', 'Coefficient of performance (efficiency factor 0.5) against outside temperature'),
  tV: L3('p-V-Diagramm von CO₂ (Van-der-Waals-Modell)', 'CO₂ 的 p-V 图（范德瓦耳斯模型）', 'p-V diagram of CO₂ (van der Waals model)'),
  outside: L3('außen', '室外', 'outside'), inside: L3('Haus', '室内', 'house'), air: L3('aus der Luft', '来自空气', 'from the air'), el: L3('Strom', '电', 'electricity'), heat: L3('Heizung', '供暖', 'heating'),
  comp: L3('Verdichter', '压缩机', 'compressor'), valve: L3('Drossel', '节流阀', 'expansion valve'), evap: L3('Verdampfer', '蒸发器', 'evaporator'), cond: L3('Verflüssiger', '冷凝器', 'condenser'),
  crit: L3('kritischer Punkt', '临界点', 'critical point'), dome: L3('Zweiphasengebiet', '两相区', 'two-phase region'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const sgn = x => (x < 0 ? '−' : '') + Math.abs(x);

function makeFlat(init) {
  const st = Object.assign({ mode: 'surf', V: 1, T: 300, iso: 'none', Th: 600, Tc: 300, pos: 0, tout: -10, tin: 35, vT: 280, vV: 0.4, loop: false, ideal: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt, d = 0) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = +(Math.round(v / step) * step).toFixed(d); }) });
    ctl.V = sl('V', 0.5, 2, 0.25, v => N(v, 2) + ' L', 2);
    ctl.T = sl('T', 150, 600, 50, v => N(v, 0) + ' K');
    ctl.iso = Controls.segmented({ label: () => T(STR.iso), value: st.iso, options: ['none', 'T', 'p', 'V'].map(v => ({ value: v, label: () => T(STR.isoO[v]) })), onChange: guard('iso', v => { st.iso = v; }) });
    ctl.Th = sl('Th', 400, 600, 50, v => N(v, 0) + ' K');
    ctl.Tc = sl('Tc', 300, 450, 50, v => N(v, 0) + ' K');
    ctl.pos = sl('pos', 0, 400, 10, v => N(v / 4, 1) + ' %');
    ctl.tout = sl('tout', -15, 15, 5, v => sgn(v) + ' °C');
    ctl.tin = Controls.segmented({ label: () => T(STR.tin), value: st.tin, options: [35, 45, 55].map(v => ({ value: v, label: () => v + ' °C' })), onChange: guard('tin', v => { st.tin = v; }) });
    ctl.vT = sl('vT', 250, 350, 2, v => N(v, 0) + ' K');
    ctl.vV = sl('vV', 0.06, 0.5, 0.01, v => N(v, 2) + ' L', 2);
    ctl.loop = Controls.toggle({ label: () => T(STR.loop), value: st.loop, onChange: guard('loop', v => { st.loop = v; }) });
    ctl.ideal = Controls.toggle({ label: () => T(STR.ideal), value: st.ideal, onChange: guard('ideal', v => { st.ideal = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { surf: ['V', 'T', 'iso'], carnot: ['Th', 'Tc', 'pos'], pump: ['tout', 'tin'], vdw: ['vT', 'vV', 'loop', 'ideal'] };
  function update() {
    const M = st.mode;
    if (st.Tc > st.Th - 50) { if (st.Th - 50 >= 300) st.Tc = st.Th - 50; else st.Th = st.Tc + 50; }
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'surf') { const p = pIdeal(st.V, st.T); see(`s:${st.V}:${st.T}`); if (st.iso !== 'none') see(`i:${st.iso}:${st.V}:${st.T}`);
      ro = T(STR.roS).replace('{V}', N(st.V, 2)).replace('{T}', st.T).replace('{p}', N(p, 3)).replace('{k}', N(p * 1e5 * st.V * 1e-3 / st.T, 4)); }
    else if (M === 'carnot') { const c = carnotAt(st.Th, st.Tc, st.pos), C = carnot(st.Th, st.Tc); see(`c:${st.Th}:${st.Tc}:${st.pos}`); if (st.pos === 400) see(`cyc:${st.Th}:${st.Tc}`);
      ro = T(STR.roC).replace('{step}', T(STR.step[c.step])).replace('{V}', N(c.V, 2)).replace('{T}', N(c.T, 0)).replace('{p}', N(c.p, 2)).replace('{qin}', N(c.qin, 1)).replace('{qout}', N(c.qout, 1)).replace('{w}', N(c.w, 1)).replace('{eta}', N(C.eta * 100, 1)); }
    else if (M === 'pump') { const h = pump(st.tout, st.tin); see(`hp:${st.tout}:${st.tin}`); if (h.real >= 5) see('cop5');
      ro = T(STR.roP).replace('{to}', sgn(st.tout)).replace('{ti}', st.tin).replace('{ci}', N(h.ideal, 2)).replace('{cr}', N(h.real, 2)).replace('{pel}', N(h.Pel, 2)).replace('{qc}', N(h.Qc, 2)); }
    else { const p = preal(st.vV, st.vT), ph = phase(st.vV, st.vT); see(`v:${st.vT}:${st.vV}`); see(`st:${ph.st}:${st.vT}`); if (st.loop) see('loop'); if (st.ideal) see('ideal');
      let s = T(STR.stO[ph.st]); if (ph.st === 'two') s = s.replace('{x}', N(ph.x * 100, 0)).replace('{ps}', N(sat(st.vT).p, 1));
      ro = T(STR.roV).replace('{T}', st.vT).replace('{V}', N(st.vV, 2)).replace('{p}', N(p, 1)).replace('{st}', s);
      if (st.ideal) ro += T(STR.roVi).replace('{pi}', N(RG * st.vT / st.vV, 1)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const ax = (x0, x1, y0, y1, xl, yl) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); s.txt(x1, y0 - 5, xl, 8, 'end', 'var(--muted)', 600); s.txt(x0 + 4, y1 + 2, yl, 8, 'start', 'var(--muted)', 600); };
    const path = (pts, style) => { let d = ''; pts.forEach((p, i) => { d += (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }); s.el('path', { d, style }); };
    if (M === 'surf') {
      s.txt(170, 13, T(STR.tS), 9.5, 'middle', 'var(--muted)', 600); const X = v => 40 + v / 2.2 * 280, Y = p => 150 - p / 4.2 * 125; ax(40, 324, 150, 22, 'V in L', 'p in bar');
      [0.5, 1, 1.5, 2].forEach(v => s.txt(X(v), 160, N(v, 1), 7.5, 'middle', 'var(--muted)', 500)); [1, 2, 3, 4].forEach(p => s.txt(36, Y(p) + 3, String(p), 7.5, 'end', 'var(--muted)', 500));
      for (let t = 150; t <= 600; t += 150) { const P = []; for (let v = 0.5; v <= 2.001; v += 0.05) P.push([X(v), Y(pIdeal(v, t))]); path(P, 'fill:none;stroke:#c9b48a;stroke-width:1'); }
      if (st.hide) return;
      const p0 = pIdeal(st.V, st.T);
      if (st.iso === 'T') { const P = []; for (let v = 0.5; v <= 2.001; v += 0.05) P.push([X(v), Y(pIdeal(v, st.T))]); path(P, 'fill:none;stroke:#c0392b;stroke-width:2'); }
      if (st.iso === 'p') s.el('line', { x1: X(Math.max(0.5, 0.04 * 0.08314 * 100 / p0)), y1: Y(p0), x2: X(Math.min(2.2, 0.04 * 0.08314 * 600 / p0)), y2: Y(p0), style: 'stroke:#2f6fae;stroke-width:2' });
      if (st.iso === 'V') s.el('line', { x1: X(st.V), y1: Y(pIdeal(st.V, 150)), x2: X(st.V), y2: Y(pIdeal(st.V, 600)), style: 'stroke:#2a8a3a;stroke-width:2' });
      s.el('circle', { cx: X(st.V), cy: Y(p0), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'carnot') {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600); const X = v => 40 + v / 6 * 280, Y = p => 150 - p / 4.2 * 125; ax(40, 324, 150, 22, 'V in L', 'p in bar');
      [1, 2, 3, 4, 5, 6].forEach(v => s.txt(X(v), 160, String(v), 7.5, 'middle', 'var(--muted)', 500)); [1, 2, 3, 4].forEach(p => s.txt(36, Y(p) + 3, String(p), 7.5, 'end', 'var(--muted)', 500));
      const P = []; for (let q = 0; q <= 400; q += 2) { const c = carnotAt(st.Th, st.Tc, q); P.push([X(c.V), Y(c.p)]); }
      let d = ''; P.forEach((p, i) => { d += (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }); s.el('path', { d: d + 'Z', style: 'fill:rgba(160,67,110,0.22);stroke:none' });
      const seg = (a, b, col) => { const Q = []; for (let q = a; q <= b; q += 2) { const c = carnotAt(st.Th, st.Tc, q); Q.push([X(c.V), Y(c.p)]); } path(Q, `fill:none;stroke:${col};stroke-width:2`); };
      seg(0, 100, '#c0392b'); seg(100, 200, '#777'); seg(200, 300, '#2f6fae'); seg(300, 400, '#777');
      const C = carnot(st.Th, st.Tc); s.txt(X(0.75) + 6, Y(pIdeal(0.75, st.Th)) - 6, 'Q_h = ' + N(C.Qh, 1) + ' J', 8, 'start', '#c0392b', 700);
      s.txt(322, 40, 'W = ' + N(C.W, 1) + ' J', 8.5, 'end', '#a0436e', 700); s.txt(322, 52, 'Q_k = ' + N(C.Qc, 1) + ' J', 8, 'end', '#2f6fae', 700);
      if (st.hide) return; const c = carnotAt(st.Th, st.Tc, st.pos); s.el('circle', { cx: X(c.V), cy: Y(c.p), r: 3.5, style: 'fill:#222' });
    } else if (M === 'pump') {
      s.txt(170, 13, T(STR.tP), 9.5, 'middle', 'var(--muted)', 600); const X = t => 40 + (t + 15) / 30 * 280, Y = c => 150 - c / 9 * 125; ax(40, 324, 150, 22, '°C', '');
      [-15, -10, -5, 0, 5, 10, 15].forEach(t => s.txt(X(t), 160, sgn(t), 7.5, 'middle', 'var(--muted)', 500)); [2, 4, 6, 8].forEach(c => s.txt(36, Y(c) + 3, String(c), 7.5, 'end', 'var(--muted)', 500));
      s.el('line', { x1: 40, y1: Y(1), x2: 324, y2: Y(1), style: 'stroke:var(--muted);stroke-dasharray:3 3' }); s.txt(322, Y(1) - 3, T(STR.el) + ' → ' + T(STR.heat) + ' 1 : 1', 7.5, 'end', 'var(--muted)', 500);
      const cols = { 35: '#2a8a3a', 45: '#e08a2c', 55: '#c0392b' };
      [35, 45, 55].forEach((ti, i) => { const P = []; for (let t = -15; t <= 15; t += 1) P.push([X(t), Y(pump(t, ti).real)]); path(P, `fill:none;stroke:${cols[ti]};stroke-width:${ti === st.tin ? 2.2 : 1.1}`); s.txt(60 + i * 46, 32, '■ ' + ti + ' °C', 8, 'start', cols[ti], 700); });
      if (st.hide) return; s.el('circle', { cx: X(st.tout), cy: Y(pump(st.tout, st.tin).real), r: 3.5, style: `fill:${cols[st.tin]}` });
    } else {
      s.txt(170, 13, T(STR.tV), 9.5, 'middle', 'var(--muted)', 600); const X = v => 40 + (v - 0.05) / 0.45 * 280, Y = p => 150 - Math.max(0, Math.min(120, p)) / 120 * 125; ax(40, 324, 150, 22, 'V in L', 'p in bar');
      [0.1, 0.2, 0.3, 0.4, 0.5].forEach(v => s.txt(X(v), 160, N(v, 1), 7.5, 'middle', 'var(--muted)', 500)); [30, 60, 90, 120].forEach(p => s.txt(36, Y(p) + 3, String(p), 7.5, 'end', 'var(--muted)', 500));
      const dL = [], dG = []; for (let t = 250; t < 304; t += 2) { const q = sat(t); dL.push([X(q.Vl), Y(q.p)]); dG.unshift([X(q.Vg), Y(q.p)]); } const dome = [...dL, [X(3 * B), Y(PC)], ...dG];
      path(dome, 'fill:rgba(47,111,174,0.12);stroke:#2f6fae;stroke-width:1;stroke-dasharray:3 2');
      for (let t = 250; t <= 350; t += 20) { const P = []; for (let v = 0.06; v <= 0.5; v += 0.004) P.push([X(v), Y(preal(v, t))]); path(P, 'fill:none;stroke:#c9b48a;stroke-width:1'); }
      s.el('circle', { cx: X(3 * B), cy: Y(PC), r: 2.5, style: 'fill:#2f6fae' }); s.txt(X(3 * B) + 5, Y(PC) - 4, T(STR.crit), 7.5, 'start', '#2f6fae', 600);
      if (st.hide) return;
      const P = []; for (let v = 0.06; v <= 0.5; v += 0.002) P.push([X(v), Y(preal(v, st.vT))]); path(P, 'fill:none;stroke:#c0392b;stroke-width:2');
      if (st.loop && sat(st.vT)) { const Q = []; const q = sat(st.vT); for (let v = q.Vl; v <= q.Vg; v += 0.002) Q.push([X(v), Y(pvdw(v, st.vT))]); path(Q, 'fill:none;stroke:#c0392b;stroke-width:1.2;stroke-dasharray:3 2'); }
      if (st.ideal) { const Q = []; for (let v = 0.06; v <= 0.5; v += 0.004) Q.push([X(v), Y(RG * st.vT / v)]); path(Q, 'fill:none;stroke:#6b4fb3;stroke-width:1.2;stroke-dasharray:4 3'); }
      s.el('circle', { cx: X(st.vV), cy: Y(preal(st.vV, st.vT)), r: 3.5, style: 'fill:#222' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'V', 'T', 'iso', 'Th', 'Tc', 'pos', 'tout', 'tin', 'vT', 'vV', 'loop', 'ideal'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { surf: [V3(2.15, 1.3, 1.3), V3(0.5, 0.34, -0.4)], carnot: [V3(2.15, 1.3, 1.3), V3(0.5, 0.34, -0.4)], pump: [V3(0.2, 0.8, 1.85), V3(0.15, 0.26, 0)], vdw: [V3(2.25, 1.3, 1.35), V3(0.65, 0.34, -0.4)] };
const PY = 0.7 / 4.2, TZ = 0.8 / 600;
const MAP = {
  surf: (V, T, p) => V3(V * 0.5, Math.min(p, 4.2) * PY, -T * TZ),
  carnot: (V, T, p) => V3(V * 0.18, Math.min(p, 4.2) * PY, -T * TZ),
  vdw: (V, T, p) => V3((V - 0.05) * 2.4, Math.max(0, Math.min(p, 120)) / 120 * 0.7, -(T - 240) / 120 * 0.8)
};
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.surf[0], target: CAM.surf[1], fov: 34, minDistance: 0.3, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { surf: new THREE.Group(), carnot: new THREE.Group(), pump: new THREE.Group(), vdw: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const line = (pts, col, op = 1) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const tube = (pts, col, r = 0.006) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.max(8, pts.length * 2), r, 6), new THREE.MeshBasicMaterial({ color: col }));
  const ball = (col, r = 0.02) => new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshStandardMaterial({ color: col }));
  const axes = (g, x1, z1, y1, names) => { const lab = []; [[V3(x1, 0, 0), names[0]], [V3(0, 0, -z1), names[1]], [V3(0, y1, 0), names[2]]].forEach(([b, t]) => { g.add(line([V3(0, 0, 0), b], 0x555555)); const l = bench.label(b.clone(), { offset: V3(0, 0.03, 0), fixed: true }); l.text = t; lab.push(l); }); return lab; };
  const surface = (f, v0, v1, t0, t1, map, cols, nV = 48, nT = 36) => { const pos = [], idx = [], col = [], c0 = new THREE.Color(cols[0]), c1 = new THREE.Color(cols[1]);
    for (let j = 0; j <= nT; j++) for (let i = 0; i <= nV; i++) { const V = v0 + (v1 - v0) * i / nV, Tt = t0 + (t1 - t0) * j / nT, P = map(V, Tt, f(V, Tt)); pos.push(P.x, P.y, P.z); const c = c0.clone().lerp(c1, j / nT); col.push(c.r, c.g, c.b); }
    for (let j = 0; j < nT; j++) for (let i = 0; i < nV; i++) { const q = j * (nV + 1) + i; idx.push(q, q + 1, q + nV + 1, q + 1, q + nV + 2, q + nV + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75, transparent: true, opacity: 0.62, depthWrite: false })); };
  const grid = (g, f, v0, v1, t0, t1, map, vs, ts) => { vs.forEach(V => { const P = []; for (let k = 0; k <= 40; k++) { const Tt = t0 + (t1 - t0) * k / 40; P.push(map(V, Tt, f(V, Tt))); } g.add(line(P, 0x7a6a50, 0.35)); });
    ts.forEach(Tt => { const P = []; for (let k = 0; k <= 60; k++) { const V = v0 + (v1 - v0) * k / 60; P.push(map(V, Tt, f(V, Tt))); } g.add(line(P, 0x7a6a50, 0.35)); }); };
  /* surf */
  const labS = axes(G.surf, 1.15, 0.85, 0.72, ['V', 'T', 'p']);
  G.surf.add(surface(pIdeal, 0.5, 2.2, 100, 600, MAP.surf, [0x6c8ebf, 0xe8a060])); grid(G.surf, pIdeal, 0.5, 2.2, 100, 600, MAP.surf, [0.5, 1, 1.5, 2], [150, 300, 450, 600]);
  const sPt = ball(0xc0392b); G.surf.add(sPt); const sDrop = line([V3(0, 0, 0), V3(0, 1, 0)], 0x999999, 0.7); G.surf.add(sDrop); let sIso = null;
  /* carnot */
  const labC = axes(G.carnot, 1.15, 0.85, 0.72, ['V', 'T', 'p']);
  G.carnot.add(surface(pIdeal, 0.5, 6, 200, 600, MAP.carnot, [0x6c8ebf, 0xe8a060])); const cLoop = new THREE.Group(); G.carnot.add(cLoop); const cPt = ball(0x222222); G.carnot.add(cPt);
  /* pump */
  const PL = [V3(-0.6, 0.06, 0), V3(-0.6, 0.36, 0), V3(0.62, 0.36, 0), V3(0.62, 0.06, 0)]; const per = [0.3, 1.22, 0.3, 1.22], perT = per.reduce((a, b) => a + b);
  const loopAt = u => { let d = ((u % 1) + 1) % 1 * perT; for (let i = 0; i < 4; i++) { if (d <= per[i]) return PL[i].clone().lerp(PL[(i + 1) % 4], d / per[i]); d -= per[i]; } return PL[0].clone(); };
  const pipe = new THREE.Group(); G.pump.add(pipe);
  [[0, 1, 0x3b7dd8], [1, 2, 0xb0b0b0], [2, 3, 0xd84a3b], [3, 0, 0xb0b0b0]].forEach(([a, b, c]) => pipe.add(tube([PL[a], PL[b]], c, a === 0 || a === 2 ? 0.012 : 0.007)));
  const coil = (x, col) => { const P = []; for (let k = 0; k <= 60; k++) { const y = 0.08 + 0.26 * k / 60; P.push(V3(x + 0.035 * Math.sin(k * 0.9), y, 0.035 * Math.cos(k * 0.9))); } return tube(P, col, 0.004); };
  pipe.add(coil(-0.6, 0x3b7dd8), coil(0.62, 0xd84a3b));
  const comp = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 24), new THREE.MeshStandardMaterial({ color: 0x777777, metalness: 0.4, roughness: 0.4 })); comp.position.set(0, 0.36, 0); G.pump.add(comp);
  const valve = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.06, 16), new THREE.MeshStandardMaterial({ color: 0x555555 })); valve.rotation.z = Math.PI / 2; valve.position.set(0, 0.06, 0); G.pump.add(valve);
  const unit = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.38, 0.2), new THREE.MeshStandardMaterial({ color: 0xbfd3e6, transparent: true, opacity: 0.25, depthWrite: false })); unit.position.set(-0.6, 0.21, 0); G.pump.add(unit);
  const house = new THREE.Group(); G.pump.add(house); { const hb = new THREE.BoxGeometry(0.75, 0.5, 0.5); const m = new THREE.Mesh(hb, new THREE.MeshStandardMaterial({ color: 0xf2dcc0, transparent: true, opacity: 0.2, depthWrite: false })); m.position.set(0.72, 0.25, 0); house.add(m); const e = new THREE.LineSegments(new THREE.EdgesGeometry(hb), new THREE.LineBasicMaterial({ color: 0x9a7a5a })); e.position.copy(m.position); house.add(e);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.2, 4), new THREE.MeshStandardMaterial({ color: 0xa65a3a, transparent: true, opacity: 0.5 })); roof.rotation.y = Math.PI / 4; roof.position.set(0.72, 0.6, 0); roof.scale.set(1.06, 1, 0.71); house.add(roof); }
  const NDOT = 36, dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), NDOT); dots.frustumCulled = false; G.pump.add(dots);
  const flatArrow = col => { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.85 }); const sh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.02), m), hd = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 3), m); hd.rotation.z = -Math.PI / 2; g.add(sh, hd); g.userData = { sh, hd }; return g; };
  const setFlat = (a, from, dir, len, w) => { const { sh, hd } = a.userData, hl = Math.min(0.07, len * 0.4); sh.scale.set(len - hl, w, 1); sh.position.set((len - hl) / 2, 0, 0); hd.scale.set(w * 1.1, hl, 0.02); hd.position.set(len - hl / 2, 0, 0); a.position.copy(from); a.rotation.set(0, 0, Math.atan2(dir.y, dir.x)); };
  const aAir = flatArrow(0x3b7dd8), aEl = flatArrow(0xe8c020), aHeat = flatArrow(0xd84a3b); G.pump.add(aAir, aEl, aHeat);
  const lAir = bench.label(V3(-0.95, 0.27, 0), { offset: V3(0, 0.05, 0) }), lEl = bench.label(V3(0, 0.7, 0), { offset: V3(0, 0.03, 0) }), lHeat = bench.label(V3(0.88, 0.3, 0), { offset: V3(0, 0.06, 0) });
  const lOut = bench.label(V3(-0.6, 0.42, 0), { offset: V3(0, 0.03, 0), fixed: true }), lIn = bench.label(V3(0.72, 0.52, 0.25), { offset: V3(0, 0.02, 0), fixed: true });
  const lComp = bench.label(V3(0, 0.42, 0), { offset: V3(0.1, 0.02, 0), fixed: true }), lValve = bench.label(V3(0, 0.06, 0), { offset: V3(0, -0.04, 0), fixed: true });
  /* vdw */
  const labV = axes(G.vdw, 1.15, 0.85, 0.72, ['V', 'T', 'p']);
  G.vdw.add(surface(preal, 0.062, 0.5, 250, 350, MAP.vdw, [0x6c8ebf, 0xe8a060], 70, 50)); grid(G.vdw, preal, 0.062, 0.5, 250, 350, MAP.vdw, [0.1, 0.2, 0.3, 0.4], [250, 270, 290, 310, 330, 350]);
  { const L = [], Gs = []; for (let t = 250; t < 304; t += 1) { const q = sat(t); L.push(MAP.vdw(q.Vl, t, q.p)); Gs.unshift(MAP.vdw(q.Vg, t, q.p)); } G.vdw.add(tube([...L, MAP.vdw(3 * B, TC, PC), ...Gs], 0x2f6fae, 0.004)); }
  const vCrit = ball(0x2f6fae, 0.016); vCrit.position.copy(MAP.vdw(3 * B, TC, PC)); G.vdw.add(vCrit); const lCrit = bench.label(vCrit.position.clone(), { offset: V3(0, 0.05, 0), fixed: true });
  const vPt = ball(0x222222); G.vdw.add(vPt); let vIso = null, vLoop = null, vIdeal = null;
  const cyl = new THREE.Group(); cyl.position.set(1.35, 0, -0.4); G.vdw.add(cyl);
  const cylWall = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xcfd8e0, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })); cylWall.position.y = 0.25; cyl.add(cylWall);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 1, 32), new THREE.MeshStandardMaterial({ color: 0x2f6fae, transparent: true, opacity: 0.85 })); cyl.add(liq);
  const gas = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 1, 32), new THREE.MeshStandardMaterial({ color: 0xc8dcef, transparent: true, opacity: 0.45, depthWrite: false })); cyl.add(gas);
  const piston = new THREE.Mesh(new THREE.CylinderGeometry(0.069, 0.069, 0.02, 32), new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.4 })); cyl.add(piston);
  let mode0 = '', k0 = '', t = 0;
  function relabel() { const st = flat.state, M = st.mode;
    lOut.text = T(STR.outside) + ' ' + sgn(st.tout) + ' °C'; lIn.text = T(STR.inside) + ' · ' + T(STR.heat) + ' ' + st.tin + ' °C'; lComp.text = T(STR.comp); lValve.text = T(STR.valve); lCrit.text = T(STR.crit);
    const h = pump(st.tout, st.tin); lAir.text = N(h.Qc, 2) + ' kW ' + T(STR.air); lEl.text = N(h.Pel, 2) + ' kW ' + T(STR.el); lHeat.text = '6 kW ' + T(STR.heat);
    [lOut, lIn, lComp, lValve].forEach(l => l.show(M === 'pump')); [lAir, lEl, lHeat].forEach(l => l.show(M === 'pump' && !st.hide)); lCrit.show(M === 'vdw'); }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    labS.forEach(l => l.show(M === 'surf')); labC.forEach(l => l.show(M === 'carnot')); labV.forEach(l => l.show(M === 'vdw'));
    relabel();
    const key = JSON.stringify([M, st.V, st.T, st.iso, st.Th, st.Tc, st.pos, st.tout, st.tin, st.vT, st.vV, st.loop, st.ideal, st.hide]); if (key === k0) return; k0 = key;
    if (M === 'surf') {
      const P = MAP.surf(st.V, st.T, pIdeal(st.V, st.T)); sPt.position.copy(P); sDrop.geometry.setFromPoints([V3(P.x, 0, P.z), P]);
      if (sIso) { G.surf.remove(sIso); sIso.geometry.dispose(); sIso = null; }
      if (st.iso !== 'none' && !st.hide) { const Q = [], p0 = pIdeal(st.V, st.T);
        if (st.iso === 'T') for (let k = 0; k <= 60; k++) { const V = 0.5 + 1.7 * k / 60; Q.push(MAP.surf(V, st.T, pIdeal(V, st.T))); }
        if (st.iso === 'V') for (let k = 0; k <= 40; k++) { const Tt = 100 + 500 * k / 40; Q.push(MAP.surf(st.V, Tt, pIdeal(st.V, Tt))); }
        if (st.iso === 'p') for (let k = 0; k <= 40; k++) { const Tt = 100 + 500 * k / 40, V = 0.04 * 0.08314 * Tt / p0; if (V >= 0.5 && V <= 2.2) Q.push(MAP.surf(V, Tt, p0)); }
        if (Q.length > 1) { sIso = tube(Q, { T: 0xc0392b, p: 0x2f6fae, V: 0x2a8a3a }[st.iso], 0.006); G.surf.add(sIso); } }
    } else if (M === 'carnot') {
      cLoop.clear(); const seg = (a, b, col) => { const Q = []; for (let q = a; q <= b; q += 2) { const c = carnotAt(st.Th, st.Tc, q); Q.push(MAP.carnot(c.V, c.T, c.p)); } cLoop.add(tube(Q, col, 0.006)); const S = Q.map(p => V3(p.x, p.y, 0.001)); cLoop.add(line(S, col, 0.55)); };
      seg(0, 100, 0xc0392b); seg(100, 200, 0x777777); seg(200, 300, 0x2f6fae); seg(300, 400, 0x777777);
      const c = carnotAt(st.Th, st.Tc, st.pos); cPt.position.copy(MAP.carnot(c.V, c.T, c.p)); cPt.visible = !st.hide;
    } else if (M === 'pump') {
      const h = pump(st.tout, st.tin), w = kw => 0.012 + 0.009 * kw;
      setFlat(aAir, V3(-0.98, 0.21, 0), V3(1, 0, 0), 0.3, w(h.Qc)); setFlat(aEl, V3(0, 0.68, 0), V3(0, -1, 0), 0.24, w(h.Pel)); setFlat(aHeat, V3(0.7, 0.21, 0), V3(1, 0, 0), 0.3, w(6));
      [aAir, aEl, aHeat].forEach(a => { a.visible = !st.hide; });
    } else {
      const p = preal(st.vV, st.vT); vPt.position.copy(MAP.vdw(st.vV, st.vT, p));
      [vIso, vLoop, vIdeal].forEach(o => { if (o) { G.vdw.remove(o); o.geometry.dispose(); } }); vIso = vLoop = vIdeal = null;
      const Q = []; for (let v = 0.062; v <= 0.5; v += 0.003) Q.push(MAP.vdw(v, st.vT, preal(v, st.vT))); vIso = tube(Q, 0xc0392b, 0.006); G.vdw.add(vIso);
      const q = sat(st.vT); if (st.loop && q) { const R = []; for (let v = q.Vl; v <= q.Vg; v += 0.002) R.push(MAP.vdw(v, st.vT, pvdw(v, st.vT))); if (R.length > 2) { vLoop = line(R, 0xc0392b, 0.9); G.vdw.add(vLoop); } }
      if (st.ideal) { const R = []; for (let v = 0.062; v <= 0.5; v += 0.003) R.push(MAP.vdw(v, st.vT, RG * st.vT / v)); vIdeal = line(R, 0x6b4fb3, 0.9); G.vdw.add(vIdeal); }
      const ph = phase(st.vV, st.vT), H = 0.45 * st.vV / 0.5, lv = ph.st === 'liq' ? 1 : ph.st === 'two' ? ph.x * q.Vl / st.vV : 0, hl = Math.max(0.0001, H * lv), hg = Math.max(0.0001, H - hl);
      liq.scale.y = hl; liq.position.y = hl / 2; gas.scale.y = hg; gas.position.y = hl + hg / 2; piston.position.y = H + 0.01;
      liq.visible = lv > 0; gas.visible = lv < 1; gas.material.color.set(ph.st === 'sc' ? 0x7aa6cf : 0xc8dcef); gas.material.opacity = ph.st === 'sc' ? 0.7 : 0.45;
    }
  }
  bench.onFrame(dt => {
    if (flat.state.mode !== 'pump') return; t += dt * 0.12; const m = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < NDOT; i++) { const u = (i / NDOT + t) % 1, p = loopAt(u); m.makeTranslation(p.x, p.y, p.z + 0.015); dots.setMatrixAt(i, m);
      const d = u * perT; c.set(d < per[0] ? 0x6fa8ff : d < per[0] + per[1] * 0.5 ? 0xa0c4ff : d < per[0] + per[1] + per[2] ? 0xff7a5c : d < perT - per[3] * 0.5 ? 0xffb0a0 : 0x6fa8ff); dots.setColorAt(i, c); }
    dots.instanceMatrix.needsUpdate = true; if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.pvt3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
