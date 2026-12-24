/* Analysis – Rotationskörper / 旋转体 / Solids of revolution (ES module).
   The area under f on [0; 4] stands upright on an axis between two posts. "Drehen" turns it once around the x-axis; it
   sweeps out a solid. Three curves: f(x) = x/2 (cone), f(x) = √x (paraboloid), f(x) = 2 (cylinder) – all with r = 2,
   h = 4. The disc switch cuts the solid into n discs of thickness Δx = 4/n with radius f(left end):
   V ≈ Σ π · f(xᵢ)² · Δx → V = π ∫₀⁴ f(x)² dx (cone 16π/3, paraboloid 8π, cylinder 16π).
   apply(cfg) keys: shape ('kegel' / 'para' / 'zyl'), turned (bool: start fully turned), discs (bool), n (4, 8, 16, 32),
   reset (clears seen), locked ('shape', 'turn', 'discs', 'n')
   seen: 'rot:<shape>' (a full turn done), 'n:<shape>:<n>' (discs shown on the full solid)
   Registers window.Sims.lathe3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  shape: { de: 'Randkurve', zh: '边界曲线', en: 'Edge curve' },
  turn: { de: '▶ Um die x-Achse drehen', zh: '▶ 绕 x 轴旋转', en: '▶ Turn around the x-axis' },
  back: { de: 'Zurückdrehen', zh: '转回去', en: 'Turn back' },
  discs: { de: 'In Scheiben schneiden', zh: '切成圆片', en: 'Cut into discs' },
  n: { de: 'Anzahl der Scheiben n', zh: '圆片数 n', en: 'Number of discs n' },
  info: { de: '{f} · r = 2 · h = 4 · V = π · ∫₀⁴ f(x)² dx = {v}', zh: '{f} · r = 2 · h = 4 · V = π · ∫₀⁴ f(x)² dx = {v}', en: '{f} · r = 2 · h = 4 · V = π · ∫₀⁴ f(x)² dx = {v}' },
  infoD: { de: ' · {n} Scheiben: V ≈ {s}', zh: ' · {n} 个圆片：V ≈ {s}', en: ' · {n} discs: V ≈ {s}' },
  turnFirst: { de: '{f} · erst drehen, dann entsteht der Körper', zh: '{f} · 先旋转，立体才会出现', en: '{f} · turn it first to make the solid' },
  xAx: { de: 'x', zh: 'x', en: 'x' },
  schem: { de: 'Schnitt durch den Körper entlang der Achse', zh: '沿轴线的截面', en: 'Section through the solid along the axis' }
};
export const SHAPES = {
  kegel: { f: x => x / 2, tex: 'f(x) = x/2', exact: 16 * Math.PI / 3 },
  para: { f: x => Math.sqrt(x), tex: 'f(x) = √x', exact: 8 * Math.PI },
  zyl: { f: () => 2, tex: 'f(x) = 2', exact: 16 * Math.PI }
};
const NAME = {
  kegel: { de: 'Kegel', zh: '圆锥', en: 'Cone' },
  para: { de: 'Paraboloid', zh: '抛物面体', en: 'Paraboloid' },
  zyl: { de: 'Zylinder', zh: '圆柱', en: 'Cylinder' }
};
const L = 4;
export const discSum = (shape, n) => { const f = SHAPES[shape].f, h = L / n; let s = 0; for (let i = 0; i < n; i++) s += Math.PI * f(i * h) ** 2 * h; return s; };
const fmt = (x, d = 2) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ shape: 'kegel', phi: 0, discs: false, n: 4, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout, btnTurn;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 'phi', 150, () => update());
  const full = () => st.phi >= 360;
  function compute() {
    if (full()) { see('rot:' + st.shape); if (st.discs) see('n:' + st.shape + ':' + st.n); }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'lathe-svg');
    stage.append(svg);
    ctl.shape = Controls.segmented({ label: () => T(STR.shape), value: st.shape, options: Object.keys(SHAPES).map(k => ({ value: k, label: () => T(NAME[k]) })), onChange: v => { if (locked('shape') || st.target != null) { ctl.shape.set(st.shape); return; } st.shape = v; st.phi = 0; update(); } });
    btnTurn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('turn') || st.target != null) return; anim(full() ? 0 : 360); update(); } });
    ctl.discs = Controls.toggle({ label: () => T(STR.discs), value: st.discs, onChange: v => { if (locked('discs')) { ctl.discs.set(st.discs); return; } st.discs = v; update(); } });
    ctl.n = Controls.segmented({ label: () => T(STR.n), value: String(st.n), options: [4, 8, 16, 32].map(v => ({ value: String(v), label: () => String(v) })), onChange: v => { if (locked('n')) { ctl.n.set(String(st.n)); return; } st.n = +v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.shape.el, el('div', { class: 'lens-ctl' }, btnTurn, ctl.discs.el), ctl.n.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 40, W = 270, YC = 90, R = 34, X = x => X0 + x / L * W, Y = y => YC - y * R;
    for (let y = -2; y <= 2; y++) { s.el('line', { x1: X0, y1: Y(y), x2: X(L), y2: Y(y), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(y) + 4, String(y).replace('-', '−'), 10, 'end', 'var(--muted)', 500); }
    for (let x = 1; x <= L; x++) { s.el('line', { x1: X(x), y1: Y(2.3), x2: X(x), y2: Y(-2.3), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X(x) - 4, YC + 13, String(x), 10, 'end', 'var(--muted)', 500); }
    const f = SHAPES[st.shape].f, top = [], bot = [];
    for (let i = 0; i <= 80; i++) { const x = L * i / 80; top.push(X(x).toFixed(1) + ',' + Y(f(x)).toFixed(1)); bot.unshift(X(x).toFixed(1) + ',' + Y(-f(x)).toFixed(1)); }
    const turned = full();
    s.el('polygon', { points: top.concat([X(L) + ',' + YC, X0 + ',' + YC]).join(' '), style: 'fill:#a0436e;fill-opacity:.35' });
    if (turned) s.el('polygon', { points: [X0 + ',' + YC, X(L) + ',' + YC].concat(bot).join(' '), style: 'fill:#a0436e;fill-opacity:.15' });
    if (st.discs && turned) {
      const h = L / st.n;
      for (let i = 0; i < st.n; i++) { const r = f(i * h); if (r > 0) s.el('rect', { x: X(i * h), y: Y(r), width: X(h) - X0, height: 2 * r * R, style: 'fill:#b8862b;fill-opacity:.55;stroke:#8a5a1f;stroke-width:' + (st.n > 16 ? 0.4 : 0.8) }); }
    }
    s.el('polyline', { points: top.join(' '), style: 'fill:none;stroke:#a0436e;stroke-width:2.2' });
    if (turned) s.el('polyline', { points: bot.join(' '), style: 'fill:none;stroke:#a0436e;stroke-width:1.4;stroke-dasharray:4 3' });
    s.el('line', { x1: X0 - 4, y1: YC, x2: X(L) + 18, y2: YC, style: 'stroke:var(--text);stroke-width:1.2;stroke-dasharray:8 3 2 3' });
    s.txt(X(L) + 20, YC + 4, T(STR.xAx), 11, 'start', 'var(--muted)', 600);
    s.txt(X(2.6), Y(f(2.6)) - 7, 'f', 12, 'middle', '#a0436e', 700);
  }
  function update() {
    compute();
    const busy = st.target != null, sh = SHAPES[st.shape];
    ctl.shape.set(st.shape); ctl.shape.disable(locked('shape') || busy);
    ctl.discs.set(st.discs); ctl.discs.disable(locked('discs'));
    ctl.n.set(String(st.n)); ctl.n.disable(locked('n') || !st.discs);
    btnTurn.textContent = full() ? T(STR.back) : T(STR.turn);
    btnTurn.disabled = locked('turn') || busy;
    if (!full()) readout.textContent = T(STR.turnFirst).replace('{f}', sh.tex);
    else readout.textContent = T(STR.info).replace('{f}', sh.tex).replace('{v}', fmt(sh.exact)) + (st.discs ? T(STR.infoD).replace('{n}', st.n).replace('{s}', fmt(discSum(st.shape, st.n))) : '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('shape' in cfg) st.shape = cfg.shape;
      if ('turned' in cfg) st.phi = cfg.turned ? 360 : 0;
      st.target = null;
      if ('discs' in cfg) st.discs = !!cfg.discs;
      if ('n' in cfg) st.n = cfg.n;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.phi = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const K = 0.15, AX = -0.3, AY = 0.36; // scene units per unit, start of the solid, height of the axis

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.1, 0.72, 1.72), target: V3(0.01, 0.3, 0), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa4ab, roughness: 0.3, metalness: 0.7 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 });
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, (L + 1.2) * K, 12), steel);
  axis.rotation.z = Math.PI / 2; axis.position.set(AX + L / 2 * K, AY, 0); scene.add(axis);
  [AX - 0.55 * K, AX + (L + 0.55) * K].forEach(x => {
    const post = new THREE.Mesh(new RoundedBoxGeometry(0.03, AY + 0.01, 0.05, 2, 0.006), wood); post.position.set(x, (AY + 0.01) / 2, 0); post.castShadow = true; scene.add(post);
    const ft = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.016, 0.16, 2, 0.005), wood); ft.position.set(x, 0.008, 0); ft.castShadow = ft.receiveShadow = true; scene.add(ft);
  });
  const skin = new THREE.MeshStandardMaterial({ color: 0xc06a92, roughness: 0.45, side: THREE.DoubleSide, transparent: true, opacity: 1 });
  const sheetMat = new THREE.MeshStandardMaterial({ color: 0xa0436e, roughness: 0.5, side: THREE.DoubleSide });
  const holder = new THREE.Group(); holder.position.set(AX, AY, 0); scene.add(holder);
  let solid = null, sheet = null, curShape = '';
  const pivot = new THREE.Group(); holder.add(pivot); // the sheet turns about the x-axis
  const discG = new THREE.CylinderGeometry(1, 1, 1, 48); discG.rotateZ(Math.PI / 2);
  const discMat = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.4, metalness: 0.2 });
  const discs = new THREE.InstancedMesh(discG, discMat, 32); discs.castShadow = true; discs.frustumCulled = false; holder.add(discs);
  const mark = new THREE.Object3D(); mark.position.set(AX + L / 2 * K, AY + 2 * K + 0.09, 0); scene.add(mark);
  const lab = bench.label(mark, { offset: V3(0, 0, 0), className: 'is-big' });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = V3(0, 0, 0), sc = V3(1, 1, 1);
  let key = '';
  function sync() {
    const st = flat.state, sh = SHAPES[st.shape], k2 = [st.shape, st.phi, st.discs, st.n, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    if (curShape !== st.shape) {
      curShape = st.shape;
      if (sheet) { sheet.geometry.dispose(); pivot.remove(sheet); }
      const shp = new THREE.Shape(); shp.moveTo(0, 0);
      for (let i = 0; i <= 60; i++) { const x = L * i / 60; shp.lineTo(x * K, sh.f(x) * K); }
      shp.lineTo(L * K, 0); shp.closePath();
      sheet = new THREE.Mesh(new THREE.ShapeGeometry(shp), sheetMat); sheet.castShadow = true; pivot.add(sheet);
    }
    const ang = st.phi * Math.PI / 180;
    pivot.rotation.x = ang;
    if (solid) { solid.geometry.dispose(); holder.remove(solid); solid = null; }
    if (ang > 0.01) {
      const pts = [new THREE.Vector2(0, 0)];
      for (let i = 0; i <= 60; i++) { const x = L * i / 60; pts.push(new THREE.Vector2(Math.max(1e-4, sh.f(x) * K), x * K)); }
      pts.push(new THREE.Vector2(0, L * K));
      solid = new THREE.Mesh(new THREE.LatheGeometry(pts, 72, 1.5 * Math.PI, Math.min(ang, 2 * Math.PI)), skin);
      solid.rotation.z = -Math.PI / 2; solid.castShadow = true; holder.add(solid);
    }
    const showDiscs = st.discs && st.phi >= 360;
    skin.opacity = showDiscs ? 0.22 : 1; skin.depthWrite = !showDiscs; sheet.visible = !showDiscs;
    const h = L / st.n;
    for (let i = 0; i < 32; i++) {
      const r = i < st.n && showDiscs ? sh.f(i * h) : 0;
      if (r <= 0) { m4.makeScale(0, 0, 0); discs.setMatrixAt(i, m4); continue; }
      pos.set((i + 0.5) * h * K, 0, 0); sc.set(h * K * (st.n > 16 ? 0.96 : 0.9), r * K, r * K); m4.compose(pos, q, sc); discs.setMatrixAt(i, m4);
    }
    discs.instanceMatrix.needsUpdate = true;
    lab.text = T(NAME[st.shape]) + (st.phi >= 360 ? ' · V = ' + fmt(sh.exact) : ''); lab.show(true);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.lathe3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
