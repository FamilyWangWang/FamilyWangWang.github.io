/* Schwingungen & Wellen – how fast sound travels, and echoes. A rail with a metre scale (0…3 m).
   'speed' A clapper makes a short bang at the start of the rail; microphone 1 sits at 0 m and starts an electronic
           timer (0.01 ms), microphone 2 at the distance d stops it: Δt = d / v.
   'echo'  Sender and receiver sit together at 0 m; a board (hard wall or soft curtain) stands at the distance s. The
           timer runs from sending to the echo's return: Δt = 2 s / v. The signal is an audible click or a 40 kHz
           ultrasound burst; the rail can be in air or under water (in a long tank).
   Model: v_air = 331.5 m/s + 0.6 m/(s·°C) · ϑ (ϑ = air temperature), v_water = 1480 m/s. Echo strength: wall 60 %,
   curtain 8 % of the sent amplitude (minus spreading); the timer needs at least 10 % to stop.
   This file holds the physics, the controls and the 2D view (signals over time); sims/echo3d.js renders 3D.

   apply(cfg) keys: mode ('speed'|'echo'), d (m), s (m), temp (°C), sig ('click'|'us'), med ('air'|'water'),
                    wall ('hard'|'soft'), records, cols, locked (any of 'mode','d','s','temp','sig','med','wall','fire','record')
   state: fired (bool), dt (ms, shown) ; state.res = { v (m/s), tTrue (ms), amp (echo amplitude 0…1), stops (bool) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    speed: { de: 'Laufzeit zwischen zwei Mikrofonen', zh: '两个话筒之间的传播时间', en: 'Travel time between two microphones' },
    echo:  { de: 'Echo an einer Wand', zh: '墙面的回声', en: 'Echo from a wall' },
    d:     { de: 'Abstand der Mikrofone d', zh: '两个话筒的距离 d', en: 'Distance between the microphones d' },
    s:     { de: 'Abstand zur Wand s', zh: '到墙的距离 s', en: 'Distance to the wall s' },
    temp:  { de: 'Lufttemperatur', zh: '气温', en: 'Air temperature' },
    sig:   { de: 'Signal', zh: '信号', en: 'Signal' },
    click: { de: 'Knall (hörbar)', zh: '短促声音（听得见）', en: 'click (audible)' },
    us:    { de: 'Ultraschall 40 kHz', zh: '超声波 40 kHz', en: 'ultrasound 40 kHz' },
    med:   { de: 'Medium', zh: '介质', en: 'Medium' },
    air:   { de: 'Luft', zh: '空气', en: 'air' },
    water: { de: 'Wasser', zh: '水', en: 'water' },
    wall:  { de: 'Hindernis', zh: '障碍物', en: 'Obstacle' },
    hard:  { de: 'harte Wand', zh: '硬墙', en: 'hard wall' },
    soft:  { de: 'Vorhang', zh: '布帘', en: 'curtain' },
    fire:  { de: '▶ Signal senden', zh: '▶ 发出信号', en: '▶ Send signal' },
    timer: { de: 'Zeitmessgerät', zh: '计时器', en: 'Timer' },
    noStop:{ de: 'Das Echo ist zu schwach – die Uhr bleibt nicht stehen.', zh: '回声太弱——计时器没有停下来。', en: 'The echo is too weak – the timer does not stop.' },
    record:{ de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    sent:  { de: 'gesendet', zh: '发出', en: 'sent' },
    mic1:  { de: 'Mikrofon 1', zh: '话筒 1', en: 'microphone 1' },
    mic2:  { de: 'Mikrofon 2', zh: '话筒 2', en: 'microphone 2' },
    echoL: { de: 'Echo', zh: '回声', en: 'echo' },
    graph: { de: 'Signale über der Zeit', zh: '信号随时间变化', en: 'Signals against time' },
    needFire:{ de: 'Erst ein Signal senden.', zh: '请先发出一次信号。', en: 'Send a signal first.' },
    hint:  { de: 'Im 3D-Bild: Mikrofon 2 bzw. die Wand auf der Schiene ziehen; Klick auf den Sender schickt ein Signal los.',
             zh: '在 3D 画面中：沿导轨拖动话筒 2 或墙；点击发声器发出信号。',
             en: 'In the 3D view: drag microphone 2 or the wall along the rail; click the sender to send a signal.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.echo = function (init) {
    const st = Object.assign({ mode: 'speed', d: 1, s: 1.5, temp: 20, sig: 'click', med: 'air', wall: 'hard', fired: false, dt: null, anim: 0,
      records: [], cols: ['d', 'dt', 'v'], locked: [], note: '' }, init);
    let api, svg, ctl = {}, readout, fireBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 250', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['speed', 'echo'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => { st.mode = v; clearShot(); update(); } });
      ctl.d = Controls.slider({ label: () => T_(STR.d), min: 0.5, max: 3, step: 0.25, value: st.d, format: v => `${N(v, 2)} m`, onChange: v => api_.setD(v) });
      ctl.s = Controls.slider({ label: () => T_(STR.s), min: 0.25, max: 3, step: 0.05, value: st.s, format: v => `${N(v, 2)} m`, onChange: v => api_.setS(v) });
      ctl.temp = Controls.slider({ label: () => T_(STR.temp), min: 0, max: 40, step: 10, value: st.temp, format: v => `${N(v, 0)} °C`, onChange: v => { st.temp = v; clearShot(); update(); } });
      ctl.sig = Controls.segmented({ label: () => T_(STR.sig), options: ['click', 'us'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.sig, onChange: v => { st.sig = v; clearShot(); update(); } });
      ctl.med = Controls.segmented({ label: () => T_(STR.med), options: ['air', 'water'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.med, onChange: v => { st.med = v; clearShot(); update(); } });
      ctl.wall = Controls.segmented({ label: () => T_(STR.wall), options: ['hard', 'soft'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.wall, onChange: v => { st.wall = v; clearShot(); update(); } });
      fireBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.fire() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'lens-status is-bad' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.d.el, ctl.s.el, ctl.temp.el, ctl.sig.el, ctl.med.el, ctl.wall.el),
        el('div', { class: 'ray-rec' }, fireBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function clearShot() { st.fired = false; st.dt = null; st.anim = 0; st.note = ''; }

    function compute() {
      const v = st.mode === 'echo' && st.med === 'water' ? 1480 : 331.5 + 0.6 * st.temp;
      const path = st.mode === 'speed' ? st.d : 2 * st.s;
      const tTrue = path / v * 1000;
      const amp = st.mode === 'echo' ? (st.wall === 'hard' ? 0.6 : 0.08) / (1 + st.s / 1.5) : 1 / (1 + st.d / 1.5);
      st.res = { v, tTrue, amp, stops: st.mode === 'speed' || amp >= 0.1, path };
    }

    function update(silent) {
      st.d = Math.max(0.5, Math.min(3, Math.round(st.d * 4) / 4));
      st.s = Math.max(0.25, Math.min(3, Math.round(st.s * 20) / 20));
      st.temp = Math.max(0, Math.min(40, Math.round(st.temp / 10) * 10));
      compute();
      draw();
      ['mode', 'sig', 'med', 'wall'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ['d', 's', 'temp'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      const echo = st.mode === 'echo';
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.d.el.style.display = echo ? 'none' : '';
      ctl.s.el.style.display = ctl.sig.el.style.display = ctl.wall.el.style.display = echo ? '' : 'none';
      ctl.med.el.style.display = echo && st.showMed ? '' : 'none';
      ctl.sig.el.style.display = echo && st.showSig ? '' : 'none';
      ctl.temp.el.style.display = echo && st.med === 'water' ? 'none' : '';
      fireBtn.disabled = locked('fire');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function pulse(x0, y, w, amp, color, us) {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60, env = Math.exp(-Math.pow((u - 0.3) / 0.15, 2));
        pts.push(`${(x0 + u * w).toFixed(1)},${(y - amp * env * Math.sin(u * (us ? 60 : 18))).toFixed(1)}`);
      }
      S('polyline', { points: pts.join(' '), fill: 'none', stroke: color, 'stroke-width': 2 }, svg);
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      const x0 = 70, w = 540, tMax = Math.max(5, Math.ceil(r.tTrue * 1.25 / 5) * 5);
      const X = t => x0 + t / tMax * w;
      txt(x0 + w / 2, 18, T_(STR.graph));
      const rows = st.mode === 'speed' ? [[T_(STR.mic1), 0, 1], [T_(STR.mic2), r.tTrue, r.amp]] : [[T_(STR.sent), 0, 1], [T_(STR.echoL), r.tTrue, r.amp]];
      rows.forEach(([lab, t, a], i) => {
        const y = 80 + i * 80;
        S('line', { x1: x0, y1: y, x2: x0 + w, y2: y, stroke: 'var(--line)' }, svg);
        txt(x0 - 6, y + 5, lab, { 'text-anchor': 'end' });
        const shown = st.fired && (st.anim >= 1 || t <= st.anim * tMax);
        if (shown) pulse(X(t) - 8, y, 40, 30 * Math.min(1, a / 0.5 + 0.05), i ? '#c0392b' : '#1f5fd6', st.sig === 'us' && st.mode === 'echo');
      });
      for (let t = 0; t <= tMax; t += tMax / 5) { S('line', { x1: X(t), y1: 200, x2: X(t), y2: 206, stroke: 'var(--muted)' }, svg); if (!st.hideAxis) txt(X(t), 224, N(t, 0)); }
      S('line', { x1: x0, y1: 200, x2: x0 + w, y2: 200, stroke: 'var(--muted)' }, svg);
      txt(x0 + w, 244, 't / ms', { 'text-anchor': 'end' });
      if (st.fired && st.dt != null) {
        S('line', { x1: X(0), y1: 54, x2: X(st.dt), y2: 54, stroke: '#1a9a4a', 'stroke-width': 2 }, svg);
        txt((X(0) + X(st.dt)) / 2, 48, `Δt = ${N(st.dt, 2)} ms`, { fill: '#1a9a4a', 'font-weight': 700 });
      }
      const where = st.mode === 'speed' ? `d = ${N(st.d, 2)} m` : `s = ${N(st.s, 2)} m`;
      const medium = st.mode === 'echo' && st.med === 'water' ? T_(STR.water) : `${T_(STR.air)}, ${N(st.temp, 0)} °C`;
      readout.textContent = `${where}  ·  ${medium}  ·  ${T_(STR.timer)}: Δt = ${st.fired && st.dt != null ? N(st.dt, 2) : '–'} ms`;
      fireBtn.textContent = T_(STR.fire);
      note.textContent = st.note ? T_(STR[st.note]) : '';
      note.style.display = st.note ? '' : 'none';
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
        d: () => row('d', x => `${N(x.d, 2)} m`),
        s: () => row('s', x => `${N(x.s, 2)} m`),
        s2: () => row('2 s', x => `${N(2 * x.s, 2)} m`),
        temp: () => row('ϑ', x => x.med === 'water' ? '–' : `${N(x.temp, 0)} °C`),
        med: () => row(T_(STR.med), x => T_(STR[x.med])),
        dt: () => row('Δt', x => `${N(x.dt, 2)} ms`),
        v: () => row('v = d / Δt', x => `${N(x.d / x.dt * 1000, 0)} m/s`),
        ve: () => row('v = 2 s / Δt', x => `${N(2 * x.s / x.dt * 1000, 0)} m/s`)
      };
      st.cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (st.fired && st.anim < 1) { st.anim = Math.min(1, st.anim + dt / 1.2); draw(); if (st.anim >= 1 && api) api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const re = ['mode', 'd', 's', 'temp', 'sig', 'med', 'wall'].some(k => k in cfg && cfg[k] !== st[k]);
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        st.hideAxis = !!cfg.hideAxis;
        if (re) clearShot();
        update(true);
      },
      setD(d) { if (locked('d')) return; const v = Math.max(0.5, Math.min(3, Math.round(d * 4) / 4)); if (v !== st.d) { st.d = v; clearShot(); update(); } },
      setS(s) { if (locked('s')) return; const v = Math.max(0.25, Math.min(3, Math.round(s * 20) / 20)); if (v !== st.s) { st.s = v; clearShot(); update(); } },
      fire() {
        if (locked('fire')) return;
        compute();
        st.fired = true; st.anim = 0; lastT = performance.now();
        st.dt = st.res.stops ? Math.round(st.res.tTrue * 100) / 100 : null;
        st.note = st.res.stops ? '' : 'noStop';
        update();
      },
      record() {
        if (locked('record')) return;
        if (!st.fired || st.dt == null) { st.note = st.fired ? 'noStop' : 'needFire'; update(true); return; }
        const rec = { mode: st.mode, d: st.d, s: st.s, temp: st.temp, med: st.mode === 'echo' ? st.med : 'air', sig: st.sig, wall: st.wall, dt: st.dt };
        const same = x => x.mode === rec.mode && x.d === rec.d && x.s === rec.s && x.temp === rec.temp && x.med === rec.med && x.wall === rec.wall;
        st.records = st.records.filter(x => !same(x)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
