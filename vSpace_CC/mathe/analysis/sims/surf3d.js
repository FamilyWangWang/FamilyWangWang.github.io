/* Analysis – Funktionen mit zwei Variablen / 二元函数 / functions of two variables (ES module).
   The graph of z = f(x, y) over the square −2 ≤ x, y ≤ 2 as a coloured surface with grid lines, axes x, y (z = 0) and z.
   Functions (fn):
     'bowl'   z = (x² + y²) / 2            minimum at (0 | 0)
     'saddle' z = (x² − y²) / 2            saddle point at (0 | 0)
     'hill'   z = 2 · e^(−(x² + y²)/2)     maximum at (0 | 0)
     'mix'    z = x³/3 − x + y²/2          minimum at (1 | 0), saddle point at (−1 | 0)
   A point P(x₀ | y₀ | f(x₀, y₀)) sits on the surface (x₀, y₀ in steps of 0.5).
   cuts  : the vertical planes y = y₀ (red) and x = x₀ (blue), their cut curves and the tangents at P with slopes ∂f/∂x, ∂f/∂y.
   cont  : contour lines (Höhenlinien) on the surface and projected onto the floor (map).
   tplane: tangent plane z = f(P) + ∂f/∂x · (x − x₀) + ∂f/∂y · (y − y₀).
   parts : show ∂f/∂x and ∂f/∂y in the readout. hess: second partial derivatives, D = f_xx · f_yy − f_xy² and the classification.
   sk    : sketch 'map' (top view with heights and contour lines) or 'cuts' (the two cut curves with their tangents at P).
   hide  : hide derivative values, slopes and the classification (for predict steps).
   apply(cfg) keys: fn, x0, y0, cuts, cont, tplane, parts, hess, sk, hide, reset, locked (any of 'fn', 'x0', 'y0', 'cuts', 'cont', 'tplane')
   seen: 'P:<fn>:<x0>:<y0>' · 'cut' · 'c:<fn>' (contour lines on) · 'tp:<fn>:<x0>:<y0>' · 'crit:<fn>:<x0>:<y0>' (tangent plane horizontal).
   Registers window.Sims.surf3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
import { sprite, rod } from '../../vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  fn: L3('Funktion', '函数', 'Function'), x0: L3('x₀ (Punkt P)', 'x₀（点 P）', 'x₀ (point P)'), y0: L3('y₀ (Punkt P)', 'y₀（点 P）', 'y₀ (point P)'),
  cuts: L3('Schnitte x = x₀ und y = y₀', '截面 x = x₀ 和 y = y₀', 'Cuts x = x₀ and y = y₀'), cont: L3('Höhenlinien', '等高线', 'Contour lines'),
  tplane: L3('Tangentialebene in P', 'P 点的切平面', 'Tangent plane at P'),
  map: L3('Draufsicht (Karte)', '俯视图（地图）', 'Top view (map)'), cutT: L3('Schnittkurven durch P', '过 P 的截线', 'Cut curves through P'),
  gx: L3('y = y₀ fest: z = f(x, {y})', '固定 y = y₀：z = f(x, {y})', 'y = y₀ fixed: z = f(x, {y})'), gy: L3('x = x₀ fest: z = f({x}, y)', '固定 x = x₀：z = f({x}, y)', 'x = x₀ fixed: z = f({x}, y)'),
  slope: L3('Steigung {m}', '斜率 {m}', 'slope {m}'),
  roP: L3('P({x} | {y} | {z}) · z = f(x₀, y₀) = {z}', 'P({x} | {y} | {z}) · z = f(x₀, y₀) = {z}', 'P({x} | {y} | {z}) · z = f(x₀, y₀) = {z}'),
  roD: L3(' · ∂f/∂x = {fx} · ∂f/∂y = {fy}', ' · ∂f/∂x = {fx} · ∂f/∂y = {fy}', ' · ∂f/∂x = {fx} · ∂f/∂y = {fy}'),
  roT: L3(' · Tangentialebene: z = {e}', ' · 切平面：z = {e}', ' · tangent plane: z = {e}'),
  roH: L3(' · ∂²f/∂x² = {a} · ∂²f/∂y² = {b} · ∂²f/∂x∂y = {c} · D = {D} → {k}', ' · ∂²f/∂x² = {a} · ∂²f/∂y² = {b} · ∂²f/∂x∂y = {c} · D = {D} → {k}', ' · ∂²f/∂x² = {a} · ∂²f/∂y² = {b} · ∂²f/∂x∂y = {c} · D = {D} → {k}'),
  noCrit: L3(' · Tangentialebene nicht waagerecht: kein Kandidat für Extrem- oder Sattelpunkt', ' · 切平面不水平：不是极值点或鞍点的候选', ' · tangent plane not horizontal: no candidate for an extremum or saddle point'),
  kMin: L3('Minimum', '极小值点', 'minimum'), kMax: L3('Maximum', '极大值点', 'maximum'), kSad: L3('Sattelpunkt', '鞍点', 'saddle point'), kNone: L3('keine Aussage', '无法判断', 'no conclusion'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
const E = Math.exp;
export const FNS = {
  bowl: { f: (x, y) => (x * x + y * y) / 2, fx: x => x, fy: (x, y) => y, fxx: () => 1, fyy: () => 1, fxy: () => 0,
    lab: 'z = (x² + y²) / 2', levels: [0.25, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], zmin: 0, zmax: 4 },
  saddle: { f: (x, y) => (x * x - y * y) / 2, fx: x => x, fy: (x, y) => -y, fxx: () => 1, fyy: () => -1, fxy: () => 0,
    lab: 'z = (x² − y²) / 2', levels: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5], zmin: -2, zmax: 2 },
  hill: { f: (x, y) => 2 * E(-(x * x + y * y) / 2), fx: (x, y) => -x * 2 * E(-(x * x + y * y) / 2), fy: (x, y) => -y * 2 * E(-(x * x + y * y) / 2),
    fxx: (x, y) => (x * x - 1) * 2 * E(-(x * x + y * y) / 2), fyy: (x, y) => (y * y - 1) * 2 * E(-(x * x + y * y) / 2), fxy: (x, y) => x * y * 2 * E(-(x * x + y * y) / 2),
    lab: 'z = 2 · e^(−(x² + y²)/2)', levels: [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75], zmin: 0, zmax: 2 },
  mix: { f: (x, y) => x * x * x / 3 - x + y * y / 2, fx: x => x * x - 1, fy: (x, y) => y, fxx: x => 2 * x, fyy: () => 1, fxy: () => 0,
    lab: 'z = x³/3 − x + y²/2', levels: [-0.5, -0.25, 0, 0.25, 0.5, 2 / 3, 1, 1.5, 2, 2.5], zmin: -2 / 3, zmax: 8 / 3 }
};
const FN_KEYS = ['bowl', 'saddle', 'hill', 'mix'];
const R = 2;   // domain −2 … 2
export function classify(F, x, y) {
  const a = F.fxx(x, y), b = F.fyy(x, y), c = F.fxy(x, y), D = a * b - c * c;
  return { a, b, c, D, k: D > 1e-9 ? (a > 0 ? 'min' : 'max') : D < -1e-9 ? 'sad' : 'none' };
}
const fmt = (x, d = 2) => {
  let s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d);
  if (s.includes('.')) s = s.replace(/0+$/, '').replace(/\.$/, '');
  if (s === '-0') s = '0';
  s = s.replace('-', '−');
  return I18N.lang === 'de' ? s.replace('.', ',') : s;
};
/** marching squares: segments [[x1, y1, x2, y2], …] of f = c on an n × n grid over [−R, R]² */
export function contour(f, c, n = 56) {
  const h = 2 * R / n, segs = [], val = [];
  for (let i = 0; i <= n; i++) { val.push([]); for (let j = 0; j <= n; j++) val[i].push(f(-R + i * h, -R + j * h) - c); }
  const ip = (x1, y1, v1, x2, y2, v2) => { const t = v1 / (v1 - v2); return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = -R + i * h, y = -R + j * h, a = val[i][j], b = val[i + 1][j], cc = val[i + 1][j + 1], d = val[i][j + 1];
    const pts = [];
    if ((a > 0) !== (b > 0)) pts.push(ip(x, y, a, x + h, y, b));
    if ((b > 0) !== (cc > 0)) pts.push(ip(x + h, y, b, x + h, y + h, cc));
    if ((cc > 0) !== (d > 0)) pts.push(ip(x + h, y + h, cc, x, y + h, d));
    if ((d > 0) !== (a > 0)) pts.push(ip(x, y + h, d, x, y, a));
    if (pts.length === 2) segs.push([...pts[0], ...pts[1]]);
    else if (pts.length === 4) { segs.push([...pts[0], ...pts[1]]); segs.push([...pts[2], ...pts[3]]); }
  }
  return segs;
}
const ramp = t => { // height colour: blue → green → yellow → brown
  const st = [[0, [0.23, 0.42, 0.75]], [0.35, [0.3, 0.68, 0.45]], [0.7, [0.93, 0.8, 0.35]], [1, [0.72, 0.42, 0.25]]];
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < st.length; i++) if (t <= st[i][0]) { const [t0, c0] = st[i - 1], [t1, c1] = st[i], u = (t - t0) / (t1 - t0); return c0.map((v, k) => v + u * (c1[k] - v)); }
  return st[st.length - 1][1];
};

function makeFlat(init) {
  const st = Object.assign({ fn: 'bowl', x0: 1, y0: 0.5, cuts: false, cont: false, tplane: false, parts: false, hess: false, sk: 'map', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.fn = Controls.segmented({ label: () => T(STR.fn), value: st.fn, options: FN_KEYS.map(k => ({ value: k, label: () => FNS[k].lab })),
      onChange: v => { if (locked('fn')) { ctl.fn.set(st.fn); return; } st.fn = v; update(); } });
    ctl.x0 = Controls.slider({ label: () => T(STR.x0), min: -2, max: 2, step: 0.5, value: st.x0, format: v => fmt(v),
      onChange: v => { if (locked('x0')) return; st.x0 = Math.round(v * 2) / 2; update(); } });
    ctl.y0 = Controls.slider({ label: () => T(STR.y0), min: -2, max: 2, step: 0.5, value: st.y0, format: v => fmt(v),
      onChange: v => { if (locked('y0')) return; st.y0 = Math.round(v * 2) / 2; update(); } });
    ['cuts', 'cont', 'tplane'].forEach(k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: b => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = b; update(); } }); });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.fn.el, ctl.x0.el, ctl.y0.el, ctl.cuts.el, ctl.cont.el, ctl.tplane.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), F = FNS[st.fn], fz = F.f(st.x0, st.y0);
    if (st.sk === 'map') {
      const X0 = 128, Y0 = 12, W = 158, px = x => X0 + W * (x + R) / (2 * R), py = y => Y0 + W * (R - y) / (2 * R), n = 28, c = W / n;
      s.txt(10, 22, T(STR.map), 10, 'start', 'var(--muted)', 600);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const x = -R + (i + 0.5) * 2 * R / n, y = -R + (j + 0.5) * 2 * R / n, col = ramp((F.f(x, y) - F.zmin) / (F.zmax - F.zmin)).map(v => Math.round(v * 255));
        s.el('rect', { x: X0 + i * c, y: Y0 + (n - 1 - j) * c, width: c + 0.4, height: c + 0.4, style: `fill:rgb(${col.join(',')});opacity:0.75` });
      }
      if (st.cont) F.levels.forEach(l => contour(F.f, l, 40).forEach(([a, b, cx, d]) => s.el('line', { x1: px(a), y1: py(b), x2: px(cx), y2: py(d), style: 'stroke:#2a2a2a;stroke-width:0.9' })));
      s.el('rect', { x: X0, y: Y0, width: W, height: W, style: 'fill:none;stroke:var(--muted)' });
      s.el('line', { x1: px(-R), y1: py(0), x2: px(R), y2: py(0), style: 'stroke:#555;stroke-width:0.6;stroke-dasharray:2 2' });
      s.el('line', { x1: px(0), y1: py(-R), x2: px(0), y2: py(R), style: 'stroke:#555;stroke-width:0.6;stroke-dasharray:2 2' });
      s.txt(X0 + W + 4, py(0) + 3, 'x', 10, 'start', 'var(--muted)', 700); s.txt(px(0), Y0 - 2, 'y', 10, 'middle', 'var(--muted)', 700);
      [-2, -1, 1, 2].forEach(k => { s.txt(px(k), Y0 + W + 11, fmt(k), 8.5, 'middle', 'var(--muted)', 600); s.txt(X0 - 4, py(k) + 3, fmt(k), 8.5, 'end', 'var(--muted)', 600); });
      if (st.cuts) {
        s.el('line', { x1: px(-R), y1: py(st.y0), x2: px(R), y2: py(st.y0), style: 'stroke:#c44832;stroke-width:1.4' });
        s.el('line', { x1: px(st.x0), y1: py(-R), x2: px(st.x0), y2: py(R), style: 'stroke:#2c63b8;stroke-width:1.4' });
      }
      s.el('circle', { cx: px(st.x0), cy: py(st.y0), r: 4, style: 'fill:#d0632c;stroke:#fff;stroke-width:1' });
      s.txt(10, 40, F.lab, 8, 'start', 'var(--ink, #333)', 700);
      if (st.cont) {
        s.txt(10, 60, T(STR.cont) + ':', 9, 'start', 'var(--muted)', 600);
        for (let i = 0; i < F.levels.length; i += 4) s.txt(10, 73 + 11 * i / 4, (i ? '' : 'z = ') + F.levels.slice(i, i + 4).map(l => fmt(l)).join('; ') + (i + 4 < F.levels.length ? ';' : ''), 8, 'start', 'var(--muted)', 600);
      }
    } else {
      // two cut curves with tangents at P
      const plot = (X0, title, g, t0, m, col) => {
        const W = 130, H = 120, Y0 = 160, zlo = F.zmin - 0.3, zhi = F.zmax + 0.3, px = u => X0 + W * (u + R) / (2 * R), py = z => Y0 - H * (z - zlo) / (zhi - zlo);
        s.txt(X0 + W / 2, 18, title, 8.8, 'middle', col, 700);
        s.el('rect', { x: X0, y: Y0 - H, width: W, height: H, style: 'fill:none;stroke:var(--muted);stroke-width:0.6' });
        if (zlo < 0 && zhi > 0) s.el('line', { x1: X0, y1: py(0), x2: X0 + W, y2: py(0), style: 'stroke:var(--muted);stroke-width:0.6;stroke-dasharray:2 2' });
        const pts = []; for (let i = 0; i <= 80; i++) { const u = -R + 2 * R * i / 80; pts.push(`${px(u)},${py(g(u))}`); }
        s.el('polyline', { points: pts.join(' '), style: `fill:none;stroke:${col};stroke-width:1.8` });
        if (!st.hide) {
          const z0 = g(t0), d = Math.min(0.9, 0.4 * (zhi - zlo) / Math.max(Math.abs(m), 1e-9));
          s.el('line', { x1: px(t0 - d), y1: py(z0 - m * d), x2: px(t0 + d), y2: py(z0 + m * d), style: 'stroke:#333;stroke-width:1.2;stroke-dasharray:4 2' });
          s.txt(X0 + W / 2, Y0 + 14, T(STR.slope).replace('{m}', fmt(m)), 9, 'middle', '#333', 700);
        }
        s.el('circle', { cx: px(t0), cy: py(g(t0)), r: 3.5, style: 'fill:#d0632c' });
      };
      plot(12, T(STR.gx).replace('{y}', fmt(st.y0)), u => F.f(u, st.y0), st.x0, F.fx(st.x0, st.y0), '#c44832');
      plot(158, T(STR.gy).replace('{x}', fmt(st.x0)), u => F.f(st.x0, u), st.y0, F.fy(st.x0, st.y0), '#2c63b8');
    }
  }
  function update() {
    const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
    ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'].forEach(k => show(ctl[k], !locked(k)));
    ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    const F = FNS[st.fn], z = F.f(st.x0, st.y0), fx = F.fx(st.x0, st.y0), fy = F.fy(st.x0, st.y0), key = `${st.fn}:${st.x0}:${st.y0}`;
    see('P:' + key);
    if (st.cuts) see('cut');
    if (st.cont) see('c:' + st.fn);
    if (st.tplane) { see('tp:' + key); if (Math.abs(fx) < 1e-9 && Math.abs(fy) < 1e-9) see('crit:' + key); }
    let ro = T(STR.roP).replaceAll('{x}', fmt(st.x0)).replace('{y}', fmt(st.y0)).replaceAll('{z}', fmt(z));
    if (st.parts) ro += T(STR.roD).replace('{fx}', st.hide ? '?' : fmt(fx)).replace('{fy}', st.hide ? '?' : fmt(fy));
    if (st.tplane && !st.hide) {
      const term = (m, v, v0) => Math.abs(m) < 1e-9 ? '' : ` ${m < 0 ? '−' : '+'} ${fmt(Math.abs(m))} · (${v} ${v0 < 0 ? '+' : '−'} ${fmt(Math.abs(v0))})`;
      ro += T(STR.roT).replace('{e}', fmt(z) + term(fx, 'x', st.x0) + term(fy, 'y', st.y0));
    }
    if (st.hess && !st.hide) {
      if (Math.abs(fx) < 1e-9 && Math.abs(fy) < 1e-9) {
        const c = classify(F, st.x0, st.y0), kk = { min: STR.kMin, max: STR.kMax, sad: STR.kSad, none: STR.kNone }[c.k];
        ro += T(STR.roH).replace('{a}', fmt(c.a)).replace('{b}', fmt(c.b)).replace('{c}', fmt(c.c)).replace('{D}', fmt(c.D)).replace('{k}', T(kk));
      } else ro += T(STR.noCrit);
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['fn', 'x0', 'y0', 'cuts', 'cont', 'tplane', 'sk'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.parts = !!cfg.parts; st.hess = !!cfg.hess; st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const S = 0.36, B = 0.06;
  const bench = createBench(container, { cameraPos: V(2.0, 1.95, 2.9), target: V(0, 0.74, 0), fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  let zf = 0;
  const Wp = (x, y, z) => V(x * S, B + (z - zf) * S, -y * S);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(2 * R * S + 0.2, 0.04, 2 * R * S + 0.2), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 })); plate.position.y = 0.02; scene.add(plate);
  const dyn = new THREE.Group(); scene.add(dyn);
  const surfM = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.65, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const lineM = new THREE.LineBasicMaterial({ color: 0x3a3f46, transparent: true, opacity: 0.35 });
  const contM = new THREE.LineBasicMaterial({ color: 0x1d1d1d }), floorContM = new THREE.LineBasicMaterial({ color: 0x5a4a8a });
  const ptM = new THREE.MeshStandardMaterial({ color: 0xd0632c, roughness: 0.3 });
  const tpM = new THREE.MeshStandardMaterial({ color: 0xe08a1e, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false });
  const cutRM = new THREE.MeshBasicMaterial({ color: 0xc44832, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false });
  const cutBM = new THREE.MeshBasicMaterial({ color: 0x2c63b8, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false });
  const labP = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) });
  const polyline = (pts, mat) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
  let key = '', staticG = null;
  function buildStatic(st) {
    const F = FNS[st.fn]; zf = F.zmin - 0.3;
    if (staticG) { scene.remove(staticG); staticG.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
    staticG = new THREE.Group(); scene.add(staticG);
    // surface
    const n = 64, pos = [], col = [], idx = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const x = -R + 2 * R * i / n, y = -R + 2 * R * j / n, z = F.f(x, y), w = Wp(x, y, z);
      pos.push(w.x, w.y, w.z); col.push(...ramp((z - F.zmin) / (F.zmax - F.zmin)));
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    staticG.add(new THREE.Mesh(g, surfM));
    for (let k = -4; k <= 4; k++) {
      const u = k / 2, a = [], b = [];
      for (let i = 0; i <= 60; i++) { const t = -R + 2 * R * i / 60; a.push(Wp(u, t, F.f(u, t))); b.push(Wp(t, u, F.f(t, u))); }
      staticG.add(polyline(a, lineM)); staticG.add(polyline(b, lineM));
    }
    // axes: x, y at z = 0, z through the origin
    const AX = [0xc44832, 0x2f8a4a, 0x2f6fae];
    const axis = (p, q, c, name) => {
      staticG.add(rod(p, q, c, 0.007));
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 14), new THREE.MeshStandardMaterial({ color: c }));
      head.position.copy(q); head.quaternion.setFromUnitVectors(V(0, 1, 0), q.clone().sub(p).normalize()); staticG.add(head);
      const sp = sprite(name, '#' + c.toString(16).padStart(6, '0'), 0.17); sp.position.copy(q).add(V(0.06, 0.07, 0)); staticG.add(sp);
    };
    axis(Wp(-2.5, 0, 0), Wp(2.7, 0, 0), AX[0], 'x'); axis(Wp(0, -2.5, 0), Wp(0, 2.7, 0), AX[1], 'y'); axis(Wp(0, 0, zf), Wp(0, 0, F.zmax + 0.5), AX[2], 'z');
    [-2, -1, 1, 2].forEach(k => {
      const a = sprite(k < 0 ? '−' + -k : String(k), '#4c5a55', 0.09); a.position.copy(Wp(k, 0, 0)).add(V(0, -0.06, 0.05)); staticG.add(a);
      const b = sprite(k < 0 ? '−' + -k : String(k), '#4c5a55', 0.09); b.position.copy(Wp(0, k, 0)).add(V(0.06, -0.06, 0)); staticG.add(b);
    });
    for (let k = Math.ceil(zf + 0.3); k <= F.zmax + 0.3; k++) { if (!k) continue; const a = sprite(k < 0 ? '−' + -k : String(k), '#4c5a55', 0.09); a.position.copy(Wp(0, 0, k)).add(V(-0.07, 0, 0)); staticG.add(a); }
    // contour lines (surface and floor)
    const cg = new THREE.Group(); cg.name = 'cont'; staticG.add(cg);
    F.levels.forEach(l => {
      const segs = contour(F.f, l), up = [], fl = [];
      segs.forEach(([a, b, c, d]) => { up.push(Wp(a, b, l), Wp(c, d, l)); fl.push(Wp(a, b, zf), Wp(c, d, zf)); });
      up.forEach(p => { p.y += 0.004; }); fl.forEach(p => { p.y += 0.003; });
      cg.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(up), contM));
      cg.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(fl), floorContM));
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * R * S, 2 * R * S), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = B + 0.001; floor.name = 'floor'; staticG.add(floor);
  }
  function rebuildDyn(st) {
    dyn.clear();
    const F = FNS[st.fn], x0 = st.x0, y0 = st.y0, z0 = F.f(x0, y0), fx = F.fx(x0, y0), fy = F.fy(x0, y0), P = Wp(x0, y0, z0);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 14), ptM); ball.position.copy(P); dyn.add(ball);
    for (let k = 0; k < 12; k++) { const a = Wp(x0, y0, zf).lerp(P, k / 12), b = Wp(x0, y0, zf).lerp(P, (k + 0.5) / 12); dyn.add(rod(a, b, 0x8a5a3a, 0.004)); }
    labP.retarget(P.clone()); labP.text = `P(${fmt(x0)} | ${fmt(y0)} | ${fmt(z0)})`;
    if (st.cuts) {
      const zlo = zf, zhi = F.zmax + 0.5;
      const pl = (mat, a, b) => { const g = new THREE.BufferGeometry().setFromPoints([a(zlo), b(zlo), b(zhi), a(zhi)]); g.setIndex([0, 1, 2, 0, 2, 3]); dyn.add(new THREE.Mesh(g, mat)); };
      pl(cutRM, z => Wp(-R, y0, z), z => Wp(R, y0, z)); pl(cutBM, z => Wp(x0, -R, z), z => Wp(x0, R, z));
      const cr = [], cb = []; for (let i = 0; i <= 80; i++) { const t = -R + 2 * R * i / 80; cr.push(Wp(t, y0, F.f(t, y0))); cb.push(Wp(x0, t, F.f(x0, t))); }
      for (let i = 0; i < 80; i++) { dyn.add(rod(cr[i], cr[i + 1], 0xc44832, 0.008)); dyn.add(rod(cb[i], cb[i + 1], 0x2c63b8, 0.008)); }
      if (!st.hide) { const d = 0.8; dyn.add(rod(Wp(x0 - d, y0, z0 - fx * d), Wp(x0 + d, y0, z0 + fx * d), 0x7a1f12, 0.007)); dyn.add(rod(Wp(x0, y0 - d, z0 - fy * d), Wp(x0, y0 + d, z0 + fy * d), 0x15326b, 0.007)); }
    }
    if (st.tplane && !st.hide) {
      const d = 0.9, zp = (x, y) => z0 + fx * (x - x0) + fy * (y - y0), cs = [[-d, -d], [d, -d], [d, d], [-d, d]].map(([a, b]) => Wp(x0 + a, y0 + b, zp(x0 + a, y0 + b)));
      const g = new THREE.BufferGeometry().setFromPoints(cs); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); dyn.add(new THREE.Mesh(g, tpM));
      dyn.add(polyline([...cs, cs[0]], new THREE.LineBasicMaterial({ color: 0xa05a10 })));
    }
  }
  let dkey = '';
  bench.onFrame(() => {
    const st = flat.state;
    if (st.fn !== key) { key = st.fn; buildStatic(st); dkey = ''; }
    const cg = staticG.getObjectByName('cont'); cg.visible = st.cont;
    const k2 = [st.fn, st.x0, st.y0, st.cuts, st.tplane, st.hide].join('|');
    if (k2 !== dkey) { dkey = k2; rebuildDyn(st); }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.surf3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
