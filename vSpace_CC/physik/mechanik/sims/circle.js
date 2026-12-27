/* Mechanik – circular motion (Kreisbewegung) on a motor-driven turntable. A slider of mass m (50 / 100 / 200 g) sits on a
   horizontal rail at the radius r (10…25 cm); a thread from the slider runs to the axis and down to a force sensor that
   shows the centripetal force F = m · ω² · r (rail friction neglected). The motor sets the period T (2.0 … 0.5 s).
   "Cut the thread": the slider flies off along the tangent (no more force – straight line, Newton's first law).
   This file holds the physics, the run, the controls and the 2D view (F–ω² graph); sims/circle3d.js renders 3D.

   apply(cfg) keys: m (g), r (cm), T (s), records, locked (any of 'm','r','T','start','record','cut')
   state.res = { on (motor running), phase ('stop'|'spin'|'cut'), angle (rad), omega (1/s), v (m/s), F (N, exact),
                 shownF (N, sensor, 0.01 N; 0 while stopped), cutT (s since the cut), cutAngle (rad) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const MS = [50, 100, 200], RS = [10, 15, 20, 25], TS = [2.0, 1.5, 1.0, 0.75, 0.5];
  const COLORS = ['#1f5fd6', '#e07a10', '#1a9a4a', '#7a3fb0', '#c0392b', '#127c8a'];

  const STR = {
    m:      { de: 'Masse des Läufers m', zh: '滑块质量 m', en: 'Mass of the slider m' },
    r:      { de: 'Radius r', zh: '半径 r', en: 'Radius r' },
    T:      { de: 'Umlaufdauer T', zh: '周期 T', en: 'Period T' },
    start:  { de: '▶ Motor an', zh: '▶ 启动电机', en: '▶ Motor on' },
    stop:   { de: '■ Motor aus', zh: '■ 关闭电机', en: '■ Motor off' },
    cut:    { de: '✂ Faden durchschneiden', zh: '✂ 剪断细线', en: '✂ Cut the thread' },
    back:   { de: '↺ Läufer wieder einhängen', zh: '↺ 重新挂好滑块', en: '↺ Hook the slider on again' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    sensor: { de: 'Kraftsensor', zh: '力传感器', en: 'Force sensor' },
    needRun:{ de: 'Schalte zuerst den Motor ein.', zh: '先启动电机。', en: 'Switch the motor on first.' },
    stopS:  { de: 'Der Drehteller steht.', zh: '转盘静止。', en: 'The turntable is at rest.' },
    spin:   { de: 'Der Drehteller dreht sich.', zh: '转盘在转动。', en: 'The turntable is turning.' },
    cutS:   { de: 'Faden durchgeschnitten – der Läufer fliegt geradeaus weiter (tangential).', zh: '细线被剪断——滑块沿切线方向直线飞出。', en: 'Thread cut – the slider flies on in a straight line (along the tangent).' },
    graph:  { de: 'Kraft F über ω²', zh: '力 F 与 ω² 的关系', en: 'Force F against ω²' },
    hint:   { de: 'Im 3D-Bild: Klick auf den Sockel schaltet den Motor ein und aus. Der Faden läuft vom Läufer durch die Achse zum Kraftsensor.',
              zh: '在 3D 画面中：点击底座可以启动或关闭电机。细线从滑块经过转轴通到力传感器。',
              en: 'In the 3D view: click the base to switch the motor on and off. The thread runs from the slider through the axis to the force sensor.' }
  };

  const kin = st => { const w = 2 * Math.PI / st.T; return { omega: w, v: w * st.r / 100, F: st.m / 1000 * w * w * st.r / 100 }; };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.circle = function (init) {
    const st = Object.assign({ m: 100, r: 20, T: 1.0, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, cutBtn, backBtn, hint, raf = 0;
    let run = { phase: 'stop', angle: 0, last: 0, cutAt: 0, cutAngle: 0 };
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.m = Controls.segmented({ label: () => T_(STR.m), options: MS.map(v => ({ value: v, label: () => `${v} g` })), value: st.m, onChange: v => { st.m = v; changeParam(); } });
      ctl.r = Controls.segmented({ label: () => T_(STR.r), options: RS.map(v => ({ value: v, label: () => `${v} cm` })), value: st.r, onChange: v => { st.r = v; changeParam(); } });
      ctl.T = Controls.segmented({ label: () => T_(STR.T), options: TS.map(v => ({ value: v, label: () => `${N(v, 2).replace(/[.,]?0+$/, '')} s` })), value: st.T, onChange: v => { st.T = v; changeParam(); } });
      ctl.T.el.classList.add('is-many');
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggle() });
      cutBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.cut() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.rehook() });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.m.el, ctl.r.el, ctl.T.el),
        el('div', { class: 'ray-rec' }, startBtn, cutBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    // m and r can only be changed while the turntable stands still; T may change while it runs
    function changeParam() { if (run.phase === 'cut') { run.phase = 'stop'; } update(); }

    function loop() {
      const now = performance.now() / 1000;
      const dt = Math.min(0.1, now - run.last);
      run.last = now;
      if (run.phase === 'spin') run.angle = (run.angle + kin(st).omega * dt) % (2 * Math.PI);
      update(true);
      if (run.phase !== 'stop' && !(run.phase === 'cut' && now - run.cutAt > 3)) raf = requestAnimationFrame(loop);
    }

    function update(silent) {
      if (!MS.includes(st.m)) st.m = 100;
      if (!RS.includes(st.r)) st.r = 20;
      if (!TS.includes(st.T)) st.T = 1.0;
      const k = kin(st);
      st.res = {
        on: run.phase === 'spin', phase: run.phase, angle: run.angle, omega: k.omega, v: k.v, F: k.F,
        shownF: run.phase === 'spin' ? Math.round(k.F * 100) / 100 : 0,
        cutT: run.phase === 'cut' ? performance.now() / 1000 - run.cutAt : 0, cutAngle: run.cutAngle
      };
      draw();
      ['m', 'r'].forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key) || run.phase === 'spin'); });
      ctl.T.set(st.T); ctl.T.disable(locked('T') || run.phase === 'cut');
      startBtn.disabled = locked('start') || run.phase === 'cut';
      cutBtn.disabled = locked('cut') || run.phase !== 'spin';
      cutBtn.hidden = locked('cut');
      backBtn.hidden = run.phase !== 'cut';
      recBtn.disabled = locked('record') || run.phase !== 'spin';
      recBtn.title = run.phase === 'spin' ? '' : T_(STR.needRun);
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
      const x0 = 70, y0 = 50, w = 520, h = 190, wMax = 160, fMax = 8;
      const X = v => x0 + v / wMax * w, Y = f => y0 + h - f / fMax * h;
      txt(x0 + w / 2, 18, T_(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let v = 0; v <= wMax; v += 20) { S('line', { x1: X(v), y1: y0, x2: X(v), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (v % 40 === 0) txt(X(v), y0 + h + 18, N(v, 0)); }
      for (let f = 0; f <= fMax; f += 2) { S('line', { x1: x0, y1: Y(f), x2: x0 + w, y2: Y(f), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(f) + 5, N(f, 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 'ω² / (1/s²)', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'F / N', { 'text-anchor': 'start' });
      const keys = [...new Set(st.records.map(p => p.m + '|' + p.r))];
      keys.forEach((key, i) => {
        const [m, rr] = key.split('|').map(Number), c = COLORS[i % COLORS.length], slope = m / 1000 * rr / 100;
        const wEnd = Math.min(wMax, fMax / slope);
        S('line', { x1: X(0), y1: Y(0), x2: X(wEnd), y2: Y(slope * wEnd), stroke: c, 'stroke-width': 2, opacity: 0.45 }, svg);
        st.records.filter(p => p.m === m && p.r === rr).forEach(p => { const w2 = (2 * Math.PI / p.T) ** 2; S('circle', { cx: X(w2), cy: Y(p.F), r: 5, fill: c }, svg); });
        txt(x0 + 8, y0 + 26 + i * 30, `m = ${m} g, r = ${rr} cm`, { 'text-anchor': 'start', fill: c });
      });
      if (r.phase === 'spin') S('circle', { cx: X(r.omega * r.omega), cy: Y(r.shownF), r: 7, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);

      status.textContent = T_(r.phase === 'stop' ? STR.stopS : r.phase === 'spin' ? STR.spin : STR.cutS);
      status.classList.toggle('is-good', r.phase === 'spin');
      readout.textContent = `${T_(STR.sensor)}: F = ${N(r.shownF, 2)} N  ·  T = ${N(st.T, 2)} s  ·  ω = 2π / T = ${N(r.omega, 2)} 1/s  ·  v = ${N(r.v, 2)} m/s`;
      startBtn.textContent = T_(run.phase === 'spin' ? STR.stop : STR.start);
      cutBtn.textContent = T_(STR.cut);
      backBtn.textContent = T_(STR.back);
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        const om = x => 2 * Math.PI / x.T;
        row('m', x => `${x.m} g`); row('r', x => `${x.r} cm`); row('T', x => `${N(x.T, 2)} s`);
        row('ω = 2π / T', x => `${N(om(x), 2)} 1/s`);
        row('F', x => `${N(x.F, 2)} N`);
        row('m · ω² · r', x => `${N(x.m / 1000 * om(x) ** 2 * x.r / 100, 2)} N`);
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      MS, RS, TS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if ('r' in cfg || (run.phase === 'cut' && ('m' in cfg || 'records' in cfg))) run.phase = 'stop';
        update(true);
      },
      toggle() {
        if (locked('start') || run.phase === 'cut') return;
        cancelAnimationFrame(raf);
        if (run.phase === 'spin') { run.phase = 'stop'; update(); return; }
        run.phase = 'spin'; run.last = performance.now() / 1000;
        update();
        raf = requestAnimationFrame(loop);
      },
      cut() {
        if (locked('cut') || run.phase !== 'spin') return;
        run.phase = 'cut'; run.cutAt = performance.now() / 1000; run.cutAngle = run.angle;
        update();
      },
      rehook() {
        if (run.phase !== 'cut') return;
        cancelAnimationFrame(raf);
        run.phase = 'stop'; run.angle = 0;
        update();
      },
      record() {
        if (locked('record') || run.phase !== 'spin') return;
        const rec = { m: st.m, r: st.r, T: st.T, F: st.res.shownF };
        st.records = st.records.filter(x => !(x.m === rec.m && x.r === rec.r && x.T === rec.T)).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
