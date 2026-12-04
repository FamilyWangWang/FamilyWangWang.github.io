/* Raumgeometrie – Kegelschnitte und Dandelin-Kugeln / 圆锥曲线与丹德林球 / conic sections and Dandelin spheres (ES module).
   A double cone (half angle α = 30°, apex A) is cut by a plane tilted by β (0…90°) at the distance e from the apex.
   Plane: n·(X − A) + e = 0 with n = (0, cos β, sin β). A point on the generator in direction g(θ) is X = A + s·g(θ),
   s > 0 lower nappe, s < 0 upper. β = 0 circle, β < 90° − α ellipse, β = 90° − α parabola, β > 90° − α hyperbola.
   'dand': ellipse with both Dandelin spheres (centre depth t = e / (cos β ± sin α), radius t·sin α), their touching
   circles (generator length L = t·cos α) and foci; a point P on the ellipse: PF1 = |s − L1|, PF2 = |L2 − s|, sum L2 − L1.
   apply(cfg) keys: mode ('cut' / 'dand'), beta, e, theta (P, degrees), hide (shape / lengths '?', curve hidden in 'cut'), reset, locked
   seen: 'circle', 'ellipse', 'parabola', 'hyperbola'; 'p-sweep' (P at 4 or more places)
   Registers window.Sims.conic3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Ansicht', zh: '看什么', en: 'View' },
  cut: { de: 'Schneiden', zh: '切', en: 'Cut' },
  dand: { de: 'Dandelin-Kugeln', zh: '丹德林球', en: 'Dandelin spheres' },
  beta: { de: 'Neigung β der Ebene', zh: '平面的倾角 β', en: 'Tilt β of the plane' },
  e: { de: 'Abstand von der Spitze', zh: '到顶点的距离', en: 'Distance from the apex' },
  theta: { de: 'Punkt P auf der Kurve', zh: '曲线上的点 P', en: 'Point P on the curve' },
  shapes: {
    circle: { de: 'Kreis', zh: '圆', en: 'circle' }, ellipse: { de: 'Ellipse', zh: '椭圆', en: 'ellipse' },
    parabola: { de: 'Parabel', zh: '抛物线', en: 'parabola' }, hyperbola: { de: 'Hyperbel', zh: '双曲线', en: 'hyperbola' }
  },
  cutInfo: { de: 'Kegel: Öffnung 30° gegen die Achse · Ebene um β = {b}° geneigt → {s}', zh: '圆锥：母线与轴成 30° · 平面倾斜 β = {b}° → {s}', en: 'Cone: 30° to the axis · plane tilted by β = {b}° → {s}' },
  dandInfo: { de: 'PF₁ = {a} cm · PF₂ = {b} cm · PF₁ + PF₂ = {c} cm', zh: 'PF₁ = {a} cm · PF₂ = {b} cm · PF₁ + PF₂ = {c} cm', en: 'PF₁ = {a} cm · PF₂ = {b} cm · PF₁ + PF₂ = {c} cm' },
  side: { de: 'Ebene', zh: '平面', en: 'plane' },
  schemC: { de: 'Schnitt durch die Achse, von der Seite', zh: '过轴的截面（侧视）', en: 'Section through the axis, from the side' },
  schemD: { de: 'Die Ellipse in ihrer Ebene', zh: '椭圆所在的平面', en: 'The ellipse in its plane' }
};
const AL = 30 * Math.PI / 180, SA = Math.sin(AL), CA = Math.cos(AL), BP = 60; // half angle; β of the parabola (degrees)
const Y0 = 0.55, H1 = 0.53, H2 = 0.35, S1 = H1 / CA, S2 = H2 / CA; // apex height, nappe heights, max generator lengths
const num = (x, d = 1) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
export const shapeOf = b => b < 0.01 ? 'circle' : b < BP - 0.01 ? 'ellipse' : b < BP + 0.01 ? 'parabola' : 'hyperbola';
const nrm = b => { const r = b * Math.PI / 180; return [0, Math.cos(r), Math.sin(r)]; }; // tilted about the x axis, towards the viewer
const gen = th => [SA * Math.cos(th), -CA, SA * Math.sin(th)];
/** s on the generator θ where it meets the plane (Infinity if parallel) */
export const sAt = (b, e, th) => { const n = nrm(b), g = gen(th), d = n[0] * g[0] + n[1] * g[1] + n[2] * g[2]; return Math.abs(d) < 1e-12 ? Infinity : -e / d; };
/** largest e that keeps the curve visible on the drawn cone: the whole ellipse, both branches of a hyperbola;
    for 'dand' the big sphere must stay above the table */
export function eMax(mode, b) {
  const r = b * Math.PI / 180;
  if (mode === 'dand') return (Y0 - 0.03) / (1 + SA) * (Math.cos(r) - SA);
  const k = shapeOf(b);
  if (k === 'circle' || k === 'ellipse') return Math.min(0.3, 0.97 * S1 * Math.cos(r + AL));
  if (k === 'hyperbola') return Math.max(0.03, Math.min(0.3, 0.7 * S2 * -Math.cos(r + AL)));
  return 0.3;
}
/** Dandelin spheres for an ellipse: [{ t, rho, L }] (small one first) */
export function spheres(b, e) {
  const r = b * Math.PI / 180;
  return [Math.cos(r) + SA, Math.cos(r) - SA].map(q => { const t = e / q; return { t, rho: t * SA, L: t * CA }; });
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'cut', beta: 0, e: 0.2, theta: 0, hide: false, ths: [], seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const clamp = () => {
    if (st.mode === 'dand') st.beta = Math.min(40, Math.max(10, st.beta));
    st.e = Math.round(Math.max(0.03, Math.min(st.e, eMax(st.mode, st.beta))) * 1000) / 1000;
  };
  function compute() {
    if (st.hide) return;
    if (st.mode === 'cut') see(shapeOf(st.beta));
    else { if (!st.ths.includes(st.theta)) st.ths.push(st.theta); if (st.ths.length >= 4) see('p-sweep'); }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'conic-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['cut', 'dand'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode); return; } st.mode = v; if (v === 'dand') { st.beta = 30; st.e = 0.12; } clamp(); update(); } });
    ctl.beta = Controls.slider({ label: () => T(STR.beta), min: 0, max: 90, step: 5, value: st.beta, format: v => v + '°', onChange: v => { if (locked('beta')) { ctl.beta.set(st.beta); return; } st.beta = v; clamp(); update(); } });
    ctl.e = Controls.slider({ label: () => T(STR.e), min: 0.03, max: 0.3, step: 0.01, value: st.e, format: v => Math.round(v * 100) + ' cm', onChange: v => { if (locked('e')) { ctl.e.set(st.e); return; } st.e = v; clamp(); update(); } });
    ctl.theta = Controls.slider({ label: () => T(STR.theta), min: 0, max: 345, step: 15, value: st.theta, format: v => v + '°', onChange: v => { if (locked('theta')) return; st.theta = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.beta.el, ctl.e.el, ctl.theta.el), readout);
  }
  function dandNums() {
    const [a, b] = spheres(st.beta, st.e), s = sAt(st.beta, st.e, st.theta * Math.PI / 180);
    return [Math.abs(s - a.L) * 100, Math.abs(b.L - s) * 100, (b.L - a.L) * 100];
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 170');
    if (st.mode === 'cut') {
      const K = 190, ax = 150, ay = 70, P = (x, y) => [ax + x * K, ay - (y - Y0) * K];
      const lines = [[-1, -H1], [1, -H1], [-1, H2], [1, H2]].map(([sx, h]) => { const [x1, y1] = P(0, Y0), [x2, y2] = P(sx * Math.abs(h) * Math.tan(AL), Y0 + h); return `M${x1},${y1} L${x2},${y2}`; }).join(' ');
      s.el('path', { d: lines, style: 'stroke:var(--muted);stroke-width:1.5;fill:none' });
      s.el('line', { x1: ax, y1: 8, x2: ax, y2: 168, style: 'stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 3' });
      const rb = st.beta * Math.PI / 180, p0 = [st.e * Math.sin(rb), Y0 - st.e * Math.cos(rb)], u = [Math.cos(rb), Math.sin(rb)]; // (−z, y)
      const q1 = P(p0[0] - u[0] * 0.8, p0[1] - u[1] * 0.8), q2 = P(p0[0] + u[0] * 0.8, p0[1] + u[1] * 0.8);
      s.el('defs', {}).innerHTML = '<clipPath id="conic-clip"><rect x="0" y="0" width="300" height="170"/></clipPath>';
      s.el('line', { x1: q1[0], y1: q1[1], x2: q2[0], y2: q2[1], style: 'stroke:#2f6fae;stroke-width:2.5', 'clip-path': 'url(#conic-clip)' });
      s.txt(300, 30, 'β = ' + st.beta + '°', 13, 'middle', '#2f6fae', 700);
      s.txt(300, 50, '30°', 12, 'middle', 'var(--muted)', 600);
      s.txt(300, 100, st.hide ? '?' : T(STR.shapes[shapeOf(st.beta)]), 14, 'middle', '#c44832', 700);
      return;
    }
    // the ellipse in its plane: coordinates along u = (cos β, sin β, 0) and z
    const b = st.beta * Math.PI / 180, n = nrm(st.beta), v = [0, -Math.sin(b), Math.cos(b)], A = [0, Y0, 0];
    const to2 = X => [X[0], -((X[1] - A[1]) * v[1] + (X[2] - A[2]) * v[2])];
    const pt = th => { const s = sAt(st.beta, st.e, th), g = gen(th); return [A[0] + s * g[0], A[1] + s * g[1], A[2] + s * g[2]]; };
    const curve = []; for (let i = 0; i <= 120; i++) curve.push(to2(pt(2 * Math.PI * i / 120)));
    const [sp1, sp2] = spheres(st.beta, st.e), foc = [sp1, sp2].map(sp => { const C = [0, Y0 - sp.t, 0], d = n[0] * (C[0] - A[0]) + n[1] * (C[1] - A[1]) + n[2] * (C[2] - A[2]) + st.e; return to2([C[0] - d * n[0], C[1] - d * n[1], C[2] - d * n[2]]); });
    const P = to2(pt(st.theta * Math.PI / 180));
    const xs = curve.map(p => p[0]), ys = curve.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(300 / (x1 - x0), 130 / (y1 - y0)), ox = 170 - k * (x0 + x1) / 2, oy = 78 + k * (y0 + y1) / 2;
    const tr = p => [ox + p[0] * k, oy - p[1] * k];
    s.el('polygon', { points: curve.map(tr).map(q => q.join(',')).join(' '), style: 'fill:rgba(224,138,53,.12);stroke:#e08a35;stroke-width:2.5' });
    const [p, f1, f2] = [P, ...foc].map(tr);
    s.el('line', { x1: p[0], y1: p[1], x2: f1[0], y2: f1[1], style: 'stroke:#c44832;stroke-width:2.5' });
    s.el('line', { x1: p[0], y1: p[1], x2: f2[0], y2: f2[1], style: 'stroke:#2f6fae;stroke-width:2.5' });
    [[f1, 'F₁'], [f2, 'F₂'], [p, 'P']].forEach(([q, l]) => { s.el('circle', { cx: q[0], cy: q[1], r: 4, style: 'fill:#1d2b36' }); s.txt(q[0], q[1] - 8, l, 12, 'middle', 'var(--text)', 700); });
    const [a1, a2, c] = dandNums();
    s.txt(170, 164, st.hide ? 'PF₁ + PF₂ = ?' : `${num(a1)} + ${num(a2)} = ${num(c)} cm`, 12, 'middle', 'var(--text)', 700);
  }
  function update() {
    compute();
    const m = st.mode;
    ctl.mode.set(m); ctl.mode.disable(locked('mode'));
    ctl.beta.set(st.beta); ctl.beta.disable(locked('beta')); ctl.e.set(st.e); ctl.e.disable(locked('e')); ctl.theta.set(st.theta); ctl.theta.disable(locked('theta'));
    ctl.theta.el.style.display = m === 'dand' ? '' : 'none';
    if (m === 'cut') readout.textContent = T(STR.cutInfo).replace('{b}', st.beta).replace('{s}', st.hide ? '?' : T(STR.shapes[shapeOf(st.beta)]));
    else { const [a, b, c] = dandNums(); readout.textContent = T(STR.dandInfo).replace('{a}', st.hide ? '?' : num(a)).replace('{b}', st.hide ? '?' : num(b)).replace('{c}', st.hide ? '?' : num(c)); }
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { clamp(); build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.ths = []; }
      ['mode', 'beta', 'e', 'theta'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      clamp();
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.25, 0.92, 1.9), target: V3(0, 0.44, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = (c, o) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false });
  const lower = new THREE.Mesh(new THREE.ConeGeometry(H1 * Math.tan(AL), H1, 72, 1, true), glass(0xd8c8a8, 0.32)); lower.position.y = Y0 - H1 / 2; scene.add(lower);
  const upper = new THREE.Mesh(new THREE.ConeGeometry(H2 * Math.tan(AL), H2, 72, 1, true), glass(0xd8c8a8, 0.32)); upper.rotation.x = Math.PI; upper.position.y = Y0 + H2 / 2; scene.add(upper);
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.8), glass(0x6fa0cf, 0.22)); scene.add(plane);
  const curveG = new THREE.Group(); scene.add(curveG);
  const curveMat = new THREE.MeshStandardMaterial({ color: 0xe08a35, roughness: 0.4 });
  const dandG = new THREE.Group(); scene.add(dandG);
  const sph = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), glass(0x9aa6b4, 0.38)); dandG.add(m); return m; });
  const ringMat = [new THREE.LineBasicMaterial({ color: 0xc44832 }), new THREE.LineBasicMaterial({ color: 0x2f6fae })];
  const rings = [0, 1].map(i => { const g = new THREE.BufferGeometry(), P = []; for (let k = 0; k <= 96; k++) { const t = 2 * Math.PI * k / 96; P.push(Math.cos(t), 0, Math.sin(t)); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const l = new THREE.Line(g, ringMat[i]); dandG.add(l); return l; });
  const dot = c => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.009, 16, 12), new THREE.MeshStandardMaterial({ color: c })); dandG.add(m); return m; };
  const F = [dot(0xc44832), dot(0x2f6fae)], Pd = dot(0x1d2b36);
  const segMat = [new THREE.MeshStandardMaterial({ color: 0xc44832 }), new THREE.MeshStandardMaterial({ color: 0x2f6fae })];
  let segs = [];
  const labF = [bench.label(V3(), { offset: V3(0, 0.035, 0) }), bench.label(V3(), { offset: V3(0, -0.035, 0) })], labP = bench.label(V3(), { offset: V3(0, 0.04, 0) });
  const labS = bench.label(V3(), { offset: V3(0, 0.04, 0) });
  const tube = (pts, mat, r = 0.0045) => { const c = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) c.add(new THREE.LineCurve3(pts[i], pts[i + 1])); return new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(4, (pts.length - 1) * 2), r, 8, false), mat); };
  const A = V3(0, Y0, 0);
  let key = '';
  function sync() {
    const st = flat.state, m = st.mode, k2 = [m, st.beta, st.e, st.theta, st.hide, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const b = st.beta * Math.PI / 180, n = V3(0, Math.cos(b), Math.sin(b)), u = V3(1, 0, 0);
    const p0 = A.clone().addScaledVector(n, -st.e);
    plane.position.copy(p0); // plane: x along u, normal along n
    plane.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, n.clone().cross(u), n));
    // section curve(s)
    curveG.children.forEach(c => c.geometry.dispose()); curveG.clear();
    const runs = []; let cur = [];
    for (let i = 0; i <= 360; i++) {
      const th = 2 * Math.PI * i / 360, s = sAt(st.beta, st.e, th), ok = isFinite(s) && (s > 0 ? s <= S1 : -s <= S2), g = gen(th);
      if (ok && cur.length && Math.sign(s) !== cur.sign) { runs.push(cur); cur = []; }
      if (ok) { cur.push(V3(g[0] * s, Y0 + g[1] * s, g[2] * s)); cur.sign = Math.sign(s); } else if (cur.length) { runs.push(cur); cur = []; }
    }
    if (cur.length) runs.push(cur);
    // a closed curve (circle / ellipse) is one run that wraps around: join its ends
    if (runs.length >= 2 && runs[0].sign === runs[runs.length - 1].sign && runs[0][0].distanceTo(runs[runs.length - 1].slice(-1)[0]) < 0.02) { const last = runs.pop(); runs[0] = last.concat(runs[0]); }
    const showCurve = !(m === 'cut' && st.hide);
    if (showCurve) runs.forEach(r => { if (r.length > 1) curveG.add(tube(r, curveMat)); });
    const mid = runs.length ? runs[0][Math.floor(runs[0].length / 2)] : p0;
    labS.retarget(mid.clone()); labS.text = st.hide ? '?' : T(STR.shapes[shapeOf(st.beta)]); labS.show(m === 'cut');
    // Dandelin
    dandG.visible = m === 'dand';
    segs.forEach(sg => { dandG.remove(sg); sg.geometry.dispose(); }); segs = [];
    labF.forEach(l => l.show(false)); labP.show(false);
    if (m === 'dand') {
      const sp = spheres(st.beta, st.e), th = st.theta * Math.PI / 180, g = gen(th), sP = sAt(st.beta, st.e, th), P = V3(g[0] * sP, Y0 + g[1] * sP, g[2] * sP);
      sp.forEach((q, i) => {
        const C = V3(0, Y0 - q.t, 0); sph[i].position.copy(C); sph[i].scale.setScalar(q.rho);
        rings[i].position.set(0, Y0 - q.L * CA, 0); rings[i].scale.setScalar(q.L * SA);
        const d = n.dot(C.clone().sub(A)) + st.e, Fp = C.clone().addScaledVector(n, -d); F[i].position.copy(Fp);
        const Q = V3(g[0] * q.L, Y0 + g[1] * q.L, g[2] * q.L);
        const s1 = tube([P, Fp], segMat[i], 0.0035), s2 = tube([P, Q], segMat[i], 0.0035); dandG.add(s1, s2); segs.push(s1, s2);
        labF[i].retarget(Fp.clone()); labF[i].text = i ? 'F₂' : 'F₁'; labF[i].show(true);
      });
      Pd.position.copy(P); labP.retarget(P.clone()); labP.text = 'P'; labP.show(true);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.conic3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'cut' ? STR.schemC : STR.schemD);
