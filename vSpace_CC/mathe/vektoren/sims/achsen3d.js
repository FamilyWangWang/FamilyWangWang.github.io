/* Vektoren & Matrizen – Drehungen verketten, Gimbal Lock, kleinste Quadrate, Hauptachsen (ES module).
   Math coordinates (x₁, x₂, x₃) with x₃ up; 3D scene maps (x₁, x₂, x₃) ↦ (x, z → −x₂, y → x₃).
   mode 'comp': an L-shaped block; first rotation, then second: order 'xz' (first about x₁, then about x₃) or 'zx'; both by ang
       (30 … 180°, step 30); t = 0 … 2 (step 0.25) animates. At t = 2: product matrix, its axis (eigenvector to λ = 1) and angle.
   mode 'gimbal': yaw ψ about x₃, pitch θ (nose up positive), roll φ about the nose: R = R₃(ψ)·R₂(−θ)·R₁(φ).
       At θ = ±90° the roll axis coincides with the yaw axis: only ψ + φ (θ = 90°) resp. ψ − φ (θ = −90°) matters.
   mode 'proj': data points (1|y₁), (2|y₂), (3|y₃); line y = m·x + c. In ℝ³: y⃗ = (y₁, y₂, y₃), a⃗ = (1, 1, 1), b⃗ = (1, 2, 3);
       ŷ = c·a⃗ + m·b⃗ lies in the plane spanned by a⃗, b⃗; residual r⃗ = y⃗ − ŷ. Least squares ⇔ r⃗ ⟂ plane (r⃗·a⃗ = r⃗·b⃗ = 0).
       ds 'A': y⃗ = (1, 3, 2) → m = 0.5, c = 1; ds 'B': y⃗ = (0, 2, 1) → m = 0.5, c = 0.
   mode 'pat': quadric xᵀ S x = 1 with S = R(α)·diag(λ₁, λ₂)·R(α)ᵀ in the x₁x₂-plane plus λ₃ z²; mat 'A': α = 45°, λ = 3, 1, 1.5;
       mat 'B': α = 30°, λ = 4, 1, 2. Coordinate frame turned by φ (0 … 180°, step 15): equation a x′² + b y′² + c z² + d x′y′ = 1;
       d = 0 exactly when φ = α or α + 90° (principal axes = eigenvectors of S).
   apply(cfg) keys: mode, order, ang, t, axis, psi, th, roll, ds, m, c, mat, phi, hide, reset, locked
   seen: 'c:<order>:<ang>:<t>:<axis01>' · 'g:<psi>:<th>:<roll>' · 'p:<ds>:<m>:<c>' · 'h:<mat>:<phi>'
   Registers window.Sims.achsen3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  order: L3('Reihenfolge', '顺序', 'Order'), orderO: { xz: L3('erst x₁, dann x₃', '先 x₁ 后 x₃', 'first x₁, then x₃'), zx: L3('erst x₃, dann x₁', '先 x₃ 后 x₁', 'first x₃, then x₁') },
  ang: L3('Drehwinkel jeder Drehung (°)', '每次旋转的角度（°）', 'Angle of each rotation (°)'), t: L3('Ablauf', '进度', 'Progress'), axis: L3('Drehachse des Ergebnisses zeigen', '显示结果的旋转轴', 'Show the axis of the result'),
  psi: L3('Gieren ψ um die senkrechte Achse (°)', '偏航 ψ（绕竖直轴，°）', 'Yaw ψ about the vertical axis (°)'), th: L3('Nicken θ, Nase hoch (°)', '俯仰 θ，机头向上（°）', 'Pitch θ, nose up (°)'), roll: L3('Rollen φ um die Längsachse (°)', '滚转 φ（绕纵轴，°）', 'Roll φ about the long axis (°)'),
  ds: L3('Messreihe', '数据组', 'Data set'), dsO: { A: L3('A', 'A', 'A'), B: L3('B', 'B', 'B') }, m: L3('Steigung m', '斜率 m', 'Slope m'), c: L3('y-Achsenabschnitt c', 'y 轴截距 c', 'Intercept c'),
  mat: L3('Fläche', '曲面', 'Surface'), matO: { A: L3('A', 'A', 'A'), B: L3('B', 'B', 'B') }, phi: L3('Drehung des Koordinatensystems φ (°)', '坐标系的旋转角 φ（°）', 'Rotation of the coordinate system φ (°)'),
  roC0: L3('Ausgangslage', '初始位置', 'Starting position'), roC1: L3('Erste Drehung läuft', '第一次旋转进行中', 'First rotation in progress'), roC2: L3('Zweite Drehung läuft', '第二次旋转进行中', 'Second rotation in progress'),
  roC: L3('Beide Drehungen zusammen: eine einzige Drehung um {a}° um die Achse ({v})', '两次旋转合起来：绕轴 ({v}) 旋转 {a}° 的一次旋转', 'Both rotations together: a single rotation by {a}° about the axis ({v})'),
  roG: L3('Nase zeigt nach ({n}) · Flügel nach ({w}) · Gierachse und Rollachse schließen {g}° ein', '机头指向 ({n}) · 机翼指向 ({w}) · 偏航轴与滚转轴夹角 {g}°', 'Nose points to ({n}) · wing to ({w}) · yaw axis and roll axis enclose {g}°'),
  roP: L3('Fehlerquadratsumme {q} · r⃗ · a⃗ = {ra} · r⃗ · b⃗ = {rb}', '误差平方和 {q} · r⃗ · a⃗ = {ra} · r⃗ · b⃗ = {rb}', 'Sum of squared errors {q} · r⃗ · a⃗ = {ra} · r⃗ · b⃗ = {rb}'),
  roH: L3('Gleichung im gedrehten System: {e} = 1', '旋转后坐标系中的方程：{e} = 1', 'Equation in the rotated system: {e} = 1'),
  roHx: L3(' · Halbachsen {h}', ' · 半轴 {h}', ' · semi-axes {h}'),
  tC: L3('Matrix der bisherigen Drehung', '到目前为止的旋转矩阵', 'Matrix of the rotation so far'), tG: L3('Lage der drei Drehachsen', '三条旋转轴的位置', 'Position of the three rotation axes'),
  tP: L3('Messpunkte und Gerade', '测量点与直线', 'Data points and line'), tH: L3('Schnitt in Höhe z = 0', 'z = 0 处的截面', 'Section at height z = 0'),
  yaw: L3('Gierachse', '偏航轴', 'yaw axis'), pitch: L3('Nickachse', '俯仰轴', 'pitch axis'), rollA: L3('Rollachse', '滚转轴', 'roll axis'), plane: L3('Ebene von a und b', 'a 与 b 张成的平面', 'plane of a and b'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- maths ---------- */
const D2R = Math.PI / 180;
export const mul = (A, B) => A.map((r, i) => B[0].map((_, j) => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j]));
export const app = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
export const R1 = a => { const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [[1, 0, 0], [0, c, -s], [0, s, c]]; };
export const R2 = a => { const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [[c, 0, s], [0, 1, 0], [-s, 0, c]]; };
export const R3 = a => { const c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; };
const I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
export function compR(order, ang, t) {
  const F = order === 'xz' ? R1 : R3, S = order === 'xz' ? R3 : R1;
  return t <= 1 ? F(ang * t) : mul(S(ang * (t - 1)), F(ang));
}
export function axisAngle(R) {
  const tr = R[0][0] + R[1][1] + R[2][2], a = Math.acos(Math.max(-1, Math.min(1, (tr - 1) / 2)));
  if (a < 1e-6) return { a: 0, v: null };
  let v;
  if (Math.PI - a < 1e-6) { const B = R.map((r, i) => r.map((x, j) => (x + (i === j ? 1 : 0)) / 2)); const cols = [0, 1, 2].map(j => B.map(r => r[j])); v = cols.sort((p, q) => Math.hypot(...q) - Math.hypot(...p))[0]; }
  else v = [R[2][1] - R[1][2], R[0][2] - R[2][0], R[1][0] - R[0][1]];
  const l = Math.hypot(...v); return { a: a / D2R, v: v.map(x => x / l) };
}
export function niceVec(v) {
  const nz = v.filter(x => Math.abs(x) > 1e-6).map(Math.abs), k = Math.min(...nz), w = v.map(x => x / k);
  const ok = w.every(x => Math.abs(x - Math.round(x)) < 1e-6);
  return (ok ? w.map(x => Math.round(x)) : v.map(x => Math.round(x * 100) / 100)).map(x => (Math.abs(x) < 1e-9 ? 0 : x));
}
export const gimbalR = (psi, th, roll) => mul(R3(psi), mul(R2(-th), R1(roll)));
export const DS = { A: [1, 3, 2], B: [0, 2, 1] };
export function fit(ds, m, c) { const y = DS[ds], yh = [1, 2, 3].map(x => m * x + c), r = y.map((v, i) => v - yh[i]);
  return { y, yh, r, q: r.reduce((s, x) => s + x * x, 0), ra: r[0] + r[1] + r[2], rb: r[0] + 2 * r[1] + 3 * r[2] }; }
export const MAT = { A: { al: 45, l1: 3, l2: 1, l3: 1.5 }, B: { al: 30, l1: 4, l2: 1, l3: 2 } };
export function quad(mat, phi) { const M = MAT[mat], d = (M.al - phi) * D2R, c = Math.cos(d), s = Math.sin(d);
  return { a: M.l1 * c * c + M.l2 * s * s, b: M.l1 * s * s + M.l2 * c * c, c: M.l3, d: 2 * (M.l1 - M.l2) * c * s }; }

function makeFlat(init) {
  const st = Object.assign({ mode: 'comp', order: 'xz', ang: 90, t: 0, axis: false, psi: 0, th: 0, roll: 0, ds: 'A', m: 0, c: 2, mat: 'A', phi: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, d) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.order = seg('order', ['xz', 'zx']); ctl.ang = sl('ang', 30, 180, 30, 0); ctl.t = sl('t', 0, 2, 0.25, 2);
    ctl.axis = Controls.toggle({ label: () => T(STR.axis), value: st.axis, onChange: guard('axis', v => { st.axis = !!v; }) });
    ctl.psi = sl('psi', -180, 180, 15, 0); ctl.th = sl('th', -90, 90, 15, 0); ctl.roll = sl('roll', -180, 180, 15, 0);
    ctl.ds = seg('ds', ['A', 'B']); ctl.m = sl('m', -1, 2, 0.1, 1); ctl.c = sl('c', -1, 3, 0.1, 1);
    ctl.mat = seg('mat', ['A', 'B']); ctl.phi = sl('phi', 0, 180, 15, 0);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ comp: ['order', 'ang', 't', 'axis'], gimbal: ['psi', 'th', 'roll'], proj: ['ds', 'm', 'c'], pat: ['mat', 'phi'] })[st.mode];
  const fmt = (x, d = 2) => { const v = Math.abs(x) < 0.005 ? 0 : x; if (v === 0) return '0'; return (v < 0 ? '−' : '') + N(Math.abs(v), d); };
  const nn = x => N(x, Number.isInteger(x) ? 0 : Number.isInteger(Math.round(x * 100) / 10) ? 1 : 2);
  const vecS = v => v.map(x => fmt(x, Number.isInteger(x) ? 0 : 2)).join(' | ');
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'comp') { see(`c:${st.order}:${st.ang}:${st.t}:${st.axis ? 1 : 0}`);
      if (st.t === 0) ro = T(STR.roC0); else if (st.t < 1) ro = T(STR.roC1); else if (st.t < 2) ro = T(STR.roC2);
      else { const aa = axisAngle(compR(st.order, st.ang, 2)); ro = aa.v ? T(STR.roC).replace('{a}', N(Math.round(aa.a * 10) / 10, Number.isInteger(Math.round(aa.a * 10) / 10) ? 0 : 1)).replace('{v}', vecS(niceVec(aa.v))) : T(STR.roC0); } }
    else if (M === 'gimbal') { see(`g:${st.psi}:${st.th}:${st.roll}`); const R = gimbalR(st.psi, st.th, st.roll), n = app(R, [1, 0, 0]), w = app(R, [0, 1, 0]);
      ro = T(STR.roG).replace('{n}', vecS(n.map(x => Math.round(x * 100) / 100))).replace('{w}', vecS(w.map(x => Math.round(x * 100) / 100))).replace('{g}', N(90 - Math.abs(st.th), 0)); }
    else if (M === 'proj') { see(`p:${st.ds}:${st.m}:${st.c}`); const f = fit(st.ds, st.m, st.c); ro = T(STR.roP).replace('{q}', fmt(f.q)).replace('{ra}', fmt(f.ra)).replace('{rb}', fmt(f.rb)); }
    else { see(`h:${st.mat}:${st.phi}`); const q = quad(st.mat, st.phi), term = (k, s, first) => { const v = Math.abs(k) < 0.005 ? 0 : k; if (v === 0 && !first) return ''; const av = Math.round(Math.abs(v) * 100) / 100; return (first ? (v < 0 ? '−' : '') : (v < 0 ? ' − ' : ' + ')) + (av === 1 ? '' : nn(av) + ' ') + s; };
      const e = term(q.a, 'x′²', true) + term(q.b, 'y′²') + term(q.c, 'z²') + term(q.d, 'x′y′');
      ro = T(STR.roH).replace('{e}', e) + (Math.abs(q.d) < 0.005 ? T(STR.roHx).replace('{h}', [q.a, q.b, q.c].map(v => nn(Math.round(100 / Math.sqrt(v)) / 100)).join(' · ')) : ''); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    if (M === 'comp') {
      title('tC'); if (st.hide) return; const R = compR(st.order, st.ang, st.t), cols = ['#c0392b', '#2e8b57', '#2f6fae'], x0 = 110, y0 = 40, dx = 55, dy = 36;
      line(x0 - 18, y0 - 18, x0 - 18, y0 + 2 * dy + 12, 'stroke:var(--text);stroke-width:1.5'); line(x0 + 2 * dx + 18, y0 - 18, x0 + 2 * dx + 18, y0 + 2 * dy + 12, 'stroke:var(--text);stroke-width:1.5');
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.txt(x0 + j * dx, y0 + i * dy + 4, fmt(R[i][j], Math.abs(R[i][j] - Math.round(R[i][j])) < 0.005 ? 0 : 2), 12, 'middle', cols[j], 700);
      ['e⃗₁ ↦', 'e⃗₂ ↦', 'e⃗₃ ↦'].forEach((t, j) => s.txt(x0 + j * dx, 160, t, 8.5, 'middle', cols[j], 600));
    } else if (M === 'gimbal') {
      title('tG'); const n = app(gimbalR(st.psi, st.th, st.roll), [1, 0, 0]), cx = 170, cy = 92, r = 55;
      s.el('circle', { cx, cy, r, style: 'fill:none;stroke:var(--muted);stroke-dasharray:2 3' });
      line(cx, cy, cx, cy - r, 'stroke:#c0392b;stroke-width:2.5'); s.txt(cx + 4, cy - r - 4, T(STR.yaw), 8.5, 'start', '#c0392b', 700);
      if (st.hide) return; const hx = Math.hypot(n[0], n[1]), ex = cx + r * hx, ey = cy - r * n[2];
      line(cx, cy, ex, ey, 'stroke:#2f6fae;stroke-width:2.5'); const near = 90 - Math.abs(st.th) < 25; s.txt(near ? cx - 8 : ex + 4, near ? cy - r * 0.55 : ey + 10, T(STR.rollA), 8.5, near ? 'end' : 'start', '#2f6fae', 700);
      s.txt(cx, 162, N(90 - Math.abs(st.th), 0) + '°', 10, 'middle', 'var(--text)', 700);
    } else if (M === 'proj') {
      title('tP'); const X = x => 70 + (x - 0.5) * 80, Y = y => 145 - (y + 0.5) * 28; line(50, Y(0), 320, Y(0), 'stroke:var(--muted)'); line(X(0.5), 22, X(0.5), 150, 'stroke:var(--muted)');
      [1, 2, 3].forEach(x => s.txt(X(x), Y(0) + 11, String(x), 7.5, 'middle', 'var(--muted)', 500)); [1, 2, 3].forEach(y => s.txt(X(0.5) - 4, Y(y) + 3, String(y), 7.5, 'end', 'var(--muted)', 500));
      const f = fit(st.ds, st.m, st.c);
      if (!st.hide) { line(X(0.5), Y(st.m * 0.5 + st.c), X(3.5), Y(st.m * 3.5 + st.c), 'stroke:#2f6fae;stroke-width:1.8'); [1, 2, 3].forEach((x, i) => line(X(x), Y(f.y[i]), X(x), Y(f.yh[i]), 'stroke:#c0392b;stroke-width:1.5;stroke-dasharray:3 2')); }
      [1, 2, 3].forEach((x, i) => s.el('circle', { cx: X(x), cy: Y(f.y[i]), r: 4, style: 'fill:var(--text)' }));
    } else {
      title('tH'); const M0 = MAT[st.mat], cx = 170, cy = 97, k = 58, a1 = M0.al * D2R, pts = [], R = 60, RL = 64;
      for (let i = 0; i <= 72; i++) { const t = i / 72 * 2 * Math.PI, u = Math.cos(t) / Math.sqrt(M0.l1), v = Math.sin(t) / Math.sqrt(M0.l2); pts.push([cx + k * (u * Math.cos(a1) - v * Math.sin(a1)), cy - k * (u * Math.sin(a1) + v * Math.cos(a1))]); }
      s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L') + 'Z', style: 'fill:#9fc4ef;fill-opacity:0.35;stroke:#2f6fae;stroke-width:1.4' });
      line(cx - R, cy, cx + R, cy, 'stroke:var(--muted)'); line(cx, cy + R, cx, cy - R, 'stroke:var(--muted)'); s.txt(cx + R, cy + 13, 'x', 8, 'end', 'var(--muted)', 600); s.txt(cx - 8, cy - R + 8, 'y', 8, 'end', 'var(--muted)', 600);
      if (!st.hide) { const p = st.phi * D2R; line(cx - R * Math.cos(p), cy + R * Math.sin(p), cx + R * Math.cos(p), cy - R * Math.sin(p), 'stroke:#e08a3c;stroke-width:1.8'); line(cx + R * Math.sin(p), cy + R * Math.cos(p), cx - R * Math.sin(p), cy - R * Math.cos(p), 'stroke:#8e44ad;stroke-width:1.8');
        s.txt(cx + RL * Math.cos(p), cy - RL * Math.sin(p) - 5, 'x′', 9, 'middle', '#e08a3c', 700); s.txt(cx - RL * Math.sin(p), cy - RL * Math.cos(p) - 5, 'y′', 9, 'middle', '#8e44ad', 700); }
      
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'order', 'ang', 't', 'axis', 'psi', 'th', 'roll', 'ds', 'm', 'c', 'mat', 'phi'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { comp: [V(1.7, 1.6, 2.1), V(0, 0.75, 0)], gimbal: [V(1.6, 1.5, 2.0), V(0, 0.8, 0)], proj: [V(1.9, 1.35, 1.7), V(0.35, 0.45, -0.4)], pat: [V(1.4, 1.6, 1.9), V(0, 0.75, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.comp[0], target: CAM.comp[1], fov: 34, minDistance: 0.5, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const M2T = p => V(p[0], p[2], -p[1]);
  const m4 = R => { const m = new THREE.Matrix4(), a = [[R[0][0], R[0][2], -R[0][1]], [R[2][0], R[2][2], -R[2][1]], [-R[1][0], -R[1][2], R[1][1]]];
    m.set(a[0][0], a[0][1], a[0][2], 0, a[1][0], a[1][1], a[1][2], 0, a[2][0], a[2][1], a[2][2], 0, 0, 0, 0, 1); return m; };
  const arrow = (from, dir, len, col, parent = dyn) => { const a = new THREE.ArrowHelper(dir.clone().normalize(), from, len, col, Math.min(0.08, len * 0.25), Math.min(0.045, len * 0.14)); parent.add(a); return a; };
  const lb = [0, 1, 2, 3, 4, 5].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const axesM = (O, len) => { [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { arrow(O, M2T(e), len, 0x888888); label(i, O.clone().add(M2T(e).multiplyScalar(len + 0.06)), 'x' + ['₁', '₂', '₃'][i]); }); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.order, st.ang, st.t, st.axis, st.psi, st.th, st.roll, st.ds, st.m, st.c, st.mat, st.phi, st.hide]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    const O = V(0, 0.75, 0);
    if (M === 'comp') {
      axesM(O, 0.75);
      const g = new THREE.Group(); g.position.copy(O); dyn.add(g);
      [[0, 0, 0, 0xe08a3c], [0.22, 0, 0, 0xc0392b], [0.44, 0, 0, 0xc0392b], [0, 0.22, 0, 0x2e8b57], [0, 0, 0.22, 0x2f6fae]].forEach(([x, y, z, c]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), mat(c)); b.position.copy(M2T([x, y, z])); g.add(b); });
      g.matrixAutoUpdate = false; g.matrix.copy(new THREE.Matrix4().makeTranslation(O.x, O.y, O.z).multiply(m4(compR(st.order, st.ang, st.t))));
      if (st.axis && st.t === 2 && !st.hide) { const aa = axisAngle(compR(st.order, st.ang, 2)); if (aa.v) { const d = M2T(aa.v); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.8, 8), mat(0xf1c40f, { emissive: 0x806000 })); l.position.copy(O); l.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); dyn.add(l); label(3, O.clone().add(d.clone().multiplyScalar(0.92)), T(L3('Drehachse', '旋转轴', 'axis'))); } }
    } else if (M === 'gimbal') {
      const ring = (r, col, tube = 0.014) => new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 96), mat(col, { metalness: 0.3 }));
      const Ry = gimbalR(st.psi, 0, 0), Rp = gimbalR(st.psi, st.th, 0), Rr = gimbalR(st.psi, st.th, st.roll);
      const place = (obj, R) => { obj.matrixAutoUpdate = false; obj.matrix.copy(new THREE.Matrix4().makeTranslation(O.x, O.y, O.z).multiply(m4(R))); dyn.add(obj); };
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 10), mat(0x555555)); stand.position.set(0, O.y - 0.7, 0); dyn.add(stand);
      const outer = new THREE.Group(), o1 = ring(0.62, 0xc0392b); o1.rotation.x = Math.PI / 2; o1.rotation.y = 0; const og = new THREE.Group(); og.add(o1); o1.rotation.set(0, 0, 0); o1.quaternion.setFromUnitVectors(V(0, 0, 1), M2T([0, 1, 0])); outer.add(og); place(outer, Ry);
      const middle = new THREE.Group(), m1 = ring(0.52, 0x2e8b57); m1.quaternion.setFromUnitVectors(V(0, 0, 1), M2T([0, 0, 1])); middle.add(m1); place(middle, Rp);
      const inner = new THREE.Group(), i1 = ring(0.42, 0x2f6fae); i1.quaternion.setFromUnitVectors(V(0, 0, 1), M2T([0, 1, 0])); inner.add(i1);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.56, 14), mat(0xdddddd)); body.quaternion.setFromUnitVectors(V(0, 1, 0), M2T([1, 0, 0])); inner.add(body);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 14), mat(0xc0392b)); nose.quaternion.setFromUnitVectors(V(0, 1, 0), M2T([1, 0, 0])); nose.position.copy(M2T([0.33, 0, 0])); inner.add(nose);
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.012, 0.6), mat(0x9fb8d8)); inner.add(wing);
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.01), mat(0xe08a3c)); fin.position.copy(M2T([-0.22, 0, 0.06])); inner.add(fin);
      place(inner, Rr);
      const yawAx = M2T([0, 0, 1]), rollAx = M2T(app(Rr, [1, 0, 0])), pitchAx = M2T(app(Rp, [0, 1, 0]));
      const axl = (d, col, len) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, len, 8), mat(col, { emissive: col, emissiveIntensity: 0.3 })); l.position.copy(O); l.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); dyn.add(l); };
      axl(yawAx, 0xc0392b, 1.6); label(0, O.clone().add(V(0, 0.82, 0)), T(STR.yaw));
      if (!st.hide) { axl(pitchAx, 0x2e8b57, 1.35); axl(rollAx, 0x2f6fae, 1.15); label(1, O.clone().add(pitchAx.clone().multiplyScalar(0.7)), T(STR.pitch)); label(2, O.clone().add(rollAx.clone().multiplyScalar(-0.6)), T(STR.rollA)); }
    } else if (M === 'proj') {
      const S = 0.25, O3 = V(0, 0.05, 0), P = p => M2T(p.map(x => x * S)).add(O3);
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { arrow(O3, M2T(e), 3.6 * S, 0x888888); label(i, P(e.map(x => x * 3.8)), 'y' + ['₁', '₂', '₃'][i]); });
      const a = [1, 1, 1], b = [1, 2, 3], pl = (s1, t1) => P(a.map((x, i) => s1 * x + t1 * b[i]));
      const g = new THREE.BufferGeometry(), q = [pl(-1, 0), pl(3, 0), pl(3, 1.3), pl(-1, 1.3)].map(p => p.toArray()).flat(), qp = [-1.6, -0.2, 1.6, 0.4, 1.6, 1.4, -1.6, 0.8];
      void qp; const corners = [pl(-0.2, -0.2), pl(2.2, -0.2), pl(2.2, 0.8), pl(-0.2, 0.8)];
      g.setFromPoints([corners[0], corners[1], corners[2], corners[0], corners[2], corners[3]]); g.computeVertexNormals(); void q;
      dyn.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x9fc4ef, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })));
      label(3, pl(2.0, 0.2), T(STR.plane));
      const f = fit(st.ds, st.m, st.c);
      arrow(O3, P(f.y).sub(O3), P(f.y).distanceTo(O3), 0x222222); label(4, P(f.y).add(V(0, 0.05, 0)), 'y');
      if (!st.hide) { arrow(O3, P(f.yh).sub(O3), Math.max(0.02, P(f.yh).distanceTo(O3)), 0x2f6fae);
        const rl = new THREE.Line(new THREE.BufferGeometry().setFromPoints([P(f.yh), P(f.y)]), new THREE.LineDashedMaterial({ color: 0xc0392b, dashSize: 0.04, gapSize: 0.025 })); rl.computeLineDistances(); dyn.add(rl);
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.025, 14, 10), mat(0x2f6fae)); dot.position.copy(P(f.yh)); dyn.add(dot); label(5, P(f.yh).add(V(0, -0.07, 0)), 'ŷ'); }
    } else {
      const M0 = MAT[st.mat], S = 0.55, geo = new THREE.SphereGeometry(1, 48, 32), e = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x9fc4ef, transparent: true, opacity: 0.55, roughness: 0.4, depthWrite: false }));
      e.scale.set(S / Math.sqrt(M0.l1), S / Math.sqrt(M0.l3), S / Math.sqrt(M0.l2)); e.rotation.y = M0.al * D2R; e.position.copy(O); dyn.add(e);
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((v, i) => arrow(O, M2T(v), 0.8, 0x888888));
      label(0, O.clone().add(M2T([0.86, 0, 0])), 'x'); label(1, O.clone().add(M2T([0, 0.86, 0])), 'y'); label(2, O.clone().add(M2T([0, 0, 0.86])), 'z');
      if (!st.hide) { const p = st.phi * D2R; arrow(O, M2T([Math.cos(p), Math.sin(p), 0]), 0.85, 0xe08a3c); arrow(O, M2T([-Math.sin(p), Math.cos(p), 0]), 0.85, 0x8e44ad);
        label(3, O.clone().add(M2T([0.95 * Math.cos(p), 0.95 * Math.sin(p), 0])), 'x′'); label(4, O.clone().add(M2T([-0.95 * Math.sin(p), 0.95 * Math.cos(p), 0])), 'y′'); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.achsen3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
