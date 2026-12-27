/* Mechanik – track (Fahrbahn) with two light gates and an electronic timer.
   mode 'const': a cart with a small motor runs at constant speed on the level track (levels 1–3: 20 / 35 / 50 cm/s).
                 Gate 1 stands at 10 cm, gate 2 at 10 cm + s. The timer runs from gate 1 to gate 2.
   mode 'accel': the start end of the track is raised by h (1 / 2 / 4 cm over 100 cm), the cart rolls down from rest
                 with a = g · h / 100 cm (friction and the wheels' rotation neglected). Gate 1 is at the start
                 (0 cm), so the timer starts on release; gate 2 at s.
   mode 'pull':  the level track; a thread over a pulley at the end pulls the cart. n of the four 10 g pieces hang on the
                 thread (F = n · 0.0981 N), the others ride on the cart, so the total mass stays m = 250 g (+ load 0 / 250 /
                 500 g). a = F / m (friction compensated, pulley and thread ideal). The weight touches the floor when the
                 cart is at X_LAND = 80 cm (so s ≤ 70 cm); after that the cart rolls on at constant speed. Gate 1 at 0, gate 2 at s.
   All: a flag b = 5 cm wide on the cart; gate 2 also measures how long the flag interrupts it (Δt) → v = b / Δt.
   The timer shows times rounded to 1 ms, like a real one; all values in the table are computed from these.
   This file holds the physics, the run, the controls and the 2D view (graphs); sims/track3d.js renders 3D.

   apply(cfg) keys: mode, level (1…3), h (1|2|4), n (1…4), load (0|250|500 g), s (cm, 10…100), records,
                    locked (any of 'mode','level','h','n','load','s','start','record')
   state.res = { v (cm/s, const), a (cm/s², accel/pull), F (N, pull), m (g, pull), landed (pull), x1, x2, phase ('idle'|'run'|'done'), x (cm), tRun (s),
                 shownT, shownDt (timer displays), meas ({t, dt} after a run) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const LEVEL_V = { 1: 20, 2: 35, 3: 50 };
  const B = 5;            // flag width, cm
  const X_END = 120;      // the cart stops here (bumper)
  const G = 981;          // cm/s²
  const X_LAND = 80;      // pull: the hanging weight reaches the floor here
  const M0 = 250;         // pull: cart 210 g + four 10 g pieces
  const PIECE = 10;       // g

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    const:  { de: 'Wagen mit Motor (waagerecht)', zh: '电动小车（水平轨道）', en: 'Motor cart (level)' },
    accel:  { de: 'Wagen rollt (geneigte Bahn)', zh: '小车滚下（倾斜轨道）', en: 'Cart rolls (tilted track)' },
    pull:   { de: 'Wagen am Faden (Zugmasse)', zh: '细线牵引小车（钩码）', en: 'Cart pulled by a thread' },
    n:      { de: 'Massestücke am Faden (je 10 g)', zh: '挂在细线上的钩码（每个 10 g）', en: 'Pieces on the thread (10 g each)' },
    load:   { de: 'Zusatzmasse auf dem Wagen', zh: '小车上的附加质量', en: 'Extra mass on the cart' },
    aF:     { de: 'a über F', zh: 'a–F 图像', en: 'a against F' },
    level:  { de: 'Motorstufe', zh: '电机挡位', en: 'Motor setting' },
    h:      { de: 'Anfang der Bahn angehoben um', zh: '轨道起点垫高', en: 'Start of the track raised by' },
    s:      { de: 'Abstand der Lichtschranken s', zh: '两个光电门的距离 s', en: 'Distance between the gates s' },
    start:  { de: '▶ Start', zh: '▶ 开始', en: '▶ Start' },
    back:   { de: '↺ Zurück an den Start', zh: '↺ 回到起点', en: '↺ Back to the start' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    timer:  { de: 'Zeitmesser', zh: '计时器', en: 'Timer' },
    needRun:{ de: 'Lass den Wagen erst fahren (Start).', zh: '先让小车跑一次（开始）。', en: 'Let the cart run first (Start).' },
    idle:   { de: 'Bereit', zh: '准备就绪', en: 'Ready' },
    run:    { de: 'Der Wagen fährt …', zh: '小车在运动……', en: 'The cart is moving …' },
    done:   { de: 'Messung fertig', zh: '测量完成', en: 'Measurement done' },
    setting:{ de: 'Einstellung', zh: '设置', en: 'Setting' },
    lvl:    { de: 'Stufe {n}', zh: '第 {n} 挡', en: 'Level {n}' },
    st:     { de: 'Weg s über der Zeit t', zh: '路程 s 与时间 t 的关系', en: 'Distance s against time t' },
    stShort:{ de: 'Weg–Zeit', zh: '路程–时间', en: 'distance–time' },
    vtShort:{ de: 'Geschwindigkeit–Zeit', zh: '速度–时间', en: 'speed–time' },
    hintP:  { de: 'Im 3D-Bild: Klick auf den Wagen startet ihn, Lichtschranke 2 lässt sich verschieben. Die Massestücke, die nicht am Faden hängen, liegen auf dem Wagen – so bleibt die Gesamtmasse gleich. Die Reibung ist ausgeglichen.',
              zh: '在 3D 画面中：点击小车就开始运动，光电门 2 可以拖动。没有挂在细线上的钩码放在小车上——这样总质量保持不变。摩擦已经被平衡掉了。',
              en: 'In the 3D view: click the cart to start it; gate 2 can be dragged. The pieces not hanging on the thread ride on the cart, so the total mass stays the same. Friction is compensated.' },
    hint:   { de: 'Im 3D-Bild: Klick auf den Wagen startet ihn, Lichtschranke 2 lässt sich verschieben. Die Fahne auf dem Wagen ist b = 5 cm breit.',
              zh: '在 3D 画面中：点击小车就开始运动，光电门 2 可以拖动。小车上挡光片的宽度 b = 5 cm。',
              en: 'In the 3D view: click the cart to start it; gate 2 can be dragged. The flag on the cart is b = 5 cm wide.' }
  };
  const COLORS = ['#1f5fd6', '#e07a10', '#1a9a4a', '#7a3fb0'];

  function kin(st) {
    if (st.mode === 'const') {
      const v = LEVEL_V[st.level];
      return { v, a: 0, x1: 10, x2: 10 + st.s, tOf: x => x / v };
    }
    if (st.mode === 'pull') {
      const m = M0 + st.load, F = st.n * PIECE / 1000 * G / 100;   // N
      const a = st.n * PIECE * G / m;                                 // cm/s²
      const tL = Math.sqrt(2 * X_LAND / a), vL = a * tL;
      return { v: 0, a, F, m, x1: 0, x2: st.s, tL, vL,
        tOf: x => x <= X_LAND ? Math.sqrt(2 * x / a) : tL + (x - X_LAND) / vL };
    }
    const a = G * st.h / 100;
    return { v: 0, a, x1: 0, x2: st.s, tOf: x => Math.sqrt(2 * x / a) };
  }
  const xAt = (st, k, t) => st.mode === 'const' ? k.v * t
    : st.mode === 'pull' && t > k.tL ? X_LAND + k.vL * (t - k.tL) : 0.5 * k.a * t * t;

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.track = function (init) {
    const st = Object.assign({ mode: 'const', level: 1, h: 2, n: 1, load: 0, s: 40, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, backBtn, hint, raf = 0;
    let run = { phase: 'idle', t: 0, t0: 0, trace: [] };
    const locked = k => st.locked.includes(k);
    const fmtT = t => `${N(t, 3)} s`;
    const cm = x => `${N(x, 0)} cm`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), options: ['const', 'accel', 'pull'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.mode, onChange: v => { st.mode = v; reset(); update(); } });
      ctl.mode.el.classList.add('is-many');
      ctl.level = Controls.stepper({ label: () => T(STR.level), min: 1, max: 3, value: st.level, onChange: v => { st.level = v; reset(); update(); } });
      ctl.h = Controls.segmented({ label: () => T(STR.h), options: [1, 2, 4].map(k => ({ value: k, label: () => `${k} cm` })),
        value: st.h, onChange: v => { st.h = v; reset(); update(); } });
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 4, value: st.n, onChange: v => { st.n = v; reset(); update(); } });
      ctl.load = Controls.segmented({ label: () => T(STR.load), options: [0, 250, 500].map(k => ({ value: k, label: () => `${k} g` })),
        value: st.load, onChange: v => { st.load = v; reset(); update(); } });
      ctl.s = Controls.slider({ label: () => T(STR.s), min: 10, max: 100, step: 10, value: st.s, format: cm, onChange: v => { st.s = v; reset(); update(); } });
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (run.phase !== 'run') { reset(); update(); } } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.level.el, ctl.h.el, ctl.n.el, ctl.load.el, ctl.s.el),
        el('div', { class: 'ray-rec' }, startBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function reset() { cancelAnimationFrame(raf); run = { phase: 'idle', t: 0, t0: 0, trace: [] }; }

    /** Timer readings at run time t (s), rounded to 1 ms. */
    function timerAt(k, t) {
      const t1 = k.tOf(k.x1), t2 = k.tOf(k.x2), t3 = k.tOf(k.x2 + B);
      const r = x => Math.round(x * 1000) / 1000;
      const shownT = t < t1 ? 0 : t < t2 ? t - t1 : t2 - t1;
      const shownDt = t < t2 ? 0 : t < t3 ? t - t2 : t3 - t2;
      return { shownT: r(shownT), shownDt: r(shownDt), final: { t: r(t2 - t1), dt: r(t3 - t2) } };
    }

    function tick() {
      const k = kin(st);
      run.t = (performance.now() - run.t0) / 1000;
      const tEnd = k.tOf(X_END);
      if (run.t >= tEnd) { run.t = tEnd; run.phase = 'done'; }
      const x = xAt(st, k, run.t);
      const tm = timerAt(k, run.t);
      if (x >= k.x1 && (run.trace.length === 0 || run.trace[run.trace.length - 1][1] < k.x2 - k.x1)) run.trace.push([tm.shownT, Math.min(x, k.x2) - k.x1]);
      update(run.phase !== 'done');
      if (run.phase === 'run') raf = requestAnimationFrame(tick);
    }

    function update(silent) {
      st.level = Math.max(1, Math.min(3, Math.round(st.level)));
      if (![1, 2, 4].includes(st.h)) st.h = 2;
      st.n = Math.max(1, Math.min(4, Math.round(st.n)));
      if (![0, 250, 500].includes(st.load)) st.load = 0;
      const sMax = st.mode === 'pull' ? 70 : 100;
      st.s = Math.max(10, Math.min(sMax, Math.round(st.s / 10) * 10));
      const k = kin(st);
      const tm = timerAt(k, run.t);
      st.res = {
        v: k.v, a: k.a, F: k.F || 0, m: k.m || 0, x1: k.x1, x2: k.x2, phase: run.phase, tRun: run.t,
        x: run.phase === 'idle' ? 0 : Math.min(X_END, xAt(st, k, run.t)),
        landed: st.mode === 'pull' && run.phase !== 'idle' && run.t >= k.tL,
        shownT: tm.shownT, shownDt: tm.shownDt, meas: run.phase === 'done' ? tm.final : null
      };
      draw();
      ctl.s.setMax(sMax);
      Object.keys(ctl).forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key) || run.phase === 'run'); });
      ctl.level.el.style.display = st.mode === 'const' ? '' : 'none';
      ctl.h.el.style.display = st.mode === 'accel' ? '' : 'none';
      ctl.n.el.style.display = ctl.load.el.style.display = st.mode === 'pull' ? '' : 'none';
      startBtn.disabled = locked('start') || run.phase === 'run';
      backBtn.disabled = run.phase === 'run' || locked('start');
      recBtn.disabled = locked('record') || run.phase !== 'done';
      recBtn.title = run.phase === 'done' ? '' : T(STR.needRun);
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    // text helper; "_X" becomes a subscript
    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function graph(x0, y0, w, h, xMax, yMax, xStep, yStep, xLab, yLab, title, xDec = 0) {
      const X = t => x0 + t / xMax * w, Y = v => y0 + h - v / yMax * h;
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = 0, i = 0; t <= xMax + 1e-9; t += xStep, i++) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (xMax / xStep <= 6 || i % 2 === 0) txt(X(t), y0 + h + 18, N(t, xDec)); }
      for (let v = 0; v <= yMax + 1e-9; v += yStep) { S('line', { x1: x0, y1: Y(v), x2: x0 + w, y2: Y(v), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (v > 0) txt(x0 - 6, Y(v) + 5, N(v, 0), { 'text-anchor': 'end' }); }   // the origin shows one 0 (x axis)
      txt(x0 + w, y0 + h + 36, xLab, { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 10, yLab, { 'text-anchor': 'start' });
      if (title) txt(x0 + w / 2, 16, title);
      return { X, Y };
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      const recs = st.records.filter(x => x.mode === st.mode);
      if (st.mode === 'const') {
        const g = graph(70, 34, 520, 210, 5, 100, 1, 20, 't / s', 's / cm', T(STR.st));
        const levels = [...new Set(recs.map(x => x.level))].sort();
        levels.forEach(lv => {
          const pts = recs.filter(x => x.level === lv), c = COLORS[lv - 1];
          const v = pts.reduce((a, p) => a + p.s * p.t, 0) / pts.reduce((a, p) => a + p.t * p.t, 0);
          const tEnd = Math.min(5, 100 / v);
          if (recs.length > 1) S('line', { x1: g.X(0), y1: g.Y(0), x2: g.X(tEnd), y2: g.Y(v * tEnd), stroke: c, 'stroke-width': 2, opacity: 0.5 }, svg);
          pts.forEach(p => S('circle', { cx: g.X(p.t), cy: g.Y(p.s), r: 5, fill: c }, svg));
          const tl = tEnd * 0.82;
          if (recs.length > 1) txt(g.X(tl) - 10, g.Y(v * tl) - 6, T(STR.lvl).replace('{n}', lv), { 'text-anchor': 'end', fill: c });
        });
        if (run.trace.length > 1) S('polyline', { points: run.trace.filter(p => p[1] <= 100 && p[0] <= 5).map(p => `${g.X(p[0])},${g.Y(p[1])}`).join(' '), fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      } else if (st.mode === 'pull') {
        const gs = graph(56, 58, 240, 184, 4, 80, 1, 20, 't / s', 's / cm', null);
        const ga = graph(372, 58, 240, 184, 0.4, 200, 0.1, 40, 'F / N', 'a / (cm/s²)', null, 1);
        txt(176, 16, T(STR.stShort));
        txt(492, 16, T(STR.aF));
        const ms = [...new Set(recs.map(x => x.load))].sort((a, b) => a - b);
        ms.forEach(ld => {
          const m = M0 + ld, c = COLORS[[0, 250, 500].indexOf(ld)];
          const pts = recs.filter(x => x.load === ld);
          // model line a = F / m through the origin; a in cm/s² = 100 · F[N] / m[kg]
          const slope = 100 / (m / 1000), fEnd = Math.min(0.4, 200 / slope);
          if (recs.length > 1) S('line', { x1: ga.X(0), y1: ga.Y(0), x2: ga.X(fEnd), y2: ga.Y(slope * fEnd), stroke: c, 'stroke-width': 2, opacity: 0.45 }, svg);
          txt(ga.X(0) + 8, ga.Y(200) + 20 + [0, 250, 500].indexOf(ld) * 24, `m = ${m} g`, { 'text-anchor': 'start', fill: c });   // legend
          pts.forEach(p => {
            S('circle', { cx: gs.X(p.t), cy: gs.Y(p.s), r: 5, fill: c }, svg);
            S('circle', { cx: ga.X(p.n * PIECE / 1000 * G / 100), cy: ga.Y(2 * p.s / (p.t * p.t)), r: 5, fill: c }, svg);
          });
        });
        if (run.trace.length > 1) S('polyline', { points: run.trace.filter(p => p[1] <= 80 && p[0] <= 4).map(p => `${gs.X(p[0])},${gs.Y(p[1])}`).join(' '), fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      } else {
        const gs = graph(56, 58, 240, 184, 5, 100, 1, 20, 't / s', 's / cm', null);
        const gv = graph(372, 58, 240, 184, 5, 100, 1, 20, 't / s', 'v / (cm/s)', null);
        txt(176, 16, T(STR.stShort));
        txt(492, 16, T(STR.vtShort));
        const hs = [...new Set(recs.map(x => x.h))].sort();
        hs.forEach(hh => {
          const pts = recs.filter(x => x.h === hh), c = COLORS[[1, 2, 4].indexOf(hh)];
          const a = G * hh / 100;
          // curves of the model through the measured points (s = ½ a t², v = a t)
          const pl = []; for (let t = 0; t <= 5; t += 0.05) { const s = 0.5 * a * t * t; if (s > 100) break; pl.push(`${gs.X(t)},${gs.Y(s)}`); }
          if (recs.length > 1) S('polyline', { points: pl.join(' '), fill: 'none', stroke: c, 'stroke-width': 2, opacity: 0.45 }, svg);
          const tv = Math.min(5, 100 / a);
          if (recs.length > 1) S('line', { x1: gv.X(0), y1: gv.Y(0), x2: gv.X(tv), y2: gv.Y(a * tv), stroke: c, 'stroke-width': 2, opacity: 0.45 }, svg);
          pts.forEach(p => {
            S('circle', { cx: gs.X(p.t), cy: gs.Y(p.s), r: 5, fill: c }, svg);
            S('circle', { cx: gv.X(p.t + p.dt / 2), cy: gv.Y(B / p.dt), r: 5, fill: c }, svg);   // mean speed over the flag = speed at the middle of Δt
          });
        });
        if (run.trace.length > 1) S('polyline', { points: run.trace.filter(p => p[1] <= 100 && p[0] <= 5).map(p => `${gs.X(p[0])},${gs.Y(p[1])}`).join(' '), fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      }

      status.textContent = T(STR[r.phase]);
      status.classList.toggle('is-good', r.phase === 'done');
      readout.textContent = `${T(STR.timer)}: t = ${fmtT(r.shownT)}  ·  Δt = ${fmtT(r.shownDt)}  ·  s = ${cm(st.s)}  ·  b = ${B} cm`;
      startBtn.textContent = T(STR.start);
      backBtn.textContent = T(STR.back);
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (recs.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { html: h }), ...recs.map(x => el('td', { text: f(x) }))));
        if (st.mode === 'const') {
          row(T(STR.setting), x => T(STR.lvl).replace('{n}', x.level));
          row('s', x => cm(x.s)); row('t', x => fmtT(x.t)); row('v = s / t', x => `${N(x.s / x.t, 1)} cm/s`);
        } else if (st.mode === 'pull') {
          const F = x => x.n * PIECE / 1000 * G / 100, a = x => 2 * x.s / (x.t * x.t);
          row('F', x => `${N(F(x), 3)} N`); row('m', x => `${M0 + x.load} g`);
          row('s', x => cm(x.s)); row('t', x => fmtT(x.t));
          row('a = 2s / t²', x => `${N(a(x), 1)} cm/s²`);
          row('m · a', x => `${N((M0 + x.load) / 1000 * a(x) / 100, 3)} N`);
        } else {
          row(T(STR.setting), x => `h = ${x.h} cm`);
          row('s', x => cm(x.s)); row('t', x => fmtT(x.t)); row('t²', x => `${N(x.t * x.t, 3)} s²`);
          row('a = 2s / t²', x => `${N(2 * x.s / (x.t * x.t), 1)} cm/s²`);
          row('Δt', x => fmtT(x.dt)); row('v = b / Δt', x => `${N(B / x.dt, 1)} cm/s`);
        }
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(st.mode === 'pull' ? STR.hintP : STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      B, X_END, LEVEL_V, X_LAND, M0,
      kin: () => kin(st),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const changes = ['mode', 'level', 'h', 'n', 'load', 's'].some(k => k in cfg && cfg[k] !== st[k]);
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (changes || 'records' in cfg) reset();
        update(true);
      },
      start() {
        if (locked('start') || run.phase === 'run') return;
        reset();
        run.phase = 'run'; run.t0 = performance.now();
        update();
        raf = requestAnimationFrame(tick);
      },
      /** Testing aid: finish the running (or a new) run at once. */
      finish() {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        const k = kin(st);
        run.t0 = performance.now() - k.tOf(X_END) * 1000 - 1;
        tick();
      },
      /** 3D: move gate 2 to x (cm along the track). */
      gateTo(x) {
        if (locked('s') || run.phase === 'run') return;
        const s = Math.max(10, Math.min(st.mode === 'pull' ? 70 : 100, Math.round((x - kin(st).x1) / 10) * 10));
        if (s !== st.s) { st.s = s; reset(); update(); }
      },
      record() {
        if (locked('record') || run.phase !== 'done') return;
        const m = st.res.meas;
        const rec = { mode: st.mode, level: st.level, h: st.h, n: st.n, load: st.load, s: st.s, t: m.t, dt: m.dt };
        const same = x => x.mode === rec.mode && x.s === rec.s && (rec.mode === 'const' ? x.level === rec.level : rec.mode === 'accel' ? x.h === rec.h : x.n === rec.n && x.load === rec.load);
        st.records = st.records.filter(x => !same(x)).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
