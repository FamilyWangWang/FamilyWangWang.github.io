/* Wärmelehre – heating with an immersion heater (Tauchsieder) in an insulated beaker. A 200 W heater, an energy meter
   (E = P · t in kJ) and a digital thermometer (0.1 °C). Contents: water or cooking oil at 20 °C, or crushed ice at −20 °C,
   100 / 200 / 300 g. Model without heat losses and with instant mixing (stirred):
     Q = c · m · ΔT while the temperature changes; melting at 0 °C needs L_f · m, boiling at 100 °C needs L_v per kg.
   Values: c_water 4.19, c_oil 2.0, c_ice 2.1 kJ/(kg·K); L_f 334 kJ/kg; L_v 2257 kJ/kg. Oil: the heater switches off at
   120 °C; water: after a quarter of it has boiled away. A time-lapse (×1, ×10, ×50) speeds up the clock.
   This file holds the physics, the controls and the 2D view (T–t graph and a particle-model box);
   sims/heater3d.js renders 3D.

   apply(cfg) keys: sub ('water'|'oil'|'ice'), m (g), speed (1|10|50), on, records, cols, locked
                    (any of 'sub','m','speed','on','record','reset'); changing sub or m (or reset: true) restarts at t = 0.
   state: t (s), Q (J); state.res = { T (°C), phase ('solid'|'melting'|'liquid'|'boiling'), frac (0…1 melted / boiled),
                                       E (kJ, shown), dT (K, shown), Tshown } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const P = 200;                 // W
  const C = { water: 4190, oil: 2000, ice: 2100 }, LF = 334000, LV = 2257000;
  const SUBS = {
    water: { T0: 20, color: '#4f9fe0', name: { de: 'Wasser', zh: '水', en: 'water' } },
    oil:   { T0: 20, color: '#d9a21b', name: { de: 'Speiseöl', zh: '食用油', en: 'cooking oil' } },
    ice:   { T0: -20, color: '#7fc4e8', name: { de: 'Eis', zh: '冰', en: 'ice' } }
  };
  const OIL_MAX = 120, BOIL_STOP = 0.25;

  const STR = {
    sub:    { de: 'Inhalt des Bechers', zh: '烧杯里装的是', en: 'Contents of the beaker' },
    m:      { de: 'Masse', zh: '质量', en: 'Mass' },
    speed:  { de: 'Zeitraffer', zh: '快进', en: 'Time-lapse' },
    on:     { de: '▶ Tauchsieder einschalten', zh: '▶ 接通电热器', en: '▶ Switch the heater on' },
    off:    { de: '■ Tauchsieder ausschalten', zh: '■ 断开电热器', en: '■ Switch the heater off' },
    reset:  { de: 'Neu beginnen', zh: '重新开始', en: 'Start again' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    graph:  { de: 'Temperatur T über der Zeit t', zh: '温度 T 随时间 t 的变化', en: 'Temperature T against time t' },
    model:  { de: 'Teilchenmodell', zh: '粒子模型', en: 'Particle model' },
    solid:  { de: 'fest', zh: '固态', en: 'solid' },
    melting:{ de: 'schmilzt', zh: '正在熔化', en: 'melting' },
    liquid: { de: 'flüssig', zh: '液态', en: 'liquid' },
    boiling:{ de: 'siedet', zh: '正在沸腾', en: 'boiling' },
    stopOil:{ de: 'Bei 120 °C abgeschaltet (Öl nicht überhitzen).', zh: '在 120 °C 时自动断开（油不能过热）。', en: 'Switched off at 120 °C (do not overheat oil).' },
    stopAt: { de: 'Automatisch abgeschaltet: Zieltemperatur erreicht.', zh: '已自动断开：达到目标温度。', en: 'Switched off automatically: target temperature reached.' },
    stopBoil:{ de: 'Abgeschaltet: ein Viertel des Wassers ist verdampft.', zh: '已自动断开：四分之一的水已经汽化。', en: 'Switched off: a quarter of the water has boiled away.' },
    energy: { de: 'Energiemessgerät', zh: '电能表', en: 'Energy meter' },
    thermo: { de: 'Thermometer', zh: '温度计', en: 'Thermometer' },
    hint:   { de: 'Der Tauchsieder hat 200 W. Im 3D-Bild schaltet ein Klick auf das Energiemessgerät den Tauchsieder ein und aus.',
              zh: '电热器的功率是 200 W。在 3D 画面中点击电能表，可以接通或断开电热器。',
              en: 'The heater has 200 W. In the 3D view a click on the energy meter switches the heater on and off.' }
  };

  /* State of the contents after the heat Q (J) has gone in. */
  function physics(sub, mg, Q) {
    const m = mg / 1000, T0 = SUBS[sub].T0;
    if (sub === 'oil') return { T: T0 + Q / (C.oil * m), phase: 'liquid', frac: 0 };
    let q = Q;
    if (sub === 'ice') {
      const q1 = C.ice * m * (0 - T0);
      if (q < q1) return { T: T0 + q / (C.ice * m), phase: 'solid', frac: 0 };
      q -= q1;
      if (q < LF * m) return { T: 0, phase: 'melting', frac: q / (LF * m) };
      q -= LF * m;
    } else {
      q += C.water * m * T0;       // count from 0 °C
    }
    const q3 = C.water * m * 100;
    if (q < q3) return { T: q / (C.water * m), phase: 'liquid', frac: 0 };
    return { T: 100, phase: 'boiling', frac: Math.min(1, (q - q3) / (LV * m)) };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.heater = function (init) {
    const st = Object.assign({ sub: 'water', m: 200, speed: 10, on: false, t: 0, Q: 0, curve: [], stopped: '',
      records: [], cols: ['sub', 'm', 'E', 'dT', 'c'], locked: [] }, init);
    let api, svg, ctl = {}, readout, runBtn, resetBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    const parts = [];   // particle model

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.sub = Controls.segmented({ label: () => T_(STR.sub), options: Object.keys(SUBS).map(k => ({ value: k, label: () => T_(SUBS[k].name) })), value: st.sub,
        onChange: v => { st.sub = v; restart(); update(); } });
      ctl.m = Controls.segmented({ label: () => T_(STR.m), options: [100, 200, 300].map(v => ({ value: v, label: () => `${v} g` })), value: st.m,
        onChange: v => { st.m = v; restart(); update(); } });
      ctl.speed = Controls.segmented({ label: () => T_(STR.speed), options: [1, 10, 50].map(v => ({ value: v, label: () => `× ${v}` })), value: st.speed,
        onChange: v => { st.speed = v; update(); } });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.toggle() });
      resetBtn = el('button', { type: 'button', class: 'link-btn', style: 'white-space:nowrap', onclick: () => { if (!locked('reset')) { restart(); update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.sub.el, ctl.m.el, ctl.speed.el), el('div', { class: 'ray-rec' }, runBtn, resetBtn), readout, note,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function restart() { st.t = 0; st.Q = 0; st.on = false; st.curve = [[0, SUBS[st.sub].T0]]; st.stopped = ''; initParts(); }

    function compute() {
      const r = physics(st.sub, st.m, st.Q);
      r.Tshown = Math.round(r.T * 10) / 10;
      r.E = Math.round(st.Q / 10) / 100;                         // kJ to 0.01
      r.dT = Math.round((r.T - SUBS[st.sub].T0) * 10) / 10;
      st.res = r;
    }

    function advance(dt) {
      const r0 = st.res;
      let left = dt;
      while (left > 1e-9 && st.on) {
        const h = Math.min(left, 0.5);
        st.t += h; st.Q += P * h; left -= h;
        compute();
        if (st.sub === 'oil' && st.res.T >= OIL_MAX) { st.on = false; st.stopped = 'oil'; }
        if (st.res.phase === 'boiling' && st.res.frac >= BOIL_STOP) { st.on = false; st.stopped = 'boil'; }
        if (st.stopAt && st.res.phase === 'liquid' && st.res.T >= st.stopAt) { st.on = false; st.stopped = 'target'; }
        const last = st.curve[st.curve.length - 1];
        const step = Math.max(1, tAxis() / 300);
        if (st.t - last[0] >= step || !st.on) st.curve.push([st.t, st.res.T]);
      }
      if (st.curve.length > 900) st.curve = st.curve.filter((p, i) => i % 2 === 0 || i === st.curve.length - 1);
      return r0;
    }

    const tAxis = () => [60, 120, 300, 600, 900, 1200, 1800, 2400, 3600].find(x => x >= st.t * 1.02) || 3600;

    function update(silent) {
      if (!SUBS[st.sub]) st.sub = 'water';
      if (![100, 200, 300].includes(st.m)) st.m = 200;
      if (!st.curve.length) st.curve = [[0, SUBS[st.sub].T0]];
      compute();
      draw();
      ['sub', 'm', 'speed'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      runBtn.disabled = locked('on') || !!st.stopped;
      resetBtn.disabled = locked('reset');
      recBtn.disabled = locked('record');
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
      const oil = st.sub === 'oil';
      const x0 = 58, y0 = 52, w = 370, h = 198;
      const tMax = tAxis(), Tlo = oil ? 0 : -30, Thi = oil ? 130 : 110;
      const X = t => x0 + t / tMax * w, Y = T => y0 + h - (T - Tlo) / (Thi - Tlo) * h;
      txt(x0 + w / 2, 18, T_(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      const tStep = tMax / 6;
      for (let k = 0; k <= 6; k++) { const t = k * tStep; S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(X(t), y0 + h + 18, N(t, 0)); }
      for (let T = Math.ceil(Tlo / 10) * 10; T <= Thi; T += 10) {
        S('line', { x1: x0, y1: Y(T), x2: x0 + w, y2: Y(T), stroke: 'var(--line)', 'stroke-width': T === 0 || T === 100 ? 1.4 : 0.6 }, svg);
        if (T % 20 === 0 || T === 100) txt(x0 - 6, Y(T) + 5, N(T, 0), { 'text-anchor': 'end' });
      }
      txt(x0 + w, y0 + h + 36, 't / s', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'T / °C', { 'text-anchor': 'start' });
      if (st.curve.length > 1) S('polyline', { points: st.curve.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' '), fill: 'none', stroke: SUBS[st.sub].color, 'stroke-width': 2.5 }, svg);
      S('circle', { cx: X(st.t), cy: Y(r.T), r: 5, fill: '#c0392b' }, svg);
      // particle model box
      const bx = 470, by = 40, bw = 150, bh = 210;
      txt(bx + bw / 2, 18, T_(STR.model));
      S('rect', { x: bx, y: by, width: bw, height: bh, rx: 6, fill: 'none', stroke: 'var(--line)', 'stroke-width': 1.5 }, svg);
      const pg = S('g', {}, svg);
      parts.forEach(p => { p.node = S('circle', { cx: p.x, cy: p.y, r: 6, fill: SUBS[st.sub === 'oil' ? 'oil' : 'water'].color, stroke: 'rgba(0,0,0,.25)' }, pg); });
      txt(bx + bw / 2, by + bh + 22, T_(STR[r.phase]), { 'font-weight': 600 });

      readout.textContent = `t = ${N(st.t, 0)} s  ·  ${T_(STR.thermo)}: T = ${N(r.Tshown, 1)} °C  ·  ${T_(STR.energy)}: E = ${N(r.E, 2)} kJ  ·  ΔT = ${N(r.dT, 1)} K`;
      runBtn.textContent = T_(st.on ? STR.off : STR.on);
      resetBtn.textContent = T_(STR.reset);
      note.textContent = st.stopped === 'oil' ? T_(STR.stopOil) : st.stopped === 'boil' ? T_(STR.stopBoil) : st.stopped === 'target' ? T_(STR.stopAt) : '';
      note.style.display = st.stopped ? '' : 'none';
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
        sub: () => row(T_({ de: 'Stoff', zh: '物质', en: 'Substance' }), x => T_(SUBS[x.sub].name)),
        m: () => row('m', x => `${x.m} g`),
        t: () => row('t', x => `${N(x.t, 0)} s`),
        E: () => row('E', x => `${N(x.E, 2)} kJ`),
        T: () => row('T', x => `${N(x.T, 1)} °C`),
        dT: () => row('ΔT', x => `${N(x.dT, 1)} K`),
        c: () => row('c = E / (m · ΔT)', x => x.dT > 0 ? `${N(x.E / (x.m / 1000) / x.dT, 2)} kJ/(kg·K)` : '–')
      };
      st.cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    /* ---------- particle model ---------- */
    function initParts() {
      parts.length = 0;
      const bx = 470, by = 40, bw = 150, bh = 210, cols = 6, rows = 5, d = 16;
      for (let i = 0; i < cols * rows; i++) {
        const c = i % cols, rr = Math.floor(i / cols);
        const ax = bx + bw / 2 + (c - (cols - 1) / 2) * d + (rr % 2 ? d / 4 : -d / 4), ay = by + bh - 14 - rr * d;
        parts.push({ ax, ay, x: ax, y: ay, vx: 0, vy: 0, k: (i * 7919) % 30 });   // k: order in which particles change state
      }
    }
    function moveParts(dt) {
      const r = st.res, bx = 470, by = 40, bw = 150, bh = 210;
      const heat = Math.sqrt(Math.max(30, r.T + 273) / 273);
      const nMelt = r.phase === 'solid' ? 0 : r.phase === 'melting' ? Math.round(r.frac * parts.length) : parts.length;
      const nGas = r.phase === 'boiling' ? Math.max(1, Math.round(Math.min(1, r.frac / BOIL_STOP * 0.5 + 0.05) * parts.length * 0.5)) : 0;
      parts.forEach(p => {
        const gas = p.k >= parts.length - nGas, liquid = p.k < nMelt;
        if (gas) {
          if (!p.gas) { p.vx = (Math.random() - 0.5) * 260; p.vy = -120 - Math.random() * 120; p.gas = true; }
          p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.x < bx + 7) { p.x = bx + 7; p.vx = Math.abs(p.vx); }
          if (p.x > bx + bw - 7) { p.x = bx + bw - 7; p.vx = -Math.abs(p.vx); }
          if (p.y < by + 7) { p.y = by + 7; p.vy = Math.abs(p.vy); }
          if (p.y > by + bh - 7) { p.y = by + bh - 7; p.vy = -Math.abs(p.vy); }
        } else if (liquid) {
          p.gas = false;
          p.vx += (Math.random() - 0.5) * 900 * heat * dt; p.vy += (Math.random() - 0.5) * 900 * heat * dt;
          p.vx *= 0.92; p.vy *= 0.92;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const top = by + bh - 5 * 17 - 6;
          if (p.x < bx + 7) { p.x = bx + 7; p.vx = Math.abs(p.vx); }
          if (p.x > bx + bw - 7) { p.x = bx + bw - 7; p.vx = -Math.abs(p.vx); }
          if (p.y < top) { p.y = top; p.vy = Math.abs(p.vy); }
          if (p.y > by + bh - 7) { p.y = by + bh - 7; p.vy = -Math.abs(p.vy); }
        } else {
          p.gas = false;
          const a = 1.2 * heat;
          p.x = p.ax + (Math.random() - 0.5) * 2 * a; p.y = p.ay + (Math.random() - 0.5) * 2 * a;
        }
        if (p.node) { p.node.setAttribute('cx', p.x.toFixed(1)); p.node.setAttribute('cy', p.y.toFixed(1)); }
      });
    }

    function tick() {
      const now = performance.now();
      const dtr = lastT ? Math.min(0.25, (now - lastT) / 1000) : 0;
      lastT = now;
      if (st.on) {
        advance(dtr * st.speed);
        update(true);
        if ((now - lastNotify > 400 || !st.on) && api) { lastNotify = now; api.changed(); }
      }
      moveParts(dtr);
    }

    const api_ = {
      get state() { return st; },
      SUBS, P,
      mount(stage, controls, a) { api = a; build(stage, controls); restart(); update(true); if (!timer) timer = setInterval(tick, 50); },
      apply(cfg) {
        const re = cfg.reset || ('sub' in cfg && cfg.sub !== st.sub) || ('m' in cfg && cfg.m !== st.m);
        Object.assign(st, cfg);
        delete st.reset;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (re) restart();
        update(true);
      },
      toggle() {
        if (locked('on') || st.stopped) return;
        st.on = !st.on;
        lastT = performance.now();
        update();
      },
      /** testing aid: let the heater run for `s` seconds of lab time at once */
      runFor(s) { const was = st.on; st.on = true; advance(s); if (st.on) st.on = was; update(); },
      record() {
        if (locked('record')) return;
        const r = st.res;
        const rec = { sub: st.sub, m: st.m, t: st.t, E: r.E, T: r.Tshown, dT: r.dT };
        st.records = st.records.filter(x => !(x.sub === rec.sub && x.m === rec.m && x.E === rec.E)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
