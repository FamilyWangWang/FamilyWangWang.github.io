/* Analysis – Raumkurven: begleitendes Dreibein, Zykloide, Kettenlinie/Katenoid, Lissajous-Figuren und Torusknoten (ES module).
   mode 'frenet': curve 'helix' r = (cos t, sin t, c·t) · 'ellipse' (2 cos t, sin t, 0) · 'viviani' (1 + cos t, sin t, 2 sin(t/2)).
       t in degrees, c (helix pitch) 0 … 2. Curvature κ = |r′×r″|/|r′|³, torsion τ = (r′×r″)·r‴/|r′×r″|² from central
       differences. frame: T (tangent, red), N (normal, green), B (binormal, blue); osc: osculating circle (radius 1/κ).
   mode 'cyc': scene 'roll' – wheel R = 1 m rolls along the table, th = rolling angle (degrees), a rim point draws the cycloid;
       'race' – beads slide without friction from A (0|0) to B (π|−2) (metres, g = 9,81 m/s²) on a straight line, a circular arc
       (centre on the horizontal through A) and the cycloid; time T (s); 'tauto' – bead A starts at the cusp, bead B at
       height hB above the lowest point of the cycloid bowl; cos(θ/2) = cos(θ0/2)·cos(t·√(g/4R)) → both arrive after π√(R/g).
   mode 'cat': scene 'chain' – chain of length L (m) between posts 2 m apart: y = a cosh(x/a), 2a sinh(1/a) = L; par overlays
       the parabola with the same ends and sag; scene 'film' – soap film between two rings (radius 1 dm) at distance h (dm):
       r(z) = c cosh(z/c), c cosh(h/2c) = 1 (stable = larger c); no solution for h above 1,3255 → film breaks into two discs.
   mode 'liss': scene 'liss' – x = sin(a t + φ), y = sin(b t), z = sin(cz t) (cz = 0: flat); scene 'knot' – torus knot,
       p turns around the axis, q turns around the tube; torus shows the torus.
   apply(cfg) keys: mode, curve, c, t, frame, osc, scene, th, T, hB, L, par, h, a, b, phi, cz, p, q, torus, hide, reset, locked
   seen: 'f:<curve>:<c>:<t>:<osc 0|1>' · 'w:<th>' · 'r:<T>' · 'u:<hB>:<T>' · 'k:<L>:<par>' · 'm:<h>' · 'l:<a>:<b>:<phi>:<cz>' ·
         'q:<p>:<q>'. Registers window.Sims.curve3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = 2 * Math.PI, RAD = Math.PI / 180, G = 9.81;
const STR = {
  curve: L3('Kurve', '曲线', 'Curve'), curveO: { helix: L3('Schraubenlinie', '螺旋线', 'helix'), ellipse: L3('Ellipse', '椭圆', 'ellipse'), viviani: L3('Viviani-Kurve', '维维亚尼曲线', 'Viviani curve') },
  c: L3('Steigung c', '螺距参数 c', 'Pitch c'), t: L3('Parameter t (°)', '参数 t（°）', 'Parameter t (°)'), frame: L3('Dreibein T, N, B zeigen', '显示标架 T、N、B', 'Show the frame T, N, B'), osc: L3('Schmiegkreis zeigen', '显示密切圆', 'Show the osculating circle'),
  scene: L3('Versuch', '实验', 'Experiment'), sceneO: { roll: L3('Rad rollt', '滚动的轮子', 'rolling wheel'), race: L3('Wettrennen', '比赛', 'race'), tauto: L3('zwei Startpunkte', '两个起点', 'two starting points'), chain: L3('Kette', '链条', 'chain'), film: L3('Seifenhaut', '肥皂膜', 'soap film'), liss: L3('Lissajous-Figur', '李萨如图形', 'Lissajous figure'), knot: L3('Torusknoten', '环面纽结', 'torus knot') },
  th: L3('Drehwinkel des Rads (°)', '轮子转过的角度（°）', 'Angle the wheel has turned (°)'), T: L3('Zeit t (s)', '时间 t（s）', 'Time t (s)'), hB: L3('Starthöhe von B über dem Tiefpunkt (m)', 'B 在最低点上方的起始高度（m）', 'Starting height of B above the lowest point (m)'),
  L: L3('Kettenlänge L (m)', '链长 L（m）', 'Chain length L (m)'), par: L3('Parabel zum Vergleich', '对比抛物线', 'Parabola for comparison'), h: L3('Abstand der Ringe h (dm)', '两环间距 h（dm）', 'Distance between the rings h (dm)'),
  a: L3('Frequenz a (x)', '频率 a（x）', 'Frequency a (x)'), b: L3('Frequenz b (y)', '频率 b（y）', 'Frequency b (y)'), phi: L3('Phase φ (°)', '相位 φ（°）', 'Phase φ (°)'), cz: L3('Frequenz in die Tiefe (0 = flach)', '纵深方向频率（0 = 平面）', 'Frequency in depth (0 = flat)'),
  p: L3('p: Umläufe um die Achse', 'p：绕轴的圈数', 'p: turns around the axis'), q: L3('q: Umläufe um den Schlauch', 'q：绕管的圈数', 'q: turns around the tube'), torus: L3('Torus zeigen', '显示环面', 'Show the torus'),
  roF: L3('Krümmung κ = {k} · Krümmungsradius {r} · Torsion τ = {tau}', '曲率 κ = {k} · 曲率半径 {r} · 挠率 τ = {tau}', 'Curvature κ = {k} · radius of curvature {r} · torsion τ = {tau}'),
  inf: L3('unendlich', '无穷大', 'infinite'),
  roW: L3('Das Rad ist {d} m weit gerollt · Punkt {y} m über dem Tisch · Bahnlänge bisher {s} m', '轮子滚过了 {d} m · 点离桌面 {y} m · 已走过的路程 {s} m', 'The wheel has rolled {d} m · point {y} m above the table · path length so far {s} m'),
  roR: L3('t = {T} s · {list}', 't = {T} s · {list}', 't = {T} s · {list}'), arr: L3('{n} am Ziel nach {t} s', '{n} 在 {t} s 时到达终点', '{n} at the finish after {t} s'), run: L3('{n} unterwegs', '{n} 还在途中', '{n} on the way'),
  tr: { line: L3('Gerade', '直线', 'straight line'), arc: L3('Kreisbogen', '圆弧', 'circular arc'), cyc: L3('Zykloide', '摆线', 'cycloid') },
  roU: L3('t = {T} s · A: {a} · B: {b}', 't = {T} s · A：{a} · B：{b}', 't = {T} s · A: {a} · B: {b}'), down: L3('unten nach {t} s', '在 {t} s 时到达最低点', 'at the bottom after {t} s'), left: L3('noch {d} m bis unten', '离最低点还有 {d} m', '{d} m still to go'),
  roK: L3('Durchhang {s} m{d}', '下垂 {s} m{d}', 'Sag {s} m{d}'), dev: L3(' · größte Abweichung der Parabel: {d} cm', ' · 抛物线的最大偏差：{d} cm', ' · largest deviation of the parabola: {d} cm'),
  roM: L3('Seifenhaut: engste Stelle Radius {c} dm · Fläche {A} dm² (zwei Scheiben: {D} dm²)', '肥皂膜：最细处半径 {c} dm · 面积 {A} dm²（两个圆片：{D} dm²）', 'Soap film: narrowest radius {c} dm · area {A} dm² (two discs: {D} dm²)'),
  roMx: L3('Kein Katenoid möglich – die Seifenhaut reißt und bildet zwei flache Scheiben ({D} dm²).', '不可能形成悬链面——肥皂膜破裂，形成两个平的圆片（{D} dm²）。', 'No catenoid possible – the soap film breaks and forms two flat discs ({D} dm²).'),
  roL: L3('a : b = {a} : {b}{c}', 'a : b = {a} : {b}{c}', 'a : b = {a} : {b}{c}'), flat: L3(' · ebene Figur', ' · 平面图形', ' · plane figure'), spatial: L3(' · Raumkurve', ' · 空间曲线', ' · space curve'),
  roQ: L3('p = {p}, q = {q}: {what}', 'p = {p}, q = {q}：{what}', 'p = {p}, q = {q}: {what}'),
  unknot: L3('kein Knoten – die Kurve lässt sich ohne Schneiden zu einem Kreis entwirren', '不是纽结——不用剪断就能把曲线解开成一个圆', 'no knot – the curve can be untangled into a circle without cutting'),
  knot: L3('{name} mit {x} Kreuzungen (mindestens)', '{name}，（至少）{x} 个交叉点', '{name} with {x} crossings (at least)'), knotG: L3('Torusknoten', '环面纽结', 'torus knot'),
  tref: L3('Kleeblattknoten', '三叶结', 'trefoil knot'), cinq: L3('Fünfblattknoten', '五叶结', 'cinquefoil knot'),
  common: L3('gemeinsamer Teiler {d}: Die Kurve läuft {d}-mal denselben Weg wie p = {p2}, q = {q2}', '公因数 {d}：曲线 {d} 次重复 p = {p2}、q = {q2} 的同一路径', 'common factor {d}: the curve runs {d} times along the same path as p = {p2}, q = {q2}'),
  tF: L3('Krümmung κ (rot) und Torsion τ (blau) längs der Kurve', '沿曲线的曲率 κ（红）和挠率 τ（蓝）', 'Curvature κ (red) and torsion τ (blue) along the curve'),
  tW: L3('Höhe des Randpunkts über dem Tisch', '轮缘上点离桌面的高度', 'Height of the rim point above the table'),
  tR: L3('zurückgelegter Anteil der Bahn', '已走过的路程比例', 'Fraction of the track covered'), tU: L3('Weg bis zum Tiefpunkt', '到最低点的路程', 'Distance to the lowest point'),
  tK: L3('Kettenlinie (blau) und Parabel (rot)', '悬链线（蓝）和抛物线（红）', 'Catenary (blue) and parabola (red)'), tM: L3('Engste Stelle der Seifenhaut', '肥皂膜最细处', 'Narrowest point of the soap film'),
  tL: L3('x(t) (rot) und y(t) (blau)', 'x(t)（红）和 y(t)（蓝）', 'x(t) (red) and y(t) (blue)'), tQ: L3('Knotendiagramm (Blick von oben)', '纽结图（俯视）', 'Knot diagram (view from above)'),
  stable: L3('stabil', '稳定', 'stable'), unst: L3('instabil', '不稳定', 'unstable'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- maths ---------- */
export const CURVES = {
  helix: (t, c) => [Math.cos(t), Math.sin(t), c * t],
  ellipse: t => [2 * Math.cos(t), Math.sin(t), 0],
  viviani: t => [1 + Math.cos(t), Math.sin(t), 2 * Math.sin(t / 2)]
};
export const TMAX = { helix: 720, ellipse: 360, viviani: 720 };
const sub = (a, b) => a.map((x, i) => x - b[i]), add = (a, b) => a.map((x, i) => x + b[i]), mul = (a, k) => a.map(x => x * k);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), unit = a => mul(a, 1 / len(a));
export function frenet(curve, c, tDeg) {
  const f = t => CURVES[curve](t, c), t = tDeg * RAD, h = 1e-3;
  const p = f(t), pp = f(t + h), pm = f(t - h), p2 = f(t + 2 * h), m2 = f(t - 2 * h);
  const d1 = mul(sub(pp, pm), 1 / (2 * h)), d2 = mul(add(sub(pp, mul(p, 2)), pm), 1 / (h * h)), d3 = mul(add(sub(p2, mul(pp, 2)), sub(mul(pm, 2), m2)), 1 / (2 * h * h * h));
  const cr = cross(d1, d2), k = len(cr) / len(d1) ** 3, tau = len(cr) < 1e-9 ? 0 : dot(cr, d3) / dot(cr, cr);
  const Tn = unit(d1), B = len(cr) < 1e-9 ? [0, 0, 1] : unit(cr), Nn = cross(B, Tn);
  return { p, T: Tn, N: Nn, B, k, tau: Math.abs(tau) < 5e-4 ? 0 : tau };
}
/* cycloid race: A (0|0) → B (π|−2), R = 1 */
const ARC_C = (Math.PI ** 2 + 4) / (2 * Math.PI);
export const TRACKS = {
  line: u => [Math.PI * u, -2 * u],
  arc: u => { const phB = Math.PI - Math.asin(2 / ARC_C), ph = u * phB; return [ARC_C - ARC_C * Math.cos(ph), -ARC_C * Math.sin(ph)]; },
  cyc: u => { const th = u * Math.PI; return [th - Math.sin(th), -(1 - Math.cos(th))]; }
};
const raceCache = {};
export function raceTable(tr) {   // cumulative time along u (grid in w, u = w²)
  if (raceCache[tr]) return raceCache[tr];
  const n = 4000, us = [0], ts = [0]; let t = 0;
  for (let i = 1; i <= n; i++) { const u0 = ((i - 1) / n) ** 2, u1 = (i / n) ** 2, a = TRACKS[tr](u0), b = TRACKS[tr](u1), m = TRACKS[tr]((u0 + u1) / 2), ds = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.sqrt(2 * G * Math.max(1e-12, -m[1])); t += ds / v; us.push(u1); ts.push(t); }
  return (raceCache[tr] = { us, ts, total: t });
}
export function racePos(tr, time) { const R = raceTable(tr); if (time >= R.total) return { u: 1, done: true }; let lo = 0, hi = R.ts.length - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (R.ts[mid] <= time) lo = mid; else hi = mid; } const f = (time - R.ts[lo]) / (R.ts[hi] - R.ts[lo]); return { u: R.us[lo] + f * (R.us[hi] - R.us[lo]), done: false }; }
export const raceTime = tr => raceTable(tr).total;
/* tautochrone: cycloid x = θ − sin θ, y = −(1 − cos θ), θ ∈ [0, 2π]; bottom at θ = π; height above bottom = 1 + cos θ */
export const T_TAUTO = Math.PI * Math.sqrt(1 / G);
export function tautoTheta(h0, time) {   // start at height h0 on the left arm
  const th0 = Math.acos(Math.max(-1, Math.min(1, h0 - 1))), c0 = Math.cos(th0 / 2), w = Math.sqrt(G / 4);
  if (time >= T_TAUTO) return { th: Math.PI, done: true };
  return { th: 2 * Math.acos(c0 * Math.cos(w * time)), done: false };
}
export const tautoLeft = th => 4 * Math.cos(th / 2);   // arc length to the bottom
/* catenary */
export function chainA(L) { let lo = 0.05, hi = 50; for (let i = 0; i < 100; i++) { const a = (lo + hi) / 2; if (2 * a * Math.sinh(1 / a) > L) lo = a; else hi = a; } return (lo + hi) / 2; }
export function chainInfo(L) { const a = chainA(L), sag = a * (Math.cosh(1 / a) - 1); let dev = 0; for (let i = 0; i <= 200; i++) { const x = -1 + i / 100, yc = a * (Math.cosh(x / a) - Math.cosh(1 / a)), yp = sag * (x * x - 1); dev = Math.max(dev, Math.abs(yc - yp)); } return { a, sag, dev }; }
export const H_MAX = 1.3255;
export function filmC(h) {   // larger root of c cosh(h/2c) = 1, or null
  const f = c => c * Math.cosh(h / (2 * c)) - 1; let lo = 0.01, hi = 1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, m2 = m + 1e-6; if (f(m2) > f(m)) hi = m; else lo = m; }
  const cmin = (lo + hi) / 2; if (f(cmin) > 0) return null;
  let a = cmin, b = 1; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) < 0) a = m; else b = m; }
  let a2 = 0.001, b2 = cmin; for (let i = 0; i < 100; i++) { const m = (a2 + b2) / 2; if (f(m) > 0) a2 = m; else b2 = m; }
  return { c: (a + b) / 2, c2: (a2 + b2) / 2 };
}
export const filmArea = (c, h) => Math.PI * c * (h + c * Math.sinh(h / c));
export const gcd = (a, b) => b ? gcd(b, a % b) : a;
export function knotInfo(p, q) { const d = gcd(p, q), p2 = p / d, q2 = q / d; if (d > 1) return { kind: 'common', d, p2, q2 }; if (p === 1 || q === 1) return { kind: 'unknot' }; return { kind: 'knot', x: Math.min(p * (q - 1), q * (p - 1)), name: (p === 2 && q === 3) || (p === 3 && q === 2) ? 'tref' : (p === 2 && q === 5) || (p === 5 && q === 2) ? 'cinq' : null }; }
const KR = 1, Kr = 0.42;
export const knotPt = (p, q, t) => { const r = KR + Kr * Math.cos(q * t); return [r * Math.cos(p * t), Kr * Math.sin(q * t), r * Math.sin(p * t)]; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'frenet', curve: 'helix', c: 0.3, t: 0, frame: true, osc: false, scene: 'roll', th: 0, T: 0, hB: 1, L: 2.6, par: false, h: 1, a: 1, b: 2, phi: 90, cz: 0, p: 2, q: 3, torus: true, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; if (k === 'curve') st.t = Math.min(st.t, TMAX[v]); }) });
    const sl = (k, min, max, step, d) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.curve = seg('curve', ['helix', 'ellipse', 'viviani'], v => T(STR.curveO[v])); ctl.c = sl('c', 0, 2, 0.1, 1); ctl.t = sl('t', 0, 720, 5, 0); ctl.frame = tg('frame'); ctl.osc = tg('osc');
    ctl.scene = seg('scene', ['roll', 'race', 'tauto', 'chain', 'film', 'liss', 'knot'], v => T(STR.sceneO[v]));
    ctl.th = sl('th', 0, 720, 5, 0); ctl.T = sl('T', 0, 1.3, 0.01, 2); ctl.hB = sl('hB', 0.2, 2, 0.2, 1);
    ctl.L = sl('L', 2.2, 4, 0.2, 1); ctl.par = tg('par'); ctl.h = sl('h', 0.2, 1.6, 0.1, 1);
    ctl.a = sl('a', 1, 5, 1, 0); ctl.b = sl('b', 1, 5, 1, 0); ctl.phi = sl('phi', 0, 180, 15, 0); ctl.cz = sl('cz', 0, 5, 1, 0);
    ctl.p = sl('p', 1, 5, 1, 0); ctl.q = sl('q', 1, 7, 1, 0); ctl.torus = tg('torus');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const SCENES = { cyc: ['roll', 'race', 'tauto'], cat: ['chain', 'film'], liss: ['liss', 'knot'] };
  const visible = () => {
    if (st.mode === 'frenet') return st.curve === 'helix' ? ['curve', 'c', 't', 'frame', 'osc'] : ['curve', 't', 'frame', 'osc'];
    const per = { roll: ['th'], race: ['T'], tauto: ['hB', 'T'], chain: ['L', 'par'], film: ['h'], liss: ['a', 'b', 'phi', 'cz'], knot: ['p', 'q', 'torus'] }[st.scene];
    return ['scene'].concat(per);
  };
  function update() {
    const M = st.mode, VIS = visible();
    if (M !== 'frenet' && !SCENES[M].includes(st.scene)) st.scene = SCENES[M][0];
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    if (M !== 'frenet') ctl.scene.el.querySelectorAll('button').forEach((b, i) => { b.style.display = SCENES[M].includes(['roll', 'race', 'tauto', 'chain', 'film', 'liss', 'knot'][i]) ? '' : 'none'; });
    const tIn = ctl.t.el.querySelector('input[type=range]'); if (tIn) tIn.max = TMAX[st.curve];
    let ro = '';
    if (M === 'frenet') {
      see(`f:${st.curve}:${st.curve === 'helix' ? st.c : 0}:${st.t}:${st.osc ? 1 : 0}`); const F = frenet(st.curve, st.c, st.t);
      ro = T(STR.roF).replace('{k}', N(F.k, 3)).replace('{r}', F.k < 1e-6 ? T(STR.inf) : N(1 / F.k, 2)).replace('{tau}', N(F.tau, 3));
    } else if (st.scene === 'roll') {
      see(`w:${st.th}`); const th = st.th * RAD;
      const sLen = (x => { const k = Math.floor(x / TAU), r = x - k * TAU; return 8 * k + 4 * (1 - Math.cos(r / 2)); })(th);
      ro = T(STR.roW).replace('{d}', N(th, 2)).replace('{y}', N(1 - Math.cos(th), 2)).replace('{s}', N(sLen, 2));
    } else if (st.scene === 'race') {
      see(`r:${st.T}`); const list = ['line', 'arc', 'cyc'].map(tr => { const P = racePos(tr, st.T); return P.done ? T(STR.arr).replace('{n}', T(STR.tr[tr])).replace('{t}', N(raceTime(tr), 2)) : T(STR.run).replace('{n}', T(STR.tr[tr])); }).join(' · ');
      ro = T(STR.roR).replace('{T}', N(st.T, 2)).replace('{list}', list);
    } else if (st.scene === 'tauto') {
      see(`u:${st.hB}:${st.T}`); const f = h => { const P = tautoTheta(h, st.T); return P.done ? T(STR.down).replace('{t}', N(T_TAUTO, 2)) : T(STR.left).replace('{d}', N(tautoLeft(P.th), 2)); };
      ro = T(STR.roU).replace('{T}', N(st.T, 2)).replace('{a}', f(2)).replace('{b}', f(st.hB));
    } else if (st.scene === 'chain') {
      see(`k:${st.L}:${st.par ? 1 : 0}`); const C = chainInfo(st.L);
      ro = T(STR.roK).replace('{s}', N(C.sag, 2)).replace('{d}', st.par ? T(STR.dev).replace('{d}', N(C.dev * 100, 1)) : '');
    } else if (st.scene === 'film') {
      see(`m:${st.h}`); const F = filmC(st.h), D = 2 * Math.PI;
      ro = F ? T(STR.roM).replace('{c}', N(F.c, 2)).replace('{A}', N(filmArea(F.c, st.h), 2)).replace('{D}', N(D, 2)) : T(STR.roMx).replace('{D}', N(D, 2));
    } else if (st.scene === 'liss') {
      see(`l:${st.a}:${st.b}:${st.phi}:${st.cz}`); ro = T(STR.roL).replace('{a}', st.a).replace('{b}', st.b).replace('{c}', st.cz ? T(STR.spatial) : T(STR.flat));
    } else {
      see(`q:${st.p}:${st.q}`); const K = knotInfo(st.p, st.q);
      const what = K.kind === 'unknot' ? T(STR.unknot) : K.kind === 'common' ? T(STR.common).replace(/\{d\}/g, K.d).replace('{p2}', K.p2).replace('{q2}', K.q2) : T(STR.knot).replace('{name}', K.name ? T(STR[K.name]) : T(STR.knotG)).replace('{x}', K.x);
      ro = T(STR.roQ).replace('{p}', st.p).replace('{q}', st.q).replace('{what}', what);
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
    const axes = (x0, y0, x1, y1, xl, yl) => { line(x0, y1, x1, y1, 'stroke:var(--muted)'); line(x0, y0, x0, y1, 'stroke:var(--muted)'); s.txt(x1, y1 + 13, xl, 8.5, 'end', 'var(--muted)', 600); if (yl) s.txt(x0 + 4, y0 + 4, yl, 8.5, 'start', 'var(--muted)', 600); };
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    if (M === 'frenet') {
      title('tF'); const tm = TMAX[st.curve], X = t => 40 + t / tm * 280; let ks = [], ts = [];
      for (let t = 0; t <= tm; t += 5) { const F = frenet(st.curve, st.c, t); ks.push([t, F.k]); ts.push([t, F.tau]); }
      const mx = Math.max(0.6, ...ks.map(p => p[1]), ...ts.map(p => Math.abs(p[1]))), Y = v => 95 - v / mx * 62;
      axes(40, 25, 320, 157, 't (°)', ''); line(40, Y(0), 320, Y(0), 'stroke:var(--muted);stroke-dasharray:2 3');
      [0, 0.5, 1, 1.5, 2].filter(v => v <= mx).forEach(v => s.txt(36, Y(v) + 3, N(v, 1), 7.5, 'end', 'var(--muted)', 500));
      [tm / 4, tm / 2, 3 * tm / 4].forEach(t => s.txt(X(t), 167, String(t), 7.5, 'middle', 'var(--muted)', 500));
      if (st.hide) return;
      path(ks.map(([t, v]) => [X(t), Y(v)]), 'fill:none;stroke:#c0392b;stroke-width:1.6'); path(ts.map(([t, v]) => [X(t), Y(v)]), 'fill:none;stroke:#2f6fae;stroke-width:1.6');
      const F = frenet(st.curve, st.c, st.t); s.el('circle', { cx: X(st.t), cy: Y(F.k), r: 3.2, style: 'fill:#c0392b' }); s.el('circle', { cx: X(st.t), cy: Y(F.tau), r: 3.2, style: 'fill:#2f6fae' });
    } else if (st.scene === 'roll') {
      title('tW'); const X = d => 40 + d / 720 * 280, Y = y => 150 - y / 2 * 110; axes(40, 30, 320, 150, '(°)', 'y (m)');
      [0, 1, 2].forEach(v => s.txt(36, Y(v) + 3, String(v), 7.5, 'end', 'var(--muted)', 500)); [180, 360, 540].forEach(d => s.txt(X(d), 162, String(d), 7.5, 'middle', 'var(--muted)', 500));
      const pts = []; for (let d = 0; d <= st.th; d += 2) pts.push([X(d), Y(1 - Math.cos(d * RAD))]); if (pts.length > 1) path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.6');
      s.el('circle', { cx: X(st.th), cy: Y(1 - Math.cos(st.th * RAD)), r: 3.2, style: 'fill:#c0392b' });
    } else if (st.scene === 'race') {
      title('tR'); const X = t => 40 + t / 1.3 * 280, Y = f => 150 - f * 110; axes(40, 30, 320, 150, 't (s)', '');
      [0.5, 1].forEach(t => s.txt(X(t), 162, N(t, 1), 7.5, 'middle', 'var(--muted)', 500)); s.txt(36, Y(1) + 3, '100 %', 7.5, 'end', 'var(--muted)', 500);
      line(X(st.T), 30, X(st.T), 150, 'stroke:var(--muted);stroke-dasharray:3 3');
      if (st.hide) return;
      const col = { line: '#8a8f99', arc: '#e08a3c', cyc: '#c0392b' };
      ['line', 'arc', 'cyc'].forEach(tr => { const R = raceTable(tr), pts = []; for (let t = 0; t <= Math.min(st.T, R.total); t += 0.01) { const P = racePos(tr, t), len = arcLen(tr); pts.push([X(t), Y(P.u >= 1 ? 1 : arcTo(tr, P.u) / len)]); } if (pts.length > 1) path(pts, `fill:none;stroke:${col[tr]};stroke-width:1.6`); });
    } else if (st.scene === 'tauto') {
      title('tU'); const X = t => 40 + t / 1.3 * 280, Y = d => 150 - d / 4 * 110; axes(40, 30, 320, 150, 't (s)', 's (m)');
      [0.5, 1].forEach(t => s.txt(X(t), 162, N(t, 1), 7.5, 'middle', 'var(--muted)', 500)); [2, 4].forEach(v => s.txt(36, Y(v) + 3, String(v), 7.5, 'end', 'var(--muted)', 500));
      line(X(st.T), 30, X(st.T), 150, 'stroke:var(--muted);stroke-dasharray:3 3');
      if (st.hide) return;
      [[2, '#c0392b'], [st.hB, '#2f6fae']].forEach(([h, col]) => { const pts = []; for (let t = 0; t <= st.T + 1e-9; t += 0.01) pts.push([X(t), Y(tautoLeft(tautoTheta(h, t).th))]); if (pts.length > 1) path(pts, `fill:none;stroke:${col};stroke-width:1.6`); });
    } else if (st.scene === 'chain') {
      title('tK'); const C = chainInfo(st.L), sc = 110, X = x => 170 + x * sc, Y = y => 32 + y * sc * 0.75;
      s.el('rect', { x: X(-1) - 4, y: 24, width: 4, height: 140, style: 'fill:var(--muted)' }); s.el('rect', { x: X(1), y: 24, width: 4, height: 140, style: 'fill:var(--muted)' });
      if (st.hide) return;
      const pc = [], pp = []; for (let i = 0; i <= 100; i++) { const x = -1 + i / 50; pc.push([X(x), Y(C.a * (Math.cosh(1 / C.a) - Math.cosh(x / C.a)))]); pp.push([X(x), Y(C.sag * (1 - x * x))]); }
      path(pc, 'fill:none;stroke:#2f6fae;stroke-width:2'); if (st.par) path(pp, 'fill:none;stroke:#c0392b;stroke-width:1.3;stroke-dasharray:4 3');
    } else if (st.scene === 'film') {
      title('tM'); const X = h => 40 + h / 1.6 * 280, Y = c => 150 - c * 115; axes(40, 30, 320, 150, 'h (dm)', 'r (dm)');
      [0.5, 1].forEach(h => s.txt(X(h), 162, N(h, 1), 7.5, 'middle', 'var(--muted)', 500)); [0.5, 1].forEach(v => s.txt(36, Y(v) + 3, N(v, 1), 7.5, 'end', 'var(--muted)', 500));
      line(X(H_MAX), 30, X(H_MAX), 150, 'stroke:#e08a1e;stroke-dasharray:4 3'); s.txt(X(H_MAX) + 3, 44, '1,33'.replace(',', I18N.lang === 'de' ? ',' : '.'), 8, 'start', '#e08a1e', 700);
      const up = [], lo = []; for (let h = 0.05; h <= H_MAX; h += 0.01) { const F = filmC(h); if (F) { up.push([X(h), Y(F.c)]); lo.push([X(h), Y(F.c2)]); } }
      path(up, 'fill:none;stroke:#2f6fae;stroke-width:1.8'); path(lo, 'fill:none;stroke:#2f6fae;stroke-width:1.2;stroke-dasharray:3 3');
      s.txt(X(0.5), Y(0.97) + 14, T(STR.stable), 8, 'start', '#2f6fae', 700); s.txt(X(0.55), Y(0.12) + 2, T(STR.unst), 8, 'start', '#2f6fae', 600);
      if (st.hide) return; const F = filmC(st.h); if (F) s.el('circle', { cx: X(st.h), cy: Y(F.c), r: 3.5, style: 'fill:#c0392b' });
    } else if (st.scene === 'liss') {
      title('tL'); const X = t => 40 + t / TAU * 280, Y0 = 60, Y1 = 125; axes(40, 25, 320, 157, 't', '');
      const px = [], py = []; for (let i = 0; i <= 300; i++) { const t = i / 300 * TAU; px.push([X(t), Y0 - 22 * Math.sin(st.a * t + st.phi * RAD)]); py.push([X(t), Y1 - 22 * Math.sin(st.b * t)]); }
      path(px, 'fill:none;stroke:#c0392b;stroke-width:1.5'); path(py, 'fill:none;stroke:#2f6fae;stroke-width:1.5');
    } else {
      title('tQ'); const sc = 50, X = x => 170 + x * sc, Y = z => 92 + z * sc, n = 600, pts = [];
      for (let i = 0; i <= n; i++) { const P = knotPt(st.p, st.q, i / n * TAU); pts.push([X(P[0]), Y(P[2])]); }
      path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.6');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'curve', 'c', 't', 'frame', 'osc', 'scene', 'th', 'T', 'hB', 'L', 'par', 'h', 'a', 'b', 'phi', 'cz', 'p', 'q', 'torus'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}
const lenCache = {};
function arcTo(tr, u) { let s = 0, prev = TRACKS[tr](0); const n = 200; for (let i = 1; i <= n; i++) { const p = TRACKS[tr](u * i / n); s += Math.hypot(p[0] - prev[0], p[1] - prev[1]); prev = p; } return s; }
function arcLen(tr) { return lenCache[tr] || (lenCache[tr] = arcTo(tr, 1)); }

/* ---------- 3D ---------- */
const C0 = V(0, 1.0, 0);
const CAM = { frenet: [V(1.5, 1.75, 2.6), V(0, 1.0, 0)], roll: [V(0.4, 1.2, 3.6), V(0, 0.55, 0)], race: [V(0.3, 1.2, 3.3), V(0, 0.75, 0)], tauto: [V(0.3, 1.2, 3.3), V(0, 0.75, 0)], chain: [V(0.3, 1.1, 3.0), V(0, 0.95, 0)], film: [V(1.6, 1.6, 2.4), V(0, 1.0, 0)], liss: [V(1.4, 1.4, 3.0), V(0, 1.05, 0)], knot: [V(1.6, 2.4, 2.6), V(0, 1.0, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.frenet[0], target: CAM.frenet[1], fov: 34, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = () => { while (dyn.children.length) { const o = dyn.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material && c.material.map) c.material.map.dispose(); if (c.material) c.material.dispose(); }); } };
  const tube = (pts, r, col, opts = {}) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, !!opts.closed, 'catmullrom', 0), Math.max(16, pts.length * 2), r, 8, !!opts.closed), new THREE.MeshStandardMaterial({ color: col, roughness: 0.45 }));
  const ball = (r, col) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 }));
  const arrow = (from, dir, l, col) => { const a = new THREE.ArrowHelper(dir.clone().normalize(), from, l, col, 0.07, 0.04); a.line.material.linewidth = 2; return a; };
  const post = (x, z, h, col = 0x7a6a58) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, h, 12), new THREE.MeshStandardMaterial({ color: col })); m.position.set(x, h / 2, z); return m; };
  const lb = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) }));
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode === 'frenet' ? 'frenet' : st.scene;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.curve, st.c, st.t, st.frame, st.osc, st.th, st.T, st.hB, st.L, st.par, st.h, st.a, st.b, st.phi, st.cz, st.p, st.q, st.torus, st.hide]); if (key === k0) return; k0 = key;
    clear(); lb.forEach(l => l.show(false));
    if (M === 'frenet') {
      const s = st.curve === 'ellipse' ? 0.5 : 0.46, zc = st.curve === 'helix' ? -st.c * st.t * RAD : 0, xc = st.curve === 'viviani' ? -1 : 0;
      const span = st.curve === 'helix' && st.c > 0 ? Math.min(360, 1.5 / (2 * st.c * s) / RAD) : 1e9, t0 = Math.max(0, st.t - span), t1 = Math.min(TMAX[st.curve], st.t + span);
      const W = p => V(C0.x + s * (p[0] + xc), C0.y + s * (p[2] + zc), C0.z - s * p[1]);   // curve z → up
      const Wd = d => V(d[0], d[2], -d[1]);
      const pts = []; for (let d = t0; d <= t1 + 1e-9; d += 3) pts.push(W(CURVES[st.curve](d * RAD, st.c)));
      dyn.add(tube(pts, 0.012, 0x2f6fae));
      const F = frenet(st.curve, st.c, st.t), P = W(F.p), b = ball(0.035, 0x222222); b.position.copy(P); dyn.add(b);
      if (st.frame) { dyn.add(arrow(P, Wd(F.T), 0.42, 0xc0392b), arrow(P, Wd(F.N), 0.42, 0x2e8b57), arrow(P, Wd(F.B), 0.42, 0x2f6fae));
        const tip = (d, i, txt) => { lb[i].retarget(P.clone().add(Wd(d).normalize().multiplyScalar(0.44))); lb[i].text = txt; lb[i].show(true); }; tip(F.T, 0, 'T'); tip(F.N, 1, 'N'); tip(F.B, 2, 'B'); }
      if (st.osc && F.k > 1e-4) { const R = 1 / F.k, cen = add(F.p, mul(F.N, R)), ring = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU, q = add(cen, add(mul(F.N, -R * Math.cos(a)), mul(F.T, R * Math.sin(a)))); ring.push(W(q)); } dyn.add(tube(ring, 0.006, 0xe08a1e, { closed: true })); }
    } else if (M === 'roll') {
      const s = 0.2, x0 = -0.75 * TAU * s, W = (x, y) => V(x0 + s * x, 0.02 + s * y, 0.15), th = st.th * RAD;
      const pts = []; for (let d = 0; d <= st.th; d += 2) { const a = d * RAD; pts.push(W(a - Math.sin(a), 1 - Math.cos(a))); } if (pts.length > 1) dyn.add(tube(pts, 0.008, 0xc0392b));
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(s, 0.012, 8, 64), new THREE.MeshStandardMaterial({ color: 0x555b66 })); wheel.position.copy(W(th, 1)); wheel.position.z = 0.15; dyn.add(wheel);
      for (let k = 0; k < 6; k++) { const a = th + k * Math.PI / 3; dyn.add(tube([W(th, 1), W(th - Math.sin(a), 1 - Math.cos(a))], 0.004, 0x8a8f99)); }
      const P = ball(0.022, 0xc0392b); P.position.copy(W(th - Math.sin(th), 1 - Math.cos(th))); dyn.add(P);
      dyn.add(tube([W(-0.2, 0), W(4 * Math.PI + 0.2, 0)], 0.004, 0x333333));
    } else if (M === 'race' || M === 'tauto') {
      const s = 0.3, x0 = M === 'race' ? -Math.PI / 2 * s : -Math.PI * s, W = (x, y, z = 0) => V(x0 + s * x, 1.35 + s * y, z);
      if (M === 'race') {
        const col = { line: 0x8a8f99, arc: 0xe08a3c, cyc: 0xc0392b }, zz = { line: -0.12, arc: 0, cyc: 0.12 };
        ['line', 'arc', 'cyc'].forEach(tr => { const pts = []; for (let i = 0; i <= 120; i++) { const p = TRACKS[tr](i / 120); pts.push(W(p[0], p[1], zz[tr])); } dyn.add(tube(pts, 0.008, col[tr]));
          if (!st.hide) { const P = racePos(tr, st.T), q = TRACKS[tr](P.u), b = ball(0.028, col[tr]); b.position.copy(W(q[0], q[1], zz[tr])).add(V(0, 0.03, 0)); dyn.add(b); } });
        dyn.add(post(W(0, 0).x - 0.03, 0, 1.35), post(W(Math.PI, -2).x + 0.03, 0, 1.35 - 0.6));
        lb[0].retarget(W(0, 0, -0.15)); lb[0].text = 'A'; lb[0].show(true); lb[1].retarget(W(Math.PI, -2, 0.18)); lb[1].text = 'B'; lb[1].show(true);
      } else {
        const pts = []; for (let i = 0; i <= 160; i++) { const a = i / 160 * TAU; pts.push(W(a - Math.sin(a), -(1 - Math.cos(a)))); }
        [-0.05, 0.05].forEach(z => dyn.add(tube(pts.map(p => V(p.x, p.y, z)), 0.007, 0x8a6a3a)));
        [[2, 0xc0392b, 0, 'A'], [st.hB, 0x2f6fae, 1, 'B']].forEach(([h, col, i, n]) => { const P = tautoTheta(h, st.hide ? 0 : st.T), a = P.th, b = ball(0.03, col); b.position.copy(W(a - Math.sin(a), -(1 - Math.cos(a)))).add(V(0, 0.03, 0)); dyn.add(b); lb[i].retarget(b.position.clone()); lb[i].text = n; lb[i].show(true); });
      }
    } else if (M === 'chain') {
      const C = chainInfo(st.L), s = 0.55, top = 1.55, W = (x, y) => V(s * x, top + s * y, 0);
      dyn.add(post(-s - 0.03, 0, top + 0.03), post(s + 0.03, 0, top + 0.03));
      const n = Math.round(st.L / 0.06); for (let i = 0; i <= n; i++) { const target = -st.L / 2 + i * st.L / n, x = C.a * Math.asinh(target / C.a), b = ball(0.016, 0x8a8f99); b.position.copy(W(x, C.a * (Math.cosh(x / C.a) - Math.cosh(1 / C.a)))); dyn.add(b); }
      if (st.par && !st.hide) { const pts = []; for (let i = 0; i <= 80; i++) { const x = -1 + i / 40; pts.push(W(x, C.sag * (x * x - 1)).add(V(0, 0, 0.03))); } dyn.add(tube(pts, 0.006, 0xc0392b)); }
    } else if (M === 'film') {
      const s = 0.42, W = (r, a, z) => V(C0.x + s * r * Math.cos(a), C0.y + s * z, C0.z + s * r * Math.sin(a));
      [-1, 1].forEach(sg => { const ring = new THREE.Mesh(new THREE.TorusGeometry(s, 0.012, 8, 72), new THREE.MeshStandardMaterial({ color: 0x8a8f99, metalness: 0.6, roughness: 0.3 })); ring.rotation.x = Math.PI / 2; ring.position.set(C0.x, C0.y + sg * s * st.h / 2, C0.z); dyn.add(ring); });
      const F = st.hide ? null : filmC(st.h), mat = new THREE.MeshStandardMaterial({ color: 0x7fbfff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, roughness: 0.15, metalness: 0.2, depthWrite: false });
      if (F) { const prof = []; for (let i = 0; i <= 40; i++) { const z = -st.h / 2 + i / 40 * st.h; prof.push(new THREE.Vector2(s * F.c * Math.cosh(z / F.c), s * z)); } const m = new THREE.Mesh(new THREE.LatheGeometry(prof, 72), mat); m.position.copy(C0); dyn.add(m); }
      else if (!st.hide) [-1, 1].forEach(sg => { const d = new THREE.Mesh(new THREE.CircleGeometry(s, 64), mat); d.rotation.x = -Math.PI / 2; d.position.set(C0.x, C0.y + sg * s * st.h / 2, C0.z); dyn.add(d); });
      dyn.add(post(C0.x - s - 0.05, C0.z, C0.y + s * 0.8));
    } else if (M === 'liss') {
      const s = 0.42, W = p => V(C0.x + s * p[0], C0.y + 0.05 + s * p[1], C0.z + s * p[2]), pts = [];
      for (let i = 0; i <= 1200; i++) { const t = i / 1200 * TAU; pts.push(W([Math.sin(st.a * t + st.phi * RAD), Math.sin(st.b * t), st.cz ? Math.sin(st.cz * t) : 0])); }
      dyn.add(tube(pts, 0.008, 0x2f6fae));
      const fr = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * s, 2 * s, st.cz ? 2 * s : 0.001)), new THREE.LineBasicMaterial({ color: 0x8a8f99 })); fr.position.copy(C0).add(V(0, 0.05, 0)); dyn.add(fr);
    } else {
      const s = 0.42, W = p => V(C0.x + s * p[0], C0.y + s * p[1], C0.z + s * p[2]), pts = [];
      for (let i = 0; i <= 900; i++) pts.push(W(knotPt(st.p, st.q, i / 900 * TAU)));
      dyn.add(tube(pts, 0.022, 0xc0392b, { closed: true }));
      if (st.torus) { const tor = new THREE.Mesh(new THREE.TorusGeometry(s * KR, s * Kr * 0.94, 32, 96), new THREE.MeshStandardMaterial({ color: 0x9fb8d8, transparent: true, opacity: 0.3, depthWrite: false })); tor.rotation.x = Math.PI / 2; tor.position.copy(C0); dyn.add(tor); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.curve3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
