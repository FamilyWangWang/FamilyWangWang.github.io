/* Wahrscheinlichkeit – Die Irrfahrt / 随机游走 / The random walk (ES module).
   Walkers start at 0 on a number line; every step a coin decides: one to the right or one to the left. With one walker
   a pawn moves and the graph draws its path x(n). With 200 walkers the tokens pile up in columns (a histogram on the
   line); the graph shows the histogram, the readout the mean and the typical distance √(mean of x²), which grows like √n.
   apply(cfg) keys: W (1 / 200; a change starts again), fresh, reset (clears seen, starts again), locked ('W', 'step')
   seen: 'w<W>:<N>' once n ≥ N for N in 10, 30, 100, 400
   Registers window.Sims.walk3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  W: { de: 'Anzahl der Wanderer', zh: '游走者数量', en: 'Number of walkers' },
  steps: { de: 'Schritte:', zh: '走几步：', en: 'Steps:' },
  fresh: { de: 'Neu', zh: '重来', en: 'Start again' },
  one: { de: 'n = {n} Schritte · Position x = {x}', zh: 'n = {n} 步 · 位置 x = {x}', en: 'n = {n} steps · position x = {x}' },
  many: { de: 'n = {n} Schritte · Mittelwert {m} · typischer Abstand √(Mittel von x²) = {r} · zum Vergleich √n = {s}', zh: 'n = {n} 步 · 平均值 {m} · 典型距离 √(x² 的平均) = {r} · 对照 √n = {s}', en: 'n = {n} steps · mean {m} · typical distance √(mean of x²) = {r} · compare √n = {s}' },
  tAx: { de: 'Schritte n', zh: '步数 n', en: 'steps n' },
  xAx: { de: 'Position x', zh: '位置 x', en: 'position x' },
  schem1: { de: 'Weg des Wanderers', zh: '游走者的路径', en: 'Path of the walker' },
  schemN: { de: 'Wo die Wanderer stehen', zh: '游走者的位置分布', en: 'Where the walkers stand' }
};
export const TMAX = 400, XL = 50;
const MARKS = [10, 30, 100, 400];
const fmt = (x, d) => { const s = (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toFixed(d).replace('-', '−'); return I18N.lang === 'de' ? s.replace('.', ',') : s; };

function makeFlat(init) {
  const st = Object.assign({ W: 1, t: 0, pos: [0], trail: [0], seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, btns = [], btnFresh;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function fresh() { st.t = 0; st.pos = Array(st.W).fill(0); st.trail = [0]; }
  function step(m) {
    m = Math.min(m, TMAX - st.t);
    for (let k = 0; k < m; k++) { for (let i = 0; i < st.W; i++) st.pos[i] += Math.random() < 0.5 ? 1 : -1; st.t++; if (st.W === 1) st.trail.push(st.pos[0]); }
  }
  const stats = () => { const n = st.pos.length; let s = 0, q = 0; st.pos.forEach(x => { s += x; q += x * x; }); return { mean: s / n, rms: Math.sqrt(q / n) }; };
  function compute() { MARKS.forEach(N => { if (st.t >= N) see('w' + st.W + ':' + N); }); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.W = Controls.segmented({ label: () => T(STR.W), value: String(st.W), options: [1, 200].map(v => ({ value: String(v), label: () => String(v) })), onChange: v => { if (locked('W')) { ctl.W.set(String(st.W)); return; } st.W = +v; fresh(); update(); } });
    row = el('div', { class: 'lens-ctl' }, el('span', { class: 'ctl-label' }, ''));
    btns = [1, 10, 100].map(m => { const b = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('step')) return; step(m); update(); } }, '+' + m); row.append(b); return b; });
    btnFresh = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('step')) return; fresh(); update(); } });
    row.append(btnFresh);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.W.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const X0 = 36, W = 292, axis = (x1, y1, x2, y2) => s.el('line', { x1, y1, x2, y2, style: 'stroke:var(--text);stroke-width:1.2' });
    const grid = (x1, y1, x2, y2) => s.el('line', { x1, y1, x2, y2, style: 'stroke:var(--line);stroke-width:.6' });
    if (st.W === 1) {
      const TM = st.t <= 50 ? 50 : st.t <= 100 ? 100 : 400, R = Math.max(10, Math.ceil(Math.max(...st.trail.map(Math.abs)) / 10) * 10);
      const YC = 84, Hh = 70, X = t => X0 + t / TM * W, Y = x => YC - x / R * Hh;
      [-R, -R / 2, 0, R / 2, R].forEach(v => { grid(X0, Y(v), X0 + W, Y(v)); s.txt(X0 - 6, Y(v) + 4, fmt(v, 0), 10, 'end', 'var(--muted)', 500); });
      for (let t = TM / 5; t <= TM; t += TM / 5) s.txt(X(t), 168, String(t), 10, 'middle', 'var(--muted)', 500);
      axis(X0, YC, X0 + W, YC); axis(X0, Y(R), X0, Y(-R));
      s.txt(X0 + W, YC - 5, T(STR.tAx), 10, 'end', 'var(--muted)', 600);
      s.el('polyline', { points: st.trail.map((x, t) => X(t).toFixed(1) + ',' + Y(x).toFixed(1)).join(' '), style: 'fill:none;stroke:#c4502f;stroke-width:1.5;stroke-linejoin:round' });
      s.el('circle', { cx: X(st.t), cy: Y(st.pos[0]), r: 3.5, style: 'fill:#c4502f' });
    } else {
      const Y0 = 150, Hh = 132, X = x => X0 + (x + XL) / (2 * XL) * W, cnt = new Map();
      st.pos.forEach(x => { const c = Math.max(-XL, Math.min(XL, x)); cnt.set(c, (cnt.get(c) || 0) + 1); });
      const top = Math.max(10, Math.ceil(Math.max(...cnt.values()) / 10) * 10), Y = c => Y0 - c / top * Hh;
      [0, top / 2, top].forEach(v => { grid(X0, Y(v), X0 + W, Y(v)); s.txt(X0 - 6, Y(v) + 4, String(v), 10, 'end', 'var(--muted)', 500); });
      for (let x = -40; x <= 40; x += 20) s.txt(X(x), Y0 + 13, fmt(x, 0), 10, 'middle', 'var(--muted)', 500);
      cnt.forEach((c, x) => s.el('rect', { x: X(x) - 2.2, y: Y(c), width: 4.4, height: Y0 - Y(c), style: 'fill:#c4502f;fill-opacity:.85' }));
      axis(X0, Y0, X0 + W, Y0);
      s.txt(X0 + W, Y(top) + 10, T(STR.xAx), 10, 'end', 'var(--muted)', 600);
    }
  }
  function update() {
    compute();
    ctl.W.set(String(st.W)); ctl.W.disable(locked('W'));
    row.firstChild.textContent = T(STR.steps);
    btns.forEach(b => { b.disabled = locked('step') || st.t >= TMAX; });
    btnFresh.textContent = T(STR.fresh); btnFresh.disabled = locked('step') || st.t === 0;
    if (st.W === 1) readout.textContent = T(STR.one).replace('{n}', st.t).replace('{x}', fmt(st.pos[0], 0));
    else { const S = stats(); readout.textContent = T(STR.many).replace('{n}', st.t).replace('{m}', fmt(S.mean, 1)).replace('{r}', fmt(S.rms, 1)).replace('{s}', fmt(Math.sqrt(st.t), 1)); }
    draw();
    if (api) api.changed();
  }
  fresh();
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; fresh(); }
      if ('W' in cfg && cfg.W !== st.W) { st.W = cfg.W; fresh(); }
      if (cfg.fresh) fresh();
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const K = 0.013, CR = 0.0105, NMAX = 200; // scene units per step, coin radius

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0, 0.4, 1.15), target: V3(0, 0.08, 0), fov: 34, minDistance: 0.5, maxDistance: 5, designAspect: 1.6, maxPolar: 1.45 });
  const { scene } = bench;
  const L = 2 * XL * K + 0.06;
  const tex = makeCanvasTexture(2048, 128, (g, w, h) => {
    g.fillStyle = '#efe3c4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2e3a42'; g.textAlign = 'center'; g.font = '600 34px sans-serif';
    const X = x => (0.03 + (x + XL) * K) / L * w;
    for (let x = -XL; x <= XL; x++) { const big = x % 10 === 0; g.fillRect(X(x) - 1.5, h - (big ? 46 : x % 2 ? 14 : 24), 3, big ? 46 : x % 2 ? 14 : 24); if (big) g.fillText(String(x).replace('-', '−'), X(x), 40); }
  });
  const ruler = new THREE.Mesh(new THREE.BoxGeometry(L, 0.012, 0.1), [0, 0, 1, 0, 0, 0].map(i => i ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }) : new THREE.MeshStandardMaterial({ color: 0xb8925c, roughness: 0.7 })));
  ruler.position.set(0, 0.006, 0); ruler.receiveShadow = true; scene.add(ruler);
  // the texture runs along the top face; numbers at the back edge, ticks at the front edge
  ruler.material[2].map.rotation = 0;
  const coinG = new THREE.CylinderGeometry(CR, CR, 1, 24);
  const coins = new THREE.InstancedMesh(coinG, new THREE.MeshStandardMaterial({ color: 0xc4502f, roughness: 0.4, metalness: 0.2 }), NMAX);
  coins.castShadow = true; coins.frustumCulled = false; scene.add(coins);
  const pawn = new THREE.Group();
  const pm = new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.35 });
  const pb = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.05, 20), pm); pb.position.y = 0.025; pawn.add(pb);
  const ph = new THREE.Mesh(new THREE.SphereGeometry(0.014, 18, 12), pm); ph.position.y = 0.062; pawn.add(ph);
  pawn.traverse(o => { if (o.isMesh) o.castShadow = true; }); scene.add(pawn);
  const lab = bench.label(V3(), { offset: V3(0, 0.05, 0) });
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = V3(0, 0, 0), sc = V3(1, 1, 1);
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.W, st.t, st.pos.length === 1 ? st.pos[0] : st.pos.slice(0, 8).join(','), I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const one = st.W === 1;
    pawn.visible = one; lab.show(one);
    if (one) { const x = Math.max(-XL, Math.min(XL, st.pos[0])); pawn.position.set(x * K, 0.012, 0.015); lab.retarget(V3(x * K, 0.08, 0.015)); lab.text = 'x = ' + fmt(st.pos[0], 0); }
    const cnt = new Map(); if (!one) st.pos.forEach(x => { const c = Math.max(-XL, Math.min(XL, x)); cnt.set(c, (cnt.get(c) || 0) + 1); });
    const mx = Math.max(1, ...cnt.values()), th = Math.min(0.004, 0.36 / mx), seen = new Map();
    for (let i = 0; i < NMAX; i++) {
      if (one || i >= st.pos.length) { m4.makeScale(0, 0, 0); coins.setMatrixAt(i, m4); continue; }
      const c = Math.max(-XL, Math.min(XL, st.pos[i])), h = seen.get(c) || 0; seen.set(c, h + 1);
      pos.set(c * K, 0.012 + (h + 0.5) * th, 0.015); sc.set(1, th * 0.9, 1); m4.compose(pos, q, sc); coins.setMatrixAt(i, m4);
    }
    coins.instanceMatrix.needsUpdate = true;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.walk3d = init => wrap3d(makeFlat(init), createView, s => s.W === 1 ? STR.schem1 : STR.schemN);
