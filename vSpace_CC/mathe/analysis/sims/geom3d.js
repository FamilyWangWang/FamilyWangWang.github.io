/* Analysis – Flächengeometrie: Quadriken, Regelflächen, Gaußsche Krümmung, Geodäten (ES module).
   Coordinates: mathematical x, y, z (z up); scene = (x·S, Y0 + z·S, −y·S).
   mode 'quad': fam 'ell' (x²/a² + y² + z² = 1, a = 0.5 … 2), 'hyp' (x² + y² − z² = d, d = −1 … 1; d greater than 0:
       hyperboloid of one sheet, d = 0: cone, d less than 0: two sheets), 'par' (z = x² + s·y², s = −1 … 1, over the disc
       x² + y² ≤ 1.44). cut 'none' | 'z' (plane z = h) | 'x' (plane x = h), h = −1.5 … 1.5. The section is classified:
       circle, ellipse, hyperbola, parabola, lines2 (two crossing lines), parallel (two parallel lines), line, point, empty, outside (only beyond the drawn region).
   mode 'rule': surf 'hyp': two unit circles at z = ±1 joined by 24 straight rods from angle θ to θ + τ (τ = 0 … 180°);
       the rods sweep x² + y² = r0² + (1 − r0²)·z² with waist radius r0 = cos(τ/2) (τ = 0 cylinder, τ = 180° double cone).
       fam2 adds the second family (θ → θ − τ). surf 'sad': z = x·y over [−1, 1]², lines x = const (and y = const with fam2).
   mode 'curv': point P on surf 'sph' (unit sphere, north pole), 'cyl' (radius 1), 'sad' (z = (x² − y²)/2 at the origin) or
       'tor' (torus R = 1, r = 0.45, point at tube angle v = 0° outside, 90° top, 180° inside). Normal section in direction
       th (0 … 180°, measured from the first principal direction); its curvature k(θ) = k1·cos²θ + k2·sin²θ (Euler).
       Signs relative to the normal drawn (sphere: inwards). K = k1·k2.
       sph k1 = k2 = 1 · cyl k1 = 1 (around), k2 = 0 (along) · sad k1 = 1 (along x), k2 = −1 (along y) ·
       tor k1 = cos v/(R + r cos v) (around the axis), k2 = 1/r (around the tube).
   mode 'geo': surf 'cyl' (radius 1, height 3; start A at the bottom, launch angle beta 0 … 90° to the horizontal; B lies
       straight above A at the top: reached after exactly one turn when |2π·tan β − 3| ≤ 0.1), 'cone' (half-angle half
       15 … 60°, slant length 3, A at distance 2.6 from the apex; unrolled sector angle Θ = 360°·sin(half); beta = angle
       between the path and the circle through A, towards the apex). The geodesic is a straight line in the unrolled
       sector; it crosses itself when some k ≥ 1 gives δ = kΘ/2 less than 90°, β ≥ δ and 2.6·cos β / cos δ ≤ 3
       (paths aimed at the apex, 2.6·cos β less than 0.05, do not count).
       'sph': great circle through (0° N, 0° E), heading beta north of east. w = 0 … 1 unrolls cylinder and cone.
   apply(cfg) keys: mode, fam, a, d, s, cut, h, surf, tau, fam2, v, th, beta, half, w, hide, reset, locked
   seen: quad 'q:<fam>:<par>:<cut>:<h>:<type>' · 'qt:<type>' · 'cone' (hyp, d = 0) · 'h2' (hyp, d less than 0);
         rule 'r:<surf>:<τ>:<0|1>'; curv 'k:<surf>:<v>:<th>' · 'K:<surf>:<pos|zero|neg>';
         geo 'g:<surf>:<…>' · 'cyl1' · 'cross:<half>' · 'flat:<surf>' (w = 1). Registers window.Sims.geom3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180, TAU = 2 * Math.PI;
const STR = {
  fam: L3('Fläche', '曲面', 'Surface'), famO: { ell: L3('x²/a² + y² + z² = 1', 'x²/a² + y² + z² = 1', 'x²/a² + y² + z² = 1'), hyp: L3('x² + y² − z² = d', 'x² + y² − z² = d', 'x² + y² − z² = d'), par: L3('z = x² + s·y²', 'z = x² + s·y²', 'z = x² + s·y²') },
  a: L3('a', 'a', 'a'), d: L3('d', 'd', 'd'), s: L3('s', 's', 's'),
  cut: L3('Schnittebene', '截平面', 'Cutting plane'), cutO: { none: L3('keine', '无', 'none'), z: L3('waagerecht z = h', '水平 z = h', 'horizontal z = h'), x: L3('senkrecht x = h', '竖直 x = h', 'vertical x = h') },
  h: L3('h (Lage der Schnittebene)', 'h（截平面位置）', 'h (position of the cutting plane)'),
  surf: L3('Fläche', '曲面', 'Surface'),
  surfR: { hyp: L3('zwei Ringe mit Stäben', '两个圆环与杆', 'two rings with rods'), sad: L3('Sattel z = x·y', '马鞍面 z = x·y', 'saddle z = x·y') },
  surfC: { sph: L3('Kugel', '球面', 'sphere'), cyl: L3('Zylinder', '圆柱面', 'cylinder'), sad: L3('Sattel', '马鞍面', 'saddle'), tor: L3('Torus', '环面', 'torus') },
  surfG: { cyl: L3('Zylinder', '圆柱面', 'cylinder'), cone: L3('Kegel', '圆锥面', 'cone'), sph: L3('Kugel', '球面', 'sphere') },
  tau: L3('Verdrehung des oberen Rings (Grad)', '上环的扭转角（度）', 'Twist of the upper ring (degrees)'), fam2: L3('zweite Geradenschar', '第二族直线', 'second family of lines'),
  v: L3('Lage von P auf dem Torus (0° außen, 180° innen)', 'P 在环面上的位置（0° 外侧，180° 内侧）', 'Position of P on the torus (0° outside, 180° inside)'),
  th: L3('Richtung des Normalschnitts (Grad)', '法截面的方向（度）', 'Direction of the normal section (degrees)'),
  beta: L3('Startwinkel β (Grad)', '出发角 β（度）', 'Launch angle β (degrees)'), half: L3('halber Öffnungswinkel des Kegels (Grad)', '圆锥的半顶角（度）', 'Half the opening angle of the cone (degrees)'),
  w: L3('abwickeln', '展开', 'unroll'),
  type: { circle: L3('Kreis', '圆', 'circle'), ellipse: L3('Ellipse', '椭圆', 'ellipse'), hyperbola: L3('Hyperbel', '双曲线', 'hyperbola'), parabola: L3('Parabel', '抛物线', 'parabola'), lines2: L3('zwei sich schneidende Geraden', '两条相交直线', 'two crossing lines'), parallel: L3('zwei parallele Geraden', '两条平行直线', 'two parallel lines'), line: L3('eine Gerade', '一条直线', 'one line'), point: L3('ein Punkt', '一个点', 'a point'), empty: L3('leer – die Ebene trifft die Fläche nicht', '空——平面与曲面不相交', 'empty – the plane does not meet the surface'), outside: L3('Schnitt außerhalb des gezeichneten Bereichs', '截线在所画范围之外', 'section outside the drawn region') },
  name: { ell: L3('Ellipsoid', '椭球面', 'ellipsoid'), sph: L3('Kugel', '球面', 'sphere'), h1: L3('einschaliges Hyperboloid', '单叶双曲面', 'hyperboloid of one sheet'), cone: L3('Doppelkegel', '双圆锥面', 'double cone'), h2: L3('zweischaliges Hyperboloid', '双叶双曲面', 'hyperboloid of two sheets'),
    ep: L3('Paraboloid', '抛物面', 'paraboloid'), pc: L3('parabolischer Zylinder', '抛物柱面', 'parabolic cylinder'), hp: L3('hyperbolisches Paraboloid (Sattel)', '双曲抛物面（马鞍面）', 'hyperbolic paraboloid (saddle)') },
  roQ: L3('{n} · Schnitt: {t}', '{n} · 截线：{t}', '{n} · section: {t}'), roQ0: L3('{n}', '{n}', '{n}'),
  roR: L3('Taille: Radius {r} (in der Mitte) · Fläche: {e}', '腰部：半径 {r}（中间）· 曲面：{e}', 'Waist: radius {r} (in the middle) · surface: {e}'), cyl: L3('Zylinder', '圆柱面', 'cylinder'), roRS: L3('Sattelfläche z = x·y aus Geraden', '由直线构成的马鞍面 z = x·y', 'saddle surface z = x·y made of straight lines'),
  roC: L3('Krümmung in dieser Richtung k = {k} · Hauptkrümmungen k₁ = {k1}, k₂ = {k2} · Gaußsche Krümmung K = k₁·k₂ = {K}', '该方向的曲率 k = {k} · 主曲率 k₁ = {k1}，k₂ = {k2} · 高斯曲率 K = k₁·k₂ = {K}', 'Curvature in this direction k = {k} · principal curvatures k₁ = {k1}, k₂ = {k2} · Gaussian curvature K = k₁·k₂ = {K}'),
  roGc: L3('Höhe nach einer Umrundung: {z} (B liegt bei 3){hit}', '绕一圈后的高度：{z}（B 在 3 处）{hit}', 'Height after one turn: {z} (B is at 3){hit}'), hitB: L3(' · trifft B!', ' · 到达 B！', ' · reaches B!'),
  roGk: L3('abgewickelter Kegel: Kreisausschnitt mit {t}° · {c}', '展开的圆锥：{t}° 的扇形 · {c}', 'unrolled cone: sector of {t}° · {c}'), cross: L3('die Geodäte kreuzt sich selbst', '测地线与自身相交', 'the geodesic crosses itself'), noCross: L3('keine Selbstkreuzung', '没有自交', 'no self-crossing'),
  roGs: L3('Großkreis: höchste Breite {b}°', '大圆：最高纬度 {b}°', 'Great circle: highest latitude {b}°'),
  tQ: L3('Schnittkurve in der Schnittebene', '截平面中的截线', 'Section curve in the cutting plane'), tR: L3('Seitenansicht: Stäbe und Umriss', '侧视图：杆与轮廓', 'Side view: rods and outline'),
  tC: L3('Krümmung k in Abhängigkeit von der Richtung', '曲率 k 随方向的变化', 'Curvature k as a function of the direction'), tGc: L3('abgewickelter Zylinder', '展开的圆柱面', 'unrolled cylinder'), tGk: L3('abgewickelter Kegel (mehrere Kopien)', '展开的圆锥面（多个副本）', 'unrolled cone (several copies)'), tGs: L3('Weltkarte (Länge und Breite)', '世界地图（经度与纬度）', 'World map (longitude and latitude)'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- maths ---------- */
const PAR_R = 1.2;
export function section(fam, p, cut, h) {   // { type, curves: [[ [x,y,z], … ]] }
  const C = (f, t0, t1, n = 120) => { const c = []; for (let k = 0; k <= n; k++) { const t = t0 + (t1 - t0) * k / n; c.push(f(t)); } return c; };
  const E = 1e-9;
  if (cut === 'none') return { type: null, curves: [] };
  if (fam === 'ell') {
    if (cut === 'z') { const q = 1 - h * h; if (q < -E) return { type: 'empty', curves: [] }; if (q < E) return { type: 'point', curves: [[[0, 0, h]]] }; const r = Math.sqrt(q);
      return { type: p === 1 ? 'circle' : 'ellipse', curves: [C(t => [p * r * Math.cos(t), r * Math.sin(t), h], 0, TAU)] }; }
    const q = 1 - h * h / (p * p); if (q < -E) return { type: 'empty', curves: [] }; if (q < E) return { type: 'point', curves: [[[h, 0, 0]]] }; const r = Math.sqrt(q);
    return { type: 'circle', curves: [C(t => [h, r * Math.cos(t), r * Math.sin(t)], 0, TAU)] };
  }
  if (fam === 'hyp') {
    if (cut === 'z') { const q = p + h * h; if (q < -E) return { type: 'empty', curves: [] }; if (q < E) return { type: 'point', curves: [[[0, 0, h]]] }; const r = Math.sqrt(q);
      return { type: 'circle', curves: [C(t => [r * Math.cos(t), r * Math.sin(t), h], 0, TAU)] }; }
    const q = p - h * h, Z = 1.5;
    if (Math.abs(q) < E) return { type: 'lines2', curves: [[[h, -Z, -Z], [h, Z, Z]], [[h, -Z, Z], [h, Z, -Z]]] };
    if (q > 0) { const a = Math.sqrt(q), tm = Math.asinh(Z / a); return { type: 'hyperbola', curves: [C(t => [h, a * Math.cosh(t), a * Math.sinh(t)], -tm, tm), C(t => [h, -a * Math.cosh(t), a * Math.sinh(t)], -tm, tm)] }; }
    const a = Math.sqrt(-q); if (a >= Z) return { type: 'outside', curves: [] }; const tm = Math.acosh(Z / a);
    return { type: 'hyperbola', curves: [C(t => [h, a * Math.sinh(t), a * Math.cosh(t)], -tm, tm), C(t => [h, a * Math.sinh(t), -a * Math.cosh(t)], -tm, tm)] };
  }
  const s = p, inD = q => q[0] * q[0] + q[1] * q[1] <= PAR_R * PAR_R + 1e-6, clip = c => { const out = []; let cur = []; c.forEach(q => { if (inD(q)) cur.push(q); else { if (cur.length) out.push(cur); cur = []; } }); if (cur.length) out.push(cur); return out; };
  if (cut === 'x') { if (Math.abs(h) > PAR_R) return { type: 'outside', curves: [] }; const ym = Math.sqrt(PAR_R * PAR_R - h * h); return { type: s === 0 ? 'line' : 'parabola', curves: [C(y => [h, y, h * h + s * y * y], -ym, ym)] }; }
  const L = PAR_R;
  if (s > 0) { if (h < -E) return { type: 'empty', curves: [] }; if (h < E) return { type: 'point', curves: [[[0, 0, 0]]] }; const cv = clip(C(t => [Math.sqrt(h) * Math.cos(t), Math.sqrt(h / s) * Math.sin(t), h], 0, TAU)); return cv.length ? { type: s === 1 ? 'circle' : 'ellipse', curves: cv } : { type: 'outside', curves: [] }; }
  if (s === 0) { if (h < -E) return { type: 'empty', curves: [] }; if (h < E) return { type: 'line', curves: clip(C(y => [0, y, 0], -L, L)) }; const x0 = Math.sqrt(h); if (x0 > L) return { type: 'outside', curves: [] }; return { type: 'parallel', curves: [...clip(C(y => [x0, y, h], -L, L)), ...clip(C(y => [-x0, y, h], -L, L))] }; }
  const m = Math.sqrt(-s);
  if (Math.abs(h) < E) return { type: 'lines2', curves: [...clip(C(y => [m * y, y, 0], -L, L)), ...clip(C(y => [-m * y, y, 0], -L, L))] };
  const a = Math.sqrt(Math.abs(h)), tm = 2.5, cv = h > 0 ? [...clip(C(t => [a * Math.cosh(t), a / m * Math.sinh(t), h], -tm, tm)), ...clip(C(t => [-a * Math.cosh(t), a / m * Math.sinh(t), h], -tm, tm))]
    : [...clip(C(t => [a * Math.sinh(t), a / m * Math.cosh(t), h], -tm, tm)), ...clip(C(t => [a * Math.sinh(t), -a / m * Math.cosh(t), h], -tm, tm))];
  return cv.length ? { type: 'hyperbola', curves: cv } : { type: 'outside', curves: [] };
}
export function quadName(fam, p) { if (fam === 'ell') return p === 1 ? 'sph' : 'ell'; if (fam === 'hyp') return p > 0 ? 'h1' : p === 0 ? 'cone' : 'h2'; return p > 0 ? 'ep' : p === 0 ? 'pc' : 'hp'; }
const TR = 1, Tr = 0.45;
export function princ(surf, v) { if (surf === 'sph') return [1, 1]; if (surf === 'cyl') return [1, 0]; if (surf === 'sad') return [1, -1]; const c = Math.cos(v * R); return [c / (TR + Tr * c), 1 / Tr]; }
export const kDir = (surf, v, th) => { const [a, b] = princ(surf, v); return a * Math.cos(th * R) ** 2 + b * Math.sin(th * R) ** 2; };
export const cylZ1 = beta => beta >= 90 ? Infinity : TAU * Math.tan(beta * R);
const S0 = 2.6, LC = 3;
export function coneCross(half, beta) {
  const Th = 360 * Math.sin(half * R), p = S0 * Math.cos(beta * R);
  if (p < 0.05) return false;   // heading (almost) straight for the apex
  for (let k = 1; k < 20; k++) { const dl = k * Th / 2; if (dl >= 90) break; if (beta >= dl && p / Math.cos(dl * R) <= LC + 1e-9) return true; }
  return false;
}
export function conePath(beta) {   // points (s, ψ in degrees) of the straight line in the unrolled plane, forward from A
  const b = beta * R, d = [-Math.sin(b), Math.cos(b)], out = [];
  for (let t = 0; t < 12; t += 0.01) { const x = S0 + t * d[0], y = t * d[1], s = Math.hypot(x, y); if (s > LC || s < 0.02) break; out.push([s, Math.atan2(y, x) / R + (out.length && Math.atan2(y, x) / R < out[out.length - 1][1] - 180 ? 360 : 0)]); }
  return out;
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'quad', fam: 'ell', a: 1, d: 1, s: 1, cut: 'z', h: 0.5, surf: 'hyp', tau: 0, fam2: false, v: 0, th: 0, beta: 20, half: 20, w: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const SURF = { rule: ['hyp', 'sad'], curv: ['sph', 'cyl', 'sad', 'tor'], geo: ['cyl', 'cone', 'sph'] };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab, num) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = num ? +v : v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(v / step) * step; st[k] = Math.round(st[k] * 1000) / 1000; }) });
    const n2 = v => (v < 0 ? '−' : '') + N(Math.abs(v), 2);
    ctl.fam = seg('fam', ['ell', 'hyp', 'par'], v => T(STR.famO[v])); ctl.a = sl('a', 0.5, 2, 0.25, n2); ctl.d = sl('d', -1, 1, 0.25, n2); ctl.s = sl('s', -1, 1, 0.5, n2);
    ctl.cut = seg('cut', ['none', 'z', 'x'], v => T(STR.cutO[v])); ctl.h = sl('h', -1.5, 1.5, 0.25, n2);
    ctl.surf = Controls.segmented({ label: () => T(STR.surf), value: st.surf, options: ['hyp', 'sad', 'sph', 'cyl', 'tor', 'cone'].map(v => ({ value: v, label: () => T((st.mode === 'rule' ? STR.surfR : st.mode === 'curv' ? STR.surfC : STR.surfG)[v] || STR.surfC.sph) })), onChange: guard('surf', v => { st.surf = v; }) });
    ctl.tau = sl('tau', 0, 180, 15, v => N(v, 0) + '°'); ctl.fam2 = Controls.toggle({ label: () => T(STR.fam2), value: st.fam2, onChange: guard('fam2', v => { st.fam2 = !!v; }) });
    ctl.v = sl('v', 0, 180, 30, v => N(v, 0) + '°'); ctl.th = sl('th', 0, 180, 15, v => N(v, 0) + '°');
    ctl.half = sl('half', 15, 60, 5, v => N(v, 0) + '°'); ctl.beta = sl('beta', 0, 90, 0.5, v => N(v, 1) + '°'); ctl.w = sl('w', 0, 1, 0.25, v => N(v * 100, 0) + ' %');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => {
    const M = st.mode;
    if (M === 'quad') return ['fam', st.fam === 'ell' ? 'a' : st.fam === 'hyp' ? 'd' : 's', 'cut', ...(st.cut === 'none' ? [] : ['h'])];
    if (M === 'rule') return st.surf === 'hyp' ? ['surf', 'tau', 'fam2'] : ['surf', 'fam2'];
    if (M === 'curv') return st.surf === 'tor' ? ['surf', 'v', 'th'] : ['surf', 'th'];
    return st.surf === 'cone' ? ['surf', 'half', 'beta', 'w'] : st.surf === 'cyl' ? ['surf', 'beta', 'w'] : ['surf', 'beta'];
  };
  function surfOpts() {   // show only the options of this mode in the surface selector
    const ok = SURF[st.mode] || [];
    ctl.surf.el.querySelectorAll('button').forEach((b, i) => { b.style.display = ok.includes(['hyp', 'sad', 'sph', 'cyl', 'tor', 'cone'][i]) ? '' : 'none'; });
  }
  const P = () => st.fam === 'ell' ? st.a : st.fam === 'hyp' ? st.d : st.s;
  function update() {
    const M = st.mode, vis = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = vis.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    surfOpts();
    let ro = '';
    if (M === 'quad') {
      const sec = section(st.fam, P(), st.cut, st.h), nm = quadName(st.fam, P());
      if (st.fam === 'hyp' && st.d === 0) see('cone'); if (st.fam === 'hyp' && st.d < 0) see('h2');
      if (sec.type) { see(`q:${st.fam}:${P()}:${st.cut}:${st.h}:${sec.type}`); see('qt:' + sec.type); }
      ro = sec.type ? T(STR.roQ).replace('{n}', T(STR.name[nm])).replace('{t}', T(STR.type[sec.type])) : T(STR.name[nm]);
    } else if (M === 'rule') {
      see(`r:${st.surf}:${st.surf === 'hyp' ? st.tau : 0}:${st.fam2 ? 1 : 0}`);
      if (st.surf === 'hyp') { const r0 = Math.cos(st.tau / 2 * R); ro = T(STR.roR).replace('{r}', N(r0, 2)).replace('{e}', st.tau === 0 ? T(STR.cyl) : st.tau === 180 ? T(STR.name.cone) : T(STR.name.h1)); }
      else ro = T(STR.roRS);
    } else if (M === 'curv') {
      const v = st.surf === 'tor' ? st.v : 0, [k1, k2] = princ(st.surf, v), K = k1 * k2; see(`k:${st.surf}:${v}:${st.th}`); see(`K:${st.surf}:${Math.abs(K) < 1e-9 ? 'zero' : K > 0 ? 'pos' : 'neg'}`);
      const f = x => (Math.abs(x) < 5e-4 ? '0' : (x < 0 ? '−' : '') + N(Math.abs(x), 2));
      ro = T(STR.roC).replace('{k}', f(kDir(st.surf, v, st.th))).replace('{k1}', f(k1)).replace('{k2}', f(k2)).replace('{K}', f(K));
    } else {
      if (st.surf === 'cyl') { see(`g:cyl:${st.beta}:${st.w}`); const z = cylZ1(st.beta), hit = Math.abs(z - 3) <= 0.1; if (hit) see('cyl1'); if (st.w === 1) see('flat:cyl');
        ro = T(STR.roGc).replace('{z}', isFinite(z) && z < 99 ? N(z, 2) : '–').replace('{hit}', hit ? T(STR.hitB) : ''); }
      else if (st.surf === 'cone') { const c = coneCross(st.half, st.beta); see(`g:cone:${st.half}:${st.beta}`); if (c) see('cross:' + st.half); if (st.w === 1) see('flat:cone');
        ro = T(STR.roGk).replace('{t}', N(360 * Math.sin(st.half * R), 0)).replace('{c}', T(c ? STR.cross : STR.noCross)); }
      else { see('g:sph:' + st.beta); ro = T(STR.roGs).replace('{b}', N(st.beta, 1)); }
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => { if (pts.length > 1) s.el('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(''), style }); };
    if (M === 'quad') {
      s.txt(170, 13, T(STR.tQ), 9.5, 'middle', 'var(--muted)', 600);
      const cx = 170, cy = 92, K = 42; line(cx - 75, cy, cx + 75, cy, 'stroke:var(--muted)'); line(cx, cy - 72, cx, cy + 72, 'stroke:var(--muted)');
      const [ha, va] = st.cut === 'x' ? ['y', 'z'] : ['x', 'y']; s.txt(cx + 78, cy + 3, ha, 9, 'start', 'var(--muted)', 600); s.txt(cx + 4, cy - 64, va, 9, 'start', 'var(--muted)', 600);
      if (st.cut === 'none' || st.hide) return;
      const sec = section(st.fam, P(), st.cut, st.h), pr = q => st.cut === 'x' ? [cx + q[1] * K, cy - q[2] * K] : [cx + q[0] * K, cy - q[1] * K];
      sec.curves.forEach(c => { if (c.length === 1) { const p = pr(c[0]); s.el('circle', { cx: p[0], cy: p[1], r: 3.5, style: 'fill:#c0392b' }); } else path(c.map(pr).map(p => [Math.max(cx - 74, Math.min(cx + 74, p[0])), Math.max(cy - 72, Math.min(cy + 72, p[1]))]), 'fill:none;stroke:#c0392b;stroke-width:2'); });
      s.txt(330, 160, T(STR.type[sec.type]), 9, 'end', '#c0392b', 700);
    } else if (M === 'rule') {
      s.txt(170, 13, T(STR.tR), 9.5, 'middle', 'var(--muted)', 600);
      const cx = 170, cy = 92, K = 58; line(cx - 90, cy - K, cx + 90, cy - K, 'stroke:var(--muted);stroke-opacity:0.4'); line(cx - 90, cy + K, cx + 90, cy + K, 'stroke:var(--muted);stroke-opacity:0.4');
      if (st.surf === 'hyp') {
        const tau = st.tau * R; for (let k = 0; k < 24; k++) { const t = k / 24 * TAU; line(cx + Math.cos(t) * K, cy + K, cx + Math.cos(t + tau) * K, cy - K, 'stroke:#2f6fae;stroke-opacity:0.5'); if (st.fam2) line(cx + Math.cos(t) * K, cy + K, cx + Math.cos(t - tau) * K, cy - K, 'stroke:#c0392b;stroke-opacity:0.5'); }
        const r0 = Math.cos(tau / 2), o = sg => { const pts = []; for (let z = -1; z <= 1.0001; z += 0.05) pts.push([cx + sg * Math.sqrt(r0 * r0 + (1 - r0 * r0) * z * z) * K, cy - z * K]); return pts; };
        path(o(1), 'fill:none;stroke:var(--text);stroke-width:1.8'); path(o(-1), 'fill:none;stroke:var(--text);stroke-width:1.8');
      } else {
        for (let k = 0; k <= 8; k++) { const c = -1 + k / 4; line(cx + c * K * 0.8, cy - c * K * 0.5, cx + c * K * 0.8, cy + c * K * 0.5, 'stroke:#2f6fae;stroke-opacity:0.7'); }
        s.txt(cx, cy + K + 10, 'z = x·y (x = const)', 8, 'middle', 'var(--muted)', 500);
      }
    } else if (M === 'curv') {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600);
      const v = st.surf === 'tor' ? st.v : 0, ks = []; for (let t = 0; t <= 180; t += 3) ks.push(kDir(st.surf, v, t));
      const km = Math.max(1, ...ks.map(Math.abs)), x0 = 46, W = 270, cy = 92, H = 62, X = t => x0 + t / 180 * W, Y = k => cy - k / km * H;
      line(x0, cy, x0 + W, cy, 'stroke:var(--muted)'); line(x0, cy - H - 4, x0, cy + H + 4, 'stroke:var(--muted)');
      [0, 45, 90, 135, 180].forEach(t => s.txt(X(t), cy + H + 14, N(t, 0) + '°', 7.5, 'middle', 'var(--muted)', 500));
      [km, -km].forEach(k => s.txt(x0 - 4, Y(k) + 3, (k < 0 ? '−' : '') + N(Math.abs(k), 2), 7.5, 'end', 'var(--muted)', 500)); s.txt(x0 - 4, cy + 3, '0', 7.5, 'end', 'var(--muted)', 500);
      if (st.hide) return;
      path(ks.map((k, i) => [X(i * 3), Y(k)]), 'fill:none;stroke:#2f6fae;stroke-width:1.8');
      const k = kDir(st.surf, v, st.th); s.el('circle', { cx: X(st.th), cy: Y(k), r: 3.6, style: 'fill:#c0392b;stroke:#fff' });
    } else if (st.surf === 'cyl') {
      s.txt(170, 13, T(STR.tGc), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 40, y0 = 152, K = 20; s.el('rect', { x: x0, y: y0 - 3 * K, width: TAU * K * 2, height: 3 * K, style: 'fill:#eaf2fb;stroke:#7a9cc0' }); line(x0 + TAU * K, y0 - 3 * K, x0 + TAU * K, y0, 'stroke:#7a9cc0;stroke-dasharray:3 3');
      s.el('circle', { cx: x0, cy: y0, r: 3, style: 'fill:var(--text)' }); s.txt(x0 - 4, y0 + 10, 'A', 9, 'middle', 'var(--text)', 700);
      s.el('circle', { cx: x0 + TAU * K, cy: y0 - 3 * K, r: 3, style: 'fill:#2f6fae' }); s.txt(x0 + TAU * K, y0 - 3 * K - 5, 'B', 9, 'middle', '#2f6fae', 700);
      s.el('circle', { cx: x0, cy: y0 - 3 * K, r: 2.5, style: 'fill:#2f6fae;fill-opacity:0.5' });
      if (!st.hide) { const tb = Math.tan(st.beta * R), t1 = st.beta >= 90 ? 0 : Math.min(2 * TAU, 3 / tb); path([[x0, y0], [x0 + t1 * K, y0 - Math.min(3, st.beta >= 90 ? 3 : t1 * tb) * K]], 'stroke:#c0392b;stroke-width:2'); }
    } else if (st.surf === 'cone') {
      s.txt(170, 13, T(STR.tGk), 9.5, 'middle', 'var(--muted)', 600);
      const Th = 360 * Math.sin(st.half * R), cx = 170, cy = 120, K = 30, n = Math.min(6, Math.ceil(200 / Th) + 1);
      for (let k = 0; k < n; k++) { const a0 = 90 - 20 + k * Th, a1 = a0 + Th, pts = [[cx, cy]]; for (let a = a0; a <= a1 + 1e-6; a += 3) pts.push([cx + LC * K * Math.cos(a * R), cy - LC * K * Math.sin(a * R)]); pts.push([cx, cy]);
        s.el('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('') + 'Z', style: `fill:${k ? '#f3f6fa' : '#e3edf8'};stroke:#7a9cc0;stroke-width:0.8` }); }
      const A = [cx + S0 * K * Math.cos(70 * R), cy - S0 * K * Math.sin(70 * R)]; s.el('circle', { cx: A[0], cy: A[1], r: 3, style: 'fill:var(--text)' }); s.txt(A[0] + 6, A[1] + 3, 'A', 9, 'start', 'var(--text)', 700);
      if (!st.hide) path(conePath(st.beta).map(([sv, ps]) => [cx + sv * K * Math.cos((70 + ps) * R), cy - sv * K * Math.sin((70 + ps) * R)]), 'fill:none;stroke:#c0392b;stroke-width:1.8');
    } else {
      s.txt(170, 13, T(STR.tGs), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 40, W = 260, y0 = 92, H = 65, X = l => x0 + (l + 180) / 360 * W, Y = b => y0 - b / 90 * H;
      s.el('rect', { x: x0, y: y0 - H, width: W, height: 2 * H, style: 'fill:#eaf2fb;stroke:#7a9cc0' }); line(x0, y0, x0 + W, y0, 'stroke:#7a9cc0');
      [-90, 0, 90].forEach(l => line(X(l), y0 - H, X(l), y0 + H, 'stroke:#7a9cc0;stroke-opacity:0.5'));
      if (!st.hide) { const pts = []; for (let l = -180; l <= 180; l += 2) pts.push([X(l), Y(Math.atan(Math.tan(Math.min(st.beta, 89.9) * R) * Math.sin(l * R)) / R)]); path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.8'); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'fam', 'a', 'd', 's', 'cut', 'h', 'surf', 'tau', 'fam2', 'v', 'th', 'beta', 'half', 'w'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const S = 0.4, Y0 = 0.8, M3 = (x, y, z) => V(x * S, Y0 + z * S, -y * S);
const CAM = { quad: [V(1.75, 1.75, 2.45), V(0, 0.78, 0)], rule: [V(1.55, 1.45, 2.2), V(0, 0.8, 0)], curv: [V(1.6, 1.6, 2.3), V(0, 0.85, 0)], geo: [V(1.7, 1.6, 2.6), V(0, 0.82, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.quad[0], target: CAM.quad[1], fov: 34, minDistance: 0.8, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const G = { quad: new THREE.Group(), rule: new THREE.Group(), curv: new THREE.Group(), geo: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const surfMat = (col, op = 0.8) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.55, metalness: 0.05, side: THREE.DoubleSide, transparent: op < 1, opacity: op, depthWrite: op >= 1 });
  const tube = (pts, r, col) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), Math.max(8, pts.length * 2), r, 6, false), new THREE.MeshBasicMaterial({ color: col }));
  const ball = (r, col) => new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 }));
  function paramGeo(f, nu, nv) {   // f(u, v) with u, v in [0, 1] → Vector3 or null
    const pos = [], idx = [], ok = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = f(i / nu, j / nv); ok.push(!!p); pos.push(...(p ? [p.x, p.y, p.z] : [0, 0, 0])); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; if (ok[a] && ok[b] && ok[c] && ok[d]) idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const clear = grp => grp.children.slice().forEach(c => { grp.remove(c); if (c.geometry) c.geometry.dispose(); });
  /* quad */
  const qDyn = new THREE.Group(); G.quad.add(qDyn);
  const axes = new THREE.Group(); [[V(-1.7, 0, 0), V(1.7, 0, 0)], [V(0, -1.7, 0), V(0, 1.7, 0)], [V(0, 0, -1.7), V(0, 0, 1.7)]].forEach(([a, b]) => axes.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([M3(a.x, a.y, a.z), M3(b.x, b.y, b.z)]), new THREE.LineBasicMaterial({ color: 0x5a6272 })))); G.quad.add(axes);
  /* rule, curv, geo */
  const rDyn = new THREE.Group(); G.rule.add(rDyn); const cDyn = new THREE.Group(); G.curv.add(cDyn); const gDyn = new THREE.Group(); G.geo.add(gDyn);
  const lA = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }), lB = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }), lP = bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    const key = JSON.stringify([M, st.fam, st.a, st.d, st.s, st.cut, st.h, st.surf, st.tau, st.fam2, st.v, st.th, st.beta, st.half, st.w, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    lA.show(M === 'geo' && st.surf !== 'sph'); lB.show(M === 'geo' && st.surf === 'cyl'); lP.show(M === 'curv');
    if (M === 'quad') {
      clear(qDyn); const p = st.fam === 'ell' ? st.a : st.fam === 'hyp' ? st.d : st.s;
      let geos = [];
      if (st.fam === 'ell') geos.push(paramGeo((u, v) => { const th = u * TAU, ph = (v - 0.5) * Math.PI; return M3(p * Math.cos(ph) * Math.cos(th), Math.cos(ph) * Math.sin(th), Math.sin(ph)); }, 64, 32));
      else if (st.fam === 'hyp') {
        if (p >= 0) geos.push(paramGeo((u, v) => { const z = -1.5 + 3 * v, r = Math.sqrt(p + z * z), th = u * TAU; return M3(r * Math.cos(th), r * Math.sin(th), z); }, 64, 48));
        else { const rm = Math.sqrt(2.25 + p); [1, -1].forEach(sg => geos.push(paramGeo((u, v) => { const r = rm * v, th = u * TAU; return M3(r * Math.cos(th), r * Math.sin(th), sg * Math.sqrt(r * r - p)); }, 64, 24))); }
      } else geos.push(paramGeo((u, v) => { const r = PAR_R * v, th = u * TAU, x = r * Math.cos(th), y = r * Math.sin(th); return M3(x, y, x * x + p * y * y); }, 64, 24));
      geos.forEach(g => { qDyn.add(new THREE.Mesh(g, surfMat(0x6fa8dc, 0.55))); qDyn.add(new THREE.LineSegments(new THREE.WireframeGeometry(g), new THREE.LineBasicMaterial({ color: 0x2f5f8f, transparent: true, opacity: 0.12 }))); });
      if (st.cut !== 'none') {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.4 * S, 3.4 * S), new THREE.MeshBasicMaterial({ color: 0xf0b030, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
        if (st.cut === 'z') { pl.rotation.x = -Math.PI / 2; pl.position.copy(M3(0, 0, st.h)); } else { pl.rotation.y = Math.PI / 2; pl.position.copy(M3(st.h, 0, 0)); }
        qDyn.add(pl);
        if (!st.hide) section(st.fam, p, st.cut, st.h).curves.forEach(c => { if (c.length === 1) { const b = ball(0.025, 0xc0392b); b.position.copy(M3(...c[0])); qDyn.add(b); } else qDyn.add(tube(c.map(q => M3(...q)), 0.008, 0xc0392b)); });
      }
    } else if (M === 'rule') {
      clear(rDyn);
      if (st.surf === 'hyp') {
        const tau = st.tau * R, r0 = Math.cos(tau / 2);
        [-1, 1].forEach(z => { const ring = []; for (let k = 0; k <= 64; k++) ring.push(M3(Math.cos(k / 64 * TAU), Math.sin(k / 64 * TAU), z)); rDyn.add(tube(ring, 0.012, 0x8a6a3a)); });
        const rods = (sg, col) => { for (let k = 0; k < 24; k++) { const t = k / 24 * TAU; rDyn.add(tube([M3(Math.cos(t), Math.sin(t), -1), M3(Math.cos(t + sg * tau), Math.sin(t + sg * tau), 1)], 0.006, col)); } };
        rods(1, 0x2f6fae); if (st.fam2) rods(-1, 0xc0392b);
        if (st.tau > 0) rDyn.add(new THREE.Mesh(paramGeo((u, v) => { const z = -1 + 2 * v, r = Math.sqrt(r0 * r0 + (1 - r0 * r0) * z * z), th = u * TAU; return M3(r * Math.cos(th), r * Math.sin(th), z); }, 64, 32), surfMat(0x9fc5e8, 0.2)));
      } else {
        const F = (x, y) => M3(x, y, x * y);
        for (let k = 0; k <= 10; k++) { const c = -1 + k / 5; rDyn.add(tube([F(c, -1), F(c, 1)], 0.006, 0x2f6fae)); if (st.fam2) rDyn.add(tube([F(-1, c), F(1, c)], 0.006, 0xc0392b)); }
        rDyn.add(new THREE.Mesh(paramGeo((u, v) => F(-1 + 2 * u, -1 + 2 * v), 24, 24), surfMat(0x9fc5e8, 0.25)));
      }
    } else if (M === 'curv') {
      clear(cDyn);
      const v = st.surf === 'tor' ? st.v * R : 0;
      // surface, point P, inward normal n, principal directions e1 (k1), e2 (k2) in maths coordinates
      let surfG, Pm, n, e1, e2;
      if (st.surf === 'sph') { surfG = paramGeo((u, w) => { const th = u * TAU, ph = (w - 0.5) * Math.PI; return M3(Math.cos(ph) * Math.cos(th), Math.cos(ph) * Math.sin(th), Math.sin(ph)); }, 48, 24); Pm = V(0, 0, 1); n = V(0, 0, -1); e1 = V(1, 0, 0); e2 = V(0, 1, 0); }
      else if (st.surf === 'cyl') { surfG = paramGeo((u, w) => M3(Math.cos(u * TAU), Math.sin(u * TAU), -1.3 + 2.6 * w), 48, 12); Pm = V(1, 0, 0); n = V(-1, 0, 0); e1 = V(0, 1, 0); e2 = V(0, 0, 1); }
      else if (st.surf === 'sad') { surfG = paramGeo((u, w) => { const x = -1.3 + 2.6 * u, y = -1.3 + 2.6 * w; return M3(x, y, (x * x - y * y) / 2); }, 32, 32); Pm = V(0, 0, 0); n = V(0, 0, 1); e1 = V(1, 0, 0); e2 = V(0, 1, 0); }
      else { surfG = paramGeo((u, w) => { const a = u * TAU, b = w * TAU, rr = TR + Tr * Math.cos(b); return M3(rr * Math.cos(a), rr * Math.sin(a), Tr * Math.sin(b)); }, 64, 32);
        Pm = V((TR + Tr * Math.cos(v)), 0, Tr * Math.sin(v)); n = V(-Math.cos(v), 0, -Math.sin(v)); e1 = V(0, 1, 0); e2 = V(-Math.sin(v), 0, Math.cos(v)); }
      cDyn.add(new THREE.Mesh(surfG, surfMat(0x9fc5e8, 0.45)));
      const Ps = M3(Pm.x, Pm.y, Pm.z), b = ball(0.028, 0x222222); b.position.copy(Ps); cDyn.add(b); lP.retarget(Ps); lP.text = 'P';
      const MV = w => V(w.x, w.z, -w.y);
      const nArrow = new THREE.ArrowHelper(MV(n).normalize(), Ps, 0.35, 0x2a9d5b, 0.07, 0.04); cDyn.add(nArrow);
      const th = st.th * R, t = e1.clone().multiplyScalar(Math.cos(th)).add(e2.clone().multiplyScalar(Math.sin(th)));
      const tpl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ color: 0xf0b030, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
      tpl.position.copy(Ps); tpl.lookAt(Ps.clone().add(MV(n))); cDyn.add(tpl);
      cDyn.add(tube([Ps.clone().sub(MV(t).multiplyScalar(0.3)), Ps.clone().add(MV(t).multiplyScalar(0.3))], 0.005, 0xb07a10));
      if (!st.hide) {
        const k = kDir(st.surf, st.surf === 'tor' ? st.v : 0, st.th), sec = [];
        // normal section: points P + a·t + b·n on the surface (Newton in b)
        const F = q => st.surf === 'sph' ? q.lengthSq() - 1 : st.surf === 'cyl' ? q.x * q.x + q.y * q.y - 1 : st.surf === 'sad' ? q.z - (q.x * q.x - q.y * q.y) / 2 : (Math.hypot(q.x, q.y) - TR) ** 2 + q.z * q.z - Tr * Tr;
        [1, -1].forEach(sg => { let bb = 0; const side = []; for (let i = 0; i <= 60; i++) { const a = sg * i * 0.025; let ok = false; for (let it = 0; it < 30; it++) { const q = Pm.clone().add(t.clone().multiplyScalar(a)).add(n.clone().multiplyScalar(bb)), f0 = F(q), q2 = q.clone().add(n.clone().multiplyScalar(1e-4)), df = (F(q2) - f0) / 1e-4; if (Math.abs(df) < 1e-9) break; const nb = bb - f0 / df; if (Math.abs(nb - bb) < 1e-7) { bb = nb; ok = true; break; } bb = nb; } if (!ok || Math.abs(bb) > 2) break; const q = Pm.clone().add(t.clone().multiplyScalar(a)).add(n.clone().multiplyScalar(bb)); side.push(M3(q.x, q.y, q.z)); } if (sg < 0) side.reverse(); sec.push(...(sg < 0 ? side.slice(0, -1) : side)); });
        sec.sort(() => 0);
        const left = [], right = []; // rebuild ordered: negative side then positive
        if (sec.length > 2) cDyn.add(tube(sec, 0.007, 0xc0392b));
        if (Math.abs(k) > 1e-3) { const rr = 1 / Math.abs(k), c = Pm.clone().add(n.clone().multiplyScalar(1 / k)), circ = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, q = c.clone().add(t.clone().multiplyScalar(rr * Math.sin(a))).add(n.clone().multiplyScalar(-Math.sign(k) * rr * Math.cos(a))); circ.push(M3(q.x, q.y, q.z)); }
          if (rr < 4) { const cl = new THREE.Line(new THREE.BufferGeometry().setFromPoints(circ), new THREE.LineDashedMaterial({ color: 0x7b3fe0, dashSize: 0.03, gapSize: 0.02 })); cl.computeLineDistances(); cDyn.add(cl); } }
      }
    } else {
      clear(gDyn);
      const w = st.w;
      if (st.surf === 'cyl') {
        const kap = 1 - w, Hc = 3, Sc = 0.55, map = (t, z) => { const x = kap < 1e-6 ? t : Math.sin(kap * t) / kap, y = kap < 1e-6 ? 0 : (1 - Math.cos(kap * t)) / kap; return V((x - (w > 0 ? Math.PI * w : 0)) * Sc * 0.7, 0.25 + z * Sc * 0.5, (1 - y) * Sc * 0.7 - 0.2); };
        gDyn.add(new THREE.Mesh(paramGeo((u, v) => map(u * TAU, v * Hc), 64, 8), surfMat(0x9fc5e8, 0.45)));
        const A = map(0, 0), B = map(TAU, Hc); [[A, 0x222222], [B, 0x2f6fae]].forEach(([p, c]) => { const b = ball(0.025, c); b.position.copy(p); gDyn.add(b); });
        lA.retarget(A); lA.text = 'A'; lB.retarget(B); lB.text = 'B';
        if (!st.hide) { const tb = Math.tan(st.beta * R), pts = []; if (st.beta >= 90) { pts.push(map(0, 0), map(0, Hc)); } else { const t1 = Math.min(2 * TAU, Hc / Math.max(tb, 1e-6)); for (let i = 0; i <= 160; i++) { const tt = t1 * i / 160; pts.push(map(tt, Math.min(Hc, tt * tb))); } } gDyn.add(tube(pts, 0.008, 0xc0392b)); }
      } else if (st.surf === 'cone') {
        const al = st.half * R, alw = al + w * (Math.PI / 2 - al), Th = TAU * Math.sin(al), Sc = 0.42;
        const cg = 2 / 3 * LC * Sc * Math.sin(Th / 2) / (Th / 2), ox = -w * cg * Math.cos(Th / 2), oz = w * cg * Math.sin(Th / 2);   // flat: centre the sector and lift it into view
        const map = (s, ps) => { const ph = ps / Math.sin(alw), rho = s * Math.sin(alw), z = (LC - s) * Math.cos(alw); return V(rho * Math.cos(ph) * Sc + ox, 0.12 + 0.55 * w + z * Sc, -rho * Math.sin(ph) * Sc + oz); };
        gDyn.add(new THREE.Mesh(paramGeo((u, v) => map(LC * v, Th * u), 64, 16), surfMat(0x9fc5e8, 0.45)));
        const A = map(S0, 0); const bA = ball(0.025, 0x222222); bA.position.copy(A); gDyn.add(bA); lA.retarget(A); lA.text = 'A';
        if (!st.hide) { const seg = []; let cur = []; conePath(st.beta).forEach(([sv, ps]) => { const pr = ps * R, m = ((pr % Th) + Th) % Th; if (cur.length && w > 0 && Math.abs(m - cur[cur.length - 1].m) > Th / 2) { seg.push(cur); cur = []; } cur.push({ p: map(sv, w > 0 ? m : pr), m }); }); if (cur.length) seg.push(cur);
          seg.forEach(c => { if (c.length > 1) gDyn.add(tube(c.map(o => o.p), 0.007, 0xc0392b)); }); }
      } else {
        gDyn.add(new THREE.Mesh(paramGeo((u, v) => { const th = u * TAU, ph = (v - 0.5) * Math.PI; return M3(Math.cos(ph) * Math.cos(th), Math.cos(ph) * Math.sin(th), Math.sin(ph)); }, 48, 24), surfMat(0x9fc5e8, 0.5)));
        const eq = []; for (let i = 0; i <= 96; i++) eq.push(M3(Math.cos(i / 96 * TAU) * 1.002, Math.sin(i / 96 * TAU) * 1.002, 0)); gDyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(eq), new THREE.LineBasicMaterial({ color: 0x5a6272 })));
        if (!st.hide) { const b = st.beta * R, gc = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * TAU; gc.push(M3(Math.cos(a) * 1.01, Math.sin(a) * Math.cos(b) * 1.01, Math.sin(a) * Math.sin(b) * 1.01)); } gDyn.add(tube(gc, 0.008, 0xc0392b)); }
        const bA = ball(0.03, 0x222222); bA.position.copy(M3(1.01, 0, 0)); gDyn.add(bA);
      }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geom3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
