/* Mechanik (Kl. 7–10) – Luftdruck, Standfestigkeit, Kräfteparallelogramm, Hydraulik (ES module).
   mode 'luft': Magdeburg hemispheres of diameter d (10 cm classroom set or 50 cm like Guericke's), air inside pumped down to
       p = 100 … 0 kPa (step 10); outside 100 kPa. Force needed to pull them apart F = (100 kPa − p) · π (d/2)².
       d = 10 cm: 785 N at full vacuum; d = 50 cm: 19.6 kN.
   mode 'kipp': a box tilted about its right bottom edge by α = 0 … 70° (step 5). form flach (b 40 cm, h 20 cm),
       wuerfel (b 30, h 36), hoch (b 20, h 40); ballast lowers the centre of gravity of 'hoch' from 20 cm to 13 cm.
       Let go, it falls over when the vertical through the centre of gravity passes the edge: tan αk = (b/2) / hs.
       αk: flach 63.4°, wuerfel 39.8°, hoch 26.6°, hoch + ballast 37.6° (never a multiple of 5°).
   mode 'parallel': force table, F1 and F2 = 1 … 10 N (step 1) at an angle γ = 0 … 180° (step 15) between them.
       Resultant R = √(F1² + F2² + 2 F1 F2 cos γ).
   mode 'hydraulik': small piston A1 = 2 cm², large piston A2 = 10 … 100 cm² (step 10); force on the small piston
       F1 = 0 … 500 N (step 25); car on the large piston weighs 5000 N. p = F1 / A1, F2 = p · A2 = F1 · A2 / A1.
       The car rises only if F2 ≥ 5000 N; then pushing the small piston down s1 = 0 … 20 cm (step 2) lifts it s1 · A1 / A2.
   apply(cfg) keys: mode, p, d, form, ballast, a, f1, f2, g, a2, F, s1, hide, reset, locked
   seen: 'm:<p>:<d>' · 'k:<form>:<ballast 0/1>:<a>' · 'f:<f1>:<f2>:<g>' · 'h:<a2>:<F>:<s1>'
   Registers window.Sims.kraft3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  p: L3('Luftdruck innen (kPa)', '内部气压（kPa）', 'Air pressure inside (kPa)'), d: L3('Durchmesser der Halbkugeln', '半球的直径', 'Diameter of the hemispheres'),
  dO: { 10: L3('10 cm', '10 cm', '10 cm'), 50: L3('50 cm', '50 cm', '50 cm') },
  form: L3('Körper', '物体', 'Body'), formO: { flach: L3('flach', '扁', 'flat'), wuerfel: L3('würfelig', '近似立方体', 'cube-like'), hoch: L3('hoch', '高', 'tall') },
  ballast: L3('schweres Gewicht unten im hohen Körper', '在高物体底部放重物', 'heavy weight at the bottom of the tall body'),
  a: L3('Kippwinkel α (°)', '倾斜角 α（°）', 'Tilt angle α (°)'),
  f1: L3('Kraft F₁ (N)', '力 F₁（N）', 'Force F₁ (N)'), f2: L3('Kraft F₂ (N)', '力 F₂（N）', 'Force F₂ (N)'), g: L3('Winkel zwischen F₁ und F₂ (°)', 'F₁ 与 F₂ 的夹角（°）', 'Angle between F₁ and F₂ (°)'),
  a2: L3('Fläche des großen Kolbens (cm²)', '大活塞面积（cm²）', 'Area of the large piston (cm²)'), F: L3('Kraft auf den kleinen Kolben (N)', '作用在小活塞上的力（N）', 'Force on the small piston (N)'),
  s1: L3('kleinen Kolben hinunterdrücken um (cm)', '小活塞下压距离（cm）', 'Push the small piston down by (cm)'),
  roM: L3('innen {p} kPa, außen 100 kPa · zum Auseinanderziehen nötig: {F} – so viel wie die Gewichtskraft von {m}', '内部 {p} kPa，外部 100 kPa · 拉开所需的力：{F}——相当于 {m} 的重力', 'inside {p} kPa, outside 100 kPa · needed to pull apart: {F} – as much as the weight of {m}'),
  roK: L3('{f}, um {a}° gekippt: Das Lot vom Schwerpunkt fällt {w} – loslassen: {r}', '{f}，倾斜 {a}°：重心的铅垂线落在{w} —— 松手：{r}', '{f}, tilted by {a}°: the plumb line from the centre of gravity falls {w} – let go: {r}'),
  innen: L3('innerhalb der Kante', '支撑边以内', 'inside the edge'), aussen: L3('außerhalb der Kante', '支撑边以外', 'outside the edge'),
  zurueck: L3('er fällt zurück auf seine Grundfläche', '它倒回底面', 'it falls back onto its base'), um: L3('er kippt um', '它翻倒了', 'it tips over'),
  roF: L3('F₁ = {a} N, F₂ = {b} N, Winkel {g}° · resultierende Kraft R = {r} N', 'F₁ = {a} N，F₂ = {b} N，夹角 {g}° · 合力 R = {r} N', 'F₁ = {a} N, F₂ = {b} N, angle {g}° · resultant force R = {r} N'),
  roH: L3('Druck p = {p} N/cm² · Kraft am großen Kolben {F2} N · {r}', '压强 p = {p} N/cm² · 大活塞上的力 {F2} N · {r}', 'pressure p = {p} N/cm² · force on the large piston {F2} N · {r}'),
  hebt: L3('das Auto (5000 N) wird um {s} cm gehoben', '汽车（5000 N）被举高 {s} cm', 'the car (5000 N) is lifted by {s} cm'), hebtNicht: L3('zu wenig, um das Auto (5000 N) zu heben', '不足以举起汽车（5000 N）', 'not enough to lift the car (5000 N)'),
  tM: L3('Kraft zum Auseinanderziehen', '拉开所需的力', 'Force to pull apart'), tK: L3('Seitenansicht mit Schwerpunkt', '侧视图与重心', 'Side view with centre of gravity'), tF: L3('Kräfteparallelogramm (von oben)', '力的平行四边形（俯视）', 'Parallelogram of forces (from above)'), tH: L3('Kräfte an den Kolben', '活塞上的力', 'Forces on the pistons'),
  S: L3('S', 'S', 'S'), auto: L3('Auto', '汽车', 'car'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const pullForce = (p, d) => (100 - p) * 1000 * Math.PI * Math.pow(d / 200, 2);
const FORMS = { flach: { b: 0.4, h: 0.2 }, wuerfel: { b: 0.3, h: 0.36 }, hoch: { b: 0.2, h: 0.4 } };
export const cogH = (form, ballast) => form === 'hoch' && ballast ? 0.13 : FORMS[form].h / 2;
export const tipAngle = (form, ballast) => Math.atan((FORMS[form].b / 2) / cogH(form, ballast)) * 180 / Math.PI;
export const tips = (form, ballast, a) => a > tipAngle(form, ballast);
export const resultant = (a, b, g) => Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * Math.cos(g * Math.PI / 180)));
const A1 = 2, LOAD = 5000;
export const hydF2 = (a2, F) => F * a2 / A1;
export const lifts = (a2, F) => hydF2(a2, F) >= LOAD - 1e-9;
const fmtN = F => F >= 10000 ? N(F / 1000, 1) + ' kN' : N(Math.round(F), 0) + ' N';
const fmtM = F => { const m = F / 9.81; return m >= 1000 ? N(m / 1000, 1) + ' t' : N(Math.round(m), 0) + ' kg'; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'luft', p: 100, d: 10, form: 'hoch', ballast: false, a: 0, f1: 6, f2: 6, g: 60, a2: 20, F: 100, s1: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, opts, conv = v => v) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = conv(v); }) });
    ctl.p = sl('p', 0, 100, 10, v => N(v, 0)); ctl.d = seg('d', [10, 50], v => +v);
    ctl.form = seg('form', ['flach', 'wuerfel', 'hoch']); ctl.ballast = Controls.toggle({ label: () => T(STR.ballast), value: st.ballast, onChange: guard('ballast', v => { st.ballast = !!v; }) });
    ctl.a = sl('a', 0, 70, 5, v => N(v, 0));
    ctl.f1 = sl('f1', 1, 10, 1, v => N(v, 0)); ctl.f2 = sl('f2', 1, 10, 1, v => N(v, 0)); ctl.g = sl('g', 0, 180, 15, v => N(v, 0));
    ctl.a2 = sl('a2', 10, 100, 10, v => N(v, 0)); ctl.F = sl('F', 0, 500, 25, v => N(v, 0)); ctl.s1 = sl('s1', 0, 20, 2, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ luft: ['p', 'd'], kipp: st.form === 'hoch' ? ['form', 'ballast', 'a'] : ['form', 'a'], parallel: ['f1', 'f2', 'g'], hydraulik: ['a2', 'F', 's1'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    if (st.form !== 'hoch') st.ballast = false;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'luft') { see(`m:${st.p}:${st.d}`); const F = pullForce(st.p, st.d); ro = T(STR.roM).replace('{p}', N(st.p, 0)).replace('{F}', fmtN(F)).replace('{m}', fmtM(F)); }
    else if (M === 'kipp') { see(`k:${st.form}:${st.ballast ? 1 : 0}:${st.a}`); const t = tips(st.form, st.ballast, st.a);
      ro = T(STR.roK).replace('{f}', T(STR.formO[st.form])).replace('{a}', N(st.a, 0)).replace('{w}', T(t ? STR.aussen : STR.innen)).replace('{r}', T(t ? STR.um : STR.zurueck)); }
    else if (M === 'parallel') { see(`f:${st.f1}:${st.f2}:${st.g}`); ro = T(STR.roF).replace('{a}', N(st.f1, 0)).replace('{b}', N(st.f2, 0)).replace('{g}', N(st.g, 0)).replace('{r}', N(resultant(st.f1, st.f2, st.g), 1)); }
    else { see(`h:${st.a2}:${st.F}:${st.s1}`); const F2 = hydF2(st.a2, st.F), ok = lifts(st.a2, st.F);
      ro = T(STR.roH).replace('{p}', N(st.F / A1, 1)).replace('{F2}', String(Math.round(F2))).replace('{r}', ok ? T(STR.hebt).replace('{s}', N(st.s1 * A1 / st.a2, 2)) : T(STR.hebtNicht)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const arrow = (x1, y1, x2, y2, c, w = 2) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 0.5) return; const ux = dx / L, uy = dy / L;
      line(x1, y1, x2 - ux * 5, y2 - uy * 5, `stroke:${c};stroke-width:${w}`); s.el('path', { d: `M${x2},${y2}L${x2 - ux * 7 - uy * 3.5},${y2 - uy * 7 + ux * 3.5}L${x2 - ux * 7 + uy * 3.5},${y2 - uy * 7 - ux * 3.5}Z`, style: `fill:${c}` }); };
    if (M === 'luft') {
      title('tM'); const Fmax = pullForce(0, st.d), X = p => 300 - p * 2.5, Y = F => 150 - F / Fmax * 110;
      line(50, 150, 300, 150, 'stroke:var(--muted);stroke-width:0.6'); line(50, 150, 50, 35, 'stroke:var(--muted);stroke-width:0.6');
      [0, 50, 100].forEach(p => tx(X(p), 160, N(p, 0) + ' kPa', 7)); if (!st.hide) tx(46, Y(Fmax) + 3, fmtN(Fmax), 7, 'end'); tx(46, 153, '0', 7, 'end');
      if (!st.hide) { line(X(100), Y(0), X(0), Y(Fmax), 'stroke:#2f6fae;stroke-width:2'); s.el('circle', { cx: X(st.p), cy: Y(pullForce(st.p, st.d)), r: 3.5, style: 'fill:#c0392b' }); }
    } else if (M === 'kipp') {
      title('tK'); const f = FORMS[st.form], sc = 250, px = 190, py = 150, a = st.a * Math.PI / 180, hs = cogH(st.form, st.ballast);
      const rot = (x, y) => [px + (x * Math.cos(a) + y * Math.sin(a)) * sc, py - (-x * Math.sin(a) + y * Math.cos(a)) * sc];
      line(40, py, 320, py, 'stroke:var(--muted);stroke-width:1');
      const pts = [[-f.b, 0], [0, 0], [0, f.h], [-f.b, f.h]].map(([x, y]) => rot(x, y));
      s.el('path', { d: 'M' + pts.map(p => p.join(',')).join('L') + 'Z', style: 'fill:#c8a165;fill-opacity:0.5;stroke:#8a6a3a;stroke-width:1' });
      s.el('circle', { cx: px, cy: py, r: 2.5, style: 'fill:var(--text)' });
      const S = rot(-f.b / 2, hs); s.el('circle', { cx: S[0], cy: S[1], r: 3.5, style: 'fill:#c0392b' }); tx(S[0] - 7, S[1] - 4, T(STR.S), 8, 'middle', '#c0392b', 700);
      if (!st.hide) { const t = tips(st.form, st.ballast, st.a); line(S[0], S[1], S[0], py, `stroke:${t ? '#c0392b' : '#2f8f5b'};stroke-width:1.2;stroke-dasharray:3 2`); }
    } else if (M === 'parallel') {
      title('tF'); const sc = 6.5, o = [110, 97], g = st.g * Math.PI / 180, d1 = [Math.cos(g / 2), -Math.sin(g / 2)], d2 = [Math.cos(g / 2), Math.sin(g / 2)];
      const P1 = [o[0] + d1[0] * st.f1 * sc, o[1] + d1[1] * st.f1 * sc], P2 = [o[0] + d2[0] * st.f2 * sc, o[1] + d2[1] * st.f2 * sc], R = [P1[0] + P2[0] - o[0], P1[1] + P2[1] - o[1]];
      arrow(o[0], o[1], P1[0], P1[1], '#2f6fae'); arrow(o[0], o[1], P2[0], P2[1], '#2f8f5b'); tx(P1[0], P1[1] - 5, 'F₁', 8, 'middle', '#2f6fae', 700); tx(P2[0], P2[1] + 11, 'F₂', 8, 'middle', '#2f8f5b', 700);
      if (!st.hide) { line(P1[0], P1[1], R[0], R[1], 'stroke:var(--muted);stroke-width:0.8;stroke-dasharray:3 2'); line(P2[0], P2[1], R[0], R[1], 'stroke:var(--muted);stroke-width:0.8;stroke-dasharray:3 2');
        arrow(o[0], o[1], R[0], R[1], '#d0632c', 2.5); tx(R[0] + 8, R[1] + 3, 'R', 8.5, 'start', '#d0632c', 700); }
      s.el('circle', { cx: o[0], cy: o[1], r: 3, style: 'fill:var(--text)' });
    } else {
      title('tH'); const r2 = 8 * Math.sqrt(st.a2 / A1) * 0.9, lifted = lifts(st.a2, st.F) && !st.hide, ds1 = lifted ? st.s1 * 2 : 0, ds2 = lifted ? st.s1 * A1 / st.a2 * 2 : 0;
      s.el('path', { d: `M80,70 L80,140 L${220 + r2},140 L${220 + r2},70`, style: 'fill:none;stroke:var(--muted);stroke-width:1' }); s.el('rect', { x: 72, y: 70 + ds1, width: 16, height: 70 - ds1, style: 'fill:#7fb3d5;fill-opacity:0.6' });
      s.el('rect', { x: 220 - r2, y: 70 - ds2, width: 2 * r2, height: 70 + ds2, style: 'fill:#7fb3d5;fill-opacity:0.6' }); s.el('rect', { x: 88, y: 128, width: 132 - r2, height: 12, style: 'fill:#7fb3d5;fill-opacity:0.6' });
      line(72, 70 + ds1, 88, 70 + ds1, 'stroke:var(--text);stroke-width:3'); line(220 - r2, 70 - ds2, 220 + r2, 70 - ds2, 'stroke:var(--text);stroke-width:3');
      if (st.F > 0) arrow(80, 40 + ds1, 80, 68 + ds1, '#c0392b'); tx(80, 34, 'F₁ = ' + N(st.F, 0) + ' N', 7.5, 'middle', '#c0392b', 600);
      s.el('rect', { x: 205, y: 50 - ds2, width: 30, height: 18, rx: 3, style: 'fill:#d0632c' }); tx(220, 44 - ds2, T(STR.auto) + ' 5000 N', 7.5);
      if (!st.hide) tx(300, 105, 'F₂ = ' + String(Math.round(hydF2(st.a2, st.F))) + ' N', 8, 'middle', '#2f6fae', 700);
      tx(80, 158, 'A₁ = 2 cm²', 7); tx(220, 158, 'A₂ = ' + N(st.a2, 0) + ' cm²', 7);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'p', 'd', 'form', 'ballast', 'a', 'f1', 'f2', 'g', 'a2', 'F', 's1'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { luft: [V(0.1, 0.45, 1.0), V(0, 0.2, 0)], kipp: [V(0.2, 0.4, 1.3), V(0.05, 0.2, 0)], parallel: [V(0.05, 0.72, 0.52), V(0.08, 0.02, 0)], hydraulik: [V(0.15, 0.6, 1.25), V(0.05, 0.3, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.luft[0], target: CAM.luft[1], fov: 38, minDistance: 0.4, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const arrow3 = (from, dir, len, color, r = 0.008) => { if (len < 1e-4) return; const d = dir.clone().normalize(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d), head = Math.min(0.05, len * 0.4);
    const sh = add(new THREE.CylinderGeometry(r, r, len - head, 10), mat(color)); sh.quaternion.copy(q); sh.position.copy(from.clone().add(d.clone().multiplyScalar((len - head) / 2)));
    const cn = add(new THREE.ConeGeometry(r * 2.6, head, 14), mat(color)); cn.quaternion.copy(q); cn.position.copy(from.clone().add(d.clone().multiplyScalar(len - head / 2))); };
  const rod = (a, b, r, color) => { const d = b.clone().sub(a), m = add(new THREE.CylinderGeometry(r, r, d.length(), 8), mat(color)); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; };
  const rng = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.p, st.d, st.form, st.ballast, st.a, st.f1, st.f2, st.g, st.a2, st.F, st.s1, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'luft') {
      const R = st.d === 10 ? 0.1 : 0.2, Y = 0.22, cu = mat(0xc8742f, { metalness: 0.6, roughness: 0.35 });
      [1, -1].forEach(sx => { const h = add(new THREE.SphereGeometry(R, 32, 16, sx > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI), cu, 0, Y, 0); h.material.side = THREE.DoubleSide;
        const fl = add(new THREE.CylinderGeometry(R * 1.12, R * 1.12, 0.012, 32), cu, sx * 0.006, Y, 0); fl.rotation.z = Math.PI / 2;
        const ring = add(new THREE.TorusGeometry(0.035, 0.007, 8, 20), mat(0x555555, { metalness: 0.7 }), sx * (R + 0.04), Y, 0); ring.rotation.y = Math.PI / 2; });
      const F = pullForce(st.p, st.d), len = Math.min(0.35, 0.03 + 0.3 * F / pullForce(0, 50) * (st.d === 10 ? 20 : 1));
      if (!st.hide && F > 0) { arrow3(V(R + 0.08, Y, 0), V(1, 0, 0), len, 0xc0392b); arrow3(V(-R - 0.08, Y, 0), V(-1, 0, 0), len, 0xc0392b); label(1, V(R + 0.1 + len, Y + 0.03, 0), fmtN(F)); }
      const rr = rng(5), nIn = Math.round(40 * st.p / 100);
      for (let i = 0; i < 70; i++) { const u = rr() * 2 - 1, phi = rr() * 6.28, rad = R * (1.15 + rr() * 0.6), s = Math.sqrt(1 - u * u); add(new THREE.SphereGeometry(0.005, 6, 5), mat(0x7fa7d8), rad * s * Math.cos(phi), Y + rad * u, rad * s * Math.sin(phi)); }
      for (let i = 0; i < nIn; i++) { const u = rr() * 2 - 1, phi = rr() * 6.28, rad = R * 0.85 * Math.cbrt(rr()), s = Math.sqrt(1 - u * u); add(new THREE.SphereGeometry(0.005, 6, 5), mat(0x7fa7d8), rad * s * Math.cos(phi), Y + rad * u, rad * s * Math.sin(phi)); }
      label(0, V(0, Y + R + 0.06, 0), N(st.p, 0) + ' kPa · ⌀ ' + N(st.d, 0) + ' cm');
    } else if (M === 'kipp') {
      const f = FORMS[st.form], hs = cogH(st.form, st.ballast), ang = st.hide ? st.a : (tips(st.form, st.ballast, st.a) ? 90 : st.a), a = ang * Math.PI / 180;
      const piv = new THREE.Group(); piv.position.set(0.1, 0, 0); piv.rotation.z = -a; dyn.add(piv);
      add(new THREE.BoxGeometry(f.b, f.h, 0.22), mat(0xa8763e, { transparent: true, opacity: 0.85 }), -f.b / 2, f.h / 2, 0, piv);
      if (st.ballast) add(new THREE.BoxGeometry(f.b * 0.96, 0.06, 0.2), mat(0x444444, { metalness: 0.6 }), -f.b / 2, 0.032, 0, piv);
      add(new THREE.SphereGeometry(0.014, 16, 12), mat(0xc0392b), -f.b / 2, hs, 0.112, piv);
      piv.updateMatrixWorld(true); const Sw = V(-f.b / 2, hs, 0.112).applyMatrix4(piv.matrixWorld);
      if (!st.hide && ang === st.a) { const t = tips(st.form, st.ballast, st.a); rod(Sw, V(Sw.x, 0.002, Sw.z), 0.002, t ? 0xc0392b : 0x2f8f5b); }
      rod(V(0.1, 0.003, -0.13), V(0.1, 0.003, 0.13), 0.004, 0x222222);
      label(0, Sw.clone().add(V(0, 0.04, 0)), T(STR.S)); if (!st.hide) label(1, V(0.1, 0.55, 0), (ang === 90 ? T(STR.um) : 'α = ' + N(st.a, 0) + '°'));
    } else if (M === 'parallel') {
      add(new THREE.CylinderGeometry(0.42, 0.42, 0.02, 48), mat(0xe8e2d6), 0.05, 0.01, 0);
      const g = st.g * Math.PI / 180, sc = 0.03, o = V(0, 0.035, 0), d1 = V(Math.cos(g / 2), 0, -Math.sin(g / 2)), d2 = V(Math.cos(g / 2), 0, Math.sin(g / 2));
      add(new THREE.TorusGeometry(0.018, 0.004, 8, 20), mat(0x888888, { metalness: 0.7 }), 0, 0.035, 0).rotation.x = Math.PI / 2;
      arrow3(o, d1, st.f1 * sc, 0x2f6fae); arrow3(o, d2, st.f2 * sc, 0x2f8f5b);
      label(0, o.clone().add(d1.clone().multiplyScalar(st.f1 * sc + 0.03)), 'F₁ = ' + N(st.f1, 0) + ' N'); label(1, o.clone().add(d2.clone().multiplyScalar(st.f2 * sc + 0.03)), 'F₂ = ' + N(st.f2, 0) + ' N');
      if (!st.hide) { const Rv = d1.clone().multiplyScalar(st.f1).add(d2.clone().multiplyScalar(st.f2)), r = Rv.length(); if (r > 1e-6) { arrow3(o, Rv, r * sc, 0xd0632c, 0.01); label(2, o.clone().add(Rv.clone().normalize().multiplyScalar(r * sc + 0.04)), 'R = ' + N(r, 1) + ' N');
        const P1 = o.clone().add(d1.clone().multiplyScalar(st.f1 * sc)), P2 = o.clone().add(d2.clone().multiplyScalar(st.f2 * sc)), Pr = o.clone().add(Rv.clone().multiplyScalar(sc)); rod(P1, Pr, 0.0025, 0x999999); rod(P2, Pr, 0.0025, 0x999999); } }
    } else {
      const r1 = 0.03, r2 = 0.03 * Math.sqrt(st.a2 / A1) * 0.55 + 0.02, xs = -0.25, xl = 0.15, base = 0.08, top = 0.42, lifted = lifts(st.a2, st.F) && !st.hide;
      const d1 = lifted ? st.s1 * 0.01 : 0, d2 = lifted ? st.s1 * 0.01 * A1 / st.a2 : 0, oil = new THREE.MeshStandardMaterial({ color: 0xd9a441, transparent: true, opacity: 0.75 });
      const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.2, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
      add(new THREE.CylinderGeometry(r1 + 0.004, r1 + 0.004, top, 24, 1, true), glass, xs, top / 2, 0); add(new THREE.CylinderGeometry(r2 + 0.004, r2 + 0.004, top, 40, 1, true), glass, xl, top / 2, 0);
      const pipe = add(new THREE.BoxGeometry(xl - xs, 0.05, 0.05), oil, (xs + xl) / 2, 0.025, 0);
      const h1 = 0.3 - d1 - base + 0.05, h2 = 0.3 + d2 - base + 0.05;
      add(new THREE.CylinderGeometry(r1, r1, h1, 24), oil, xs, h1 / 2, 0); add(new THREE.CylinderGeometry(r2, r2, h2, 40), oil, xl, h2 / 2, 0);
      add(new THREE.CylinderGeometry(r1, r1, 0.015, 24), mat(0x555555, { metalness: 0.7 }), xs, h1 + 0.0075, 0); add(new THREE.CylinderGeometry(r2, r2, 0.015, 40), mat(0x555555, { metalness: 0.7 }), xl, h2 + 0.0075, 0);
      const car = new THREE.Group(); car.position.set(xl, h2 + 0.015, 0); dyn.add(car);
      add(new THREE.BoxGeometry(0.2, 0.05, 0.09), mat(0xd0632c), 0, 0.045, 0, car); add(new THREE.BoxGeometry(0.11, 0.04, 0.08), mat(0xd0632c), -0.01, 0.09, 0, car);
      [[-0.06, 0.045], [0.06, 0.045], [-0.06, -0.045], [0.06, -0.045]].forEach(([x, z]) => add(new THREE.CylinderGeometry(0.022, 0.022, 0.015, 16), mat(0x222222), x, 0.022, z, car).rotation.x = Math.PI / 2);
      if (st.F > 0) arrow3(V(xs, h1 + 0.03 + 0.04 + 0.12 * st.F / 500, 0), V(0, -1, 0), 0.04 + 0.12 * st.F / 500, 0xc0392b);
      label(0, V(xs, h1 + 0.24, 0), 'F₁ = ' + N(st.F, 0) + ' N'); label(1, V(xl, h2 + 0.17, 0), T(STR.auto) + ' 5000 N' + (st.hide ? '' : lifted ? ' ↑ ' + N(st.s1 * A1 / st.a2, 2) + ' cm' : ''));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.kraft3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
