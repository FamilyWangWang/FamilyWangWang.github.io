/* Wärmelehre – the particle model. Three set-ups:
   'diffuse' Two beakers of water, one cold (10 °C), one hot (70 °C); a drop of dye is put into each. Each dye particle
             does a random walk whose step grows with √T (T in kelvin) and with the diffusion coefficient's rise with
             temperature (D ∝ T / η, η of water falls from 1.31 to 0.40 mPa·s) – the hot side mixes about 4 times faster.
   'brown'   Brownian motion: a pollen grain (large) in water jiggles because it is hit by invisible water molecules;
             the jiggling grows with temperature (the water molecules are drawn faintly when "show molecules" is on).
   'gas'     A cylinder with a movable piston holds n = 0.040 mol of nitrogen. T = 200…500 K, V = 0.50…2.00 L.
             Ideal gas: p = n R T / V. Process: 'T' (isothermal: the piston is moved by hand), 'p' (free piston:
             heating pushes it out), 'V' (piston clamped). The particles move with v_rms = √(3 k T / m) (N₂, m = 4.65·10⁻²⁶ kg).
   This file holds the physics, the controls and the 2D view; sims/particles3d.js renders 3D.

   apply(cfg) keys: mode, run, t, T (K), V (L), hold ('T'|'p'|'V'), molecules (bool), tempB (°C brown), records, cols, locked
                    (any of 'mode','run','reset','T','V','hold','record')
   state.res = { p (bar), vrms (m/s), spread: {cold, hot} (cm, rms radius of the dye), msd } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const R = 8.314, NMOL = 0.040, KB = 1.380649e-23, MN2 = 4.65e-26;
  const DYE = 60;
  // diffusion: spread² grows like 4 D t (2D); D chosen so that 10 °C water spreads ~1.5 cm in 2 min (display, slowed)
  const Dof = Tc => { const eta = Tc <= 10 ? 1.31 : Tc >= 70 ? 0.404 : 1.31 * Math.exp(Math.log(0.404 / 1.31) * (Tc - 10) / 60); return 0.0047 * (Tc + 273.15) / 283.15 * 1.31 / eta; };   // cm²/s

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    diffuse:{ de: 'Tinte in Wasser', zh: '墨水在水中扩散', en: 'Ink in water' },
    brown:  { de: 'Brownsche Bewegung', zh: '布朗运动', en: 'Brownian motion' },
    gas:    { de: 'Gas im Zylinder', zh: '气缸中的气体', en: 'Gas in a cylinder' },
    run:    { de: '▶ Start', zh: '▶ 开始', en: '▶ Start' },
    stop:   { de: '■ Anhalten', zh: '■ 暂停', en: '■ Pause' },
    reset:  { de: 'Neu beginnen', zh: '重新开始', en: 'Start again' },
    cold:   { de: 'kalt (10 °C)', zh: '冷水（10 °C）', en: 'cold (10 °C)' },
    hot:    { de: 'heiß (70 °C)', zh: '热水（70 °C）', en: 'hot (70 °C)' },
    spread: { de: 'Ausbreitung der Tinte', zh: '墨水扩散的范围', en: 'Spread of the ink' },
    tempB:  { de: 'Wassertemperatur', zh: '水温', en: 'Water temperature' },
    mol:    { de: 'Wasserteilchen zeigen (nur im Modell sichtbar)', zh: '显示水分子（只在模型中可见）', en: 'Show water molecules (visible in the model only)' },
    T:      { de: 'Temperatur T', zh: '温度 T', en: 'Temperature T' },
    V:      { de: 'Volumen V (Kolben)', zh: '体积 V（活塞）', en: 'Volume V (piston)' },
    hold:   { de: 'Konstant gehalten', zh: '保持不变的量', en: 'Kept constant' },
    holdT:  { de: 'Temperatur', zh: '温度', en: 'temperature' },
    holdp:  { de: 'Druck (Kolben frei)', zh: '压强（活塞可自由移动）', en: 'pressure (free piston)' },
    holdV:  { de: 'Volumen (Kolben fest)', zh: '体积（活塞固定）', en: 'volume (piston fixed)' },
    p:      { de: 'Druck', zh: '压强', en: 'Pressure' },
    vrms:   { de: 'mittlere Teilchengeschwindigkeit', zh: '分子的方均根速率', en: 'rms speed of the particles' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    time:   { de: 'Zeit', zh: '时间', en: 'Time' },
    hint:   { de: 'Im 3D-Bild: Kolben am Griff ziehen (wenn die Temperatur konstant gehalten wird); Drehknopf an der Heizplatte ziehen ändert die Temperatur.',
              zh: '在 3D 画面中：拉动活塞的把手（保持温度不变时）；拖动加热板上的旋钮可以改变温度。',
              en: 'In the 3D view: drag the piston handle (when the temperature is kept constant); drag the knob on the hot plate to change the temperature.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const gauss = () => { const u = Math.max(1e-9, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  window.Sims = window.Sims || {};
  window.Sims.particles = function (init) {
    const st = Object.assign({ mode: 'diffuse', run: false, t: 0, T: 300, V: 1.0, hold: 'T', holds: ['T', 'p', 'V'], molecules: false, tempB: 20,
      records: [], cols: ['V', 'p', 'pV'], locked: [], seen: [] }, init);
    let api, svg, ctl = {}, readout, runBtn, resetBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    let dye = { cold: [], hot: [] }, pollen = { x: 0, y: 0, path: [] }, gasP = [];

    function initDye() { ['cold', 'hot'].forEach(k => { dye[k] = Array.from({ length: DYE }, () => [gauss() * 0.15, gauss() * 0.15]); }); }
    function initGas() { gasP = Array.from({ length: 70 }, () => ({ x: rnd(), y: rnd(), a: rnd() * Math.PI * 2, s: 0.6 + rnd() * 0.8 })); }
    function reset() { st.run = false; st.t = 0; initDye(); pollen = { x: 0, y: 0, path: [[0, 0]] }; }

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['diffuse', 'brown', 'gas'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => { st.mode = v; reset(); update(); } });
      ctl.tempB = Controls.slider({ label: () => T_(STR.tempB), min: 10, max: 70, step: 30, value: st.tempB, format: v => `${N(v, 0)} °C`, onChange: v => { if (v !== st.tempB) st.t = 0; st.tempB = v; update(); } });
      ctl.molecules = Controls.toggle({ label: () => T_(STR.mol), value: st.molecules, onChange: v => { st.molecules = v; update(); } });
      ctl.hold = Controls.segmented({ label: () => T_(STR.hold), options: ['T', 'p', 'V'].map(v => ({ value: v, label: () => T_(STR['hold' + v]) })), value: st.hold, onChange: v => { st.hold = v; update(); } });
      ctl.T = Controls.slider({ label: () => T_(STR.T), min: 200, max: 500, step: 50, value: st.T, format: v => `${N(v, 0)} K (${N(v - 273, 0)} °C)`, onChange: v => api_.setT(v) });
      ctl.V = Controls.slider({ label: () => T_(STR.V), min: 0.5, max: 2, step: 0.25, value: st.V, format: v => `${N(v, 2)} L`, onChange: v => api_.setV(v) });
      ctl.hold.el.classList.add('is-many');
      runBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.toggle() });
      resetBtn = el('button', { type: 'button', class: 'link-btn', style: 'white-space:nowrap', onclick: () => { if (!locked('reset')) { reset(); update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.tempB.el, ctl.molecules.el, ctl.hold.el, ctl.T.el, ctl.V.el), el('div', { class: 'ray-rec' }, runBtn, resetBtn), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    const rms = arr => Math.sqrt(arr.reduce((s, [x, y]) => s + x * x + y * y, 0) / arr.length);
    function compute() {
      const r = {};
      r.p = NMOL * R * st.T / (st.V / 1000) / 1e5;
      r.vrms = Math.sqrt(3 * KB * st.T / MN2);
      r.spread = { cold: Math.sqrt(0.15 * 0.15 * 2 + 4 * Dof(10) * st.t), hot: Math.sqrt(0.15 * 0.15 * 2 + 4 * Dof(70) * st.t) };
      r.ekin = 1.5 * KB * st.T;
      st.res = r;
    }

    function update(silent) {
      st.T = Math.max(200, Math.min(500, Math.round(st.T / 50) * 50));
      st.V = Math.max(0.5, Math.min(2, st.hold === 'T' ? Math.round(st.V * 4) / 4 : st.V));
      compute();
      const key = `${st.mode}|${st.hold}|${st.T}|${st.V}`;
      if (!st.seen.includes(key)) st.seen = st.seen.concat(key);
      draw();
      ['mode', 'hold'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.tempB.set(st.tempB); ctl.tempB.disable(locked('T'));
      ctl.molecules.set(st.molecules);
      ctl.T.set(st.T); ctl.T.disable(locked('T'));
      ctl.V.set(st.V); ctl.V.disable(locked('V') || st.hold !== 'T');
      const m = st.mode;
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.tempB.el.style.display = ctl.molecules.el.style.display = m === 'brown' ? '' : 'none';
      ctl.hold.el.style.display = ctl.T.el.style.display = ctl.V.el.style.display = m === 'gas' ? '' : 'none';
      ctl.hold.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.holds.includes(['T', 'p', 'V'][i]); });
      runBtn.style.display = resetBtn.style.display = m === 'gas' ? 'none' : '';
      runBtn.disabled = locked('run');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = m !== 'gas' || (locked('record') && !st.records.length) ? 'none' : '';
      tableBox.style.display = m === 'gas' ? '' : 'none';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function drawDiffuse() {
      ['cold', 'hot'].forEach((k, i) => {
        const cx = 170 + i * 300, cy = 150, Rpx = 105, sc = Rpx / 3.5;     // beaker radius 3.5 cm
        txt(cx, 24, T_(STR[k]), { 'font-weight': 600 });
        S('circle', { cx, cy, r: Rpx, fill: k === 'cold' ? '#d8ecfa' : '#fbe3d6', stroke: 'var(--muted)', 'stroke-width': 2 }, svg);
        dye[k].forEach(([x, y]) => S('circle', { cx: cx + x * sc, cy: cy + y * sc, r: 3.2, fill: '#8e2a8f', opacity: 0.75 }, svg));
        S('circle', { cx, cy, r: Math.min(Rpx, st.res.spread[k] * sc), fill: 'none', stroke: '#8e2a8f', 'stroke-dasharray': '4 4' }, svg);
        txt(cx, cy + Rpx + 22, `${T_(STR.spread)}: ${N(st.res.spread[k], 1)} cm`);
      });
      readout.textContent = `${T_(STR.time)}: ${N(st.t, 0)} s  ·  ${T_(STR.cold)} ${N(st.res.spread.cold, 1)} cm, ${T_(STR.hot)} ${N(st.res.spread.hot, 1)} cm`;
    }

    function drawBrown() {
      const cx = 320, cy = 150, sc = 30;
      S('circle', { cx, cy, r: 125, fill: '#e9f3fa', stroke: 'var(--muted)', 'stroke-width': 3 }, svg);
      if (st.molecules) for (let i = 0; i < 160; i++) { const a = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 120; S('circle', { cx: cx + Math.cos(a) * rr, cy: cy + Math.sin(a) * rr, r: 2, fill: '#4f8fe0', opacity: 0.5 }, svg); }
      if (pollen.path.length > 1) S('polyline', { points: pollen.path.map(([x, y]) => `${(cx + x * sc).toFixed(1)},${(cy + y * sc).toFixed(1)}`).join(' '), fill: 'none', stroke: '#c0392b', 'stroke-width': 1.2, opacity: 0.6 }, svg);
      S('circle', { cx: cx + pollen.x * sc, cy: cy + pollen.y * sc, r: 9, fill: '#d9a21b', stroke: '#8a6510' }, svg);
      txt(cx, 20, T_(STR.brown));
      readout.textContent = `${T_(STR.time)}: ${N(st.t, 0)} s  ·  ${T_(STR.tempB)}: ${N(st.tempB, 0)} °C`;
    }

    function drawGas() {
      // cylinder side view: length ∝ V
      const x0 = 40, y0 = 70, H = 150, Lmax = 380, L = st.V / 2 * Lmax;
      S('rect', { x: x0, y: y0, width: Lmax + 20, height: H, fill: 'none', stroke: 'var(--muted)', 'stroke-width': 3 }, svg);
      S('rect', { x: x0, y: y0, width: L, height: H, fill: '#e3effa', opacity: 0.7 }, svg);
      S('rect', { x: x0 + L, y: y0 + 3, width: 12, height: H - 6, fill: '#7d848c' }, svg);
      S('rect', { x: x0 + L + 12, y: y0 + H / 2 - 5, width: Lmax + 20 - L + 12, height: 10, fill: '#7d848c' }, svg);
      gasP.forEach(p => S('circle', { cx: x0 + 6 + p.x * (L - 12), cy: y0 + 6 + p.y * (H - 12), r: 3.2, fill: '#1f5fd6' }, svg));
      for (let v = 0.5; v <= 2; v += 0.5) { const x = x0 + v / 2 * Lmax; S('line', { x1: x, y1: y0 + H, x2: x, y2: y0 + H + 10, stroke: 'var(--muted)' }, svg); txt(x, y0 + H + 26, `${N(v, 1)} L`); }
      // gauges
      const r = st.res;
      txt(540, 30, `${T_(STR.p)}`, { 'font-weight': 600 });
      txt(540, 58, `${N(r.p, 2)} bar`, { class: 'ray-medium', fill: '#c0392b', 'font-weight': 700 });
      txt(540, 92, `T = ${N(st.T, 0)} K`, { 'font-weight': 600 });
      txt(540, 120, `V = ${N(st.V, 2)} L`, { 'font-weight': 600 });
      txt(540, 196, `v_rms ≈ ${N(r.vrms, 0)} m/s`, { class: 'ray-small' });
      txt(250, 36, T_(STR.gas));
      readout.textContent = `p = ${N(r.p, 2)} bar  ·  V = ${N(st.V, 2)} L  ·  T = ${N(st.T, 0)} K  ·  ${T_(STR.vrms)}: ${N(r.vrms, 0)} m/s`;
    }

    function draw() {
      svg.innerHTML = '';
      if (st.mode === 'diffuse') drawDiffuse(); else if (st.mode === 'brown') drawBrown(); else drawGas();
      runBtn.textContent = T_(st.run ? STR.stop : STR.run);
      resetBtn.textContent = T_(STR.reset);
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        const COLS = {
          T: () => row('T', x => `${N(x.T, 0)} K`),
          V: () => row('V', x => `${N(x.V, 2)} L`),
          p: () => row('p', x => `${N(x.p, 2)} bar`),
          pV: () => row('p · V', x => `${N(x.p * x.V, 2)} bar·L`),
          VT: () => row('V / T', x => `${N(x.V / x.T * 1000, 2)} mL/K`),
          pT: () => row('p / T', x => `${N(x.p / x.T * 1000, 2)} mbar/K`),
          v: () => row('v<sub>rms</sub>', x => `${N(x.v, 0)} m/s`),
          v2T: () => row('v² / T', x => `${N(x.v * x.v / x.T, 0)} m²/(s²·K)`)
        };
        st.cols.forEach(c => COLS[c] && COLS[c]());
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
      hint.textContent = T_(STR.hint); hint.style.display = st.mode === 'gas' ? '' : 'none';
      svg.setAttribute('aria-label', readout.textContent);
    }

    function advance(dt) {
      st.t = Math.round((st.t + dt) * 1e6) / 1e6;
      if (st.mode === 'diffuse') {
        ['cold', 'hot'].forEach(k => {
          const D = Dof(k === 'cold' ? 10 : 70), s = Math.sqrt(2 * D * dt);
          dye[k].forEach(p => { p[0] += gauss() * s; p[1] += gauss() * s; const r = Math.hypot(p[0], p[1]); if (r > 3.4) { p[0] *= 3.4 / r; p[1] *= 3.4 / r; } });
        });
      } else if (st.mode === 'brown') {
        const s = 0.25 * Math.sqrt((st.tempB + 273) / 293) * Math.sqrt(1.0 / (st.tempB <= 10 ? 1.31 : st.tempB >= 70 ? 0.40 : 1.0)) * Math.sqrt(dt);
        pollen.x += gauss() * s; pollen.y += gauss() * s;
        const r = Math.hypot(pollen.x, pollen.y); if (r > 3.6) { pollen.x *= 3.6 / r; pollen.y *= 3.6 / r; }
        pollen.path.push([pollen.x, pollen.y]); if (pollen.path.length > 400) pollen.path.shift();
      }
    }
    function moveGas(dt) {
      const sp = 0.6 * Math.sqrt(st.T / 300) * dt;
      gasP.forEach(p => {
        p.x += Math.cos(p.a) * sp * p.s * (2 / st.V); p.y += Math.sin(p.a) * sp * p.s * 1.6;
        if (p.x < 0) { p.x = -p.x; p.a = Math.PI - p.a; } if (p.x > 1) { p.x = 2 - p.x; p.a = Math.PI - p.a; }
        if (p.y < 0) { p.y = -p.y; p.a = -p.a; } if (p.y > 1) { p.y = 2 - p.y; p.a = -p.a; }
      });
    }

    function tick() {
      const now = performance.now(), dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (st.mode === 'gas') { moveGas(dt); draw(); return; }
      if (st.run) { advance(dt * (st.mode === 'diffuse' ? 6 : 1)); draw(); if (now - lastNotify > 400 && api) { lastNotify = now; api.changed(); } }
    }

    const api_ = {
      get state() { return st; },
      get dye() { return dye; }, get pollen() { return pollen; }, get gasP() { return gasP; },
      mount(stage, controls, a) { api = a; initGas(); reset(); build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 40); },
      apply(cfg) {
        const re = cfg.reset || ('mode' in cfg && cfg.mode !== st.mode);
        Object.assign(st, cfg);
        delete st.reset;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (re) reset();
        update(true);
      },
      toggle() { if (locked('run')) return; st.run = !st.run; lastT = performance.now(); update(); },
      /** testing aid */
      runFor(s) { const n = Math.ceil(s / 0.05); for (let i = 0; i < n; i++) advance(s / n); update(); },
      setT(T) {
        if (locked('T')) return;
        const v = Math.max(200, Math.min(500, Math.round(T / 50) * 50));
        if (v === st.T) return;
        if (st.hold === 'T') return;                       // temperature kept constant
        if (st.hold === 'p') { const p = st.res.p; st.T = v; st.V = Math.max(0.5, Math.min(2, NMOL * R * v / (p * 1e5) * 1000)); }
        else st.T = v;
        update();
      },
      setV(V) {
        if (locked('V') || st.hold !== 'T') return;
        const v = Math.max(0.5, Math.min(2, Math.round(V * 4) / 4));
        if (v !== st.V) { st.V = v; update(); }
      },
      record() {
        if (locked('record') || st.mode !== 'gas') return;
        const rec = { T: st.T, V: st.V, p: st.res.p, v: st.res.vrms, hold: st.hold };
        st.records = st.records.filter(x => !(x.T === rec.T && x.V === rec.V)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
