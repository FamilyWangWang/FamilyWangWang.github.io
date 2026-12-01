/* Mechanik – projectile motion (Wurf). A spring launcher fires a 4 cm ball; it lands in a long sand tray with a scale.
   mode 'horiz':   the launcher sits on a stand, the ball leaves horizontally at H = 80 cm above the sand with v0
                   (1.0 / 1.5 / 2.0 m/s). Optionally a second ball is released from the same height at the same moment.
   mode 'oblique': the launcher stands on the sand level and fires at the angle α (15°…75°) with v0 (2.0 / 2.5 / 3.0 m/s);
                   launch and landing height are equal.
   No air resistance. The run plays in slow motion (¼ speed, wall clock) and leaves a stroboscope picture (every 0.05 s).
   The landing point is read on the scale to 1 cm, the flight time is measured to 1 ms.
   This file holds the physics, the run, the controls and the 2D view (x–y picture); sims/throw3d.js renders 3D.

   apply(cfg) keys: mode, v0 (m/s), alpha (deg), drop (bool), records, locked (any of 'mode','v0','alpha','drop','start','record')
   state.res = { phase ('idle'|'run'|'done'), t (s of flight time elapsed), T (s, flight time), R (m, exact range),
                 x, y (m, ball 1 relative to the launch point), yDrop (m, ball 2), meas ({R (cm), t (s)}) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81;
  const H = 0.8;              // m, horizontal throw height
  const SLOW = 0.25;          // playback speed
  const STROBE = 0.05;        // s
  const V0S = { horiz: [1.0, 1.5, 2.0], oblique: [2.0, 2.5, 3.0] };
  const ALPHAS = [15, 30, 45, 60, 75];
  const COLORS = ['#1f5fd6', '#e07a10', '#1a9a4a', '#7a3fb0', '#c0392b', '#127c8a'];

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    horiz:  { de: 'Waagerechter Wurf (H = 80 cm)', zh: '平抛（H = 80 cm）', en: 'Horizontal throw (H = 80 cm)' },
    oblique:{ de: 'Schräger Wurf', zh: '斜抛', en: 'Oblique throw' },
    v0:     { de: 'Abwurfgeschwindigkeit v₀', zh: '抛出速度 v₀', en: 'Launch speed v₀' },
    alpha:  { de: 'Abwurfwinkel α', zh: '抛射角 α', en: 'Launch angle α' },
    drop:   { de: 'Zweite Kugel gleichzeitig fallen lassen', zh: '同时释放第二个小球', en: 'Drop a second ball at the same time' },
    start:  { de: '▶ Abschießen', zh: '▶ 发射', en: '▶ Fire' },
    back:   { de: '↺ Neu laden', zh: '↺ 重新装弹', en: '↺ Reload' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needRun:{ de: 'Schieß die Kugel erst ab.', zh: '先发射小球。', en: 'Fire the ball first.' },
    idle:   { de: 'Bereit', zh: '准备就绪', en: 'Ready' },
    run:    { de: 'Die Kugel fliegt … (Zeitlupe)', zh: '小球在飞行……（慢动作）', en: 'The ball is flying … (slow motion)' },
    done:   { de: 'Gelandet', zh: '已落地', en: 'Landed' },
    both:   { de: 'Beide Kugeln landen gleichzeitig.', zh: '两个小球同时落地。', en: 'Both balls land at the same time.' },
    pic:    { de: 'Stroboskopbild (alle 0,05 s)', zh: '频闪照片（每 0.05 s 一次）', en: 'Stroboscope picture (every 0.05 s)' },
    range:  { de: 'Wurfweite', zh: '射程', en: 'Range' },
    time:   { de: 'Flugzeit', zh: '飞行时间', en: 'Flight time' },
    hint:   { de: 'Im 3D-Bild: Klick auf das Wurfgerät schießt die Kugel ab. Die Wurfweite liest du am Maßstab im Sand ab.',
              zh: '在 3D 画面中：点击发射器就发射小球。射程可以在沙槽里的刻度尺上读出。',
              en: 'In the 3D view: click the launcher to fire the ball. Read the range on the scale in the sand.' }
  };

  function kin(st) {
    const v0 = st.v0;
    if (st.mode === 'horiz') {
      const T = Math.sqrt(2 * H / g);
      return { vx: v0, vy: 0, T, R: v0 * T, y0: H };
    }
    const a = st.alpha * Math.PI / 180, vx = v0 * Math.cos(a), vy = v0 * Math.sin(a);
    const T = 2 * vy / g;
    return { vx, vy, T, R: vx * T, y0: 0 };
  }
  const posAt = (k, t) => ({ x: k.vx * t, y: k.y0 + k.vy * t - 0.5 * g * t * t });

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.throw = function (init) {
    const st = Object.assign({ mode: 'horiz', v0: 1.5, alpha: 45, drop: true, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, backBtn, hint, raf = 0;
    let run = { phase: 'idle', t: 0, t0: 0 };
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['horiz', 'oblique'].map(k => ({ value: k, label: () => T_(STR[k]) })),
        value: st.mode, onChange: v => { st.mode = v; st.v0 = V0S[v][1]; reset(); update(); } });
      ctl.v0 = Controls.segmented({ label: () => T_(STR.v0), options: [0, 1, 2].map(i => ({ value: i, label: () => `${N(V0S[st.mode][i], 1)} m/s` })),
        value: 1, onChange: i => { st.v0 = V0S[st.mode][i]; reset(); update(); } });
      ctl.alpha = Controls.segmented({ label: () => T_(STR.alpha), options: ALPHAS.map(a => ({ value: a, label: () => `${a}°` })),
        value: st.alpha, onChange: v => { st.alpha = v; reset(); update(); } });
      ctl.alpha.el.classList.add('is-many');
      ctl.drop = Controls.toggle({ label: () => T_(STR.drop), value: st.drop, onChange: v => { st.drop = v; reset(); update(); } });
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (run.phase !== 'run' && !locked('start')) { reset(); update(); } } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.v0.el, ctl.alpha.el, ctl.drop.el),
        el('div', { class: 'ray-rec' }, startBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function reset() { cancelAnimationFrame(raf); run = { phase: 'idle', t: 0, t0: 0 }; }

    function tick() {
      const k = kin(st);
      run.t = (performance.now() - run.t0) / 1000 * SLOW;
      if (run.t >= k.T) { run.t = k.T; run.phase = 'done'; }
      update(run.phase !== 'done');
      if (run.phase === 'run') raf = requestAnimationFrame(tick);
    }

    function update(silent) {
      if (!['horiz', 'oblique'].includes(st.mode)) st.mode = 'horiz';
      if (!V0S[st.mode].includes(st.v0)) st.v0 = V0S[st.mode][1];
      if (!ALPHAS.includes(st.alpha)) st.alpha = 45;
      st.drop = !!st.drop;
      const k = kin(st);
      const p = posAt(k, run.t);
      st.res = {
        phase: run.phase, t: run.t, T: k.T, R: k.R, x: p.x, y: p.y,
        yDrop: H - 0.5 * g * run.t * run.t,
        meas: run.phase === 'done' ? { R: Math.round(k.R * 100), t: Math.round(k.T * 1000) / 1000 } : null
      };
      draw();
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode') || run.phase === 'run');
      ctl.v0.set(V0S[st.mode].indexOf(st.v0)); ctl.v0.disable(locked('v0') || run.phase === 'run');
      ctl.v0.relabel();
      ctl.alpha.set(st.alpha); ctl.alpha.disable(locked('alpha') || run.phase === 'run');
      ctl.drop.set(st.drop); ctl.drop.disable(locked('drop') || run.phase === 'run');
      ctl.alpha.el.style.display = st.mode === 'oblique' ? '' : 'none';
      ctl.drop.el.style.display = st.mode === 'horiz' ? '' : 'none';
      startBtn.disabled = locked('start') || run.phase !== 'idle';
      backBtn.disabled = locked('start') || run.phase === 'run';
      recBtn.disabled = locked('record') || run.phase !== 'done';
      recBtn.title = run.phase === 'done' ? '' : T_(STR.needRun);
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
      const r = st.res, k = kin(st);
      // x 0…1.0 m, y 0…0.9 m, same scale on both axes
      const x0 = 170, yb = 262, sc = 230;          // px per m
      const X = x => x0 + x * sc, Y = y => yb - y * sc;
      txt(320, 18, T_(STR.pic));
      for (let x = 0; x <= 1.01; x += 0.1) S('line', { x1: X(x), y1: Y(0), x2: X(x), y2: Y(0.9), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg);
      for (let y = 0; y <= 0.9 + 1e-9; y += 0.1) S('line', { x1: X(0), y1: Y(y), x2: X(1.0), y2: Y(y), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg);
      for (let x = 0; x <= 1.01; x += 0.2) txt(X(x), yb + 18, N(x, 1));
      for (let y = 0; y <= 0.81; y += 0.2) txt(X(0) - 6, Y(y) + 5, N(y, 1), { 'text-anchor': 'end' });
      txt(X(1.0) + 24, yb + 5, 'x / m', { 'text-anchor': 'start' });
      txt(X(0) + 4, Y(0.9) - 6, 'y / m', { 'text-anchor': 'start' });
      // trajectories of recorded throws (thin), then the strobe picture of the current one
      st.records.filter(p => p.mode === st.mode).forEach((p, i) => {
        const kk = kin(Object.assign({}, st, p)), pts = [];
        for (let t = 0; t <= kk.T + 1e-9; t += kk.T / 40) { const q = posAt(kk, t); pts.push(`${X(q.x)},${Y(q.y)}`); }
        S('polyline', { points: pts.join(' '), fill: 'none', stroke: COLORS[i % COLORS.length], 'stroke-width': 1.5, opacity: 0.6 }, svg);
      });
      if (r.phase !== 'idle') {
        for (let t = 0; t <= r.t + 1e-9; t += STROBE) {
          const q = posAt(k, t);
          S('circle', { cx: X(q.x), cy: Y(q.y), r: 4.6, fill: '#c0392b' }, svg);
          if (st.mode === 'horiz' && st.drop) {
            S('circle', { cx: X(0), cy: Y(H - 0.5 * g * t * t), r: 4.6, fill: '#5b6670' }, svg);
            S('line', { x1: X(0), y1: Y(q.y), x2: X(q.x), y2: Y(q.y), stroke: '#5b6670', 'stroke-width': 0.8, 'stroke-dasharray': '3 3' }, svg);
          }
        }
        S('circle', { cx: X(r.x), cy: Y(r.y), r: 6, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      }

      status.textContent = r.phase === 'done' && st.mode === 'horiz' && st.drop ? T_(STR.both) : T_(STR[r.phase]);
      status.classList.toggle('is-good', r.phase === 'done');
      const m = r.meas;
      readout.textContent = `${T_(STR.range)}: ${m ? N(m.R, 0) + ' cm' : '–'}  ·  ${T_(STR.time)}: ${m ? N(m.t, 3) + ' s' : '–'}  ·  v₀ = ${N(st.v0, 1)} m/s` + (st.mode === 'oblique' ? `  ·  α = ${st.alpha}°` : '');
      startBtn.textContent = T_(STR.start);
      backBtn.textContent = T_(STR.back);
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      const recs = st.records.filter(p => p.mode === st.mode);
      if (recs.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...recs.map(x => el('td', { text: f(x) }))));
        row('v₀', x => `${N(x.v0, 1)} m/s`);
        if (st.mode === 'oblique') row('α', x => `${x.alpha}°`);
        row(T_(STR.range), x => `${N(x.R, 0)} cm`);
        row(T_(STR.time), x => `${N(x.t, 3)} s`);
        if (st.mode === 'horiz') row('R / v₀', x => `${N(x.R / 100 / x.v0, 3)} s`);
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      H, STROBE, V0S, kin: () => kin(st), posAt,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const changes = ['mode', 'v0', 'alpha', 'drop'].some(k => k in cfg && cfg[k] !== st[k]);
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
      /** Testing aid: finish the running (or a new) throw at once. */
      finish() {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        run.t0 = performance.now() - kin(st).T / SLOW * 1000 - 1;
        tick();
      },
      record() {
        if (locked('record') || run.phase !== 'done') return;
        const m = st.res.meas;
        const rec = { mode: st.mode, v0: st.v0, alpha: st.mode === 'oblique' ? st.alpha : 0, R: m.R, t: m.t };
        st.records = st.records.filter(x => !(x.mode === rec.mode && x.v0 === rec.v0 && x.alpha === rec.alpha)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
