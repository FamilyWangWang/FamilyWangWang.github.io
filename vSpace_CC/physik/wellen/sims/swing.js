/* Schwingungen & Wellen – thread pendulum (Fadenpendel). A bob (50, 100 or 200 g, small compared with the thread
   length) hangs on a thread of length l = 25…100 cm (pivot to the bob's centre). It is pulled aside by the angle φ₀
   (5…30°) and released. Motion: φ'' = −(g / l) · sin φ (no friction), integrated with RK4 in steps of 1 ms, so
   large amplitudes give slightly longer periods. A light gate at the lowest point starts a stopwatch (0.01 s) at the
   first passage and stops it after 10 full oscillations (20 more passages). Time-lapse ×1 or ×4.
   This file holds the physics, the controls and the 2D view (displacement–time graph); sims/swing3d.js renders 3D.

   apply(cfg) keys: l (m), m (g), amp (°), speed (1|4), records, cols, locked (any of 'l','m','amp','speed','run','record')
   state: phase ('hold'|'swing'), t (s since release), phi (rad), meas = { n (passages), t0, t10 (s, when finished) }
   state.res = { s (cm, horizontal displacement), T (s, theory for this amplitude), T0 (small-angle formula) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81, STEP = 1e-3, WIN = 8;

  const STR = {
    l:      { de: 'Fadenlänge l', zh: '摆长 l', en: 'Thread length l' },
    m:      { de: 'Masse des Pendelkörpers', zh: '摆球的质量', en: 'Mass of the bob' },
    amp:    { de: 'Auslenkwinkel φ₀', zh: '摆角 φ₀', en: 'Release angle φ₀' },
    speed:  { de: 'Zeitraffer', zh: '快进', en: 'Time-lapse' },
    go:     { de: '▶ Loslassen und 10 Schwingungen messen', zh: '▶ 释放并测量 10 次全振动', en: '▶ Release and time 10 oscillations' },
    stop:   { de: '■ Anhalten', zh: '■ 停下', en: '■ Stop' },
    watch:  { de: 'Stoppuhr (10 Schwingungen)', zh: '秒表（10 次全振动）', en: 'Stopwatch (10 oscillations)' },
    count:  { de: 'Schwingungen gezählt', zh: '已计振动次数', en: 'Oscillations counted' },
    graph:  { de: 'Auslenkung s über der Zeit t', zh: '位移 s 随时间 t 的变化', en: 'Displacement s against time t' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needT:  { de: 'Erst eine Messung über 10 Schwingungen abwarten.', zh: '请先等测完 10 次全振动。', en: 'Wait for a measurement over 10 oscillations first.' },
    hint:   { de: 'Im 3D-Bild: Pendelkörper zur Seite ziehen und loslassen – die Messung startet von selbst. Klick auf die Klemme oben ändert die Fadenlänge, Klick auf den Pendelkörper hält ihn an bzw. wechselt im Stillstand die Masse.',
              zh: '在 3D 画面中：把摆球拉向一边再松开——测量会自动开始。点击上方的夹子可以改变摆长，点击摆球可以让它停下；静止时点击可以更换质量。',
              en: 'In the 3D view: pull the bob aside and let go – the timing starts by itself. Click the clamp at the top to change the length, click the bob to stop it or, while it rests, to change the mass.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function Kell(k) { let a = 1, b = Math.sqrt(1 - k * k); for (let i = 0; i < 20; i++) { const an = (a + b) / 2; b = Math.sqrt(a * b); a = an; } return Math.PI / (2 * a); }

  window.Sims = window.Sims || {};
  window.Sims.swing = function (init) {
    const st = Object.assign({ l: 1.0, m: 100, amp: 10, speed: 1, phase: 'hold', t: 0, phi: 0, om: 0, meas: null, curve: [],
      records: [], cols: ['l', 'm', 'amp', 't10', 'T'], locked: [] }, init);
    let api, svg, ctl = {}, readout, goBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.l = Controls.slider({ label: () => T_(STR.l), min: 25, max: 100, step: 5, value: Math.round(st.l * 100), format: v => `${N(v, 0)} cm`, onChange: v => api_.setL(v / 100) });
      ctl.m = Controls.segmented({ label: () => T_(STR.m), options: [50, 100, 200].map(v => ({ value: v, label: () => `${v} g` })), value: st.m, onChange: v => { st.m = v; hold(); update(); } });
      ctl.amp = Controls.slider({ label: () => T_(STR.amp), min: 5, max: 30, step: 5, value: st.amp, format: v => `${N(v, 0)}°`, onChange: v => api_.setAmp(v) });
      ctl.speed = Controls.segmented({ label: () => T_(STR.speed), options: [1, 4].map(v => ({ value: v, label: () => `× ${v}` })), value: st.speed, onChange: v => { st.speed = v; update(); } });
      goBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => (st.phase === 'swing' ? api_.hold() : api_.release()) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.l.el, ctl.m.el, ctl.amp.el, ctl.speed.el), el('div', { class: 'ray-rec' }, goBtn), readout, note,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function hold() { st.phase = 'hold'; st.t = 0; st.phi = -st.amp * Math.PI / 180; st.om = 0; st.meas = null; st.curve = []; }

    function theory() {
      const T0 = 2 * Math.PI * Math.sqrt(st.l / g);
      const T = 4 * Math.sqrt(st.l / g) * Kell(Math.sin(st.amp * Math.PI / 360));
      return { T0, T };
    }

    function deriv(phi, om) { return [om, -(g / st.l) * Math.sin(phi)]; }
    function stepOnce() {
      const h = STEP, p = st.phi, o = st.om;
      const k1 = deriv(p, o), k2 = deriv(p + h / 2 * k1[0], o + h / 2 * k1[1]), k3 = deriv(p + h / 2 * k2[0], o + h / 2 * k2[1]), k4 = deriv(p + h * k3[0], o + h * k3[1]);
      const np = p + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      const no = o + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      // passage through the lowest point (sign change of φ): interpolate the moment for the light gate
      if (p !== 0 && Math.sign(np) !== Math.sign(p)) {
        const tp = st.t + h * (p / (p - np));
        const m = st.meas || (st.meas = { n: 0, t0: null, t10: null });
        if (m.t10 == null) {
          if (m.t0 == null) m.t0 = tp; else { m.n++; if (m.n >= 20) m.t10 = tp - m.t0; }
        }
      }
      st.phi = np; st.om = no; st.t += h;
    }
    function advance(dt) {
      const n = Math.round(dt / STEP);
      for (let i = 0; i < n; i++) {
        stepOnce();
        if (i % 20 === 0) st.curve.push([st.t, st.l * Math.sin(st.phi) * 100]);
      }
      while (st.curve.length && st.curve[0][0] < st.t - WIN) st.curve.shift();
    }

    function update(silent) {
      st.l = Math.max(0.25, Math.min(1, Math.round(st.l * 20) / 20));
      if (![50, 100, 200].includes(st.m)) st.m = 100;
      st.amp = Math.max(5, Math.min(30, Math.round(st.amp / 5) * 5));
      if (st.phase === 'hold') st.phi = -st.amp * Math.PI / 180;
      const th = theory();
      st.res = { s: st.l * Math.sin(st.phi) * 100, T: th.T, T0: th.T0 };
      draw();
      ctl.l.set(Math.round(st.l * 100)); ctl.l.disable(locked('l'));
      ctl.amp.set(st.amp); ctl.amp.disable(locked('amp'));
      ['m', 'speed'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      goBtn.disabled = locked('run');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function watchValue() {
      const m = st.meas;
      if (!m || m.t0 == null) return 0;
      return m.t10 != null ? m.t10 : st.t - m.t0;
    }

    function draw() {
      svg.innerHTML = '';
      const x0 = 60, y0 = 44, w = 560, h = 190, sMax = 60;
      const tEnd = Math.max(WIN, st.t), tStart = tEnd - WIN;
      const X = t => x0 + (t - tStart) / WIN * w, Y = s => y0 + h / 2 - s / sMax * h / 2;
      txt(x0 + w / 2, 18, T_(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = Math.ceil(tStart); t <= tEnd + 1e-9; t++) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (X(t) < x0 + w - 76) txt(X(t), y0 + h + 18, N(t, 0)); }   // the right end belongs to the axis label 't / s'
      for (let s = -sMax; s <= sMax; s += 20) { S('line', { x1: x0, y1: Y(s), x2: x0 + w, y2: Y(s), stroke: 'var(--line)', 'stroke-width': s === 0 ? 1.4 : 0.6 }, svg); txt(x0 - 6, Y(s) + 5, N(s, 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 't / s', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 's / cm', { 'text-anchor': 'start' });
      if (st.curve.length > 1) S('polyline', { points: st.curve.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' '), fill: 'none', stroke: '#1f5fd6', 'stroke-width': 2.2 }, svg);
      S('circle', { cx: X(Math.max(st.t, tStart)), cy: Y(st.res.s), r: 5, fill: '#c0392b' }, svg);

      const m = st.meas;
      const done = m && m.t10 != null;
      readout.textContent = `l = ${N(st.l * 100, 0)} cm · m = ${st.m} g · φ₀ = ${N(st.amp, 0)}°  ·  ${T_(STR.watch)}: ${N(watchValue(), 2)} s`
        + (m && m.t0 != null && !done ? `  ·  ${T_(STR.count)}: ${Math.floor(m.n / 2)}` : '')
        + (done ? `  ·  T = ${N(m.t10 / 10, 3)} s` : '');
      goBtn.textContent = T_(st.phase === 'swing' ? STR.stop : STR.go);
      note.textContent = T_(STR.needT);
      note.style.display = 'none';
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
      const COLS = {
        l: () => row('l', x => `${N(x.l * 100, 0)} cm`),
        m: () => row('m', x => `${x.m} g`),
        amp: () => row('φ₀', x => `${x.amp}°`),
        t10: () => row('10 T', x => `${N(x.t10, 2)} s`),
        T: () => row('T', x => `${N(x.t10 / 10, 3)} s`),
        T2: () => row('T²', x => `${N((x.t10 / 10) ** 2, 2)} s²`),
        g: () => row('g = 4π² l / T²', x => `${N(4 * Math.PI ** 2 * x.l / (x.t10 / 10) ** 2, 2)} m/s²`),
        A: () => row('ŝ', x => `${N(x.l * 100 * Math.sin(x.amp * Math.PI / 180), 1)} cm`),
        f: () => row('f = 1 / T', x => `${N(10 / x.t10, 3)} Hz`)
      };
      st.cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (st.phase !== 'swing') return;
      const before = st.meas && st.meas.t10;
      advance(dt * st.speed);
      st.res.s = st.l * Math.sin(st.phi) * 100;
      draw();
      const finished = st.meas && st.meas.t10 != null && before == null;
      if ((now - lastNotify > 300 || finished) && api) { lastNotify = now; api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      theory,
      mount(stage, controls, a) { api = a; build(stage, controls); hold(); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const re = ['l', 'm', 'amp'].some(k => k in cfg && cfg[k] !== st[k]) || cfg.reset;
        Object.assign(st, cfg);
        delete st.reset;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (re || st.locked.includes('run')) hold();
        update(true);
      },
      setL(l) { if (locked('l')) return; const v = Math.max(0.25, Math.min(1, Math.round(l * 20) / 20)); if (v !== st.l) { st.l = v; hold(); update(); } },
      nextL() { if (locked('l')) return; const ls = [0.25, 0.5, 0.75, 1]; const i = ls.findIndex(x => x > st.l + 1e-9); st.l = ls[i < 0 ? 0 : i]; hold(); update(); },
      setAmp(a) { if (locked('amp')) return; const v = Math.max(5, Math.min(30, Math.round(a / 5) * 5)); if (st.phase === 'swing') hold(); if (v !== st.amp) st.amp = v; update(); },
      nextMass() { if (locked('m') || st.phase === 'swing') return; st.m = st.m === 50 ? 100 : st.m === 100 ? 200 : 50; hold(); update(); },
      release() { if (locked('run')) return; hold(); st.phase = 'swing'; lastT = performance.now(); update(); },
      hold() { hold(); update(); },
      /** testing aid: run the pendulum for s seconds of lab time at once */
      runFor(s) { if (st.phase !== 'swing') { hold(); st.phase = 'swing'; } advance(s); update(); },
      record() {
        if (locked('record')) return;
        const m = st.meas;
        if (!m || m.t10 == null) { note.style.display = ''; return; }
        const rec = { l: st.l, m: st.m, amp: st.amp, t10: Math.round(m.t10 * 100) / 100 };
        st.records = st.records.filter(x => !(x.l === rec.l && x.m === rec.m && x.amp === rec.amp)).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
