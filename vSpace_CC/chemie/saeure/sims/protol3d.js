/* Säuren und Basen – Autoprotolyse, mehrprotonige Säuren, Aminosäuren, Leitfähigkeitstitration (ES module).
   mode 'auto': water at T = 0 / 25 / 50 / 100 °C, pKw = 14.94 / 14.00 / 13.26 / 12.26. Solution: pure water, HCl or NaOH with
       c = 10^−k mol/L (k = 1 … 8). Exact: [H₃O⁺] = (c + √(c² + 4Kw)) / 2 for HCl ([OH⁻] the same for NaOH).
       HCl 10⁻⁸ mol/L, 25 °C → pH 6.98. 3D: beaker (universal indicator colour) and two log towers ([H₃O⁺] red, [OH⁻] blue,
       height ∝ lg(c / 10⁻¹⁵ mol/L), a ring every power of ten) – together always 30 − pKw rings.
   mode 'spec': species distribution vs pH (0 … 14, step 0.1) for phosphoric acid (pKs 2.15 / 7.20 / 12.35), carbonic acid
       (CO₂ + H₂O; 6.35 / 10.33) and glycine (2.34 / 9.60; cation, zwitterion, anion). 120 particles coloured by species.
   mode 'ephor': gel electrophoresis at pH 1 … 12 (step 0.25) of glycine (pKs 2.34 COOH, 9.60 NH₃⁺; pI 5.97), aspartic acid
       (1.88, 3.65 side COOH, 9.60; pI 2.77) and lysine (2.18, 8.95, 10.53 side NH₃⁺; pI 9.74). Mean charge
       z = Σ amino (1 − f) − Σ carboxyl f with f = 1 / (1 + 10^(pKs − pH)); the band moves by z (to − if z > 0).
   mode 'cond': conductometric titration of 100 mL acid (0.01 mol/L, HCl or acetic acid Ks = 1.74·10⁻⁵) with NaOH
       0.1 mol/L, V = 0 … 20 mL (step 0.5). Exact charge balance; κ = Σ cᵢ·λᵢ (limiting molar conductivities in S·cm²/mol:
       H₃O⁺ 349.8, OH⁻ 198.0, Na⁺ 50.1, Cl⁻ 76.3, CH₃COO⁻ 40.9; ideal dilute solution). HCl: 4.26 → 1.15 (10 mL) → 3.12 mS/cm.
   apply(cfg) keys: mode, sol ('w' | 'h' | 'o'), k, T, acid ('p' | 'c' | 'g'), pH, ep, cacid ('h' | 'a'), v, hide, reset, locked
   seen: 'a:<sol>:<k>:<T>' · 's:<acid>:<pH×10>' + 'x:<acid>:<i>' (species i and i+1 within 10 points, both > 40 %) ·
         'e:<pH×100>' + 'still:<aa>' (|z| < 0.02) · 'c:<cacid>:<V×10>'. Registers window.Sims.protol3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const PKW = { 0: 14.94, 25: 14.0, 50: 13.26, 100: 12.26 };
export const ACIDS = {
  p: { pk: [2.15, 7.2, 12.35], sp: ['H₃PO₄', 'H₂PO₄⁻', 'HPO₄²⁻', 'PO₄³⁻'] },
  c: { pk: [6.35, 10.33], sp: ['CO₂ (H₂CO₃)', 'HCO₃⁻', 'CO₃²⁻'] },
  g: { pk: [2.34, 9.6], sp: ['H₃N⁺–CH₂–COOH', 'H₃N⁺–CH₂–COO⁻', 'H₂N–CH₂–COO⁻'], z: [1, 0, -1] }
};
export const AMINO = { gly: { cx: [2.34], am: [9.6], col: 0x2e86c1 }, asp: { cx: [1.88, 3.65], am: [9.6], col: 0xc0392b }, lys: { cx: [2.18], am: [8.95, 10.53], col: 0x7d3c98 } };
const LAM = { H: 349.8, OH: 198.0, Na: 50.1, Cl: 76.3, Ac: 40.9 };
const KA = 1.74e-5;
const SPC = ['#c0392b', '#e08a2c', '#2e86c1', '#6c3483'];
const STR = {
  sol: L3('Lösung', '溶液', 'Solution'), solO: [L3('reines Wasser', '纯水', 'pure water'), L3('Salzsäure HCl', '盐酸 HCl', 'hydrochloric acid HCl'), L3('Natronlauge NaOH', '氢氧化钠溶液 NaOH', 'sodium hydroxide NaOH')],
  k: L3('Konzentration c = 10⁻ᵏ mol/L, k =', '浓度 c = 10⁻ᵏ mol/L，k =', 'Concentration c = 10⁻ᵏ mol/L, k ='), T: L3('Temperatur', '温度', 'Temperature'),
  acid: L3('Säure', '酸', 'Acid'), acidO: { p: L3('Phosphorsäure', '磷酸', 'phosphoric acid'), c: L3('Kohlensäure', '碳酸', 'carbonic acid'), g: L3('Glycin', '甘氨酸', 'glycine') },
  pH: L3('pH-Wert der Lösung', '溶液的 pH 值', 'pH of the solution'), ep: L3('pH-Wert des Puffers im Gel', '凝胶中缓冲液的 pH 值', 'pH of the buffer in the gel'),
  cacid: L3('Säure in der Vorlage (100 mL, 0,01 mol/L)', '待测酸（100 mL，0.01 mol/L）', 'Acid in the flask (100 mL, 0.01 mol/L)'), cacidO: { h: L3('Salzsäure', '盐酸', 'hydrochloric acid'), a: L3('Essigsäure', '乙酸', 'acetic acid') },
  v: L3('zugegebene Natronlauge (0,1 mol/L) in mL', '加入的 NaOH 溶液（0.1 mol/L），mL', 'NaOH solution added (0.1 mol/L) in mL'),
  roA: L3('{T} °C: pKw = {pkw} · c(H₃O⁺) = {h} mol/L, c(OH⁻) = {oh} mol/L · pH = {pH}, pOH = {pOH}, pH + pOH = {pkw} · {nat}', '{T} °C：pKw = {pkw} · c(H₃O⁺) = {h} mol/L，c(OH⁻) = {oh} mol/L · pH = {pH}，pOH = {pOH}，pH + pOH = {pkw} · {nat}', '{T} °C: pKw = {pkw} · c(H₃O⁺) = {h} mol/L, c(OH⁻) = {oh} mol/L · pH = {pH}, pOH = {pOH}, pH + pOH = {pkw} · {nat}'),
  neu: L3('neutral', '中性', 'neutral'), sau: L3('sauer', '酸性', 'acidic'), bas: L3('basisch', '碱性', 'basic'),
  roS: L3('pH {pH}: {list}', 'pH {pH}：{list}', 'pH {pH}: {list}'), roZ: L3(' · mittlere Ladung {z}', ' · 平均电荷 {z}', ' · mean charge {z}'),
  roE: L3('pH {pH} · mittlere Ladung: Glycin {g}, Asparaginsäure {a}, Lysin {l}', 'pH {pH} · 平均电荷：甘氨酸 {g}，天冬氨酸 {a}，赖氨酸 {l}', 'pH {pH} · mean charge: glycine {g}, aspartic acid {a}, lysine {l}'),
  roC: L3('V = {v} mL · Leitfähigkeit κ = {k} mS/cm · pH = {pH}', 'V = {v} mL · 电导率 κ = {k} mS/cm · pH = {pH}', 'V = {v} mL · conductivity κ = {k} mS/cm · pH = {pH}'),
  am: { gly: L3('Glycin', '甘氨酸', 'glycine'), asp: L3('Asparaginsäure', '天冬氨酸', 'aspartic acid'), lys: L3('Lysin', '赖氨酸', 'lysine') },
  tA: L3('Logarithmische Leiter: pH und pOH', '对数标尺：pH 与 pOH', 'Logarithmic ladder: pH and pOH'), tS: L3('Anteile der Teilchen in Abhängigkeit vom pH-Wert', '各粒子所占比例随 pH 的变化', 'Fractions of the species as a function of pH'),
  tE: L3('mittlere Ladung z in Abhängigkeit vom pH-Wert', '平均电荷 z 随 pH 的变化', 'Mean charge z as a function of pH'), tC: L3('Leitfähigkeit κ (mS/cm) gegen zugegebenes Volumen', '电导率 κ（mS/cm）与加入体积的关系', 'Conductivity κ (mS/cm) against volume added'),
  ions: L3('Ionen', '离子', 'Ions'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- chemistry ---------- */
export function autoState(sol, k, Tc) {
  const pkw = PKW[Tc], Kw = 10 ** -pkw, c = sol === 'w' ? 0 : 10 ** -k, x = (c + Math.sqrt(c * c + 4 * Kw)) / 2;
  const h = sol === 'o' ? Kw / x : x; const pH = -Math.log10(h);
  return { pkw, h, oh: Kw / h, pH, pOH: pkw - pH };
}
export function fractions(pk, pH) { const h = 10 ** -pH; let t = 1; const a = [1]; for (let i = 0; i < pk.length; i++) { t *= 10 ** -pk[i] / h; a.push(t); } const s = a.reduce((p, q) => p + q, 0); return a.map(x => x / s); }
export function charge(aa, pH) { const A = AMINO[aa], f = p => 1 / (1 + 10 ** (p - pH)); return A.am.reduce((s, p) => s + 1 - f(p), 0) - A.cx.reduce((s, p) => s + f(p), 0); }
export function condState(acid, v) {
  const Vt = (100 + v) / 1000, Na = 0.1 * v / 1000 / Vt, C = 0.001 / Vt, Kw = 1e-14;
  const bal = h => h + Na - Kw / h - (acid === 'h' ? C : C * KA / (KA + h));
  let lo = -14, hi = 0; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; bal(10 ** m) > 0 ? hi = m : lo = m; }
  const h = 10 ** ((lo + hi) / 2), oh = Kw / h, an = acid === 'h' ? C : C * KA / (KA + h);
  const kap = h * LAM.H + oh * LAM.OH + Na * LAM.Na + an * (acid === 'h' ? LAM.Cl : LAM.Ac);
  return { h, oh, Na, an, kap, pH: -Math.log10(h) };
}
export function uniColor(pH) {
  const stops = [[0, [200, 30, 40]], [3, [235, 90, 40]], [5, [240, 170, 40]], [6, [225, 215, 60]], [7, [110, 180, 70]], [8, [40, 150, 120]], [10, [40, 90, 180]], [12, [80, 50, 150]], [14, [90, 30, 110]]];
  for (let i = 1; i < stops.length; i++) if (pH <= stops[i][0]) { const [p0, c0] = stops[i - 1], [p1, c1] = stops[i], t = (pH - p0) / (p1 - p0); return c0.map((c, j) => Math.round(c + (c1[j] - c) * t)); }
  return stops[stops.length - 1][1];
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sci = x => { let e = Math.floor(Math.log10(x)), m = x / 10 ** e; if (m >= 9.995) { m /= 10; e++; } return (Math.abs(m - 1) < 0.005 ? '' : N(m, 2) + ' · ') + '10' + String(e).split('').map(c => SUP[c]).join(''); };
const sgn = z => (z > 0.005 ? '+' : z < -0.005 ? '−' : '±') + N(Math.abs(z), 2);

function makeFlat(init) {
  const st = Object.assign({ mode: 'auto', sol: 'w', k: 3, T: 25, acid: 'p', pH: 7, ep: 6, cacid: 'h', v: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    ctl.sol = Controls.segmented({ label: () => T(STR.sol), value: st.sol, options: ['w', 'h', 'o'].map((v, i) => ({ value: v, label: () => T(STR.solO[i]) })), onChange: guard('sol', v => { st.sol = v; }) });
    ctl.k = Controls.stepper({ label: () => T(STR.k), min: 1, max: 8, value: st.k, onChange: guard('k', v => { st.k = v; }) });
    ctl.T = Controls.segmented({ label: () => T(STR.T), value: st.T, options: [0, 25, 50, 100].map(v => ({ value: v, label: () => v + ' °C' })), onChange: guard('T', v => { st.T = v; }) });
    ctl.acid = Controls.segmented({ label: () => T(STR.acid), value: st.acid, options: ['p', 'c', 'g'].map(v => ({ value: v, label: () => T(STR.acidO[v]) })), onChange: guard('acid', v => { st.acid = v; }) });
    ctl.pH = Controls.slider({ label: () => T(STR.pH), min: 0, max: 14, step: 0.1, value: st.pH, format: v => N(v, 1), onChange: guard('pH', v => { st.pH = Math.round(v * 10) / 10; }) });
    ctl.ep = Controls.slider({ label: () => T(STR.ep), min: 1, max: 12, step: 0.25, value: st.ep, format: v => N(v, 2), onChange: guard('ep', v => { st.ep = Math.round(v * 4) / 4; }) });
    ctl.cacid = Controls.segmented({ label: () => T(STR.cacid), value: st.cacid, options: ['h', 'a'].map(v => ({ value: v, label: () => T(STR.cacidO[v]) })), onChange: guard('cacid', v => { st.cacid = v; }) });
    ctl.v = Controls.slider({ label: () => T(STR.v), min: 0, max: 20, step: 0.5, value: st.v, format: v => N(v, 1), onChange: guard('v', v => { st.v = Math.round(v * 2) / 2; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { auto: ['sol', 'k', 'T'], spec: ['acid', 'pH'], ephor: ['ep'], cond: ['cacid', 'v'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { const show = VIS[M].includes(k) && !locked(k) && !(k === 'k' && st.sol === 'w'); ctl[k].el.style.display = show ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'auto') { const a = autoState(st.sol, st.k, st.T); see(`a:${st.sol}:${st.sol === 'w' ? 0 : st.k}:${st.T}`);
      const nat = Math.abs(a.pH - a.pOH) < 0.005 ? STR.neu : a.pH < a.pOH ? STR.sau : STR.bas;
      ro = T(STR.roA).replace('{T}', st.T).replace(/\{pkw\}/g, N(a.pkw, 2)).replace('{h}', sci(a.h)).replace('{oh}', sci(a.oh)).replace('{pH}', N(a.pH, 2)).replace('{pOH}', N(a.pOH, 2)).replace('{nat}', T(nat)); }
    else if (M === 'spec') { const A = ACIDS[st.acid], f = fractions(A.pk, st.pH); see(`s:${st.acid}:${Math.round(st.pH * 10)}`);
      for (let i = 0; i < f.length - 1; i++) if (f[i] > 0.4 && f[i + 1] > 0.4 && Math.abs(f[i] - f[i + 1]) <= 0.1) see(`x:${st.acid}:${i}`);
      ro = T(STR.roS).replace('{pH}', N(st.pH, 1)).replace('{list}', A.sp.map((s, i) => s + ' ' + N(f[i] * 100, 0) + ' %').join(' · '));
      if (A.z) ro += T(STR.roZ).replace('{z}', sgn(f.reduce((s, x, i) => s + x * A.z[i], 0))); }
    else if (M === 'ephor') { see(`e:${Math.round(st.ep * 100)}`); Object.keys(AMINO).forEach(aa => { if (Math.abs(charge(aa, st.ep)) < 0.02) see('still:' + aa); }); ro = T(STR.roE).replace('{pH}', N(st.ep, 2)).replace('{g}', sgn(charge('gly', st.ep))).replace('{a}', sgn(charge('asp', st.ep))).replace('{l}', sgn(charge('lys', st.ep))); }
    else { const c = condState(st.cacid, st.v); see(`c:${st.cacid}:${Math.round(st.v * 10)}`); ro = T(STR.roC).replace('{v}', N(st.v, 1)).replace('{k}', N(c.kap, 2)).replace('{pH}', N(c.pH, 2)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const axes = (x0, x1, y0, y1) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); };
    if (M === 'auto') {
      s.txt(170, 13, T(STR.tA), 9.5, 'middle', 'var(--muted)', 600);
      const a = autoState(st.sol, st.k, st.T), X = p => 30 + p / 14.94 * 280;
      s.el('line', { x1: X(0), y1: 70, x2: X(14.94), y2: 70, style: 'stroke:var(--muted)' });
      for (let p = 0; p <= 14; p++) { s.el('line', { x1: X(p), y1: 66, x2: X(p), y2: 74, style: 'stroke:var(--muted)' }); s.txt(X(p), 86, String(p), 8, 'middle', 'var(--muted)', 500); }
      s.el('rect', { x: X(0), y: 40, width: X(a.pkw) - X(0), height: 10, style: 'fill:none;stroke:var(--muted)' });
      s.txt(X(a.pkw), 36, 'pKw = ' + N(a.pkw, 2), 8.5, 'middle', 'var(--muted)', 600);
      if (st.hide) return;
      s.el('rect', { x: X(0), y: 40, width: X(a.pH) - X(0), height: 10, style: 'fill:#c0392b;opacity:.75' });
      s.el('rect', { x: X(a.pH), y: 40, width: X(a.pkw) - X(a.pH), height: 10, style: 'fill:#2e86c1;opacity:.75' });
      s.txt(X(a.pH / 2), 62, 'pH ' + N(a.pH, 2), 8.5, 'middle', '#c0392b', 700); s.txt(X(a.pH + a.pOH / 2), 62, 'pOH ' + N(a.pOH, 2), 8.5, 'middle', '#2e86c1', 700);
      s.el('line', { x1: X(a.pkw / 2), y1: 96, x2: X(a.pkw / 2), y2: 104, style: 'stroke:#2a8a3a;stroke-width:2' }); s.txt(X(a.pkw / 2), 116, T(STR.neu) + ' (pH ' + N(a.pkw / 2, 2) + ')', 8.5, 'middle', '#2a8a3a', 600);
      const c = uniColor(a.pH); s.el('rect', { x: 120, y: 128, width: 100, height: 22, rx: 4, style: `fill:rgb(${c.join(',')})` });
    } else if (M === 'spec' || M === 'ephor') {
      const X = p => 34 + p / 14 * 290;
      if (M === 'spec') {
        s.txt(170, 13, T(STR.tS), 9.5, 'middle', 'var(--muted)', 600); const Y = f => 132 - f * 108; axes(34, 324, 132, 22);
        [0, 50, 100].forEach(p => s.txt(30, Y(p / 100) + 3, p + ' %', 8, 'end', 'var(--muted)', 500));
        for (let p = 0; p <= 14; p += 2) s.txt(X(p), 144, String(p), 8, 'middle', 'var(--muted)', 500); s.txt(324, 156, 'pH', 8, 'end', 'var(--muted)', 600);
        const A = ACIDS[st.acid];
        A.sp.forEach((sp, i) => { let d = ''; for (let p = 0; p <= 14.001; p += 0.1) d += (p ? 'L' : 'M') + X(p).toFixed(1) + ',' + Y(fractions(A.pk, p)[i]).toFixed(1); s.el('path', { d, style: `fill:none;stroke:${SPC[i]};stroke-width:1.8` }); });
        A.sp.forEach((sp, i) => s.txt(40 + i * (A.sp.length === 4 ? 72 : 96), 166, '■ ' + sp, 7.5, 'start', SPC[i], 700));
        if (!st.hide) s.el('line', { x1: X(st.pH), y1: 132, x2: X(st.pH), y2: 22, style: 'stroke:var(--text);stroke-dasharray:3 3' });
      } else {
        s.txt(170, 13, T(STR.tE), 9.5, 'middle', 'var(--muted)', 600); const Y = z => 82 - z * 30; axes(34, 324, 142, 22);
        s.el('line', { x1: 34, y1: Y(0), x2: 324, y2: Y(0), style: 'stroke:var(--muted);stroke-dasharray:2 2' });
        [-2, -1, 0, 1, 2].forEach(z => s.txt(30, Y(z) + 3, (z > 0 ? '+' : z < 0 ? '−' : '') + Math.abs(z), 8, 'end', 'var(--muted)', 500));
        for (let p = 0; p <= 14; p += 2) s.txt(X(p), 154, String(p), 8, 'middle', 'var(--muted)', 500); s.txt(324, 166, 'pH', 8, 'end', 'var(--muted)', 600);
        Object.keys(AMINO).forEach((aa, i) => { let d = ''; for (let p = 0; p <= 14.001; p += 0.1) d += (p ? 'L' : 'M') + X(p).toFixed(1) + ',' + Y(charge(aa, p)).toFixed(1); const col = '#' + AMINO[aa].col.toString(16).padStart(6, '0');
          s.el('path', { d, style: `fill:none;stroke:${col};stroke-width:1.8` }); s.txt(250, 30 + i * 11, '■ ' + T(STR.am[aa]), 8, 'start', col, 700); });
        if (!st.hide) s.el('line', { x1: X(st.ep), y1: 142, x2: X(st.ep), y2: 22, style: 'stroke:var(--text);stroke-dasharray:3 3' });
      }
    } else {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600);
      const X = v => 40 + v / 20 * 284, Y = k => 142 - k / 4.5 * 120; axes(40, 324, 142, 20);
      [0, 1, 2, 3, 4].forEach(k => s.txt(36, Y(k) + 3, String(k), 8, 'end', 'var(--muted)', 500));
      for (let v = 0; v <= 20; v += 5) s.txt(X(v), 154, String(v), 8, 'middle', 'var(--muted)', 500); s.txt(324, 166, 'V / mL', 8, 'end', 'var(--muted)', 600);
      [['H₃O⁺', '#c0392b'], ['OH⁻', '#2e86c1'], ['Na⁺', '#8e7cc3'], [st.cacid === 'h' ? 'Cl⁻' : 'CH₃COO⁻', st.cacid === 'h' ? '#27ae60' : '#e08a2c']].forEach(([t, c], i) => s.txt(60 + i * 62, 30, '● ' + t, 8, 'start', c, 700));
      if (st.hide) return;
      for (let v = 0; v <= st.v + 1e-9; v += 0.5) { const c = condState(st.cacid, v); s.el('circle', { cx: X(v), cy: Y(c.kap), r: 2.2, style: 'fill:#a8731f' }); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'sol', 'k', 'T', 'acid', 'pH', 'ep', 'cacid', 'v'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { auto: [V(0, 0.55, 1.25), V(0, 0.22, 0)], spec: [V(0, 0.55, 1.0), V(0, 0.2, 0)], ephor: [V(0, 0.75, 0.75), V(0, 0.05, 0)], cond: [V(0.1, 0.6, 1.05), V(0, 0.2, 0)] };
function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.auto[0], target: CAM.auto[1], fov: 34, minDistance: 0.4, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45 });
  const { scene, camera, controls } = bench;
  const G = { auto: new THREE.Group(), spec: new THREE.Group(), ephor: new THREE.Group(), cond: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const beaker = (r, h) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true), glass)); const b = new THREE.Mesh(new THREE.CircleGeometry(r, 40), glass); b.rotation.x = -Math.PI / 2; b.position.y = -h / 2; g.add(b); g.position.y = h / 2; return g; };
  /* auto */
  const bA = beaker(0.13, 0.3); bA.position.x = -0.32; G.auto.add(bA);
  const liqA = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.22, 40), new THREE.MeshStandardMaterial({ color: 0x88cc66, transparent: true, opacity: 0.8 })); liqA.position.set(-0.32, 0.112, 0); G.auto.add(liqA);
  const UH = 0.026; const towH = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 24), new THREE.MeshStandardMaterial({ color: 0xc0392b })), towO = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 24), new THREE.MeshStandardMaterial({ color: 0x2e86c1 }));
  towH.position.x = 0.1; towO.position.x = 0.32; G.auto.add(towH, towO);
  const rings = new THREE.Group(); G.auto.add(rings);
  const lH = bench.label(V(0.1, 0, 0), { offset: V(0, 0.03, 0) }), lO = bench.label(V(0.32, 0, 0), { offset: V(0, 0.03, 0) }), lB = bench.label(V(-0.32, 0.3, 0), { offset: V(0, 0.05, 0) });
  /* spec */
  const bS = beaker(0.2, 0.36); G.spec.add(bS);
  const NS = 120, rS = seeded(11), sPos = [...Array(NS)].map(() => { const a = rS() * 2 * Math.PI, r = Math.sqrt(rS()) * 0.18; return V(r * Math.cos(a), 0.03 + rS() * 0.27, r * Math.sin(a)); });
  const sMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 12, 8), new THREE.MeshStandardMaterial({ color: 0xffffff }), NS); sMesh.frustumCulled = false; G.spec.add(sMesh);
  sPos.forEach((p, i) => sMesh.setMatrixAt(i, new THREE.Matrix4().setPosition(p)));
  const lS = bench.label(V(0, 0.36, 0), { offset: V(0, 0.06, 0) });
  /* ephor */
  const gel = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.02, 0.36), new THREE.MeshStandardMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.85 })); gel.position.y = 0.01; G.ephor.add(gel);
  const elM = (c) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.4, roughness: 0.4 });
  const eL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.38), elM(0x2e4a7a)), eR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.04, 0.38), elM(0xb03a2e)); eL.position.set(-0.53, 0.02, 0); eR.position.set(0.53, 0.02, 0); G.ephor.add(eL, eR);
  const lMinus = bench.label(V(-0.53, 0.04, 0), { offset: V(0, 0.05, 0) }), lPlus = bench.label(V(0.53, 0.04, 0), { offset: V(0, 0.05, 0) }); const poles = () => { lMinus.text = '− (' + T(L3('Kathode', '阴极', 'cathode')) + ')'; lPlus.text = '+ (' + T(L3('Anode', '阳极', 'anode')) + ')'; }; poles();
  const wells = new THREE.Group(); G.ephor.add(wells);
  const bands = {}, bandL = {};
  Object.keys(AMINO).forEach((aa, i) => { const z = -0.11 + i * 0.11; const w = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.022, 0.07), new THREE.MeshStandardMaterial({ color: 0x9aa4ad })); w.position.set(0, 0.012, z); wells.add(w);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, 0.07), new THREE.MeshStandardMaterial({ color: AMINO[aa].col, emissive: AMINO[aa].col, emissiveIntensity: 0.25 })); b.position.set(0, 0.026, z); G.ephor.add(b); bands[aa] = b;
    bandL[aa] = bench.label(b.position, { offset: V(0, 0.04, 0) }); });
  /* cond */
  const bC = beaker(0.2, 0.34); G.cond.add(bC);
  const liqC = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.26, 40), new THREE.MeshStandardMaterial({ color: 0xcfe3f0, transparent: true, opacity: 0.35, depthWrite: false })); liqC.position.y = 0.132; G.cond.add(liqC);
  const plateM = new THREE.MeshStandardMaterial({ color: 0x555b62, metalness: 0.6, roughness: 0.3 });
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.12, 0.08), plateM), p2 = p1.clone(); p1.position.set(-0.05, 0.12, 0); p2.position.set(0.05, 0.12, 0); G.cond.add(p1, p2);
  [-0.05, 0.05].forEach(x => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.2, 8), plateM); w.position.set(x, 0.28, 0); G.cond.add(w); });
  const meter = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.08), new THREE.MeshStandardMaterial({ color: 0x3a4048 })); meter.position.set(0.45, 0.07, 0); G.cond.add(meter);
  const lMeter = bench.label(V(0.45, 0.14, 0), { offset: V(0, 0.04, 0) });
  const ION = { H: [0xc0392b, 'H₃O⁺'], OH: [0x2e86c1, 'OH⁻'], Na: [0x8e7cc3, 'Na⁺'], an: [0x27ae60, 'Cl⁻'] };
  const MAXI = 90, ionMesh = {}, ionPos = {}, rI = seeded(5);
  Object.keys(ION).forEach(k => { const m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 10, 8), new THREE.MeshStandardMaterial({ color: ION[k][0] }), MAXI); m.frustumCulled = false; m.count = 0; G.cond.add(m); ionMesh[k] = m;
    ionPos[k] = [...Array(MAXI)].map(() => { const a = rI() * 2 * Math.PI, r = Math.sqrt(rI()) * 0.18; return { p: V(r * Math.cos(a), 0.02 + rI() * 0.24, r * Math.sin(a)), ph: rI() * 6.28 }; }); });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    poles(); [lH, lO, lB].forEach(l => l.show(M === 'auto' && !st.hide)); lS.show(M === 'spec' && !st.hide); [lMinus, lPlus].forEach(l => l.show(M === 'ephor')); Object.values(bandL).forEach(l => l.show(M === 'ephor' && !st.hide)); lMeter.show(M === 'cond' && !st.hide);
    const key = JSON.stringify([M, st.sol, st.k, st.T, st.acid, st.pH, st.ep, st.cacid, st.v, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'auto') {
      const a = autoState(st.sol, st.k, st.T), hH = (Math.log10(a.h) + 15) * UH, hO = (Math.log10(a.oh) + 15) * UH;
      towH.visible = towO.visible = rings.visible = !st.hide;
      towH.scale.y = hH; towH.position.y = hH / 2; towO.scale.y = hO; towO.position.y = hO / 2;
      rings.clear(); const rm = new THREE.MeshBasicMaterial({ color: 0xffffff });
      [[0.1, hH], [0.32, hO]].forEach(([x, h]) => { for (let i = 1; i * UH < h - 1e-6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.0025, 6, 24), rm); r.rotation.x = Math.PI / 2; r.position.set(x, i * UH, 0); rings.add(r); } });
      lH.retarget(V(0.1, hH, 0)); lO.retarget(V(0.32, hO, 0)); lH.text = 'H₃O⁺: ' + sci(a.h); lO.text = 'OH⁻: ' + sci(a.oh);
      const c = st.hide ? [200, 200, 200] : uniColor(a.pH); liqA.material.color.set(`rgb(${c.join(',')})`); lB.text = 'pH ' + N(a.pH, 2);
    } else if (M === 'spec') {
      const A = ACIDS[st.acid], f = fractions(A.pk, st.pH), cols = SPC.map(c => new THREE.Color(c)); let acc = 0, j = 0; const cut = f.map(x => (acc += x) * NS);
      for (let i = 0; i < NS; i++) { while (j < cut.length - 1 && i + 0.5 > cut[j]) j++; sMesh.setColorAt(i, st.hide ? new THREE.Color(0xbbbbbb) : cols[j]); }
      sMesh.instanceColor.needsUpdate = true;
      const dom = f.indexOf(Math.max(...f)); lS.text = A.sp[dom] + ' ' + N(f[dom] * 100, 0) + ' %';
    } else if (M === 'ephor') {
      Object.keys(AMINO).forEach(aa => { const z = charge(aa, st.ep), x = st.hide ? 0 : -z * 0.24; bands[aa].position.x = x; bandL[aa].retarget(bands[aa].position.clone()); bandL[aa].text = T(STR.am[aa]) + ' (' + sgn(z) + ')'; });
    } else {
      const c = condState(st.cacid, st.v), S = 3000, cnt = { H: c.h, OH: c.oh, Na: c.Na, an: c.an };
      ionMesh.an.material.color.setHex(st.cacid === 'h' ? 0x27ae60 : 0xe08a2c);
      Object.keys(cnt).forEach(k => { ionMesh[k].count = st.hide ? 0 : Math.min(MAXI, Math.round(cnt[k] * S)); });
      lMeter.text = st.hide ? '? mS/cm' : N(c.kap, 2) + ' mS/cm';
      liqC.scale.y = (0.26 * (100 + st.v) / 120) / 0.26; liqC.position.y = 0.002 + 0.13 * (100 + st.v) / 120;
    }
  }
  const m4 = new THREE.Matrix4(); let t = 0;
  bench.onFrame(dt => { t += dt || 0.016;
    if (G.cond.visible) Object.keys(ionMesh).forEach(k => { const m = ionMesh[k]; for (let i = 0; i < m.count; i++) { const o = ionPos[k][i]; m4.setPosition(o.p.x + 0.006 * Math.sin(t * 2 + o.ph), o.p.y + 0.006 * Math.cos(t * 1.7 + o.ph), o.p.z + 0.006 * Math.sin(t * 1.3 + 2 * o.ph)); m.setMatrixAt(i, m4); } m.instanceMatrix.needsUpdate = true; });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.protol3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
