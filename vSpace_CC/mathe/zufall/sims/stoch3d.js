/* Wahrscheinlichkeit – Korrelation, Monte-Carlo-Volumen, Pólya-Irrfahrt, Markow-Kette (ES module).
   mode 'norm': standard bivariate normal with correlation rho = −0.9 … 0.9 (step 0.1). Density hill in 3D plus 400 fixed
       sample points (x = u, y = rho·u + √(1 − rho²)·v from seeded pairs u, v). Regression line y = rho·x.
   mode 'mc': n = 10^k (k = 1 … 4) seeded points in the cube [−1, 1]³; body 'kugel' (x² + y² + z² ≤ 1, V = 4π/3) or
       'stein' (Steinmetz solid x² + y² ≤ 1 and x² + z² ≤ 1, V = 16/3). Estimate 8·inside/n.
   mode 'polya': simple random walk in d = 1, 2, 3 dimensions. Probability to have returned to the start within n steps
       (n ∈ 10, 30, 100, 300, 1000; table from the renewal equation u_n = Σ f_j u_(n−j)). Limits 1, 1, 0.3405 (Pólya 1921).
   mode 'markov': weather chain Sonne/Wolken/Regen with fixed matrix MK; distribution after n = 0 … 12 days from start.
       Stationary distribution (24, 22, 15)/61.
   apply(cfg) keys: mode, rho, body, k, d, nI, start, n, hide, reset, locked
   seen: 'n:<rho>' · 'm:<body>:<n>' · 'p:<d>:<n>' · 'k:<start>:<n>'
   Registers window.Sims.stoch3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  rho: L3('Korrelationskoeffizient ρ', '相关系数 ρ', 'Correlation coefficient ρ'),
  body: L3('Körper', '立体', 'Solid'), bodyO: { kugel: L3('Kugel', '球', 'sphere'), stein: L3('Steinmetz-Körper', '牟合方盖', 'Steinmetz solid') },
  k: L3('Anzahl der Zufallspunkte', '随机点个数', 'Number of random points'),
  d: L3('Dimension', '维数', 'Dimension'), dO: { 1: L3('Gerade', '直线', 'line'), 2: L3('Ebene', '平面', 'plane'), 3: L3('Raum', '空间', 'space') },
  nI: L3('Anzahl der Schritte', '步数', 'Number of steps'),
  start: L3('Wetter am Starttag', '起始日的天气', 'Weather on the first day'), startO: { S: L3('Sonne', '晴', 'sun'), W: L3('Wolken', '多云', 'clouds'), R: L3('Regen', '雨', 'rain') },
  n: L3('Anzahl der Tage danach', '之后的天数', 'Number of days later'),
  roN: L3('ρ = {rho} · Stichprobe aus 400 Punkten: r = {r} · Ausgleichsgerade des Modells: y = {rho} · x', 'ρ = {rho} · 400 个点的样本：r = {r} · 模型的回归直线：y = {rho} · x', 'ρ = {rho} · sample of 400 points: r = {r} · regression line of the model: y = {rho} · x'),
  roM: L3('{n} Punkte, davon {i} im Körper · Schätzung 8 · {i} / {n} = {e} · exakt {x} · Abweichung {f}', '{n} 个点，其中 {i} 个在立体内 · 估计值 8 · {i} / {n} = {e} · 精确值 {x} · 偏差 {f}', '{n} points, {i} of them inside the solid · estimate 8 · {i} / {n} = {e} · exact {x} · deviation {f}'),
  roP: L3('{dim}: Wahrscheinlichkeit, nach höchstens {n} Schritten zum Start zurückgekehrt zu sein: {p} % · Grenzwert für n → ∞: {g} %', '{dim}：在最多 {n} 步内回到起点的概率：{p} % · n → ∞ 时的极限：{g} %', '{dim}: probability of having returned to the start within at most {n} steps: {p} % · limit as n → ∞: {g} %'),
  roK: L3('Start: {s} · nach {n} Tagen: Sonne {a} % · Wolken {b} % · Regen {c} %', '起始：{s} · {n} 天后：晴 {a} % · 多云 {b} % · 雨 {c} %', 'Start: {s} · after {n} days: sun {a} % · clouds {b} % · rain {c} %'),
  tN: L3('Punktwolke und Ausgleichsgerade des Modells', '散点图与模型的回归直线', 'Scatter plot and regression line of the model'), tM: L3('Schätzung je nach Anzahl der Punkte', '估计值随点数的变化', 'Estimate by number of points'),
  tP: L3('Rückkehrwahrscheinlichkeit je nach Schrittzahl', '回到起点的概率随步数的变化', 'Return probability by number of steps'), tK: L3('Wetterwahrscheinlichkeiten Tag für Tag', '逐日的天气概率', 'Weather probabilities day by day'),
  exact: L3('exakt', '精确值', 'exact'), day: L3('Tag', '天', 'day'), steps: L3('Schritte', '步数', 'steps'), start0: L3('Start', '起点', 'start'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- maths ---------- */
export function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const UV = (() => { const r = rng(7), a = []; for (let i = 0; i < 400; i++) { const u1 = r() || 1e-9, u2 = r(), m = Math.sqrt(-2 * Math.log(u1)); a.push([m * Math.cos(2 * Math.PI * u2), m * Math.sin(2 * Math.PI * u2)]); } return a; })();
export const cloud = rho => UV.map(([u, v]) => [u, rho * u + Math.sqrt(1 - rho * rho) * v]);
export function corr(P) { const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0; P.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; }); return sxy / Math.sqrt(sxx * syy); }
export const dens = (rho, x, y) => Math.exp(-(x * x - 2 * rho * x * y + y * y) / (2 * (1 - rho * rho))) / (2 * Math.PI * Math.sqrt(1 - rho * rho));
const PTS = (() => { const r = rng(12345), a = []; for (let i = 0; i < 10000; i++) a.push([2 * r() - 1, 2 * r() - 1, 2 * r() - 1]); return a; })();
export const inside = (body, p) => body === 'kugel' ? p[0] * p[0] + p[1] * p[1] + p[2] * p[2] <= 1 : p[0] * p[0] + p[1] * p[1] <= 1 && p[0] * p[0] + p[2] * p[2] <= 1;
export const VOL = { kugel: 4 * Math.PI / 3, stein: 16 / 3 };
export function mcCount(body, n) { let k = 0; for (let i = 0; i < n; i++) if (inside(body, PTS[i])) k++; return k; }
export const NSTEP = [10, 30, 100, 300, 1000];
export const NS = [2, 4, 6, 8, 10, 14, 20, 30, 40, 60, 80, 100, 140, 200, 300, 400, 600, 800, 1000];
export const FRET = {
  1: [0.5000, 0.6250, 0.6875, 0.7266, 0.7539, 0.7905, 0.8238, 0.8555, 0.8746, 0.8974, 0.9111, 0.9204, 0.9327, 0.9437, 0.9540, 0.9601, 0.9674, 0.9718, 0.9748],
  2: [0.2500, 0.3281, 0.3711, 0.3997, 0.4208, 0.4505, 0.4796, 0.5097, 0.5293, 0.5546, 0.5712, 0.5832, 0.6003, 0.6170, 0.6344, 0.6459, 0.6609, 0.6709, 0.6782],
  3: [0.1667, 0.2083, 0.2297, 0.2432, 0.2528, 0.2657, 0.2774, 0.2887, 0.2955, 0.3037, 0.3086, 0.3119, 0.3163, 0.3203, 0.3240, 0.3262, 0.3288, 0.3304, 0.3315]
};
export const LIM = { 1: 1, 2: 1, 3: 0.3405 };
export const fret = (d, n) => FRET[d][NS.indexOf(n)];
export const MK = [[0.6, 0.3, 0.1], [0.3, 0.4, 0.3], [0.2, 0.4, 0.4]];
export const SI = { S: 0, W: 1, R: 2 };
export function dist(start, n) { let p = [0, 0, 0]; p[SI[start]] = 1; for (let t = 0; t < n; t++) p = [0, 1, 2].map(j => p.reduce((a, pi, i) => a + pi * MK[i][j], 0)); return p; }
export const STAT = [24 / 61, 22 / 61, 15 / 61];
function walk(d, n) { const r = rng(100 + d), p = [[0, 0, 0]]; for (let i = 0; i < n; i++) { const q = p[p.length - 1].slice(), a = Math.floor(r() * d); q[a] += r() < 0.5 ? -1 : 1; p.push(q); } return p; }
const pct = x => N(Math.round(x * 1000) / 10, 1);

function makeFlat(init) {
  const st = Object.assign({ mode: 'norm', rho: 0, body: 'kugel', k: 2, d: 1, nI: 2, start: 'S', n: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.rho = sl('rho', -0.9, 0.9, 0.1, v => N(v, 1));
    ctl.body = seg('body', ['kugel', 'stein']); ctl.k = sl('k', 1, 4, 1, v => N(10 ** v, 0));
    ctl.d = seg('d', [1, 2, 3]); ctl.nI = sl('nI', 0, 4, 1, v => N(NSTEP[v], 0));
    ctl.start = seg('start', ['S', 'W', 'R']); ctl.n = sl('n', 0, 12, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ norm: ['rho'], mc: ['body', 'k'], polya: ['d', 'nI'], markov: ['start', 'n'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'norm') { see(`n:${st.rho}`); ro = T(STR.roN).split('{rho}').join(N(st.rho, 1)).replace('{r}', N(corr(cloud(st.rho)), 2)); }
    else if (M === 'mc') { const n = 10 ** st.k, i = mcCount(st.body, n), e = 8 * i / n; see(`m:${st.body}:${n}`);
      ro = T(STR.roM).split('{n}').join(N(n, 0)).split('{i}').join(N(i, 0)).replace('{e}', N(e, 3)).replace('{x}', N(VOL[st.body], 3)).replace('{f}', N(Math.abs(e - VOL[st.body]), 3)); }
    else if (M === 'polya') { const n = NSTEP[st.nI]; see(`p:${st.d}:${n}`);
      ro = T(STR.roP).replace('{dim}', T(STR.dO[st.d])).replace('{n}', N(n, 0)).replace('{p}', pct(fret(st.d, n))).replace('{g}', pct(LIM[st.d])); }
    else { see(`k:${st.start}:${st.n}`); const p = dist(st.start, st.n);
      ro = T(STR.roK).replace('{s}', T(STR.startO[st.start])).replace('{n}', N(st.n, 0)).replace('{a}', pct(p[0])).replace('{b}', pct(p[1])).replace('{c}', pct(p[2])); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = () => { line(45, 148, 320, 148, 'stroke:var(--muted)'); line(45, 24, 45, 148, 'stroke:var(--muted)'); };
    if (M === 'norm') {
      title('tN'); const k = 21, cx = 170, cy = 90, X = x => cx + x * k, Y = y => cy - y * k;
      line(X(-3.3), cy, X(3.3), cy, 'stroke:var(--muted);stroke-width:0.6'); line(cx, Y(3.3), cx, Y(-3.3), 'stroke:var(--muted);stroke-width:0.6');
      tx(X(3.3) + 4, cy + 3, 'x', 8, 'start'); tx(cx + 4, Y(3.3) + 6, 'y', 8, 'start');
      if (st.hide) return;
      cloud(st.rho).forEach(([x, y]) => { if (Math.abs(x) < 3.3 && Math.abs(y) < 3.3) s.el('circle', { cx: X(x), cy: Y(y), r: 1.1, style: 'fill:#2f6fae;fill-opacity:0.6' }); });
      line(X(-3.2), Y(-3.2 * st.rho), X(3.2), Y(3.2 * st.rho), 'stroke:#c0392b;stroke-width:1.6');
    } else if (M === 'mc') {
      title('tM'); const X = k => 45 + (k - 0.6) / 3.8 * 270, ex = VOL[st.body], Y = v => 148 - (v - ex + 2) / 4 * 116; axes();
      [1, 2, 3, 4].forEach(k => tx(X(k), 158, N(10 ** k, 0), 7)); [-2, -1, 0, 1, 2].forEach(t => tx(41, Y(ex + t) + 3, N(ex + t, 1), 7, 'end'));
      line(45, Y(ex), 320, Y(ex), 'stroke:#2f8f5b;stroke-dasharray:4 2;stroke-width:1.2'); tx(318, Y(ex) - 4, T(STR.exact) + ' ' + N(ex, 3), 7.5, 'end', '#2f8f5b', 600);
      if (st.hide) return;
      for (let k = 1; k <= st.k; k++) { const e = 8 * mcCount(st.body, 10 ** k) / 10 ** k; s.el('circle', { cx: X(k), cy: Y(Math.max(ex - 2, Math.min(ex + 2, e))), r: k === st.k ? 4 : 3, style: 'fill:#c0392b' }); }
    } else if (M === 'polya') {
      title('tP'); const X = n => 45 + Math.log10(n / 2) / Math.log10(500) * 270, Y = p => 148 - p * 116; axes();
      [2, 10, 100, 1000].forEach(n => tx(X(n), 158, N(n, 0), 7)); [0, 0.25, 0.5, 0.75, 1].forEach(p => tx(41, Y(p) + 3, N(p * 100, 0) + ' %', 7, 'end')); tx(320, 168, T(STR.steps), 7.5, 'end');
      line(45, Y(LIM[3]), 320, Y(LIM[3]), 'stroke:#c0392b;stroke-dasharray:3 2;stroke-width:0.8'); line(45, Y(1), 320, Y(1), 'stroke:var(--muted);stroke-dasharray:3 2;stroke-width:0.8');
      if (st.hide) return;
      [[1, '#2f8f5b'], [2, '#2f6fae'], [3, '#c0392b']].forEach(([d, col]) => { path(NS.map((n, i) => [X(n), Y(FRET[d][i])]), `stroke:${col};stroke-width:${d === st.d ? 2.2 : 1}`); tx(X(1000) - 2, Y(FRET[d][18]) - 4, T(STR.dO[d]), 7.5, 'end', col, 600); });
      s.el('circle', { cx: X(NSTEP[st.nI]), cy: Y(fret(st.d, NSTEP[st.nI])), r: 3.5, style: 'fill:var(--text)' });
    } else {
      title('tK'); const X = n => 45 + n / 12 * 270, Y = p => 148 - p * 116; axes();
      [0, 2, 4, 6, 8, 10, 12].forEach(n => tx(X(n), 158, N(n, 0), 7)); [0, 0.25, 0.5, 0.75, 1].forEach(p => tx(41, Y(p) + 3, N(p * 100, 0) + ' %', 7, 'end')); tx(320, 168, T(STR.day), 7.5, 'end');
      if (st.hide) return;
      const cols = ['#e0a020', '#7f8c8d', '#2f6fae'];
      [0, 1, 2].forEach(j => { const a = []; for (let n = 0; n <= st.n; n++) a.push([X(n), Y(dist(st.start, n)[j])]); if (a.length > 1) path(a, `stroke:${cols[j]};stroke-width:1.8`); a.forEach(p => s.el('circle', { cx: p[0], cy: p[1], r: 1.8, style: `fill:${cols[j]}` })); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'rho', 'body', 'k', 'd', 'nI', 'start', 'n'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { norm: [V(1.5, 1.25, 1.6), V(0, 0.25, 0)], mc: [V(1.8, 1.75, 2.6), V(0, 0.95, 0)], polya: [V(1.4, 1.7, 2.1), V(0, 0.8, 0)], markov: [V(0, 1.5, 2.3), V(0, 0.45, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.norm[0], target: CAM.norm[1], fov: 38, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lineOf = (pts, color, o = {}) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(g, new THREE.LineBasicMaterial(Object.assign({ color }, o))); dyn.add(l); return l; };
  const points = (arr, color, size) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(arr), 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color, size })); dyn.add(p); return p; };
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.rho, st.body, st.k, st.d, st.nI, st.start, st.n, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'norm') {
      const S = 0.25, H = 6.5, Y0 = 0.02, G = 48;
      const base = new THREE.Mesh(new THREE.PlaneGeometry(6.4 * S, 6.4 * S), mat(0xf4f1e6)); base.rotation.x = -Math.PI / 2; base.position.y = Y0; dyn.add(base);
      lineOf([V(-3.2 * S, Y0 + 0.003, 0), V(3.2 * S, Y0 + 0.003, 0)], 0x555555); lineOf([V(0, Y0 + 0.003, -3.2 * S), V(0, Y0 + 0.003, 3.2 * S)], 0x555555);
      label(0, V(3.4 * S, Y0, 0), 'x'); label(1, V(0, Y0, -3.4 * S), 'y');
      if (!st.hide) {
        const g = new THREE.PlaneGeometry(6 * S, 6 * S, G, G), pos = g.attributes.position, col = [];
        for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / S, y = pos.getY(i) / S, f = dens(st.rho, x, y), t = Math.min(1, f / 0.37);
          pos.setZ(i, f * H * S); const c = new THREE.Color().setHSL(0.6 - 0.6 * t, 0.65, 0.5); col.push(c.r, c.g, c.b); }
        g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
        const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.82, roughness: 0.6 })); m.rotation.x = -Math.PI / 2; m.position.y = Y0 + 0.004; dyn.add(m);
        const a = []; cloud(st.rho).forEach(([x, y]) => { if (Math.abs(x) < 3.1 && Math.abs(y) < 3.1) a.push(x * S, Y0 + 0.006, -y * S); }); points(a, 0x1d3f66, 0.022);
        lineOf([V(-3.1 * S, Y0 + 0.008, 3.1 * S * st.rho), V(3.1 * S, Y0 + 0.008, -3.1 * S * st.rho)], 0xc0392b);
      }
    } else if (M === 'mc') {
      const S = 0.45, Y0 = 0.95, n = 10 ** st.k;
      const box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * S, 2 * S, 2 * S)), new THREE.LineBasicMaterial({ color: 0x555555 })); box.position.y = Y0; dyn.add(box);
      const tm = mat(0x9fc4ef, { transparent: true, opacity: 0.25, depthWrite: false });
      if (st.body === 'kugel') { const b = new THREE.Mesh(new THREE.SphereGeometry(S, 40, 24), tm); b.position.y = Y0; dyn.add(b); }
      else { const c1 = new THREE.Mesh(new THREE.CylinderGeometry(S, S, 2 * S, 40, 1, true), tm); c1.rotation.x = Math.PI / 2; c1.position.y = Y0; dyn.add(c1);
        const c2 = new THREE.Mesh(new THREE.CylinderGeometry(S, S, 2 * S, 40, 1, true), tm); c2.position.y = Y0; dyn.add(c2); }
      if (!st.hide) { const ai = [], ao = []; for (let i = 0; i < n; i++) { const p = PTS[i], v = [p[0] * S, Y0 + p[2] * S, p[1] * S]; (inside(st.body, p) ? ai : ao).push(...v); }
        const sz = n <= 100 ? 0.04 : n <= 1000 ? 0.022 : 0.012; points(ai, 0xc0392b, sz); points(ao, 0x8a8f96, sz); }
      label(0, V(0, Y0 + S + 0.12, 0), T(STR.bodyO[st.body]));
    } else if (M === 'polya') {
      const n = NSTEP[st.nI], P = walk(st.d, n), Y0 = 0.8, sc = st.d === 1 ? 0.035 : 0.04;
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.035, 14, 10), mat(0x2f8f5b)); o.position.set(0, Y0, 0); dyn.add(o); label(0, V(0, Y0 + 0.06, 0), T(STR.start0));
      if (!st.hide) {
        const pts = st.d === 1 ? P.map((p, i) => V(p[0] * sc, Y0 + 0.5 - i / n * 1.0, 0)) : P.map(p => V(p[0] * sc, Y0 + p[2] * sc, p[1] * sc));
        if (st.d === 1) { lineOf([V(-0.9, Y0 + 0.5, 0), V(0.9, Y0 + 0.5, 0)], 0x555555); o.position.y = Y0 + 0.5; lb[0].retarget(V(0, Y0 + 0.56, 0)); lineOf([V(0, Y0 + 0.5, 0), V(0, Y0 - 0.5, 0)], 0x2f8f5b, { transparent: true, opacity: 0.5 }); }
        lineOf(pts, 0xc0392b); const e = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), mat(0x222222)); e.position.copy(pts[pts.length - 1]); dyn.add(e);
      }
    } else {
      const p = dist(st.start, st.n), pos = [V(-0.7, 0, 0.25), V(0, 0, -0.45), V(0.7, 0, 0.25)], cols = [0xe0a020, 0x9aa3ad, 0x2f6fae];
      pos.forEach((q, j) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), mat(cols[j])); d.position.set(q.x, 0.02, q.z); dyn.add(d);
        if (!st.hide) { const h = Math.max(0.002, p[j] * 1.1), c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, h, 24), mat(cols[j], { transparent: true, opacity: 0.85 })); c.position.set(q.x, 0.04 + h / 2, q.z); dyn.add(c); }
        label(j, V(q.x, 0.08 + (st.hide ? 0 : p[j] * 1.1), q.z), T(STR.startO[['S', 'W', 'R'][j]]) + (st.hide ? '' : ' ' + pct(p[j]) + ' %')); });
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j) { const a = pos[i], b = pos[j], dir = b.clone().sub(a), len = dir.length(), side = V(-dir.z, 0, dir.x).normalize().multiplyScalar(0.05);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.006 + 0.03 * MK[i][j], 0.006 + 0.03 * MK[i][j], len - 0.5, 10), mat(cols[i], { transparent: true, opacity: 0.55 }));
        cyl.position.copy(a.clone().add(b).multiplyScalar(0.5).add(side)).setY(0.05); cyl.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); dyn.add(cyl);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.03 + 0.03 * MK[i][j], 0.07, 12), mat(cols[i])); tip.position.copy(a.clone().add(dir.clone().multiplyScalar((len - 0.25 + 0.035) / len)).add(side)).setY(0.05); tip.quaternion.copy(cyl.quaternion); dyn.add(tip); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.stoch3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
