/* Mechanik – lifting with an electric winch (Hubarbeit, Energie, Leistung).
   A motor winch on the table winds up a thread that runs over a fixed pulley at the top of a stand.
   way 'direct': the load hangs on the thread – F = G, the thread is wound in by s = h.
   way 'loose' : the load hangs on a movable pulley (lose Rolle), the thread end is tied to the crossbar –
                 F = G / 2, s = 2h. Pulleys and thread ideal (no mass, no friction).
   The winch winds in at u = 10 / 20 / 40 cm/s (setting 1–3) and stops when the load reaches the stop marker at h.
   A force sensor at the winch shows F (0 while the load still rests on the table), a stopwatch the time t (0.01 s).
   This file holds the physics, the run, the controls and the 2D view (force–distance diagram); sims/lift3d.js renders 3D.

   apply(cfg) keys: m (g, 100…500), way ('direct'|'loose'), h (cm, 10…60), level (1…3), records,
                    locked (any of 'm','way','h','level','start','record')
   state.res = { G, F (N, constant pull), n (1|2), u (cm/s), s (cm of thread at the end), phase ('idle'|'run'|'done'),
                 t (s), y (cm, height of the load), sNow (cm wound in so far), shownF, shownT, W (J), E (J, G·h), P (W) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81;
  const SPEED = { 1: 10, 2: 20, 3: 40 };      // cm/s, thread
  const COLORS = ['#1f5fd6', '#e07a10', '#1a9a4a', '#7a3fb0', '#c0392b', '#127c8a'];

  const STR = {
    m:      { de: 'Masse der Last', zh: '重物的质量', en: 'Mass of the load' },
    way:    { de: 'Aufbau', zh: '装置', en: 'Set-up' },
    direct: { de: 'Faden direkt an der Last', zh: '细线直接挂重物', en: 'Thread on the load' },
    loose:  { de: 'mit loser Rolle', zh: '使用动滑轮', en: 'With a movable pulley' },
    h:      { de: 'Hubhöhe h (Endschalter)', zh: '提升高度 h（限位开关）', en: 'Lifting height h (stop switch)' },
    level:  { de: 'Motorstufe', zh: '电机挡位', en: 'Motor setting' },
    start:  { de: '▶ Motor an', zh: '▶ 启动电机', en: '▶ Motor on' },
    back:   { de: '↺ Last absetzen', zh: '↺ 放下重物', en: '↺ Put the load down' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needRun:{ de: 'Heb die Last erst an (Motor an).', zh: '先把重物提起来（启动电机）。', en: 'Lift the load first (Motor on).' },
    idle:   { de: 'Die Last steht auf dem Tisch.', zh: '重物放在桌面上。', en: 'The load rests on the table.' },
    run:    { de: 'Der Motor zieht …', zh: '电机正在拉……', en: 'The motor is pulling …' },
    done:   { de: 'Die Last ist oben – der Motor hält sie.', zh: '重物已到达顶端——电机把它停住了。', en: 'The load is at the top – the motor holds it.' },
    sensor: { de: 'Kraftsensor', zh: '力传感器', en: 'Force sensor' },
    clock:  { de: 'Stoppuhr', zh: '秒表', en: 'Stopwatch' },
    thread: { de: 'aufgewickelt', zh: '收线长度', en: 'wound in' },
    diag:   { de: 'Kraft-Weg-Diagramm: Die Fläche ist die Arbeit W = F · s', zh: '力–距离图像：面积就是功 W = F · s', en: 'Force–distance graph: the area is the work W = F · s' },
    weight: { de: 'Gewichtskraft G', zh: '重力 G', en: 'Weight G' },
    hint:   { de: 'Im 3D-Bild: Klick auf die Winde startet den Motor. Den roten Endschalter am Maßstab kannst du nach oben oder unten ziehen.',
              zh: '在 3D 画面中：点击绞车启动电机。标尺上的红色限位开关可以上下拖动。',
              en: 'In the 3D view: click the winch to start the motor. You can drag the red stop switch on the scale up or down.' }
  };

  function kin(st) {
    const G = st.m / 1000 * g, n = st.way === 'loose' ? 2 : 1, u = SPEED[st.level];
    const s = st.h * n;
    return { G, n, u, F: G / n, s, tEnd: s / u };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.lift = function (init) {
    const st = Object.assign({ m: 200, way: 'direct', h: 50, level: 2, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, backBtn, hint, raf = 0;
    let run = { phase: 'idle', t: 0, t0: 0 };
    const locked = k => st.locked.includes(k);
    const fmtM = cm => `${N(cm / 100, 2)} m`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.m = Controls.segmented({ label: () => T(STR.m), options: [100, 200, 300, 400, 500].map(k => ({ value: k, label: () => `${k} g` })),
        value: st.m, onChange: v => { st.m = v; reset(); update(); } });
      ctl.m.el.classList.add('is-many');
      ctl.way = Controls.segmented({ label: () => T(STR.way), options: ['direct', 'loose'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.way, onChange: v => { st.way = v; reset(); update(); } });
      ctl.h = Controls.slider({ label: () => T(STR.h), min: 10, max: 60, step: 10, value: st.h, format: v => `${N(v, 0)} cm`, onChange: v => { st.h = v; reset(); update(); } });
      ctl.level = Controls.stepper({ label: () => T(STR.level), min: 1, max: 3, value: st.level, onChange: v => { st.level = v; reset(); update(); } });
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (run.phase !== 'run' && !locked('start')) { reset(); update(); } } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.m.el, ctl.way.el, ctl.h.el, ctl.level.el),
        el('div', { class: 'ray-rec' }, startBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function reset() { cancelAnimationFrame(raf); run = { phase: 'idle', t: 0, t0: 0 }; }

    function tick() {
      const k = kin(st);
      run.t = (performance.now() - run.t0) / 1000;
      if (run.t >= k.tEnd) { run.t = k.tEnd; run.phase = 'done'; }
      update(run.phase !== 'done');
      if (run.phase === 'run') raf = requestAnimationFrame(tick);
    }

    function update(silent) {
      if (![100, 200, 300, 400, 500].includes(st.m)) st.m = 200;
      if (!['direct', 'loose'].includes(st.way)) st.way = 'direct';
      st.h = Math.max(10, Math.min(60, Math.round(st.h / 10) * 10));
      st.level = Math.max(1, Math.min(3, Math.round(st.level)));
      const k = kin(st);
      const sNow = run.phase === 'idle' ? 0 : Math.min(k.s, k.u * run.t);
      const W = k.F * k.s / 100;
      st.res = {
        G: k.G, F: k.F, n: k.n, u: k.u, s: k.s, phase: run.phase, t: run.t,
        sNow, y: sNow / k.n,
        shownF: run.phase === 'idle' ? 0 : Math.round(k.F * 100) / 100,
        shownT: Math.round(run.t * 100) / 100,
        W, E: k.G * st.h / 100, P: W / k.tEnd
      };
      draw();
      Object.keys(ctl).forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key) || run.phase === 'run'); });
      startBtn.disabled = locked('start') || run.phase !== 'idle';
      backBtn.disabled = run.phase === 'run' || locked('start');
      recBtn.disabled = locked('record') || run.phase !== 'done';
      recBtn.title = run.phase === 'done' ? '' : T(STR.needRun);
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      // force–distance graph: s / m 0…1.2, F / N 0…5
      const x0 = 70, y0 = 56, w = 520, h = 186, sMax = 1.2, fMax = 5;
      const X = s => x0 + s / sMax * w, Y = f => y0 + h - f / fMax * h;
      // title in two lines: name of the graph, then what the area means
      const [d1, d2] = T(STR.diag).split(/[:：]\s*/);
      txt(x0 + w / 2, 16, d1);
      if (d2) txt(x0 + w / 2, 44, d2, { class: 'ray-small' });
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let s = 0; s <= sMax + 1e-9; s += 0.2) { S('line', { x1: X(s), y1: y0, x2: X(s), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(X(s), y0 + h + 18, N(s, 1)); }
      for (let f = 0; f <= fMax + 1e-9; f += 1) { S('line', { x1: x0, y1: Y(f), x2: x0 + w, y2: Y(f), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (f > 0) txt(x0 - 6, Y(f) + 5, N(f, 0), { 'text-anchor': 'end' }); }   // the origin shows one 0 (x axis)
      txt(x0 + w, y0 + h + 36, 's / m', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'F / N', { 'text-anchor': 'start' });
      st.records.forEach((p, i) => {
        const c = COLORS[i % COLORS.length], F = p.m / 1000 * g / (p.way === 'loose' ? 2 : 1), s = p.s / 100;
        S('rect', { x: X(0), y: Y(F), width: X(s) - X(0), height: Y(0) - Y(F), fill: c, 'fill-opacity': 0.12, stroke: c, 'stroke-width': 2 }, svg);
        txt(X(s) - 4, Y(F) - 5, `${N(F * s, 2)} J`, { 'text-anchor': 'end', fill: c });
      });
      if (r.phase !== 'idle') {
        S('rect', { x: X(0), y: Y(r.F), width: X(r.sNow / 100) - X(0), height: Y(0) - Y(r.F), fill: '#c0392b', 'fill-opacity': 0.25, stroke: '#c0392b', 'stroke-width': 2 }, svg);
      }

      status.textContent = T(STR[r.phase]);
      status.classList.toggle('is-good', r.phase === 'done');
      readout.textContent = `${T(STR.weight)} = ${N(r.G, 2)} N  ·  ${T(STR.sensor)}: F = ${N(r.shownF, 2)} N  ·  ${T(STR.thread)}: s = ${fmtM(r.sNow)}  ·  ${T(STR.clock)}: t = ${N(r.shownT, 2)} s`;
      startBtn.textContent = T(STR.start);
      backBtn.textContent = T(STR.back);
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const G = x => x.m / 1000 * g, F = x => Math.round(G(x) / (x.way === 'loose' ? 2 : 1) * 100) / 100, W = x => F(x) * x.s / 100;
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.way), x => x.way === 'loose' ? T(STR.loose) : T(STR.direct));
        row(T(STR.level), x => String(x.level));
        row('G', x => `${N(G(x), 2)} N`);
        row('h', x => fmtM(x.h));
        row('F', x => `${N(F(x), 2)} N`);
        row('s', x => fmtM(x.s));
        row('W = F · s', x => `${N(W(x), 2)} J`);
        row('G · h', x => `${N(G(x) * x.h / 100, 2)} J`);
        row('t', x => `${N(x.t, 2)} s`);
        row('P = W / t', x => `${N(W(x) / x.t, 3)} W`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      SPEED,
      kin: () => kin(st),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const changes = ['m', 'way', 'h', 'level'].some(k => k in cfg && cfg[k] !== st[k]);
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (changes || 'records' in cfg) reset();
        update(true);
      },
      start() {
        if (locked('start') || run.phase !== 'idle') return;
        run.phase = 'run'; run.t0 = performance.now();
        update();
        raf = requestAnimationFrame(tick);
      },
      /** Testing aid: finish the running (or a new) run at once. */
      finish() {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        run.t0 = performance.now() - kin(st).tEnd * 1000 - 1;
        tick();
      },
      /** 3D: move the stop switch to height h (cm). */
      hTo(hh) {
        if (locked('h') || run.phase === 'run') return;
        const v = Math.max(10, Math.min(60, Math.round(hh / 10) * 10));
        if (v !== st.h) { st.h = v; reset(); update(); }
      },
      record() {
        if (locked('record') || run.phase !== 'done') return;
        const k = kin(st);
        const rec = { m: st.m, way: st.way, h: st.h, level: st.level, s: k.s, t: Math.round(k.tEnd * 100) / 100 };
        st.records = st.records.filter(x => !(x.m === rec.m && x.way === rec.way && x.h === rec.h && x.level === rec.level)).concat(rec).slice(-6);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
