/* Analysis im Raum – Raumkurven, Gradient, Doppelintegral, Vektorfelder (ES module).
   Coordinates: x → world +x, y → world −z, z → world up.
   mode 'curve': helix r(t) = (cos t, sin t, c·t) or conical spiral r(t) = (t/4π · cos t, t/4π · sin t, c·t), t = 0 … 720° (step 15°),
       c = 0.05 … 0.3. Helix: |r'(t)| = √(1 + c²) constant, arc length s = t·√(1 + c²), pitch 2πc. Velocity arrow r'(t) (toggle).
   mode 'grad': surfaces 'hill' z = 2·e^(−(x² + y²)/2) and 'ell' z = (x² + 4y²)/4 over −2 … 2; point P (step 0.5), direction
       u = (cos φ, sin φ), φ = 0 … 345° (step 15°). Directional derivative D_u f = ∇f · u. Gradient arrow (toggle).
   mode 'dint': volume under 'dome' z = 4 − x² − y² over [0, 1]² (exact 10/3) or 'bil' z = 1 + x·y over [0, 2]² (exact 8),
       n × n columns, height f(midpoint) (n = 1, 2, 4, 8, 16). Slice at x = xs (toggle): A(x) = ∫ f(x, y) dy
       (dome: 11/3 − x², bil: 2 + 2x).
   mode 'vfield': vector fields 'rot' (−y, x, 0), 'src' (x, y, z), 'grad' = ∇(2e^(−(x²+y²)/2)) (in the plane z = 0) and
       'helix' (−y, x, 0.3); arrows on a grid. Field line from (x0, 0, z0) by RK4 (z0 = −0.9 for helix, else 0), stopped
       outside |x|, |y| ≤ 2.2 or after parameter length 6.6 (rot: one full circle at t = 2π).
   apply(cfg) keys: mode, curve, c, deg, vel, fn, x0, y0, phi, grad, dfn, n, slice, xs, field, sx, trace, hide, reset, locked
   seen: 'h:<curve>:<c>:<deg>' + 'v:<curve>:<deg>' (velocity shown) · 'g:<fn>:<x0>:<y0>:<phi>' + 'max:<fn>:<x0>:<y0>' (D ≥ 0.98·|∇f|)
         + 'zero:<fn>:<x0>:<y0>' (|D| ≤ 0.05·|∇f|) + 'gr:<fn>:<x0>:<y0>' (gradient shown) · 'd:<dfn>:<n>' + 's:<dfn>:<xs>' ·
         'f:<field>' + 'tr:<field>:<sx>'. Registers window.Sims.field3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(Math.abs(x) < 0.5 * 10 ** -d ? 0 : x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
/* ---------- maths ---------- */
export const CURVE = {
  helix: { r: (t, c) => [Math.cos(t), Math.sin(t), c * t], d: (t, c) => [-Math.sin(t), Math.cos(t), c] },
  cone: { r: (t, c) => { const s = t / (4 * Math.PI); return [s * Math.cos(t), s * Math.sin(t), c * t]; }, d: (t, c) => { const s = t / (4 * Math.PI), ds = 1 / (4 * Math.PI); return [ds * Math.cos(t) - s * Math.sin(t), ds * Math.sin(t) + s * Math.cos(t), c]; } }
};
export function arc(curve, c, t) { let s = 0; const n = 400; for (let i = 0; i < n; i++) { const d = CURVE[curve].d((i + 0.5) / n * t, c); s += Math.hypot(...d) * t / n; } return s; }
export const FN = {
  hill: { f: (x, y) => 2 * Math.exp(-(x * x + y * y) / 2), g: (x, y) => { const e = 2 * Math.exp(-(x * x + y * y) / 2); return [-x * e, -y * e]; } },
  ell: { f: (x, y) => (x * x + 4 * y * y) / 4, g: (x, y) => [x / 2, 2 * y] }
};
export function dirDer(fn, x, y, phi) { const g = FN[fn].g(x, y); return g[0] * Math.cos(phi * R) + g[1] * Math.sin(phi * R); }
export const DF = {
  dome: { f: (x, y) => 4 - x * x - y * y, a: 1, exact: 10 / 3, A: x => 11 / 3 - x * x, zmax: 4 },
  bil: { f: (x, y) => 1 + x * y, a: 2, exact: 8, A: x => 2 + 2 * x, zmax: 5 }
};
export function colSum(dfn, n) { const D = DF[dfn], h = D.a / n; let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s += D.f((i + 0.5) * h, (j + 0.5) * h) * h * h; return s; }
export const FIELD = {
  rot: p => [-p[1], p[0], 0], src: p => [p[0], p[1], p[2]],
  grad: p => { const e = 2 * Math.exp(-(p[0] * p[0] + p[1] * p[1]) / 2); return [-p[0] * e, -p[1] * e, 0]; },
  helix: p => [-p[1], p[0], 0.3]
};
export function fieldLine(field, sx) {
  const F = FIELD[field], h = 0.02; let p = [sx, 0, field === 'helix' ? -0.9 : 0]; const pts = [p.slice()];
  const add = (a, b, k) => a.map((v, i) => v + b[i] * k);
  for (let s = 0; s < 6.6 - 1e-9; s += h) {
    const k1 = F(p), k2 = F(add(p, k1, h / 2)), k3 = F(add(p, k2, h / 2)), k4 = F(add(p, k3, h));
    p = p.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); pts.push(p.slice());
    if (Math.abs(p[0]) > 2.2 || Math.abs(p[1]) > 2.2 || Math.abs(p[2]) > 2.2) break;
    if (field === 'rot' && s > 6.2832 - h / 2) break;
  }
  return pts;
}
const STR = {
  curve: L3('Kurve', '曲线', 'Curve'), curveO: { helix: L3('Schraubenlinie', '螺旋线', 'helix'), cone: L3('Kegelspirale', '圆锥螺线', 'conical spiral') },
  c: L3('Steigungsfaktor c', '升高系数 c', 'Rise factor c'), deg: L3('Parameter t (in Grad)', '参数 t（以度计）', 'Parameter t (in degrees)'), vel: L3('Geschwindigkeitsvektor r′(t) zeigen', '显示速度向量 r′(t)', 'Show velocity vector r′(t)'),
  fn: L3('Fläche', '曲面', 'Surface'), fnO: { hill: L3('Hügel 2·e^(−(x²+y²)/2)', '小山 2·e^(−(x²+y²)/2)', 'hill 2·e^(−(x²+y²)/2)'), ell: L3('Mulde (x² + 4y²)/4', '凹槽 (x² + 4y²)/4', 'trough (x² + 4y²)/4') },
  x0: L3('x-Koordinate von P', 'P 的 x 坐标', 'x-coordinate of P'), y0: L3('y-Koordinate von P', 'P 的 y 坐标', 'y-coordinate of P'), phi: L3('Richtung φ (Winkel zur x-Achse)', '方向 φ（与 x 轴的夹角）', 'Direction φ (angle to the x-axis)'),
  grad: L3('Gradient zeigen', '显示梯度', 'Show gradient'),
  dfn: L3('Funktion', '函数', 'Function'), dfnO: { dome: L3('Kuppel 4 − x² − y² über [0; 1]²', '穹顶 4 − x² − y²，区域 [0; 1]²', 'dome 4 − x² − y² over [0; 1]²'), bil: L3('Sattel 1 + x·y über [0; 2]²', '马鞍 1 + x·y，区域 [0; 2]²', 'saddle 1 + x·y over [0; 2]²') },
  n: L3('Säulen pro Richtung n', '每个方向的柱数 n', 'Columns per direction n'), slice: L3('Schnitt bei festem x zeigen', '显示固定 x 处的截面', 'Show slice at fixed x'), xs: L3('Schnitt bei x =', '截面位置 x =', 'Slice at x ='),
  field: L3('Vektorfeld', '向量场', 'Vector field'), fieldO: { rot: L3('Wirbel (−y, x, 0)', '涡旋 (−y, x, 0)', 'vortex (−y, x, 0)'), src: L3('Quelle (x, y, z)', '源 (x, y, z)', 'source (x, y, z)'), grad: L3('Gradient des Hügels', '小山的梯度', 'gradient of the hill'), helix: L3('Schraube (−y; x; 0,3)', '螺旋 (−y, x, 0.3)', 'screw (−y, x, 0.3)') },
  sx: L3('Startpunkt x₀ (auf der x-Achse)', '起点 x₀（在 x 轴上）', 'Start point x₀ (on the x-axis)'), trace: L3('Feldlinie zeichnen', '画出场线', 'Draw field line'),
  roC: L3('t = {t}° = {tr} · r(t) = ({x} | {y} | {z}) · Bogenlänge ab t = 0: s = {s}', 't = {t}° = {tr} · r(t) = ({x} | {y} | {z}) · 从 t = 0 起的弧长：s = {s}', 't = {t}° = {tr} · r(t) = ({x} | {y} | {z}) · arc length from t = 0: s = {s}'),
  roV: L3(' · r′(t) = ({a} | {b} | {c}), Tempo |r′(t)| = {v}', ' · r′(t) = ({a} | {b} | {c})，速率 |r′(t)| = {v}', ' · r′(t) = ({a} | {b} | {c}), speed |r′(t)| = {v}'),
  roG: L3('P({x} | {y} | {z}) · Richtung φ = {phi}° · Steigung in dieser Richtung D = {D}', 'P({x} | {y} | {z}) · 方向 φ = {phi}° · 该方向上的斜率 D = {D}', 'P({x} | {y} | {z}) · direction φ = {phi}° · slope in this direction D = {D}'),
  roGr: L3(' · ∇f = ({a} | {b}), |∇f| = {m}, Richtung {ang}°', ' · ∇f = ({a} | {b})，|∇f| = {m}，方向 {ang}°', ' · ∇f = ({a} | {b}), |∇f| = {m}, direction {ang}°'),
  roD: L3('{nn} Säulen · Summe der Säulenvolumen V_{n} = {V} · exaktes Volumen {E} · Abweichung {err}', '{nn} 根柱子 · 柱体积之和 V_{n} = {V} · 精确体积 {E} · 偏差 {err}', '{nn} columns · sum of column volumes V_{n} = {V} · exact volume {E} · difference {err}'),
  roS: L3(' · Schnittfläche A({xs}) = {A}', ' · 截面面积 A({xs}) = {A}', ' · slice area A({xs}) = {A}'),
  roF: L3('F({x}; 0; {z}) = ({a} | {b} | {c}), |F| = {m}', 'F({x}; 0; {z}) = ({a} | {b} | {c})，|F| = {m}', 'F({x}; 0; {z}) = ({a} | {b} | {c}), |F| = {m}'),
  roT: L3(' · Feldlinie: Endpunkt ({ex} | {ey} | {ez})', ' · 场线终点 ({ex} | {ey} | {ez})', ' · field line ends at ({ex} | {ey} | {ez})'),
  tC: L3('Höhe z und Tempo |r′| in Abhängigkeit von t', '高度 z 和速率 |r′| 随 t 的变化', 'Height z and speed |r′| as functions of t'),
  tG: L3('Steigung D in Abhängigkeit von der Richtung φ', '斜率 D 随方向 φ 的变化', 'Slope D as a function of the direction φ'),
  tD: L3('Säulensumme V_n gegen n', '柱体积之和 V_n 与 n 的关系', 'Column sum V_n against n'), tF: L3('Draufsicht: Pfeile in der Ebene z = 0', '俯视图：平面 z = 0 中的箭头', 'Top view: arrows in the plane z = 0'),
  speed: L3('Tempo', '速率', 'speed'), height: L3('Höhe z', '高度 z', 'height z'), exact: L3('exakt', '精确值', 'exact'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const piStr = deg => { const k = deg / 180; if (deg === 0) return '0'; if (Number.isInteger(k)) return (k === 1 ? '' : k) + 'π'; const f = deg / 15, g = (a, b) => b ? g(b, a % b) : a, d = g(f, 12); return (f / d === 1 ? '' : f / d) + 'π/' + 12 / d; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'curve', curve: 'helix', c: 0.1, deg: 0, vel: false, fn: 'hill', x0: 1, y0: 0, phi: 0, grad: false, dfn: 'dome', n: 1, slice: false, xs: 0, field: 'rot', sx: 1, trace: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.curve = seg('curve', ['helix', 'cone'], v => T(STR.curveO[v]));
    ctl.c = Controls.slider({ label: () => T(STR.c), min: 0.05, max: 0.3, step: 0.05, value: st.c, format: v => N(v, 2), onChange: guard('c', v => { st.c = Math.round(v * 20) / 20; }) });
    ctl.deg = Controls.slider({ label: () => T(STR.deg), min: 0, max: 720, step: 15, value: st.deg, format: v => N(v, 0) + '°', onChange: guard('deg', v => { st.deg = Math.round(v / 15) * 15; }) });
    ctl.vel = Controls.toggle({ label: () => T(STR.vel), value: st.vel, onChange: guard('vel', v => { st.vel = v; }) });
    ctl.fn = seg('fn', ['hill', 'ell'], v => T(STR.fnO[v]));
    ctl.x0 = Controls.slider({ label: () => T(STR.x0), min: -2, max: 2, step: 0.5, value: st.x0, format: v => N(v, 1), onChange: guard('x0', v => { st.x0 = Math.round(v * 2) / 2; }) });
    ctl.y0 = Controls.slider({ label: () => T(STR.y0), min: -2, max: 2, step: 0.5, value: st.y0, format: v => N(v, 1), onChange: guard('y0', v => { st.y0 = Math.round(v * 2) / 2; }) });
    ctl.phi = Controls.slider({ label: () => T(STR.phi), min: 0, max: 345, step: 15, value: st.phi, format: v => N(v, 0) + '°', onChange: guard('phi', v => { st.phi = Math.round(v / 15) * 15; }) });
    ctl.grad = Controls.toggle({ label: () => T(STR.grad), value: st.grad, onChange: guard('grad', v => { st.grad = v; }) });
    ctl.dfn = seg('dfn', ['dome', 'bil'], v => T(STR.dfnO[v]));
    ctl.n = seg('n', [1, 2, 4, 8, 16], v => String(v));
    ctl.slice = Controls.toggle({ label: () => T(STR.slice), value: st.slice, onChange: guard('slice', v => { st.slice = v; }) });
    ctl.xs = Controls.slider({ label: () => T(STR.xs), min: 0, max: 1, step: 0.1, value: st.xs, format: v => N(v, 1), onChange: guard('xs', v => { st.xs = Math.round(v * 10) / 10; }) });
    ctl.field = seg('field', ['rot', 'src', 'grad', 'helix'], v => T(STR.fieldO[v]));
    ctl.sx = Controls.slider({ label: () => T(STR.sx), min: 0.5, max: 2, step: 0.5, value: st.sx, format: v => N(v, 1), onChange: guard('sx', v => { st.sx = Math.round(v * 2) / 2; }) });
    ctl.trace = Controls.toggle({ label: () => T(STR.trace), value: st.trace, onChange: guard('trace', v => { st.trace = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { curve: ['curve', 'c', 'deg', 'vel'], grad: ['fn', 'x0', 'y0', 'phi', 'grad'], dint: ['dfn', 'n', 'slice', 'xs'], vfield: ['field', 'sx', 'trace'] };
  const xsMax = () => DF[st.dfn].a;
  function update() {
    const M = st.mode;
    if (st.xs > xsMax()) st.xs = xsMax();
    Object.keys(ctl).forEach(k => { const show = VIS[M].includes(k) && !locked(k) && !(k === 'xs' && !st.slice); ctl[k].el.style.display = show ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'curve') { const t = st.deg * R, p = CURVE[st.curve].r(t, st.c); see(`h:${st.curve}:${st.c}:${st.deg}`);
      ro = T(STR.roC).replace('{t}', st.deg).replace('{tr}', piStr(st.deg)).replace('{x}', N(p[0])).replace('{y}', N(p[1])).replace('{z}', N(p[2])).replace('{s}', N(arc(st.curve, st.c, t)));
      if (st.vel) { see(`v:${st.curve}:${st.deg}`); const d = CURVE[st.curve].d(t, st.c); ro += T(STR.roV).replace('{a}', N(d[0])).replace('{b}', N(d[1])).replace('{c}', N(d[2])).replace('{v}', N(Math.hypot(...d), 3)); } }
    else if (M === 'grad') { const F = FN[st.fn], g = F.g(st.x0, st.y0), m = Math.hypot(...g), D = dirDer(st.fn, st.x0, st.y0, st.phi), key = `${st.fn}:${st.x0}:${st.y0}`; see(`g:${key}:${st.phi}`);
      if (m > 1e-9 && D >= 0.98 * m) see('max:' + key); if (m > 1e-9 && Math.abs(D) <= 0.05 * m) see('zero:' + key); if (st.grad) see('gr:' + key);
      ro = T(STR.roG).replace('{x}', N(st.x0, 1)).replace('{y}', N(st.y0, 1)).replace('{z}', N(F.f(st.x0, st.y0))).replace('{phi}', st.phi).replace('{D}', N(D));
      if (st.grad) { let ang = Math.atan2(g[1], g[0]) / R; if (ang < 0) ang += 360; ro += T(STR.roGr).replace('{a}', N(g[0])).replace('{b}', N(g[1])).replace('{m}', N(m)).replace('{ang}', m > 1e-9 ? N(ang, 1) : '–'); } }
    else if (M === 'dint') { const D = DF[st.dfn], Vn = colSum(st.dfn, st.n); see(`d:${st.dfn}:${st.n}`);
      ro = T(STR.roD).replace('{nn}', st.n * st.n).replace('{n}', st.n).replace('{V}', N(Vn, 4)).replace('{E}', N(D.exact, 4)).replace('{err}', (Vn - D.exact >= 0 ? '+' : '−') + N(Math.abs(Vn - D.exact), 4));
      if (st.slice) { see(`s:${st.dfn}:${st.xs}`); ro += T(STR.roS).replace('{xs}', N(st.xs, 1)).replace('{A}', N(D.A(st.xs), 3)); } }
    else { const z0 = st.field === 'helix' ? -0.9 : 0, f = FIELD[st.field]([st.sx, 0, z0]); see('f:' + st.field);
      ro = T(STR.roF).replace('{x}', N(st.sx, 1)).replace('{z}', N(z0, 1)).replace('{a}', N(f[0])).replace('{b}', N(f[1])).replace('{c}', N(f[2])).replace('{m}', N(Math.hypot(...f)));
      if (st.trace) { see(`tr:${st.field}:${st.sx}`); const L = fieldLine(st.field, st.sx), e = L[L.length - 1]; ro += T(STR.roT).replace('{ex}', N(e[0])).replace('{ey}', N(e[1])).replace('{ez}', N(e[2])); } }
    if (st.hide) ro = '';
    readout.textContent = ro.replace(/−0,00|-0,00/g, '0,00').replace(/-0\.00/g, '0.00'); readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const ax = (x0, x1, y0, y1) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); };
    if (M === 'curve') {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600); const X = d => 40 + d / 720 * 284, Yz = z => 142 - z / 4 * 118, Yv = v => 142 - v / 2 * 118; ax(40, 324, 142, 20);
      [0, 180, 360, 540, 720].forEach(d => s.txt(X(d), 154, d + '°', 8, 'middle', 'var(--muted)', 500)); [0, 1, 2, 3, 4].forEach(z => s.txt(36, Yz(z) + 3, String(z), 8, 'end', 'var(--muted)', 500));
      s.txt(60, 30, '■ ' + T(STR.height), 8, 'start', '#2f6fae', 700); s.txt(150, 30, '■ ' + T(STR.speed) + ' |r′|', 8, 'start', '#c0392b', 700);
      if (st.hide) return;
      let a = '', b = ''; for (let d = 0; d <= 720; d += 5) { const t = d * R; a += (d ? 'L' : 'M') + X(d).toFixed(1) + ',' + Yz(CURVE[st.curve].r(t, st.c)[2]).toFixed(1); b += (d ? 'L' : 'M') + X(d).toFixed(1) + ',' + Yv(Math.hypot(...CURVE[st.curve].d(t, st.c))).toFixed(1); }
      s.el('path', { d: a, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' }); s.el('path', { d: b, style: 'fill:none;stroke:#c0392b;stroke-width:1.8' });
      s.el('line', { x1: X(st.deg), y1: 142, x2: X(st.deg), y2: 22, style: 'stroke:var(--text);stroke-dasharray:3 3' });
    } else if (M === 'grad') {
      s.txt(170, 13, T(STR.tG), 9.5, 'middle', 'var(--muted)', 600); const X = d => 40 + d / 360 * 284, Y = v => 82 - v / 2.2 * 58; ax(40, 324, 142, 20);
      s.el('line', { x1: 40, y1: Y(0), x2: 324, y2: Y(0), style: 'stroke:var(--muted);stroke-dasharray:2 2' });
      [0, 90, 180, 270, 360].forEach(d => s.txt(X(d), 154, d + '°', 8, 'middle', 'var(--muted)', 500)); [-2, -1, 0, 1, 2].forEach(v => s.txt(36, Y(v) + 3, (v < 0 ? '−' : '') + Math.abs(v), 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      let a = ''; for (let d = 0; d <= 360; d += 3) a += (d ? 'L' : 'M') + X(d).toFixed(1) + ',' + Y(dirDer(st.fn, st.x0, st.y0, d)).toFixed(1);
      s.el('path', { d: a, style: 'fill:none;stroke:#a0436e;stroke-width:1.8' }); s.el('circle', { cx: X(st.phi), cy: Y(dirDer(st.fn, st.x0, st.y0, st.phi)), r: 3.2, style: 'fill:#a0436e' });
    } else if (M === 'dint') {
      s.txt(170, 13, T(STR.tD), 9.5, 'middle', 'var(--muted)', 600); const ns = [1, 2, 4, 8, 16], D = DF[st.dfn], vals = ns.map(n => colSum(st.dfn, n));
      const lo = Math.min(D.exact, ...vals) - 0.05, hi = Math.max(D.exact, ...vals) + 0.05, X = i => 60 + i * 62, Y = v => 142 - (v - lo) / (hi - lo) * 112; ax(40, 324, 142, 20);
      ns.forEach((n, i) => s.txt(X(i), 154, 'n = ' + n, 8, 'middle', 'var(--muted)', 500)); (hi - lo > 0.2 ? [lo + 0.05, hi - 0.05] : []).forEach(v => s.txt(36, Y(v) + 3, N(v, 2), 8, 'end', 'var(--muted)', 500));
      s.el('line', { x1: 40, y1: Y(D.exact), x2: 324, y2: Y(D.exact), style: 'stroke:#2a8a3a;stroke-dasharray:4 3' }); s.txt(322, Y(D.exact) - 4, T(STR.exact) + ' ' + N(D.exact, 4), 8, 'end', '#2a8a3a', 600);
      if (st.hide) return;
      ns.forEach((n, i) => { if (n > st.n) return; s.el('circle', { cx: X(i), cy: Y(vals[i]), r: n === st.n ? 4 : 3, style: `fill:${n === st.n ? '#a0436e' : '#c9a2b6'}` }); });
    } else {
      s.txt(170, 13, T(STR.tF), 9.5, 'middle', 'var(--muted)', 600); const C = [170, 92], K = 30;
      s.el('rect', { x: C[0] - 2.2 * K, y: C[1] - 2.2 * K, width: 4.4 * K, height: 4.4 * K, style: 'fill:none;stroke:var(--muted)' });
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const f = FIELD[st.field]([i, j, 0]), m = Math.hypot(f[0], f[1]); if (m < 1e-6) continue; const L = Math.min(0.42, 0.18 * m) / m, x1 = C[0] + i * K, y1 = C[1] - j * K, x2 = x1 + f[0] * L * K, y2 = y1 - f[1] * L * K;
        s.el('line', { x1, y1, x2, y2, style: 'stroke:#6b4fb3;stroke-width:1.3' }); s.el('circle', { cx: x2, cy: y2, r: 1.6, style: 'fill:#6b4fb3' }); }
      if (st.trace && !st.hide) { const P = fieldLine(st.field, st.sx); let d = ''; P.forEach((p, i) => { d += (i ? 'L' : 'M') + (C[0] + p[0] * K).toFixed(1) + ',' + (C[1] - p[1] * K).toFixed(1); }); s.el('path', { d, style: 'fill:none;stroke:#c0392b;stroke-width:1.8' }); }
      s.el('circle', { cx: C[0] + st.sx * K, cy: C[1], r: 3, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'curve', 'c', 'deg', 'vel', 'fn', 'x0', 'y0', 'phi', 'grad', 'dfn', 'n', 'slice', 'xs', 'field', 'sx', 'trace'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { curve: [V(1.2, 0.95, 1.35), V(0, 0.45, 0)], grad: [V(1.1, 1.0, 1.3), V(0, 0.15, 0)], dint: [V(1.55, 1.05, 0.95), V(0.4, 0.18, -0.4)], vfield: [V(1.15, 0.95, 1.35), V(0, 0.25, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.curve[0], target: CAM.curve[1], fov: 34, minDistance: 0.3, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { curve: new THREE.Group(), grad: new THREE.Group(), dint: new THREE.Group(), vfield: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g)); G.vfield.position.y = 0.25;
  const line = (pts, col, op = 1) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const arrowMesh = col => { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: col }); const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 8), m), head = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 12), m); g.add(shaft, head); g.userData = { shaft, head }; return g; };
  const setArrow = (a, from, to) => { const d = to.clone().sub(from), L = d.length(); if (L < 1e-6) { a.visible = false; return; } a.visible = true; const hl = Math.min(0.05, L * 0.45); a.userData.shaft.scale.y = L - hl; a.userData.shaft.position.y = (L - hl) / 2; a.userData.head.position.y = L - hl / 2; a.userData.head.scale.setScalar(hl / 0.05); a.position.copy(from); a.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); };
  const axes = (g, s, zs, lo, hi, z0 = 0) => { const lab = []; [[V(lo, 0, 0), V(hi, 0, 0), 'x'], [V(0, 0, -lo), V(0, 0, -hi), 'y'], [V(0, z0, 0), V(0, zs, 0), 'z']].forEach(([a, b, t]) => { g.add(line([a.clone().multiplyScalar(t === 'z' ? 1 : s), b.clone().multiplyScalar(t === 'z' ? 1 : s)], 0x555555)); const l = bench.label(t === 'z' ? b.clone() : b.clone().multiplyScalar(s), { offset: V(0, 0.03, 0), fixed: true }); l.text = t; lab.push(l); }); return lab; };
  /* curve */
  const SC = 0.32; const labC = axes(G.curve, SC, 1.35, -1.25, 1.25);
  let cLine = null; const cPt = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc0392b })); G.curve.add(cPt);
  const cVel = arrowMesh(0x2a8a3a); G.curve.add(cVel); const cDrop = line([V(0, 0, 0), V(0, 1, 0)], 0x999999, 0.6); G.curve.add(cDrop);
  const lVel = bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }); lVel.text = 'r′(t)';
  const toW = (p, s, zs = s) => V(p[0] * s, p[2] * zs, -p[1] * s);
  /* grad */
  const SG = 0.22, ZG = 0.18; const labG = axes(G.grad, SG, 0.42, -2.2, 2.2); let gMesh = null, gCont = null;
  const gP = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc0392b })); G.grad.add(gP);
  const gDir = arrowMesh(0xa0436e), gGrad = arrowMesh(0x2a8a3a), gFloorDir = arrowMesh(0xc9a2b6); G.grad.add(gDir, gGrad, gFloorDir);
  const lGrad = bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }); lGrad.text = '∇f';
  /* dint */
  const SD = 0.5, ZD = 0.12; const dGroup = new THREE.Group(); G.dint.add(dGroup); let dSurf = null; const labD = axes(G.dint, SD, 0.5, 0, 1.75);
  const dSlice = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xe08a2c, transparent: true, opacity: 0.6, side: THREE.DoubleSide })); G.dint.add(dSlice);
  /* vfield */
  const SF = 0.22; const labF = axes(G.vfield, SF, 0.38, -2.2, 2.2, -0.5); const fArrows = new THREE.Group(); G.vfield.add(fArrows); let fLine = null;
  const fStart = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc0392b })); G.vfield.add(fStart);
  let mode0 = '', k0 = '', fn0 = '', d0 = '', fld0 = '';
  const surfMesh = (f, lo, hi, s, zs, col) => { const n = 48, pos = [], idx = [], cols = []; const c0 = new THREE.Color(col[0]), c1 = new THREE.Color(col[1]); let zmin = Infinity, zmax = -Infinity;
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const z = f(lo + (hi - lo) * i / n, lo + (hi - lo) * j / n); zmin = Math.min(zmin, z); zmax = Math.max(zmax, z); }
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = lo + (hi - lo) * i / n, y = lo + (hi - lo) * j / n, z = f(x, y); pos.push(x * s, z * zs, -y * s); const c = c0.clone().lerp(c1, (z - zmin) / (zmax - zmin || 1)); cols.push(c.r, c.g, c.b); }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = j * (n + 1) + i; idx.push(q, q + 1, q + n + 1, q + 1, q + n + 2, q + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.7, transparent: true, opacity: 0.85 })); };
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    labC.forEach(l => l.show(M === 'curve')); labG.forEach(l => l.show(M === 'grad')); labD.forEach(l => l.show(M === 'dint')); labF.forEach(l => l.show(M === 'vfield'));
    lVel.show(M === 'curve' && st.vel && !st.hide); lGrad.show(M === 'grad' && st.grad && !st.hide);
    const key = JSON.stringify([M, st.curve, st.c, st.deg, st.vel, st.fn, st.x0, st.y0, st.phi, st.grad, st.dfn, st.n, st.slice, st.xs, st.field, st.sx, st.trace, st.hide]); if (key === k0) return; k0 = key;
    if (M === 'curve') {
      if (cLine) { G.curve.remove(cLine); cLine.geometry.dispose(); }
      const pts = []; for (let d = 0; d <= 720; d += 3) pts.push(toW(CURVE[st.curve].r(d * R, st.c), SC)); cLine = line(pts, 0x2f6fae); G.curve.add(cLine);
      const t = st.deg * R, p = toW(CURVE[st.curve].r(t, st.c), SC); cPt.position.copy(p); cDrop.geometry.setFromPoints([V(p.x, 0, p.z), p]);
      const d = CURVE[st.curve].d(t, st.c); setArrow(cVel, p, p.clone().add(toW(d, SC * 0.9))); cVel.visible = cVel.visible && st.vel && !st.hide; lVel.retarget(p.clone().add(toW(d, SC * 0.9)));
    } else if (M === 'grad') {
      const F = FN[st.fn];
      if (st.fn !== fn0) { fn0 = st.fn; if (gMesh) { G.grad.remove(gMesh); gMesh.geometry.dispose(); } if (gCont) { G.grad.remove(gCont); }
        const zs = st.fn === 'hill' ? ZG : ZG * 0.45; gMesh = surfMesh(F.f, -2, 2, SG, zs, [0x6c8ebf, 0xe8c070]); G.grad.add(gMesh); gMesh.userData.zs = zs;
        gCont = new THREE.Group(); const levels = st.fn === 'hill' ? [0.25, 0.5, 1, 1.5] : [0.25, 0.5, 1, 2];
        levels.forEach(c => { const P = []; for (let a = 0; a <= 360; a += 4) { let x, y; if (st.fn === 'hill') { const r = Math.sqrt(-2 * Math.log(c / 2)); x = r * Math.cos(a * R); y = r * Math.sin(a * R); } else { x = 2 * Math.sqrt(c) * Math.cos(a * R); y = Math.sqrt(c) * Math.sin(a * R); } if (Math.abs(x) <= 2 && Math.abs(y) <= 2) P.push(V(x * SG, 0.002, -y * SG)); else if (P.length) { gCont.add(line(P.splice(0), 0x8a6d3b, 0.7)); } } if (P.length > 1) gCont.add(line(P, 0x8a6d3b, 0.7)); });
        G.grad.add(gCont); }
      const zs = gMesh.userData.zs, z0 = F.f(st.x0, st.y0), P = V(st.x0 * SG, z0 * zs, -st.y0 * SG); gP.position.copy(P);
      const u = [Math.cos(st.phi * R), Math.sin(st.phi * R)], D = dirDer(st.fn, st.x0, st.y0, st.phi), Lh = 0.6;
      setArrow(gDir, P, P.clone().add(V(u[0] * Lh * SG, D * Lh * zs, -u[1] * Lh * SG))); gDir.visible = gDir.visible && !st.hide;
      setArrow(gFloorDir, V(P.x, 0.004, P.z), V(P.x + u[0] * Lh * SG, 0.004, P.z - u[1] * Lh * SG));
      const g = F.g(st.x0, st.y0), m = Math.hypot(...g); if (m > 1e-9 && st.grad && !st.hide) { const k = Math.min(1.2, 0.5 + 0.4 * m) / m; const tip = V(P.x + g[0] * k * SG, 0.004, P.z - g[1] * k * SG); setArrow(gGrad, V(P.x, 0.004, P.z), tip); lGrad.retarget(tip); } else gGrad.visible = false;
    } else if (M === 'dint') {
      const D = DF[st.dfn], zs = ZD * (st.dfn === 'dome' ? 1 : 0.8), s = SD * (st.dfn === 'dome' ? 1.6 : 0.8), dk = st.dfn + st.n + ':' + st.hide;
      if (d0 !== dk) { d0 = dk; dGroup.clear(); if (dSurf) { G.dint.remove(dSurf); dSurf.geometry.dispose(); }
        dSurf = surfMesh(D.f, 0, D.a, s, zs, [0x6c8ebf, 0xe8c070]); dSurf.material.opacity = 0.45; G.dint.add(dSurf);
        const h = D.a / st.n, mat = new THREE.MeshStandardMaterial({ color: 0xa0436e, roughness: 0.6, transparent: true, opacity: 0.85 }), edge = new THREE.LineBasicMaterial({ color: 0x5a1f3e });
        if (!st.hide) for (let i = 0; i < st.n; i++) for (let j = 0; j < st.n; j++) { const x = (i + 0.5) * h, y = (j + 0.5) * h, z = D.f(x, y), b = new THREE.BoxGeometry(h * s * 0.98, z * zs, h * s * 0.98), m = new THREE.Mesh(b, mat); m.position.set(x * s, z * zs / 2, -y * s); dGroup.add(m); if (st.n <= 8) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(b), edge); e.position.copy(m.position); dGroup.add(e); } } }
      dSlice.visible = st.slice && !st.hide;
      if (dSlice.visible) { const P = [V(st.xs * s, 0, 0)]; for (let k = 0; k <= 40; k++) { const y = D.a * k / 40; P.push(V(st.xs * s, D.f(st.xs, y) * zs, -y * s)); } P.push(V(st.xs * s, 0, -D.a * s)); const shape = new THREE.Shape(P.map(p => new THREE.Vector2(-p.z, p.y))); const g = new THREE.ShapeGeometry(shape); g.rotateY(Math.PI / 2); g.translate(st.xs * s + 0.002, 0, 0); dSlice.geometry.dispose(); dSlice.geometry = g; }
    } else {
      if (st.field !== fld0) { fld0 = st.field; fArrows.clear(); const F = FIELD[st.field], zsL = st.field === 'src' || st.field === 'helix' ? [-1, 0, 1] : [0];
        for (const z of zsL) for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const p = [i, j, z], f = F(p), m = Math.hypot(...f); if (m < 1e-6) continue; const L = Math.min(0.42, 0.2 * m) / m, a = arrowMesh(z === 0 ? 0x6b4fb3 : 0xa99bd6); const from = V(i * SF, z * SF, -j * SF); setArrow(a, from, from.clone().add(V(f[0] * L * SF, f[2] * L * SF, -f[1] * L * SF))); fArrows.add(a); } }
      const z0 = st.field === 'helix' ? -0.9 : 0; fStart.position.set(st.sx * SF, z0 * SF, 0);
      if (fLine) { G.vfield.remove(fLine); fLine.geometry.dispose(); fLine = null; }
      if (st.trace && !st.hide) { const P = fieldLine(st.field, st.sx).map(p => V(p[0] * SF, p[2] * SF, -p[1] * SF)); fLine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), Math.max(8, P.length), 0.007, 6), new THREE.MeshBasicMaterial({ color: 0xc0392b })); G.vfield.add(fLine); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.field3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
