/* Reaktionen – Reaktionskinetik quantitativ / 定量反应动力学 / quantitative kinetics (ES module). Particles in a box (unit cube).
   mode 'coll' : A + B → C. nA, nB ∈ {10, 20}. "Messen" runs the particle model for 300 s model time without drawing
                 (fixed seed per setting) and counts A–B collisions → collisions per second. Each collision counts as a
                 reaction (model). Expected ∝ nA·nB; the table keeps every measurement.
   mode 'decay': A → B, order 0 or 1, n0 ∈ {40, 80}. Order 1: each A turns into B with probability k·dt (k = 0.10 /s,
                 t½ = ln 2 / k ≈ 6.9 s). Order 0: B forms at a constant rate of 4 particles/s while A is left (t½ = n0 / 8 s).
                 Live run; the plot shows n(A)(t) and marks the times at which n0/2 and n0/4 are reached.
   mode 'arr'  : Maxwell–Boltzmann energy distribution f(E) ∝ √E·e^(−E/RT); share with E ≥ Ea:
                 P = erfc(√x) + 2·√(x/π)·e^(−x), x = Ea/(RT). T 250…500 K, Ea 10…100 kJ/mol, catalyst lowers Ea by 30 %.
   mode 'seq'  : A → I → P with k1, k2 ∈ {0.05, 0.5} /s (rate equations, Euler steps), live.
   apply(cfg) keys: mode, nA, nB, order, n0, T, Ea, cat, k1, k2, run, hideK (coll: hide the measured values in the table), reset,
     locked (any of 'n', 'order', 'T', 'Ea', 'cat', 'k', 'run')
   seen: coll 'm:<nA>:<nB>' · decay 'half:<order>:<n0>' (n0/2 reached), 'quart:<order>:<n0>' · arr 'T:<T>' (rounded), 'cat'
         · seq 'done:<k1>:<k2>' (95 % P). Registers window.Sims.kin3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  nA: L3('Teilchen A', 'A 粒子数', 'Particles A'), nB: L3('Teilchen B', 'B 粒子数', 'Particles B'),
  meas: L3('Messen (300 s)', '测量（300 s）', 'Measure (300 s)'),
  order: L3('Reaktionsordnung', '反应级数', 'Reaction order'), o0: L3('0. Ordnung', '零级', 'zero order'), o1: L3('1. Ordnung', '一级', 'first order'),
  n0: L3('Anfangszahl A', 'A 的初始粒子数', 'Starting number of A'),
  start: L3('▶ Start', '▶ 开始', '▶ Start'), again: L3('↺ Von vorn', '↺ 重新开始', '↺ From the start'),
  temp: L3('Temperatur', '温度', 'Temperature'), Ea: L3('Aktivierungsenergie', '活化能', 'Activation energy'), cat: L3('Katalysator', '催化剂', 'Catalyst'),
  k1: L3('Schritt 1: A → I', '第 1 步：A → I', 'Step 1: A → I'), k2: L3('Schritt 2: I → P', '第 2 步：I → P', 'Step 2: I → P'),
  slow: L3('langsam', '慢', 'slow'), fast: L3('schnell', '快', 'fast'),
  roColl: L3('A: {a} · B: {b} · {r}', 'A：{a} · B：{b} · {r}', 'A: {a} · B: {b} · {r}'),
  roMeas: L3('gemessen: {v} Stöße A–B pro Sekunde', '测得：每秒 {v} 次 A–B 碰撞', 'measured: {v} A–B collisions per second'),
  roNo: L3('noch nicht gemessen', '尚未测量', 'not measured yet'),
  roDecay: L3('t = {t} s · A: {a} · B: {b}{h}', 't = {t} s · A：{a} · B：{b}{h}', 't = {t} s · A: {a} · B: {b}{h}'),
  roHalf: L3(' · Hälfte nach {h} s', ' · {h} s 后剩一半', ' · half left after {h} s'),
  roArr: L3('T = {T} K · Ea = {E} kJ/mol · Anteil der Teilchen mit E ≥ Ea: {p}', 'T = {T} K · Ea = {E} kJ/mol · 能量 E ≥ Ea 的粒子比例：{p}', 'T = {T} K · Ea = {E} kJ/mol · share of particles with E ≥ Ea: {p}'),
  roSeq: L3('t = {t} s · A: {a} % · I: {i} % · P: {p} %', 't = {t} s · A：{a}% · I：{i}% · P：{p}%', 't = {t} s · A: {a} % · I: {i} % · P: {p} %'),
  tab: L3('Messwerte', '测量值', 'Measurements'), rate: L3('Stöße/s', '碰撞/秒', 'collisions/s'),
  axT: L3('t in s', 't / s', 't in s'), axN: L3('Teilchen', '粒子数', 'particles'), axE: L3('Energie E in kJ/mol', '能量 E / (kJ/mol)', 'energy E in kJ/mol'),
  share: L3('Anteil (logarithmisch)', '比例（对数）', 'share (log scale)'),
  hint: L3('Ziehen: drehen · blau A, orange B', '拖动：旋转 · 蓝色 A，橙色 B', 'Drag: rotate · blue A, orange B'),
  hintDecay: L3('Ziehen: drehen · blau A, grau B', '拖动：旋转 · 蓝色 A，灰色 B', 'Drag: rotate · blue A, grey B'),
  hintSeq: L3('Ziehen: drehen · blau A, orange I, grau P', '拖动：旋转 · 蓝色 A，橙色 I，灰色 P', 'Drag: rotate · blue A, orange I, grey P'),
  hintArr: L3('Ziehen: drehen · Farbe = Energie des Teilchens (blau wenig, rot viel)', '拖动：旋转 · 颜色 = 粒子的能量（蓝色低，红色高）', 'Drag: rotate · colour = energy of the particle (blue low, red high)'),
  schem: L3('Messung', '测量', 'Measurement')
};
const R = 8.314e-3, K1 = 0.10, Z0 = 4;
/** share of particles with E ≥ Ea in a Maxwell–Boltzmann distribution (3 degrees of freedom) */
export function share(Ea, Tk) {
  const x = Ea / (R * Tk);
  const erfc = z => { const t = 1 / (1 + 0.5 * z); return t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); };
  return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x);
}
const fmtP = p => { if (p >= 0.01) return I18N.num(p * 100, 1) + ' %'; const e = Math.floor(Math.log10(p)), m = p / 10 ** e; return I18N.num(m, 1) + ' · 10' + (e < 0 ? '⁻' : '') + String(Math.abs(e)).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''); };
const RP = 0.07;    // particle radius (box half size 1)

/** collision count A–B over `time` s, deterministic */
export function measure(nA, nB, time = 300) {
  let seed = 1000 + nA * 37 + nB * 101; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const P = [...Array(nA + nB)].map((_, i) => ({ s: i < nA ? 'A' : 'B', p: [0, 1, 2].map(() => (rnd() * 2 - 1) * (1 - RP)), v: (() => { const v = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], l = Math.hypot(...v); return v.map(c => c / l * 1.6); })() }));
  const dt = 0.01, d2 = (2 * RP) ** 2; let n = 0;
  for (let t = 0; t < time; t += dt) {
    for (const q of P) for (let a = 0; a < 3; a++) { q.p[a] += q.v[a] * dt; if (q.p[a] > 1 - RP) { q.p[a] = 1 - RP; q.v[a] = -Math.abs(q.v[a]); } if (q.p[a] < -1 + RP) { q.p[a] = -1 + RP; q.v[a] = Math.abs(q.v[a]); } }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], dx = a.p[0] - b.p[0], dy = a.p[1] - b.p[1], dz = a.p[2] - b.p[2];
      if (dx * dx + dy * dy + dz * dz < d2) {
        const nx = dx, ny = dy, nz = dz, rv = (a.v[0] - b.v[0]) * nx + (a.v[1] - b.v[1]) * ny + (a.v[2] - b.v[2]) * nz;
        if (rv < 0) {     // approaching: elastic exchange along the line of centres (equal masses)
          const l2 = nx * nx + ny * ny + nz * nz, f = rv / l2;
          a.v[0] -= f * nx; a.v[1] -= f * ny; a.v[2] -= f * nz; b.v[0] += f * nx; b.v[1] += f * ny; b.v[2] += f * nz;
          if (a.s !== b.s) n++;
        }
      }
    }
  }
  return n / time;
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'coll', nA: 10, nB: 10, order: 1, n0: 80, T: 300, Ea: 50, cat: false, k1: 0.05, k2: 0.5, hideK: false,
    table: [], last: null, run: false, t: 0, parts: [], hist: [], half: null, quart: null, seq: { a: 1, i: 0, p: 0 }, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {}, bMeas, bStart, bAgain, rowRun, timer = null, tick = 0;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const box = () => [0, 1, 2].map(() => (rnd() * 2 - 1) * (1 - RP));
  const vel = (sp = 0.6) => { const v = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], l = Math.hypot(...v); return v.map(c => c / l * sp); };
  function fill() {
    seed = 7; st.t = 0; st.run = false; st.half = null; st.quart = null; st.hist = [];
    if (st.mode === 'coll') st.parts = [...Array(st.nA + st.nB)].map((_, i) => ({ s: i < st.nA ? 'A' : 'B', p: box(), v: vel() }));
    else if (st.mode === 'decay') {   // first order: every particle gets its own exponentially distributed life time, so the run does not depend on the frame rate
      let sd = 167186; const rd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) rd();
      st.acc = 0; st.parts = [...Array(st.n0)].map(() => ({ s: 'A', p: box(), v: vel(0.4), td: -Math.log(rd()) / K1 })); st.hist = [[0, st.n0]]; }
    else if (st.mode === 'seq') { st.seq = { a: 1, i: 0, p: 0 }; st.parts = [...Array(60)].map((_, i) => ({ s: 'A', p: box(), v: vel(0.4), r: rnd() })); st.hist = [[0, 1, 0, 0]]; }
    else st.parts = [...Array(60)].map(() => ({ s: 'E', p: box(), v: vel(), e: 0 }));
    if (st.mode === 'arr') energize();
  }
  function energize() {    // energies from a Maxwell–Boltzmann sample at T (Γ(3/2) via sum of 3 squared normals), speed ∝ √E
    const RT = R * st.T;
    st.parts.forEach(q => { let s = 0; for (let k = 0; k < 3; k++) { const u = Math.max(1e-9, rnd()), w = rnd(); const g = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * w); s += g * g; } q.e = 0.5 * s * RT; const l = Math.hypot(...q.v) || 1, sp = 0.25 * Math.sqrt(q.e / (1.5 * R * 300)) + 0.05; q.v = q.v.map(c => c / l * sp); });
  }
  function move(dt) {
    for (const q of st.parts) for (let a = 0; a < 3; a++) { q.p[a] += q.v[a] * dt; if (q.p[a] > 1 - RP) { q.p[a] = 1 - RP; q.v[a] = -Math.abs(q.v[a]); } if (q.p[a] < -1 + RP) { q.p[a] = -1 + RP; q.v[a] = Math.abs(q.v[a]); } }
  }
  function stepRun(dt) {
    if (!st.run) return;
    st.t += dt;
    if (st.mode === 'decay') {
      const A = st.parts.filter(q => q.s === 'A');
      if (st.order === 1) A.forEach(q => { if (st.t >= q.td) q.s = 'B'; });
      else { st.acc = (st.acc || 0) + Z0 * dt; while (st.acc >= 1) { st.acc -= 1; const left = st.parts.filter(q => q.s === 'A'); if (left.length) left[Math.floor(rnd() * left.length)].s = 'B'; } }
      const nA = st.parts.filter(q => q.s === 'A').length;
      if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] >= 0.2) st.hist.push([st.t, nA]);
      if (st.half == null && nA <= st.n0 / 2) { st.half = st.t; see(`half:${st.order}:${st.n0}`); }
      if (st.quart == null && nA <= st.n0 / 4) { st.quart = st.t; see(`quart:${st.order}:${st.n0}`); }
      if (nA === 0 || st.t > 40) st.run = false;
    } else if (st.mode === 'seq') {
      const s = st.seq, h = dt / 40;
      for (let m = 0; m < 40; m++) { const ra = st.k1 * s.a, ri = st.k2 * s.i; s.a -= ra * h; s.i += (ra - ri) * h; s.p += ri * h; }
      st.parts.forEach(q => { q.s = q.r < s.p ? 'P' : q.r < s.p + s.i ? 'I' : 'A'; });
      if (!st.hist.length || st.t - st.hist[st.hist.length - 1][0] >= 0.25) st.hist.push([st.t, s.a, s.i, s.p]);
      if (s.p >= 0.95) { st.run = false; see(`done:${st.k1}:${st.k2}`); }
      if (st.t > 120) st.run = false;
    }
  }
  function loop() {
    if (timer) return;
    let last = performance.now();
    timer = setInterval(() => {
      if (!svg || !svg.isConnected) { clearInterval(timer); timer = null; return; }
      const now = performance.now(), dt = Math.min(0.06, (now - last) / 1000) * (st.mode === 'seq' ? 4 : 1); last = now;
      move(dt / (st.mode === 'seq' ? 4 : 1)); stepRun(dt);
      if (++tick % 5 === 0 || (st.mode !== 'coll' && st.mode !== 'arr' && st.run)) update(); else if (api) api.changed();
    }, 40);
  }
  const seg = (k, opts, lab, label, after) => {
    ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: opts.map(v => ({ value: v, label: lab(v) })),
      onChange: v => { if (locked(ctl[k].lock)) { ctl[k].set(st[k]); return; } st[k] = v; (after || fill)(); update(); } });
  };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    seg('nA', [10, 20], v => () => String(v), STR.nA); ctl.nA.lock = 'n';
    seg('nB', [10, 20], v => () => String(v), STR.nB); ctl.nB.lock = 'n';
    seg('order', [0, 1], v => () => T(v ? STR.o1 : STR.o0), STR.order); ctl.order.lock = 'order';
    seg('n0', [40, 80], v => () => String(v), STR.n0); ctl.n0.lock = 'n';
    seg('k1', [0.05, 0.5], v => () => T(v < 0.1 ? STR.slow : STR.fast), STR.k1); ctl.k1.lock = 'k';
    seg('k2', [0.05, 0.5], v => () => T(v < 0.1 ? STR.slow : STR.fast), STR.k2); ctl.k2.lock = 'k';
    ctl.T = Controls.slider({ label: () => T(STR.temp), min: 250, max: 500, step: 10, value: st.T, format: v => `${Math.round(v)} K`, onChange: v => { if (locked('T')) return; st.T = Math.round(v); energize(); update(); } });
    ctl.Ea = Controls.slider({ label: () => T(STR.Ea), min: 10, max: 100, step: 5, value: st.Ea, format: v => `${Math.round(v)} kJ/mol`, onChange: v => { if (locked('Ea')) return; st.Ea = Math.round(v); update(); } });
    ctl.cat = Controls.toggle({ label: () => T(STR.cat), value: st.cat, onChange: v => { if (locked('cat')) { ctl.cat.set(st.cat); return; } st.cat = v; update(); } });
    bMeas = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('run')) return;
      const v = measure(st.nA, st.nB); st.last = v;
      st.table = st.table.filter(r => !(r[0] === st.nA && r[1] === st.nB)); st.table.push([st.nA, st.nB, v]);
      see(`m:${st.nA}:${st.nB}`); update();
    } });
    bStart = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('run')) return; if (st.t > 0 && !st.run) fill(); st.run = true; update(); } });
    bAgain = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('run')) return; fill(); update(); } });
    rowRun = el('div', { class: 'lens-ctl' }, bMeas, bStart, bAgain);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.nA.el, ctl.nB.el, ctl.order.el, ctl.n0.el, ctl.k1.el, ctl.k2.el, ctl.T.el, ctl.Ea.el, ctl.cat.el, rowRun, readout);
  }
  const EaEff = () => st.cat ? Math.round(st.Ea * 0.7) : st.Ea;
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    const axes = (X0, Y0, W, H, xl, yl) => {
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted);stroke-width:1.1' });
      s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H, style: 'stroke:var(--muted);stroke-width:1.1' });
      s.txt(X0 + W, Y0 + 24, xl, 9.5, 'end', 'var(--muted)', 600); s.txt(4, 11, yl, 9.5, 'start', 'var(--muted)', 600);
    };
    if (st.mode === 'coll') {
      s.txt(150, 14, T(STR.tab), 10.5, 'middle', 'var(--muted)', 700);
      const cols = [40, 110, 220];
      ['n(A)', 'n(B)', T(STR.rate)].forEach((h, i) => s.txt(cols[i], 34, h, 10.5, 'middle', 'var(--ink)', 700));
      s.el('line', { x1: 14, y1: 40, x2: 286, y2: 40, style: 'stroke:var(--muted)' });
      st.table.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach((r, i) => {
        const y = 56 + i * 16, on = r[0] === st.nA && r[1] === st.nB;
        [String(r[0]), String(r[1]), st.hideK ? '?' : I18N.num(r[2], 1)].forEach((t, k) => s.txt(cols[k], y, t, 10.5, 'middle', on ? '#2f6fae' : 'var(--ink)', on ? 700 : 500));
      });
      if (!st.table.length) s.txt(150, 70, T(STR.roNo), 10, 'middle', 'var(--muted)', 600);
    } else if (st.mode === 'decay') {
      const X0 = 34, Y0 = 160, W = 250, H = 140, tm = 40, px = t => X0 + W * t / tm, py = n => Y0 - H * n / 80;
      axes(X0, Y0, W, H, T(STR.axT), T(STR.axN) + ' A');
      for (let t = 0; t <= tm; t += 10) s.txt(px(t), Y0 + 12, String(t), 9, 'middle', 'var(--muted)', 600);
      [20, 40, 60, 80].forEach(n => s.txt(X0 - 4, py(n) + 3, String(n), 9, 'end', 'var(--muted)', 600));
      [[st.n0 / 2, st.half], [st.n0 / 4, st.quart]].forEach(([n, t]) => {
        s.el('line', { x1: X0, y1: py(n), x2: X0 + W, y2: py(n), style: 'stroke:var(--muted);stroke-dasharray:3 3;stroke-opacity:0.5' });
        if (t != null) { s.el('line', { x1: px(t), y1: py(n), x2: px(t), y2: Y0, style: 'stroke:#d0632c;stroke-dasharray:3 2' }); s.txt(px(t) + 3, Y0 - 4, I18N.num(t, 1) + ' s', 9, 'start', '#b4521f', 700); }
      });
      if (st.hist.length > 1) s.el('polyline', { points: st.hist.map(([t, n]) => `${px(t)},${py(n)}`).join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
    } else if (st.mode === 'arr') {
      const X0 = 30, Y0 = 150, W = 165, H = 120, Em = 30, ea = EaEff();
      const f = (E, Tk) => { const RT = R * Tk; return 2 * Math.sqrt(E / Math.PI) * RT ** -1.5 * Math.exp(-E / RT); };
      const fm = f(R * 250 / 2, 250) * 1.05, px = E => X0 + W * E / Em, py = v => Y0 - H * v / fm;
      axes(X0, Y0, W, H, T(STR.axE), 'f(E)');
      for (let E = 0; E <= Em; E += 10) s.txt(px(E), Y0 + 12, String(E), 9, 'middle', 'var(--muted)', 600);
      const pts = [], ref = [];
      for (let i = 0; i <= 120; i++) { const E = Em * i / 120; pts.push(`${px(E)},${py(f(E, st.T))}`); ref.push(`${px(E)},${py(f(E, 300))}`); }
      if (st.T !== 300) s.el('polyline', { points: ref.join(' '), style: 'fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3' });
      if (ea < Em) {
        const tail = [`${px(ea)},${Y0}`]; for (let i = 0; i <= 40; i++) { const E = ea + (Em - ea) * i / 40; tail.push(`${px(E)},${py(f(E, st.T))}`); } tail.push(`${px(Em)},${Y0}`);
        s.el('polygon', { points: tail.join(' '), style: 'fill:#d0632c;fill-opacity:0.45' });
        s.el('line', { x1: px(ea), y1: Y0, x2: px(ea), y2: Y0 - H, style: 'stroke:#d0632c;stroke-width:1.4' });
        s.txt(px(ea) + 3, Y0 - H + 8, 'Ea', 10, 'start', '#b4521f', 700);
      } else s.txt(X0 + W - 2, Y0 - H + 8, 'Ea = ' + ea + ' →', 10, 'end', '#b4521f', 700);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      // log bar of the share
      const LX = 230, LY0 = 160, LH = 140, ly = p => LY0 - LH * (Math.log10(p) + 16) / 16;
      s.txt(262, 11, T(STR.share), 9.5, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: LX, y1: LY0, x2: LX, y2: LY0 - LH, style: 'stroke:var(--muted)' });
      [0, -4, -8, -12, -16].forEach(e => { s.el('line', { x1: LX - 3, y1: ly(10 ** e), x2: LX, y2: ly(10 ** e), style: 'stroke:var(--muted)' }); s.txt(LX - 5, ly(10 ** e) + 3, e ? '10' + (e < 0 ? '⁻' : '') + String(-e).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('') : '1', 8.5, 'end', 'var(--muted)', 600); });
      const p = Math.max(1e-16, share(ea, st.T));
      s.el('rect', { x: LX + 6, y: ly(p), width: 22, height: LY0 - ly(p), style: 'fill:#d0632c;fill-opacity:0.7' });
      s.txt(LX + 32, ly(p) + 3, fmtP(share(ea, st.T)), 9, 'start', '#b4521f', 700);
    } else {
      const X0 = 34, Y0 = 160, W = 250, H = 140, tm = 60, px = t => X0 + W * Math.min(t, tm) / tm, py = c => Y0 - H * c;
      axes(X0, Y0, W, H, T(STR.axT), '%');
      for (let t = 0; t <= tm; t += 20) s.txt(px(t), Y0 + 12, String(t), 9, 'middle', 'var(--muted)', 600);
      [0.5, 1].forEach(c => s.txt(X0 - 4, py(c) + 3, String(c * 100), 9, 'end', 'var(--muted)', 600));
      [['#2f6fae', 1, 'A'], ['#e07a2a', 2, 'I'], ['#6b7480', 3, 'P']].forEach(([c, k, n]) => {
        if (st.hist.length > 1) s.el('polyline', { points: st.hist.filter(h => h[0] <= tm).map(h => `${px(h[0])},${py(h[k])}`).join(' '), style: `fill:none;stroke:${c};stroke-width:2` });
        s.el('line', { x1: 160 + 32 * k, y1: 9, x2: 172 + 32 * k, y2: 9, style: `stroke:${c};stroke-width:2.5` }); s.txt(176 + 32 * k, 12, n, 10, 'start', c, 700);
      });
    }
  }
  function update() {
    const show = (k, on) => { ctl[k].el.style.display = on ? '' : 'none'; };
    show('nA', st.mode === 'coll' && !locked('n')); show('nB', st.mode === 'coll' && !locked('n'));
    show('order', st.mode === 'decay' && !locked('order')); show('n0', st.mode === 'decay' && !locked('n'));
    show('k1', st.mode === 'seq' && !locked('k')); show('k2', st.mode === 'seq' && !locked('k'));
    show('T', st.mode === 'arr'); show('Ea', st.mode === 'arr' && !locked('Ea')); show('cat', st.mode === 'arr' && !locked('cat'));
    ctl.T.disable(locked('T'));
    ['nA', 'nB', 'order', 'n0', 'k1', 'k2'].forEach(k => ctl[k].set(st[k]));
    ctl.T.set(st.T); ctl.Ea.set(st.Ea); ctl.cat.set(st.cat);
    bMeas.style.display = st.mode === 'coll' ? '' : 'none';
    bStart.style.display = bAgain.style.display = st.mode === 'decay' || st.mode === 'seq' ? '' : 'none';
    rowRun.style.display = locked('run') || st.mode === 'arr' ? 'none' : '';
    bMeas.textContent = T(STR.meas); bStart.textContent = T(STR.start); bAgain.textContent = T(STR.again);
    bStart.disabled = st.run;
    if (st.mode === 'arr') { see('T:' + st.T); if (st.cat) see('cat'); }
    let ro;
    if (st.mode === 'coll') { const m = st.table.find(r => r[0] === st.nA && r[1] === st.nB); ro = T(STR.roColl).replace('{a}', st.nA).replace('{b}', st.nB).replace('{r}', m ? (st.hideK ? '?' : T(STR.roMeas).replace('{v}', I18N.num(m[2], 1))) : T(STR.roNo)); }
    else if (st.mode === 'decay') { const a = st.parts.filter(q => q.s === 'A').length; ro = T(STR.roDecay).replace('{t}', I18N.num(st.t, 1)).replace('{a}', a).replace('{b}', st.n0 - a).replace('{h}', st.half != null ? T(STR.roHalf).replace('{h}', I18N.num(st.half, 1)) : ''); }
    else if (st.mode === 'arr') ro = T(STR.roArr).replace('{T}', st.T).replace('{E}', EaEff()).replace('{p}', fmtP(share(EaEff(), st.T)));
    else ro = T(STR.roSeq).replace('{t}', I18N.num(st.t, 0)).replace('{a}', Math.round(st.seq.a * 100)).replace('{i}', Math.round(st.seq.i * 100)).replace('{p}', Math.round(st.seq.p * 100));
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); fill(); update(); api = a; loop(); },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.table = []; }
      let refill = false;
      ['mode', 'nA', 'nB', 'order', 'n0', 'k1', 'k2'].forEach(k => { if (k in cfg && cfg[k] !== st[k]) { st[k] = cfg[k]; refill = true; } });
      ['T', 'Ea', 'cat'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hideK = !!cfg.hideK;
      if (refill || cfg.restart || !st.parts.length) fill();
      if (st.mode === 'arr') energize();
      if ('run' in cfg) st.run = cfg.run;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update(); loop();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0, 0.95, 2.1), target: V(0, 0.42, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const S = 0.36, box = new THREE.Group(); box.position.set(0, 0.06 + S, 0); box.scale.setScalar(S); scene.add(box);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.12, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  box.add(new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), glass));
  box.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)), new THREE.LineBasicMaterial({ color: 0x7d8893 })));
  const g = new THREE.SphereGeometry(RP, 16, 12);
  const M = { A: new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.35 }), B: new THREE.MeshStandardMaterial({ color: 0xe07a2a, roughness: 0.35 }),
    I: new THREE.MeshStandardMaterial({ color: 0xe07a2a, roughness: 0.35 }), P: new THREE.MeshStandardMaterial({ color: 0x8a929c, roughness: 0.35 }) };
  const decayB = new THREE.MeshStandardMaterial({ color: 0x8a929c, roughness: 0.35 });
  const eMats = [...Array(8)].map((_, i) => new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.62 - 0.62 * i / 7, 0.75, 0.5), roughness: 0.35 }));
  const meshes = [];
  bench.onFrame(() => {
    const st = flat.state;
    while (meshes.length < st.parts.length) { const m = new THREE.Mesh(g, M.A); m.castShadow = true; box.add(m); meshes.push(m); }
    meshes.forEach((m, i) => {
      const q = st.parts[i]; m.visible = !!q; if (!q) return;
      m.position.set(...q.p);
      if (st.mode === 'arr') { const k = Math.max(0, Math.min(7, Math.floor(q.e / (1.5 * R * 300) * 2.3))); m.material = eMats[k]; }
      else m.material = st.mode === 'decay' && q.s === 'B' ? decayB : M[q.s];
    });
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.kin3d = init => {
  const flat = makeFlat(init);
  return wrap3d(flat, createView, () => STR.schem, ({ arr: STR.hintArr, decay: STR.hintDecay, seq: STR.hintSeq })[init && init.mode] || STR.hint);
};
