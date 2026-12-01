/* Mechanik – collisions on an air track (Impuls und Stöße). Two gliders (20 cm long, 5 cm flags, 200 or 400 g) float
   without friction. Glider 1 is launched at v1 = 0.40 m/s towards glider 2, which rests in the middle.
   type 'elastic':   spring bumpers – v1' = (m1 − m2) / (m1 + m2) · v1,  v2' = 2 m1 / (m1 + m2) · v1
   type 'inelastic': a needle sticks in clay – both move on together with v' = m1 v1 / (m1 + m2)
   Gate A (55 cm) and gate B (150 cm) store the dark times Δt (1 ms) of every flag that passes; v = b / Δt, the sign
   from the direction. The gliders stop softly at the padded ends of the track (0 and 200 cm).
   This file holds the physics, the run, the controls and the 2D view (x–t diagram, momentum bars);
   sims/collide3d.js renders 3D.

   apply(cfg) keys: m1, m2 (g), type ('elastic'|'inelastic'), records, locked (any of 'm1','m2','type','start','record')
   state.res = { phase ('idle'|'run'|'done'), t (s), x1, x2 (cm, glider centres), tc (s, collision), stuck (bool),
                 gateA, gateB ([{dt, who}]), meas ({v1, v1p, v2p} in m/s from the gates, once complete) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const V1 = 40;                   // cm/s
  const L = 20, B = 5;             // glider length, flag width (cm)
  const XA = 55, XB = 150, X1 = 20, X2 = 110, END = 200;
  const T_MAX = 9;

  const STR = {
    m1:     { de: 'Masse Gleiter 1', zh: '滑块 1 的质量', en: 'Mass of glider 1' },
    m2:     { de: 'Masse Gleiter 2', zh: '滑块 2 的质量', en: 'Mass of glider 2' },
    type:   { de: 'Puffer', zh: '碰撞端', en: 'Bumpers' },
    elastic:{ de: 'Federn (elastisch)', zh: '弹簧圈（弹性碰撞）', en: 'Springs (elastic)' },
    inelastic: { de: 'Nadel und Knete (unelastisch)', zh: '针和橡皮泥（完全非弹性）', en: 'Needle and clay (inelastic)' },
    start:  { de: '▶ Gleiter 1 abschießen', zh: '▶ 发射滑块 1', en: '▶ Launch glider 1' },
    back:   { de: '↺ Zurück an den Start', zh: '↺ 回到起点', en: '↺ Back to the start' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needRun:{ de: 'Warte, bis alle Gleiter durch die Lichtschranken gefahren sind.', zh: '等所有滑块都通过光电门后再记录。', en: 'Wait until all gliders have passed the gates.' },
    idle:   { de: 'Bereit', zh: '准备就绪', en: 'Ready' },
    run:    { de: 'Die Gleiter fahren …', zh: '滑块在运动……', en: 'The gliders are moving …' },
    done:   { de: 'Messung fertig', zh: '测量完成', en: 'Measurement done' },
    xt:     { de: 'Ort–Zeit', zh: '位置–时间', en: 'position–time' },
    pbar:   { de: 'Impuls in kg·m/s', zh: '动量（kg·m/s）', en: 'Momentum in kg·m/s' },
    before: { de: 'vorher', zh: '碰前', en: 'before' },
    after:  { de: 'nachher', zh: '碰后', en: 'after' },
    gates:  { de: 'Lichtschranken', zh: '光电门', en: 'Gates' },
    hint:   { de: 'Im 3D-Bild: Klick auf Gleiter 1 schießt ihn ab. Beide Fahnen sind b = 5 cm breit; der Zeitmesser speichert jede Dunkelzeit Δt.',
              zh: '在 3D 画面中：点击滑块 1 就把它发射出去。两个挡光片宽都是 b = 5 cm；计时器会记下每一次挡光时间 Δt。',
              en: 'In the 3D view: click glider 1 to launch it. Both flags are b = 5 cm wide; the timer stores every dark time Δt.' }
  };

  /** Velocities after the collision (cm/s). */
  function after(st) {
    const { m1, m2 } = st;
    if (st.type === 'inelastic') { const v = m1 * V1 / (m1 + m2); return { v1: v, v2: v, stuck: true }; }
    return { v1: (m1 - m2) / (m1 + m2) * V1, v2: 2 * m1 / (m1 + m2) * V1, stuck: false };
  }
  /** Positions of both glider centres at time t (cm), with soft stops at the ends. */
  function pos(st, t) {
    const tc = (X2 - L / 2 - (X1 + L / 2)) / V1;
    if (t <= tc) return { x1: X1 + V1 * t, x2: X2, tc };
    const a = after(st), dt = t - tc;
    const clamp = (x) => Math.max(L / 2, Math.min(END - L / 2, x));
    let x2 = clamp(X2 + a.v2 * dt);
    let x1 = a.stuck ? x2 - L : clamp(X1 + V1 * tc + a.v1 * dt);
    if (!a.stuck) x1 = Math.min(x1, x2 - L);
    return { x1, x2, tc };
  }
  /** All gate passages up to time t, computed analytically: [{gate, who, t0, dt (rounded), v (signed cm/s)}]. */
  function passages(st, t) {
    const out = [], tc = (X2 - L / 2 - (X1 + L / 2)) / V1, a = after(st);
    const add = (gate, who, xStart, v, tStart, tEnd) => {
      if (Math.abs(v) < 1e-9) return;
      // flag centre = glider centre; the beam is dark while |x − gate| < b/2
      const tIn = tStart + (gate - Math.sign(v) * B / 2 - xStart) / v, tOut = tStart + (gate + Math.sign(v) * B / 2 - xStart) / v;
      if (tIn >= tStart - 1e-9 && tOut <= tEnd + 1e-9 && tOut <= t) out.push({ gate, who, t0: tIn, dt: Math.round(Math.abs(tOut - tIn) * 1000) / 1000, v });
    };
    add(XA, 1, X1, V1, 0, tc);
    const x1c = X1 + V1 * tc;
    // after the collision: until the glider reaches the end of the track
    add(XB, 2, X2, a.v2, tc, tc + (END - L / 2 - X2) / a.v2);
    if (Math.abs(a.v1) > 1e-9) {
      const span = a.v1 > 0 ? (END - L / 2 - L - x1c) / a.v1 : (L / 2 - x1c) / a.v1;
      add(a.v1 > 0 ? XB : XA, 1, x1c, a.v1, tc, tc + span);
    }
    return out.sort((p, q) => p.t0 - q.t0);
  }
  const needed = st => 1 + 1 + (Math.abs(after(st).v1) > 1e-9 ? 1 : 0);
  /** Time when both gliders have come to rest at the ends (or next to each other). */
  function tStill(st) {
    const tc = (X2 - L / 2 - (X1 + L / 2)) / V1, a = after(st), x1c = X1 + V1 * tc;
    const t2 = tc + (END - L / 2 - X2) / a.v2;
    let t1 = tc;
    if (a.stuck) t1 = t2;
    else if (a.v1 > 1e-9) t1 = tc + (END - L / 2 - L - x1c) / a.v1;
    else if (a.v1 < -1e-9) t1 = tc + (L / 2 - x1c) / a.v1;
    return Math.max(t1, t2);
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.collide = function (init) {
    const st = Object.assign({ m1: 200, m2: 200, type: 'elastic', records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, startBtn, backBtn, hint, raf = 0;
    let run = { phase: 'idle', t: 0, t0: 0 };
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.m1 = Controls.segmented({ label: () => T_(STR.m1), options: [200, 400].map(v => ({ value: v, label: () => `${v} g` })), value: st.m1, onChange: v => { st.m1 = v; reset(); update(); } });
      ctl.m2 = Controls.segmented({ label: () => T_(STR.m2), options: [200, 400].map(v => ({ value: v, label: () => `${v} g` })), value: st.m2, onChange: v => { st.m2 = v; reset(); update(); } });
      ctl.type = Controls.segmented({ label: () => T_(STR.type), options: ['elastic', 'inelastic'].map(k => ({ value: k, label: () => T_(STR[k]) })), value: st.type, onChange: v => { st.type = v; reset(); update(); } });
      ctl.type.el.classList.add('is-many');
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      backBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (run.phase !== 'run' && !locked('start')) { reset(); update(); } } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.m1.el, ctl.m2.el, ctl.type.el),
        el('div', { class: 'ray-rec' }, startBtn, backBtn), status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function reset() { cancelAnimationFrame(raf); run = { phase: 'idle', t: 0, t0: 0 }; }

    function tick() {
      run.t = (performance.now() - run.t0) / 1000;
      const hadMeas = !!(st.res && st.res.meas);
      const tEnd = Math.min(T_MAX, tStill(st) + 0.2);
      if (run.t >= tEnd) { run.phase = 'done'; run.t = tEnd; }
      update(true);
      if (api && (run.phase === 'done' || (!hadMeas && st.res.meas))) api.changed();
      if (run.phase === 'run') raf = requestAnimationFrame(tick);
    }

    function measure(ps) {
      if (ps.length < needed(st)) return null;
      const v = who => { const q = ps.filter(p => p.who === who); return q.map(p => Math.sign(p.v) * B / p.dt / 100); };
      const g1 = v(1), g2 = v(2);
      return { v1: g1[0], v1p: g1.length > 1 ? g1[1] : 0, v2p: g2[0] };
    }

    function update(silent) {
      if (![200, 400].includes(st.m1)) st.m1 = 200;
      if (![200, 400].includes(st.m2)) st.m2 = 200;
      if (!['elastic', 'inelastic'].includes(st.type)) st.type = 'elastic';
      const p = pos(st, run.phase === 'idle' ? 0 : run.t);
      const ps = run.phase === 'idle' ? [] : passages(st, run.t);
      st.res = {
        phase: run.phase, t: run.t, x1: p.x1, x2: p.x2, tc: p.tc, stuck: after(st).stuck && run.t > p.tc,
        gateA: ps.filter(q => q.gate === XA).map(q => ({ dt: q.dt, who: q.who })),
        gateB: ps.filter(q => q.gate === XB).map(q => ({ dt: q.dt, who: q.who })),
        meas: run.phase === 'idle' ? null : measure(ps)
      };
      draw();
      Object.keys(ctl).forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key) || run.phase === 'run'); });
      startBtn.disabled = locked('start') || run.phase !== 'idle';
      backBtn.disabled = locked('start') || run.phase === 'run';
      recBtn.disabled = locked('record') || !st.res.meas;
      recBtn.title = st.res.meas ? '' : T_(STR.needRun);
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
      // x–t diagram
      const x0 = 56, y0 = 46, w = 300, h = 196, tMax = 8, xMax = 200;
      const X = t => x0 + t / tMax * w, Y = x => y0 + h - x / xMax * h;
      txt(x0 + w / 2, 16, T_(STR.xt));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = 0; t <= tMax; t++) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (t % 2 === 0) txt(X(t), y0 + h + 18, N(t, 0)); }
      for (let x = 0; x <= xMax; x += 50) { S('line', { x1: x0, y1: Y(x), x2: x0 + w, y2: Y(x), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(x) + 5, N(x, 0), { 'text-anchor': 'end' }); }
      [XA, XB].forEach((g, i) => { S('line', { x1: x0, y1: Y(g), x2: x0 + w, y2: Y(g), stroke: '#c0392b', 'stroke-width': 1, 'stroke-dasharray': '4 4' }, svg); txt(x0 + w - 4, Y(g) - 4, i ? 'B' : 'A', { 'text-anchor': 'end', fill: '#c0392b' }); });
      txt(x0 + w, y0 + h + 36, 't / s', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'x / cm', { 'text-anchor': 'start' });
      if (r.phase !== 'idle') {
        [['x1', '#1f5fd6'], ['x2', '#e07a10']].forEach(([k, c]) => {
          const pts = [];
          for (let t = 0; t <= Math.min(r.t, tMax) + 1e-9; t += 0.05) pts.push(`${X(t)},${Y(pos(st, t)[k])}`);
          S('polyline', { points: pts.join(' '), fill: 'none', stroke: c, 'stroke-width': 2 }, svg);
        });
      }
      // momentum bars (from the measured values once done)
      const bx = 420, bw = 70, base = 242, top = 60;
      txt(520, 16, T_(STR.pbar));
      S('line', { x1: 400, y1: base, x2: 630, y2: base, stroke: 'var(--line)' }, svg);
      const pMax = 0.2, H = v => v / pMax * (base - top);
      const m = r.meas;
      if (m) {
        const pb = st.m1 / 1000 * m.v1, p1 = st.m1 / 1000 * m.v1p, p2 = st.m2 / 1000 * m.v2p;
        S('rect', { x: bx, y: base - H(pb), width: bw, height: H(pb), fill: '#1f5fd6', opacity: 0.85 }, svg);
        txt(bx + bw / 2, base - H(pb) - 6, N(pb, 3));
        // after: stacked (glider 1 may be negative: drawn below the axis)
        const ax = bx + 110;
        if (p1 >= 0) {
          S('rect', { x: ax, y: base - H(p1), width: bw, height: H(p1), fill: '#1f5fd6', opacity: 0.85 }, svg);
          S('rect', { x: ax, y: base - H(p1) - H(p2), width: bw, height: H(p2), fill: '#e07a10', opacity: 0.85 }, svg);
        } else {
          S('rect', { x: ax, y: base - H(p2), width: bw, height: H(p2), fill: '#e07a10', opacity: 0.85 }, svg);
          S('rect', { x: ax, y: base, width: bw, height: H(-p1), fill: '#1f5fd6', opacity: 0.85 }, svg);   // negative: below the axis
        }
        txt(ax + bw / 2, base - H(Math.max(p1, 0) + p2) - 6, N(p1 + p2, 3));
      }
      txt(bx + bw / 2, base + 46, T_(STR.before));
      txt(bx + 110 + bw / 2, base + 46, T_(STR.after));

      status.textContent = T_(STR[r.phase]);
      status.classList.toggle('is-good', r.phase === 'done');
      const lst = arr => arr.length ? arr.map(q => N(q.dt, 3) + ' s').join(', ') : '–';
      readout.textContent = `${T_(STR.gates)}: A: ${lst(r.gateA)}  ·  B: ${lst(r.gateB)}  ·  b = 5 cm`;
      startBtn.textContent = T_(STR.start);
      backBtn.textContent = T_(STR.back);
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + N(Math.abs(v), 3);
        row(T_(STR.type), x => x.type === 'elastic' ? T_(STR.elastic).replace(/ \(.*|（.*/, '') : T_(STR.inelastic).replace(/ \(.*|（.*/, ''));
        row('m₁ / m₂', x => `${x.m1} g / ${x.m2} g`);
        row('v₁', x => `${sg(x.v1)} m/s`);
        row('v₁′', x => `${sg(x.v1p)} m/s`);
        row('v₂′', x => `${sg(x.v2p)} m/s`);
        row('p = m₁ · v₁', x => `${N(x.m1 / 1000 * x.v1, 3)} kg·m/s`);
        row('p′ = m₁ · v₁′ + m₂ · v₂′', x => `${N(x.m1 / 1000 * x.v1p + x.m2 / 1000 * x.v2p, 3)} kg·m/s`);
        row('E<sub>kin</sub>', x => `${N(500 * x.m1 / 1000 * x.v1 ** 2, 1)} mJ`);
        row('E<sub>kin</sub>′', x => `${N(500 * (x.m1 / 1000 * x.v1p ** 2 + x.m2 / 1000 * x.v2p ** 2), 1)} mJ`);
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      L, B, XA, XB, END, pos: t => pos(st, t),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const changes = ['m1', 'm2', 'type'].some(k => k in cfg && cfg[k] !== st[k]);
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
      /** Testing aid: complete the run at once. */
      finish() {
        if (run.phase !== 'run') { reset(); run.phase = 'run'; }
        run.t0 = performance.now() - (Math.min(T_MAX, tStill(st) + 0.2) * 1000 + 1);
        tick();
      },
      record() {
        if (locked('record') || !st.res.meas) return;
        const m = st.res.meas;
        const rec = { m1: st.m1, m2: st.m2, type: st.type, v1: m.v1, v1p: m.v1p, v2p: m.v2p };
        st.records = st.records.filter(x => !(x.m1 === rec.m1 && x.m2 === rec.m2 && x.type === rec.type)).concat(rec).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
