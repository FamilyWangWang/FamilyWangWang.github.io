/* Wahrscheinlichkeit – Der Hypothesentest / 假设检验 / The hypothesis test (ES module).
   H₀: the coin is fair (p = ½). One test = 100 coins tossed on a tray; K = number of heads. Decision rule: reject H₀
   ("the coin favours heads") if K ≥ k (default k = 59, α ≈ 4.4 %). The true coin can be fair or loaded (p = 0.6 / 0.7).
   "+100 Tests" repeats the test; the graph is the histogram of K with the rejection region in red, so the share of
   wrong decisions (type I error for the fair coin, type II error for a loaded one) can be read off – and moving k
   recounts it at once from the same data.
   apply(cfg) keys: p (0.5 / 0.6 / 0.7), k (50…70), reset (clears seen and all tests), locked ('p', 'k', 'test')
   state.tests[p] = number of tests, state.hist[p][K]; seen: 'test' (one animated test), 'view:<p>:<k>' (k shown while
   at least 100 tests of that coin exist)
   Registers window.Sims.test3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  p: { de: 'Münze in Wahrheit', zh: '硬币实际上', en: 'Coin in truth' },
  fair: { de: 'fair', zh: '公平', en: 'fair' },
  p6: { de: 'p = 0,6', zh: 'p = 0.6', en: 'p = 0.6' },
  p7: { de: 'p = 0,7', zh: 'p = 0.7', en: 'p = 0.7' },
  k: { de: 'H₀ verwerfen ab K ≥', zh: '拒绝 H₀ 的条件：K ≥', en: 'Reject H₀ if K ≥' },
  one: { de: '▶ 1 Test (100 Würfe)', zh: '▶ 做 1 次检验（抛 100 次）', en: '▶ 1 test (100 tosses)' },
  many: { de: '+100 Tests', zh: '+100 次检验', en: '+100 tests' },
  clear: { de: 'Tests löschen', zh: '清除检验', en: 'Clear tests' },
  none: { de: 'Noch kein Test mit dieser Münze.', zh: '这枚硬币还没有做过检验。', en: 'No test with this coin yet.' },
  last: { de: 'Letzter Test: K = {K} × Kopf → {d}', zh: '最近一次检验：K = {K} 次正面 → {d}', en: 'Last test: K = {K} × heads → {d}' },
  rej: { de: 'H₀ wird verworfen', zh: '拒绝 H₀', en: 'H₀ is rejected' },
  keep: { de: 'H₀ wird nicht verworfen', zh: '不拒绝 H₀', en: 'H₀ is not rejected' },
  sum: { de: ' · {N} Tests, davon {r} verworfen ({q} %)', zh: ' · 共 {N} 次检验，其中 {r} 次拒绝（{q} %）', en: ' · {N} tests, {r} of them rejected ({q} %)' },
  heads: { de: 'Kopf', zh: '正面', en: 'heads' },
  kAx: { de: 'K (Kopf bei 100 Würfen)', zh: 'K（100 次中正面的次数）', en: 'K (heads in 100 tosses)' },
  schem: { de: 'Ergebnisse aller Tests', zh: '所有检验的结果', en: 'Results of all tests' }
};
const PS = [0.5, 0.6, 0.7], N = 100;
const fmt = (x, d) => { const s = x.toFixed(d); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ p: 0.5, k: 59, tests: null, hist: null, faces: Array(N).fill(true), K: null, f: 1, seen: [], locked: [], target: null }, init);
  const blank = () => { st.tests = {}; st.hist = {}; PS.forEach(p => { st.tests[p] = 0; st.hist[p] = Array(N + 1).fill(0); }); st.K = null; };
  if (!st.tests) blank();
  let api = null, ctl = {}, svg, readout, btnOne, btnMany, btnClear;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 'f', 1 / 1.4, () => update());
  function toss() { let K = 0; for (let i = 0; i < N; i++) { const h = Math.random() < st.p; st.faces[i] = h; if (h) K++; } st.tests[st.p]++; st.hist[st.p][K]++; st.K = K; }
  const rejected = p => st.hist[p].reduce((a, c, K) => a + (K >= st.k ? c : 0), 0);
  function compute() { if (st.target == null && st.tests[st.p] >= 100) see('view:' + st.p + ':' + st.k); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'test-svg');
    stage.append(svg);
    ctl.p = Controls.segmented({ label: () => T(STR.p), value: String(st.p), options: [[0.5, 'fair'], [0.6, 'p6'], [0.7, 'p7']].map(([v, s]) => ({ value: String(v), label: () => T(STR[s]) })), onChange: v => { if (locked('p') || st.target != null) { ctl.p.set(String(st.p)); return; } st.p = +v; st.K = null; update(); } });
    ctl.k = Controls.slider({ label: () => T(STR.k), min: 50, max: 70, step: 1, value: st.k, format: v => String(v), onChange: v => { if (locked('k')) { ctl.k.set(st.k); return; } st.k = v; update(); } });
    btnOne = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('test') || st.target != null) return; toss(); st.f = 0; anim(1); see('test'); update(); } });
    btnMany = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('test') || st.target != null) return; for (let i = 0; i < 100; i++) toss(); st.f = 1; update(); } });
    btnClear = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('test') || st.target != null) return; st.tests[st.p] = 0; st.hist[st.p] = Array(N + 1).fill(0); st.K = null; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.p.el, ctl.k.el, el('div', { class: 'lens-ctl' }, btnOne, btnMany, btnClear), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 36, W = 292, KMIN = 30, KMAX = 85, Y0 = 148, Hh = 128, h = st.hist[st.p];
    const top = Math.max(5, Math.ceil(Math.max(...h) / 5) * 5), X = K => X0 + (K - KMIN) / (KMAX - KMIN) * W, Y = c => Y0 - c / top * Hh, bw = W / (KMAX - KMIN);
    s.el('rect', { x: X(st.k - 0.5), y: Y(top), width: X0 + W - X(st.k - 0.5), height: Y0 - Y(top), style: 'fill:#c4502f;fill-opacity:.08' });
    [0, top / 2, top].forEach(v => { s.el('line', { x1: X0, y1: Y(v), x2: X0 + W, y2: Y(v), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(v) + 4, fmt(v, v % 1 ? 1 : 0), 10, 'end', 'var(--muted)', 500); });
    for (let K = 30; K <= 80; K += 10) s.txt(X(K), Y0 + 13, String(K), 10, 'middle', 'var(--muted)', 500);
    for (let K = KMIN; K <= KMAX; K++) if (h[K]) s.el('rect', { x: X(K - 0.5) + 0.4, y: Y(h[K]), width: bw - 0.8, height: Y0 - Y(h[K]), style: 'fill:' + (K >= st.k ? '#c4502f' : '#6f8796') });
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X(st.k - 0.5), y1: Y0, x2: X(st.k - 0.5), y2: Y(top) - 4, style: 'stroke:#c4502f;stroke-width:1.6;stroke-dasharray:5 3' });
    s.txt(X(st.k - 0.5) + 4, Y(top) + 6, 'k = ' + st.k, 10, 'start', '#c4502f', 700);
    s.txt(X0 + W, 174, T(STR.kAx), 10, 'end', 'var(--muted)', 600);
    if (st.K != null) s.el('circle', { cx: X(st.K), cy: Y0 + 4, r: 3, style: 'fill:var(--text)' });
  }
  function update() {
    compute();
    const busy = st.target != null;
    ctl.p.set(String(st.p)); ctl.p.disable(locked('p') || busy);
    ctl.k.set(st.k); ctl.k.disable(locked('k'));
    btnOne.textContent = T(STR.one); btnMany.textContent = T(STR.many); btnClear.textContent = T(STR.clear);
    btnOne.disabled = btnMany.disabled = locked('test') || busy; btnClear.disabled = locked('test') || busy || !st.tests[st.p];
    const n = st.tests[st.p], r = rejected(st.p);
    let txt = st.K == null ? (n ? '' : T(STR.none)) : T(STR.last).replace('{K}', busy ? '…' : st.K).replace('{d}', busy ? '…' : T(st.K >= st.k ? STR.rej : STR.keep));
    if (n) txt += T(STR.sum).replace('{N}', n).replace('{r}', r).replace('{q}', fmt(100 * r / n, 1));
    readout.textContent = txt.replace(/^ · /, '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; blank(); }
      if ('p' in cfg && cfg.p !== st.p) { st.p = cfg.p; st.K = null; }
      if ('k' in cfg) st.k = cfg.k;
      st.target = null; st.f = 1;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.f = 1; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const R = 0.022, GAP = 0.058;

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0, 0.95, 0.9), target: V3(0, 0, 0.03), fov: 34, minDistance: 0.5, maxDistance: 5, designAspect: 1.6, maxPolar: 1.3 });
  const { scene } = bench;
  const TW = 10 * GAP + 0.08;
  const felt = new THREE.Mesh(new THREE.BoxGeometry(TW, 0.01, TW), new THREE.MeshStandardMaterial({ color: 0x1f5a4a, roughness: 0.95 }));
  felt.position.y = 0.005; felt.receiveShadow = true; scene.add(felt);
  const rimM = new THREE.MeshStandardMaterial({ color: 0x6b4428, roughness: 0.6 });
  [[0, -TW / 2], [0, TW / 2], [-TW / 2, 0], [TW / 2, 0]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.BoxGeometry(x ? 0.02 : TW + 0.04, 0.035, z ? 0.02 : TW), rimM); w.position.set(x, 0.0175, z); w.castShadow = true; scene.add(w); });
  const face = (bg, fg, sym) => makeCanvasTexture(128, 128, (g, w) => { g.fillStyle = bg; g.fillRect(0, 0, w, w); g.strokeStyle = fg; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.fillStyle = fg; g.font = '700 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(sym, 64, 68); });
  const side = new THREE.MeshStandardMaterial({ color: 0xb8952f, metalness: 0.7, roughness: 0.35 });
  const mats = [side, new THREE.MeshStandardMaterial({ map: face('#e2bd4a', '#7a5a10', '★'), metalness: 0.5, roughness: 0.35 }), new THREE.MeshStandardMaterial({ map: face('#c9cfd4', '#4a5660', ''), metalness: 0.5, roughness: 0.35 })];
  const coins = new THREE.InstancedMesh(new THREE.CylinderGeometry(R, R, 0.005, 28), mats, N);
  coins.castShadow = true; coins.frustumCulled = false; scene.add(coins);
  const spin = Array.from({ length: N }, () => 3 + Math.random() * 4);
  const mark = new THREE.Object3D(); mark.position.set(0, 0.09, -TW / 2); scene.add(mark);
  const lab = bench.label(mark, { offset: V3(0, 0, 0), className: 'is-big' });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = V3(0, 0, 0), sc = V3(1, 1, 1), ax = V3(1, 0, 0);
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.f, st.K, st.tests[st.p], st.p, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const u = st.f;
    for (let i = 0; i < N; i++) {
      const r = Math.floor(i / 10), c = i % 10, rest = st.faces[i] ? 0 : Math.PI;
      pos.set((c - 4.5) * GAP, 0.0125, (r - 4.5) * GAP);
      let ang = rest;
      if (u < 1) { const a = u; pos.y += Math.sin(a * Math.PI) * 0.12; ang = rest + (1 - a) * (1 - a) * spin[i] * Math.PI * 2; }
      q.setFromAxisAngle(ax, ang); m4.compose(pos, q, sc); coins.setMatrixAt(i, m4);
    }
    coins.instanceMatrix.needsUpdate = true;
    lab.text = st.K == null ? '' : (u < 1 ? '…' : 'K = ' + st.K + ' × ' + T(STR.heads) + ' (★)'); lab.show(st.K != null);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.test3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
