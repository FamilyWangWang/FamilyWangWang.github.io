/* Funktionen – Würfelzerfall / 掷骰子的"衰变" / Dice decay (ES module).
   100 or 200 dice lie on a felt tray. Each round all remaining dice are thrown; every die that shows a six is taken
   away. On average 1/6 of the dice go each round, so N(k) ≈ N₀ · (5/6)^k – an exponential function. The graph shows the
   counts after each round; a switch adds the model curve. Half of the dice are gone after about 3.8 rounds, whatever
   the starting number.
   apply(cfg) keys: N0 (100 / 200; a change starts again), fresh (start again), model (bool), reset (clears seen), locked
   ('roll' = the three buttons, 'N0', 'model')
   seen: 'k:<k>' (round reached), 'half:<N0>' (at most half left), 'model' (curve switched on)
   Registers window.Sims.decay3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  N0: { de: 'Würfel am Anfang', zh: '开始时的骰子数', en: 'Dice at the start' },
  roll: { de: '▶ Würfeln', zh: '▶ 掷一轮', en: '▶ Throw' },
  five: { de: '+5 Runden', zh: '+5 轮', en: '+5 rounds' },
  fresh: { de: 'Neu', zh: '重来', en: 'Start again' },
  model: { de: 'Modell N₀ · (5/6)^k zeigen', zh: '显示模型 N₀ · (5/6)^k', en: 'Show the model N₀ · (5/6)^k' },
  info: { de: 'Runde k = {k} · noch N = {n} Würfel · zuletzt {out} Sechser weggenommen', zh: '第 k = {k} 轮 · 还剩 N = {n} 个骰子 · 上一轮拿走 {out} 个六点', en: 'Round k = {k} · N = {n} dice left · last time {out} sixes taken away' },
  lab: { de: 'Runde {k} · N = {n}', zh: '第 {k} 轮 · N = {n}', en: 'Round {k} · N = {n}' },
  kAx: { de: 'Runde k', zh: '轮数 k', en: 'round k' },
  nAx: { de: 'N', zh: 'N', en: 'N' },
  schem: { de: 'Anzahl der Würfel nach jeder Runde', zh: '每轮之后剩下的骰子数', en: 'Number of dice after each round' }
};
const KMAX = 20;
export const model = (N0, k) => N0 * Math.pow(5 / 6, k);

function makeFlat(init) {
  const st = Object.assign({ N0: 100, k: 0, alive: [], face: [], out: [], hist: [], model: false, p: 1, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout, btnRoll, btnFive, btnFresh;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 'p', 1 / 1.3, () => update()); // one throw takes 1.3 s
  const nAlive = () => st.alive.filter(Boolean).length;
  function fresh() {
    st.k = 0; st.alive = Array(st.N0).fill(true); st.out = []; st.hist = [st.N0]; st.p = 1; st.target = null;
    st.face = Array.from({ length: st.N0 }, () => 1 + Math.floor(Math.random() * 5));
  }
  function round() {
    st.out = [];
    st.alive.forEach((a, i) => { if (!a) return; const f = 1 + Math.floor(Math.random() * 6); st.face[i] = f; if (f === 6) { st.alive[i] = false; st.out.push(i); } });
    st.k++; st.hist.push(nAlive());
  }
  function compute() {
    if (st.target != null) return;
    for (let k = 1; k <= st.k; k++) see('k:' + k);
    if (nAlive() <= st.N0 / 2) see('half:' + st.N0);
    if (st.model) see('model');
  }
  const canRoll = () => !locked('roll') && st.target == null && st.k < KMAX && nAlive() > 0;
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'decay-svg');
    stage.append(svg);
    ctl.N0 = Controls.segmented({ label: () => T(STR.N0), value: String(st.N0), options: [100, 200].map(v => ({ value: String(v), label: () => String(v) })), onChange: v => { if (locked('N0') || st.target != null) { ctl.N0.set(String(st.N0)); return; } st.N0 = +v; fresh(); update(); } });
    ctl.model = Controls.toggle({ label: () => T(STR.model), value: st.model, onChange: v => { if (locked('model')) { ctl.model.set(st.model); return; } st.model = v; update(); } });
    btnRoll = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!canRoll()) return; round(); st.p = 0; anim(1); update(); } });
    btnFive = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!canRoll()) return; for (let i = 0; i < 5 && st.k < KMAX && nAlive() > 0; i++) round(); st.p = 1; update(); } });
    btnFresh = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('roll') || st.target != null) return; fresh(); update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.N0.el, el('div', { class: 'lens-ctl' }, btnRoll, btnFive, btnFresh), ctl.model.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 36, Y0 = 152, W = 290, Hh = 134, X = k => X0 + k / KMAX * W, Y = n => Y0 - n / st.N0 * Hh;
    for (let q = 0; q <= 4; q++) { const n = st.N0 * q / 4; s.el('line', { x1: X0, y1: Y(n), x2: X0 + W, y2: Y(n), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(n) + 4, String(n), 10, 'end', 'var(--muted)', 500); }
    for (let k = 0; k <= KMAX; k += 4) s.txt(X(k), Y0 + 14, String(k), 10, 'middle', 'var(--muted)', 500);
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(st.N0), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W, Y0 - 5, T(STR.kAx), 10, 'end', 'var(--muted)', 600); s.txt(X0 + 4, 12, T(STR.nAx), 10, 'start', 'var(--muted)', 600);
    s.el('line', { x1: X0, y1: Y(st.N0 / 2), x2: X0 + W, y2: Y(st.N0 / 2), style: 'stroke:#2e8a6e;stroke-width:1.2;stroke-dasharray:5 4' });
    s.txt(X0 + W + 3, Y(st.N0 / 2) + 4, '½', 11, 'start', '#2e8a6e', 700);
    if (st.model) { const P = []; for (let i = 0; i <= 80; i++) { const k = KMAX * i / 80; P.push(X(k).toFixed(1) + ',' + Y(model(st.N0, k)).toFixed(1)); } s.el('polyline', { points: P.join(' '), style: 'fill:none;stroke:#b8862b;stroke-width:2;stroke-dasharray:6 3' }); }
    if (st.hist.length > 1) s.el('polyline', { points: st.hist.map((n, k) => X(k).toFixed(1) + ',' + Y(n).toFixed(1)).join(' '), style: 'fill:none;stroke:#c44832;stroke-width:1;opacity:.6' });
    st.hist.forEach((n, k) => s.el('circle', { cx: X(k), cy: Y(n), r: 3, style: 'fill:#c44832' }));
  }
  function update() {
    compute();
    const busy = st.target != null;
    ctl.N0.set(String(st.N0)); ctl.N0.disable(locked('N0') || busy);
    ctl.model.set(st.model); ctl.model.disable(locked('model'));
    btnRoll.textContent = T(STR.roll); btnFive.textContent = T(STR.five); btnFresh.textContent = T(STR.fresh);
    btnRoll.disabled = btnFive.disabled = !canRoll(); btnFresh.disabled = locked('roll') || busy || st.k === 0;
    readout.textContent = T(STR.info).replace('{k}', st.k).replace('{n}', nAlive()).replace('{out}', st.k ? st.out.length : '–');
    draw();
    if (api) api.changed();
  }
  fresh();
  return {
    get state() { return st; },
    get count() { return nAlive(); },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      st.target = null; st.p = 1;
      if ('N0' in cfg && cfg.N0 !== st.N0) { st.N0 = cfg.N0; fresh(); }
      if (cfg.fresh) fresh();
      if ('model' in cfg) st.model = !!cfg.model;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.p = 1; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const D = 0.05, GAP = 0.072, NMAX = 200, COLS = 20;
const NORMAL = { 1: [0, 1, 0], 6: [0, -1, 0], 3: [1, 0, 0], 4: [-1, 0, 0], 2: [0, 0, 1], 5: [0, 0, -1] };
const ORDER = [3, 4, 1, 6, 2, 5]; // BoxGeometry material order: +x, −x, +y, −y, +z, −z
const PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [0, 2], [2, 0], [2, 2]],
  5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]], 6: [[0, 0], [0, 1], [0, 2], [2, 0], [2, 1], [2, 2]] };
const faceTex = v => makeCanvasTexture(96, 96, (g, w) => {
  g.fillStyle = '#fbf9f3'; g.fillRect(0, 0, w, w);
  g.fillStyle = v === 6 ? '#c44832' : '#26323a';
  PIPS[v].forEach(([r, c]) => { g.beginPath(); g.arc(20 + c * 28, 20 + r * 28, 8.5, 0, 2 * Math.PI); g.fill(); });
});
const UP = V3(0, 1, 0);
const restQuat = (v, yaw) => new THREE.Quaternion().setFromAxisAngle(UP, yaw).multiply(new THREE.Quaternion().setFromUnitVectors(V3(...NORMAL[v]), UP));

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0, 1.35, 1.25), target: V3(0, 0, 0.05), fov: 34, minDistance: 0.6, maxDistance: 5, designAspect: 1.6, maxPolar: 1.35 });
  const { scene } = bench;
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 });
  const TW = COLS * GAP + 0.14, TD = 10 * GAP + 0.14;
  const felt = new THREE.Mesh(new THREE.PlaneGeometry(TW, TD), new THREE.MeshStandardMaterial({ color: 0x2f6b3a, roughness: 0.95 }));
  felt.rotation.x = -Math.PI / 2; felt.position.y = 0.002; felt.receiveShadow = true; scene.add(felt);
  [[0, -TD / 2, TW + 0.04, 0.02], [0, TD / 2, TW + 0.04, 0.02], [-TW / 2, 0, 0.02, TD], [TW / 2, 0, 0.02, TD]].forEach(([x, z, w, d]) => {
    const wall = new THREE.Mesh(new RoundedBoxGeometry(w, 0.04, d, 2, 0.006), wood); wall.position.set(x, 0.02, z); wall.castShadow = true; scene.add(wall);
  });
  const mats = ORDER.map(v => new THREE.MeshStandardMaterial({ map: faceTex(v), roughness: 0.4 }));
  const dice = new THREE.InstancedMesh(new RoundedBoxGeometry(D, D, D, 2, 0.006), mats, NMAX);
  dice.castShadow = true; dice.frustumCulled = false; scene.add(dice);
  const white = new THREE.Color(1, 1, 1), red = new THREE.Color(1, 0.55, 0.5);
  for (let i = 0; i < NMAX; i++) dice.setColorAt(i, white);
  const yaw = Array.from({ length: NMAX }, () => (Math.random() - 0.5) * 0.5);
  const spin = Array.from({ length: NMAX }, () => V3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize());
  const mark = new THREE.Object3D(); mark.position.set(0, 0.12, -TD / 2 - 0.02); scene.add(mark);
  const lab = bench.label(mark, { offset: V3(0, 0, 0), className: 'is-big' });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = V3(0, 0, 0), sc = V3(1, 1, 1);
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.N0, st.k, st.p, flat.count, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const rows = Math.ceil(st.N0 / COLS), outSet = new Set(st.out), u = st.p;
    for (let i = 0; i < NMAX; i++) {
      const show = i < st.N0 && (st.alive[i] || (outSet.has(i) && u < 1));
      if (!show) { m4.makeScale(0, 0, 0); dice.setMatrixAt(i, m4); continue; }
      const r = Math.floor(i / COLS), c = i % COLS;
      p.set((c - (COLS - 1) / 2) * GAP, D / 2 + 0.002, (r - (rows - 1) / 2) * GAP);
      q.copy(restQuat(st.face[i], yaw[i])); sc.set(1, 1, 1);
      if (u < 0.45) { // tumbling
        const a = u / 0.45;
        p.y += Math.sin(a * Math.PI) * 0.06;
        q.premultiply(new THREE.Quaternion().setFromAxisAngle(spin[i], (1 - a) * (1 - a) * 9));
      }
      const out = outSet.has(i) && u < 1;
      if (out && u > 0.75) { const f = 1 - (u - 0.75) / 0.25; sc.set(f, f, f); p.y += (1 - f) * 0.05; }
      dice.setColorAt(i, out && u >= 0.45 ? red : white);
      m4.compose(p, q, sc); dice.setMatrixAt(i, m4);
    }
    dice.instanceMatrix.needsUpdate = true; dice.instanceColor.needsUpdate = true;
    lab.text = T(STR.lab).replace('{k}', st.k).replace('{n}', flat.count); lab.show(true);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.decay3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
