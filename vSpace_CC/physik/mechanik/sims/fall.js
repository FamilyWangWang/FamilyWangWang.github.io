/* Mechanik – free fall (freier Fall).
   mode 'gate': an electromagnet holds a ball (4 cm diameter, steel or wood). Switching the magnet off starts the timer;
                a light gate h below stops it (t). The gate also measures how long the ball interrupts it (Δt) → v = d / Δt.
                Air resistance on the balls is neglected: h = ½ g t², g = 9.81 m/s².
   mode 'tube': a 1 m glass tube with a coin and a feather. With air both fall with air resistance (terminal speeds
                10 m/s and 0.5 m/s, x = v∞²/g · ln cosh(g t / v∞)); with the air pumped out both fall freely.
   'slow' plays the motion 10 × (tube: 4 ×) slower; the timer still shows the real time.
   This file holds the physics, the run, the controls and the 2D view; sims/fall3d.js renders 3D.

   apply(cfg) keys: mode, ball ('steel'|'wood'), h (cm 10…120), air (bool), slow (bool), records,
                    locked (any of 'mode','ball','h','air','slow','start','record')
   state.res = { phase, tRun (s, real time), x (cm fallen, gate mode), coin, feather (cm, tube mode),
                 shownT, shownDt, meas } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const G = 981, D = 4, X_CATCH = 130, TUBE = 100;
  const VT = { coin: 1000, feather: 50 };   // cm/s, terminal speeds in air

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    gate:   { de: 'Fallgerät mit Lichtschranke', zh: '带光电门的落体装置', en: 'Drop apparatus with light gate' },
    tube:   { de: 'Fallrohr: Münze und Feder', zh: '牛顿管：硬币和羽毛', en: 'Fall tube: coin and feather' },
    ball:   { de: 'Kugel (4 cm)', zh: '小球（直径 4 cm）', en: 'Ball (4 cm)' },
    steel:  { de: 'Stahl (260 g)', zh: '钢球（260 g）', en: 'steel (260 g)' },
    wood:   { de: 'Holz (20 g)', zh: '木球（20 g）', en: 'wood (20 g)' },
    h:      { de: 'Fallhöhe h bis zur Lichtschranke', zh: '到光电门的下落高度 h', en: 'Drop height h to the gate' },
    air:    { de: 'Luft im Rohr', zh: '管内有空气', en: 'Air in the tube' },
    slow:   { de: 'Zeitlupe', zh: '慢动作', en: 'Slow motion' },
    start:  { de: '▶ Magnet aus – fallen lassen', zh: '▶ 断开电磁铁——释放', en: '▶ Magnet off – drop' },
    startT: { de: '▶ Rohr umdrehen – fallen lassen', zh: '▶ 翻转管子——释放', en: '▶ Turn the tube – drop' },
    back:   { de: '↺ Wieder aufhängen', zh: '↺ 重新挂好', en: '↺ Hang it up again' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    timer:  { de: 'Zeitmesser', zh: '计时器', en: 'Timer' },
    idle:   { de: 'Bereit', zh: '准备就绪', en: 'Ready' },
    run:    { de: 'Fällt …', zh: '正在下落……', en: 'Falling …' },
    done:   { de: 'Messung fertig', zh: '测量完成', en: 'Measurement done' },
    needRun:{ de: 'Lass die Kugel erst fallen.', zh: '先让小球落下。', en: 'Drop the ball first.' },
    coin:   { de: 'Münze', zh: '硬币', en: 'coin' },
    feather:{ de: 'Feder', zh: '羽毛', en: 'feather' },
    arrived:{ de: 'unten nach', zh: '到达底部用时', en: 'at the bottom after' },
    falling:{ de: 'fällt noch', zh: '还在下落', en: 'still falling' },
    vacuum: { de: 'Luft abgepumpt', zh: '空气已抽出', en: 'air pumped out' },
    withAir:{ de: 'mit Luft', zh: '有空气', en: 'with air' },
    ballN:  { de: 'Kugel', zh: '小球', en: 'Ball' },
    st:     { de: 'Fallweg–Zeit', zh: '下落距离–时间', en: 'distance–time' },
    vt:     { de: 'Geschwindigkeit–Zeit', zh: '速度–时间', en: 'speed–time' },
    tubeG:  { de: 'Fallweg im Rohr über der Zeit', zh: '管中下落距离随时间的变化', en: 'Distance fallen in the tube against time' },
    hint:   { de: 'Die Kugel hat d = 4 cm Durchmesser. Im 3D-Bild: Klick auf die Kugel (oder das Rohr) lässt fallen, die Lichtschranke lässt sich verschieben.',
              zh: '小球直径 d = 4 cm。在 3D 画面中：点击小球（或管子）就会释放，光电门可以拖动。',
              en: 'The ball has a diameter d = 4 cm. In the 3D view: click the ball (or the tube) to drop it; the light gate can be dragged.' }
  };

  const xFree = t => 0.5 * G * t * t;
  const tFree = x => Math.sqrt(2 * x / G);
  const xAir = (vt, t) => vt * vt / G * Math.log(Math.cosh(G * t / vt));

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.fall = function (init) {
    const st = Object.assign({ mode: 'gate', ball: 'steel', h: 50, air: true, slow: false, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, backBtn, hint, raf = 0;
    let run = { phase: 'idle', t: 0, wall0: 0, trace: [] };
    const locked = k => st.locked.includes(k);
    const fmtT = t => `${N(t, 4)} s`;
    const cm = x => `${N(x, 0)} cm`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), options: ['gate', 'tube'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.mode, onChange: v => { st.mode = v; reset(); update(); } });
      ctl.mode.el.classList.add('is-many');
      ctl.ball = Controls.segmented({ label: () => T(STR.ball), options: ['steel', 'wood'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.ball, onChange: v => { st.ball = v; reset(); update(); } });
      ctl.h = Controls.slider({ label: () => T(STR.h), min: 10, max: 120, step: 10, value: st.h, format: cm, onChange: v => { st.h = v; reset(); update(); } });
      ctl.air = Controls.toggle({ label: () => T(STR.air), value: st.air, onChange: v => { st.air = v; reset(); update(); } });
      ctl.slow = Controls.toggle({ label: () => T(STR.slow), value: st.slow, onChange: v => { st.slow = v; update(); } });
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (run.phase !== 'run') { reset(); update(); } } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.ball.el, ctl.h.el, ctl.air.el, ctl.slow.el),
        el('div', { class: 'ray-rec' }, startBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    // slow motion: 10 × slower for the ball, 4 × slower in the tube (the feather takes 2 s anyway)
    const slowF = () => !st.slow ? 1 : st.mode === 'gate' ? 0.1 : 0.25;

    function reset() { cancelAnimationFrame(raf); run = { phase: 'idle', t: 0, wall0: 0, trace: [] }; }

    // end of the run (real seconds)
    function tEnd() {
      if (st.mode === 'gate') return tFree(X_CATCH);
      return Math.max(tOf('coin'), tOf('feather'));
    }
    function posOf(obj, t) {
      const x = st.air ? xAir(VT[obj], t) : xFree(t);
      return Math.min(TUBE, x);
    }
    function tOf(obj) {
      if (!st.air) return tFree(TUBE);
      // invert x(t) numerically
      let lo = 0, hi = 30;
      for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (xAir(VT[obj], m) < TUBE) lo = m; else hi = m; }
      return hi;
    }
    function timerAt(t) {
      const r = x => Math.round(x * 10000) / 10000;   // the timer resolves 0.1 ms
      const t2 = tFree(st.h), t3 = tFree(st.h + D);
      return {
        shownT: r(t < t2 ? t : t2), shownDt: r(t < t2 ? 0 : t < t3 ? t - t2 : t3 - t2),
        final: { t: r(t2), dt: r(t3 - t2) }
      };
    }

    function tick() {
      const scale = slowF();
      run.t = (performance.now() - run.wall0) / 1000 * scale;
      if (run.t >= tEnd()) { run.t = tEnd(); run.phase = 'done'; }
      if (st.mode === 'gate') { if (run.t <= tFree(st.h)) run.trace.push([run.t, xFree(run.t)]); }
      else run.trace.push([run.t, posOf('coin', run.t), posOf('feather', run.t)]);
      update(run.phase !== 'done');
      if (run.phase === 'run') raf = requestAnimationFrame(tick);
    }

    function update(silent) {
      st.h = Math.max(10, Math.min(120, Math.round(st.h / 10) * 10));
      const tm = timerAt(run.t);
      const gate = st.mode === 'gate';
      st.res = {
        phase: run.phase, tRun: run.t,
        x: run.phase === 'idle' ? 0 : Math.min(X_CATCH, xFree(run.t)),
        coin: run.phase === 'idle' ? 0 : posOf('coin', run.t), feather: run.phase === 'idle' ? 0 : posOf('feather', run.t),
        tCoin: tOf('coin'), tFeather: tOf('feather'),
        shownT: gate ? tm.shownT : 0, shownDt: gate ? tm.shownDt : 0, meas: gate && run.phase === 'done' ? tm.final : null
      };
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || run.phase === 'run'); });
      ctl.ball.el.style.display = gate ? '' : 'none';
      ctl.h.el.style.display = gate ? '' : 'none';
      ctl.air.el.style.display = gate ? 'none' : '';
      startBtn.disabled = locked('start') || run.phase === 'run';
      backBtn.disabled = run.phase === 'run' || locked('start');
      recBtn.disabled = locked('record') || !st.res.meas;
      recBtn.title = st.res.meas ? '' : T(STR.needRun);
      recBtn.parentNode.style.display = !gate || (locked('record') && !st.records.length) ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg); t.textContent = s; return t; };

    function graph(x0, y0, w, h, xMax, yMax, xStep, yStep, xLab, yLab, title, xd = 1, yd = 0) {
      const X = t => x0 + t / xMax * w, Y = v => y0 + h - v / yMax * h;
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = 0, i = 0; t <= xMax + 1e-9; t += xStep, i++) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if ((xMax / xStep <= 6 && xd === 0) || i % 2 === 0) txt(X(t), y0 + h + 18, N(t, xd)); }
      for (let v = 0; v <= yMax + 1e-9; v += yStep) { S('line', { x1: x0, y1: Y(v), x2: x0 + w, y2: Y(v), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (v > 0) txt(x0 - 6, Y(v) + 5, N(v, yd), { 'text-anchor': 'end' }); }   // the origin shows one 0 (x axis)
      txt(x0 + w, y0 + h + 36, xLab, { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 10, yLab, { 'text-anchor': 'start' });
      if (title) txt(x0 + w / 2, 16, title);
      return { X, Y };
    }

    // after every redraw: chart titles must not cover the axis labels (phone font)
    function draw() { drawChart(); CC.clearTitles(svg); }
    function drawChart() {
      svg.innerHTML = '';
      const r = st.res;
      if (st.mode === 'gate') {
        const gs = graph(56, 58, 240, 184, 0.5, 120, 0.1, 20, 't / s', 'h / cm', T(STR.st));
        const gv = graph(372, 58, 240, 184, 0.5, 5, 0.1, 1, 't / s', 'v / (m/s)', T(STR.vt));
        // model curves
        const pl = []; for (let t = 0; t <= 0.5; t += 0.01) { const x = xFree(t); if (x > 120) break; pl.push(`${gs.X(t)},${gs.Y(x)}`); }
        S('polyline', { points: pl.join(' '), fill: 'none', stroke: '#1f5fd6', 'stroke-width': 2, opacity: st.records.length ? 0.45 : 0 }, svg);
        S('line', { x1: gv.X(0), y1: gv.Y(0), x2: gv.X(0.5), y2: gv.Y(9.81 * 0.5), stroke: '#1f5fd6', 'stroke-width': 2, opacity: st.records.length ? 0.45 : 0 }, svg);
        st.records.forEach(p => {
          const c = p.ball === 'steel' ? '#4b5560' : '#b07a3e';
          S('circle', { cx: gs.X(p.t), cy: gs.Y(p.h), r: 5, fill: c, stroke: '#fff', 'stroke-width': 1 }, svg);
          S('circle', { cx: gv.X(p.t + p.dt / 2), cy: gv.Y(D / p.dt / 100), r: 5, fill: c, stroke: '#fff', 'stroke-width': 1 }, svg);
        });
        if (run.trace.length > 1) S('polyline', { points: run.trace.map(p => `${gs.X(p[0])},${gs.Y(p[1])}`).join(' '), fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
        readout.textContent = `${T(STR.timer)}: t = ${fmtT(r.shownT)}  ·  Δt = ${fmtT(r.shownDt)}  ·  h = ${cm(st.h)}  ·  d = 4 cm`;
      } else {
        const tMax = 2.5;
        const g = graph(70, 34, 520, 210, tMax, 100, 0.5, 20, 't / s', 'x / cm', T(STR.tubeG), 1);
        const labs = {};
        let yF = 0;
        [['coin', '#c9a04a', 1], ['feather', '#7a3fb0', 2]].forEach(([k, c, i]) => {
          const pts = run.trace.map(p => `${g.X(Math.min(tMax, p[0]))},${g.Y(p[i])}`);
          if (pts.length > 1) S('polyline', { points: pts.join(' '), fill: 'none', stroke: c, 'stroke-width': 2.5 }, svg);
          const last = run.trace[run.trace.length - 1];
          if (last) {
            // coin above its line, feather below it; at the top both below, at the bottom (start) both above
            const y = g.Y(last[i]), yy = y < 60 ? y + 18 : k === 'coin' || y > 225 ? y - 6 : y + 16;
            if (k === 'feather') yF = y;
            labs[k] = txt(g.X(Math.min(tMax, last[0])) + 8, yy, T(STR[k]), { 'text-anchor': 'start', fill: c });
          }
        });
        // in vacuum both lines coincide: the feather's name moves one line away from the coin's
        if (labs.coin && labs.feather) CC.declutter([labs.feather], yF > 225 ? -1 : 1, 3, [labs.coin]);
        const st2 = obj => (r.phase !== 'idle' && r[obj] >= TUBE) ? `${T(STR.arrived)} ${N(r[obj === 'coin' ? 'tCoin' : 'tFeather'], 2)} s` : r.phase === 'idle' ? '–' : T(STR.falling);
        readout.textContent = `${T(st.air ? STR.withAir : STR.vacuum)}  ·  ${T(STR.coin)}: ${st2('coin')}  ·  ${T(STR.feather)}: ${st2('feather')}`;
      }
      status.textContent = T(STR[r.phase]);
      status.classList.toggle('is-good', r.phase === 'done');
      startBtn.textContent = T(st.mode === 'gate' ? STR.start : STR.startT);
      backBtn.textContent = T(STR.back);
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.mode === 'gate' && st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { html: h }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.ballN), x => T(STR[x.ball]).replace(/ \(.*|（.*/, ''));
        row('h', x => cm(x.h)); row('t', x => fmtT(x.t)); row('2h / t²', x => `${N(2 * x.h / 100 / (x.t * x.t), 2)} m/s²`);
        row('Δt', x => fmtT(x.dt)); row('v = d / Δt', x => `${N(D / 100 / x.dt, 2)} m/s`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      D, X_CATCH, TUBE,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const changes = ['mode', 'ball', 'h', 'air'].some(k => k in cfg && cfg[k] !== st[k]);
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (changes || 'records' in cfg) reset();
        update(true);
      },
      start() {
        if (locked('start') || run.phase === 'run') return;
        reset();
        run.phase = 'run'; run.wall0 = performance.now();
        run.trace.push(st.mode === 'gate' ? [0, 0] : [0, 0, 0]);
        update();
        raf = requestAnimationFrame(tick);
      },
      /** Testing aid: finish the run at once. */
      finish() {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        run.wall0 = performance.now() - tEnd() * 1000 / slowF() - 1;
        // build a trace for the graph
        for (let t = 0; t < tEnd(); t += 0.01) {
          if (st.mode === 'gate') { if (t <= tFree(st.h)) run.trace.push([t, xFree(t)]); }
          else run.trace.push([t, posOf('coin', t), posOf('feather', t)]);
        }
        tick();
      },
      /** 3D: move the gate so the drop height becomes h (cm). */
      gateTo(h) {
        if (locked('h') || run.phase === 'run') return;
        const v = Math.max(10, Math.min(120, Math.round(h / 10) * 10));
        if (v !== st.h) { st.h = v; reset(); update(); }
      },
      record() {
        if (locked('record') || !st.res.meas) return;
        const m = st.res.meas;
        const rec = { ball: st.ball, h: st.h, t: m.t, dt: m.dt };
        st.records = st.records.filter(x => !(x.ball === rec.ball && x.h === rec.h)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
