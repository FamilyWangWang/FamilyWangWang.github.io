/* Schwingungen & Wellen – spring pendulum, forced oscillation (resonance) and a wave machine.
   mode 'spring': a body (m = 100 / 200 / 400 g) hangs on a spring (D = 10 / 20 / 40 N/m). It is pulled down by 5 cm
                  from its rest position and released: x'' = −(D/m) x (no friction), RK4 in 1 ms steps. A stopwatch
                  times 10 full oscillations (zero crossings). Theory T = 2π √(m/D): D 10, m 100 g → 0.628 s.
                  Graph x(t); optionally v(t) and a(t).
   mode 'drive' : m = 200 g, D = 20 N/m (f₀ = 1.59 Hz). A motor moves the top of the spring up and down,
                  s(t) = 0.5 cm · cos(2π f t), f = 0.5…3 Hz. Damping: weak (δ = 0.25 1/s) or strong (vane in water,
                  δ = 1 1/s). x'' + 2δ x' + ω₀² x = ω₀² s(t). Steady amplitude A = ω₀² s₀ / √((ω₀² − ω²)² + 4δ²ω²):
                  weak 9.7 cm at 1.6 Hz, 0.55 cm at 0.5 Hz, 0.20 cm at 3 Hz; strong 2.5 cm at 1.6 Hz.
                  A reading is only taken once the motion is steady (3/δ after the last change).
   mode 'wave'  : a wave machine 3 m long; its left end is moved up and down (transverse) or to and fro (longitudinal)
                  with 5 cm at f = 0.5 / 1 / 2 Hz from t = 0. Wave speed c = 1.2 m/s (soft) or 2.4 m/s (4× the
                  tension). Analytic: y(x, t) = A sin(2π f (t − x/c)) for x < c t; the far end absorbs. λ = c / f.
   mode 'standing': a rubber cord 3 m long (c = 6 m/s), fixed at the far end, driven at x = 0 with 1 cm at f = 0.5…3.5 Hz.
                  Steady state y(x, t) = Re{ s₀ sin(k̃ (L − x)) / sin(k̃ L) · e^{iωt} }, k̃ = ω/c − iα, α = 0.0133 1/m
                  (weak damping). It is the sum of the wave running to the right and the one reflected at the fixed end.
                  Resonances f_n = n · c / (2L) = 1, 2, 3 Hz with λ_n = 2L / n; amplitude there about 25 cm.
   This file holds the physics, the controls and the 2D views; sims/oscillator3d.js renders 3D.

   apply(cfg) keys: mode, modes, D, m, curves (bool), fi (index into FD), damp ('weak'|'strong'), speed (1|4),
                    wf (0.5|1|2), tension ('low'|'high'), kind ('trans'|'long'), run, records, cols, reset,
                    locked (any of 'mode','D','m','curves','run','f','damp','speed','wf','tension','kind','record')
   state: t, x (m), v (m/s), meas { n, t0, t10 }, tSet (time of the last change in 'drive'), seen ('wave|<wf>|<tension>|<kind>'
          once the wave has reached the far end; 'drive|<f>|<damp>' once steady)
   state.res = { T (s, theory), f0, Ath (cm, steady amplitude), c, lambda } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const STEP = 1e-3, A0 = 0.05, S0 = 0.005, LEN = 3;
  let WIN = 6;
  const FD = [0.5, 1.0, 1.2, 1.4, 1.5, 1.6, 1.7, 1.8, 2.0, 2.5, 3.0];
  const DELTA = { weak: 0.25, strong: 1.0 }, CW = { low: 1.2, high: 2.4 };
  const CS = 6, SS = 0.01, ALPHA = 0.0133;
  const cabs = z => Math.hypot(z[0], z[1]);
  const csin = (a, b) => [Math.sin(a) * Math.cosh(b), Math.cos(a) * Math.sinh(b)];        // sin(a + ib)
  const cdiv = (p, q) => { const d = q[0] * q[0] + q[1] * q[1]; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; };

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    spring: { de: 'Federpendel', zh: '弹簧振子', en: 'Spring pendulum' },
    drive:  { de: 'Erzwungene Schwingung', zh: '受迫振动', en: 'Forced oscillation' },
    wave:   { de: 'Wellenmaschine', zh: '波动演示仪', en: 'Wave machine' },
    standing:{ de: 'Stehende Welle', zh: '驻波', en: 'Standing wave' },
    fs:     { de: 'Erregerfrequenz am linken Ende', zh: '左端的驱动频率', en: 'Driving frequency at the left end' },
    comps:  { de: 'hin- und rücklaufende Welle zeigen', zh: '显示入射波和反射波', en: 'show the outgoing and reflected wave' },
    onS:    { de: '▶ Erreger einschalten', zh: '▶ 开动激振器', en: '▶ Start the driver' },
    resN:   { de: 'Resonanz – Eigenschwingung Nr.', zh: '共振——固有振动 n =', en: 'Resonance – natural mode no.' },
    amax:   { de: 'größter Ausschlag', zh: '最大振幅', en: 'largest amplitude' },
    needS:  { de: 'Erst den Erreger einschalten.', zh: '请先开动激振器。', en: 'Start the driver first.' },
    D:      { de: 'Federkonstante D', zh: '劲度系数 D', en: 'Spring constant D' },
    m:      { de: 'Masse m', zh: '质量 m', en: 'Mass m' },
    curves: { de: 'auch v(t) und a(t) zeigen', zh: '同时显示 v(t) 和 a(t)', en: 'also show v(t) and a(t)' },
    go:     { de: '▶ 5 cm herunterziehen und loslassen', zh: '▶ 向下拉 5 cm 后松手', en: '▶ Pull down 5 cm and let go' },
    stop:   { de: '■ Anhalten', zh: '■ 停下', en: '■ Stop' },
    motorOn:{ de: '▶ Motor einschalten', zh: '▶ 开动电动机', en: '▶ Start the motor' },
    waveOn: { de: '▶ Welle starten', zh: '▶ 开始产生波', en: '▶ Start the wave' },
    f:      { de: 'Erregerfrequenz f', zh: '驱动频率 f', en: 'Driving frequency f' },
    damp:   { de: 'Dämpfung', zh: '阻尼', en: 'Damping' },
    weak:   { de: 'schwach (Luft)', zh: '弱（空气）', en: 'weak (air)' },
    strong: { de: 'stark (Flügel in Wasser)', zh: '强（水中的叶片）', en: 'strong (vane in water)' },
    speed:  { de: 'Zeitraffer', zh: '快进', en: 'Time-lapse' },
    wf:     { de: 'Frequenz am Anfang', zh: '起端的频率', en: 'Frequency at the start' },
    tension:{ de: 'Spannung des Wellenträgers', zh: '波动演示仪的张紧程度', en: 'Tension of the machine' },
    low:    { de: 'normal', zh: '正常', en: 'normal' },
    high:   { de: '4-fach', zh: '4 倍', en: '4 times' },
    kind:   { de: 'Bewegung am Anfang', zh: '起端的运动方向', en: 'Motion at the start' },
    trans:  { de: 'quer (Transversalwelle)', zh: '横向（横波）', en: 'across (transverse)' },
    long:   { de: 'längs (Longitudinalwelle)', zh: '纵向（纵波）', en: 'along (longitudinal)' },
    watch:  { de: 'Stoppuhr (10 Schwingungen)', zh: '秒表（10 次全振动）', en: 'Stopwatch (10 oscillations)' },
    amp:    { de: 'Amplitude', zh: '振幅', en: 'Amplitude' },
    wait:   { de: 'Warte, bis die Schwingung gleichmäßig ist.', zh: '请等到振动稳定下来。', en: 'Wait until the oscillation is steady.' },
    steady: { de: 'gleichmäßig', zh: '已稳定', en: 'steady' },
    settling:{ de: 'schwingt sich ein …', zh: '正在稳定……', en: 'settling …' },
    needT:  { de: 'Erst 10 Schwingungen abwarten.', zh: '请先等测完 10 次全振动。', en: 'Wait for 10 oscillations first.' },
    needW:  { de: 'Erst warten, bis die Welle am Ende angekommen ist.', zh: '请先等波传到末端。', en: 'Wait until the wave has reached the end.' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint:   { de: 'Im 3D-Bild: Pendelkörper anklicken: loslassen / anhalten · Motor anklicken: ein / aus · Hebel am Anfang der Wellenmaschine anklicken: Welle starten.',
              zh: '在 3D 画面中：点击振子：释放 / 停下 · 点击电动机：开 / 关 · 点击波动演示仪起端的手柄：开始产生波。',
              en: 'In the 3D view: click the body: release / stop · click the motor: on / off · click the lever at the start of the wave machine: start the wave.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.oscillator = function (init) {
    const st = Object.assign({ mode: 'spring', modes: ['spring', 'drive', 'wave', 'standing'], D: 10, m: 100, curves: false, fi: 0, damp: 'weak', speed: 1,
      wf: 1, tension: 'low', kind: 'trans', fs: 1, comps: false, run: false, t: 0, x: 0, v: 0, meas: null, tSet: 0, records: [], cols: null, locked: [], seen: [] }, init);
    let api, svg, ctl = {}, readout, goBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    let curve = [];
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const fd = () => FD[st.fi];

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['spring', 'drive', 'wave', 'standing'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.D = Controls.segmented({ label: () => T_(STR.D), options: [10, 20, 40].map(v => ({ value: v, label: () => `${v} N/m` })), value: st.D, onChange: v => { st.D = v; hold(); update(); } });
      ctl.m = Controls.segmented({ label: () => T_(STR.m), options: [100, 200, 400].map(v => ({ value: v, label: () => `${v} g` })), value: st.m, onChange: v => { st.m = v; hold(); update(); } });
      ctl.curves = Controls.toggle({ label: () => T_(STR.curves), value: st.curves, onChange: v => { st.curves = !!v; update(); } });
      ctl.f = Controls.slider({ label: () => T_(STR.f), min: 0, max: FD.length - 1, step: 1, value: st.fi, format: v => `${N_(FD[v], 1)} Hz`, onChange: v => api_.setF(FD[v]) });
      ctl.damp = Controls.segmented({ label: () => T_(STR.damp), options: ['weak', 'strong'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.damp, onChange: v => { st.damp = v; st.tSet = st.t; update(); } });
      ctl.speed = Controls.segmented({ label: () => T_(STR.speed), options: [1, 4].map(v => ({ value: v, label: () => `× ${v}` })), value: st.speed, onChange: v => { st.speed = v; update(); } });
      ctl.wf = Controls.segmented({ label: () => T_(STR.wf), options: [0.5, 1, 2].map(v => ({ value: v, label: () => `${N_(v, 1)} Hz` })), value: st.wf, onChange: v => { st.wf = v; restartWave(); update(); } });
      ctl.tension = Controls.segmented({ label: () => T_(STR.tension), options: ['low', 'high'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.tension, onChange: v => { st.tension = v; restartWave(); update(); } });
      ctl.kind = Controls.segmented({ label: () => T_(STR.kind), options: ['trans', 'long'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.kind, onChange: v => { st.kind = v; restartWave(); update(); } });
      ctl.fs = Controls.slider({ label: () => T_(STR.fs), min: 5, max: 35, step: 1, value: Math.round(st.fs * 10), format: v => `${N_(v / 10, 1)} Hz`, onChange: v => { st.fs = v / 10; update(); } });
      ctl.comps = Controls.toggle({ label: () => T_(STR.comps), value: st.comps, onChange: v => { st.comps = !!v; update(); } });
      goBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggleRun() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.D.el, ctl.m.el, ctl.curves.el, ctl.f.el, ctl.damp.el, ctl.speed.el, ctl.wf.el, ctl.tension.el, ctl.kind.el, ctl.fs.el, ctl.comps.el),
        el('div', { class: 'ray-rec' }, goBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    // standing wave on the cord: k̃ = k − iα; Y(x) = s₀ sin(k̃ (L − x)) / sin(k̃ L)
    function standY(x) {
      const k = 2 * Math.PI * st.fs / CS;
      const num = csin(k * (LEN - x), -ALPHA * (LEN - x)), den = csin(k * LEN, -ALPHA * LEN);
      const q = cdiv(num, den);
      return [SS * q[0], SS * q[1]];
    }
    // the two travelling parts: Y = s₀ (e^{ik̃(L−x)} − e^{−ik̃(L−x)}) / (2i sin k̃L)
    function standParts(x) {
      const k = 2 * Math.PI * st.fs / CS, u = LEN - x;
      const den = csin(k * LEN, -ALPHA * LEN), den2 = [-2 * den[1], 2 * den[0]];      // 2i · sin
      const ePlus = [Math.exp(ALPHA * u) * Math.cos(k * u), Math.exp(ALPHA * u) * Math.sin(k * u)];   // e^{i k̃ u}, k̃ = k − iα
      const eMinus = [Math.exp(-ALPHA * u) * Math.cos(k * u), -Math.exp(-ALPHA * u) * Math.sin(k * u)];
      const a = cdiv(ePlus, den2), b = cdiv(eMinus, den2);
      return [[SS * a[0], SS * a[1]], [-SS * b[0], -SS * b[1]]];
    }

    function hold() { st.run = false; st.t = 0; st.x = st.mode === 'spring' ? -A0 : 0; st.v = 0; st.meas = null; st.tSet = 0; curve = []; }
    function restartWave() { if (st.mode === 'wave') { st.t = 0; } }

    function results() {
      const r = {};
      r.T = 2 * Math.PI * Math.sqrt(st.m / 1000 / st.D);
      const w0 = Math.sqrt(20 / 0.2), w = 2 * Math.PI * fd(), d = DELTA[st.damp];
      r.f0 = w0 / (2 * Math.PI);
      r.Ath = w0 * w0 * S0 / Math.sqrt((w0 * w0 - w * w) ** 2 + 4 * d * d * w * w) * 100;
      r.c = CW[st.tension]; r.lambda = r.c / st.wf;
      r.ls = CS / st.fs;
      let am = 0; for (let i = 0; i <= 120; i++) am = Math.max(am, cabs(standY(i / 120 * LEN)));
      r.amax = am * 100;     // cm
      const n = Math.round(st.fs * 2 * LEN / CS);
      r.nRes = n >= 1 && Math.abs(st.fs - n * CS / (2 * LEN)) < 0.051 ? n : null;
      r.steady = st.mode === 'drive' && st.run && st.t - st.tSet >= 3 / d;
      return r;
    }

    function acc(x, v, t) {
      if (st.mode === 'spring') return -(st.D / (st.m / 1000)) * x;
      const w0s = 100, d = DELTA[st.damp], s = S0 * Math.cos(2 * Math.PI * fd() * t);
      return -2 * d * v - w0s * x + w0s * s;
    }
    function stepOnce() {
      const h = STEP, x = st.x, v = st.v, t = st.t;
      const k1x = v, k1v = acc(x, v, t);
      const k2x = v + h / 2 * k1v, k2v = acc(x + h / 2 * k1x, v + h / 2 * k1v, t + h / 2);
      const k3x = v + h / 2 * k2v, k3v = acc(x + h / 2 * k2x, v + h / 2 * k2v, t + h / 2);
      const k4x = v + h * k3v, k4v = acc(x + h * k3x, v + h * k3v, t + h);
      const nx = x + h / 6 * (k1x + 2 * k2x + 2 * k3x + k4x), nv = v + h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      if (st.mode === 'spring' && x !== 0 && Math.sign(nx) !== Math.sign(x)) {
        const tp = t + h * (x / (x - nx));
        const m = st.meas || (st.meas = { n: 0, t0: null, t10: null });
        if (m.t10 == null) { if (m.t0 == null) m.t0 = tp; else { m.n++; if (m.n >= 20) m.t10 = tp - m.t0; } }
      }
      st.x = nx; st.v = nv; st.t = t + h;
    }
    function advance(dt) {
      if (!st.run) return;
      if (st.mode === 'standing') { st.t += dt; if (st.t > 3) see(`st|${st.fs.toFixed(1)}|${st.comps ? 1 : 0}`); return; }
      if (st.mode === 'wave') { st.t += dt; if (st.t * CW[st.tension] >= LEN) see(`wave|${st.wf}|${st.tension}|${st.kind}`); return; }
      const n = Math.round(dt / STEP);
      for (let i = 0; i < n; i++) {
        stepOnce();
        if (i % 10 === 0) curve.push([st.t, st.x * 100, st.v, acc(st.x, st.v, st.t)]);
      }
      while (curve.length && curve[0][0] < st.t - WIN) curve.shift();
      if (st.mode === 'drive' && st.t - st.tSet >= 3 / DELTA[st.damp]) see(`drive|${fd()}|${st.damp}`);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.res = results();
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(['spring', 'drive', 'wave', 'standing'][i]); });
      show(ctl.D, m === 'spring'); show(ctl.m, m === 'spring'); show(ctl.curves, m === 'spring');
      show(ctl.f, m === 'drive'); show(ctl.damp, m === 'drive'); show(ctl.speed, m === 'drive');
      show(ctl.wf, m === 'wave'); show(ctl.tension, m === 'wave'); show(ctl.kind, m === 'wave');
      show(ctl.fs, m === 'standing'); show(ctl.comps, m === 'standing');
      ctl.fs.set(Math.round(st.fs * 10)); ctl.fs.disable(locked('f'));
      ctl.mode.set(m); ctl.mode.disable(locked('mode'));
      ['D', 'm', 'curves', 'damp', 'speed', 'wf', 'tension', 'kind', 'comps'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.f.set(st.fi); ctl.f.disable(locked('f'));
      goBtn.disabled = locked('run');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    function txt(x, y, s, attrs = {}) {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    }

    function drawGraph(scaleCm) {
      WIN = st.mode === 'spring' ? 3 : 6;
      const x0 = 60, y0 = 34, w = 540, h = 190;
      const tEnd = Math.max(WIN, st.t), tStart = tEnd - WIN;
      const X = t => x0 + (t - tStart) / WIN * w, Y = s => y0 + h / 2 - s / scaleCm * h / 2;
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = Math.ceil(tStart); t <= tEnd + 1e-9; t++) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (X(t) < x0 + w - 76) txt(X(t), y0 + h + 18, N_(t, 0)); }   // the right end belongs to the axis label 't / s'
      for (const s of [-scaleCm, -scaleCm / 2, 0, scaleCm / 2, scaleCm]) { S('line', { x1: x0, y1: Y(s), x2: x0 + w, y2: Y(s), stroke: 'var(--line)', 'stroke-width': s === 0 ? 1.4 : 0.6 }, svg); txt(x0 - 6, Y(s) + 5, N_(s, scaleCm < 4 ? 1 : 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 't / s', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'x / cm', { 'text-anchor': 'start', fill: '#1f5fd6' });
      if (curve.length > 1) {
        const line = (k, sc, col) => S('polyline', { points: curve.map(p => `${X(p[0]).toFixed(1)},${Y(p[k] * sc).toFixed(1)}`).join(' '), fill: 'none', stroke: col, 'stroke-width': 2.2 }, svg);
        line(1, 1, '#1f5fd6');
        if (st.mode === 'spring' && st.curves) {
          const w0 = Math.sqrt(st.D / (st.m / 1000));
          line(2, scaleCm / (A0 * w0), '#27ae60');
          line(3, scaleCm / (A0 * w0 * w0), '#c0392b');
          txt(x0 + 90, y0 - 8, 'v', { fill: '#27ae60', 'font-weight': 700 });
          txt(x0 + 120, y0 - 8, 'a', { fill: '#c0392b', 'font-weight': 700 });
        }
        if (st.mode === 'drive') {
          const sp = [];
          for (let t = Math.max(tStart, 0); t <= st.t; t += 0.02) sp.push(`${X(t).toFixed(1)},${Y(S0 * 100 * Math.cos(2 * Math.PI * fd() * t)).toFixed(1)}`);
          if (sp.length > 1) S('polyline', { points: sp.join(' '), fill: 'none', stroke: '#e67e22', 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, svg);
          txt(x0 + 90, y0 - 8, T_({ de: 'Motor', zh: '电动机', en: 'motor' }), { fill: '#e67e22', 'text-anchor': 'start' });
        }
      }
    }

    function drawStanding(r) {
      const x0 = 40, y0 = 120, w = 560, sc = w / LEN, Ay = 3.2;   // px per cm
      S('line', { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, svg);
      S('rect', { x: x0 + w, y: y0 - 40, width: 10, height: 80, fill: '#555' }, svg);
      for (let m = 0; m <= LEN; m += 0.5) { S('line', { x1: x0 + m * sc, y1: 232, x2: x0 + m * sc, y2: 240, stroke: 'var(--muted)' }, svg); txt(x0 + m * sc, 258, `${N_(m, 1)} m`); }
      const env = [], envB = [], str = [], inc = [], refl = [];
      const wt = 2 * Math.PI * st.fs * st.t, c = Math.cos(wt), s_ = Math.sin(wt);
      for (let i = 0; i <= 120; i++) {
        const xm = i / 120 * LEN, Y = standY(xm), X = x0 + xm * sc, a = cabs(Y) * 100;
        env.push(`${X.toFixed(1)},${(y0 - a * Ay).toFixed(1)}`); envB.push(`${X.toFixed(1)},${(y0 + a * Ay).toFixed(1)}`);
        const y = st.run ? (Y[0] * c - Y[1] * s_) * 100 : 0;
        str.push(`${X.toFixed(1)},${(y0 - Math.max(-34, Math.min(34, y)) * Ay).toFixed(1)}`);
        if (st.comps && st.run) {
          const [I, Rf] = standParts(xm);
          inc.push(`${X.toFixed(1)},${(y0 - (I[0] * c - I[1] * s_) * 100 * Ay).toFixed(1)}`);
          refl.push(`${X.toFixed(1)},${(y0 - (Rf[0] * c - Rf[1] * s_) * 100 * Ay).toFixed(1)}`);
        }
      }
      if (st.run) {
        S('polyline', { points: env.join(' '), fill: 'none', stroke: '#9aa7b5', 'stroke-dasharray': '5 4' }, svg);
        S('polyline', { points: envB.join(' '), fill: 'none', stroke: '#9aa7b5', 'stroke-dasharray': '5 4' }, svg);
      }
      if (inc.length) {
        S('polyline', { points: inc.join(' '), fill: 'none', stroke: '#e67e22', 'stroke-width': 1.6 }, svg);
        S('polyline', { points: refl.join(' '), fill: 'none', stroke: '#27ae60', 'stroke-width': 1.6 }, svg);
        txt(x0 + 6, 24, '→', { fill: '#e67e22', 'text-anchor': 'start', 'font-weight': 700 });
        txt(x0 + 30, 24, '←', { fill: '#27ae60', 'text-anchor': 'start', 'font-weight': 700 });
      }
      S('polyline', { points: str.join(' '), fill: 'none', stroke: '#1f5fd6', 'stroke-width': 3 }, svg);
      if (r.nRes) txt(x0 + w - 4, 24, `${T_(STR.resN)} ${r.nRes}`, { 'text-anchor': 'end', fill: '#27ae60', 'font-weight': 700 });
    }

    function drawWave(r) {
      const x0 = 40, y0 = 130, w = 560, sc = w / LEN, Ay = 60;
      S('line', { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, svg);
      for (let m = 0; m <= LEN; m += 0.5) { S('line', { x1: x0 + m * sc, y1: 230, x2: x0 + m * sc, y2: 238, stroke: 'var(--muted)' }, svg); txt(x0 + m * sc, 256, `${N_(m, 1)} m`); }
      const n = 61, pts = [];
      for (let i = 0; i < n; i++) {
        const xm = i / (n - 1) * LEN, ph = st.t - xm / r.c;
        const u = st.run && ph > 0 ? Math.sin(2 * Math.PI * st.wf * ph) : 0;
        if (st.kind === 'trans') pts.push([x0 + xm * sc, y0 - u * Ay]);
        else pts.push([x0 + xm * sc + u * 14, y0]);
      }
      if (st.kind === 'trans') S('polyline', { points: pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: '#9aa7b5', 'stroke-width': 1.5 }, svg);
      pts.forEach((p, i) => S('circle', { cx: p[0], cy: p[1], r: i === 20 ? 7 : 4.5, fill: i === 20 ? '#c0392b' : '#1f5fd6' }, svg));
      if (st.run && st.t * r.c >= LEN && st.kind === 'trans') {
        let xc = ((r.c * st.t - r.c * 0.25 / st.wf) % r.lambda + r.lambda) % r.lambda;   // first crest
        if (xc < 0.05) xc += r.lambda;
        if (xc + r.lambda > LEN) xc = Math.max(0, xc - r.lambda);
        const xl = x0 + xc * sc;
        S('line', { x1: xl, y1: 52, x2: xl + r.lambda * sc, y2: 52, stroke: '#e67e22', 'stroke-width': 2 }, svg);
        txt(xl + r.lambda * sc / 2, 44, `λ = ${N_(r.lambda, 2)} m`, { fill: '#e67e22' });
      }
    }

    function watchValue() { const m = st.meas; if (!m || m.t0 == null) return 0; return m.t10 != null ? m.t10 : st.t - m.t0; }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      let s = '';
      if (st.mode === 'spring') {
        drawGraph(6);
        const m = st.meas, done = m && m.t10 != null;
        s = `D = ${st.D} N/m · m = ${st.m} g  ·  ${T_(STR.watch)}: ${N_(watchValue(), 2)} s` + (done ? `  ·  T = ${N_(m.t10 / 10, 3)} s` : '');
      }
      if (st.mode === 'drive') {
        drawGraph(12);
        s = `f = ${N_(fd(), 1)} Hz (f₀ = ${N_(r.f0, 2)} Hz)  ·  ${T_(STR.amp)}: ` + (r.steady ? `${N_(r.Ath, 1)} cm (${T_(STR.steady)})` : (st.run ? T_(STR.settling) : '—'));
      }
      if (st.mode === 'standing') { drawStanding(r); s = `f = ${N_(st.fs, 1)} Hz  ·  c = ${CS} m/s  ·  λ = ${N_(r.ls, 2)} m  ·  ${T_(STR.amax)}: ${st.run ? N_(r.amax, 1) + ' cm' : '—'}`; }
      if (st.mode === 'wave') { drawWave(r); s = `f = ${N_(st.wf, 1)} Hz  ·  c = ${N_(r.c, 1)} m/s  ·  λ = c / f = ${N_(r.lambda, 2)} m`; }
      readout.textContent = s;
      goBtn.textContent = st.run ? T_(STR.stop) : T_(st.mode === 'spring' ? STR.go : st.mode === 'drive' ? STR.motorOn : STR.waveOn);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', s);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        D: () => row('D', x => `${x.D} N/m`),
        m: () => row('m', x => `${x.m} g`),
        t10: () => row('10 T', x => `${N_(x.t10, 2)} s`),
        T: () => row('T', x => `${N_(x.t10 / 10, 3)} s`),
        Tth: () => row('2π √(m/D)', x => `${N_(2 * Math.PI * Math.sqrt(x.m / 1000 / x.D), 3)} s`),
        f: () => row('f', x => `${N_(x.f, 1)} Hz`),
        damp: () => row(T_(STR.damp), x => T_(STR[x.damp])),
        A: () => row('A', x => `${N_(x.A, 1)} cm`),
        wf: () => row('f', x => `${N_(x.wf, 1)} Hz`),
        c: () => row('c', x => `${N_(x.c, 1)} m/s`),
        lambda: () => row('λ', x => `${N_(x.lambda, 2)} m`),
        lf: () => row('λ · f', x => `${N_(x.lambda * x.wf, 2)} m/s`),
        fs: () => row('f', x => `${N_(x.fs, 1)} Hz`),
        amax: () => row(T_(STR.amax), x => `${N_(x.amax, 1)} cm`),
        ls: () => row('λ = c / f', x => `${N_(x.ls, 2)} m`),
        half: () => row('λ / 2', x => `${N_(x.ls / 2, 2)} m`)
      };
      const cols = st.cols || (st.mode === 'spring' ? ['D', 'm', 't10', 'T'] : st.mode === 'drive' ? ['f', 'damp', 'A'] : st.mode === 'standing' ? ['fs', 'amax', 'ls'] : ['wf', 'lambda', 'lf']);
      cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!st.run || !dt) return;
      const before = st.meas && st.meas.t10;
      advance(dt * (st.mode === 'drive' ? st.speed : 1));
      st.res = results();
      draw();
      const finished = st.meas && st.meas.t10 != null && before == null;
      if ((now - lastNotify > 300 || finished) && api) { lastNotify = now; api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      FD, LEN, A0, S0,
      waveY(xm) {
        if (st.mode === 'standing') { if (!st.run) return 0; const Y = standY(xm), w = 2 * Math.PI * st.fs * st.t; return (Y[0] * Math.cos(w) - Y[1] * Math.sin(w)) * 100 / 12; }
        const ph = st.t - xm / CW[st.tension]; return st.run && ph > 0 ? Math.sin(2 * Math.PI * st.wf * ph) : 0;
      },
      mount(stage, controls, a) { api = a; build(stage, controls); hold(); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const re = ['mode', 'D', 'm', 'fi', 'wf', 'tension', 'kind'].some(k => k in cfg && cfg[k] !== st[k]) || cfg.reset;
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if (re) hold();
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { st.mode = m; st.records = []; hold(); } update(); },
      toggleRun() {
        if (locked('run')) return;
        if (st.run) { hold(); update(); return; }
        hold(); st.run = true; st.tSet = 0; lastT = performance.now(); update();
      },
      setF(f) { if (locked('f')) return; const i = FD.indexOf(f); if (i < 0) return; st.fi = i; st.tSet = st.t; update(); },
      /** testing aid: run s seconds of lab time at once */
      runFor(s) { if (!st.run) { hold(); st.run = true; } advance(s); update(); },
      record() {
        if (locked('record')) return;
        st.res = results();
        note.textContent = '';
        let rec;
        if (st.mode === 'spring') {
          const m = st.meas;
          if (!m || m.t10 == null) { note.textContent = T_(STR.needT); return; }
          rec = { D: st.D, m: st.m, t10: Math.round(m.t10 * 100) / 100 };
          st.records = st.records.filter(x => !(x.D === rec.D && x.m === rec.m));
        } else if (st.mode === 'drive') {
          if (!st.res.steady) { note.textContent = T_(STR.wait); return; }
          rec = { f: fd(), damp: st.damp, A: Math.round(st.res.Ath * 10) / 10 };
          st.records = st.records.filter(x => !(x.f === rec.f && x.damp === rec.damp));
        } else if (st.mode === 'standing') {
          if (!st.run) { note.textContent = T_(STR.needS); return; }
          rec = { fs: st.fs, amax: st.res.amax, ls: st.res.ls };
          st.records = st.records.filter(x => Math.abs(x.fs - rec.fs) > 1e-9);
        } else {
          if (!(st.run && st.t * st.res.c >= LEN)) { note.textContent = T_(STR.needW); return; }
          rec = { wf: st.wf, c: st.res.c, lambda: st.res.lambda, kind: st.kind };
          st.records = st.records.filter(x => !(x.wf === rec.wf && x.c === rec.c));
        }
        st.records = st.records.concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
