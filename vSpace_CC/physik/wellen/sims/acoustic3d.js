/* Akustik – Pfeifen, Chladni-Figuren, Fourier-Synthese, Machscher Kegel (ES module). Not to scale; motion slowed down.
   mode 'pipe': air column of length L = 0.10 … 1.00 m, c = 343 m/s, end corrections neglected.
       open (both ends open): f = n · c / (2L), n = 1, 2, 3 …; displacement antinodes at both ends.
       closed (one end closed, "gedackt"): f = (2n − 1) · c / (4L); displacement node at the closed end (x = 0).
       Displacement s(x) = cos(kx) (open) or sin(kx) (closed, x from the closed end); pressure ∝ −ds/dx.
   mode 'plate': square membrane with fixed edges (side 1), modes u = sin(mπx)·sin(nπy), m, n = 1 … 4;
       f = 100 Hz · √((m² + n²)/2). comb 'plus' / 'minus': u_mn ± u_nm (m ≠ n, same frequency). Sand lies where |u| is small.
   mode 'fourier': periodic waveforms from sine partials up to the harmonic N (1 … 25), fundamental 220 Hz.
       saw (Sägezahn): (2/π) Σ (−1)^(n+1) sin(nx)/n · square (Rechteck): (4/π) Σ_odd sin(nx)/n ·
       tri (Dreieck): (8/π²) Σ_odd (−1)^((n−1)/2) sin(nx)/n². Gibbs overshoot of saw/square ≈ 1.18 for large N.
       Toggle 'play' plays the sum through the speakers (Web Audio PeriodicWave).
   mode 'mach': a source moving with Ma = v/c = 0 … 2.5 (c = 343 m/s) emits a wavefront every time unit; snapshot of the
       last 8 fronts. For Ma > 1: Mach cone with sin α = 1/Ma.
   apply(cfg) keys: mode, type, L, n, m, nn, comb, shape, N, play, Ma, hide, reset, locked
   seen: 'p:<type>:<L>:<n>' (+ 'a440' when open, n = 1 and 437 ≤ f ≤ 443) · 'm:<m>:<n>' · 'c:<m>:<n>:<comb>' ·
         'f:<shape>:<N>' · 'ma:<Ma>'. Registers window.Sims.acoustic3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const C = 343, PI = Math.PI;
const STR = {
  type: L3('Pfeife', '管子', 'Pipe'), tO: { open: L3('offen', '两端开口', 'open'), closed: L3('gedackt (ein Ende zu)', '一端封闭', 'closed (one end shut)') },
  L: L3('Länge L (m)', '长度 L（m）', 'Length L (m)'), n: L3('Eigenschwingung Nr.', '第几个本征振动', 'Mode no.'),
  m: L3('m (Bäuche in x-Richtung)', 'm（x 方向的波腹数）', 'm (antinodes along x)'), nn: L3('n (Bäuche in y-Richtung)', 'n（y 方向的波腹数）', 'n (antinodes along y)'),
  comb: L3('Überlagerung mit (n, m)', '与 (n, m) 叠加', 'Superposition with (n, m)'), cO: { single: L3('keine', '无', 'none'), plus: L3('plus', '相加', 'plus'), minus: L3('minus', '相减', 'minus') },
  shape: L3('Kurvenform', '波形', 'Waveform'), sO: { saw: L3('Sägezahn', '锯齿波', 'sawtooth'), square: L3('Rechteck', '方波', 'square'), tri: L3('Dreieck', '三角波', 'triangle') },
  N: L3('höchster Teilton', '最高分音', 'highest partial'), play: L3('Ton abspielen (220 Hz)', '播放声音（220 Hz）', 'Play the sound (220 Hz)'),
  Ma: L3('Machzahl Ma = v / c', '马赫数 Ma = v / c', 'Mach number Ma = v / c'),
  roP: L3('f = {f} Hz ({h}. Harmonische von {f0} Hz) · λ = {l} m', 'f = {f} Hz（{f0} Hz 的第 {h} 次谐波）· λ = {l} m', 'f = {f} Hz (harmonic {h} of {f0} Hz) · λ = {l} m'),
  roC: L3('Eigenschwingung ({m}, {n}): f = {f} Hz · {k} Knotenlinien im Innern', '本征振动 ({m}, {n})：f = {f} Hz · 内部有 {k} 条节线', 'Mode ({m}, {n}): f = {f} Hz · {k} nodal lines inside'),
  roC2: L3('({m}, {n}) {s} ({n}, {m}): f = {f} Hz', '({m}, {n}) {s} ({n}, {m})：f = {f} Hz', '({m}, {n}) {s} ({n}, {m}): f = {f} Hz'),
  roF: L3('Teiltöne {list} · größter Wert der Summe {mx} (Ziel 1)', '分音 {list} · 叠加的最大值 {mx}（目标 1）', 'Partials {list} · largest value of the sum {mx} (target 1)'),
  roM: L3('v = {v} km/h · {txt}', 'v = {v} km/h · {txt}', 'v = {v} km/h · {txt}'),
  sub: L3('Unterschall: Wellenfronten vorn dichter', '亚声速：前方波面更密', 'subsonic: wavefronts denser in front'), son: L3('Schallgeschwindigkeit: alle Fronten berühren sich vorn', '声速：所有波面在前方相切', 'speed of sound: all fronts touch in front'),
  sup: L3('Überschall: Machscher Kegel, Öffnungswinkel α = {a}°', '超声速：马赫锥，半顶角 α = {a}°', 'supersonic: Mach cone, half-angle α = {a}°'),
  closedEnd: L3('geschlossen', '封闭', 'closed'), openEnd: L3('offen', '开口', 'open'), sum: L3('Summe', '叠加', 'sum'), src: L3('Quelle', '声源', 'source'),
  tP: L3('Schwingungsweite der Luft (blau) und Druckschwankung (rot) längs der Pfeife', '沿管子的空气振幅（蓝）和压强变化（红）', 'Displacement of the air (blue) and pressure change (red) along the pipe'),
  tC: L3('Membran von oben: Sand sammelt sich auf den Knotenlinien', '从上方看薄膜：沙子聚集在节线上', 'Membrane from above: sand gathers on the nodal lines'),
  tF1: L3('Summe über eine Periode', '一个周期内的叠加', 'Sum over one period'), tF2: L3('Spektrum (Amplituden)', '频谱（振幅）', 'Spectrum (amplitudes)'),
  tM: L3('Von oben: Wellenfronten der letzten 8 Zeitschritte', '俯视：最近 8 个时间步的波面', 'From above: wavefronts of the last 8 time steps'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · Bewegung verlangsamt', '拖动：旋转视角 · 滚轮：缩放 · 运动已放慢', 'Drag: rotate · scroll: zoom · motion slowed down'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const harm = (type, n) => type === 'open' ? n : 2 * n - 1;
export const pipeF = (type, L, n) => harm(type, n) * C / ((type === 'open' ? 2 : 4) * L);
export const pipeS = (type, L, n, x) => { const k = harm(type, n) * PI / ((type === 'open' ? 1 : 2) * L); return type === 'open' ? Math.cos(k * x) : Math.sin(k * x); };
export const pipeP = (type, L, n, x) => { const k = harm(type, n) * PI / ((type === 'open' ? 1 : 2) * L); return type === 'open' ? Math.sin(k * x) : -Math.cos(k * x); };
export const plateF = (m, n) => 100 * Math.sqrt((m * m + n * n) / 2);
export function plateU(m, n, comb, x, y) { const u = (a, b) => Math.sin(a * PI * x) * Math.sin(b * PI * y); if (comb === 'single' || m === n) return u(m, n); return comb === 'plus' ? u(m, n) + u(n, m) : u(m, n) - u(n, m); }
export function coef(shape, n) {
  if (shape === 'saw') return 2 / PI * (n % 2 ? 1 : -1) / n;
  if (n % 2 === 0) return 0;
  return shape === 'square' ? 4 / PI / n : 8 / (PI * PI) * (((n - 1) / 2) % 2 ? -1 : 1) / (n * n);
}
export const fsum = (shape, Nmax, x) => { let s = 0; for (let n = 1; n <= Nmax; n++) s += coef(shape, n) * Math.sin(n * x); return s; };
export function fmax(shape, Nmax) { let m = 0; for (let i = 0; i <= 2000; i++) m = Math.max(m, fsum(shape, Nmax, i / 2000 * 2 * PI)); return m; }
export const machA = Ma => Ma > 1 ? Math.asin(1 / Ma) * 180 / PI : null;

let audio = null;
function sound(on, shape, Nmax) {
  try {
    if (!on) { if (audio) { audio.ctx.close(); audio = null; } return; }
    if (!audio) { const ctx = new (window.AudioContext || window.webkitAudioContext)(), osc = ctx.createOscillator(), g = ctx.createGain(); g.gain.value = 0.12; osc.connect(g).connect(ctx.destination); osc.frequency.value = 220; osc.start(); audio = { ctx, osc, key: '' }; }
    const key = shape + Nmax; if (audio.key === key) return; audio.key = key;
    const re = new Float32Array(Nmax + 1), im = new Float32Array(Nmax + 1); for (let n = 1; n <= Nmax; n++) im[n] = coef(shape, n);
    audio.osc.setPeriodicWave(audio.ctx.createPeriodicWave(re, im, { disableNormalization: false }));
  } catch (e) { audio = null; }
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'pipe', type: 'open', L: 0.5, n: 1, m: 1, nn: 2, comb: 'single', shape: 'square', N: 5, play: false, Ma: 0.5, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    ctl.type = Controls.segmented({ label: () => T(STR.type), value: st.type, options: ['open', 'closed'].map(v => ({ value: v, label: () => T(STR.tO[v]) })), onChange: guard('type', v => { st.type = v; }) });
    ctl.L = Controls.slider({ label: () => T(STR.L), min: 0.1, max: 1, step: 0.01, value: st.L, format: v => N(v, 2), onChange: guard('L', v => { st.L = Math.round(v * 100) / 100; }) });
    ctl.n = Controls.slider({ label: () => T(STR.n), min: 1, max: 5, step: 1, value: st.n, format: v => N(v, 0), onChange: guard('n', v => { st.n = Math.round(v); }) });
    ctl.m = Controls.slider({ label: () => T(STR.m), min: 1, max: 4, step: 1, value: st.m, format: v => N(v, 0), onChange: guard('m', v => { st.m = Math.round(v); }) });
    ctl.nn = Controls.slider({ label: () => T(STR.nn), min: 1, max: 4, step: 1, value: st.nn, format: v => N(v, 0), onChange: guard('nn', v => { st.nn = Math.round(v); }) });
    ctl.comb = Controls.segmented({ label: () => T(STR.comb), value: st.comb, options: ['single', 'plus', 'minus'].map(v => ({ value: v, label: () => T(STR.cO[v]) })), onChange: guard('comb', v => { st.comb = v; }) });
    ctl.shape = Controls.segmented({ label: () => T(STR.shape), value: st.shape, options: ['saw', 'square', 'tri'].map(v => ({ value: v, label: () => T(STR.sO[v]) })), onChange: guard('shape', v => { st.shape = v; }) });
    ctl.N = Controls.slider({ label: () => T(STR.N), min: 1, max: 25, step: 1, value: st.N, format: v => N(v, 0), onChange: guard('N', v => { st.N = Math.round(v); }) });
    ctl.play = Controls.toggle({ label: () => T(STR.play), value: st.play, onChange: guard('play', v => { st.play = v; }) });
    ctl.Ma = Controls.slider({ label: () => T(STR.Ma), min: 0, max: 2.5, step: 0.1, value: st.Ma, format: v => N(v, 1), onChange: guard('Ma', v => { st.Ma = Math.round(v * 10) / 10; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { pipe: ['type', 'L', 'n'], plate: ['m', 'nn', 'comb'], fourier: ['shape', 'N', 'play'], mach: ['Ma'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    sound(M === 'fourier' && st.play, st.shape, st.N);
    let ro = '';
    if (M === 'pipe') {
      const f = pipeF(st.type, st.L, st.n), f0 = pipeF(st.type, st.L, 1) / (st.type === 'open' ? 1 : 1); see(`p:${st.type}:${st.L}:${st.n}`); if (st.type === 'open' && st.n === 1 && f >= 437 && f <= 443) see('a440');
      const base = st.type === 'open' ? C / (2 * st.L) : C / (4 * st.L);
      ro = T(STR.roP).replace('{f}', N(f, 0)).replace('{h}', harm(st.type, st.n)).replace('{f0}', N(base, 0)).replace('{l}', N(C / f, 2));
    } else if (M === 'plate') {
      see(`m:${st.m}:${st.nn}`); if (st.comb !== 'single' && st.m !== st.nn) see(`c:${st.m}:${st.nn}:${st.comb}`);
      const f = N(plateF(st.m, st.nn), 0);
      ro = st.comb === 'single' || st.m === st.nn ? T(STR.roC).replace('{m}', st.m).replace('{n}', st.nn).replace('{f}', f).replace('{k}', st.m + st.nn - 2)
        : T(STR.roC2).replace(/\{m\}/g, st.m).replace(/\{n\}/g, st.nn).replace('{s}', st.comb === 'plus' ? '+' : '−').replace('{f}', f);
    } else if (M === 'fourier') {
      see(`f:${st.shape}:${st.N}`); const ns = []; for (let n = 1; n <= st.N; n++) if (coef(st.shape, n)) ns.push(n);
      const list = ns.length > 6 ? ns.slice(0, 5).join(', ') + ' … ' + ns[ns.length - 1] : ns.join(', ');
      ro = T(STR.roF).replace('{list}', list).replace('{mx}', N(fmax(st.shape, st.N), 2));
    } else {
      see('ma:' + st.Ma); const a = machA(st.Ma);
      ro = T(STR.roM).replace('{v}', N(st.Ma * C * 3.6, 0)).replace('{txt}', st.Ma < 1 ? T(STR.sub) : st.Ma === 1 ? T(STR.son) : T(STR.sup).replace('{a}', N(a, 1)));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const path = (pts, style) => s.el('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(''), style });
    if (M === 'pipe') {
      s.txt(170, 13, T(STR.tP), 9.5, 'middle', 'var(--muted)', 600);
      const X = x => 30 + x / st.L * 280, Y = v => 88 - v * 46;
      s.el('rect', { x: 30, y: 38, width: 280, height: 100, style: 'fill:none;stroke:var(--muted)' });
      if (st.type === 'closed') s.el('rect', { x: 24, y: 34, width: 6, height: 108, style: 'fill:var(--muted)' });
      s.el('line', { x1: 30, y1: 88, x2: 310, y2: 88, style: 'stroke:var(--muted);stroke-dasharray:2 2' });
      s.txt(30, 154, T(st.type === 'closed' ? STR.closedEnd : STR.openEnd), 8, 'start', 'var(--muted)', 600); s.txt(310, 154, T(STR.openEnd), 8, 'end', 'var(--muted)', 600);
      s.txt(170, 154, 'L = ' + N(st.L, 2) + ' m', 8, 'middle', 'var(--muted)', 600);
      if (st.hide) return;
      [[pipeS, '#2f6fae'], [pipeP, '#c0392b']].forEach(([fn, c]) => [1, -1].forEach(sg => { const p = []; for (let i = 0; i <= 140; i++) { const x = i / 140 * st.L; p.push([X(x), Y(sg * Math.abs(fn(st.type, st.L, st.n, x)))]); } path(p, `fill:none;stroke:${c};stroke-width:${c === '#2f6fae' ? 1.8 : 1.2};opacity:${c === '#2f6fae' ? 1 : 0.8}`); }));
    } else if (M === 'plate') {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 110, y0 = 22, W = 120; s.el('rect', { x: x0, y: y0, width: W, height: W, style: 'fill:#20262f;stroke:var(--muted)' });
      if (st.hide) return;
      const g = 60; let d = '';
      for (let i = 3; i <= g - 3; i++) for (let j = 3; j <= g - 3; j++) { const x = i / g, y = j / g, u = plateU(st.m, st.nn, st.comb, x, y); if (Math.abs(u) < 0.07 && i % 1 === 0) d += `M${(x0 + x * W).toFixed(1)},${(y0 + (1 - y) * W).toFixed(1)}h0.01`; }
      s.el('path', { d, style: 'stroke:#e8d6a8;stroke-width:2.2;stroke-linecap:round' });
      s.txt(x0 + W / 2, 158, 'x →', 8, 'middle', 'var(--muted)', 600); s.txt(x0 - 6, y0 + W / 2, 'y', 8, 'end', 'var(--muted)', 600);
    } else if (M === 'fourier') {
      s.txt(95, 13, T(STR.tF1), 9.5, 'middle', 'var(--muted)', 600); s.txt(262, 13, T(STR.tF2), 9.5, 'middle', 'var(--muted)', 600);
      const X = x => 15 + x / (2 * PI) * 160, Y = v => 88 - v * 50;
      s.el('line', { x1: 15, y1: 88, x2: 175, y2: 88, style: 'stroke:var(--muted)' }); [1, -1].forEach(v => s.el('line', { x1: 15, y1: Y(v), x2: 175, y2: Y(v), style: 'stroke:var(--muted);stroke-dasharray:2 2;opacity:.6' }));
      const bx = n => 200 + (n - 0.5) / 25 * 130, by = a => 150 - Math.abs(a) / 1.3 * 120; s.el('line', { x1: 200, y1: 150, x2: 330, y2: 150, style: 'stroke:var(--muted)' });
      [1, 5, 10, 15, 20, 25].forEach(n => s.txt(bx(n), 161, String(n), 7.5, 'middle', 'var(--muted)', 500));
      if (st.hide) return;
      const ideal = x => st.shape === 'saw' ? (x < PI ? x / PI : x / PI - 2) : st.shape === 'square' ? (x < PI ? 1 : -1) : (x < PI / 2 ? 2 * x / PI : x < 3 * PI / 2 ? 2 - 2 * x / PI : 2 * x / PI - 4);
      const pi = []; for (let i = 0; i <= 400; i++) { const x = i / 400 * 2 * PI; pi.push([X(x), Y(ideal(x))]); } path(pi, 'fill:none;stroke:var(--muted);stroke-width:1;stroke-dasharray:3 2');
      const p = []; for (let i = 0; i <= 400; i++) { const x = i / 400 * 2 * PI; p.push([X(x), Y(fsum(st.shape, st.N, x))]); } path(p, 'fill:none;stroke:#c0392b;stroke-width:1.8');
      for (let n = 1; n <= 25; n++) { const a = coef(st.shape, n); if (!a) continue; s.el('rect', { x: bx(n) - 1.8, y: by(a), width: 3.6, height: 150 - by(a), style: `fill:${n <= st.N ? '#1f8a7a' : '#1f8a7a'};opacity:${n <= st.N ? 1 : 0.2}` }); }
    } else {
      s.txt(170, 13, T(STR.tM), 9.5, 'middle', 'var(--muted)', 600);
      const K = 13, cx = 250, cy = 92; s.el('rect', { x: 10, y: 20, width: 320, height: 142, style: 'fill:none;stroke:var(--muted);opacity:.4' });
      if (st.hide) return;
      for (let i = 1; i <= 8; i++) { const r = i * K / 1.4, x = cx - st.Ma * i * K / 1.4; if (x + r < 10 && x - r < 10) continue; s.el('circle', { cx: x, cy, r, style: 'fill:none;stroke:#1f8a7a;stroke-width:1.2;opacity:' + (1 - i * 0.08) }); }
      s.el('circle', { cx, cy, r: 3.5, style: 'fill:#c0392b' });
      const a = machA(st.Ma); if (a) { const L = 8 * K / 1.4 * st.Ma, t = Math.tan(a * PI / 180); [1, -1].forEach(sg => s.el('line', { x1: cx, y1: cy, x2: cx - L, y2: cy + sg * L * t, style: 'stroke:#c0392b;stroke-width:1.4' }));
        s.el('line', { x1: cx, y1: cy, x2: cx - 60, y2: cy, style: 'stroke:#c0392b;stroke-dasharray:2 2' }); s.txt(cx - 64, cy - 4, 'α = ' + N(a, 1) + '°', 8.5, 'end', '#c0392b', 700); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'type', 'L', 'n', 'm', 'nn', 'comb', 'shape', 'N', 'play', 'Ma'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if (!('play' in cfg)) st.play = false;
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { pipe: [V(0.15, 0.62, 1.8), V(0, 0.34, 0)], plate: [V(0, 1.95, 1.65), V(0, 0.15, 0)], fourier: [V(-1.75, 1.05, 1.75), V(0.05, 0.38, -0.55)], mach: [V(0.3, 1.45, 2.6), V(-0.3, 0.62, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.pipe[0], target: CAM.pipe[1], fov: 34, minDistance: 0.4, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { pipe: new THREE.Group(), plate: new THREE.Group(), fourier: new THREE.Group(), mach: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  /* pipe: glass tube along x from −0.8 to +0.8 at height 0.32 */
  const PL = 1.6, PY = 0.32, PR = 0.13;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(PR, PR, PL, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xcfe3f0, transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }));
  tube.rotation.z = PI / 2; tube.position.y = PY; G.pipe.add(tube);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(PR + 0.01, PR + 0.01, 0.03, 40), new THREE.MeshStandardMaterial({ color: 0x8a6a4a })); cap.rotation.z = PI / 2; cap.position.set(-PL / 2 - 0.015, PY, 0); G.pipe.add(cap);
  [-0.55, 0.55].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.04, PY - PR, 0.12), new THREE.MeshStandardMaterial({ color: 0x555b66 })); s.position.set(x, (PY - PR) / 2, 0); G.pipe.add(s); });
  const NP = 900, parts = [], rnd = (() => { let s = 5; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; })();
  for (let i = 0; i < NP; i++) { const r = PR * 0.9 * Math.sqrt(rnd()), a = rnd() * 2 * PI; parts.push({ u: rnd(), y: r * Math.cos(a), z: r * Math.sin(a) }); }
  const pMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff }), NP); pMesh.frustumCulled = false; G.pipe.add(pMesh);
  const envLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2f6fae })); const envLine2 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2f6fae })); G.pipe.add(envLine, envLine2);
  const lEnd = bench.label(V(-PL / 2, PY + PR, 0), { offset: V(0, 0.08, 0) });
  /* plate: membrane 1.2 × 1.2 at height 0.25 */
  const PS = 1.2, PG = 48, plateGeo = new THREE.PlaneGeometry(PS, PS, PG, PG); plateGeo.rotateX(-PI / 2);
  const plate = new THREE.Mesh(plateGeo, new THREE.MeshStandardMaterial({ color: 0x3a4250, roughness: 0.6, side: THREE.DoubleSide })); plate.position.y = 0.25; G.plate.add(plate);
  const fMat = new THREE.MeshStandardMaterial({ color: 0x8a6a4a }); [[0, PS / 2 + 0.03, PS + 0.12, 0.06], [0, -PS / 2 - 0.03, PS + 0.12, 0.06], [PS / 2 + 0.03, 0, 0.06, PS], [-PS / 2 - 0.03, 0, 0.06, PS]].forEach(([x, z, w, d]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, d), fMat); b.position.set(x, 0.135, z); G.plate.add(b); });
  const NS = 9000, sand = []; for (let i = 0; i < NS; i++) sand.push([rnd(), rnd()]);
  const sMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0055, 5, 3), new THREE.MeshStandardMaterial({ color: 0xe8d6a8 }), NS); sMesh.frustumCulled = false; G.plate.add(sMesh);
  /* fourier: partials along −z, sum in front at z = 0.35 */
  const FW = 1.6, FX = x => -FW / 2 + x / (2 * PI) * FW, FY = 0.4, FA = 0.22, DZ = 0.07;
  const partLines = []; for (let n = 1; n <= 25; n++) { const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x1f8a7a })); G.fourier.add(l); partLines.push(l); }
  const sumLine = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xc0392b })); G.fourier.add(sumLine);
  const bars = []; for (let n = 1; n <= 25; n++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1, 0.03), new THREE.MeshStandardMaterial({ color: 0x1f8a7a })); G.fourier.add(b); bars.push(b); }
  const lSum = bench.label(V(FX(0), FY, 0.35), { offset: V(-0.1, 0.12, 0) });
  /* mach: source moving along +x at height 0.4 */
  const MY = 0.72, MK = 0.085;
  const src = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.12, 16), new THREE.MeshStandardMaterial({ color: 0xc0392b })); src.rotation.z = -PI / 2; src.position.set(0.6, MY, 0); G.mach.add(src);
  const fronts = []; for (let i = 0; i < 8; i++) { const sph = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), new THREE.MeshStandardMaterial({ color: 0x1f8a7a, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide }));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.006, 6, 80), new THREE.MeshBasicMaterial({ color: 0x1f8a7a })); rim.rotation.x = PI / 2; sph.add(rim); G.mach.add(sph); fronts.push(sph); }
  const cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0xc0392b, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide })); G.mach.add(cone);
  const lSrc = bench.label(src.position, { offset: V(0, 0.1, 0) });
  let mode0 = '', k0 = '', t = 0;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    lEnd.show(M === 'pipe'); lSum.show(M === 'fourier' && !st.hide); lSrc.show(M === 'mach');
    const key = JSON.stringify([M, st.type, st.L, st.n, st.m, st.nn, st.comb, st.shape, st.N, st.Ma, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'pipe') {
      cap.visible = st.type === 'closed'; lEnd.text = T(st.type === 'closed' ? STR.closedEnd : STR.openEnd);
      [envLine, envLine2].forEach((l, j) => { const p = []; for (let i = 0; i <= 120; i++) { const x = i / 120; p.push(V(-PL / 2 + x * PL, PY + PR + 0.06 + (j ? -1 : 1) * 0.05 * Math.abs(pipeS(st.type, 1, st.n, x)), 0)); } l.geometry.setFromPoints(p); l.visible = !st.hide; });
    } else if (M === 'plate') {
      const m4 = new THREE.Matrix4(); let c = 0;
      if (!st.hide) sand.forEach(([x, y]) => { if (x > 0.05 && x < 0.95 && y > 0.05 && y < 0.95 && Math.abs(plateU(st.m, st.nn, st.comb, x, y)) < 0.07) { m4.setPosition(-PS / 2 + x * PS, 0.258, PS / 2 - y * PS); sMesh.setMatrixAt(c++, m4); } });
      sMesh.count = c; sMesh.instanceMatrix.needsUpdate = true;
    } else if (M === 'fourier') {
      for (let n = 1; n <= 25; n++) { const a = coef(st.shape, n), l = partLines[n - 1], b = bars[n - 1], z = -n * DZ;
        l.visible = !!a && n <= st.N && !st.hide; if (l.visible) { const p = []; for (let i = 0; i <= 200; i++) { const x = i / 200 * 2 * PI; p.push(V(FX(x), FY + FA * a * Math.sin(n * x), z)); } l.geometry.setFromPoints(p); }
        b.visible = !!a && !st.hide; if (b.visible) { const h = Math.abs(a) * FA * 1.5; b.scale.y = Math.max(h, 0.002); b.position.set(-FW / 2 - 0.15, FY - FA * 0.9 + h / 2, z); b.material.opacity = n <= st.N ? 1 : 0.2; b.material.transparent = n > st.N; } }
      const p = []; for (let i = 0; i <= 400; i++) { const x = i / 400 * 2 * PI; p.push(V(FX(x), FY + FA * fsum(st.shape, st.N, x), 0.35)); }
      sumLine.geometry.dispose(); sumLine.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 400, 0.006, 6); sumLine.visible = !st.hide; lSum.text = T(STR.sum);
    } else {
      lSrc.text = T(STR.src);
      fronts.forEach((f, i) => { const k = i + 1, r = k * MK; f.position.set(0.6 - st.Ma * k * MK, MY, 0); f.scale.setScalar(r); f.visible = !st.hide; });
      const a = machA(st.Ma); cone.visible = !!a && !st.hide; if (cone.visible) { const Lc = 8 * MK * st.Ma, R = Lc * Math.tan(a * PI / 180); cone.scale.set(R, Lc, R); cone.rotation.set(0, 0, -PI / 2); cone.position.set(0.6 - Lc / 2, MY, 0); }
    }
  }
  bench.onFrame(dt => {
    const st = flat.state; if (st.hide) return; t += Math.min(dt || 0.016, 0.05);
    if (st.mode === 'pipe' && G.pipe.visible) {
      const w = 2 * PI * 0.8, m4 = new THREE.Matrix4(), col = new THREE.Color();
      parts.forEach((q, i) => { const amp = 0.035 * pipeS(st.type, 1, st.n, q.u) * Math.sin(w * t), x = Math.min(1, Math.max(0, q.u)) * PL - PL / 2 + amp; m4.setPosition(x, PY + q.y, q.z); pMesh.setMatrixAt(i, m4);
        const pr = pipeP(st.type, 1, st.n, q.u) * Math.sin(w * t); col.setRGB(0.22 + 0.75 * Math.max(pr, 0), 0.22, 0.25 + 0.75 * Math.max(-pr, 0)); pMesh.setColorAt(i, col); });
      pMesh.instanceMatrix.needsUpdate = true; if (pMesh.instanceColor) pMesh.instanceColor.needsUpdate = true;
    } else if (st.mode === 'plate' && G.plate.visible) {
      const pos = plateGeo.attributes.position, s = Math.sin(2 * PI * 0.7 * t) * 0.05;
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / PS + 0.5, y = 0.5 - pos.getZ(i) / PS; pos.setY(i, s * plateU(st.m, st.nn, st.comb, x, y)); }
      pos.needsUpdate = true; plateGeo.computeVertexNormals();
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.acoustic3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
