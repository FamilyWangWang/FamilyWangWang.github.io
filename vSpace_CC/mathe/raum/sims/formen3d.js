/* Raumgeometrie – Kartenprojektionen, Villarceau-Kreise, Drehsymmetrien des Würfels, Schwerpunkt von Körpern (ES module).
   mode 'karte': globe (radius 1) and map. Tissot circle (angular radius 8°) at latitude lat = 0 … 60 (step 15), lon 0.
       proj 'merc' (Mercator y = ln tan(45° + φ/2)): EW = NS = 1/cos φ, area 1/cos² φ (conformal).
       'lamb' (Lambert cylindrical equal-area y = sin φ): EW 1/cos φ, NS cos φ, area 1 (equal-area).
       'plat' (plate carrée y = φ): EW 1/cos φ, NS 1, area 1/cos φ (true distances along meridians).
   mode 'villar': torus R = 2, r = 1, axis vertical. Plane through the centre containing the x axis, tilted by th = 0 … 90°
       (step 5). th = 0: concentric circles r 1 and 3; th = 30 (sin th = r/R): two Villarceau circles of radius 2;
       th = 90: two meridian circles of radius 1; otherwise no circles (two nested curves for th < 30, two separate ovals > 30).
   mode 'sym': cube rotations. ax 'f' face axis (order 4, 3 axes), 'd' space diagonal (order 3, 4 axes), 'k' edge axis
       (order 2, 6 axes); ang = 0 … 360 (step 30). Symmetry iff ang is a multiple of 90 / 120 / 180. 1 + 9 + 8 + 6 = 24.
   mode 'schwer': solid with its axis horizontal on an axle at h (fraction of the height from the base, 0 … 1, step 0.025).
       Centroid height: pyramid and cone 1/4, hemisphere 3/8 (z_s = ∫ z A(z) dz / ∫ A(z) dz). Balance iff h = z_s.
   apply(cfg) keys: mode, proj, lat, th, ax, ang, body, h, hide, reset, locked
   seen: 'k:<proj>:<lat>' · 'v:<th>' · 'y:<ax>:<ang>' · 'm:<body>:<h>'
   Registers window.Sims.formen3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const STR = {
  proj: L3('Kartennetz', '地图投影', 'Map projection'), projO: { merc: L3('Mercator', '墨卡托', 'Mercator'), lamb: L3('flächentreu (Lambert)', '等积（兰伯特）', 'equal-area (Lambert)'), plat: L3('Plattkarte', '等距圆柱', 'plate carrée') },
  lat: L3('Breite des Testkreises (Grad)', '测试圆所在纬度（度）', 'Latitude of the test circle (degrees)'),
  th: L3('Neigung der Schnittebene (Grad)', '截面倾角（度）', 'Tilt of the cutting plane (degrees)'),
  ax: L3('Drehachse', '旋转轴', 'Axis of rotation'), axO: { f: L3('durch Flächenmitten', '过面心', 'through face centres'), d: L3('Raumdiagonale', '体对角线', 'space diagonal'), k: L3('durch Kantenmitten', '过棱中点', 'through edge midpoints') },
  ang: L3('Drehwinkel (Grad)', '旋转角（度）', 'Angle of rotation (degrees)'),
  body: L3('Körper', '立体', 'Solid'), bodyO: { pyr: L3('Pyramide', '棱锥', 'pyramid'), kegel: L3('Kegel', '圆锥', 'cone'), halb: L3('Halbkugel', '半球', 'hemisphere') },
  h: L3('Lage der Drehachse (Anteil der Höhe ab Grundfläche)', '转轴位置（从底面算起占高度的比例）', 'Position of the axle (fraction of the height from the base)'),
  roK: L3('Breite {lat}°: Ost-West-Streckung ×{a} · Nord-Süd-Streckung ×{b} · Fläche ×{c} · {p}', '纬度 {lat}°：东西拉伸 ×{a} · 南北拉伸 ×{b} · 面积 ×{c} · {p}', 'Latitude {lat}°: east–west stretch ×{a} · north–south stretch ×{b} · area ×{c} · {p}'),
  pM: L3('winkeltreu: Kreise bleiben Kreise', '保角：圆仍是圆', 'conformal: circles stay circles'), pL: L3('flächentreu: Flächen bleiben gleich groß', '等积：面积保持不变', 'equal-area: areas stay the same'), pP: L3('längentreu entlang der Meridiane', '沿经线保距', 'true distances along the meridians'),
  roV: L3('Neigung {th}°: {c}', '倾角 {th}°：{c}', 'Tilt {th}°: {c}'),
  v0: L3('zwei konzentrische Kreise mit den Radien 1 und 3', '两个同心圆，半径为 1 和 3', 'two concentric circles with radii 1 and 3'), v30: L3('zwei Kreise mit dem Radius 2, die sich in zwei Punkten schneiden (Villarceau-Kreise)', '两个半径为 2 的圆，相交于两点（维拉尔索圆）', 'two circles of radius 2 that intersect in two points (Villarceau circles)'),
  v90: L3('zwei Kreise mit dem Radius 1 (Meridiankreise)', '两个半径为 1 的圆（子午圆）', 'two circles of radius 1 (meridian circles)'), vin: L3('zwei ineinanderliegende Kurven, keine Kreise', '两条内外嵌套的曲线，不是圆', 'two nested curves, not circles'), vout: L3('zwei getrennte ovale Kurven, keine Kreise', '两条分开的卵形曲线，不是圆', 'two separate oval curves, not circles'),
  roY: L3('Drehung {ax} um {ang}°: {r}', '绕{ax}旋转 {ang}°：{r}', 'Rotation about the {ax} by {ang}°: {r}'), axN: { f: L3('Flächenachse', '面心轴', 'face axis'), d: L3('Raumdiagonale', '体对角线', 'space diagonal'), k: L3('Kantenachse', '棱中点轴', 'edge axis') },
  yYes: L3('Der Würfel deckt sich mit sich selbst (Deckdrehung).', '正方体与自身重合（对称旋转）。', 'The cube coincides with itself (symmetry rotation).'), yNo: L3('keine Deckdrehung', '不是对称旋转', 'not a symmetry rotation'), yId: L3('keine Drehung (Identität)', '没有转动（恒等变换）', 'no rotation (identity)'),
  roM: L3('{b}: Drehachse bei {h} der Höhe · {r}', '{b}：转轴在高度的 {h} 处 · {r}', '{b}: axle at {h} of the height · {r}'),
  mBal: L3('im Gleichgewicht – die Drehachse geht durch den Schwerpunkt', '平衡——转轴正好通过重心', 'in balance – the axle passes through the centre of mass'), mBase: L3('kippt zur Grundfläche hin', '向底面一侧倾倒', 'tips towards the base'), mTip: L3('kippt zur Spitze hin', '向尖端一侧倾倒', 'tips towards the apex'), mTipH: L3('kippt zur Kuppe hin', '向球顶一侧倾倒', 'tips towards the dome'),
  tK: L3('Flächenverzerrung je nach Breite', '面积变形随纬度的变化', 'Area distortion by latitude'), tV: L3('Schnittkurve in der Schnittebene', '截面内的截线', 'Section curve in the cutting plane'), tY: L3('Deckdrehungen des Würfels', '正方体的对称旋转', 'Rotational symmetries of the cube'), tM: L3('Querschnittsfläche A(z) längs der Achse', '沿轴的截面积 A(z)', 'Cross-sectional area A(z) along the axis'),
  axes: L3('Achsen', '轴数', 'axes'), each: L3('je Achse', '每轴', 'per axis'), ident: L3('Identität', '恒等', 'identity'), total: L3('zusammen', '合计', 'total'),
  globe: L3('Globus', '地球仪', 'globe'), map: L3('Karte', '地图', 'map'), plane: L3('Schnittebene', '截面', 'cutting plane'), cs: L3('Schwerpunkt', '重心', 'centre of mass'), base: L3('Grundfläche', '底面', 'base'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- maths ---------- */
export function factors(proj, lat) { const c = Math.cos(lat * R); return proj === 'merc' ? [1 / c, 1 / c, 1 / (c * c)] : proj === 'lamb' ? [1 / c, c, 1] : [1 / c, 1, 1 / c]; }
export const mapY = (proj, lat) => proj === 'merc' ? Math.log(Math.tan(Math.PI / 4 + lat * R / 2)) : proj === 'lamb' ? Math.sin(lat * R) : lat * R;
export function villarKind(th) { return th === 0 ? 'v0' : th === 30 ? 'v30' : th === 90 ? 'v90' : th < 30 ? 'vin' : 'vout'; }
export function villarPts(th, R0 = 2, r0 = 1, nu = 360, nv = 240) {
  const n = [0, Math.cos(th * R), Math.sin(th * R)], out = [];
  const P = (u, v) => [(R0 + r0 * Math.cos(v)) * Math.cos(u), r0 * Math.sin(v), (R0 + r0 * Math.cos(v)) * Math.sin(u)];
  const f = (u, v) => { const p = P(u, v); return p[0] * n[0] + p[1] * n[1] + p[2] * n[2]; };
  const E = 1e-12;
  for (let i = 0; i < nu; i++) { const u = i / nu * 2 * Math.PI; let v0 = 0, f0 = f(u, 0);
    for (let j = 1; j <= nv; j++) { const v1 = j / nv * 2 * Math.PI, f1 = f(u, v1); if (Math.abs(f0) < E) out.push(P(u, v0)); else if (f0 * f1 < 0) out.push(P(u, v0 + (v1 - v0) * f0 / (f0 - f1))); v0 = v1; f0 = f1; } }
  for (let j = 0; j < nv; j++) { const v = j / nv * 2 * Math.PI; let u0 = 0, f0 = f(0, v);
    for (let i = 1; i <= nu; i++) { const u1 = i / nu * 2 * Math.PI, f1 = f(u1, v); if (Math.abs(f0) >= E && Math.abs(f1) >= E && f0 * f1 < 0) out.push(P(u0 + (u1 - u0) * f0 / (f0 - f1), v)); u0 = u1; f0 = f1; } }
  return { pts: out, n };
}
export const ORD = { f: 90, d: 120, k: 180 };
export const isSym = (ax, ang) => ang % ORD[ax] === 0;
export const ZS = { pyr: 0.25, kegel: 0.25, halb: 0.375 };
export const area = (body, z) => body === 'halb' ? 1 - z * z : (1 - z) * (1 - z);

function makeFlat(init) {
  const st = Object.assign({ mode: 'karte', proj: 'merc', lat: 0, th: 0, ax: 'f', ang: 0, body: 'pyr', h: 0.5, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const showCs = () => !st.hide && (st.locked.includes('h') || Math.abs(st.h - ZS[st.body]) < 1e-9);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.proj = seg('proj', ['merc', 'lamb', 'plat']); ctl.lat = sl('lat', 0, 60, 15, v => N(v, 0) + '°');
    ctl.th = sl('th', 0, 90, 5, v => N(v, 0) + '°');
    ctl.ax = seg('ax', ['f', 'd', 'k']); ctl.ang = sl('ang', 0, 360, 30, v => N(v, 0) + '°');
    ctl.body = seg('body', ['pyr', 'kegel', 'halb']); ctl.h = sl('h', 0, 1, 0.025, v => N(v, 3));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ karte: ['proj', 'lat'], villar: ['th'], sym: ['ax', 'ang'], schwer: ['body', 'h'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'karte') { see(`k:${st.proj}:${st.lat}`); const [a, b, c] = factors(st.proj, st.lat);
      ro = T(STR.roK).replace('{lat}', N(st.lat, 0)).replace('{a}', N(a, 2)).replace('{b}', N(b, 2)).replace('{c}', N(c, 2)).replace('{p}', T(st.proj === 'merc' ? STR.pM : st.proj === 'lamb' ? STR.pL : STR.pP)); }
    else if (M === 'villar') { see(`v:${st.th}`); ro = T(STR.roV).replace('{th}', N(st.th, 0)).replace('{c}', T(STR[villarKind(st.th)])); }
    else if (M === 'sym') { see(`y:${st.ax}:${st.ang}`); const a = st.ang % 360;
      ro = T(STR.roY).replace('{ax}', T(STR.axN[st.ax])).replace('{ang}', N(st.ang, 0)).replace('{r}', a === 0 ? T(STR.yId) : isSym(st.ax, st.ang) ? T(STR.yYes) : T(STR.yNo)); }
    else { see(`m:${st.body}:${st.h}`); const d = st.h - ZS[st.body];
      ro = T(STR.roM).replace('{b}', T(STR.bodyO[st.body])).replace('{h}', N(st.h, 3)).replace('{r}', Math.abs(d) < 1e-9 ? T(STR.mBal) : d > 0 ? T(STR.mBase) : T(st.body === 'halb' ? STR.mTipH : STR.mTip)); }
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
    if (M === 'karte') {
      title('tK'); const X = l => 45 + l / 75 * 270, Y = a => 148 - Math.min(a, 8) / 8 * 116; axes();
      [0, 15, 30, 45, 60, 75].forEach(l => tx(X(l), 158, l + '°', 7)); [1, 2, 4, 6, 8].forEach(a => tx(41, Y(a) + 3, '×' + a, 7, 'end'));
      if (st.hide) return;
      [['merc', '#c0392b'], ['lamb', '#2f8f5b'], ['plat', '#2f6fae']].forEach(([p, col]) => { const a = []; for (let l = 0; l <= 75; l += 1) a.push([X(l), Y(factors(p, l)[2])]); path(a, `stroke:${col};stroke-width:${p === st.proj ? 2.2 : 1};${p === st.proj ? '' : 'stroke-dasharray:3 2'}`);
        const le = p === 'merc' ? 63 : 75; tx(X(le) - 3, Y(factors(p, le)[2]) - 5, T(STR.projO[p]), 7.5, 'end', col, 600); });
      s.el('circle', { cx: X(st.lat), cy: Y(factors(st.proj, st.lat)[2]), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'villar') {
      title('tV'); const k = 21, cx = 170, cy = 92; line(cx - 80, cy, cx + 80, cy, 'stroke:var(--muted);stroke-width:0.6'); line(cx, cy - 72, cx, cy + 72, 'stroke:var(--muted);stroke-width:0.6');
      [-3, -2, -1, 1, 2, 3].forEach(t => tx(cx + t * k, cy + 10, (t < 0 ? '−' : '') + Math.abs(t), 6.5));
      if (st.hide) return;
      const { pts, n } = villarPts(st.th, 2, 1, 240, 160), e2 = [0, n[2], -n[1]];
      pts.forEach(p => s.el('circle', { cx: cx + p[0] * k, cy: cy - (p[1] * e2[1] + p[2] * e2[2]) * k, r: 0.9, style: 'fill:#c0392b' }));
    } else if (M === 'sym') {
      title('tY'); const rows = [['f', 3, 3], ['d', 4, 2], ['k', 6, 1]], x0 = [40, 175, 225, 275];
      tx(x0[1], 36, T(STR.axes), 8, 'middle', 'var(--muted)', 600); tx(x0[2], 36, T(STR.each), 8, 'middle', 'var(--muted)', 600); tx(x0[3], 36, '', 8);
      rows.forEach(([a, n, m], i) => { const y = 56 + i * 20, on = a === st.ax; tx(x0[0], y, T(STR.axN[a]), 8.5, 'start', on ? 'var(--text)' : 'var(--muted)', on ? 700 : 500);
        tx(x0[1], y, String(n), 8.5, 'middle', 'var(--text)', 600); tx(x0[2], y, st.hide ? '?' : String(m), 8.5, 'middle', 'var(--text)', 600); tx(x0[3], y, st.hide ? '?' : '= ' + n * m, 8.5, 'middle', 'var(--text)', 600); });
      tx(x0[0], 116, T(STR.ident), 8.5, 'start'); tx(x0[3], 116, st.hide ? '?' : '= 1', 8.5, 'middle', 'var(--text)', 600);
      line(40, 124, 300, 124, 'stroke:var(--muted)'); tx(x0[0], 140, T(STR.total), 9, 'start', 'var(--text)', 700); tx(x0[3], 140, st.hide ? '?' : '= 24', 9, 'middle', 'var(--text)', 700);
    } else {
      title('tM'); const X = z => 45 + z * 270, Y = a => 148 - a * 110; axes();
      [0, 0.25, 0.5, 0.75, 1].forEach(z => tx(X(z), 158, N(z, 2), 7)); tx(320, 168, 'z/H', 7.5, 'end'); tx(49, 30, 'A', 8, 'start');
      const a = [[X(0), 148]]; for (let z = 0; z <= 1.0001; z += 0.02) a.push([X(z), Y(area(st.body, z))]); a.push([X(1), 148]);
      s.el('path', { d: 'M' + a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L') + 'Z', style: 'fill:#9fc4ef;fill-opacity:0.45;stroke:#2f6fae;stroke-width:1.4' });
      line(X(st.h), 148, X(st.h), 26, 'stroke:#7f8c8d;stroke-width:1.2;stroke-dasharray:2 2');
      if (showCs()) { line(X(ZS[st.body]), 148, X(ZS[st.body]), 26, 'stroke:#c0392b;stroke-width:1.4'); tx(X(ZS[st.body]) + 3, 34, T(STR.cs), 7.5, 'start', '#c0392b', 600); }
    }
  }
  return {
    get state() { return st; },
    showCs,
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'proj', 'lat', 'th', 'ax', 'ang', 'body', 'h'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { karte: [V(0.3, 1.35, 4.1), V(0.3, 1.15, 0)], villar: [V(0.9, 2.1, 2.3), V(0, 0.9, 0)], sym: [V(1.6, 1.6, 2.2), V(0, 0.85, 0)], schwer: [V(0.55, 1.25, 3.1), V(0.55, 0.78, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.karte[0], target: CAM.karte[1], fov: 38, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lineOf = (pts, color, o = {}) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(g, new THREE.LineBasicMaterial(Object.assign({ color }, o))); dyn.add(l); return l; };
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.proj, st.lat, st.th, st.ax, st.ang, st.body, st.h, st.hide, st.locked, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'karte') {
      const gr = 0.5, G0 = V(-0.85, 1.15, 0), sp = (la, lo, r = gr) => V(G0.x + r * Math.cos(la * R) * Math.sin(lo * R), G0.y + r * Math.sin(la * R), G0.z + r * Math.cos(la * R) * Math.cos(lo * R));
      const g = new THREE.Mesh(new THREE.SphereGeometry(gr * 0.995, 48, 32), mat(0x9fc4ef)); g.position.copy(G0); dyn.add(g);
      for (let la = -60; la <= 60; la += 30) { const p = []; for (let lo = 0; lo <= 360; lo += 6) p.push(sp(la, lo, gr * 1.002)); lineOf(p, 0x2f6fae); }
      for (let lo = 0; lo < 360; lo += 30) { const p = []; for (let la = -90; la <= 90; la += 6) p.push(sp(la, lo, gr * 1.002)); lineOf(p, 0x2f6fae); }
      label(0, V(G0.x, G0.y + gr + 0.12, 0), T(STR.globe));
      const MX = 0.15 + 0.785, MS = 0.5, mp = (la, lo) => V(MX + lo * R * MS, 1.15 + mapY(st.proj, la) * MS, 0);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(Math.PI * MS, 2.1 * MS * 2), mat(0xf4f1e6, { side: THREE.DoubleSide })); back.position.set(MX, 1.15, -0.01); back.scale.y = (mapY(st.proj, 75) * MS * 2 + 0.06) / (2.1 * MS * 2); dyn.add(back);
      for (let la = -75; la <= 75; la += 15) { if (la === 75 || la === -75) continue; lineOf([mp(la, -90), mp(la, 90)], la === 0 ? 0x2f6fae : 0x9aa7b8); }
      for (let lo = -90; lo <= 90; lo += 30) lineOf([mp(-75, lo), mp(75, lo)], 0x9aa7b8);
      label(1, V(MX, 1.15 + mapY(st.proj, 75) * MS + 0.1, 0), T(STR.map) + ': ' + T(STR.projO[st.proj]));
      const circ = (rr) => { const a = []; const c = [Math.cos(st.lat * R) * 0, Math.sin(st.lat * R), Math.cos(st.lat * R)], e1 = [1, 0, 0], e2 = [0, Math.cos(st.lat * R), -Math.sin(st.lat * R)];
        for (let i = 0; i <= 48; i++) { const t = i / 48 * 2 * Math.PI, w = rr * R, v = c.map((ci, j) => ci * Math.cos(w) + (e1[j] * Math.cos(t) + e2[j] * Math.sin(t)) * Math.sin(w)); a.push([Math.asin(v[1]) / R, Math.atan2(v[0], v[2]) / R]); } return a; };
      const cc = circ(8); lineOf(cc.map(([la, lo]) => sp(la, lo, gr * 1.006)), 0xc0392b, { linewidth: 2 });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(gr * Math.sin(8 * R), 32), new THREE.MeshBasicMaterial({ color: 0xc0392b, transparent: true, opacity: 0.6, side: THREE.DoubleSide })); disc.position.copy(sp(st.lat, 0, gr * 1.004)); disc.lookAt(sp(st.lat, 0, gr * 2)); dyn.add(disc);
      if (!st.hide) { const sh = new THREE.Shape(cc.map(([la, lo]) => { const p = mp(la, lo); return new THREE.Vector2(p.x, p.y); })); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({ color: 0xc0392b, transparent: true, opacity: 0.6, side: THREE.DoubleSide })); m.position.z = 0.004; dyn.add(m); }
    } else if (M === 'villar') {
      const S = 0.3, Y0 = 0.95, th = st.th * R;
      const tor = new THREE.Mesh(new THREE.TorusGeometry(2 * S, 1 * S, 32, 96), mat(0x9fc4ef, { transparent: true, opacity: 0.45, depthWrite: false })); tor.rotation.x = Math.PI / 2; tor.position.y = Y0; dyn.add(tor);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshBasicMaterial({ color: 0xe08a3c, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
      pl.quaternion.setFromUnitVectors(V(0, 0, 1), V(0, Math.cos(th), Math.sin(th))); pl.position.y = Y0; dyn.add(pl); label(1, V(1.05, Y0 + 0.02, 0), T(STR.plane));
      if (!st.hide) { const { pts } = villarPts(st.th, 2, 1, 360, 240), arr = new Float32Array(pts.length * 3); pts.forEach((p, i) => arr.set([p[0] * S, Y0 + p[1] * S, p[2] * S], i * 3));
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(arr, 3)); dyn.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xc0392b, size: 0.022 }))); }
      lineOf([V(0, Y0 - 0.6, 0), V(0, Y0 + 0.6, 0)], 0x7f8c8d);
    } else if (M === 'sym') {
      const Y0 = 0.85, a = 0.32, axis = st.ax === 'f' ? V(0, 1, 0) : st.ax === 'd' ? V(1, 1, 1).normalize() : V(1, 1, 0).normalize();
      const cols = [0xc0392b, 0xe08a3c, 0x2f8f5b, 0x2f6fae, 0x8e44ad, 0xf1c40f].map(c => mat(c));
      const cube = new THREE.Mesh(new THREE.BoxGeometry(2 * a, 2 * a, 2 * a), cols); cube.position.y = Y0; cube.quaternion.setFromAxisAngle(axis, st.ang * R); dyn.add(cube);
      const ghost = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * a * 1.04, 2 * a * 1.04, 2 * a * 1.04)), new THREE.LineBasicMaterial({ color: 0x555555 })); ghost.position.y = Y0; dyn.add(ghost);
      const e = axis.clone().multiplyScalar(0.75); lineOf([V(0, Y0, 0).sub(e), V(0, Y0, 0).add(e)], 0x222222);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), mat(0x222222)); tip.position.copy(V(0, Y0, 0).add(e)); dyn.add(tip);
      label(0, V(0, Y0, 0).add(e.clone().multiplyScalar(1.12)), T(STR.axN[st.ax]));
    } else {
      const half = st.body === 'halb', H = half ? 0.55 : 1.1, Rb = half ? 0.55 : 0.38, Y0 = 0.75, zs = ZS[st.body], piv = st.h * H;
      [-0.62, 0.62].forEach(z => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.05, Y0, 0.05), mat(0x2f3a4a)); post.position.set(piv, Y0 / 2, z); dyn.add(post); });
      const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 10), mat(0x555a60, { metalness: 0.6 })); axle.rotation.x = Math.PI / 2; axle.position.set(piv, Y0, 0); dyn.add(axle);
      const grp = new THREE.Group(); grp.position.set(piv, Y0, 0); dyn.add(grp);
      const body = new THREE.Group(); body.position.set(-piv, 0, 0); grp.add(body);
      const mm = mat(0xd9b36c, { roughness: 0.6, transparent: true, opacity: 0.85 });
      if (half) { const m = new THREE.Mesh(new THREE.SphereGeometry(H, 40, 20, 0, 2 * Math.PI, 0, Math.PI / 2), mm); m.rotation.z = -Math.PI / 2; body.add(m); const cap = new THREE.Mesh(new THREE.CircleGeometry(H, 40), mat(0xc49a50, { side: THREE.DoubleSide })); cap.rotation.y = Math.PI / 2; body.add(cap); }
      else { const m = new THREE.Mesh(new THREE.ConeGeometry(Rb, H, st.body === 'pyr' ? 4 : 40), mm); m.rotation.set(st.body === 'pyr' ? Math.PI / 4 : 0, 0, -Math.PI / 2); m.position.set(H / 2, 0, 0); body.add(m); }
      if (flat.showCs()) { const cs = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), mat(0xc0392b)); cs.position.set(zs * H, 0, 0); body.add(cs); }
      const d = st.h - zs; grp.rotation.z = st.hide || Math.abs(d) < 1e-9 ? 0 : Math.sign(d) * Math.min(0.5, 0.15 + Math.abs(d) * 1.2);
      label(0, V(-0.1, Y0 + Rb + 0.08, 0), T(STR.base)); if (!st.hide && Math.abs(d) < 1e-9) label(1, V(zs * H, Y0 + Rb + 0.12, 0), T(STR.cs));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.formen3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
