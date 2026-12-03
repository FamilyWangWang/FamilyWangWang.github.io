/* Mathematische Intuition – die vierte Dimension / 第四维 / the fourth dimension (ES module).
   'build': the dimension ladder. A d-cube is made by moving a (d−1)-cube in a new direction (sweep s 0 → 1) and joining
            each corner to its copy. Directions 1–3 are x, y, z; the 4th cannot be drawn, so – as in a perspective drawing –
            the copy is drawn smaller inside (scale 1 − 0.45·w): the familiar "cube in a cube" shadow of the hypercube.
   'turn' : the hypercube {±1}⁴ rotated in the x–w plane by α and projected with perspective k = D / (D − w), D = 3.
            At α = 180° the inner and the outer cube have swapped places.
   'net'  : the net of the hypercube: 8 cubes (a column of 4, four more around the third one).
   apply(cfg) keys: mode, d (0…4), dmax (highest dimension the stepper allows), s (0 / 1, jumps), alpha (degrees), t (net 0 / 1), reset, locked
   seen: 'built-1' … 'built-4' (sweep finished in that dimension), 'turned' (|α| ≥ 170°), 'net'
   Registers window.Sims.hyper3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from './wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Ansicht', zh: '视图', en: 'View' },
  build: { de: 'Aufbauen', zh: '搭建', en: 'Build up' },
  turn: { de: 'Im 4D drehen', zh: '在四维中旋转', en: 'Turn in 4D' },
  net: { de: 'Netz', zh: '展开图', en: 'Net' },
  d: { de: 'Dimension', zh: '维数', en: 'Dimension' },
  sweep: { de: '▶ Verschieben und verbinden', zh: '▶ 平移并连接', en: '▶ Move and connect' },
  again: { de: '↺ Noch einmal', zh: '↺ 再来一次', en: '↺ Again' },
  alpha: { de: 'Drehwinkel in der x-w-Ebene', zh: 'x-w 平面内的旋转角', en: 'Rotation angle in the x-w plane' },
  unfold: { de: '▶ Netz ausbreiten', zh: '▶ 摊开展开图', en: '▶ Spread out the net' },
  fold: { de: '◀ Zusammenschieben', zh: '◀ 收拢', en: '◀ Push together' },
  names: [{ de: 'Punkt', zh: '点', en: 'point' }, { de: 'Strecke', zh: '线段', en: 'segment' }, { de: 'Quadrat', zh: '正方形', en: 'square' },
          { de: 'Würfel', zh: '正方体', en: 'cube' }, { de: 'Hyperwürfel', zh: '超立方体', en: 'hypercube' }],
  head: [{ de: 'Ecken', zh: '顶点', en: 'vertices' }, { de: 'Kanten', zh: '棱', en: 'edges' }, { de: 'Quadrate', zh: '正方形', en: 'squares' }, { de: 'Würfel', zh: '正方体', en: 'cubes' }],
  info: { de: '{name}: {V} Ecken, {E} Kanten', zh: '{name}：{V} 个顶点，{E} 条棱', en: '{name}: {V} vertices, {E} edges' },
  turnInfo: { de: 'α = {a}° · blau: Würfel bei w = +1, orange: Würfel bei w = −1', zh: 'α = {a}° · 蓝色：w = +1 处的正方体，橙色：w = −1 处的正方体', en: 'α = {a}° · blue: cube at w = +1, orange: cube at w = −1' },
  netInfo: { de: '8 Würfel – so wie ein Würfelnetz aus 6 Quadraten besteht', zh: '8 个正方体——就像正方体的展开图由 6 个正方形组成', en: '8 cubes – just as a cube net consists of 6 squares' },
  schem: { de: 'Zählen von Dimension zu Dimension', zh: '一维一维地数', en: 'Counting from dimension to dimension' }
};
// counts of k-dimensional parts of the d-cube: C(d, k) · 2^(d−k)
const binom = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r; };
export const parts = (d, k) => (k > d ? 0 : binom(d, k) * 2 ** (d - k));

function makeFlat(init) {
  const st = Object.assign({ mode: 'build', d: 0, dmax: 4, s: 1, alpha: 0, t: 0, target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, btnSweep, btnNet, what = 's';
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const animS = animator(st, 's', 0.6, () => update());
  const animT = animator(st, 't', 0.7, () => update());
  function compute() {
    if (st.mode === 'build' && st.d >= 1 && st.s >= 0.999 && st.target == null) see('built-' + st.d);
    if (st.mode === 'turn' && Math.abs(((st.alpha % 360) + 360) % 360 - 180) <= 10) see('turned');
    if (st.mode === 'net' && st.t >= 0.999 && st.target == null) see('net');
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hyper-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['build', 'turn', 'net'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) return; st.mode = v; st.target = null; update(); } });
    ctl.d = Controls.stepper({ label: () => T(STR.d), min: 0, max: 4, value: st.d, onChange: v => { if (locked('d') || v > st.dmax) { ctl.d.set(st.d); return; } st.d = v; st.s = 0; update(); } });
    btnSweep = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (locked('s') || st.d === 0) return; if (st.s >= 0.999) { st.s = 0; update(); } what = 's'; animS(1); } });
    ctl.alpha = Controls.slider({ label: () => T(STR.alpha), min: 0, max: 360, step: 1, value: st.alpha, format: v => v + '°', onChange: v => { if (locked('alpha')) return; st.alpha = v; update(); } });
    btnNet = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (locked('t')) return; what = 't'; animT(st.t > 0.5 ? 0 : 1); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.d.el, btnSweep, ctl.alpha.el, btnNet), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 200');
    const cols = [118, 176, 232, 290], show4 = st.seen.includes('built-4') || st.mode !== 'build';
    STR.head.forEach((h, i) => s.txt(cols[i], 20, T(h), 11, 'middle', 'var(--muted)', 600));
    for (let d = 0; d <= 4; d++) {
      const y = 50 + d * 32, cur = st.mode === 'build' ? d === st.d : d === 4;
      if (cur) s.el('rect', { x: 4, y: y - 20, width: 332, height: 28, rx: 5, style: 'fill:rgba(46,138,110,.14)' });
      s.txt(10, y, d + 'D ' + T(STR.names[d]), 13, 'start', 'var(--text)', cur ? 700 : 500);
      for (let k = 0; k < 4; k++) s.txt(cols[k], y, d === 4 && !show4 ? '?' : String(parts(d, k)), 14, 'middle', 'var(--text)', cur ? 700 : 500);
    }
  }
  function update() {
    compute();
    const m = st.mode, busy = st.target != null;
    ctl.mode.set(m); ctl.mode.disable(locked('mode') || busy);
    ctl.d.set(st.d); ctl.d.disable(locked('d') || busy); ctl.d.el.style.display = m === 'build' ? '' : 'none';
    btnSweep.style.display = m === 'build' ? '' : 'none';
    btnSweep.textContent = st.s >= 0.999 && st.d > 0 ? T(STR.again) : T(STR.sweep);
    btnSweep.disabled = locked('s') || busy || st.d === 0;
    ctl.alpha.set(st.alpha); ctl.alpha.disable(locked('alpha')); ctl.alpha.el.style.display = m === 'turn' ? '' : 'none';
    btnNet.style.display = m === 'net' ? '' : 'none';
    btnNet.textContent = st.t > 0.5 ? T(STR.fold) : T(STR.unfold); btnNet.disabled = locked('t') || busy;
    if (m === 'build') {
      const full = st.s >= 0.999 || st.d === 0, d = full ? st.d : st.d - 1;
      readout.textContent = T(STR.info).replace('{name}', T(STR.names[d])).replace('{V}', st.d === 4 && full && !st.seen.includes('built-4') ? '?' : parts(d, 0)).replace('{E}', parts(d, 1));
    } else if (m === 'turn') readout.textContent = T(STR.turnInfo).replace('{a}', st.alpha);
    else readout.textContent = T(STR.netInfo);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'd', 'dmax', 'alpha'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('s' in cfg) { st.s = cfg.s; st.target = null; }
      if ('t' in cfg) { st.t = cfg.t; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st[what] = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const SC = 0.3, CY = 0.62;

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(1.05, 1.35, 1.9), target: V3(0, 0.58, 0), fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const tubeGeo = new THREE.CylinderGeometry(1, 1, 1, 10);
  const tubes = new THREE.InstancedMesh(tubeGeo, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }), 64);
  const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }), 32);
  tubes.castShadow = balls.castShadow = true; tubes.frustumCulled = balls.frustumCulled = false;
  scene.add(tubes, balls);
  const netGroup = new THREE.Group(); scene.add(netGroup);
  const NETPOS = [[0, 0, 0], [0, 1, 0], [0, 2, 0], [0, 3, 0], [1, 2, 0], [-1, 2, 0], [0, 2, 1], [0, 2, -1]];
  const NETCOL = [0x2f6fae, 0x5c9e6e, 0xe0a530, 0x8a5cb8, 0xc44832, 0xd9822b, 0x3a9fb0, 0xb5486f];
  const cubes = NETPOS.map((p, i) => {
    const g = new THREE.BoxGeometry(0.21, 0.21, 0.21);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: NETCOL[i], roughness: 0.5, transparent: true, opacity: 0.88 }));
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x24302c })));
    m.castShadow = true; netGroup.add(m); return m;
  });
  const lab = bench.label(V3(0, 1.2, 0), { offset: V3(0, 0.05, 0) });
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V3(0, 1, 0), col = new THREE.Color();
  const BLUE = new THREE.Color(0x2f6fae), ORANGE = new THREE.Color(0xd9822b), GREY = new THREE.Color(0x24302c), RED = new THREE.Color(0xc44832);

  function setTube(i, a, b, r, c) {
    const d = b.clone().sub(a), len = Math.max(1e-5, d.length());
    q.setFromUnitVectors(up, d.multiplyScalar(1 / len));
    mtx.compose(a.clone().add(b).multiplyScalar(0.5), q, V3(r, len, r));
    tubes.setMatrixAt(i, mtx); tubes.setColorAt(i, c);
  }
  function setBall(i, p, r, c) { mtx.compose(p, q.identity(), V3(r, r, r)); balls.setMatrixAt(i, mtx); balls.setColorAt(i, c); }

  function sync() {
    const st = flat.state;
    const showWire = st.mode !== 'net';
    tubes.visible = balls.visible = showWire; netGroup.visible = !showWire;
    let nt = 0, nb = 0;
    if (st.mode === 'build') {
      const d = st.d, s = st.d === 0 ? 1 : st.s;
      // vertices of the (d−1)-cube (fixed) and of the copy; coordinates per axis: −1 / +1 for fixed axes; new axis: −1 → −1 + 2s
      const pos = (bits, copy) => {
        const c = [0, 0, 0]; let w = 0;
        for (let i = 0; i < Math.min(d - 1, 3); i++) c[i] = bits >> i & 1 ? 1 : -1;
        if (d - 1 >= 4) w = 0;
        if (d >= 1 && d <= 3) c[d - 1] = copy ? -1 + 2 * s : -1;
        if (d === 4) w = copy ? s : 0;
        const k = 1 - 0.45 * w;
        // the earlier axes are centred (±1), the new one starts at −1
        return V3(c[0] * k * SC, CY + c[1] * k * SC, c[2] * k * SC);
      };
      const nPrev = d >= 1 ? 2 ** (d - 1) : 1;
      const prevEdges = [];
      for (let a = 0; a < nPrev; a++) for (let i = 0; i < d - 1; i++) { const b = a ^ (1 << i); if (b > a) prevEdges.push([a, b]); }
      const copies = d >= 1 ? [false, true] : [false];
      copies.forEach(copy => {
        for (let a = 0; a < nPrev; a++) setBall(nb++, pos(a, copy), 0.026, copy ? RED : GREY);
        prevEdges.forEach(([a, b]) => setTube(nt++, pos(a, copy), pos(b, copy), 0.011, copy ? RED : GREY));
      });
      if (d >= 1 && s > 0.001) for (let a = 0; a < nPrev; a++) setTube(nt++, pos(a, false), pos(a, true), 0.009, col.set(0xe0a530));
      lab.show(false);
    } else if (st.mode === 'turn') {
      const al = st.alpha * Math.PI / 180, ca = Math.cos(al), sa = Math.sin(al), D = 3;
      const P = [];
      for (let v = 0; v < 16; v++) {
        const x = v & 1 ? 1 : -1, y = v & 2 ? 1 : -1, z = v & 4 ? 1 : -1, w = v & 8 ? 1 : -1;
        const x2 = x * ca - w * sa, w2 = x * sa + w * ca, k = D / (D - w2) * 0.62;
        P.push(V3(x2 * k * SC, CY + y * k * SC, z * k * SC));
      }
      for (let v = 0; v < 16; v++) setBall(nb++, P[v], 0.026, v & 8 ? BLUE : ORANGE);
      for (let a = 0; a < 16; a++) for (let i = 0; i < 4; i++) {
        const b = a ^ (1 << i); if (b < a) continue;
        const c = i === 3 ? col.set(0x8a8f86) : (a & 8 ? BLUE : ORANGE);
        setTube(nt++, P[a], P[b], i === 3 ? 0.007 : 0.011, c);
      }
      lab.show(false);
    } else {
      const t = st.t, sm = t * t * (3 - 2 * t), u = 0.21;
      cubes.forEach((m, i) => {
        const p = NETPOS[i];
        m.position.set(p[0] * u * sm, 0.12 + (2 + (p[1] - 2) * sm) * u, p[2] * u * sm);
        m.visible = i === 2 || sm > 0.02;
      });
      lab.retarget(V3(0, 0.12 + 3 * u + 0.14, 0)); lab.text = st.t >= 0.999 ? '8 ×' : ''; lab.show(st.t >= 0.999);
    }
    tubes.count = nt; balls.count = nb;
    tubes.instanceMatrix.needsUpdate = balls.instanceMatrix.needsUpdate = true;
    if (tubes.instanceColor) tubes.instanceColor.needsUpdate = true;
    if (balls.instanceColor) balls.instanceColor.needsUpdate = true;
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.hyper3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
