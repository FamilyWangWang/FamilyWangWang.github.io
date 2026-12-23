/* Atom- und Kernphysik – Rutherford, γ-Absorption, Bragg-Peak, Kernspin/MRT (ES module).
   mode 'ruth': α particles (energy Ea = 2 … 8 MeV) on a gold nucleus (Z = 79). d = k·2·79·e²/Ea = 227.5 MeV·fm / Ea is the
       distance of closest approach in a head-on collision. Impact parameter b = 0 … 100 fm: tan(θ/2) = d/(2b),
       r_min = d/2·(1 + 1/sin(θ/2)). The track is integrated numerically (a = (d/2)·r̂/r², v0 = 1, units fm).
       many = true: 60 tracks, b uniform in area over 5 … 200 fm, in planes around the beam axis (blue θ < 15°, orange, red θ > 90°). Fraction scattered by more
       than 90° in a gold foil of 0.4 µm: P = n·t·π(d/2)², n = 5.9·10²⁸ m⁻³.
   mode 'pet': positron emission tomography. Tracer at x = sx (−0.2 … 0.2 m, step 0.05) in a body inside a detector ring
       (radius 0.4 m, 36 blocks). Each annihilation e⁺ + e⁻ → 2 γ (511 keV each) sends both quanta in opposite directions
       (event i: direction φ_i from a fixed pseudo-random list); n = 0 … 40 events are drawn as lines of response.
       tof = time of flight: Δt = 2·s/c, s = signed distance of the source from the midpoint of the line.
   mode 'bragg': depth–dose curve in water. ptype 'photon' (6 MV X-rays: build-up, then e^(−0.045 z)) or 'proton':
       range R = 0.0022·Ep^1.77 cm (Ep = 70 … 230 MeV), D ∝ (R − z + s)^(−0.45) before the range, Gaussian fall-off
       with σ = 0.012·R^0.935 + 0.25 cm (range straggling + energy spread), offset 2.5σ. Tumour dose = maximum within ±1.5 cm. Tumour at depth tum = 5 … 25 cm, ±1.5 cm.
   mode 'mrt': protons in B0 = 0.5 … 3 T precess with f_L = 42.58 MHz/T · B. Radio pulse frequency f = 20 … 130 MHz
       (step 0.1), flip angle ang = 0 … 180° (step 15). A spin is flipped if |f − f_L| ≤ 0.08 MHz (grad on: B varies by
       40 mT/m along x, seven spins at x = −0.3 … 0.3 m, Δf = 0.17 MHz per 0.1 m) or ≤ 0.3 MHz (grad off, all spins
       see B0). Signal ∝ Σ sin(ang) over the flipped spins.
   apply(cfg) keys: mode, Ea, b, many, sx, n, tof, ptype, Ep, tum, B, f, ang, grad, hide, reset, locked
   seen: 'r:<Ea>:<b>:<many 0|1>' · 'p:<sx>:<n>:<tof 0|1>' · 'b:<ptype>:<Ep>:<tum>' · 'm:<B>:<f>:<ang>:<grad 0|1>'
   Registers window.Sims.kern3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  Ea: L3('Energie der α-Teilchen (MeV)', 'α 粒子的能量（MeV）', 'Energy of the α particles (MeV)'), b: L3('Stoßparameter b (fm)', '碰撞参数 b（fm）', 'Impact parameter b (fm)'),
  many: L3('viele Teilchen', '大量粒子', 'many particles'),
  sx: L3('Ort des Tracers x (m)', '示踪剂位置 x（m）', 'Position of the tracer x (m)'), n: L3('registrierte Paare', '记录到的光子对', 'Recorded pairs'), tof: L3('Laufzeit messen', '测量飞行时间', 'Measure the time of flight'),
  ptype: L3('Strahlung', '射线', 'Radiation'), ptypeO: { photon: L3('Röntgen (Photonen)', 'X 射线（光子）', 'X-rays (photons)'), proton: L3('Protonen', '质子', 'protons') },
  Ep: L3('Energie der Protonen (MeV)', '质子能量（MeV）', 'Proton energy (MeV)'), tum: L3('Tiefe des Tumors (cm)', '肿瘤深度（cm）', 'Depth of the tumour (cm)'),
  B: L3('Magnetfeld B₀ (T)', '磁场 B₀（T）', 'Magnetic field B₀ (T)'), f: L3('Frequenz des Radiopulses (MHz)', '射频脉冲频率（MHz）', 'Frequency of the radio pulse (MHz)'),
  ang: L3('Kippwinkel des Pulses (°)', '脉冲翻转角（°）', 'Flip angle of the pulse (°)'), grad: L3('Gradientenfeld an', '开启梯度场', 'Gradient field on'),
  roR: L3('Ablenkwinkel θ = {t}° · kleinster Abstand zum Kern {r} fm{x}', '偏转角 θ = {t}° · 离核最近距离 {r} fm{x}', 'Deflection θ = {t}° · closest distance to the nucleus {r} fm{x}'),
  back: L3(' – das Teilchen fliegt zurück', ' ——粒子被弹回', ' – the particle flies back'),
  roM: L3('Goldfolie 0,4 µm: etwa 1 von {n} α-Teilchen wird um mehr als 90° abgelenkt', '0.4 µm 金箔：大约每 {n} 个 α 粒子中有 1 个偏转超过 90°', 'Gold foil 0.4 µm: about 1 in {n} α particles is deflected by more than 90°'),
  roP0: L3('Noch kein Photonenpaar registriert', '尚未记录到光子对', 'No photon pair recorded yet'),
  roP: L3('{n} Paare · jedes γ-Quant 511 keV{x}', '{n} 对 · 每个 γ 光子 511 keV{x}', '{n} pairs · each γ quantum 511 keV{x}'),
  roPx: L3(' · Schnittpunkt der Linien bei x = {x} m', ' · 连线交点在 x = {x} m', ' · lines cross at x = {x} m'),
  roPt: L3(' · letztes Paar: Laufzeitunterschied {t} ns → Quelle {s} cm neben der Linienmitte', ' · 最后一对：飞行时间差 {t} ns → 放射源偏离连线中点 {s} cm', ' · last pair: time difference {t} ns → source {s} cm from the middle of the line'),
  roBp: L3('Reichweite {R} cm · Maximum in {p} cm Tiefe · Dosis an der Haut {s} %, im Tumor bis zu {t} %, 3 cm dahinter {a} %', '射程 {R} cm · 最大值在 {p} cm 深处 · 皮肤处剂量 {s}%，肿瘤处最高 {t}%，其后 3 cm 处 {a}%', 'Range {R} cm · maximum at a depth of {p} cm · dose at the skin {s} %, in the tumour up to {t} %, 3 cm behind it {a} %'),
  roBx: L3('Maximum in {p} cm Tiefe · Dosis an der Haut {s} %, im Tumor bis zu {t} %, 3 cm dahinter {a} %', '最大值在 {p} cm 深处 · 皮肤处剂量 {s}%，肿瘤处最高 {t}%，其后 3 cm 处 {a}%', 'Maximum at a depth of {p} cm · dose at the skin {s} %, in the tumour up to {t} %, 3 cm behind it {a} %'),
  roMr: L3('Larmorfrequenz in der Mitte {fl} MHz · {k} von 7 Kernspins gekippt · Signal {s} %', '中心处拉莫尔频率 {fl} MHz · 7 个核自旋中有 {k} 个被翻转 · 信号 {s}%', 'Larmor frequency at the centre {fl} MHz · {k} of 7 nuclear spins tipped · signal {s} %'),
  tR: L3('Ablenkwinkel θ und Stoßparameter b', '偏转角 θ 与碰撞参数 b', 'Deflection θ and impact parameter b'), tG: L3('Detektorring von vorn', '探测器环正视图', 'Detector ring seen from the front'),
  tB: L3('Dosis entlang des Strahls (Wasser)', '沿射束的剂量（水中）', 'Dose along the beam (water)'), tM: L3('Larmorfrequenz entlang x', '沿 x 方向的拉莫尔频率', 'Larmor frequency along x'),
  depth: L3('Tiefe (cm)', '深度（cm）', 'Depth (cm)'), tumour: L3('Tumor', '肿瘤', 'tumour'), tracer: L3('Tracer', '示踪剂', 'tracer'),
  gold: L3('Goldkern', '金原子核', 'gold nucleus'), pulse: L3('Radiopuls', '射频脉冲', 'radio pulse'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
export const dClose = Ea => 227.5 / Ea;
export const theta = (Ea, b) => b <= 0 ? 180 : 2 * Math.atan(dClose(Ea) / (2 * b)) * 180 / Math.PI;
export const rMin = (Ea, b) => { const d = dClose(Ea), t = theta(Ea, b) * Math.PI / 360; return d / 2 * (1 + 1 / Math.sin(t)); };
export const backFrac = Ea => { const r = dClose(Ea) / 2 * 1e-15; return 5.9e28 * 4e-7 * Math.PI * r * r; };
export function track(Ea, b, x0 = -220, xmax = 240) {
  const k = dClose(Ea) / 2; let x = x0, y = b, vx = 1, vy = 0; const pts = [[x, y]];
  const acc = (x, y) => { const r = Math.hypot(x, y), s = k / (r * r * r); return [s * x, s * y]; };
  for (let i = 0; i < 40000; i++) {
    const r = Math.hypot(x, y), dt = Math.min(2, Math.max(0.02, r / 40));
    const a1 = acc(x, y), x2 = x + vx * dt / 2, y2 = y + vy * dt / 2, a2 = acc(x2, y2);
    const vx2 = vx + a1[0] * dt / 2, vy2 = vy + a1[1] * dt / 2;
    x += vx2 * dt; y += vy2 * dt; vx += a2[0] * dt; vy += a2[1] * dt;
    if (i % 3 === 0) pts.push([x, y]);
    if (Math.hypot(x, y) > Math.max(-x0, xmax) + 20) break;
  }
  pts.push([x, y]); return pts;
}
export const PHI = Array.from({ length: 40 }, (_, i) => { const x = Math.sin(i * 91.7 + 12.3) * 43758.5453; return (x - Math.floor(x)) * Math.PI; });
export function lor(sx, i) {   // line of response through (sx, 0) with direction PHI[i], ends on the ring r = 0.4 m
  const c = Math.cos(PHI[i]), s = Math.sin(PHI[i]), bq = sx * c, cq = sx * sx - 0.16, t = Math.sqrt(bq * bq - cq);
  const A = [sx + (-bq + t) * c, (-bq + t) * s], B = [sx + (-bq - t) * c, (-bq - t) * s], mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const off = Math.hypot(sx - mid[0], -mid[1]), sign = ((sx - mid[0]) * c + (0 - mid[1]) * s) >= 0 ? 1 : -1;
  return { A, B, off: off * sign, dt: 2 * off / 3e8 * 1e9 };
}
export const range = Ep => 0.0022 * Math.pow(Ep, 1.77);
export function dose(ptype, Ep, z) {
  if (ptype === 'photon') return (1 - Math.exp(-z / 0.5)) * Math.exp(-0.045 * z);
  const R = range(Ep), s = 0.012 * Math.pow(R, 0.935) + 0.25, pre = z0 => Math.pow(Math.max(R - z0, 0) + 2.5 * s, -0.45);
  return z <= R ? pre(z) : pre(R) * Math.exp(-(((z - R) / s) ** 2));
}
export function doseInfo(ptype, Ep, tum) {
  let mx = 0, zp = 0; for (let z = 0; z <= 35; z += 0.05) { const v = dose(ptype, Ep, z); if (v > mx) { mx = v; zp = z; } }
  const rel = z => dose(ptype, Ep, z) / mx;
  let tm = 0; for (let z = tum - 1.5; z <= tum + 1.5001; z += 0.05) tm = Math.max(tm, rel(z));
  return { zp, skin: rel(0.2), tum: tm, after: rel(tum + 3), R: range(Ep), mx };
}
export const fL = B => 42.58 * B;
export const XS = [-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3];
export function spins(B, f, ang, grad) { return XS.map(x => { const fl = fL(B + (grad ? 0.04 * x : 0)), on = ang > 0 && Math.abs(f - fl) <= (grad ? 0.08 : 0.3); return { x, fl, on, tilt: on ? ang : 0 }; }); }

function makeFlat(init) {
  const st = Object.assign({ mode: 'ruth', Ea: 5, b: 50, many: false, sx: 0, n: 0, tof: false, ptype: 'proton', Ep: 150, tum: 15, B: 1.5, f: 60, ang: 0, grad: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, d) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.Ea = sl('Ea', 2, 8, 0.5, 1); ctl.b = sl('b', 0, 100, 5, 0); ctl.many = tg('many');
    ctl.sx = sl('sx', -0.2, 0.2, 0.05, 2); ctl.n = sl('n', 0, 40, 1, 0); ctl.tof = tg('tof');
    ctl.ptype = seg('ptype', ['photon', 'proton']); ctl.Ep = sl('Ep', 70, 230, 5, 0); ctl.tum = sl('tum', 5, 25, 1, 0);
    ctl.B = sl('B', 0.5, 3, 0.5, 1); ctl.f = sl('f', 20, 130, 0.1, 1); ctl.ang = sl('ang', 0, 180, 15, 0); ctl.grad = tg('grad');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ ruth: st.many ? ['Ea', 'many'] : ['Ea', 'b', 'many'], pet: ['sx', 'n', 'tof'], bragg: st.ptype === 'proton' ? ['ptype', 'Ep', 'tum'] : ['ptype', 'tum'], mrt: ['B', 'f', 'ang', 'grad'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'ruth') {
      see(`r:${st.Ea}:${st.b}:${st.many ? 1 : 0}`);
      if (st.many) ro = T(STR.roM).replace('{n}', N(Math.round(1 / backFrac(st.Ea) / 1000) * 1000, 0));
      else { const t = theta(st.Ea, st.b); ro = T(STR.roR).replace('{t}', N(t, 1)).replace('{r}', N(rMin(st.Ea, st.b), 1)).replace('{x}', t > 90 ? T(STR.back) : ''); }
    } else if (M === 'pet') {
      see(`p:${st.sx}:${st.n}:${st.tof ? 1 : 0}`);
      if (!st.n) ro = T(STR.roP0);
      else { const l = lor(st.sx, st.n - 1);
        ro = T(STR.roP).replace('{n}', st.n).replace('{x}', (st.n >= 2 ? T(STR.roPx).replace('{x}', N(st.sx, 2)) : '') + (st.tof ? T(STR.roPt).replace('{t}', N(Math.abs(l.dt), 2)).replace('{s}', N(Math.abs(l.off) * 100, 1)) : '')); }
    } else if (M === 'bragg') {
      see(`b:${st.ptype}:${st.Ep}:${st.tum}`); const D = doseInfo(st.ptype, st.Ep, st.tum), P = x => N(Math.round(x * 100), 0);
      ro = T(st.ptype === 'proton' ? STR.roBp : STR.roBx).replace('{R}', N(D.R, 1)).replace('{p}', N(D.zp, 1)).replace('{s}', P(D.skin)).replace('{t}', P(D.tum)).replace('{a}', P(D.after));
    } else {
      see(`m:${st.B}:${st.f}:${st.ang}:${st.grad ? 1 : 0}`); const S = spins(st.B, st.f, st.ang, st.grad), k = S.filter(s => s.on).length;
      ro = T(STR.roMr).replace('{fl}', N(fL(st.B), 2)).replace('{k}', k).replace('{s}', N(Math.round(100 * k * Math.sin(st.ang * Math.PI / 180) / 7), 0));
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
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (xl, yl) => { line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 24, 40, 150, 'stroke:var(--muted)'); s.txt(320, 164, xl, 8.5, 'end', 'var(--muted)', 600); s.txt(44, 30, yl, 8.5, 'start', 'var(--muted)', 600); };
    if (M === 'ruth') {
      title('tR'); const X = b => 40 + b / 100 * 280, Y = t => 150 - t / 180 * 115; axes('b (fm)', 'θ (°)');
      [25, 50, 75].forEach(b => s.txt(X(b), 161, String(b), 7.5, 'middle', 'var(--muted)', 500)); [90, 180].forEach(t => s.txt(36, Y(t) + 3, String(t), 7.5, 'end', 'var(--muted)', 500));
      line(40, Y(90), 320, Y(90), 'stroke:var(--muted);stroke-dasharray:2 3');
      const pts = []; for (let b = 0.5; b <= 100; b += 0.5) pts.push([X(b), Y(theta(st.Ea, b))]); path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.6');
      if (!st.hide && !st.many) s.el('circle', { cx: X(st.b), cy: Y(theta(st.Ea, st.b)), r: 3.5, style: 'fill:#2f6fae' });
    } else if (M === 'pet') {
      title('tG'); const cx = 170, cy = 92, k = 150, P = q => [cx + q[0] * k, cy - q[1] * k];
      s.el('circle', { cx, cy, r: 0.4 * k, style: 'fill:none;stroke:var(--muted);stroke-width:5;stroke-opacity:0.5' });
      s.el('ellipse', { cx, cy, rx: 0.3 * k, ry: 0.2 * k, style: 'fill:#e8c8a8;fill-opacity:0.35;stroke:#b08a6a' });
      [-0.2, 0, 0.2].forEach(x => s.txt(cx + x * k, 165, N(x, 1), 7.5, 'middle', 'var(--muted)', 500)); s.txt(cx + 0.3 * k + 46, 165, 'x (m)', 8, 'start', 'var(--muted)', 600);
      if (st.hide) return;
      for (let i = 0; i < st.n; i++) { const l = lor(st.sx, i), a = P(l.A), b = P(l.B); line(a[0], a[1], b[0], b[1], `stroke:#8e44ad;stroke-width:1;stroke-opacity:${i === st.n - 1 ? 1 : 0.55}`); }
      if (st.n && st.tof) { const l = lor(st.sx, st.n - 1), m = P([(l.A[0] + l.B[0]) / 2, (l.A[1] + l.B[1]) / 2]); s.el('circle', { cx: m[0], cy: m[1], r: 2.5, style: 'fill:var(--text)' }); }
      if (st.n >= 2) { const q = P([st.sx, 0]); s.el('circle', { cx: q[0], cy: q[1], r: 3.5, style: 'fill:#c0392b' }); }
    } else if (M === 'bragg') {
      title('tB'); const X = z => 40 + z / 32 * 280, Y = v => 150 - v * 112; axes(T(STR.depth), '%');
      [5, 10, 15, 20, 25].forEach(z => s.txt(X(z), 161, String(z), 7.5, 'middle', 'var(--muted)', 500)); s.txt(36, Y(1) + 3, '100', 7.5, 'end', 'var(--muted)', 500); s.txt(36, Y(0.5) + 3, '50', 7.5, 'end', 'var(--muted)', 500);
      s.el('rect', { x: X(st.tum - 1.5), y: 24, width: X(3) - 40, height: 126, style: 'fill:#e08a3c;fill-opacity:0.2' }); s.txt(X(st.tum), 34, T(STR.tumour), 8, 'middle', '#b5651d', 700);
      if (st.hide) return;
      const D = doseInfo(st.ptype, st.Ep, st.tum), pts = []; for (let z = 0; z <= 32; z += 0.1) pts.push([X(z), Y(dose(st.ptype, st.Ep, z) / D.mx)]);
      path(pts, `fill:none;stroke:${st.ptype === 'proton' ? '#c0392b' : '#5a6070'};stroke-width:1.8`);
    } else {
      title('tM'); const X = x => 40 + (x + 0.35) / 0.7 * 280, S = spins(st.B, st.f, st.ang, st.grad), lo = fL(st.B) - 0.7, hi = fL(st.B) + 0.7, Y = f => 150 - (f - lo) / (hi - lo) * 115;
      axes('x (m)', 'f (MHz)'); [-0.2, 0, 0.2].forEach(x => s.txt(X(x), 161, N(x, 1), 7.5, 'middle', 'var(--muted)', 500)); s.txt(36, Y(fL(st.B)) + 3, N(fL(st.B), 1), 7.5, 'end', 'var(--muted)', 500);
      line(X(-0.35), Y(fL(st.B + (st.grad ? -0.014 : 0))), X(0.35), Y(fL(st.B + (st.grad ? 0.014 : 0))), 'stroke:#2f6fae;stroke-width:1.6');
      if (st.hide) return;
      if (st.f >= lo && st.f <= hi) line(40, Y(st.f), 320, Y(st.f), 'stroke:#c0392b;stroke-dasharray:4 3');
      S.forEach(p => s.el('circle', { cx: X(p.x), cy: Y(p.fl), r: 3.2, style: `fill:${p.on ? '#c0392b' : 'var(--muted)'}` }));
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'Ea', 'b', 'many', 'sx', 'n', 'tof', 'ptype', 'Ep', 'tum', 'B', 'f', 'ang', 'grad'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const C0 = V(0, 1.0, 0);
const CAM = { ruth: [V(0.4, 2.1, 3.0), V(0, 1.0, 0)], pet: [V(1.6, 1.4, 2.4), V(0, 0.9, 0)], bragg: [V(0.2, 1.7, 3.1), V(0, 0.7, 0)], mrt: [V(0.4, 1.7, 3.0), V(0, 0.95, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.ruth[0], target: CAM.ruth[1], fov: 34, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const box = (w, h, d, col, op = 1) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(col, { transparent: op < 1, opacity: op, depthWrite: op >= 1 }));
  const sph = (r, col, o) => new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(col, o));
  const polyline = (pts, col, op = 1) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op })); dyn.add(l); return l; };
  const arrow = (from, dir, len, col, h = 0.06, w = 0.035) => { const a = new THREE.ArrowHelper(dir.clone().normalize(), from, len, col, h, w); dyn.add(a); return a; };
  const lb = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const rng = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  let mode0 = '', k0 = '', spinArr = [], tSp = 0;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.Ea, st.b, st.many, st.sx, st.n, st.tof, st.ptype, st.Ep, st.tum, st.B, st.f, st.ang, st.grad, st.hide]); if (key === k0) return; k0 = key;
    clear(dyn); spinArr = []; lb.forEach(l => l.show(false));
    if (M === 'ruth') {
      const sc = 1 / 100;   // 1 unit = 100 fm
      const nuc = sph(0.05, 0xd4a017, { metalness: 0.5 }); nuc.position.copy(C0); dyn.add(nuc); label(0, C0.clone().add(V(0, 0.08, 0)), T(STR.gold));
      const toV = (p, ang = 0) => V(p[0] * sc, p[1] * sc * Math.cos(ang), p[1] * sc * Math.sin(ang)).add(C0);
      if (st.many && st.hide) { for (let i = 0; i < 12; i++) { const ang = i / 12 * Math.PI * 2, b = 60 + 120 * rng(i); polyline([toV([-220, b], ang), toV([-60, b], ang)], 0xc0392b, 0.6); } }
      else if (st.many) {
        for (let i = 0; i < 60; i++) { const b = 5 + 195 * Math.sqrt(rng(i)), ang = rng(i + 100) * Math.PI * 2, pts = track(st.Ea, b); const t = theta(st.Ea, b);
          polyline(pts.map(p => toV(p, ang)), t > 90 ? 0xc0392b : t > 15 ? 0xe08a3c : 0x2f6fae, 0.8); }
      } else if (!st.hide) {
        const pts = track(st.Ea, st.b); polyline(pts.map(p => toV(p)), 0xc0392b);
        const r = rMin(st.Ea, st.b), ring = new THREE.Mesh(new THREE.TorusGeometry(r * sc, 0.003, 6, 64), new THREE.MeshBasicMaterial({ color: 0x8a8f99 })); ring.position.copy(C0); dyn.add(ring);
        const last = pts[pts.length - 1], prev = pts[pts.length - 6]; arrow(toV(prev), toV(last).sub(toV(prev)), 0.1, 0xc0392b);
      } else { polyline([toV([-220, st.b]), toV([-60, st.b])], 0xc0392b); }
      const src = box(0.25, 0.18, 0.18, 0x5a6070); src.position.set(-2.4, 1.0, 0); dyn.add(src); label(1, V(-2.4, 1.15, 0), 'α');
    } else if (M === 'pet') {
      const R = 0.55, k = R / 0.4, cen = V(0, 0.9, 0), P = q => V(q[0] * k, q[1] * k, 0).add(cen);
      for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, d = box(0.08, 0.06, 0.3, 0x3a3f4a); d.position.set(Math.cos(a) * (R + 0.04), Math.sin(a) * (R + 0.04), 0).add(cen); d.rotation.z = a; dyn.add(d); }
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.3 * k, 0.3 * k, 1.4, 40), mat(0xe8c8a8, { transparent: true, opacity: 0.25, depthWrite: false })); body.scale.set(1, 1, 0.2 / 0.3); body.rotation.x = Math.PI / 2; body.position.copy(cen); dyn.add(body);
      const tr = sph(0.035, 0xc0392b, { emissive: 0x601010 }); tr.position.copy(P([st.sx, 0])); dyn.add(tr); label(0, P([st.sx, 0]).add(V(0, 0.07, 0.1)), T(STR.tracer));
      if (!st.hide) for (let i = 0; i < st.n; i++) { const l = lor(st.sx, i), last = i === st.n - 1; polyline([P(l.A), P(l.B)], 0x8e44ad, last ? 1 : 0.5);
        if (last) { const hit = q => { const a = Math.atan2(q[1], q[0]), j = Math.round(a / (Math.PI * 2) * 36), aa = j / 36 * Math.PI * 2, d = box(0.085, 0.065, 0.31, 0xf1c40f); d.position.set(Math.cos(aa) * (R + 0.04), Math.sin(aa) * (R + 0.04), 0).add(cen); d.rotation.z = aa; dyn.add(d); }; hit(l.A); hit(l.B);
          if (st.tof) { const m = P([(l.A[0] + l.B[0]) / 2, (l.A[1] + l.B[1]) / 2]), mk = sph(0.02, 0x222222); mk.position.copy(m); dyn.add(mk); } } }
    } else if (M === 'bragg') {
      const L = 2.0, sc = L / 32, tank = box(L, 0.6, 0.6, 0x9fd0f0, 0.25); tank.position.set(0, 0.6, 0); dyn.add(tank);
      const x0 = -L / 2; const tum = sph(0.09, 0xe08a3c, { transparent: true, opacity: 0.7 }); tum.position.set(x0 + st.tum * sc, 0.6, 0); dyn.add(tum); label(0, V(x0 + st.tum * sc, 0.78, 0), T(STR.tumour));
      const nz = 0.03; arrow(V(x0 - 0.5, 0.6, 0), V(1, 0, 0), 0.45, st.ptype === 'proton' ? 0xc0392b : 0x5a6070); label(1, V(x0 - 0.45, 0.68, 0), T(STR.ptypeO[st.ptype]));
      if (!st.hide) { const D = doseInfo(st.ptype, st.Ep, st.tum); for (let z = 0; z < 32; z += 0.5) { const v = dose(st.ptype, st.Ep, z + 0.25) / D.mx; if (v < 0.02) continue;
        const c = new THREE.Color().setHSL(0.66 - 0.66 * v, 0.85, 0.5), seg = new THREE.Mesh(new THREE.CylinderGeometry(nz + 0.06 * v, nz + 0.06 * v, 0.5 * sc, 16), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85 }));
        seg.rotation.z = Math.PI / 2; seg.position.set(x0 + (z + 0.25) * sc, 0.6, 0); dyn.add(seg); } }
    } else {
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.75, 8, 24), mat(0xe8c8a8, { transparent: true, opacity: 0.3, depthWrite: false })); body.rotation.z = Math.PI / 2; body.position.set(0, 0.85, 0); dyn.add(body);
      const S = spins(st.B, st.f, st.ang, st.grad);
      S.forEach((p, i) => { const pos = V(p.x * 2.2, 0.85, 0); const a = new THREE.ArrowHelper(V(0, 1, 0), pos, 0.25, st.hide ? 0x8a8f99 : p.on ? 0xc0392b : 0x2f6fae, 0.06, 0.04); dyn.add(a);
        const blen = 0.35 * (st.B + (st.grad ? 0.04 * p.x : 0)) / 1.5 * (st.grad ? (1 + p.x * 1.2) : 1); arrow(V(p.x * 2.2, 1.35, -0.3), V(0, 1, 0), Math.max(0.08, blen), 0x8a8f99, 0.05, 0.03);
        spinArr.push({ a, tilt: st.hide ? 0 : p.tilt, ph: i * 0.7 }); });
      label(0, V(-0.9, 1.75, -0.3), 'B₀');
      if (!st.hide && st.ang > 0) { const coil = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.015, 8, 40), mat(0xd4a017, { metalness: 0.5 })); coil.position.set(0, 0.85, 0); coil.rotation.y = Math.PI / 2; dyn.add(coil); label(1, V(0, 1.3, 0.1), T(STR.pulse)); }
    }
  }
  bench.onFrame(dt => {
    if (flat.state.mode !== 'mrt') return; tSp += dt;
    spinArr.forEach(s => { const t = Math.max(10, s.tilt) * Math.PI / 180, ph = tSp * 3 + s.ph; s.a.setDirection(V(Math.sin(t) * Math.cos(ph), Math.cos(t), Math.sin(t) * Math.sin(ph))); });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.kern3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
