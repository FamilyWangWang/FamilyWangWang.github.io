/* Mechanik – thread pendulum (Fadenpendel) for energy conservation.
   A 4 cm ball (steel 260 g or wood 20 g) on a thread, L = 100 cm from the pivot to the ball's centre. It is released
   from rest at the height h (cm above its lowest point) on the left. A light gate at the lowest point measures how long
   the ball interrupts the beam (Δt, 0.1 ms) → v = d / Δt. A board behind shows height lines.
   peg:  a pin 50 cm below the pivot stops the thread on the right side; the ball then swings on 50 cm (Galilei).
   fric: friction (air and pivot) as a damping force −γ·m·v with γ = 0.12 1/s; the lost energy becomes internal energy.
   The motion is integrated in fixed steps of 0.1 ms (RK4) from the release, so runs are reproducible.
   This file holds the physics, the run, the controls and the 2D view (energy bars and graph); sims/pendulum3d.js renders 3D.

   apply(cfg) keys: ball ('steel'|'wood'), h (cm, 5…40), peg (bool), fric (bool), records,
                    locked (any of 'ball','h','peg','fric','start','record')
   state.res = { phase ('idle'|'run'), t (s since release), th (rad, angle of the swinging part), onPeg (bool),
                 x, y (cm, ball centre from the lowest point; y = height), v (m/s), m (kg),
                 Epot, Ekin, Ein, E0 (J), shownT, shownDt (timer), meas ({t, dt} after the first passage) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81;
  const L = 1.0, LP = 0.5, L2 = L - LP;     // m
  const D = 0.04, RB = D / 2;               // ball diameter / radius, m
  const MASS = { steel: 0.26, wood: 0.02 };
  const GAMMA = 0.12;                       // 1/s
  const STEP = 1e-4;                        // s
  const SAMPLE = 0.02;                      // s, graph samples
  const T_GRAPH = 6;                        // s shown in the graph

  const STR = {
    ball:   { de: 'Kugel (4 cm)', zh: '小球（直径 4 cm）', en: 'Ball (4 cm)' },
    steel:  { de: 'Stahl (260 g)', zh: '钢球（260 g）', en: 'steel (260 g)' },
    wood:   { de: 'Holz (20 g)', zh: '木球（20 g）', en: 'wood (20 g)' },
    h:      { de: 'Starthöhe h über dem tiefsten Punkt', zh: '释放高度 h（相对最低点）', en: 'Release height h above the lowest point' },
    peg:    { de: 'Stift 50 cm unter der Aufhängung', zh: '悬点下方 50 cm 处的钉子', en: 'Pin 50 cm below the pivot' },
    fric:   { de: 'Reibung (Luft und Aufhängung)', zh: '摩擦（空气和悬点）', en: 'Friction (air and pivot)' },
    start:  { de: '▶ Loslassen', zh: '▶ 释放', en: '▶ Release' },
    back:   { de: '↺ Kugel zurückholen', zh: '↺ 把小球拉回', en: '↺ Bring the ball back' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    timer:  { de: 'Zeitmesser', zh: '计时器', en: 'Timer' },
    needRun:{ de: 'Lass die Kugel erst einmal durch die Lichtschranke schwingen.', zh: '先让小球摆过光电门一次。', en: 'Let the ball swing through the gate once first.' },
    idle:   { de: 'Die Kugel wird festgehalten.', zh: '小球被拉住，静止不动。', en: 'The ball is held.' },
    run:    { de: 'Das Pendel schwingt …', zh: '摆在摆动……', en: 'The pendulum is swinging …' },
    bars:   { de: 'Energie in mJ', zh: '能量（mJ）', en: 'Energy in mJ' },
    graph:  { de: 'Energie über der Zeit', zh: '能量随时间的变化', en: 'Energy against time' },
    Epot:   { de: 'Lage', zh: '势能', en: 'potential' },
    Ekin:   { de: 'Bewegung', zh: '动能', en: 'kinetic' },
    Ein:    { de: 'innere', zh: '内能', en: 'internal' },
    Esum:   { de: 'gesamt', zh: '总和', en: 'total' },
    hint:   { de: 'Im 3D-Bild: Klick auf die Kugel lässt sie los. Solange sie festgehalten wird, kannst du sie auf eine andere Höhe ziehen. d = 4 cm.',
              zh: '在 3D 画面中：点击小球就释放。小球被拉住时，可以把它拖到别的高度。d = 4 cm。',
              en: 'In the 3D view: click the ball to release it. While it is held you can drag it to another height. d = 4 cm.' }
  };
  const COL = { Epot: '#1f5fd6', Ekin: '#e07a10', Ein: '#c0392b', Esum: '#5b6670' };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.pendulum = function (init) {
    const st = Object.assign({ ball: 'steel', h: 20, peg: false, fric: false, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, backBtn, hint, raf = 0;
    let run;
    const locked = k => st.locked.includes(k);

    const th0 = () => -Math.acos(1 - st.h / 100);     // release angle (left side)
    const lact = th => (st.peg && th > 0 ? L2 : L);
    function geo(th) {
      const on = st.peg && th > 0, l = on ? L2 : L;
      const x = l * Math.sin(th);
      const y = on ? (L - LP) - l * Math.cos(th) : L - l * Math.cos(th);   // height above the lowest point
      return { x, y, on };
    }

    function reset() {
      cancelAnimationFrame(raf);
      run = { phase: 'idle', t: 0, t0: 0, th: th0(), v: 0, inside: false, tIn: null, meas: null, nextS: 0, samples: [] };
    }

    function deriv(th, v) {
      return [v / lact(th), -g * Math.sin(th) - (st.fric ? GAMMA * v : 0)];
    }
    /** Advance the simulation to time tEnd (s since release) in fixed steps. */
    function advance(tEnd) {
      const m = MASS[st.ball], E0 = m * g * st.h / 100;
      while (run.t + STEP <= tEnd + 1e-12) {
        const { th, v } = run;
        const x0 = geo(th).x;
        const k1 = deriv(th, v);
        const k2 = deriv(th + k1[0] * STEP / 2, v + k1[1] * STEP / 2);
        const k3 = deriv(th + k2[0] * STEP / 2, v + k2[1] * STEP / 2);
        const k4 = deriv(th + k3[0] * STEP, v + k3[1] * STEP);
        run.th = th + STEP / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
        run.v = v + STEP / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        const x1 = geo(run.th).x;
        // light gate: the ball interrupts the beam while |x| < r; crossing times interpolated within the step
        const inNow = Math.abs(x1) < RB;
        if (inNow !== run.inside) {
          const edge = (inNow ? Math.sign(x0) : Math.sign(x1)) * RB;
          const tc = run.t + STEP * (edge - x0) / (x1 - x0);
          if (inNow && run.tIn === null) run.tIn = tc;
          if (!inNow && run.tIn !== null && !run.meas) run.meas = { t: Math.round(run.tIn * 10000) / 10000, dt: Math.round((tc - run.tIn) * 10000) / 10000 };
          run.inside = inNow;
        }
        run.t += STEP;
        if (run.t >= run.nextS - 1e-9 && run.t <= T_GRAPH + 1e-9) {
          const p = geo(run.th), Ep = m * g * p.y, Ek = 0.5 * m * run.v * run.v;
          run.samples.push([run.t, Ep, Ek, Math.max(0, E0 - Ep - Ek)]);
          run.nextS += SAMPLE;
        }
      }
    }

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.ball = Controls.segmented({ label: () => T(STR.ball), options: ['steel', 'wood'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.ball, onChange: v => { st.ball = v; reset(); update(); } });
      ctl.h = Controls.slider({ label: () => T(STR.h), min: 5, max: 40, step: 5, value: st.h, format: v => `${N(v, 0)} cm`, onChange: v => { st.h = v; reset(); update(); } });
      ctl.peg = Controls.toggle({ label: () => T(STR.peg), value: st.peg, onChange: v => { st.peg = v; reset(); update(); } });
      ctl.fric = Controls.toggle({ label: () => T(STR.fric), value: st.fric, onChange: v => { st.fric = v; reset(); update(); } });
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('start')) { reset(); update(); } } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.ball.el, ctl.h.el, ctl.peg.el, ctl.fric.el),
        el('div', { class: 'ray-rec' }, startBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function tick() {
      const had = !!run.meas;
      advance(Math.min((performance.now() - run.t0) / 1000, run.t + 0.5));
      if (run.t + 0.5 < (performance.now() - run.t0) / 1000) run.t0 = performance.now() - run.t * 1000;   // long stall: don't catch up
      update(had || !run.meas);            // tell the lesson once, when the first measurement is there
      if (run.phase === 'run') raf = requestAnimationFrame(tick);
    }

    function update(silent) {
      if (!MASS[st.ball]) st.ball = 'steel';
      st.h = Math.max(5, Math.min(40, Math.round(st.h / 5) * 5));
      st.peg = !!st.peg; st.fric = !!st.fric;
      if (run.phase === 'idle') run.th = th0();
      const m = MASS[st.ball], p = geo(run.th), E0 = m * g * st.h / 100;
      const Epot = m * g * p.y, Ekin = 0.5 * m * run.v * run.v;
      const tIn = run.tIn;
      st.res = {
        phase: run.phase, t: run.t, th: run.th, onPeg: p.on, x: p.x * 100, y: p.y * 100, v: run.v, m,
        Epot, Ekin, Ein: Math.max(0, E0 - Epot - Ekin), E0,
        shownT: tIn === null ? Math.round(run.t * 10000) / 10000 : Math.round(tIn * 10000) / 10000,
        shownDt: run.meas ? run.meas.dt : 0,
        meas: run.meas
      };
      draw();
      Object.keys(ctl).forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key) || run.phase === 'run'); });
      startBtn.disabled = locked('start') || run.phase !== 'idle';
      backBtn.disabled = locked('start') || run.phase === 'idle';
      recBtn.disabled = locked('record') || !run.meas;
      recBtn.title = run.meas ? '' : T(STR.needRun);
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };
    const mJ = E => N(E * 1000, 0);

    // after every redraw: chart titles must not cover the axis labels (phone font)
    function draw() { drawChart(); CC.clearTitles(svg); }
    function drawChart() {
      svg.innerHTML = '';
      const r = st.res, E0 = r.E0;
      // bars
      txt(150, 18, T(STR.bars));
      const keys = st.fric ? ['Epot', 'Ekin', 'Ein', 'Esum'] : ['Epot', 'Ekin', 'Esum'];
      const bw = 44, gap = (260 - keys.length * bw) / (keys.length + 1), base = 250, top = 60;
      S('line', { x1: 20, y1: base, x2: 280, y2: base, stroke: 'var(--line)' }, svg);
      S('line', { x1: 20, y1: top, x2: 280, y2: top, stroke: 'var(--line)', 'stroke-dasharray': '4 4' }, svg);
      const names = [];
      keys.forEach((k, i) => {
        const E = k === 'Esum' ? r.Epot + r.Ekin + (st.fric ? r.Ein : 0) : r[k];
        const hgt = E0 > 0 ? (E / E0) * (base - top) : 0;
        const x = 20 + gap + i * (bw + gap);
        S('rect', { x, y: base - hgt, width: bw, height: Math.max(0, hgt), fill: COL[k], opacity: k === 'Esum' ? 0.55 : 0.85 }, svg);
        txt(x + bw / 2, base - hgt - 6, mJ(E));
        names.push(txt(x + bw / 2, base + 18, T(STR[k]), { fill: COL[k] }));
      });
      // names wider than a column (phone font): every other name in a second row
      if (names.some(t => t.getComputedTextLength() > bw + gap - 6)) names.forEach((t, i) => { if (i % 2) t.setAttribute('y', base + 40); });
      // graph: energy against time since release
      const x0 = 360, y0 = 46, w = 250, h = 196;
      const X = t => x0 + t / T_GRAPH * w, Y = E => y0 + h - (E0 > 0 ? E / E0 : 0) * h * 0.9;
      txt(x0 + w / 2, 18, T(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = 0; t <= T_GRAPH; t += 1) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (t % 2 === 0) txt(X(t), y0 + h + 18, N(t, 0)); }
      txt(x0 + w, y0 + h + 36, 't / s', { 'text-anchor': 'end' });
      txt(x0 - 6, Y(E0) + 5, mJ(E0), { 'text-anchor': 'end' });
      txt(x0 - 6, Y(0) + 5, '0', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'E / mJ', { 'text-anchor': 'start' });
      const pts = run.samples;
      if (pts.length > 1) {
        [[1, 'Epot'], [2, 'Ekin'], [3, 'Ein']].forEach(([i, k]) => {
          if (k === 'Ein' && !st.fric) return;
          S('polyline', { points: pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[i]).toFixed(1)}`).join(' '), fill: 'none', stroke: COL[k], 'stroke-width': 2 }, svg);
        });
        S('polyline', { points: pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1] + p[2] + (st.fric ? p[3] : 0)).toFixed(1)}`).join(' '), fill: 'none', stroke: COL.Esum, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, svg);
      }

      status.textContent = T(STR[r.phase]);
      status.classList.toggle('is-good', !!r.meas);
      readout.textContent = `${T(STR.timer)}: Δt = ${N(r.shownDt, 4)} s  ·  h = ${N(st.h, 0)} cm  ·  d = 4 cm  ·  m = ${N(r.m * 1000, 0)} g`;
      startBtn.textContent = T(STR.start);
      backBtn.textContent = T(STR.back);
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        const v = x => D / x.dt, m = x => MASS[x.ball];
        row(T(STR.ball), x => T(STR[x.ball]));
        row('h', x => `${N(x.h, 0)} cm`);
        row('Δt', x => `${N(x.dt, 4)} s`);
        row('v = d / Δt', x => `${N(v(x), 2)} m/s`);
        row('E<sub>pot</sub> = m · g · h', x => `${mJ(m(x) * g * x.h / 100)} mJ`);
        row('E<sub>kin</sub> = ½ · m · v²', x => `${mJ(0.5 * m(x) * v(x) * v(x))} mJ`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      L, LP, D,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const changes = ['ball', 'h', 'peg', 'fric'].some(k => k in cfg && cfg[k] !== st[k]);
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (changes || 'records' in cfg || !run) reset();
        update(true);
      },
      start() {
        if (locked('start') || run.phase !== 'idle') return;
        run.phase = 'run'; run.t0 = performance.now();
        update();
        raf = requestAnimationFrame(tick);
      },
      /** Testing aid: run (or start and run) until the first passage through the gate has been measured. */
      finish() {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        while (!run.meas && run.t < 10) advance(run.t + 0.05);
        run.t0 = performance.now() - run.t * 1000;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
        update();
      },
      /** Testing aid: run for `sec` seconds of simulated time at once. */
      runFor(sec) {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        advance(run.t + sec);
        run.t0 = performance.now() - run.t * 1000;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
        update();
      },
      /** 3D: drag the held ball to height hh (cm). */
      hTo(hh) {
        if (locked('h') || run.phase !== 'idle') return;
        const v = Math.max(5, Math.min(40, Math.round(hh / 5) * 5));
        if (v !== st.h) { st.h = v; reset(); update(); }
      },
      record() {
        if (locked('record') || !run.meas) return;
        const rec = { ball: st.ball, h: st.h, peg: st.peg, fric: st.fric, dt: run.meas.dt };
        st.records = st.records.filter(x => !(x.ball === rec.ball && x.h === rec.h && x.fric === rec.fric)).concat(rec).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    reset();
    return api_;
  };
})();
