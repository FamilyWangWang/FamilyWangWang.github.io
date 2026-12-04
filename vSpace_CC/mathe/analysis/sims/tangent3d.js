/* Analysis – Von der Sekante zur Tangente / 从割线到切线 / From secant to tangent (ES module).
   A wooden profile board has the hill f(x) = x² · (6 − x) / 8 (0 ≤ x ≤ 6, top at x = 4) as its upper edge; a toy cart
   stands on it at P. Two pins P and Q (Q = P + h) carry a secant rod; the slope triangle shows Δx and Δy. As h shrinks
   the secant turns into the tangent at P, its slope into the derivative f′(x₀) = (12x₀ − 3x₀²) / 8.
   In tangent mode the secant is hidden, the tangent rod is shown and every visited x₀ leaves a dot (x₀ | f′(x₀)) in
   the graph – the derivative grows point by point.
   apply(cfg) keys: x (0…5 in steps of 0.5), hi (index into HS), tan (bool), reset (clears seen and the dots), locked
   ('x', 'h', 'tan')
   seen: 'h:<x>:<h>' (secant shown), 'x:<x>' (tangent shown at x), 'tan'
   Registers window.Sims.tangent3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  x: { de: 'Stelle x₀ (Punkt P)', zh: '位置 x₀（点 P）', en: 'Position x₀ (point P)' },
  h: { de: 'Abstand h von P zu Q', zh: 'P 到 Q 的距离 h', en: 'Distance h from P to Q' },
  tan: { de: 'Tangente statt Sekante', zh: '显示切线（代替割线）', en: 'Tangent instead of secant' },
  sec: { de: 'P({px} | {py}) · Q({qx} | {qy}) · m = Δy / Δx = {dy} / {dx} = {m}', zh: 'P({px} | {py}) · Q({qx} | {qy}) · m = Δy / Δx = {dy} / {dx} = {m}', en: 'P({px} | {py}) · Q({qx} | {qy}) · m = Δy / Δx = {dy} / {dx} = {m}' },
  tanInfo: { de: 'P({px} | {py}) · Steigung der Tangente f′({px}) = {m}', zh: 'P({px} | {py}) · 切线斜率 f′({px}) = {m}', en: 'P({px} | {py}) · slope of the tangent f′({px}) = {m}' },
  xAx: { de: 'x', zh: 'x', en: 'x' },
  schem: { de: 'Der Hügel und seine Steigung', zh: '山坡和它的斜率', en: 'The hill and its slope' }
};
export const HS = [2, 1, 0.5, 0.2, 0.1, 0.05, 0.01];
export const f = x => x * x * (6 - x) / 8;
export const df = x => (12 * x - 3 * x * x) / 8;
const XMAX = 6;
const fmt = (x, d) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('-', '−'); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const nice = x => fmt(x, Number.isInteger(x) ? 0 : Number.isInteger(x * 10) ? 1 : 2);
/** Q lies right of P unless that leaves the hill – then left (h negative). */
export const qOf = (x, h) => (x + h <= XMAX ? x + h : x - h);

function makeFlat(init) {
  const st = Object.assign({ x: 1, hi: 2, tan: false, trace: [], seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    if (st.tan) { see('tan'); see('x:' + st.x); if (!st.trace.includes(st.x)) st.trace.push(st.x); }
    else see('h:' + st.x + ':' + HS[st.hi]);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'tangent-svg');
    stage.append(svg);
    ctl.x = Controls.slider({ label: () => T(STR.x), min: 0, max: 5, step: 0.5, value: st.x, format: v => nice(v), onChange: v => { if (locked('x')) { ctl.x.set(st.x); return; } st.x = v; update(); } });
    ctl.h = Controls.slider({ label: () => T(STR.h), min: 0, max: HS.length - 1, step: 1, value: st.hi, format: i => 'h = ' + nice(HS[i]), onChange: v => { if (locked('h')) { ctl.h.set(st.hi); return; } st.hi = v; update(); } });
    ctl.tan = Controls.toggle({ label: () => T(STR.tan), value: st.tan, onChange: v => { if (locked('tan')) { ctl.tan.set(st.tan); return; } st.tan = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(el('div', { class: 'lens-ctl' }, ctl.x.el, ctl.h.el), ctl.tan.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 30, W = 296, YT = 10, YB = 164, YMIN = -2, YMAX = 4;
    const X = x => X0 + x / XMAX * W, Y = y => YB - (y - YMIN) / (YMAX - YMIN) * (YB - YT);
    for (let y = YMIN; y <= YMAX; y++) { s.el('line', { x1: X0, y1: Y(y), x2: X0 + W, y2: Y(y), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(y) + 4, fmt(y, 0), 10, 'end', 'var(--muted)', 500); }
    for (let x = 0; x <= XMAX; x++) { s.el('line', { x1: X(x), y1: YT, x2: X(x), y2: YB, style: 'stroke:var(--line);stroke-width:.6' }); if (x) s.txt(X(x), Y(0) + 13, String(x), 10, 'middle', 'var(--muted)', 500); }
    s.el('line', { x1: X0, y1: Y(0), x2: X0 + W, y2: Y(0), style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: YB, x2: X0, y2: YT, style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W - 10, Y(0) - 5, T(STR.xAx), 10, 'end', 'var(--muted)', 600);
    const P = []; for (let i = 0; i <= 90; i++) { const x = XMAX * i / 90; P.push(X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1)); }
    s.el('polyline', { points: P.join(' '), style: 'fill:none;stroke:#8a5a33;stroke-width:2.4' });
    s.txt(X(5.2) + 7, Y(f(5.2)), 'f', 12, 'start', '#8a5a33', 700);
    const clipLine = (x, y, m, color, w, dash) => {
      const a = Math.max(0, x - 1.6), b = Math.min(XMAX, x + 1.6);
      s.el('line', { x1: X(a), y1: Y(y + m * (a - x)), x2: X(b), y2: Y(y + m * (b - x)), style: `stroke:${color};stroke-width:${w}` + (dash ? ';stroke-dasharray:' + dash : '') });
    };
    const px = st.x, py = f(px);
    if (st.trace.length) {
      st.trace.slice().sort((a, b) => a - b).forEach(x => s.el('circle', { cx: X(x), cy: Y(df(x)), r: 3.2, style: 'fill:#2e8a6e' }));
      const last = Math.max(...st.trace); s.txt(X(last) + 6, Y(df(last)) + 4, 'f′', 11, 'start', '#2e8a6e', 700);
    }
    if (st.tan) clipLine(px, py, df(px), '#2e8a6e', 2.2);
    else {
      const qx = qOf(px, HS[st.hi]), qy = f(qx), m = (qy - py) / (qx - px);
      clipLine(px, py, m, '#2f6fae', 2);
      s.el('polyline', { points: [X(px), Y(py), X(qx), Y(py), X(qx), Y(qy)].join(','), style: 'fill:none;stroke:#c4502f;stroke-width:1.2;stroke-dasharray:3 2' });
      s.el('circle', { cx: X(qx), cy: Y(qy), r: 3.5, style: 'fill:#2f6fae' });
      s.txt(X(qx) + 6, Y(qy) - 4, 'Q', 11, 'start', '#2f6fae', 700);
    }
    s.el('circle', { cx: X(px), cy: Y(py), r: 3.8, style: 'fill:#c44832' });
    s.txt(X(px) - 6, Y(py) - 5, 'P', 11, 'end', '#c44832', 700);
  }
  function update() {
    compute();
    ctl.x.set(st.x); ctl.x.disable(locked('x'));
    ctl.h.set(st.hi); ctl.h.disable(locked('h') || st.tan);
    ctl.tan.set(st.tan); ctl.tan.disable(locked('tan'));
    const px = st.x, py = f(px);
    if (st.tan) readout.textContent = T(STR.tanInfo).replaceAll('{px}', nice(px)).replace('{py}', fmt(py, 2)).replace('{m}', fmt(df(px), 3));
    else {
      const qx = qOf(px, HS[st.hi]), qy = f(qx);
      readout.textContent = T(STR.sec).replace('{px}', nice(px)).replace('{py}', fmt(py, 2)).replace('{qx}', nice(qx)).replace('{qy}', fmt(qy, 2))
        .replace('{dy}', fmt(qy - py, 4)).replace('{dx}', nice(qx - px)).replace('{m}', fmt((qy - py) / (qx - px), 3));
    }
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.trace = []; }
      if ('x' in cfg) st.x = cfg.x;
      if ('hi' in cfg) st.hi = cfg.hi;
      if ('tan' in cfg) st.tan = !!cfg.tan;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const K = 0.15, BX = -0.45, ZF = 0.07; // scene units per unit, left end of the board, z of the pins in front
const at = (x, y, z = ZF) => V3(BX + x * K, y * K, z);

function rod(color, r) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 10), new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.4 }));
  m.castShadow = true;
  m.place = (a, b) => { const d = b.clone().sub(a); m.position.copy(a).addScaledVector(d, 0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  return m;
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.02, 0.5, 1.75), target: V3(0.02, 0.28, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  // profile board: the area under f, extruded; a 1 × 1 grid on its faces
  const cell = makeCanvasTexture(128, 128, (g, w) => { g.fillStyle = '#b07a48'; g.fillRect(0, 0, w, w); g.strokeStyle = 'rgba(60,35,15,.5)'; g.lineWidth = 3; g.strokeRect(0, 0, w, w); });
  cell.wrapS = cell.wrapT = THREE.RepeatWrapping;
  const shape = new THREE.Shape(); shape.moveTo(0, 0);
  for (let i = 0; i <= 120; i++) { const x = XMAX * i / 120; shape.lineTo(x, f(x)); }
  shape.lineTo(XMAX, 0); shape.closePath();
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.8, bevelEnabled: false, curveSegments: 1 }), new THREE.MeshStandardMaterial({ map: cell, roughness: 0.7 }));
  board.scale.set(K, K, K); board.position.set(BX, 0.002, -0.4 * K); board.castShadow = board.receiveShadow = true; scene.add(board);
  const edgePts = []; for (let i = 0; i <= 120; i++) { const x = XMAX * i / 120; edgePts.push(at(x, f(x), 0.4 * K + 0.001)); }
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts), 240, 0.003, 6), new THREE.MeshStandardMaterial({ color: 0x5a3417, roughness: 0.5 })));
  // pins P and Q, secant, slope triangle, tangent
  const pinP = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc44832, roughness: 0.3 })); scene.add(pinP);
  const pinQ = new THREE.Mesh(new THREE.SphereGeometry(0.012, 16, 12), new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.3 })); scene.add(pinQ);
  const sec = rod(0x2f6fae, 0.004), tan = rod(0x2e8a6e, 0.005), dxR = rod(0xc4502f, 0.0025), dyR = rod(0xc4502f, 0.0025);
  scene.add(sec, tan, dxR, dyR);
  // toy cart standing on the hill at P, tilted with the tangent
  const cart = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.028, 0.05, 2, 0.006), new THREE.MeshStandardMaterial({ color: 0xc44832, roughness: 0.45 }));
  body.position.y = 0.03; body.castShadow = true; cart.add(body);
  const wheelG = new THREE.CylinderGeometry(0.011, 0.011, 0.008, 18), wheelM = new THREE.MeshStandardMaterial({ color: 0x26323a, roughness: 0.6 });
  [[-0.025, 0.028], [0.025, 0.028], [-0.025, -0.028], [0.025, -0.028]].forEach(([x, z]) => { const w = new THREE.Mesh(wheelG, wheelM); w.rotation.x = Math.PI / 2; w.position.set(x, 0.011, z); cart.add(w); });
  scene.add(cart);
  const labP = bench.label(pinP, { offset: V3(-0.03, 0.035, 0) });
  const labQ = bench.label(pinQ, { offset: V3(0.03, 0.035, 0) });
  const labDx = bench.label(V3(), { offset: V3(0, -0.03, 0) });
  const labDy = bench.label(V3(), { offset: V3(0.045, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.x, st.hi, st.tan, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const px = st.x, py = f(px), P = at(px, py);
    pinP.position.copy(P); labP.text = 'P'; labP.show(true);
    const ang = Math.atan(df(px));
    cart.position.set(BX + px * K, py * K, 0); cart.rotation.set(0, 0, ang);
    const span = (x, y, m, L) => { const d = V3(1, m, 0).normalize().multiplyScalar(L); return [P.clone().sub(d), P.clone().add(d)]; };
    tan.visible = st.tan;
    [sec, dxR, dyR, pinQ].forEach(o => { o.visible = !st.tan; });
    labQ.show(!st.tan); labDx.show(!st.tan); labDy.show(!st.tan);
    if (st.tan) { const [a, b] = span(px, py, df(px), 0.2); tan.place(a, b); return; }
    const qx = qOf(px, HS[st.hi]), qy = f(qx), Q = at(qx, qy), m = (qy - py) / (qx - px);
    pinQ.position.copy(Q); labQ.text = 'Q';
    const ext = Math.abs(qx - px) * K / 2 + 0.12, mid = P.clone().add(Q).multiplyScalar(0.5), d = V3(1, m, 0).normalize().multiplyScalar(ext);
    sec.place(mid.clone().sub(d), mid.clone().add(d));
    const C = at(qx, py);
    if (Math.abs(qx - px) * K > 0.004) { dxR.visible = true; dxR.place(P, C); } else dxR.visible = false;
    if (Math.abs(qy - py) * K > 0.004) { dyR.visible = true; dyR.place(C, Q); } else dyR.visible = false;
    labDx.retarget(P.clone().add(C).multiplyScalar(0.5)); labDx.text = 'Δx';
    labDy.retarget(C.clone().add(Q).multiplyScalar(0.5)); labDy.text = 'Δy';
    const big = Math.abs(qx - px) >= 0.5; labDx.show(big); labDy.show(big);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.tangent3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
