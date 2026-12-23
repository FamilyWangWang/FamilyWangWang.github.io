/* Stoffe und Teilchen – Extraktion, Gefrierpunktserniedrigung, Henry-Gesetz, Gaschromatographie (ES module).
   mode 'extr': 30 mL water with a dye (model substance), extracted with 30 mL heptane in nP = 1 … 4 equal portions.
       Nernst distribution K = c(heptane)/c(water) ∈ {2, 4, 8}. Per extraction the water keeps q = 1/(1 + K·(Vorg/Vaq)),
       Vorg/Vaq = 1/nP; after all portions the water keeps q^nP. K = 4: 1 → 20 %, 2 → 11.1 %, 3 → 7.9 %, 4 → 6.25 %.
   mode 'gefr': ideal dilute aqueous solution, ΔT = i · Kf · b with Kf = 1.86 K·kg/mol; sub 'zucker' (i = 1), 'nacl' (2),
       'cacl2' (3); b = 0 … 2 mol/kg (step 0.25). Freezing point −ΔT in °C.
   mode 'henry': c = kH(T) · p, kH(25 °C) in mol/(L·bar): O2 1.3e-3, CO2 3.4e-2, N2 6.4e-4; temperature dependence
       kH(T) = kH25 · exp(C·(1/T − 1/298.15)), C = 1700, 2400, 1300 K. p = 0 … 5 bar (step 0.1), T ∈ {10, 25, 40} °C.
   mode 'gc': alkanes pentane, hexane, heptane, octane (bp 36, 69, 98, 126 °C) on a non-polar column, model:
       tR = t0·(1 + k), k = exp((bp − T)/35 + 0.5), t0 = 1 min, σ = 0.03·tR + 0.01 min; resolution
       R = ΔtR / (2(σ1 + σ2)), baseline separation for R ≥ 1.5. T = 60 … 180 °C (step 20): highest T with all R ≥ 1.5 is 100.
       probe 'mix' (all four) or 'x' (unknown: hexane + octane).
   apply(cfg) keys: mode, K, nP, sub, b, gas, p, T, Tc, probe, hide, reset, locked
   seen: 'e:<K>:<nP>' · 'g:<sub>:<b>' · 'h:<gas>:<p>:<T>' · 'c:<probe>:<Tc>'
   Registers window.Sims.loes3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  K: L3('Verteilungskoeffizient K', '分配系数 K', 'Partition coefficient K'), KO: { 2: L3('2', '2', '2'), 4: L3('4', '4', '4'), 8: L3('8', '8', '8') },
  nP: L3('Heptan aufgeteilt in Portionen', '庚烷分成的份数', 'Heptane split into portions'),
  sub: L3('Gelöster Stoff', '溶质', 'Solute'), subO: { zucker: L3('Zucker', '蔗糖', 'sugar'), nacl: L3('NaCl', 'NaCl', 'NaCl'), cacl2: L3('CaCl₂', 'CaCl₂', 'CaCl₂') },
  b: L3('Molalität b (mol/kg Wasser)', '质量摩尔浓度 b（mol/kg 水）', 'Molality b (mol/kg water)'),
  gas: L3('Gas', '气体', 'Gas'), gasO: { O2: L3('O₂', 'O₂', 'O₂'), CO2: L3('CO₂', 'CO₂', 'CO₂'), N2: L3('N₂', 'N₂', 'N₂') },
  p: L3('Partialdruck des Gases (bar)', '气体分压（bar）', 'Partial pressure of the gas (bar)'),
  T: L3('Temperatur des Wassers', '水温', 'Water temperature'), TO: { 10: L3('10 °C', '10 °C', '10 °C'), 25: L3('25 °C', '25 °C', '25 °C'), 40: L3('40 °C', '40 °C', '40 °C') },
  Tc: L3('Säulentemperatur (°C)', '色谱柱温度（°C）', 'Column temperature (°C)'),
  probe: L3('Probe', '样品', 'Sample'), probeO: { mix: L3('Gemisch der vier Alkane', '四种烷烃的混合物', 'mixture of the four alkanes'), x: L3('unbekannte Probe X', '未知样品 X', 'unknown sample X') },
  roE: L3('K = {K} · 30 mL Wasser, 30 mL Heptan in {n} Portion(en) zu {v} mL · in der Wasserphase bleiben {r} % · extrahiert {e} %', 'K = {K} · 30 mL 水，30 mL 庚烷分 {n} 份，每份 {v} mL · 水相中剩余 {r} % · 萃取出 {e} %', 'K = {K} · 30 mL water, 30 mL heptane in {n} portion(s) of {v} mL · left in the water phase {r} % · extracted {e} %'),
  roG: L3('{s}: b = {b} mol/kg · Teilchen je Formeleinheit i = {i} · ΔT = i · 1,86 K·kg/mol · b = {dt} K · Gefrierpunkt {fp} °C', '{s}：b = {b} mol/kg · 每个化学式单位的粒子数 i = {i} · ΔT = i · 1.86 K·kg/mol · b = {dt} K · 凝固点 {fp} °C', '{s}: b = {b} mol/kg · particles per formula unit i = {i} · ΔT = i · 1.86 K·kg/mol · b = {dt} K · freezing point {fp} °C'),
  roH: L3('{g} bei {T} °C: k_H = {k} mmol/(L·bar) · p = {p} bar · gelöst: c = {c} mmol/L = {m} mg/L', '{g}，{T} °C：k_H = {k} mmol/(L·bar) · p = {p} bar · 溶解：c = {c} mmol/L = {m} mg/L', '{g} at {T} °C: k_H = {k} mmol/(L·bar) · p = {p} bar · dissolved: c = {c} mmol/L = {m} mg/L'),
  roC: L3('{T} °C: Retentionszeiten Pentan {a} · Hexan {b} · Heptan {c} · Octan {d} min · kleinste Auflösung R = {r} · {s}', '{T} °C：保留时间 戊烷 {a} · 己烷 {b} · 庚烷 {c} · 辛烷 {d} min · 最小分离度 R = {r} · {s}', '{T} °C: retention times pentane {a} · hexane {b} · heptane {c} · octane {d} min · smallest resolution R = {r} · {s}'),
  roX: L3('Probe X bei {T} °C: zwei Peaks bei {a} min und {b} min', '样品 X，{T} °C：两个峰，分别在 {a} min 和 {b} min', 'Sample X at {T} °C: two peaks at {a} min and {b} min'),
  sepY: L3('alle Peaks getrennt (R ≥ 1,5)', '所有峰完全分离（R ≥ 1.5）', 'all peaks separated (R ≥ 1.5)'), sepN: L3('Peaks überlappen (R unter 1,5)', '峰有重叠（R 小于 1.5）', 'peaks overlap (R below 1.5)'),
  ALK: [L3('Pentan', '戊烷', 'pentane'), L3('Hexan', '己烷', 'hexane'), L3('Heptan', '庚烷', 'heptane'), L3('Octan', '辛烷', 'octane')],
  tE: L3('Extrahierter Anteil je nach Aufteilung', '萃取比例随分份方式的变化', 'Fraction extracted by number of portions'), tG: L3('Gefrierpunktserniedrigung ΔT', '凝固点降低 ΔT', 'Freezing-point depression ΔT'),
  tH: L3('Gelöste Gasmenge c je nach Druck', '溶解气体量 c 随压强的变化', 'Dissolved gas c by pressure'), tC: L3('Gaschromatogramm', '气相色谱图', 'Gas chromatogram'),
  portions: L3('Portionen', '份数', 'portions'), water: L3('Wasser', '水', 'water'), hept: L3('Heptan', '庚烷', 'heptane'), extracts: L3('Auszüge', '萃取液', 'extracts'),
  therm: L3('Thermometer', '温度计', 'thermometer'), oven: L3('Säulenofen', '柱温箱', 'column oven'), inj: L3('Einspritzung', '进样口', 'injector'), det: L3('Detektor', '检测器', 'detector'),
  min: L3('min', 'min', 'min'), piston: L3('Gasraum', '气相空间', 'gas space'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- chemistry ---------- */
export const keep = (K, nP) => Math.pow(1 / (1 + K / nP), nP);
export const IV = { zucker: 1, nacl: 2, cacl2: 3 };
export const dT = (sub, b) => IV[sub] * 1.86 * b;
export const HK = { O2: [1.3e-3, 1700, 32], CO2: [3.4e-2, 2400, 44], N2: [6.4e-4, 1300, 28] };
export const kH = (gas, Tc) => HK[gas][0] * Math.exp(HK[gas][1] * (1 / (Tc + 273.15) - 1 / 298.15));
export const BP = [36, 69, 98, 126];
export const tR = Tc => BP.map(b => 1 + Math.exp((b - Tc) / 35 + 0.5));
export const sig = t => 0.03 * t + 0.01;
export function resol(Tc) { const t = tR(Tc); return Math.min(...[0, 1, 2].map(i => (t[i + 1] - t[i]) / (2 * (sig(t[i]) + sig(t[i + 1]))))); }
const COMP = { mix: [0, 1, 2, 3], x: [1, 3] };
const COL = ['#2f8f5b', '#2f6fae', '#e08a3c', '#c0392b'];
const neg0 = x => Math.abs(x) < 5e-4 ? N(0, 2) : (x > 0 ? '−' : '') + N(Math.abs(x), 2);

function makeFlat(init) {
  const st = Object.assign({ mode: 'extr', K: 4, nP: 1, sub: 'zucker', b: 0, gas: 'CO2', p: 1, T: 25, Tc: 100, probe: 'mix', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.K = seg('K', [2, 4, 8]); ctl.nP = sl('nP', 1, 4, 1, v => N(v, 0));
    ctl.sub = seg('sub', ['zucker', 'nacl', 'cacl2']); ctl.b = sl('b', 0, 2, 0.25, v => N(v, 2));
    ctl.gas = seg('gas', ['O2', 'CO2', 'N2']); ctl.T = seg('T', [10, 25, 40]); ctl.p = sl('p', 0, 5, 0.1, v => N(v, 1));
    ctl.probe = seg('probe', ['mix', 'x']); ctl.Tc = sl('Tc', 60, 180, 20, v => N(v, 0) + ' °C');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ extr: ['K', 'nP'], gefr: ['sub', 'b'], henry: ['gas', 'T', 'p'], gc: ['probe', 'Tc'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'extr') { see(`e:${st.K}:${st.nP}`); const r = keep(st.K, st.nP);
      ro = T(STR.roE).replace('{K}', N(st.K, 0)).replace('{n}', N(st.nP, 0)).replace('{v}', N(30 / st.nP, 1)).replace('{r}', N(r * 100, 1)).replace('{e}', N(100 - r * 100, 1)); }
    else if (M === 'gefr') { see(`g:${st.sub}:${st.b}`); const d = dT(st.sub, st.b);
      ro = T(STR.roG).replace('{s}', T(STR.subO[st.sub])).replace('{b}', N(st.b, 2)).replace('{i}', N(IV[st.sub], 0)).replace('{dt}', N(d, 2)).replace('{fp}', neg0(d)); }
    else if (M === 'henry') { see(`h:${st.gas}:${st.p}:${st.T}`); const k = kH(st.gas, st.T), c = k * st.p;
      ro = T(STR.roH).replace('{g}', T(STR.gasO[st.gas])).replace('{T}', N(st.T, 0)).replace('{k}', N(k * 1000, 2)).replace('{p}', N(st.p, 1)).replace('{c}', N(c * 1000, 2)).replace('{m}', N(c * HK[st.gas][2] * 1000, 1)); }
    else { see(`c:${st.probe}:${st.Tc}`); const t = tR(st.Tc);
      if (st.probe === 'mix') { const r = resol(st.Tc); ro = T(STR.roC).replace('{T}', N(st.Tc, 0)).replace('{a}', N(t[0], 2)).replace('{b}', N(t[1], 2)).replace('{c}', N(t[2], 2)).replace('{d}', N(t[3], 2)).replace('{r}', N(r, 2)).replace('{s}', T(r >= 1.5 ? STR.sepY : STR.sepN)); }
      else ro = T(STR.roX).replace('{T}', N(st.Tc, 0)).replace('{a}', N(t[1], 2)).replace('{b}', N(t[3], 2)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = () => { line(45, 148, 320, 148, 'stroke:var(--muted)'); line(45, 24, 45, 148, 'stroke:var(--muted)'); };
    if (M === 'extr') {
      title('tE'); const Y = p => 148 - p * 116; axes(); [0, 25, 50, 75, 100].forEach(p => tx(41, Y(p / 100) + 3, p + ' %', 7, 'end')); tx(320, 168, T(STR.portions), 7.5, 'end');
      [1, 2, 3, 4].forEach(n => { const x = 45 + n * 60 - 18; tx(x + 12, 158, N(n, 0), 7.5);
        if (!st.hide) { const e = 1 - keep(st.K, n); s.el('rect', { x, y: Y(e), width: 24, height: 148 - Y(e), style: `fill:#8e44ad;fill-opacity:${n === st.nP ? 0.85 : 0.35}` }); tx(x + 12, Y(e) - 4, N(e * 100, 1) + ' %', 7.5, 'middle', 'var(--text)', n === st.nP ? 700 : 500); } });
    } else if (M === 'gefr') {
      title('tG'); const X = b => 45 + b / 2 * 270, Y = d => 148 - d / 12 * 116; axes();
      [0, 0.5, 1, 1.5, 2].forEach(b => tx(X(b), 158, N(b, 1), 7)); [0, 3, 6, 9, 12].forEach(d => tx(41, Y(d) + 3, N(d, 0) + ' K', 7, 'end')); tx(320, 168, 'b (mol/kg)', 7.5, 'end');
      if (st.hide) return;
      [['zucker', '#7f8c8d'], ['nacl', '#2f6fae'], ['cacl2', '#c0392b']].forEach(([sb, col]) => { path([[X(0), Y(0)], [X(2), Y(dT(sb, 2))]], `stroke:${col};stroke-width:${sb === st.sub ? 2.2 : 1}`); tx(X(2) - 2, Y(dT(sb, 2)) - 5, T(STR.subO[sb]), 7.5, 'end', col, 600); });
      s.el('circle', { cx: X(st.b), cy: Y(dT(st.sub, st.b)), r: 3.5, style: 'fill:var(--text)' });
    } else if (M === 'henry') {
      title('tH'); const cmax = kH(st.gas, 10) * 5 * 1000, X = p => 45 + p / 5 * 270, Y = c => 148 - c / cmax * 116; axes();
      [0, 1, 2, 3, 4, 5].forEach(p => tx(X(p), 158, N(p, 0), 7)); [0, 0.5, 1].forEach(f => tx(41, Y(f * cmax) + 3, N(f * cmax, cmax < 10 ? 1 : 0), 7, 'end')); tx(320, 168, 'p (bar)', 7.5, 'end'); tx(49, 30, 'c (mmol/L)', 7.5, 'start');
      if (st.hide) return;
      [[10, '#2f6fae'], [25, '#2f8f5b'], [40, '#c0392b']].forEach(([Tw, col]) => { path([[X(0), Y(0)], [X(5), Y(kH(st.gas, Tw) * 5000)]], `stroke:${col};stroke-width:${Tw === st.T ? 2.2 : 1}`); tx(X(5) - 2, Y(kH(st.gas, Tw) * 5000) + (Tw === 40 ? 10 : -4), Tw + ' °C', 7.5, 'end', col, 600); });
      s.el('circle', { cx: X(st.p), cy: Y(kH(st.gas, st.T) * st.p * 1000), r: 3.5, style: 'fill:var(--text)' });
    } else {
      title('tC'); const t = tR(st.Tc), tmax = st.hide ? 13 : Math.max(3, Math.ceil(t[3] + 1)), X = u => 45 + u / tmax * 270, Y = h => 148 - h * 100; axes();
      const stp = tmax <= 4 ? 0.5 : tmax <= 8 ? 1 : 2; for (let u = 0; u <= tmax + 1e-9; u += stp) tx(X(u), 158, N(u, stp < 1 ? 1 : 0), 7); tx(320, 168, 't (' + T(STR.min) + ')', 7.5, 'end');
      if (st.hide) return;
      const comps = COMP[st.probe], a = [];
      for (let u = 0; u <= tmax; u += tmax / 1300) { let h = 0; comps.forEach(i => { const sg = sig(t[i]); h += 0.06 / sg * Math.exp(-((u - t[i]) ** 2) / (2 * sg * sg)) / 2.5; }); a.push([X(u), Y(Math.min(1.05, h))]); }
      path(a, 'stroke:var(--text);stroke-width:1.3');
      comps.forEach((i, j) => { const sg = sig(t[i]), h = Math.min(1.05, 0.06 / sg / 2.5); tx(X(t[i]), Math.max(30, Y(h) - 4 - (j % 2) * 24), st.probe === 'mix' ? T(STR.ALK[i]) : '?', 7, 'middle', COL[i], 600); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'K', 'nP', 'sub', 'b', 'gas', 'p', 'T', 'Tc', 'probe'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { extr: [V(0.3, 1.45, 3.3), V(0.05, 0.72, 0)], gefr: [V(0.4, 1.2, 2.4), V(0, 0.5, 0)], henry: [V(0.3, 1.1, 2.1), V(0, 0.55, 0)], gc: [V(0.3, 1.2, 2.4), V(0, 0.6, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.extr[0], target: CAM.extr[1], fov: 38, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const liquid = (color, opacity) => new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.3, depthWrite: false });
  const lb = [0, 1, 2, 3, 4].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const balls = (pts, color, r) => { const g = new THREE.SphereGeometry(r, 8, 6), m = new THREE.InstancedMesh(g, mat(color), Math.max(1, pts.length)); const o = new THREE.Object3D();
    pts.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.count = pts.length; dyn.add(m); };
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.K, st.nP, st.sub, st.b, st.gas, st.p, st.T, st.Tc, st.probe, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'extr') {
      const prof = y => y < 0.2 ? 0.025 : y < 0.55 ? 0.025 + (y - 0.2) / 0.35 * 0.2 : y < 0.9 ? 0.225 + Math.sin((y - 0.55) / 0.35 * Math.PI) * 0.03 : 0.225 - (y - 0.9) / 0.1 * 0.16;
      const lathe = (y0, y1, m, sc = 1) => { const pts = []; for (let i = 0; i <= 30; i++) { const y = y0 + (y1 - y0) * i / 30; pts.push(new THREE.Vector2(prof(y) * sc, y)); } const g = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), m); g.position.set(-0.35, 0.3, 0); g.scale.set(1, 1.1, 1); dyn.add(g); return g; };
      lathe(0, 1, glass());
      const r = keep(st.K, st.nP), q = 1 / (1 + st.K / st.nP);
      const vio = 0x7d3c98, op = c => 0.12 + 0.8 * Math.min(1, c / 1.6);
      lathe(0.22, 0.62, liquid(0xdcd3f0, st.hide ? 0.3 : op(r)), 0.97);
      const tOrg = 0.62 + 0.2 / st.nP; lathe(0.62, tOrg, liquid(st.hide ? 0xf7e9a8 : vio, st.hide ? 0.35 : op((1 - q) * st.nP)), 0.97);
      const stand = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.012, 8, 40), mat(0x555a60, { metalness: 0.5 })); stand.rotation.x = Math.PI / 2; stand.position.set(-0.35, 0.3 + 0.6 * 1.1, 0); dyn.add(stand);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 10), mat(0x555a60, { metalness: 0.5 })); rod.position.set(-0.65, 0.75, -0.15); dyn.add(rod);
      label(0, V(-0.05, 0.3 + 0.42 * 1.1, 0), T(STR.water)); label(1, V(-0.05, 0.3 + 0.72 * 1.1, 0), T(STR.hept));
      let rem = 1; for (let j = 0; j < st.nP; j++) { const ex = rem * (1 - q); rem *= q; const c = ex * st.nP, x = 0.25 + j * 0.24;
        const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.2, 28, 1, true), glass()); bk.position.set(x, 0.1, 0.25); dyn.add(bk);
        const h = 0.16 / st.nP + 0.02, lq = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, h, 28), liquid(st.hide ? 0xf7e9a8 : vio, st.hide ? 0.35 : op(c))); lq.position.set(x, 0.005 + h / 2, 0.25); dyn.add(lq); }
      label(2, V(0.25 + (st.nP - 1) * 0.12, 0.3, 0.25), T(STR.extracts));
    } else if (M === 'gefr') {
      const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.6, 40, 1, true), glass()); bk.position.set(0, 0.3, 0); dyn.add(bk);
      const sol = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.275, 0.45, 40), liquid(0xa9d3f0, 0.35)); sol.position.set(0, 0.235, 0); dyn.add(sol);
      const rr = rnd(5); for (let i = 0; i < 4; i++) { const ice = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.08, 0.09), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.7, roughness: 0.15 })); ice.position.set(-0.15 + i * 0.09, 0.44, -0.1 + rr() * 0.15); ice.rotation.set(rr(), rr(), rr()); dyn.add(ice); }
      const np = Math.round(IV[st.sub] * st.b * 20), pts = [], cl = [], r2 = rnd(11);
      for (let i = 0; i < np; i++) { const a = r2() * 2 * Math.PI, rad = Math.sqrt(r2()) * 0.25; const p = V(Math.cos(a) * rad, 0.05 + r2() * 0.36, Math.sin(a) * rad); (st.sub === 'zucker' || i % IV[st.sub] === 0 ? pts : cl).push(p); }
      balls(pts, st.sub === 'zucker' ? 0xd9b36c : st.sub === 'nacl' ? 0x8e44ad : 0x7f8c8d, 0.016); balls(cl, 0x2f8f5b, 0.013);
      const fp = -dT(st.sub, st.b), tube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.8, 12), glass()); tube.position.set(0.18, 0.55, 0.1); tube.rotation.z = -0.12; dyn.add(tube);
      const h = 0.06 + (fp + 12) / 14 * 0.6, col = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, h, 8), mat(0xc0392b)); col.position.set(0, -0.4 + h / 2, 0); tube.add(col);
      label(0, V(0.32, 0.98, 0.1), T(STR.therm) + (st.hide ? '' : ': ' + neg0(-fp) + ' °C'));
    } else if (M === 'henry') {
      const k = kH(st.gas, st.T), c = k * st.p, cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.95, 40, 1, true), glass()); cyl.position.set(0, 0.48, 0); dyn.add(cyl);
      const wat = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.45, 40), liquid(0x8ec5ea, 0.3)); wat.position.set(0, 0.225, 0); dyn.add(wat);
      const pis = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.275, 0.04, 40), mat(0x7f8c8d, { metalness: 0.4 })); pis.position.set(0, 0.95, 0); dyn.add(pis);
      const gc = { O2: 0xc0392b, CO2: 0x2c3e50, N2: 0x2f6fae }[st.gas], r = rnd(3), gas = [], dis = [];
      for (let i = 0; i < Math.round(st.p * 14); i++) { const a = r() * 2 * Math.PI, rad = Math.sqrt(r()) * 0.25; gas.push(V(Math.cos(a) * rad, 0.48 + r() * 0.44, Math.sin(a) * rad)); }
      if (!st.hide) for (let i = 0; i < Math.min(160, Math.max(c > 0 ? 1 : 0, Math.round(c * 600))); i++) { const a = r() * 2 * Math.PI, rad = Math.sqrt(r()) * 0.25; dis.push(V(Math.cos(a) * rad, 0.02 + r() * 0.42, Math.sin(a) * rad)); }
      balls(gas, gc, 0.016); balls(dis, gc, 0.012);
      label(0, V(0.36, 0.7, 0), T(STR.piston) + ': ' + T(STR.gasO[st.gas]) + ', ' + N(st.p, 1) + ' bar'); label(1, V(0.36, 0.25, 0), T(STR.water) + ', ' + N(st.T, 0) + ' °C');
    } else {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.75, 0.6), new THREE.MeshPhysicalMaterial({ color: 0xcfd6dc, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false })); box.position.set(0, 0.45, 0); dyn.add(box);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.0, 0.75, 0.6)), new THREE.LineBasicMaterial({ color: 0x555555 })); edges.position.copy(box.position); dyn.add(edges);
      const turns = 5, curve = new THREE.Curve(); curve.getPoint = u => { const a = u * turns * 2 * Math.PI; return V(0.2 * Math.cos(a), 0.25 + 0.4 * u, 0.2 * Math.sin(a)); };
      dyn.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 300, 0.01, 6, false), mat(0xb08d57, { metalness: 0.3 })));
      const p0 = curve.getPoint(0), p1 = curve.getPoint(1);
      const inj = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12), mat(0x555a60)); inj.position.set(-0.35, 0.88, 0); dyn.add(inj);
      const det = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), mat(0x2c3e50)); det.position.set(0.35, 0.88, 0); dyn.add(det);
      const tl = (a, b) => { const g = new THREE.BufferGeometry().setFromPoints([a, b]); dyn.add(new THREE.Line(g, new THREE.LineBasicMaterial({ color: 0xb08d57 }))); };
      tl(V(-0.35, 0.82, 0), p0); tl(p1, V(0.35, 0.83, 0));
      label(0, V(-0.35, 0.98, 0), T(STR.inj)); label(1, V(0.35, 0.98, 0), T(STR.det)); label(2, V(0, 0.08, 0.32), T(STR.oven) + ' ' + N(st.Tc, 0) + ' °C');
      if (!st.hide) { const t = tR(st.Tc), comps = COMP[st.probe], t1 = t[comps[0]];
        comps.forEach(i => { const u = Math.min(1, t1 / t[i]), sp = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), mat(new THREE.Color(COL[i]))); sp.position.copy(curve.getPoint(u)); dyn.add(sp); }); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.loes3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
