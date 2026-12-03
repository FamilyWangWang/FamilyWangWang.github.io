/* Wärmelehre – how heat is transported. Three set-ups:
   'cond' Conduction: four rods (copper, aluminium, iron, glass), 20 cm long, meet at a centre heated by a burner (350 °C).
          Wax beads sit every 2 cm and drop off once their place reaches 55 °C. Model per rod:
          T(x, t) = 20 °C + 330 K · erfc(x / (2 √(α t))) · e^(−x/λ)  (α thermal diffusivity, λ loss length).
   'conv' Convection: a closed rectangular glass loop full of water, heated at the lower or the upper right corner;
          a crystal of dye shows the flow. Heated at the bottom, warm water rises and the loop circulates; heated at the
          top, the warm water stays up and hardly anything moves.
   'rad'  Radiation: a 100 W infrared lamp shines on three cans (black, white, shiny) with 200 ml water and a
          thermometer each; or the cans start hot (70 °C) with the lamp off and cool down.
          dT/dt = a · I · k − b · (T − 20 °C) with absorptance a for the lamp light (black 0.95, white 0.35, shiny 0.1);
          cooling uses the emittance e for the long-wave infrared of a 70 °C can (black 0.95, white 0.9, shiny 0.1),
          I ∝ 1 / d², b chosen so that the black can heats about 14 K in 10 min at 20 cm.
   Time-lapse ×10 (cond, rad) – the clock shows lab time. This file holds the physics, the controls and the 2D view;
   sims/transfer3d.js renders 3D.

   apply(cfg) keys: mode, run (bool), t (s), heatAt ('bottom'|'top'), d (0.2|0.4 m), start ('cold'|'hot'),
                    locked (any of 'mode','run','reset','heatAt','d','start','record'), records
   state.res = cond: { fallen: {cu: n, …}, T(x) } · conv: { speed } · rad: { T: {black, white, shiny} } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const RODS = {
    cu:    { a: 1.1e-4, lam: 0.20, color: '#c8743a', name: { de: 'Kupfer', zh: '铜', en: 'copper' } },
    al:    { a: 9.7e-5, lam: 0.15, color: '#9aa4ae', name: { de: 'Aluminium', zh: '铝', en: 'aluminium' } },
    fe:    { a: 2.3e-5, lam: 0.07, color: '#5d646c', name: { de: 'Eisen', zh: '铁', en: 'iron' } },
    glass: { a: 3.4e-7, lam: 0.01, color: '#9fc9e0', name: { de: 'Glas', zh: '玻璃', en: 'glass' } }
  };
  const BEADS = [2, 4, 6, 8, 10, 12, 14, 16, 18];   // cm
  const CANS = {
    black: { a: 0.95, e: 0.95, color: '#222222', name: { de: 'schwarz', zh: '黑色', en: 'black' } },
    white: { a: 0.35, e: 0.9, color: '#f2f2ee', name: { de: 'weiß', zh: '白色', en: 'white' } },
    shiny: { a: 0.10, e: 0.10, color: '#c3c8ce', name: { de: 'blank (glänzend)', zh: '光亮（银色）', en: 'shiny (silver)' } }
  };
  const SPEED = { cond: 10, conv: 1, rad: 10 };
  const T_MAX = { cond: 600, conv: 120, rad: 900 };

  function erfc(x) { const t = 1 / (1 + 0.5 * Math.abs(x)); const y = t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x >= 0 ? y : 2 - y; }
  const rodT = (k, xcm, t) => t <= 0 ? 20 : 20 + 330 * erfc((xcm / 100) / (2 * Math.sqrt(RODS[k].a * t))) * Math.exp(-(xcm / 100) / RODS[k].lam);
  // radiation: closed form for constant lamp
  const B = 1 / 900;                 // 1/s
  const canT = (key, d, t, start) => {
    if (start === 'hot') return 20 + 50 * Math.exp(-B * CANS[key].e * 1.6 * t - B * 0.6 * t);   // cooling: emission ∝ e plus convection
    const Tinf = 20 + 22 * CANS[key].a * Math.pow(0.2 / d, 2) / 1.0;
    return Tinf - (Tinf - 20) * Math.exp(-B * 1.2 * t);
  };

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    cond:  { de: 'Wärmeleitung', zh: '热传导', en: 'Conduction' },
    conv:  { de: 'Wärmeströmung', zh: '热对流', en: 'Convection' },
    rad:   { de: 'Wärmestrahlung', zh: '热辐射', en: 'Radiation' },
    start: { de: '▶ Brenner an', zh: '▶ 点燃燃烧器', en: '▶ Burner on' },
    lamp:  { de: '▶ Lampe an', zh: '▶ 打开灯', en: '▶ Lamp on' },
    go:    { de: '▶ Start', zh: '▶ 开始', en: '▶ Start' },
    stop:  { de: '■ Anhalten', zh: '■ 暂停', en: '■ Pause' },
    reset: { de: 'Neu beginnen', zh: '重新开始', en: 'Start again' },
    heatAt:{ de: 'Heizstelle', zh: '加热位置', en: 'Heated corner' },
    bottom:{ de: 'unten rechts', zh: '右下角', en: 'bottom right' },
    top:   { de: 'oben rechts', zh: '右上角', en: 'top right' },
    d:     { de: 'Abstand der Lampe', zh: '灯的距离', en: 'Lamp distance' },
    startS:{ de: 'Anfangszustand', zh: '开始时', en: 'Start' },
    cold:  { de: 'kaltes Wasser, Lampe an', zh: '冷水，开灯', en: 'cold water, lamp on' },
    hot:   { de: 'heißes Wasser (70 °C), Lampe aus', zh: '热水（70 °C），关灯', en: 'hot water (70 °C), lamp off' },
    time:  { de: 'Zeit', zh: '时间', en: 'Time' },
    fallen:{ de: 'abgefallene Wachsperlen', zh: '掉下的蜡珠', en: 'wax beads dropped' },
    record:{ de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    flowOn:{ de: 'Das Wasser strömt im Kreis.', zh: '水在管中循环流动。', en: 'The water flows round the loop.' },
    flowOff:{ de: 'Das Wasser bewegt sich kaum.', zh: '水几乎不动。', en: 'The water hardly moves.' },
    gCond: { de: 'Temperatur entlang der Stäbe (Wachs schmilzt bei 55 °C)', zh: '沿金属棒的温度（蜡在 55 °C 熔化）', en: 'Temperature along the rods (wax melts at 55 °C)' },
    gRad:  { de: 'Temperatur T über der Zeit t', zh: '温度 T 随时间 t 的变化', en: 'Temperature T against time t' },
    gConv: { de: 'Glasrohr-Schleife mit Wasser', zh: '装水的玻璃管回路', en: 'Glass loop with water' },
    hint:  { de: 'Im 3D-Bild: Klick auf den Brenner bzw. die Lampe startet und hält an. Der Zeitraffer läuft 10-mal schneller als die Wirklichkeit.',
             zh: '在 3D 画面中：点击燃烧器或灯可以开始或暂停。快进速度是实际的 10 倍。',
             en: 'In the 3D view: click the burner or the lamp to start and pause. The time-lapse runs 10 times faster than reality.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const fmtT = s => s < 60 ? `${N(s, 0)} s` : `${Math.floor(s / 60)} min ${String(Math.floor(s % 60)).padStart(2, '0')} s`;

  window.Sims = window.Sims || {};
  window.Sims.transfer = function (init) {
    const st = Object.assign({ mode: 'cond', run: false, t: 0, heatAt: 'bottom', d: 0.2, start: 'cold', phase: 0, records: [], locked: [], seen: [] }, init);
    let api, svg, ctl = {}, readout, runBtn, resetBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 290', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['cond', 'conv', 'rad'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => { st.mode = v; reset(); update(); } });
      ctl.heatAt = Controls.segmented({ label: () => T_(STR.heatAt), options: ['bottom', 'top'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.heatAt, onChange: v => { st.heatAt = v; reset(); update(); } });
      ctl.d = Controls.segmented({ label: () => T_(STR.d), options: [0.2, 0.4].map(v => ({ value: v, label: () => `${N(v * 100, 0)} cm` })), value: st.d, onChange: v => { st.d = v; reset(); update(); } });
      ctl.start = Controls.segmented({ label: () => T_(STR.startS), options: ['cold', 'hot'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.start, onChange: v => { st.start = v; reset(); update(); } });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.toggle() });
      resetBtn = el('button', { type: 'button', class: 'link-btn', style: 'white-space:nowrap', onclick: () => { if (!locked('reset')) { reset(); update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.heatAt.el, ctl.d.el, ctl.start.el), el('div', { class: 'ray-rec' }, runBtn, resetBtn), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function reset() { st.run = false; st.t = 0; st.phase = 0; }

    function compute() {
      const r = {};
      if (st.mode === 'cond') {
        r.fallen = {};
        Object.keys(RODS).forEach(k => { r.fallen[k] = BEADS.filter(x => rodT(k, x, st.t) >= 55).length; });
      } else if (st.mode === 'conv') {
        r.speed = st.run ? (st.heatAt === 'bottom' ? 1 : 0.04) : 0;
      } else {
        r.T = {};
        Object.keys(CANS).forEach(k => { r.T[k] = Math.round(canT(k, st.d, st.t, st.start) * 10) / 10; });
      }
      st.res = r;
    }

    function update(silent) {
      compute();
      const key = `${st.mode}|${st.heatAt}|${st.d}|${st.start}`;
      if (st.t > 0 && !st.seen.includes(key)) st.seen = st.seen.concat(key);
      draw();
      ['mode', 'heatAt', 'd', 'start'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.heatAt.el.style.display = st.mode === 'conv' ? '' : 'none';
      ctl.d.el.style.display = st.mode === 'rad' && st.start === 'cold' ? '' : 'none';
      ctl.start.el.style.display = st.mode === 'rad' ? '' : 'none';
      runBtn.disabled = locked('run') || st.t >= T_MAX[st.mode];
      resetBtn.disabled = locked('reset');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = st.mode === 'conv' || (locked('record') && !st.records.length) ? 'none' : '';
      tableBox.style.display = st.mode === 'conv' ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function drawCond() {
      const x0 = 70, y0 = 46, w = 530, h = 200, Tmax = 360;
      const X = cm => x0 + cm / 20 * w, Y = T => y0 + h - (T - 0) / Tmax * h;
      txt(x0 + w / 2, 18, T_(STR.gCond));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let c = 0; c <= 20; c += 2) { S('line', { x1: X(c), y1: y0, x2: X(c), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (c % 4 === 0) txt(X(c), y0 + h + 18, N(c, 0)); }
      for (let T = 0; T <= 350; T += 50) { S('line', { x1: x0, y1: Y(T), x2: x0 + w, y2: Y(T), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(T) + 5, N(T, 0), { 'text-anchor': 'end' }); }
      S('line', { x1: x0, y1: Y(55), x2: x0 + w, y2: Y(55), stroke: '#e0a03d', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' }, svg);
      txt(x0 + w, y0 + h + 36, 'x / cm', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'T / °C', { 'text-anchor': 'start' });
      Object.keys(RODS).forEach((k, i) => {
        const pts = [];
        for (let c = 0; c <= 20; c += 0.5) pts.push(`${X(c).toFixed(1)},${Y(rodT(k, c, st.t)).toFixed(1)}`);
        S('polyline', { points: pts.join(' '), fill: 'none', stroke: RODS[k].color, 'stroke-width': 2.5 }, svg);
        txt(x0 + w - 8, y0 + 22 + i * 24, `${T_(RODS[k].name)}: ${st.res.fallen[k]}`, { 'text-anchor': 'end', fill: RODS[k].color, 'font-weight': 600 });
      });
      readout.textContent = `${T_(STR.time)}: ${fmtT(st.t)}  ·  ${T_(STR.fallen)}: ` + Object.keys(RODS).map(k => `${T_(RODS[k].name)} ${st.res.fallen[k]}`).join(', ');
    }

    function drawConv() {
      txt(320, 18, T_(STR.gConv));
      const L = 170, R = 470, TOP = 50, BOT = 250;
      S('rect', { x: L, y: TOP, width: R - L, height: BOT - TOP, rx: 18, fill: 'none', stroke: '#6ab6ea', 'stroke-width': 22, opacity: 0.45 }, svg);
      const hy = st.heatAt === 'bottom' ? BOT : TOP;
      if (st.run) S('path', { d: `M${R - 14},${hy + (st.heatAt === 'bottom' ? 34 : -34)} q 14,-30 28,0`, fill: '#ff8a3d', opacity: 0.9 }, svg);
      txt(R + 50, hy + 5, '🔥', { class: 'ray-medium' });
      // dye: dots spread along the loop by the flow phase
      const per = 2 * ((R - L) + (BOT - TOP));
      const at = s => {
        s = ((s % per) + per) % per;
        // clockwise from bottom-right corner going up the right side
        if (s < BOT - TOP) return [R, BOT - s];
        s -= BOT - TOP; if (s < R - L) return [R - s, TOP];
        s -= R - L; if (s < BOT - TOP) return [L, TOP + s];
        s -= BOT - TOP; return [L + s, BOT];
      };
      const spread = Math.min(per * 0.9, st.phase * 0.9 + 20);
      for (let i = 0; i < 40; i++) {
        const [x, y] = at((BOT - TOP) + (R - L) + st.phase - i / 40 * spread);   // dye starts at the top left corner
        S('circle', { cx: x, cy: y, r: 5, fill: '#8e2a8f', opacity: 0.85 * (1 - i / 45) }, svg);
      }
      if (st.res.speed > 0.5) [[R + 2, 150, '↑'], [320, TOP + 4, '←'], [L - 2, 150, '↓'], [320, BOT + 4, '→']].forEach(([x, y, a]) => txt(x, y + 6, a, { 'font-weight': 700, fill: '#c0392b' }));
      readout.textContent = st.t > 0 ? `${T_(STR.time)}: ${fmtT(st.t)}  ·  ${T_(st.res.speed > 0.5 ? STR.flowOn : STR.flowOff)}` : '';
    }

    function drawRad() {
      const x0 = 70, y0 = 46, w = 530, h = 200, tMax = T_MAX.rad, lo = 15, hi = 75;
      const X = t => x0 + t / tMax * w, Y = T => y0 + h - (T - lo) / (hi - lo) * h;
      txt(x0 + w / 2, 18, T_(STR.gRad));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = 0; t <= tMax; t += 150) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(X(t), y0 + h + 18, N(t / 60, 1)); }
      for (let T = 20; T <= 70; T += 10) { S('line', { x1: x0, y1: Y(T), x2: x0 + w, y2: Y(T), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(T) + 5, N(T, 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 't / min', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'T / °C', { 'text-anchor': 'start' });
      Object.keys(CANS).forEach((k, i) => {
        const pts = [];
        for (let t = 0; t <= st.t + 1e-9; t += 15) pts.push(`${X(t).toFixed(1)},${Y(canT(k, st.d, t, st.start)).toFixed(1)}`);
        const col = k === 'white' ? '#b9b3a2' : CANS[k].color === '#222222' ? 'var(--text, #222)' : '#7d848c';
        if (pts.length > 1) S('polyline', { points: pts.join(' '), fill: 'none', stroke: col, 'stroke-width': 2.5, 'stroke-dasharray': k === 'shiny' ? '6 4' : '' }, svg);
        txt(x0 + w - 10, y0 + 22 + i * 24, `${T_(CANS[k].name)}: ${N(st.res.T[k], 1)} °C`, { 'text-anchor': 'end', fill: col, 'font-weight': 600 });
      });
      readout.textContent = `${T_(STR.time)}: ${fmtT(st.t)}  ·  ` + Object.keys(CANS).map(k => `${T_(CANS[k].name)} ${N(st.res.T[k], 1)} °C`).join(', ');
    }

    // after every redraw: chart titles must not cover the axis labels (phone font)
    function draw() { drawChart(); CC.clearTitles(svg); }
    function drawChart() {
      svg.innerHTML = '';
      if (st.mode === 'cond') drawCond(); else if (st.mode === 'conv') drawConv(); else drawRad();
      runBtn.textContent = T_(st.run ? STR.stop : st.mode === 'cond' ? STR.start : st.mode === 'rad' && st.start === 'cold' ? STR.lamp : STR.go);
      resetBtn.textContent = T_(STR.reset);
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const recs = st.records.filter(x => x.mode === st.mode);
        if (recs.length) {
          tbl.append(el('tr', {}, el('th', { text: T_(STR.time) }), ...recs.map(x => el('td', { text: fmtT(x.t) }))));
          if (st.mode === 'cond') Object.keys(RODS).forEach(k => tbl.append(el('tr', {}, el('th', { text: T_(RODS[k].name) }), ...recs.map(x => el('td', { text: String(x.fallen[k]) })))));
          else Object.keys(CANS).forEach(k => tbl.append(el('tr', {}, el('th', { text: T_(CANS[k].name) }), ...recs.map(x => el('td', { text: `${N(x.T[k], 1)} °C` })))));
          tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
        }
      }
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent || T_(STR[st.mode]));
    }

    function advance(dt) {
      st.t = Math.min(T_MAX[st.mode], st.t + dt);
      if (st.mode === 'conv') st.phase += dt * (st.heatAt === 'bottom' ? 60 : 2.5);
      if (st.t >= T_MAX[st.mode]) st.run = false;
    }

    function tick() {
      const now = performance.now(), dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!st.run) return;
      advance(dt * SPEED[st.mode]);
      update(true);
      if ((now - lastNotify > 400 || !st.run) && api) { lastNotify = now; api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      RODS, BEADS, CANS, rodT, canT,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 40); },
      apply(cfg) {
        const re = ['mode', 'heatAt', 'd', 'start'].some(k => k in cfg && cfg[k] !== st[k]) || cfg.reset;
        Object.assign(st, cfg);
        delete st.reset;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (re) reset();
        update(true);
      },
      toggle() { if (locked('run') || st.t >= T_MAX[st.mode]) return; st.run = !st.run; lastT = performance.now(); update(); },
      /** testing aid: run `s` seconds of lab time at once */
      runFor(s) { advance(s); update(); },
      record() {
        if (locked('record') || st.mode === 'conv') return;
        const rec = { mode: st.mode, t: Math.round(st.t), d: st.d, start: st.start };
        if (st.mode === 'cond') rec.fallen = Object.assign({}, st.res.fallen); else rec.T = Object.assign({}, st.res.T);
        st.records = st.records.filter(x => !(x.mode === rec.mode && x.t === rec.t && x.d === rec.d && x.start === rec.start)).concat(rec).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
