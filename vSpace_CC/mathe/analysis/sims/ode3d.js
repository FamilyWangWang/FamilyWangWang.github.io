/* Analysis – Differentialgleichungen im Raum (ES module).
   mode 'slope' : y' = f(x, y) on 0 ≤ x ≤ 4, −1 ≤ y ≤ 3 as a vertical board with the slope field (short bars).
                  fn 'grow' y' = 0.5·y · 'logi' y' = y·(2 − y)/2 · 'lin' y' = x − y. Start y(0) = y0 (−1 … 3, step 0.25).
                  The exact solution (RK4, step 0.001) is a red tube with a marble running along it; euler: Euler's method with step h (0.1 … 1, step 0.1) as a blue polyline.
   mode 'lv'    : Lotka–Volterra x' = (0.8 − e)·x − 0.4·x·y, y' = 0.2·x·y − (0.6 + e)·y (x prey, y predators, e fishing rate 0 … 0.4 step 0.05),
                  start x0 0.5 … 8, y0 0.5 … 6 (step 0.5), t = 0 … 30 (RK4, dt 0.005). Equilibrium x* = (0.6 + e)/0.2, y* = (0.8 − e)/0.4.
                  3D: the curve (t, x, y); proj: shadows x(t) on the floor, y(t) on the back wall and the orbit (x, y) on the left wall.
   mode 'pend'  : two pendulums (ω0 = π s⁻¹, T0 = 2 s) coupled by a spring, coupling c = κ/ω0² (0 … 0.3, step 0.02), start angles a1, a2 (−10° … 10°, step 1°).
                  Normal modes ω1 = ω0 (in phase), ω2 = ω0·√(1 + 2c) (opposite phase); beat period Tb = 2π/(ω2 − ω1).
   mode 'lorenz': x' = 10(y − x), y' = x(ρ − z) − y, z' = xy − 8z/3, start (1, 1, 1), t = 0 … 40 (RK4, dt 0.005), ρ 0.5 … 30 (step 0.5).
                  twin: second start (1 + ε, 1, 1), ε = 10^le (le −8 … −2).
   apply(cfg) keys: mode, fn, y0, euler, h, x0, ly0, e, proj, a1, a2, c, rho, twin, le, hide, reset, locked
   seen: 's:<fn>:<y0>' · 'eq:<fn>:<y0>' (constant solution) · 'eu:<fn>:<y0>:<h>' (euler on) · 'acc:<fn>' (euler on, |error at x = 4| < 0.05)
         'lv:<x0>:<ly0>:<e>' · 'still:<e>' (start in equilibrium) · 'proj'
         'pd:<a1>:<a2>:<c>' · 'm1' / 'm2' (pure in-phase / opposite-phase mode, c > 0) · 'beat:<c>' (one start angle 0, the other not, c > 0)
         'lz:<rho>' · 'beh:<origin|fix|chaos>:<rho>' · 'tw:<rho>:<le>' · 'div:<rho>:<le>' (twins more than 1 apart before t = 40).
   Registers window.Sims.ode3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
import { sprite, arrow } from '../../vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sg = v => (v < 0 ? '−' : '') + N(Math.abs(v), Number.isInteger(v) ? 0 : 2);
/* ---------- slope fields ---------- */
export const FN = { grow: { f: (x, y) => 0.5 * y, tx: "y' = 0,5·y" }, logi: { f: (x, y) => y * (2 - y) / 2, tx: "y' = y·(2 − y)/2" }, lin: { f: (x, y) => x - y, tx: "y' = x − y" } };
export function exact(fn, y0, h = 0.001) { const f = FN[fn].f, P = [[0, y0]]; let x = 0, y = y0; const n = Math.round(4 / h);
  for (let i = 0; i < n; i++) { const k1 = f(x, y), k2 = f(x + h / 2, y + h / 2 * k1), k3 = f(x + h / 2, y + h / 2 * k2), k4 = f(x + h, y + h * k3); y += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); x += h; if (i % 10 === 9) P.push([x, y]); if (Math.abs(y) > 50) break; } return P; }
export function euler(fn, y0, h) { const f = FN[fn].f, P = [[0, y0]]; let x = 0, y = y0; const n = Math.round(4 / h); for (let i = 0; i < n; i++) { y += h * f(x, y); x = +(x + h).toFixed(10); P.push([x, y]); if (Math.abs(y) > 50) break; } return P; }
/* ---------- Lotka–Volterra ---------- */
export function lv(x0, y0, e, tEnd = 30, dt = 0.005) {
  const a = 0.8 - e, g = 0.6 + e, F = (x, y) => [a * x - 0.4 * x * y, 0.2 * x * y - g * y], P = [[0, x0, y0]]; let x = x0, y = y0, t = 0; const n = Math.round(tEnd / dt);
  for (let i = 0; i < n; i++) { const k1 = F(x, y), k2 = F(x + dt / 2 * k1[0], y + dt / 2 * k1[1]), k3 = F(x + dt / 2 * k2[0], y + dt / 2 * k2[1]), k4 = F(x + dt * k3[0], y + dt * k3[1]);
    x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); t += dt; if (i % 4 === 3) P.push([t, x, y]); } return P; }
export function lvStats(P) { // maxima of x, period, means over whole periods, first maxima of x and y
  const mx = [], my = []; for (let i = 1; i < P.length - 1; i++) { if (P[i][1] > P[i - 1][1] && P[i][1] >= P[i + 1][1]) mx.push(i); if (P[i][2] > P[i - 1][2] && P[i][2] >= P[i + 1][2]) my.push(i); }
  if (mx.length < 2) return null; const i0 = mx[0], i1 = mx[mx.length - 1]; let sx = 0, sy = 0; for (let i = i0; i < i1; i++) { sx += P[i][1]; sy += P[i][2]; }
  return { T: (P[i1][0] - P[i0][0]) / (mx.length - 1), mx: sx / (i1 - i0), my: sy / (i1 - i0), tx: P[mx[0]][0], ty: my.length ? P[my[0]][0] : NaN, xmax: P[mx[0]][1], ymax: my.length ? P[my[0]][2] : NaN };
}
/* ---------- coupled pendulums ---------- */
const W0 = Math.PI;
export const omegas = c => [W0, W0 * Math.sqrt(1 + 2 * c)];
export function angles(a1, a2, c, t) { const [w1, w2] = omegas(c), q1 = (a1 + a2) / 2, q2 = (a1 - a2) / 2; return [q1 * Math.cos(w1 * t) + q2 * Math.cos(w2 * t), q1 * Math.cos(w1 * t) - q2 * Math.cos(w2 * t)]; }
/* ---------- Lorenz ---------- */
export function lorenz(rho, x0 = 1, tEnd = 40, dt = 0.005) {
  const F = (x, y, z) => [10 * (y - x), x * (rho - z) - y, x * y - 8 / 3 * z]; let x = x0, y = 1, z = 1; const n = Math.round(tEnd / dt), P = new Float32Array((n / 2 + 1) * 3); P[0] = x; P[1] = y; P[2] = z; let j = 3;
  for (let i = 0; i < n; i++) { const k1 = F(x, y, z), k2 = F(x + dt / 2 * k1[0], y + dt / 2 * k1[1], z + dt / 2 * k1[2]), k3 = F(x + dt / 2 * k2[0], y + dt / 2 * k2[1], z + dt / 2 * k2[2]), k4 = F(x + dt * k3[0], y + dt * k3[1], z + dt * k3[2]);
    x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); z += dt / 6 * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]); if (i % 2 === 1) { P[j++] = x; P[j++] = y; P[j++] = z; } }
  return P; // every 0.01 time units
}
export function lzBehaviour(rho, P) {
  const n = P.length / 3, last = [P[3 * n - 3], P[3 * n - 2], P[3 * n - 1]]; let spread = 0; for (let i = n - 500; i < n; i++) spread = Math.max(spread, Math.hypot(P[3 * i] - last[0], P[3 * i + 1] - last[1], P[3 * i + 2] - last[2]));
  if (spread > 0.5) return 'chaos'; return Math.hypot(...last) < 0.5 ? 'origin' : 'fix';
}

const STR = {
  fn: L3('Differentialgleichung', '微分方程', 'Differential equation'), y0: L3('Startwert y(0)', '初值 y(0)', 'Initial value y(0)'), euler: L3('Euler-Verfahren zeigen', '显示欧拉法', 'Show Euler\'s method'), h: L3('Schrittweite h', '步长 h', 'Step size h'),
  x0: L3('Beute zu Beginn x(0)', '初始猎物 x(0)', 'Prey at start x(0)'), ly0: L3('Räuber zu Beginn y(0)', '初始捕食者 y(0)', 'Predators at start y(0)'), e: L3('Fischfang e', '捕捞率 e', 'Fishing e'), proj: L3('Schatten auf die Wände', '投影到墙上', 'Shadows on the walls'),
  a1: L3('Startauslenkung Pendel 1', '摆 1 的初始偏角', 'Start angle pendulum 1'), a2: L3('Startauslenkung Pendel 2', '摆 2 的初始偏角', 'Start angle pendulum 2'), c: L3('Kopplung c (Feder)', '耦合 c（弹簧）', 'Coupling c (spring)'),
  rho: L3('Parameter ρ', '参数 ρ', 'Parameter ρ'), twin: L3('Zwilling mit winzig anderem Start', '初值极微小不同的“双胞胎”', 'Twin with a tiny different start'), le: L3('Startunterschied ε', '初值差 ε', 'Start difference ε'),
  roS: L3('{f} · y(0) = {y0} · exakt: y(4) = {ye}', '{f} · y(0) = {y0} · 精确值：y(4) = {ye}', '{f} · y(0) = {y0} · exact: y(4) = {ye}'),
  roX: L3('{f} · y(0) = {y0} · y fällt schon vor x = 4 über alle Grenzen', '{f} · y(0) = {y0} · y 在 x = 4 之前就已无限下降', '{f} · y(0) = {y0} · y falls without bound before x = 4'), roE: L3(' · Euler (h = {h}): y(4) ≈ {yh} · Fehler {err}', ' · 欧拉法（h = {h}）：y(4) ≈ {yh} · 误差 {err}', ' · Euler (h = {h}): y(4) ≈ {yh} · error {err}'),
  roLV: L3('Gleichgewicht x* = {xs}, y* = {ys} · Periode ≈ {T} · Mittelwerte: Beute {mx}, Räuber {my} · erstes Maximum: Beute bei t = {tx}, Räuber bei t = {ty}', '平衡点 x* = {xs}，y* = {ys} · 周期 ≈ {T} · 平均值：猎物 {mx}，捕食者 {my} · 第一个极大值：猎物在 t = {tx}，捕食者在 t = {ty}', 'equilibrium x* = {xs}, y* = {ys} · period ≈ {T} · means: prey {mx}, predators {my} · first maximum: prey at t = {tx}, predators at t = {ty}'),
  roLV0: L3('Gleichgewicht x* = {xs}, y* = {ys} · Start im Gleichgewicht: beide Populationen bleiben konstant', '平衡点 x* = {xs}，y* = {ys} · 从平衡点出发：两个种群保持不变', 'equilibrium x* = {xs}, y* = {ys} · start at equilibrium: both populations stay constant'),
  roP: L3('ω₁ = {w1} s⁻¹ (gleichphasig, T₁ = {T1} s) · ω₂ = {w2} s⁻¹ (gegenphasig, T₂ = {T2} s) · Schwebungsperiode {Tb}', 'ω₁ = {w1} s⁻¹（同相，T₁ = {T1} s）· ω₂ = {w2} s⁻¹（反相，T₂ = {T2} s）· 拍周期 {Tb}', 'ω₁ = {w1} s⁻¹ (in phase, T₁ = {T1} s) · ω₂ = {w2} s⁻¹ (opposite phase, T₂ = {T2} s) · beat period {Tb}'),
  noBeat: L3('keine (ungekoppelt)', '无（未耦合）', 'none (uncoupled)'),
  roL: L3('ρ = {rho} · Verhalten: {beh}', 'ρ = {rho} · 行为：{beh}', 'ρ = {rho} · behaviour: {beh}'), roTw: L3(' · Zwillinge (ε = {eps}): {div}', ' · 双胞胎（ε = {eps}）：{div}', ' · twins (ε = {eps}): {div}'),
  behO: { origin: L3('läuft in den Ursprung', '趋于原点', 'runs into the origin'), fix: L3('kommt in einem Fixpunkt C± zur Ruhe', '停在不动点 C± 上', 'comes to rest at a fixed point C±'), chaos: L3('kommt nicht zur Ruhe (chaotisch)', '不会静止（混沌）', 'never comes to rest (chaotic)') },
  divY: L3('ab t ≈ {t} mehr als 1 voneinander entfernt', '从 t ≈ {t} 起相距超过 1', 'more than 1 apart from t ≈ {t}'), divN: L3('bleiben bis t = 40 dicht beieinander (Abstand {d})', '直到 t = 40 都很接近（距离 {d}）', 'stay close until t = 40 (distance {d})'),
  tS: L3('Richtungsfeld und Lösungskurve', '方向场与解曲线', 'Slope field and solution curve'), tLV: L3('Beute x (grün) und Räuber y (rot) über der Zeit', '猎物 x（绿）和捕食者 y（红）随时间变化', 'Prey x (green) and predators y (red) over time'),
  tP: L3('Auslenkungen θ₁ (blau) und θ₂ (rot), 0 … 40 s', '偏角 θ₁（蓝）和 θ₂（红），0 … 40 s', 'Angles θ₁ (blue) and θ₂ (red), 0 … 40 s'), tL: L3('x(t) der Lorenz-Bahn (Zwilling orange)', '洛伦兹轨道的 x(t)（双胞胎为橙色）', 'x(t) of the Lorenz orbit (twin orange)'),
  prey: L3('Beute x', '猎物 x', 'prey x'), pred: L3('Räuber y', '捕食者 y', 'predators y'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const GREEN = '#2f8a4a', RED = '#c44832', BLUE = '#2f6fae', ORANGE = '#e08a2c';

function makeFlat(init) {
  const st = Object.assign({ mode: 'slope', fn: 'grow', y0: 0.5, euler: false, h: 0.5, x0: 5, ly0: 2, e: 0, proj: false, a1: 10, a2: 0, c: 0.1, rho: 28, twin: false, le: -6, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {}; const cache = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt, dd = 2) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = +(Math.round(v / step) * step).toFixed(dd); }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.fn = Controls.segmented({ label: () => T(STR.fn), value: st.fn, options: Object.keys(FN).map(k => ({ value: k, label: () => FN[k].tx.replace('0,5', I18N.lang === 'de' ? '0,5' : '0.5') })), onChange: guard('fn', v => { st.fn = v; }) });
    ctl.y0 = sl('y0', -1, 3, 0.25, sg); ctl.euler = tg('euler'); ctl.h = sl('h', 0.1, 1, 0.1, v => N(v, 1), 1);
    ctl.x0 = sl('x0', 0.5, 8, 0.5, v => N(v, 1), 1); ctl.ly0 = sl('ly0', 0.5, 6, 0.5, v => N(v, 1), 1); ctl.e = sl('e', 0, 0.4, 0.05, v => N(v, 2)); ctl.proj = tg('proj');
    ctl.a1 = sl('a1', -10, 10, 1, v => sg(v) + '°', 0); ctl.a2 = sl('a2', -10, 10, 1, v => sg(v) + '°', 0); ctl.c = sl('c', 0, 0.3, 0.02, v => N(v, 2));
    ctl.rho = sl('rho', 0.5, 30, 0.5, v => N(v, 1), 1); ctl.twin = tg('twin'); ctl.le = sl('le', -8, -2, 1, v => '10' + ['⁻⁸', '⁻⁷', '⁻⁶', '⁻⁵', '⁻⁴', '⁻³', '⁻²'][v + 8], 0);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { slope: ['fn', 'y0', 'euler', 'h'], lv: ['x0', 'ly0', 'e', 'proj'], pend: ['a1', 'a2', 'c'], lorenz: ['rho', 'twin', 'le'] };
  const visible = k => VIS[st.mode].includes(k) && !(k === 'h' && !st.euler) && !(k === 'le' && !st.twin);
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = visible(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'slope') {
      const E = exact(st.fn, st.y0), ye = E[E.length - 1]; see(`s:${st.fn}:${st.y0}`); cache.ex = E;
      if ((st.fn === 'grow' && st.y0 === 0) || (st.fn === 'logi' && (st.y0 === 0 || st.y0 === 2))) see(`eq:${st.fn}:${st.y0}`);
      const fin = ye[0] > 3.999; ro = T(fin ? STR.roS : STR.roX).replace('{f}', FN[st.fn].tx.replace('0,5', I18N.lang === 'de' ? '0,5' : '0.5')).replace('{y0}', sg(st.y0)).replace('{ye}', N(ye[1], 3));
      if (st.euler && !fin) cache.eu = euler(st.fn, st.y0, st.h);
      else if (st.euler) { const P = euler(st.fn, st.y0, st.h), yh = P[P.length - 1]; cache.eu = P; see(`eu:${st.fn}:${st.y0}:${st.h}`); const err = Math.abs(yh[1] - ye[1]); if (fin && err < 0.05) see('acc:' + st.fn);
        ro += T(STR.roE).replace('{h}', N(st.h, 1)).replace('{yh}', N(yh[1], 3)).replace('{err}', N(err, 3)); }
    } else if (M === 'lv') {
      const xs = (0.6 + st.e) / 0.2, ys = (0.8 - st.e) / 0.4; see(`lv:${st.x0}:${st.ly0}:${st.e}`); if (st.proj) see('proj');
      const P = lv(st.x0, st.ly0, st.e); cache.lv = P;
      if (Math.abs(st.x0 - xs) < 1e-9 && Math.abs(st.ly0 - ys) < 1e-9) { see('still:' + st.e); ro = T(STR.roLV0).replace('{xs}', N(xs, 2)).replace('{ys}', N(ys, 2)); }
      else { const S = lvStats(P); ro = S ? T(STR.roLV).replace('{xs}', N(xs, 2)).replace('{ys}', N(ys, 2)).replace('{T}', N(S.T, 1)).replace('{mx}', N(S.mx, 2)).replace('{my}', N(S.my, 2)).replace('{tx}', N(S.tx, 1)).replace('{ty}', N(S.ty, 1)) : ''; }
    } else if (M === 'pend') {
      const [w1, w2] = omegas(st.c); see(`pd:${st.a1}:${st.a2}:${st.c}`);
      if (st.c > 0 && st.a1 !== 0 && st.a1 === st.a2) see('m1'); if (st.c > 0 && st.a1 !== 0 && st.a1 === -st.a2) see('m2'); if (st.c > 0 && (st.a1 === 0) !== (st.a2 === 0)) see('beat:' + st.c);
      ro = T(STR.roP).replace('{w1}', N(w1, 3)).replace('{w2}', N(w2, 3)).replace('{T1}', N(2 * Math.PI / w1, 2)).replace('{T2}', N(2 * Math.PI / w2, 2)).replace('{Tb}', st.c > 0 ? N(2 * Math.PI / (w2 - w1), 1) + ' s' : T(STR.noBeat));
    } else {
      if (cache.rho !== st.rho) { cache.rho = st.rho; cache.P = lorenz(st.rho); cache.key2 = ''; } const beh = lzBehaviour(st.rho, cache.P); see(`lz:${st.rho}`); see(`beh:${beh}:${st.rho}`);
      ro = T(STR.roL).replace('{rho}', N(st.rho, 1)).replace('{beh}', T(STR.behO[beh]));
      if (st.twin) { const k2 = st.rho + ':' + st.le; if (cache.key2 !== k2) { cache.key2 = k2; cache.Q = lorenz(st.rho, 1 + Math.pow(10, st.le)); }
        see(`tw:${st.rho}:${st.le}`); const P = cache.P, Q = cache.Q, n = P.length / 3; let td = -1; for (let i = 0; i < n; i++) if (Math.hypot(P[3 * i] - Q[3 * i], P[3 * i + 1] - Q[3 * i + 1], P[3 * i + 2] - Q[3 * i + 2]) > 1) { td = i * 0.01; break; }
        if (td >= 0) see(`div:${st.rho}:${st.le}`); const dEnd = Math.hypot(P[3 * n - 3] - Q[3 * n - 3], P[3 * n - 2] - Q[3 * n - 2], P[3 * n - 1] - Q[3 * n - 1]);
        ro += T(STR.roTw).replace('{eps}', '10' + ['⁻⁸', '⁻⁷', '⁻⁶', '⁻⁵', '⁻⁴', '⁻³', '⁻²'][st.le + 8]).replace('{div}', td >= 0 ? T(STR.divY).replace('{t}', N(td, 1)) : T(STR.divN).replace('{d}', dEnd < 0.001 ? dEnd.toExponential(1).replace('.', I18N.lang === 'de' ? ',' : '.') : N(dEnd, 3))); }
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 180'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(''), style });
    const axes = (x0, x1, y0, y1, xl) => { line(x0, y0, x1, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y1, 'stroke:var(--muted)'); s.txt(x1, y0 - 4, xl, 8, 'end', 'var(--muted)', 600); };
    if (M === 'slope') {
      s.txt(170, 12, T(STR.tS), 9, 'middle', 'var(--muted)', 600); const X = x => 40 + x * 70, Y = y => 150 - (y + 1) * 32, clipY = y => Math.max(-1.3, Math.min(3.3, y));
      line(40, Y(0), 320, Y(0), 'stroke:var(--muted)'); line(40, 22, 40, 154, 'stroke:var(--muted)'); s.txt(320, Y(0) - 4, 'x', 8, 'end', 'var(--muted)', 600);
      [1, 2, 3, 4].forEach(x => s.txt(X(x), Y(0) + 10, String(x), 7, 'middle', 'var(--muted)', 500)); [-1, 1, 2, 3].forEach(y => s.txt(36, Y(y) + 3, sg(y), 7, 'end', 'var(--muted)', 500));
      for (let i = 0; i <= 16; i++) for (let j = 0; j <= 16; j++) { const x = i * 0.25, y = -1 + j * 0.25, m = FN[st.fn].f(x, y), a = Math.atan(m * 32 / 70), L = 6; line(X(x) - L * Math.cos(a), Y(y) + L * Math.sin(a), X(x) + L * Math.cos(a), Y(y) - L * Math.sin(a), 'stroke:var(--muted);opacity:0.55'); }
      if (!st.hide || st.euler) path((cache.ex || []).map(p => [X(p[0]), Y(clipY(p[1]))]), `fill:none;stroke:${RED};stroke-width:2`);
      if (st.euler && !st.hide && cache.eu) { path(cache.eu.map(p => [X(p[0]), Y(clipY(p[1]))]), `fill:none;stroke:${BLUE};stroke-width:1.5`); cache.eu.forEach(p => { if (p[1] > -1.3 && p[1] < 3.3) s.el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 2.2, style: `fill:${BLUE}` }); }); }
    } else if (M === 'lv') {
      s.txt(170, 12, T(STR.tLV), 9, 'middle', 'var(--muted)', 600); const X = t => 36 + t * 9.6, Y = v => 160 - v * 16; axes(36, 330, 160, 20, 't');
      [10, 20, 30].forEach(t => s.txt(X(t), 170, String(t), 7, 'middle', 'var(--muted)', 500)); [2, 4, 6, 8].forEach(v => s.txt(32, Y(v) + 3, String(v), 7, 'end', 'var(--muted)', 500));
      const P = cache.lv || []; path(P.filter((p, i) => i % 5 === 0).map(p => [X(p[0]), Y(Math.min(8.6, p[1]))]), `fill:none;stroke:${GREEN};stroke-width:1.6`); path(P.filter((p, i) => i % 5 === 0).map(p => [X(p[0]), Y(Math.min(8.6, p[2]))]), `fill:none;stroke:${RED};stroke-width:1.6`);
      if (!st.hide) { const xs = (0.6 + st.e) / 0.2, ys = (0.8 - st.e) / 0.4; line(36, Y(xs), 330, Y(xs), `stroke:${GREEN};stroke-dasharray:3 3;opacity:0.7`); line(36, Y(ys), 330, Y(ys), `stroke:${RED};stroke-dasharray:3 3;opacity:0.7`); }
    } else if (M === 'pend') {
      s.txt(170, 12, T(STR.tP), 9, 'middle', 'var(--muted)', 600); const X = t => 30 + t * 7.5, Y1 = v => 55 - v * 2.8, Y2 = v => 130 - v * 2.8;
      line(30, 55, 330, 55, 'stroke:var(--muted);opacity:0.5'); line(30, 130, 330, 130, 'stroke:var(--muted);opacity:0.5'); [10, 20, 30, 40].forEach(t => s.txt(X(t), 170, t + ' s', 7, 'middle', 'var(--muted)', 500));
      s.txt(26, 58, 'θ₁', 8, 'end', BLUE, 700); s.txt(26, 133, 'θ₂', 8, 'end', RED, 700);
      const A = [], B = []; for (let i = 0; i <= 800; i++) { const t = i / 20, [p, q] = angles(st.a1, st.a2, st.c, t); A.push([X(t), Y1(p)]); B.push([X(t), Y2(q)]); }
      path(A, `fill:none;stroke:${BLUE};stroke-width:1`); path(B, `fill:none;stroke:${RED};stroke-width:1`);
      if (cache.tp != null) line(X(cache.tp % 40), 20, X(cache.tp % 40), 160, 'stroke:#222;stroke-dasharray:2 3');
    } else {
      s.txt(170, 12, T(STR.tL), 9, 'middle', 'var(--muted)', 600); const X = t => 30 + t * 7.5, Y = v => 95 - v * 3; axes(30, 332, 95, 20, 't'); line(30, 95, 30, 170, 'stroke:var(--muted)');
      [10, 20, 30, 40].forEach(t => s.txt(X(t), 104, String(t), 7, 'middle', 'var(--muted)', 500)); [-20, 20].forEach(v => s.txt(26, Y(v) + 3, sg(v), 7, 'end', 'var(--muted)', 500));
      const pts = (P) => { const A = []; for (let i = 0; i < P.length / 3; i += 2) A.push([X(i * 0.01), Y(P[3 * i])]); return A; };
      if (cache.P) path(pts(cache.P), `fill:none;stroke:${BLUE};stroke-width:0.9`); if (st.twin && cache.Q && !st.hide) path(pts(cache.Q), `fill:none;stroke:${ORANGE};stroke-width:0.9;opacity:0.85`);
    }
  }
  return {
    get state() { return st; },
    cache,
    redraw() { if (st.mode === 'pend') draw(); },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'fn', 'y0', 'euler', 'h', 'x0', 'ly0', 'e', 'proj', 'a1', 'a2', 'c', 'rho', 'twin', 'le'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      cache.t0 = null; update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { slope: [V3(0.15, 0.75, 2.1), V3(0, 0.62, 0)], lv: [V3(1.05, 1.05, 1.95), V3(0, 0.45, 0)], pend: [V3(0.25, 0.75, 1.9), V3(0, 0.55, 0)], lorenz: [V3(-1.35, 0.95, 1.55), V3(0, 0.62, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.slope[0], target: CAM.slope[1], fov: 34, minDistance: 0.5, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { slope: new THREE.Group(), lv: new THREE.Group(), pend: new THREE.Group(), lorenz: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const dispose = g => { while (g.children.length) { const c = g.children.pop(); c.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); } };
  const tube = (pts, c, r) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.min(800, pts.length * 2), r, 6), mat(c));
  const ball = (p, c, r) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat(c)); m.position.copy(p); return m; };
  const polyline = (pts, c, op = 1) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: c, transparent: op < 1, opacity: op }));
  /* slope */
  const SX = x => -0.8 + x * 0.4, SY = y => 0.3 + (y + 1) * 0.2, inS = y => y >= -1.05 && y <= 3.05;
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.88, 0.02), mat(0xf4f1e8)); board.position.set(0, 0.7, -0.012); G.slope.add(board);
  G.slope.add(arrow(V3(SX(0), SY(0), 0.002), V3(SX(4.25), SY(0), 0.002), 0x4c5a55, 0.004), arrow(V3(SX(0), SY(-1), 0.002), V3(SX(0), SY(3.2), 0.002), 0x4c5a55, 0.004));
  const sx = sprite('x', '#4c5a55', 0.08); sx.position.set(SX(4.3), SY(0) + 0.03, 0.01); const sy = sprite('y', '#4c5a55', 0.08); sy.position.set(SX(0) + 0.04, SY(3.2), 0.01); G.slope.add(sx, sy);
  for (let k = 1; k <= 4; k++) { const sp = sprite(String(k), '#4c5a55', 0.06); sp.position.set(SX(k), SY(0) - 0.035, 0.01); G.slope.add(sp); } [-1, 1, 2, 3].forEach(k => { const sp = sprite(sg(k), '#4c5a55', 0.06); sp.position.set(SX(0) - 0.04, SY(k), 0.01); G.slope.add(sp); });
  const NF = 17 * 17, bars = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.006, 0.006), mat(0x8a958f), NF); bars.frustumCulled = false; G.slope.add(bars);
  const sDyn = new THREE.Group(); G.slope.add(sDyn); const marble = ball(V3(0, 0, 0), 0xc44832, 0.022); G.slope.add(marble);
  /* lv: t → x, prey → z, predators → y */
  const LX = t => -0.9 + t * 0.06, LZ = v => -0.35 + v * 0.09, LYv = v => 0.12 + v * 0.11;
  const lvFloor = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.85), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, side: THREE.DoubleSide })); lvFloor.rotation.x = -Math.PI / 2; lvFloor.position.set(0.0, 0.118, 0.05); G.lv.add(lvFloor);
  const lvWall = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.85), new THREE.MeshStandardMaterial({ color: 0xeef2f4, side: THREE.DoubleSide })); lvWall.position.set(0, 0.54, -0.352); G.lv.add(lvWall);
  const lvSide = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.85), new THREE.MeshStandardMaterial({ color: 0xe9eef0, side: THREE.DoubleSide })); lvSide.rotation.y = Math.PI / 2; lvSide.position.set(-0.952, 0.54, 0.05); G.lv.add(lvSide);
  G.lv.add(arrow(V3(LX(0), 0.12, LZ(0)), V3(LX(31), 0.12, LZ(0)), 0x4c5a55, 0.004), arrow(V3(LX(0), 0.12, LZ(0)), V3(LX(0), 0.12, LZ(8.8)), 0x2f8a4a, 0.004), arrow(V3(LX(0), 0.12, LZ(0)), V3(LX(0), LYv(6.6), LZ(0)), 0xc44832, 0.004));
  const sTl = sprite('t', '#4c5a55', 0.08); sTl.position.set(LX(31.6), 0.15, LZ(0)); G.lv.add(sTl);
  const lPrey = bench.label(V3(LX(0), 0.12, LZ(8.8)), { offset: V3(0, 0.04, 0), fixed: true }), lPred = bench.label(V3(LX(0), LYv(5.8), LZ(0)), { offset: V3(0.13, 0, 0), fixed: true });
  const lvDyn = new THREE.Group(); G.lv.add(lvDyn); const lvHead = ball(V3(0, 0, 0), 0x222222, 0.018); G.lv.add(lvHead);
  /* pend */
  const PL = 0.62, PY = 1.0, PXs = [-0.2, 0.2];
  const beam = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.03, 0.05), mat(0x6b5a48)); beam.position.set(0, PY + 0.015, 0); G.pend.add(beam);
  [-0.38, 0.38].forEach(x => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, PY + 0.03, 0.05), mat(0x6b5a48)); post.position.set(x, (PY + 0.03) / 2, 0); G.pend.add(post); });
  const pends = PXs.map((x, i) => { const g = new THREE.Group(); g.position.set(x, PY, 0); const rodM = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, PL, 8), mat(0x555555)); rodM.position.y = -PL / 2; const bob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 24, 16), mat(i ? 0xc44832 : 0x2f6fae)); bob.position.y = -PL; g.add(rodM, bob); G.pend.add(g); return g; });
  const SPN = 60, spring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: SPN + 1 }, () => V3(0, 0, 0))), new THREE.LineBasicMaterial({ color: 0x333333 })); spring.frustumCulled = false; G.pend.add(spring);
  const SD = 0.42; // spring attachment distance down the rods
  /* lorenz: x → world x, y → world z, z → world y */
  const LS = 0.022, LW = (x, y, z) => V3(x * LS, 0.08 + z * LS, y * LS);
  const lzBase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 1.2), mat(0xf4f1e8)); lzBase.position.y = 0.06; G.lorenz.add(lzBase);
  const MAXP = 4001, lzA = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2f6fae })), lzB = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xe08a2c }));
  lzA.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAXP * 3), 3)); lzB.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAXP * 3), 3)); lzA.frustumCulled = lzB.frustumCulled = false; G.lorenz.add(lzA, lzB);
  const hA = ball(V3(0, 0, 0), 0x2f6fae, 0.02), hB = ball(V3(0, 0, 0), 0xe08a2c, 0.02); G.lorenz.add(hA, hB);
  const fixA = ball(V3(0, 0, 0), 0x222222, 0.012), fixB = ball(V3(0, 0, 0), 0x222222, 0.012), fix0 = ball(LW(0, 0, 0), 0x222222, 0.012); G.lorenz.add(fixA, fixB, fix0);
  let mode0 = '', k0 = '', tim = 0, revealed = 0;
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), one = V3(1, 1, 1);
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    lPrey.text = T(STR.prey); lPred.text = T(STR.pred); lPrey.show(M === 'lv'); lPred.show(M === 'lv');
    const key = JSON.stringify([M, st.fn, st.y0, st.euler, st.h, st.x0, st.ly0, st.e, st.proj, st.a1, st.a2, st.c, st.rho, st.twin, st.le, st.hide]); if (key === k0) return; k0 = key; tim = 0;
    if (M === 'slope') {
      let k = 0; for (let i = 0; i <= 16; i++) for (let j = 0; j <= 16; j++) { const x = i * 0.25, y = -1 + j * 0.25, m = FN[st.fn].f(x, y), a = Math.atan(m * 0.2 / 0.4); q.setFromAxisAngle(V3(0, 0, 1), a); mtx.compose(V3(SX(x), SY(y), 0.004), q, one); bars.setMatrixAt(k++, mtx); }
      bars.instanceMatrix.needsUpdate = true; dispose(sDyn);
      const E = flat.cache.ex.filter(p => inS(p[1])).map(p => V3(SX(p[0]), SY(p[1]), 0.012)); if (E.length > 1 && (!st.hide || st.euler)) sDyn.add(tube(E, 0xc44832, 0.006));
      if (st.euler && !st.hide && flat.cache.eu) { const P = flat.cache.eu.filter(p => inS(p[1])).map(p => V3(SX(p[0]), SY(p[1]), 0.02)); if (P.length > 1) sDyn.add(polyline(P, 0x2f6fae)); P.forEach(p => sDyn.add(ball(p, 0x2f6fae, 0.011))); }
    } else if (M === 'lv') {
      dispose(lvDyn); const P = flat.cache.lv, pts = P.filter((p, i) => i % 3 === 0).map(p => V3(LX(p[1] > 9 ? NaN : p[0]), LYv(Math.min(7, p[2])), LZ(Math.min(9, p[1])))).filter(v => !isNaN(v.x));
      if (pts.length > 1) lvDyn.add(tube(pts, 0x7b4fb3, 0.005));
      [lvFloor, lvWall, lvSide].forEach(o => { o.visible = st.proj; });
      if (st.proj) { const fl = P.filter((p, i) => i % 3 === 0).map(p => V3(LX(p[0]), 0.122, LZ(Math.min(9, p[1])))), wl = P.filter((p, i) => i % 3 === 0).map(p => V3(LX(p[0]), LYv(Math.min(7, p[2])), -0.348)), sd = P.map(p => V3(-0.948, LYv(Math.min(7, p[2])), LZ(Math.min(9, p[1]))));
        lvDyn.add(polyline(fl, 0x2f8a4a), polyline(wl, 0xc44832), polyline(sd, 0x7b4fb3));
        if (!st.hide) { const xs = (0.6 + st.e) / 0.2, ys = (0.8 - st.e) / 0.4; lvDyn.add(ball(V3(-0.946, LYv(ys), LZ(xs)), 0x222222, 0.012)); } }
    } else if (M === 'lorenz') {
      const fill = (line, P) => { const a = line.geometry.attributes.position, n = Math.min(MAXP, P.length / 3); for (let i = 0; i < n; i++) { const v = LW(P[3 * i], P[3 * i + 1], P[3 * i + 2]); a.setXYZ(i, v.x, v.y, v.z); } a.needsUpdate = true; line.userData.n = n; };
      fill(lzA, flat.cache.P); lzB.visible = hB.visible = st.twin && !st.hide; if (st.twin) fill(lzB, flat.cache.Q); revealed = 0;
      const r = st.rho > 1 ? Math.sqrt(8 / 3 * (st.rho - 1)) : 0; fixA.visible = fixB.visible = st.rho > 1; fixA.position.copy(LW(r, r, st.rho - 1)); fixB.position.copy(LW(-r, -r, st.rho - 1));
    }
  }
  bench.onFrame(dt => {
    const st = flat.state, M = st.mode; tim += dt;
    if (M === 'slope') { const E = flat.cache.ex || [], u = (tim % 6) / 5, idx = Math.min(E.length - 1, Math.floor(u * (E.length - 1))), p = E[idx]; marble.visible = !!p && inS(p[1]) && (!st.hide || st.euler); if (p) marble.position.set(SX(p[0]), SY(Math.max(-1, Math.min(3, p[1]))), 0.03); }
    else if (M === 'lv') { const P = flat.cache.lv || [], t = (tim * 3) % 30, i = Math.min(P.length - 1, Math.round(t / 0.02)), p = P[i]; if (p) { lvHead.visible = p[1] <= 9 && p[2] <= 7; lvHead.position.set(LX(p[0]), LYv(p[2]), LZ(p[1])); } }
    else if (M === 'pend') { const t = tim, [p1, p2] = angles(st.a1, st.a2, st.c, t).map(a => a * Math.PI / 180); pends[0].rotation.z = p1; pends[1].rotation.z = p2;
      const A = V3(PXs[0] + SD * Math.sin(p1), PY - SD * Math.cos(p1), 0), B = V3(PXs[1] + SD * Math.sin(p2), PY - SD * Math.cos(p2), 0), pa = spring.geometry.attributes.position;
      spring.visible = st.c > 0; for (let i = 0; i <= SPN; i++) { const u = i / SPN, w = i < 4 || i > SPN - 4 ? 0 : 0.018 * Math.sin(u * Math.PI * 24); const P = A.clone().lerp(B, u); pa.setXYZ(i, P.x, P.y + w, 0); } pa.needsUpdate = true;
      flat.cache.tp = t; if (Math.floor(t * 4) !== flat.cache.tq) { flat.cache.tq = Math.floor(t * 4); flat.redraw(); } }
    else if (M === 'lorenz') { revealed = Math.min(lzA.userData.n || 0, revealed + dt * 400); const n = Math.max(2, Math.floor(revealed)); lzA.geometry.setDrawRange(0, n); lzB.geometry.setDrawRange(0, n);
      const a = lzA.geometry.attributes.position; hA.position.set(a.getX(n - 1), a.getY(n - 1), a.getZ(n - 1)); if (lzB.visible) { const b = lzB.geometry.attributes.position; hB.position.set(b.getX(n - 1), b.getY(n - 1), b.getZ(n - 1)); } }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ode3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
