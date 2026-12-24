/* Säuren und Basen – Salzlösungen, Ostwaldsches Verdünnungsgesetz, Phenolphthalein, saurer Regen (ES module).
   mode 'salz': 0.1 mol/L solutions of NaCl, NH₄Cl (pKs 9.25), CH₃COONa (pKb 9.25 from pKs 4.75 of acetic acid) and Na₂CO₃
       (pKb 3.67 from pKs 10.33 of HCO₃⁻); pH from the exact quadratic x²/(c − x) = K. Beaker coloured like universal indicator.
   mode 'ostwald': acetic acid (Ks = 1.8·10⁻⁵) or hydrochloric acid ('stark'), c = 10^lc mol/L, lc = −4 … 0 (step 0.5).
       Degree of protolysis α from α²c/(1 − α) = Ks; pH = −lg(α·c) (strong acid: α = 1; water's own ions neglected).
   mode 'php': phenolphthalein; share of the pink form f = 1/(1 + 10^(9.4 − pH)), pH = 6 … 12 (step 0.2). 3D: the molecule in
       its colourless lactone form (sp³ centre) or pink quinoid form (sp² centre, conjugated) – whichever form dominates.
   mode 'regen': H₃O⁺ from strong acids (H₂SO₄, HNO₃) in rain s = 0 … 40 µmol/L (step 2) plus CO₂ of the air: [H₃O⁺] = s/2 + √(s²/4 + K),
       K = 5.9·10⁻¹² mol²/L² (gives pH 5.6 for clean rain). Lake on granite: pH like the rain; on limestone: pH 7.8 (CaCO₃
       neutralises). Fish shown: lake pH ≥ 5.5: three, 5 … 5.5: one, below 5: none.
   apply(cfg) keys: mode, salt, lc, stark, ph, s, boden, hide, reset, locked
   seen: 's:<salt>' · 'o:<lc>:<stark 0/1>' · 'p:<ph>' · 'r:<s>:<boden>'
   Registers window.Sims.salz3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sg = (x, d) => (x < -0.5 * Math.pow(10, -d) ? '−' : '') + N(Math.abs(x), d);
const STR = {
  salt: L3('Salz (0,1 mol/L)', '盐（0.1 mol/L）', 'Salt (0.1 mol/L)'),
  lc: L3('Konzentration c (Zehnerpotenz, mol/L)', '浓度 c（10 的幂次，mol/L）', 'Concentration c (power of ten, mol/L)'), stark: L3('starke Säure (Salzsäure) statt Essigsäure', '用强酸（盐酸）代替醋酸', 'strong acid (hydrochloric acid) instead of acetic acid'),
  ph: L3('pH-Wert der Lösung', '溶液的 pH 值', 'pH of the solution'), s: L3('H₃O⁺ aus Schwefel- und Salpetersäure im Regen (µmol/L)', '雨水中来自硫酸和硝酸的 H₃O⁺（µmol/L）', 'H₃O⁺ from sulfuric and nitric acid in the rain (µmol/L)'),
  boden: L3('Gestein am See', '湖边的岩石', 'Rock at the lake'), bodenO: { granit: L3('Granit', '花岗岩', 'granite'), kalk: L3('Kalkstein', '石灰岩', 'limestone') },
  roS: L3('{n}: {r} · pH = {p} – die Lösung ist {k}', '{n}：{r} · pH = {p} —— 溶液呈{k}', '{n}: {r} · pH = {p} – the solution is {k}'),
  sauer: L3('sauer', '酸性', 'acidic'), neutral: L3('neutral', '中性', 'neutral'), basisch: L3('basisch', '碱性', 'basic'),
  rNa: L3('keines der Ionen reagiert mit Wasser', '没有离子与水反应', 'none of the ions reacts with water'),
  rNH: L3('NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺', 'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺'),
  rAc: L3('CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻', 'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻'),
  rCO: L3('CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻', 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻', 'CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻'),
  roO: L3('{a}, c = {c} mol/L · Protolysegrad α = {al} % · pH = {p}', '{a}，c = {c} mol/L · 质子转移度 α = {al} % · pH = {p}', '{a}, c = {c} mol/L · degree of protolysis α = {al} % · pH = {p}'),
  hac: L3('Essigsäure', '醋酸', 'acetic acid'), hcl: L3('Salzsäure', '盐酸', 'hydrochloric acid'),
  roP: L3('pH {p} · Anteil der rosa Form {f} % · {k}', 'pH {p} · 粉红色形式的比例 {f} % · {k}', 'pH {p} · share of the pink form {f} % · {k}'),
  farblos: L3('Lösung farblos', '溶液无色', 'solution colourless'), rosa: L3('Lösung rosa', '溶液呈粉红色', 'solution pink'), pink: L3('Lösung kräftig pink', '溶液呈深粉红色', 'solution strongly pink'),
  roR: L3('Regen: pH {r} · See auf {b}: pH {l} · {f}', '雨水：pH {r} · {b}旁的湖：pH {l} · {f}', 'rain: pH {r} · lake on {b}: pH {l} · {f}'),
  f3: L3('Fische gedeihen', '鱼类生长良好', 'fish thrive'), f1: L3('nur noch wenige Fische vermehren sich', '只有少数鱼还能繁殖', 'only a few fish still reproduce'), f0: L3('keine Fische mehr – der See ist versauert', '不再有鱼——湖泊已酸化', 'no fish any more – the lake has acidified'),
  tS: L3('pH-Skala', 'pH 标尺', 'pH scale'), tO: L3('Protolysegrad und Verdünnung', '质子转移度与稀释', 'Degree of protolysis and dilution'), tP: L3('Anteil der rosa Form', '粉红色形式的比例', 'Share of the pink form'), tR: L3('pH von Regen und See', '雨水与湖水的 pH', 'pH of rain and lake'),
  sauerB: L3('sauer', '酸性', 'acidic'), basB: L3('basisch', '碱性', 'basic'), rain: L3('Regen', '雨水', 'rain'), lake: L3('See', '湖', 'lake'), clean: L3('sauberer Regen 5,6', '洁净雨水 5.6', 'clean rain 5.6'),
  modell: L3('3D-Modell', '3D 模型', '3D model'), lacton: L3('Lacton-Form (farblos)', '内酯式（无色）', 'lactone form (colourless)'), chinoid: L3('chinoide Form (rosa)', '醌式（粉红色）', 'quinoid form (pink)'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const SALTS = { NaCl: { n: 'NaCl', K: 0, b: 0, r: 'rNa', ions: ['Na⁺', 'Cl⁻'] }, NH4Cl: { n: 'NH₄Cl', K: 5.62e-10, b: -1, r: 'rNH', ions: ['NH₄⁺', 'Cl⁻'] }, NaAc: { n: 'CH₃COONa', K: 5.62e-10, b: 1, r: 'rAc', ions: ['Na⁺', 'CH₃COO⁻'] }, Na2CO3: { n: 'Na₂CO₃', K: 2.14e-4, b: 1, r: 'rCO', ions: ['Na⁺', 'CO₃²⁻'] } };
/* ---------- models ---------- */
export function saltPH(key) { const S = SALTS[key], c = 0.1; if (!S.K) return 7; const x = (-S.K + Math.sqrt(S.K * S.K + 4 * S.K * c)) / 2, p = -Math.log10(x); return S.b < 0 ? p : 14 - p; }
const KS = 1.8e-5;
export function alpha(lc, strong) { if (strong) return 1; const c = Math.pow(10, lc), q = KS / c; return (-q + Math.sqrt(q * q + 4 * q)) / 2; }
export const acidPH = (lc, strong) => -Math.log10(alpha(lc, strong) * Math.pow(10, lc));
export const pinkShare = ph => 1 / (1 + Math.pow(10, 9.4 - ph));
export const rainPH = s => { const S = s * 1e-6 / 2, K = 5.9e-12; return -Math.log10(S + Math.sqrt(S * S + K)); };
export const lakePH = (s, boden) => boden === 'kalk' ? 7.8 : rainPH(s);
const fishN = ph => ph >= 5.5 ? 3 : ph >= 5 ? 1 : 0;
const UI = [[1, [0.85, 0.1, 0.1]], [4, [0.95, 0.3, 0.1]], [5, [0.98, 0.6, 0.1]], [6, [0.95, 0.85, 0.15]], [7, [0.3, 0.7, 0.25]], [8, [0.15, 0.6, 0.55]], [9, [0.2, 0.35, 0.8]], [10, [0.3, 0.2, 0.7]], [12, [0.45, 0.15, 0.6]]];
export function uiColor(ph) { let i = 0; while (i < UI.length - 2 && ph > UI[i + 1][0]) i++; const [p0, c0] = UI[i], [p1, c1] = UI[i + 1], u = Math.max(0, Math.min(1, (ph - p0) / (p1 - p0))); return c0.map((v, k) => v + (c1[k] - v) * u); }
const hex = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const kind = ph => ph < 6.95 ? 'sauer' : ph > 7.05 ? 'basisch' : 'neutral';
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '−': '⁻' };
const p10 = e => '10' + sg(e, 0).split('').map(ch => SUP[ch] || ch).join('');
const cStr = lc => { const c = Math.pow(10, lc); if (c >= 0.099) return N(c, c >= 0.999 ? 0 : c >= 0.3 ? 2 : 1); const e = Math.floor(lc + 1e-9), mt = c / Math.pow(10, e); return Math.abs(mt - 1) < 1e-6 ? p10(e) : N(mt, 2) + ' · ' + p10(e); };

function makeFlat(init) {
  const st = Object.assign({ mode: 'salz', salt: 'NaCl', lc: -1, stark: false, ph: 7, s: 0, boden: 'granit', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.salt = Controls.segmented({ label: () => T(STR.salt), value: st.salt, options: Object.keys(SALTS).map(v => ({ value: v, label: () => SALTS[v].n })), onChange: guard('salt', v => { st.salt = v; }) });
    ctl.lc = sl('lc', -4, 0, 0.5, v => sg(v, 1)); ctl.stark = Controls.toggle({ label: () => T(STR.stark), value: st.stark, onChange: guard('stark', v => { st.stark = !!v; }) });
    ctl.ph = sl('ph', 6, 12, 0.2, v => N(v, 1)); ctl.s = sl('s', 0, 40, 2, v => N(v, 0));
    ctl.boden = Controls.segmented({ label: () => T(STR.boden), value: st.boden, options: ['granit', 'kalk'].map(v => ({ value: v, label: () => T(STR.bodenO[v]) })), onChange: guard('boden', v => { st.boden = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ salz: ['salt'], ostwald: ['lc', 'stark'], php: ['ph'], regen: ['s', 'boden'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'salz') { see('s:' + st.salt); const S = SALTS[st.salt], p = saltPH(st.salt);
      ro = T(STR.roS).replace('{n}', S.n).replace('{r}', T(STR[S.r])).replace('{p}', N(p, 1)).replace('{k}', T(STR[kind(p)])); }
    else if (M === 'ostwald') { see(`o:${st.lc}:${st.stark ? 1 : 0}`); const a = alpha(st.lc, st.stark);
      ro = T(STR.roO).replace('{a}', T(st.stark ? STR.hcl : STR.hac)).replace('{c}', cStr(st.lc)).replace('{al}', N(a * 100, a < 0.1 ? 1 : 0)).replace('{p}', N(acidPH(st.lc, st.stark), 2)); }
    else if (M === 'php') { see('p:' + st.ph); const f = pinkShare(st.ph);
      ro = T(STR.roP).replace('{p}', N(st.ph, 1)).replace('{f}', N(f * 100, 0)).replace('{k}', T(f < 0.08 ? STR.farblos : f < 0.85 ? STR.rosa : STR.pink)) + ' · ' + T(STR.modell) + ': ' + T(f >= 0.5 ? STR.chinoid : STR.lacton); }
    else { see(`r:${st.s}:${st.boden}`); const r = rainPH(st.s), l = lakePH(st.s, st.boden), n = fishN(l);
      ro = T(STR.roR).replace('{r}', N(r, 2)).replace('{b}', T(STR.bodenO[st.boden])).replace('{l}', N(l, 2)).replace('{f}', T(n === 3 ? STR.f3 : n === 1 ? STR.f1 : STR.f0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => { if (pts.length > 1) s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style }); };
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const scale = (y0, p0, p1) => { const X = p => 30 + (p - p0) / (p1 - p0) * 280; for (let p = p0; p < p1; p += 0.1) s.el('rect', { x: X(p), y: y0, width: 280 / (p1 - p0) * 0.1 + 0.5, height: 12, style: 'fill:' + hex(uiColor(p)) }); for (let p = Math.ceil(p0); p <= p1; p++) tx(X(p), y0 + 22, N(p, 0), 7); return X; };
    if (M === 'salz') {
      title('tS'); const X = scale(70, 1, 13); tx(X(3), 60, T(STR.sauerB), 7.5); tx(X(11), 60, T(STR.basB), 7.5); line(X(7), 64, X(7), 86, 'stroke:var(--text);stroke-width:0.6;stroke-dasharray:2 2');
      if (!st.hide) Object.keys(SALTS).forEach((k, i) => { const p = saltPH(k), on = k === st.salt; s.el('circle', { cx: X(p), cy: 112 + (on ? 0 : 0), r: on ? 5 : 3, style: `fill:${on ? '#c0392b' : 'var(--muted)'}` }); tx(X(p), 126 + (i % 2) * 11, SALTS[k].n, 7.5, 'middle', on ? '#c0392b' : 'var(--muted)', on ? 700 : 500); });
    } else if (M === 'ostwald') {
      title('tO'); const X = lc => 40 + (lc + 4) * 65, Y = a => 150 - a * 115; line(40, 150, 310, 150, 'stroke:var(--muted);stroke-width:0.6'); line(40, 150, 40, 30, 'stroke:var(--muted);stroke-width:0.6');
      [-4, -3, -2, -1, 0].forEach(l => tx(X(l), 160, p10(l), 7)); [0, 50, 100].forEach(p => tx(36, Y(p / 100) + 3, N(p, 0) + ' %', 7, 'end'));
      if (!st.hide) { const a = []; for (let l = -4; l <= 0.001; l += 0.05) a.push([X(l), Y(alpha(l, false))]); path(a, 'stroke:#d0632c;stroke-width:2'); line(X(-4), Y(1), X(0), Y(1), 'stroke:#2f6fae;stroke-width:1.2;stroke-dasharray:4 2');
        tx(X(-0.3), Y(alpha(-0.3, false)) - 6, T(STR.hac), 7.5, 'end', '#d0632c', 600); tx(X(0), Y(1) - 4, T(STR.hcl), 7.5, 'end', '#2f6fae', 600);
        s.el('circle', { cx: X(st.lc), cy: Y(alpha(st.lc, st.stark)), r: 3.5, style: 'fill:#c0392b' }); }
    } else if (M === 'php') {
      title('tP'); const X = p => 40 + (p - 6) * 45, Y = f => 150 - f * 115; line(40, 150, 310, 150, 'stroke:var(--muted);stroke-width:0.6'); line(40, 150, 40, 30, 'stroke:var(--muted);stroke-width:0.6');
      for (let p = 6; p <= 12; p++) tx(X(p), 160, N(p, 0), 7); [0, 50, 100].forEach(q => tx(36, Y(q / 100) + 3, N(q, 0) + ' %', 7, 'end'));
      if (!st.hide) { const a = []; for (let p = 6; p <= 12.001; p += 0.05) a.push([X(p), Y(pinkShare(p))]); path(a, 'stroke:#d6338a;stroke-width:2'); s.el('circle', { cx: X(st.ph), cy: Y(pinkShare(st.ph)), r: 3.5, style: 'fill:#c0392b' }); }
    } else {
      title('tR'); const X = scale(70, 3, 9); line(X(5.6), 64, X(5.6), 86, 'stroke:var(--text);stroke-width:0.6;stroke-dasharray:2 2'); tx(X(5.6), 58, T(STR.clean), 7);
      if (!st.hide) { const r = rainPH(st.s), l = lakePH(st.s, st.boden); s.el('circle', { cx: X(r), cy: 112, r: 4.5, style: 'fill:#2f6fae' }); tx(X(r), 126, T(STR.rain), 7.5, 'middle', '#2f6fae', 600);
        s.el('circle', { cx: X(l), cy: 140, r: 4.5, style: 'fill:#2f8f5b' }); tx(X(l), 154, T(STR.lake), 7.5, 'middle', '#2f8f5b', 600); line(X(5), 132, X(5), 148, 'stroke:#c0392b;stroke-width:0.8'); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'salt', 'lc', 'stark', 'ph', 's', 'boden'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { salz: [V(0, 0.6, 1.05), V(0, 0.22, 0)], ostwald: [V(0, 0.65, 1.15), V(0, 0.25, 0)], php: [V(0.05, 0.5, 1.6), V(0.05, 0.36, 0)], regen: [V(0.2, 0.9, 1.3), V(0, 0.25, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.salz[0], target: CAM.salz[1], fov: 38, minDistance: 0.5, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.45 }, o));
  const lb = [0, 1, 2, 3, 4].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const ball = (p, r, color, parent = dyn) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(color)); m.position.copy(p); parent.add(m); return m; };
  const stick = (a, b, r, color, parent = dyn) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), mat(color)); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); parent.add(m); return m; };
  const beaker = (h, color, opacity = 0.8, x = 0) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.38, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); g.position.set(x, 0.19, 0); dyn.add(g);
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.143, 0.137, h, 40), new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity, roughness: 0.1, depthWrite: false })); l.position.set(x, h / 2 + 0.005, 0); dyn.add(l); return l; };
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let mode0 = '', k0 = '';
  function ring(center, n, u, r, color, parent) { const v = n.clone().cross(u).normalize(), pts = []; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; pts.push(center.clone().add(u.clone().multiplyScalar(r * Math.cos(a))).add(v.clone().multiplyScalar(r * Math.sin(a)))); }
    pts.forEach((p, i) => { ball(p, 0.016, color, parent); stick(p, pts[(i + 1) % 6], 0.006, 0x9a9a9a, parent); }); return pts; }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.salt, st.lc, st.stark, st.ph, st.s, st.boden, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'salz') {
      const p = saltPH(st.salt), c = st.hide ? [0.85, 0.85, 0.85] : uiColor(p); beaker(0.27, new THREE.Color(...c), 0.75);
      const S = SALTS[st.salt], R = rng(7); for (let i = 0; i < 14; i++) { const a = R() * 6.28, r = 0.11 * Math.sqrt(R()), y = 0.04 + R() * 0.2; ball(V(r * Math.cos(a), y, r * Math.sin(a)), 0.016, i % 2 ? 0x2f6fae : 0xd0632c); }
      label(0, V(-0.25, 0.3, 0), S.ions[0]); label(1, V(0.25, 0.3, 0), S.ions[1]); label(2, V(0, 0.45, 0), S.n + ' · 0,1 mol/L'.replace(',', I18N.lang === 'de' ? ',' : '.'));
      if (!st.hide) label(3, V(0, 0.03, 0.2), 'pH ' + N(p, 1));
    } else if (M === 'ostwald') {
      const h = 0.07 + 0.05 * (-st.lc), a = alpha(st.lc, st.stark), n = 40, k = st.hide ? 0 : Math.round(a * n); beaker(Math.min(0.36, h), new THREE.Color(0.92, 0.95, 0.98), 0.35);
      const R = rng(11); for (let i = 0; i < n; i++) { const ang = R() * 6.28, r = 0.11 * Math.sqrt(R()), y = 0.03 + R() * (Math.min(0.36, h) - 0.05), p = V(r * Math.cos(ang), y, r * Math.sin(ang));
        if (i < k) { ball(p, 0.013, 0xd0632c); ball(p.clone().add(V(0.035, 0.01, 0)), 0.01, 0xe8e8e8); } else { ball(p, 0.013, 0x7f8c8d); ball(p.clone().add(V(0.017, 0, 0)), 0.008, 0xe8e8e8); } }
      label(0, V(0, Math.min(0.36, h) + 0.08, 0), (st.stark ? 'HCl' : 'CH₃COOH') + ' · c = ' + cStr(st.lc) + ' mol/L');
      if (!st.hide) label(1, V(0.25, 0.1, 0), 'α = ' + N(a * 100, a < 0.1 ? 1 : 0) + ' %');
    } else if (M === 'php') {
      const f = pinkShare(st.ph), pinkF = st.hide ? false : f >= 0.5, Y0 = 0.36, c0 = V(-0.1, Y0, 0), grp = new THREE.Group(); dyn.add(grp);
      const cuv = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.1), new THREE.MeshPhysicalMaterial({ color: st.hide ? 0xeeeeee : new THREE.Color(1, 1 - 0.75 * f, 1 - 0.45 * f), transparent: true, opacity: 0.35 + 0.5 * (st.hide ? 0 : f), roughness: 0.1, depthWrite: false })); cuv.position.set(0.32, 0.11, 0); dyn.add(cuv);
      ball(c0, 0.022, 0x333333, grp);
      if (st.hide) grp.visible = false;
      else if (!pinkF) { const dirs = [V(0, 1, 0), V(0.94, -0.33, 0), V(-0.47, -0.33, 0.82), V(-0.47, -0.33, -0.82)];
        [0, 1, 2].forEach(i => { const d = dirs[i], cc = c0.clone().add(d.clone().multiplyScalar(0.17)); stick(c0, c0.clone().add(d.clone().multiplyScalar(0.1)), 0.007, 0x9a9a9a, grp);
          const u = d.clone().cross(V(0.3, 0.5, 0.8)).normalize(); const pts = ring(cc, u.clone().cross(d).normalize(), d.clone(), 0.07, 0x555555, grp);
          if (i < 2) { const o = cc.clone().add(d.clone().multiplyScalar(0.13)); stick(cc.clone().add(d.clone().multiplyScalar(0.07)), o, 0.006, 0x9a9a9a, grp); ball(o, 0.02, 0xd0312c, grp); label(i, o.clone().add(V(0, 0.04, 0)), 'OH'); } });
        const o = c0.clone().add(dirs[3].clone().multiplyScalar(0.1)); stick(c0, o, 0.007, 0x9a9a9a, grp); ball(o, 0.02, 0xd0312c, grp); label(2, o.clone().add(V(0, -0.05, 0)), 'O');
      }
      else { const dirs = [V(0, 1, 0), V(0.87, -0.5, 0), V(-0.87, -0.5, 0)];
        dirs.forEach((d, i) => { const cc = c0.clone().add(d.clone().multiplyScalar(0.17)); stick(c0, c0.clone().add(d.clone().multiplyScalar(0.1)), 0.008, i < 2 ? 0xd6338a : 0x9a9a9a, grp);
          const n = i < 2 ? V(0, 0, 1) : d.clone().cross(V(0, 0, 1)).normalize(); ring(cc, n, d.clone(), 0.07, i < 2 ? 0xd6338a : 0x555555, grp);
          if (i < 2) { const o = cc.clone().add(d.clone().multiplyScalar(0.13)); stick(cc.clone().add(d.clone().multiplyScalar(0.07)), o, 0.006, 0xd6338a, grp); ball(o, 0.02, 0xd0312c, grp); label(i, o.clone().add(V(0, 0.04, 0)), 'O⁻'); }
          else label(2, cc.clone().add(V(0, -0.1, 0)), 'COO⁻'); });
        const disc = new THREE.Mesh(new THREE.CircleGeometry(0.33, 40), new THREE.MeshBasicMaterial({ color: 0xd6338a, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })); disc.position.copy(c0); grp.add(disc);
      }
      if (!st.hide) label(4, V(0.32, 0.27, 0), 'pH ' + N(st.ph, 1));
    } else {
      const r = rainPH(st.s), l = lakePH(st.s, st.boden), lc = st.hide ? [0.6, 0.7, 0.8] : uiColor(l);
      const ground = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.7), mat(st.boden === 'kalk' ? 0xe6e1d3 : 0x8d8a86)); ground.position.y = 0.04; dyn.add(ground);
      const R = rng(5); for (let i = 0; i < 9; i++) { const rk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.04 + 0.03 * R()), mat(st.boden === 'kalk' ? 0xf1ede2 : 0x6f6b67)); rk.position.set(-0.5 + R() * 1.0, 0.09, (R() < 0.5 ? -0.3 : 0.3)); dyn.add(rk); }
      const lake = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 40), new THREE.MeshPhysicalMaterial({ color: new THREE.Color(...lc), transparent: true, opacity: 0.85, roughness: 0.1 })); lake.scale.set(1.3, 1, 0.7); lake.position.y = 0.085; dyn.add(lake);
      const cloud = new THREE.Group(); dyn.add(cloud); const gc = st.hide ? 0xcccccc : new THREE.Color().setHSL(0, 0, 0.85 - 0.01 * st.s);
      [[-0.12, 0], [0, 0.03], [0.12, 0], [0.05, -0.02], [-0.05, -0.02]].forEach(([x, y]) => ball(V(x, 0.62 + y, 0), 0.08, gc, cloud));
      for (let i = 0; i < 18; i++) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.04, 6), mat(0x6fa8dc)); d.position.set(-0.18 + R() * 0.36, 0.2 + R() * 0.35, -0.05 + R() * 0.1); dyn.add(d); }
      const nf = st.hide ? 0 : fishN(l); for (let i = 0; i < nf; i++) { const fg = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), mat(0xe39b3a)); b.scale.set(1.6, 0.8, 0.6); fg.add(b); const t = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.035, 8), mat(0xe39b3a)); t.rotation.z = Math.PI / 2; t.position.x = -0.06; fg.add(t); fg.position.set(-0.15 + i * 0.15, 0.115, 0.05 - 0.05 * i); fg.rotation.y = 0.5 * i; dyn.add(fg); }
      label(0, V(0, 0.82, 0), (st.hide ? '' : 'pH ' + N(r, 2) + ' · ') + 'H₃O⁺ (' + T(L3('Säure', '酸', 'acid')) + ') ' + N(st.s, 0) + ' µmol/L'); if (!st.hide) label(1, V(0.32, 0.12, 0.2), T(STR.lake) + ' pH ' + N(l, 2));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.salz3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
