/* Mechanik – spezielle Relativitätstheorie / 狭义相对论 / special relativity (ES module).
   mode 'clock' : two light clocks (mirror distance 1,5 m → one tick Δt₀ = 2 · 1,5 m / c = 10 ns in the rest frame of the clock),
                  one on a station, one on a rocket moving with v = β·c (β = 0 / 0,6 / 0,8 / 0,866 = √3/2; γ = 1 / 1,25 / 1,667 / 2).
                  frame 'earth': station at rest, rocket moves; frame 'ship': rocket at rest, station moves the other way.
                  "Start" runs until the clock at rest in the chosen frame has ticked 10 times; the moving clock then shows 10/γ ticks
                  (8 / 6 / 5). Shown in slow motion.
   mode 'length': rocket with rest length L₀ = 100 m and a station platform of rest length 100 m. The object moving in the chosen frame
                  is contracted to L = L₀ / γ (80 / 60 / 50 m).
   mode 'muon'  : 1000 muons, created 10 km above the ground, fly down with v = bm·c (bm = 0,98 / 0,995 / 0,999; γ = 5,03 / 10,0 / 22,4).
                  Half-life in the muon's rest frame t½ = 1,5 μs, c = 3,00·10⁸ m/s.
                  mframe 'classic': Newton, no time dilation: flight 33,5 μs (β = 0,995) = 22,3 t½ → 0,00002 % arrive.
                  mframe 'earth'  : the muon clock runs slow: 33,5 μs / γ = 3,35 μs = 2,23 t½ → 21 %.
                  mframe 'muon'   : the atmosphere is contracted to 10 km / γ = 999 m and rushes past: 999 m / v = 3,35 μs → 21 %.
   apply(cfg) keys: mode, b, frame, bm, mframe, hideT (hide γ-results: moving tick time, contracted length, muon result), reset,
     locked (any of 'b', 'frame', 'run', 'bm', 'mframe', 'mrun')
   seen: 'c:<frame>:<β×100>' (clock run finished, 10 ticks of the resting clock) · 'L:<frame>:<β×100>' (length shown, β > 0)
     · 'mu:<mframe>:<bm×1000>' (muon flight finished). Registers window.Sims.rel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  b: L3('Geschwindigkeit v', '速度 v', 'Speed v'), frame: L3('Bezugssystem', '参考系', 'Frame of reference'),
  fE: L3('Station ruht', '站台静止', 'Station at rest'), fS: L3('Rakete ruht', '火箭静止', 'Rocket at rest'),
  run: L3('▶ Start (10 Ticks der ruhenden Uhr)', '▶ 开始（静止的钟走 10 下）', '▶ Start (10 ticks of the clock at rest)'),
  reset: L3('↺ Zurücksetzen', '↺ 重置', '↺ Reset'),
  bm: L3('Geschwindigkeit der Myonen', 'μ 子的速度', 'Speed of the muons'), mframe: L3('Rechnung / Bezugssystem', '计算方式 / 参考系', 'Calculation / frame'),
  mC: L3('Newton (ohne Relativität)', '牛顿力学（不考虑相对论）', 'Newton (no relativity)'), mE: L3('Erde ruht', '地球静止', 'Earth at rest'), mM: L3('Myon ruht', 'μ 子静止', 'Muon at rest'),
  mrun: L3('▶ Myonen starten', '▶ 发射 μ 子', '▶ Start the muons'),
  station: L3('Station', '站台', 'station'), rocket: L3('Rakete', '火箭', 'rocket'), ticks: L3('{n} Ticks', '{n} 下', '{n} ticks'),
  roC: L3('β = v / c = {b} · γ = 1 / √(1 − β²) = {g} · ruhende Uhr ({r}): {nr} Ticks à Δt₀ = 10 ns · bewegte Uhr ({m}): {nm} Ticks à Δt = {dt}',
    'β = v / c = {b} · γ = 1 / √(1 − β²) = {g} · 静止的钟（{r}）：{nr} 下，每下 Δt₀ = 10 ns · 运动的钟（{m}）：{nm} 下，每下 Δt = {dt}',
    'β = v / c = {b} · γ = 1 / √(1 − β²) = {g} · clock at rest ({r}): {nr} ticks of Δt₀ = 10 ns · moving clock ({m}): {nm} ticks of Δt = {dt}'),
  roL: L3('β = {b} · γ = {g} · Eigenlänge von Rakete und Bahnsteig: L₀ = 100 m · bewegt ({m}): L = L₀ / γ = {L}',
    'β = {b} · γ = {g} · 火箭和站台的固有长度：L₀ = 100 m · 运动的（{m}）：L = L₀ / γ = {L}',
    'β = {b} · γ = {g} · proper length of rocket and platform: L₀ = 100 m · moving ({m}): L = L₀ / γ = {L}'),
  roM: L3('β = {b} · γ = {g} · Halbwertszeit im Ruhesystem des Myons: 1,5 μs · {x}', 'β = {b} · γ = {g} · μ 子静止系中的半衰期：1.5 μs · {x}', 'β = {b} · γ = {g} · half-life in the rest frame of the muon: 1.5 μs · {x}'),
  xC: L3('Strecke 10 km, Flugzeit {t} μs = {h} Halbwertszeiten → am Boden: {p}', '路程 10 km，飞行时间 {t} μs = {h} 个半衰期 → 到达地面：{p}', 'distance 10 km, flight time {t} μs = {h} half-lives → at the ground: {p}'),
  xE: L3('Strecke 10 km, Flugzeit {t} μs · die Myon-Uhr geht langsamer: {t} μs / γ = {tm} μs = {h} Halbwertszeiten → am Boden: {p}',
    '路程 10 km，飞行时间 {t} μs · μ 子的钟走得慢：{t} μs / γ = {tm} μs = {h} 个半衰期 → 到达地面：{p}',
    'distance 10 km, flight time {t} μs · the muon clock runs slow: {t} μs / γ = {tm} μs = {h} half-lives → at the ground: {p}'),
  xM: L3('die Atmosphäre ist verkürzt: 10 km / γ = {d} · Zeit, bis der Boden ankommt: {tm} μs = {h} Halbwertszeiten → am Boden: {p}',
    '大气层变短了：10 km / γ = {d} · 地面到达所需时间：{tm} μs = {h} 个半衰期 → 到达地面：{p}',
    'the atmosphere is contracted: 10 km / γ = {d} · time until the ground arrives: {tm} μs = {h} half-lives → at the ground: {p}'),
  left: L3('noch {n} von 1000', '还剩 {n} / 1000', '{n} of 1000 left'), h10: L3('Entstehung in 10 km Höhe', '在 10 km 高处产生', 'created at 10 km altitude'),
  det: L3('Detektor', '探测器', 'detector'),
  sMov: L3('Lichtweg in der bewegten Uhr', '运动的钟里光走的路径', 'Light path in the moving clock'), sRest: L3('ruhende Uhr', '静止的钟', 'clock at rest'),
  sLen: L3('Längen im Vergleich', '长度比较', 'Lengths compared'), own: L3('Eigenlänge L₀', '固有长度 L₀', 'proper length L₀'), meas: L3('bewegt gemessen L', '运动时测得 L', 'measured moving L'),
  sMu: L3('Anzahl der Myonen während des Flugs', '飞行过程中 μ 子的数目', 'Number of muons during the flight'), path: L3('zurückgelegter Anteil der Strecke', '已飞过的路程比例', 'fraction of the distance covered'),
  hint: L3('Ziehen: drehen', '拖动：旋转视角', 'Drag: rotate'), schem: L3('Skizze', '示意图', 'Sketch')
};
const BS = [0, 0.6, 0.8, Math.sqrt(3) / 2];
export const gam = b => 1 / Math.sqrt(1 - b * b);
const b100 = b => Math.round(b * 100);
const C = 3e8, H = 10000, TH = 1.5e-6;
export function muon(bm, mf) {
  const g = gam(bm), t = H / (bm * C), tm = mf === 'classic' ? t : t / g;
  return { g, t, tm, hl: tm / TH, frac: 0.5 ** (tm / TH), d: mf === 'muon' ? H / g : H };
}
const T0S = 0.625, CS = 1.6, HM = 0.5;          // scene: one tick at rest 0.625 s, light 1.6 units/s, mirror distance 0.5 units
const fmtB = b => b > 0.86 && b < 0.87 ? N(0.866, 3) : N(b, 1);
const fmtPct = p => {
  const x = p * 100;
  if (x >= 1) return N(x, 0) + ' %';
  if (x >= 0.01) return N(x, 2) + ' %';
  const d = Math.max(0, -Math.floor(Math.log10(x)));
  return N(x, d) + ' %';
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'clock', b: 0.6, frame: 'earth', run: false, t: 0, lt: 0, bm: 0.995, mframe: 'earth', mrun: false, mp: 0,
    hideT: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {}, bRun, bReset, bMrun, bMreset, rowC, rowM, timer = null;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) { st.seen.push(x); return true; } return false; };
  const ticks = () => { const g = gam(st.b); return { nr: Math.floor(st.t / T0S + 1e-6), nm: Math.floor(st.t / (g * T0S) + 1e-6) }; };
  function loop() {
    if (timer) return;
    let last = performance.now();
    timer = setInterval(() => {
      if (!svg || !svg.isConnected) { clearInterval(timer); timer = null; return; }
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (st.mode === 'clock' && st.run) {
        st.t += dt;
        if (st.t >= 10 * T0S) { st.t = 10 * T0S; st.run = false; see(`c:${st.frame}:${b100(st.b)}`); update(); }
        else readout.textContent = roClock();
      } else if (st.mode === 'length') st.lt += dt;
      else if (st.mode === 'muon' && st.mrun) {
        st.mp += dt / 4;
        if (st.mp >= 1) { st.mp = 1; st.mrun = false; see(`mu:${st.mframe}:${Math.round(st.bm * 1000)}`); update(); }
        else { readout.textContent = roMuon(); draw(); }
      }
    }, 40);
  }
  const seg = (k, opts, lab, label, lock) => {
    ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: opts.map(v => ({ value: v, label: lab(v) })),
      onChange: v => { if (locked(lock)) { ctl[k].set(st[k]); return; } st[k] = v; onSet(k); update(); } });
  };
  function onSet(k) {
    if (k === 'b' || k === 'frame') { st.run = false; st.t = 0; st.lt = 0; }
    if (k === 'bm' || k === 'mframe') { st.mrun = false; st.mp = 0; }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    seg('b', BS, v => () => v === 0 ? '0' : fmtB(v) + ' c', STR.b, 'b');
    seg('frame', ['earth', 'ship'], v => () => T(v === 'earth' ? STR.fE : STR.fS), STR.frame, 'frame');
    seg('bm', [0.98, 0.995, 0.999], v => () => N(v, 3) + ' c', STR.bm, 'bm');
    seg('mframe', ['classic', 'earth', 'muon'], v => () => T(v === 'classic' ? STR.mC : v === 'earth' ? STR.mE : STR.mM), STR.mframe, 'mframe');
    const btn = fn => el('button', { type: 'button', class: 'btn btn-small', onclick: fn });
    bRun = btn(() => { if (locked('run') || st.run) return; if (st.t >= 10 * T0S - 1e-9) st.t = 0; st.run = true; update(); });
    bReset = btn(() => { if (locked('run')) return; st.run = false; st.t = 0; update(); });
    bMrun = btn(() => { if (locked('mrun') || st.mrun) return; st.mp = 0; st.mrun = true; update(); });
    bMreset = btn(() => { if (locked('mrun')) return; st.mrun = false; st.mp = 0; update(); });
    rowC = el('div', { class: 'lens-ctl' }, bRun, bReset); rowM = el('div', { class: 'lens-ctl' }, bMrun, bMreset);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.b.el, ctl.frame.el, rowC, ctl.bm.el, ctl.mframe.el, rowM, readout);
  }
  const names = () => st.frame === 'earth' ? [T(STR.station), T(STR.rocket)] : [T(STR.rocket), T(STR.station)];
  function roClock() {
    const g = gam(st.b), { nr, nm } = ticks(), [r, m] = names();
    return T(STR.roC).replace('{b}', st.b === 0 ? '0' : fmtB(st.b)).replace('{g}', st.hideT ? '?' : N(g, 2)).replace('{r}', r).replace('{nr}', nr)
      .replace('{m}', m).replace('{nm}', st.hideT ? '?' : nm).replace('{dt}', st.hideT ? '?' : N(10 * g, 1) + ' ns');
  }
  function roMuon() {
    const r = muon(st.bm, st.mframe), done = st.mp >= 1;
    const p = st.hideT && !done ? '?' : done ? fmtPct(r.frac) : '…';
    const x = st.mframe === 'classic' ? STR.xC : st.mframe === 'earth' ? STR.xE : STR.xM;
    return T(STR.roM).replace('{b}', N(st.bm, 3)).replace('{g}', N(r.g, 2)).replace('{x}',
      T(x).replaceAll('{t}', N(r.t * 1e6, 1)).replace('{tm}', N(r.tm * 1e6, 2)).replace('{h}', N(r.hl, 2)).replace('{p}', p)
        .replace('{d}', N(r.d, 0) + ' m'));
  }
  function arrow(s, x1, y1, x2, y2, col, w = 2) {
    s.el('line', { x1, y1, x2, y2, style: `stroke:${col};stroke-width:${w}` });
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
    s.el('polygon', { points: `${x2},${y2} ${x2 - h * Math.cos(a - 0.4)},${y2 - h * Math.sin(a - 0.4)} ${x2 - h * Math.cos(a + 0.4)},${y2 - h * Math.sin(a + 0.4)}`, style: `fill:${col}` });
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'clock') {
      const g = gam(st.b), h = 62, Y0 = 150, Y1 = Y0 - h, bg = st.b * g * h;
      s.txt(150, 14, T(STR.sMov), 10, 'middle', 'var(--muted)', 600);
      // clock at rest
      s.el('line', { x1: 30, y1: Y0, x2: 30, y2: Y1, style: 'stroke:#2f6fae;stroke-width:2' });
      [Y0, Y1].forEach(y => s.el('line', { x1: 20, y1: y, x2: 40, y2: y, style: 'stroke:#555;stroke-width:3' }));
      s.txt(30, Y0 + 14, T(STR.sRest), 9, 'middle', 'var(--muted)', 600);
      s.txt(36, (Y0 + Y1) / 2, 'c·Δt₀/2', 9, 'start', '#2f6fae', 700);
      if (st.hideT) { s.txt(150, (Y0 + Y1) / 2, '?', 28, 'middle', '#b4521f', 700); s.txt(290, 40, 'Δt₀ = 10 ns', 9.5, 'end', '#2f6fae', 700); return; }
      // moving clock triangle
      const x0 = 150 - bg, xm = 150, x1 = 150 + bg;
      [x0, x1].forEach(x => s.el('line', { x1: x - 10, y1: Y0, x2: x + 10, y2: Y0, style: 'stroke:#555;stroke-width:3' }));
      s.el('line', { x1: xm - 10, y1: Y1, x2: xm + 10, y2: Y1, style: 'stroke:#555;stroke-width:3' });
      s.el('polyline', { points: `${x0},${Y0} ${xm},${Y1} ${x1},${Y0}`, style: 'fill:none;stroke:#d0632c;stroke-width:2.2' });
      if (st.b > 0) {
        s.el('line', { x1: xm, y1: Y0, x2: xm, y2: Y1, style: 'stroke:#2f6fae;stroke-width:1.2;stroke-dasharray:3 3' });
        s.el('line', { x1: x0, y1: Y0 + 4, x2: xm, y2: Y0 + 4, style: 'stroke:#1a9a4a;stroke-width:1.6' });
        s.txt((x0 + xm) / 2, Y0 + 16, 'v·Δt/2', 9, 'middle', '#1a9a4a', 700);
        s.txt((x0 + xm) / 2 - 6, (Y0 + Y1) / 2 - 4, 'c·Δt/2', 9, 'end', '#b4521f', 700);
        s.txt(xm + 4, (Y0 + Y1) / 2 + 14, 'c·Δt₀/2', 9, 'start', '#2f6fae', 700);
      }
      s.txt(150, 182, '(c·Δt/2)² = (c·Δt₀/2)² + (v·Δt/2)²  →  Δt = γ · Δt₀', 9.5, 'middle', 'var(--ink, #333)', 700);
      s.txt(290, 40, 'Δt₀ = 10 ns', 9.5, 'end', '#2f6fae', 700);
      s.txt(290, 54, 'Δt = ' + (st.hideT ? '?' : N(10 * g, 1) + ' ns'), 9.5, 'end', '#b4521f', 700);
    } else if (st.mode === 'length') {
      const g = gam(st.b), W = 200, x0 = 60;
      s.txt(150, 16, T(STR.sLen), 10, 'middle', 'var(--muted)', 600);
      const bar = (y, w, col, lab, val) => {
        s.el('rect', { x: x0, y, width: w, height: 18, rx: 3, style: `fill:${col};opacity:0.85` });
        s.txt(x0, y - 5, lab, 9.5, 'start', col, 700); s.txt(x0 + w + 5, y + 13, val, 9.5, 'start', col, 700);
      };
      bar(50, W, '#2f6fae', T(STR.own), '100 m');
      bar(110, st.hideT ? W : W / g, '#d0632c', T(STR.meas), st.hideT ? '?' : N(100 / g, 0) + ' m');
      s.txt(150, 172, 'L = L₀ · √(1 − v²/c²) = L₀ / γ', 10, 'middle', 'var(--ink, #333)', 700);
    } else {
      const X0 = 40, Y0 = 150, W = 240, Hh = 115, r = muon(st.bm, st.mframe);
      s.txt(150, 14, T(STR.sMu), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - Hh, style: 'stroke:var(--muted)' });
      [0, 500, 1000].forEach(n => s.txt(X0 - 4, Y0 - Hh * n / 1000 + 3, String(n), 9, 'end', 'var(--muted)', 600));
      [0, 0.5, 1].forEach(f => s.txt(X0 + W * f, Y0 + 12, N(f * 100, 0) + ' %', 9, 'middle', 'var(--muted)', 600));
      s.txt(X0 + W, Y0 + 26, T(STR.path), 9, 'end', 'var(--muted)', 600);
      const pEnd = st.hideT ? 0 : st.mp, pts = [];
      for (let i = 0; i <= 60; i++) { const f = pEnd * i / 60; pts.push(`${X0 + W * f},${Y0 - Hh * r.frac ** f}`); }
      if (pEnd > 0) s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#7a3fb0;stroke-width:2.2' });
      if (pEnd > 0) s.txt(X0 + W * pEnd, Y0 - Hh * r.frac ** pEnd - 7, String(Math.round(1000 * r.frac ** pEnd)), 9.5, 'middle', '#7a3fb0', 700);
    }
  }
  function update() {
    const show = (c, on) => { c.style.display = on ? '' : 'none'; };
    const m = st.mode;
    show(ctl.b.el, m !== 'muon' && !locked('b')); show(ctl.frame.el, m !== 'muon' && !locked('frame')); show(rowC, m === 'clock' && !locked('run'));
    show(ctl.bm.el, m === 'muon' && !locked('bm')); show(ctl.mframe.el, m === 'muon' && !locked('mframe')); show(rowM, m === 'muon' && !locked('mrun'));
    ['b', 'frame', 'bm', 'mframe'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    bRun.textContent = T(STR.run); bReset.textContent = T(STR.reset); bRun.disabled = st.run; bReset.disabled = !st.run && st.t === 0;
    bMrun.textContent = T(STR.mrun); bMreset.textContent = T(STR.reset); bMrun.disabled = st.mrun; bMreset.disabled = !st.mrun && st.mp === 0;
    let ro = '';
    if (m === 'clock') ro = roClock();
    else if (m === 'length') {
      if (st.b > 0) see(`L:${st.frame}:${b100(st.b)}`);
      const g = gam(st.b), [, mv] = names();
      ro = T(STR.roL).replace('{b}', st.b === 0 ? '0' : fmtB(st.b)).replace('{g}', st.hideT ? '?' : N(g, 2)).replace('{m}', mv).replace('{L}', st.hideT ? '?' : N(100 / g, 0) + ' m');
    } else ro = roMuon();
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; loop(); },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'b', 'frame', 'bm', 'mframe'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('b' in cfg || 'frame' in cfg || 'mode' in cfg) { st.run = false; st.t = 0; st.lt = 0; }
      if ('bm' in cfg || 'mframe' in cfg || 'mode' in cfg) { st.mrun = false; st.mp = 0; }
      st.hideT = !!cfg.hideT;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update(); loop();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.3, 3.4), target: V(0, 0.45, 0), fov: 34, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls, table } = bench;
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const darkM = std(0x3a3f46), metalM = std(0xb8bcc2, { metalness: 0.7, roughness: 0.3 }), mirM = std(0xdde6ee, { metalness: 0.9, roughness: 0.12 });
  const glowM = new THREE.MeshBasicMaterial({ color: 0xffd23a });
  const ball = new THREE.SphereGeometry(1, 16, 12);
  const at = (m, o) => { if (o.position) m.position.copy(o.position); if (o.rotation) m.rotation.copy(o.rotation); if (o.scale) m.scale.copy(o.scale); return m; };
  const groups = { clock: new THREE.Group(), length: new THREE.Group(), muon: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));

  // ---- light clocks
  function lightClock(parent, col) {
    const g = new THREE.Group(); parent.add(g);
    [0, HM].forEach(y => g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.015, 0.2), mirM), { position: V(0, y + 0.0075, 0) })));
    [-1, 1].forEach(sx => g.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.012, HM + 0.02, 0.012), std(col)), { position: V(sx * 0.13, HM / 2, -0.09) })));
    const ph = new THREE.Mesh(ball, glowM); ph.scale.setScalar(0.022); g.add(ph);
    const n = 48, pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const trail = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xe0a000 })); parent.add(trail);
    return { g, ph, trail, pos, n };
  }
  const CG = groups.clock;
  const station = new THREE.Group(); CG.add(station);
  station.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.45), std(0x8a8f96)), { position: V(0, 0.04, 0) }));
  const clkA = lightClock(station, 0x2f6fae); clkA.g.position.set(0, 0.08, 0);
  const rocket = new THREE.Group(); CG.add(rocket);
  rocket.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.4), std(0xd0632c)), { position: V(0, 0.05, 0) }));
  rocket.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 20), std(0xb4521f)), { position: V(0.53, 0.06, 0), rotation: new THREE.Euler(0, 0, -Math.PI / 2) }));
  [-1, 1].forEach(sz => rocket.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.02), std(0x555555)), { position: V(-0.36, 0.1, sz * 0.2) })));
  const clkB = lightClock(rocket, 0xd0632c); clkB.g.position.set(0, 0.1, 0);
  const labA = bench.label(V(0, 0.75, 0), { offset: V(0, 0.05, 0) }), labB = bench.label(V(0, 0.75, 0), { offset: V(0, 0.05, 0) });
  const ZA = 0.15, ZB = -0.15, YB = 0.82;

  // ---- length: 100 m = 2 units
  const LG = groups.length, LU = 2.0;
  const plat = new THREE.Group(); LG.add(plat);
  plat.add(at(new THREE.Mesh(new THREE.BoxGeometry(LU, 0.06, 0.35), std(0x8a8f96)), { position: V(0, 0.03, 0) }));
  for (let i = 0; i <= 10; i++) plat.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.008, i % 5 ? 0.06 : 0.12), darkM), { position: V(-LU / 2 + i * LU / 10, 0.064, 0.12) }));
  const ship = new THREE.Group(); LG.add(ship);
  ship.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, LU - 0.3, 24), std(0xe8e8ea)), { position: V(-0.15, 0.3, 0), rotation: new THREE.Euler(0, 0, Math.PI / 2) }));
  ship.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.3, 24), std(0xd0632c)), { position: V(LU / 2 - 0.15, 0.3, 0), rotation: new THREE.Euler(0, 0, -Math.PI / 2) }));
  for (let i = 1; i < 10; i++) ship.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.113, 0.113, 0.01, 24), std(i % 5 ? 0x9aa0a8 : 0x2f6fae)), { position: V(-LU / 2 + i * LU / 10, 0.3, 0), rotation: new THREE.Euler(0, 0, Math.PI / 2) }));
  [-1, 1].forEach(sz => ship.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.12), std(0xb4521f)), { position: V(-LU / 2 + 0.12, 0.3, sz * 0.15) })));
  const labP = bench.label(V(0, 0.08, 0.3), { offset: V(0, -0.02, 0) }), labS = bench.label(V(0, 0.45, 0), { offset: V(0, 0.04, 0) });

  // ---- muons: 10 km = 1.7 units
  const MG = groups.muon, HU = 1.7;
  const ground = new THREE.Group(); MG.add(ground);
  ground.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.04, 40), std(0x6f9a4a)), { position: V(0, -0.02, 0) }));
  ground.add(at(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.3), std(0x2f6fae)), { position: V(0, 0.05, 0) }));
  const air = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1, 0.9), new THREE.MeshStandardMaterial({ color: 0x7fb2e5, transparent: true, opacity: 0.18, depthWrite: false })); ground.add(air);
  const airEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.9, 1, 0.9)), new THREE.LineBasicMaterial({ color: 0x4a7fb5 })); ground.add(airEdge);
  const muM = new THREE.MeshBasicMaterial({ color: 0x9b4fd0 }), mus = [];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const order = Array.from({ length: 60 }, (_, i) => i).sort(() => rnd() - 0.5);
  for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(ball, muM); m.scale.setScalar(0.018); m.userData.off = V((rnd() - 0.5) * 0.3, (rnd() - 0.5) * 0.12, (rnd() - 0.5) * 0.3); m.userData.u = (order[i] + 0.5) / 60; MG.add(m); mus.push(m); }
  const labMu = bench.label(V(0, 0, 0), { offset: V(0.4, 0.04, 0) }), labTop = bench.label(V(0, 0, 0), { offset: V(-0.6, 0, 0) }), labDet = bench.label(V(0, 0, 0), { offset: V(0.2, -0.16, 0.4) });

  let lastMode = null;
  const views = { clock: [V(0, 1.25, 3.9), V(0, 0.72, 0)], length: [V(0, 1.4, 3.4), V(0, 0.25, 0)], muon: [V(0, 1.1, 3.9), V(0, 0.85, 0)], muonM: [V(0, 1.95, 2.3), V(0, 1.5, 0)] };
  const wrapX = (x, w) => ((x + w) % (2 * w) + 2 * w) % (2 * w) - w;
  function clockPos(c, xu, tProper, tLab, v, g) {
    // photon height from proper time; trail over the last 1.3 ticks of lab time
    const yOf = tp => { const f = ((tp % T0S) + T0S) % T0S / T0S; return (f < 0.5 ? 2 * f : 2 - 2 * f) * HM; };
    c.ph.position.set(0, yOf(tProper) + 0.008, 0);
    for (let i = 0; i < c.n; i++) {
      const s = Math.max(0, tLab - 1.3 * g * T0S * (1 - i / (c.n - 1)));
      c.pos[3 * i] = v * (s - tLab); c.pos[3 * i + 1] = c.g.position.y + yOf(s / g) + 0.008; c.pos[3 * i + 2] = 0;
    }
    c.trail.geometry.attributes.position.needsUpdate = true; c.trail.geometry.computeBoundingSphere();
  }
  bench.onFrame(() => {
    const st = flat.state, m = st.mode;
    Object.entries(groups).forEach(([k, g]) => { g.visible = k === m; });
    const vk = m === 'muon' && st.mframe === 'muon' ? 'muonM' : m;
    if (vk !== lastMode) { lastMode = vk; camera.position.copy(views[vk][0]); controls.target.copy(views[vk][1]); controls.update(); }
    table.visible = m !== 'muon';
    labA.show(m === 'clock'); labB.show(m === 'clock'); labP.show(m === 'length'); labS.show(m === 'length'); labMu.show(m === 'muon'); labTop.show(m === 'muon'); labDet.show(m === 'muon');
    const g = gam(st.b);
    if (m === 'clock') {
      const v = st.b * CS, t = st.t, earth = st.frame === 'earth';
      const xs = earth ? 0 : wrapX(-v * t, 1.7), xr = earth ? wrapX(v * t, 1.7) : 0;
      station.position.set(xs, 0, ZA); rocket.position.set(xr, YB, ZB);
      clockPos(clkA, xs, earth ? t : t / g, t, earth ? 0 : -v, earth ? 1 : g);
      clockPos(clkB, xr, earth ? t / g : t, t, earth ? v : 0, earth ? g : 1);
      const { nr, nm } = { nr: Math.floor(t / T0S + 1e-6), nm: Math.floor(t / (g * T0S) + 1e-6) };
      const nA = earth ? nr : nm, nB = earth ? nm : nr, hidA = st.hideT && !earth, hidB = st.hideT && earth;
      labA.retarget(V(xs + 0.42, 0.35, ZA)); labA.text = T(STR.station) + ': ' + (hidA ? '?' : T(STR.ticks).replace('{n}', nA));
      labB.retarget(V(xr + 0.42, YB + 0.45, ZB)); labB.text = T(STR.rocket) + ': ' + (hidB ? '?' : T(STR.ticks).replace('{n}', nB));
    } else if (m === 'length') {
      const earth = st.frame === 'earth', v = 0.9 * st.b, x = st.b > 0 ? wrapX(v * st.lt * (earth ? 1 : -1), 3.0) : 0;
      const k = st.hideT ? 1 : 1 / g;
      plat.position.set(earth ? 0 : x, 0, 0.35); plat.scale.set(earth ? 1 : k, 1, 1);
      ship.position.set(earth ? x : 0, 0, -0.3); ship.scale.set(earth ? k : 1, 1, 1);
      labP.retarget(V(earth ? 0 : x, 0.08, 0.5)); labS.retarget(V(earth ? x : 0, 0.45, -0.3));
      const Lm = st.hideT ? '?' : N(100 / g, 0) + ' m';
      labP.text = T(STR.station) + ': ' + (earth ? '100 m' : Lm); labS.text = T(STR.rocket) + ': ' + (earth ? Lm : '100 m');
    } else {
      const r = muon(st.bm, st.mframe), hF = st.mframe === 'muon' ? HU / r.g : HU, p = st.mp;
      // earth / classic: ground fixed at 0, muons fall from HU; muon frame: muons fixed at HU, ground rises from HU − hF to HU
      const gy = st.mframe === 'muon' ? HU - hF + p * hF : 0, my = st.mframe === 'muon' ? HU : HU * (1 - p);
      ground.position.y = gy;
      air.scale.set(1, Math.max(0.001, hF), 1); air.position.y = hF / 2; airEdge.scale.copy(air.scale); airEdge.position.copy(air.position);
      const frac = st.hideT && p >= 1 ? 1 : r.frac ** p;
      let alive = 0;
      mus.forEach(mu => { const on = mu.userData.u < frac; mu.visible = on; if (on) alive++; mu.position.copy(mu.userData.off).add(V(0, my + 0.08, 0)); });
      labMu.retarget(V(0.15, my + 0.08, 0)); labMu.text = T(STR.left).replace('{n}', st.hideT && p >= 1 ? '?' : Math.round(1000 * r.frac ** p));
      labTop.retarget(V(-0.45, gy + hF, 0)); labTop.text = st.mframe === 'muon' ? '10 km / γ = ' + N(r.d, 0) + ' m' : '10 km';
      labDet.retarget(V(0, gy + 0.1, 0)); labDet.text = T(STR.det);
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.rel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
