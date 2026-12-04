/* Wahrscheinlichkeit – Buffons Nadel / 蒲丰投针 / Buffon's needle (ES module).
   Needles as long as the floorboards are wide (l = d) fall at random onto a wooden floor. A needle crosses a joint with
   the probability 2/π ≈ 0.637, so π ≈ 2n/k (n needles, k crossing). Crossing needles turn red. The graph shows the
   estimate 2n/k after every throw, on a log scale for n, against the true value π.
   apply(cfg) keys: fresh (all needles away), reset (clears seen, starts fresh), locked ('throw')
   state.n, state.k; seen: 'n:<N>' for N in 10, 100, 500, 1000, 2000, 5000 once reached
   Registers window.Sims.buffon3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  thr: { de: 'Nadeln werfen:', zh: '投针：', en: 'Throw needles:' },
  fresh: { de: 'Alle aufheben', zh: '全部捡起', en: 'Pick all up' },
  info0: { de: 'Noch keine Nadeln geworfen.', zh: '还没有投针。', en: 'No needles thrown yet.' },
  info: { de: 'n = {n} Nadeln · k = {k} liegen über einer Fuge ({q} %) · π ≈ 2n / k = {pi}', zh: 'n = {n} 根针 · k = {k} 根压在缝上（{q} %）· π ≈ 2n / k = {pi}', en: 'n = {n} needles · k = {k} lie across a joint ({q} %) · π ≈ 2n / k = {pi}' },
  nAx: { de: 'Anzahl der Nadeln n', zh: '针数 n', en: 'number of needles n' },
  schem: { de: 'Schätzwert für π', zh: 'π 的估计值', en: 'Estimate of π' }
};
export const NMAX = 5000;
const MARKS = [10, 100, 500, 1000, 2000, 5000];
const fmt = (x, d) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const COLS = 8, ROWS = 5; // the floor is COLS boards wide and ROWS needle lengths deep (in units of d)

function makeFlat(init) {
  const st = Object.assign({ n: 0, k: 0, ndl: [], hist: [], from: 0, p: 1, seen: [], locked: [], target: null }, init);
  let api = null, svg, readout, btns = [], btnFresh;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 'p', 2.2, () => update());
  function fresh() { st.n = 0; st.k = 0; st.ndl = []; st.hist = []; st.from = 0; st.p = 1; st.target = null; }
  function toss(m) {
    m = Math.min(m, NMAX - st.n); if (m <= 0) return;
    st.from = st.n;
    for (let i = 0; i < m; i++) {
      const x = Math.random() * COLS, z = Math.random() * ROWS, a = Math.random() * Math.PI, e = Math.abs(Math.cos(a)) / 2;
      const cross = Math.floor(x - e) !== Math.floor(x + e);
      st.ndl.push([x, z, a, cross]); st.n++; if (cross) st.k++;
    }
    if (st.k) st.hist.push([st.n, 2 * st.n / st.k]);
    if (m <= 100) { st.p = 0; anim(1); } else st.p = 1;
  }
  function compute() { MARKS.forEach(N => { if (st.n >= N) see('n:' + N); }); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'buffon-svg');
    stage.append(svg);
    const row = el('div', { class: 'lens-ctl' }, el('span', { class: 'ctl-label' }, ''));
    btns = [1, 10, 100, 1000].map(m => { const b = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('throw') || st.target != null) return; toss(m); update(); } }, '+' + m); row.append(b); return b; });
    btnFresh = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('throw')) return; fresh(); update(); } });
    row.append(btnFresh);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 40, Y0 = 150, W = 290, Hh = 136, LMIN = 0, LMAX = Math.log10(NMAX), YMIN = 2.4, YMAX = 4.2;
    const X = n => X0 + (Math.log10(n) - LMIN) / (LMAX - LMIN) * W, Y = v => Y0 - (Math.min(YMAX, Math.max(YMIN, v)) - YMIN) / (YMAX - YMIN) * Hh;
    for (let v = 2.5; v <= 4.01; v += 0.5) { s.el('line', { x1: X0, y1: Y(v), x2: X0 + W, y2: Y(v), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(v) + 4, fmt(v, 1), 10, 'end', 'var(--muted)', 500); }
    [1, 10, 100, 1000].forEach(n => { s.el('line', { x1: X(n), y1: Y0, x2: X(n), y2: Y(YMAX), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X(n), Y0 + 13, String(n), 10, 'middle', 'var(--muted)', 500); });
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(YMAX), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W, Y0 - 5, T(STR.nAx), 10, 'end', 'var(--muted)', 600);
    s.el('line', { x1: X0, y1: Y(Math.PI), x2: X0 + W, y2: Y(Math.PI), style: 'stroke:#2e8a6e;stroke-width:1.4;stroke-dasharray:6 3' });
    s.txt(X0 + 4, Y(Math.PI) - 4, 'π = 3,14159…'.replace(',', I18N.lang === 'de' ? ',' : '.'), 10, 'start', '#2e8a6e', 700);
    if (st.hist.length) {
      s.el('polyline', { points: st.hist.map(([n, v]) => X(n).toFixed(1) + ',' + Y(v).toFixed(1)).join(' '), style: 'fill:none;stroke:#c4502f;stroke-width:1.6' });
      const [n, v] = st.hist[st.hist.length - 1]; s.el('circle', { cx: X(n), cy: Y(v), r: 3.5, style: 'fill:#c4502f' });
    }
  }
  function update() {
    compute();
    btns.forEach(b => { b.disabled = locked('throw') || st.target != null || st.n >= NMAX; });
    btnFresh.textContent = T(STR.fresh); btnFresh.disabled = locked('throw') || st.n === 0;
    btns[0].parentNode.firstChild.textContent = T(STR.thr);
    readout.textContent = !st.n ? T(STR.info0) : T(STR.info).replace('{n}', st.n).replace('{k}', st.k).replace('{q}', fmt(100 * st.k / st.n, 1)).replace('{pi}', st.k ? fmt(2 * st.n / st.k, 3) : '–');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; fresh(); }
      if (cfg.fresh) fresh();
      st.target = null; st.p = 1;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.p = 1; st.target = null; update(); } },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const D = 0.12; // board width = needle length in scene units

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0, 1.05, 0.95), target: V3(0, 0, 0.04), fov: 34, minDistance: 0.5, maxDistance: 5, designAspect: 1.6, maxPolar: 1.3 });
  const { scene } = bench;
  const W = COLS * D, Dp = ROWS * D + 0.06;
  for (let c = 0; c < COLS; c++) {
    const shade = ['#c99a62', '#b9864f', '#d2a76f', '#c0905a'][c % 4];
    const tex = makeCanvasTexture(64, 256, (g, w, h) => { g.fillStyle = shade; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,55,25,.25)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(8 + i * 9 + Math.sin(i) * 3, 0); g.bezierCurveTo(20 + i * 7, h * 0.3, 4 + i * 10, h * 0.7, 10 + i * 9, h); g.stroke(); } });
    const b = new THREE.Mesh(new THREE.BoxGeometry(D - 0.003, 0.01, Dp), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
    b.position.set(-W / 2 + (c + 0.5) * D, 0.005, 0); b.receiveShadow = true; scene.add(b);
  }
  const gaps = new THREE.Mesh(new THREE.BoxGeometry(W + 0.01, 0.006, Dp), new THREE.MeshStandardMaterial({ color: 0x3a2412, roughness: 0.9 }));
  gaps.position.y = 0.002; scene.add(gaps);
  const g = new THREE.CylinderGeometry(0.0022, 0.0022, 1, 6); g.rotateZ(Math.PI / 2);
  const needles = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.6 }), NMAX);
  needles.castShadow = true; needles.frustumCulled = false; needles.count = 0; scene.add(needles);
  const red = new THREE.Color(0xd8402a), steel = new THREE.Color(0x8fa0ad);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = V3(0, 0, 0), sc = V3(D, 1, 1), up = V3(0, 1, 0);
  const lab = bench.label(V3(0, 0.06, -Dp / 2), { offset: V3(0, 0, 0), className: 'is-big' });
  let key = '', done = 0;
  function sync() {
    const st = flat.state, k2 = [st.n, st.p, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    if (st.n < done) done = 0;
    const start = Math.min(done, st.from);
    for (let i = start; i < st.n; i++) {
      const [x, z, a, cross] = st.ndl[i], falling = i >= st.from && st.p < 1;
      const h = falling ? (1 - st.p) * 0.25 : 0, spin = falling ? (1 - st.p) * 3 : 0;
      pos.set(-W / 2 + x * D, 0.0125 + h + (i % 7) * 0.0003, -ROWS * D / 2 + z * D);
      q.setFromAxisAngle(up, a + spin); m4.compose(pos, q, sc); needles.setMatrixAt(i, m4);
      needles.setColorAt(i, cross && !falling ? red : steel);
    }
    done = st.p < 1 ? st.from : st.n;
    needles.count = st.n; needles.instanceMatrix.needsUpdate = true; if (needles.instanceColor) needles.instanceColor.needsUpdate = true;
    lab.text = st.n ? 'n = ' + st.n + ' · k = ' + st.k : ''; lab.show(st.n > 0);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.buffon3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
