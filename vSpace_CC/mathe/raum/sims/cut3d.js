/* Raumgeometrie – Würfelschnitte / 正方体的截面 / cross-sections of a cube (ES module).
   Cube [−½, ½]³ cut by the plane n·x = d. Directions: 'flat' n = (0,1,0), 'edge' n = (1,1,0)/√2, 'corner' n = (1,1,1)/√3,
   'free' n from the angles θ (tilt from the vertical) and φ (turn). The slider s ∈ (−1, 1) moves the plane: d = s·d_max,
   d_max = ½(|n₁| + |n₂| + |n₃|). The section polygon is classified (triangle … regular hexagon); checked on a grid of
   ~36 000 planes: every shape below occurs, a quadrilateral always has a pair of parallel sides, never more than 6 corners.
   apply(cfg) keys: dir, theta, phi, s, hide (plane and section hidden, name '?'), reset, locked
   seen: the shape ids ('tri', 'tri-eq', 'square', 'rect', 'rhombus', 'para', 'trap', 'pent', 'hex', 'hex-reg'), each with the direction
   Registers window.Sims.cut3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  dir: { de: 'Schnittrichtung', zh: '切割方向', en: 'Direction of the cut' },
  flat: { de: 'Parallel zu einer Fläche', zh: '平行于一个面', en: 'Parallel to a face' },
  edge: { de: 'Schräg über zwei Kanten', zh: '斜着经过两条棱', en: 'Slanted across two edges' },
  corner: { de: 'Senkrecht zur Raumdiagonale', zh: '垂直于体对角线', en: 'Perpendicular to the space diagonal' },
  free: { de: 'Frei kippen', zh: '自由倾斜', en: 'Tilt freely' },
  theta: { de: 'Neigung', zh: '倾斜角', en: 'Tilt' },
  phi: { de: 'Drehung', zh: '转角', en: 'Turn' },
  s: { de: 'Lage der Schnittebene', zh: '截面的位置', en: 'Position of the cutting plane' },
  names: {
    none: { de: 'kein Schnitt', zh: '没有截面', en: 'no section' },
    tri: { de: 'Dreieck', zh: '三角形', en: 'triangle' },
    'tri-eq': { de: 'gleichseitiges Dreieck', zh: '等边三角形', en: 'equilateral triangle' },
    square: { de: 'Quadrat', zh: '正方形', en: 'square' },
    rect: { de: 'Rechteck', zh: '长方形', en: 'rectangle' },
    rhombus: { de: 'Raute', zh: '菱形', en: 'rhombus' },
    para: { de: 'Parallelogramm', zh: '平行四边形', en: 'parallelogram' },
    trap: { de: 'Trapez', zh: '梯形', en: 'trapezium' },
    pent: { de: 'Fünfeck', zh: '五边形', en: 'pentagon' },
    hex: { de: 'Sechseck', zh: '六边形', en: 'hexagon' },
    'hex-reg': { de: 'regelmäßiges Sechseck', zh: '正六边形', en: 'regular hexagon' }
  },
  info: { de: 'Schnittfläche: {name} ({n} Ecken)', zh: '截面：{name}（{n} 个顶点）', en: 'Cross-section: {name} ({n} corners)' },
  hidden: { de: 'Schnittfläche: ?', zh: '截面：?', en: 'Cross-section: ?' },
  schem: { de: 'Die Schnittfläche in ihrer wahren Form', zh: '截面的实际形状', en: 'The cross-section in true shape' }
};
const D2R = Math.PI / 180;

export function normal(dir, theta, phi) {
  if (dir === 'flat') return [0, 1, 0];
  if (dir === 'edge') return [Math.SQRT1_2, Math.SQRT1_2, 0];
  if (dir === 'corner') { const k = 1 / Math.sqrt(3); return [k, k, k]; }
  const t = theta * D2R, p = phi * D2R;
  return [Math.sin(t) * Math.cos(p), Math.cos(t), Math.sin(t) * Math.sin(p)];
}
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(a[0], a[1], a[2]);
/** section polygon of the cube [−½, ½]³ with n·x = d, corners in order; plus a 2D basis (e1, e2) of the plane */
export function section(n, d) {
  const V = []; for (let i = 0; i < 8; i++) V.push([(i & 1) - 0.5, (i >> 1 & 1) - 0.5, (i >> 2 & 1) - 0.5]);
  const pts = [];
  for (let a = 0; a < 8; a++) for (let k = 0; k < 3; k++) {
    const b = a | (1 << k); if (b === a) continue;
    const fa = dot(V[a], n) - d, fb = dot(V[b], n) - d;
    if ((fa < 0) !== (fb < 0) || Math.abs(fa) < 1e-9) { const t = Math.abs(fa - fb) < 1e-12 ? 0 : fa / (fa - fb); pts.push(V[a].map((x, i) => x + (V[b][i] - x) * t)); }
  }
  const P = [];
  pts.forEach(p => { if (!P.some(q => len([p[0] - q[0], p[1] - q[1], p[2] - q[2]]) < 1e-4)) P.push(p); });
  const e1 = (() => { const u = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], c = cross(n, u), l = len(c); return c.map(x => x / l); })();
  const e2 = cross(n, e1);
  if (P.length < 3) return { P, e1, e2 };
  const c = P.reduce((s, p) => s.map((x, i) => x + p[i] / P.length), [0, 0, 0]);
  const ang = p => { const v = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; return Math.atan2(dot(v, e2), dot(v, e1)); };
  P.sort((p, q) => ang(p) - ang(q));
  return { P, e1, e2 };
}
export function classify(P) {
  const n = P.length; if (n < 3) return 'none';
  const S = P.map((p, i) => { const q = P[(i + 1) % n]; return q.map((x, k) => x - p[k]); });
  const L = S.map(len);
  const eq = L.every(l => Math.abs(l - L[0]) < 2e-3);
  const par = (a, b) => len(cross(a, b)) < 1e-3 * len(a) * len(b) + 1e-7;
  if (n === 3) return eq ? 'tri-eq' : 'tri';
  if (n === 4) {
    const p1 = par(S[0], S[2]), p2 = par(S[1], S[3]), right = Math.abs(dot(S[0], S[1])) < 1e-3 * L[0] * L[1] + 1e-7;
    if (p1 && p2) return right ? (eq ? 'square' : 'rect') : (eq ? 'rhombus' : 'para');
    return 'trap'; // a quadrilateral section always has a pair of parallel sides (two of its four faces are opposite)
  }
  if (n === 5) return 'pent';
  const A = S.map((s, i) => dot(s, S[(i + 1) % 6]) / L[i] / L[(i + 1) % 6]);
  return eq && A.every(a => Math.abs(a - A[0]) < 2e-3) ? 'hex-reg' : 'hex';
}

function makeFlat(init) {
  const st = Object.assign({ dir: 'flat', theta: 40, phi: 25, s: 0, hide: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  st.res = { P: [], shape: 'none' };
  function compute() {
    const n = normal(st.dir, st.theta, st.phi), dm = 0.5 * (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]));
    const sec = section(n, st.s * dm);
    st.res = { n, d: st.s * dm, P: sec.P, e1: sec.e1, e2: sec.e2, shape: classify(sec.P) };
    if (!st.hide && st.res.shape !== 'none') { see(st.res.shape); see(st.dir + ':' + st.res.shape); }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'cut-svg');
    stage.append(svg);
    ctl.dir = Controls.segmented({ label: () => T(STR.dir), value: st.dir, options: ['flat', 'edge', 'corner', 'free'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('dir')) { ctl.dir.set(st.dir); return; } st.dir = v; update(); } });
    ctl.dir.el.classList.add('ctl-wrap');
    ctl.theta = Controls.slider({ label: () => T(STR.theta), min: 0, max: 90, step: 1, value: st.theta, format: v => v + '°', onChange: v => { if (locked('theta')) return; st.theta = v; update(); } });
    ctl.phi = Controls.slider({ label: () => T(STR.phi), min: 0, max: 90, step: 1, value: st.phi, format: v => v + '°', onChange: v => { if (locked('phi')) return; st.phi = v; update(); } });
    ctl.s = Controls.slider({ label: () => T(STR.s), min: -0.98, max: 0.98, step: 0.02, value: st.s, format: v => (v > 0 ? '+' : '') + Math.round(v * 100) + ' %', onChange: v => { if (locked('s')) return; st.s = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.dir.el, el('div', { class: 'lens-ctl' }, ctl.theta.el, ctl.phi.el, ctl.s.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 190');
    const { P, e1, e2, shape } = st.res;
    if (st.hide || P.length < 3) { s.txt(170, 100, '?', 40, 'middle', 'var(--muted)', 700); return; }
    const q = P.map(p => [dot(p, e1), dot(p, e2)]);
    const xs = q.map(v => v[0]), ys = q.map(v => v[1]);
    const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys), k = Math.min(240 / Math.max(w, 1e-3), 140 / Math.max(h, 1e-3), 170);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    const X = v => 170 + (v[0] - cx) * k, Y = v => 100 - (v[1] - cy) * k;
    s.el('polygon', { points: q.map(v => `${X(v).toFixed(1)},${Y(v).toFixed(1)}`).join(' '), style: 'fill:rgba(217,130,43,.28);stroke:#d9822b;stroke-width:2.5;stroke-linejoin:round' });
    q.forEach(v => s.el('circle', { cx: X(v), cy: Y(v), r: 3.5, style: 'fill:#b4561c' }));
    s.txt(170, 20, T(STR.names[shape]), 13, 'middle', '#b4561c', 700);
  }
  function update() {
    compute();
    const free = st.dir === 'free';
    ctl.dir.set(st.dir); ctl.dir.disable(locked('dir'));
    ctl.theta.set(st.theta); ctl.theta.disable(locked('theta')); ctl.theta.el.style.display = free ? '' : 'none';
    ctl.phi.set(st.phi); ctl.phi.disable(locked('phi')); ctl.phi.el.style.display = free ? '' : 'none';
    ctl.s.set(st.s); ctl.s.disable(locked('s'));
    readout.textContent = st.hide ? T(STR.hidden) : T(STR.info).replace('{name}', T(STR.names[st.res.shape])).replace('{n}', st.res.P.length);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['dir', 'theta', 'phi', 's'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const A = 0.5, CY = 0.4; // edge length in the scene, centre height

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(1.0, 1.05, 1.35), target: V3(0, 0.38, 0), fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const W = p => V3(p[0] * A, CY + p[1] * A, p[2] * A);
  const box = new THREE.BoxGeometry(A, A, A);
  const cube = new THREE.Mesh(box, new THREE.MeshStandardMaterial({ color: 0xbcd3e6, roughness: 0.4, transparent: true, opacity: 0.22, depthWrite: false }));
  cube.position.y = CY; scene.add(cube);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(box), new THREE.LineBasicMaterial({ color: 0x24302c }));
  edges.position.y = CY; scene.add(edges);
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(A * 2, A * 2), new THREE.MeshStandardMaterial({ color: 0x6fa0cf, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
  scene.add(plane);
  const secMat = new THREE.MeshStandardMaterial({ color: 0xe08a35, roughness: 0.5, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 });
  const sec = new THREE.Mesh(new THREE.BufferGeometry(), secMat); scene.add(sec);
  const rim = new THREE.LineLoop(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x8a3d10 })); scene.add(rim);
  const dots = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 8), new THREE.MeshStandardMaterial({ color: 0x8a3d10 })); scene.add(m); dots.push(m); }
  let key = '';
  function sync() {
    const st = flat.state, r = st.res, k = [st.dir, st.theta, st.phi, st.s, st.hide].join('|');
    if (k === key) return; key = k;
    const n = V3(...r.n);
    plane.visible = !st.hide;
    plane.position.copy(W(r.n.map(x => x * r.d)));
    plane.quaternion.setFromUnitVectors(V3(0, 0, 1), n);
    const ok = !st.hide && r.P.length >= 3;
    sec.visible = rim.visible = ok;
    dots.forEach((d, i) => { d.visible = ok && i < r.P.length; if (d.visible) d.position.copy(W(r.P[i])); });
    if (ok) {
      const pts = r.P.map(W), pos = [];
      for (let i = 1; i < pts.length - 1; i++) [pts[0], pts[i], pts[i + 1]].forEach(p => pos.push(p.x, p.y, p.z));
      sec.geometry.dispose(); sec.geometry = new THREE.BufferGeometry(); sec.geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); sec.geometry.computeVertexNormals();
      rim.geometry.dispose(); rim.geometry = new THREE.BufferGeometry().setFromPoints(pts);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.cut3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
