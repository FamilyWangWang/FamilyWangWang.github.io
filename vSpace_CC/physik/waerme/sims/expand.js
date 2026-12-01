/* Wärmelehre – thermal expansion. Two set-ups:
   'rod'     Rod apparatus: a metal tube (aluminium, copper, iron) is clamped at a distance l₀ = 30 or 60 cm from a dial
             gauge (0.01 mm) that touches its free end. Water from a thermostat bath (20…100 °C) flows through the tube,
             which takes on the water temperature. Model: Δl = α · l₀ · (T − 20 °C), α in mm/(m·K):
             Al 0.024, Cu 0.017, Fe 0.012.
   'bimetal' A bimetallic strip (copper on the bottom, iron on top, 20 cm long, 2 × 0.5 mm) clamped at one end and
             heated by a flame or cooled by cold spray (−20…200 °C). Model for equal layers:
             tip deflection d = 3 · Δα · ΔT · L² / (4 · h) = 0.15 mm per kelvin (upwards when warmer than 20 °C).
   This file holds the physics, the controls and the 2D view; sims/expand3d.js renders 3D.

   apply(cfg) keys: mode ('rod'|'bimetal'), mat ('al'|'cu'|'fe'), l0 (0.3|0.6 m), T (°C), records, mats, locked
                    (any of 'mode','mat','l0','T','record')
   state.res = { dl (mm, exact), dlShown (mm, 0.01), d (bimetal tip mm), dShown }; state.seen = { max, min } (bimetal) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const MATS = {
    al: { a: 0.024, color: '#8f9aa6', name: { de: 'Aluminium', zh: '铝', en: 'aluminium' } },
    cu: { a: 0.017, color: '#c8743a', name: { de: 'Kupfer', zh: '铜', en: 'copper' } },
    fe: { a: 0.012, color: '#4d5560', name: { de: 'Eisen', zh: '铁', en: 'iron' } }
  };
  const BI = 0.15;    // mm per K

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    rod:    { de: 'Rohr mit Messuhr', zh: '金属管和百分表', en: 'Tube and dial gauge' },
    bimetal:{ de: 'Bimetallstreifen', zh: '双金属片', en: 'Bimetallic strip' },
    mat:    { de: 'Material des Rohrs', zh: '金属管的材料', en: 'Tube material' },
    l0:     { de: 'Länge l₀ bis zur Messuhr', zh: '到百分表的长度 l₀', en: 'Length l₀ to the gauge' },
    T:      { de: 'Temperatur des Wassers', zh: '水温', en: 'Water temperature' },
    Tb:     { de: 'Temperatur des Streifens', zh: '双金属片的温度', en: 'Strip temperature' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    graph:  { de: 'Verlängerung Δl über der Erwärmung ΔT', zh: '伸长量 Δl 与升高的温度 ΔT 的关系', en: 'Extension Δl against temperature rise ΔT' },
    gauge:  { de: 'Messuhr', zh: '百分表', en: 'Dial gauge' },
    strip:  { de: 'Bimetallstreifen von der Seite', zh: '双金属片（侧视）', en: 'Bimetallic strip from the side' },
    up:     { de: 'biegt sich nach oben', zh: '向上弯曲', en: 'bends upwards' },
    down:   { de: 'biegt sich nach unten', zh: '向下弯曲', en: 'bends downwards' },
    straight:{ de: 'gerade', zh: '平直', en: 'straight' },
    tip:    { de: 'Ausschlag der Spitze', zh: '末端偏移', en: 'Tip deflection' },
    cuL:    { de: 'Kupfer (unten)', zh: '铜（下层）', en: 'copper (bottom)' },
    feL:    { de: 'Eisen (oben)', zh: '铁（上层）', en: 'iron (top)' },
    matS:   { de: 'Material', zh: '材料', en: 'Material' },
    hint:   { de: 'Im 3D-Bild: Drehknopf am Thermostat (bzw. am Brenner) ziehen ändert die Temperatur; ein Klick auf das Rohr wechselt das Material, ein Klick auf die Klemme die Länge.',
              zh: '在 3D 画面中：拖动恒温器（或燃烧器）上的旋钮可以改变温度；点击金属管更换材料，点击夹子改变长度。',
              en: 'In the 3D view: drag the knob on the thermostat (or the burner) to change the temperature; click the tube to change the material, click the clamp to change the length.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.expand = function (init) {
    const st = Object.assign({ mode: 'rod', mat: 'al', mats: ['al', 'cu', 'fe'], l0: 0.6, T: 20, records: [], locked: [], seen: { max: 20, min: 20 } }, init);
    let api, svg, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const tRange = () => st.mode === 'rod' ? [20, 100] : [-20, 200];

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['rod', 'bimetal'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode,
        onChange: v => { st.mode = v; st.T = 20; st.seen = { max: 20, min: 20 }; update(); } });
      ctl.mat = Controls.segmented({ label: () => T_(STR.mat), options: Object.keys(MATS).map(k => ({ value: k, label: () => T_(MATS[k].name) })), value: st.mat, onChange: v => { st.mat = v; update(); } });
      ctl.l0 = Controls.segmented({ label: () => T_(STR.l0), options: [0.3, 0.6].map(v => ({ value: v, label: () => `${N(v * 100, 0)} cm` })), value: st.l0, onChange: v => { st.l0 = v; update(); } });
      ctl.T = Controls.slider({ label: () => T_(st.mode === 'rod' ? STR.T : STR.Tb), min: -20, max: 200, step: 5, value: st.T, format: v => `${N(v, 0)} °C`, onChange: v => api_.setT(v) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.mat.el, ctl.l0.el, ctl.T.el), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!MATS[st.mat]) st.mat = 'al';
      if (![0.3, 0.6].includes(st.l0)) st.l0 = 0.6;
      const [lo, hi] = tRange();
      st.T = Math.max(lo, Math.min(hi, Math.round(st.T / 5) * 5));
      if (st.mode === 'bimetal') { st.seen.max = Math.max(st.seen.max, st.T); st.seen.min = Math.min(st.seen.min, st.T); }
      const dl = MATS[st.mat].a * st.l0 * (st.T - 20);
      const d = BI * (st.T - 20);
      st.res = { dl, dlShown: Math.round(dl * 100) / 100, d, dShown: Math.round(d * 10) / 10 };
      draw();
      ['mode', 'mat', 'l0', 'T'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.T.el.querySelector('input').min = lo;
      ctl.T.el.querySelector('input').max = hi;
      ctl.T.set(st.T);
      ctl.T.relabel();
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.mat.el.style.display = ctl.l0.el.style.display = st.mode === 'rod' ? '' : 'none';
      ctl.mat.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.mats.includes(Object.keys(MATS)[i]); });
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = st.mode !== 'rod' || (locked('record') && !st.records.length) ? 'none' : '';
      tableBox.style.display = st.mode === 'rod' ? '' : 'none';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function draw() {
      svg.innerHTML = '';
      if (st.mode === 'rod') drawRod(); else drawBimetal();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawRod() {
      const r = st.res;
      const x0 = 60, y0 = 52, w = 360, h = 198, tMax = 80, lMax = 1.2;
      const X = t => x0 + t / tMax * w, Y = l => y0 + h - l / lMax * h;
      txt(x0 + w / 2, 18, T_(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let t = 0; t <= tMax; t += 10) { S('line', { x1: X(t), y1: y0, x2: X(t), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (t % 20 === 0) txt(X(t), y0 + h + 18, N(t, 0)); }
      for (let l = 0; l <= lMax + 1e-9; l += 0.2) { S('line', { x1: x0, y1: Y(l), x2: x0 + w, y2: Y(l), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(l) + 5, N(l, 1), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 'ΔT / K', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'Δl / mm', { 'text-anchor': 'start' });
      const series = [];
      st.records.forEach(p => { const k = p.mat + p.l0; let s = series.find(x => x.k === k); if (!s) series.push(s = { k, mat: p.mat, l0: p.l0, pts: [] }); s.pts.push(p); });
      series.forEach((s, idx) => {
        const c = MATS[s.mat].color, pts = s.pts.slice().sort((a, b) => a.T - b.T);
        if (pts.length > 1) S('polyline', { points: [{ T: 20, dl: 0 }].concat(pts).map(p => `${X(p.T - 20)},${Y(p.dl)}`).join(' '), fill: 'none', stroke: c, 'stroke-width': 1.5, opacity: 0.6, 'stroke-dasharray': s.l0 < 0.5 ? '5 4' : '' }, svg);
        pts.forEach(p => S('circle', { cx: X(p.T - 20), cy: Y(p.dl), r: 5, fill: c }, svg));
        txt(x0 + 8, y0 + 28 + idx * 28, `${T_(MATS[s.mat].name)}, ${N(s.l0 * 100, 0)} cm`, { 'text-anchor': 'start', fill: c });
      });
      S('circle', { cx: X(st.T - 20), cy: Y(r.dlShown), r: 7, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      // dial gauge
      const cx = 540, cy = 145, R = 72;
      txt(cx, 18, T_(STR.gauge));
      S('circle', { cx, cy, r: R + 8, fill: 'var(--surface)', stroke: 'var(--muted)', 'stroke-width': 3 }, svg);
      for (let k = 0; k < 100; k++) {
        const a = -Math.PI / 2 + k / 100 * Math.PI * 2, L = k % 10 === 0 ? 12 : k % 5 === 0 ? 8 : 4;
        S('line', { x1: cx + Math.cos(a) * R, y1: cy + Math.sin(a) * R, x2: cx + Math.cos(a) * (R - L), y2: cy + Math.sin(a) * (R - L), stroke: 'var(--text, #222)', 'stroke-width': k % 10 === 0 ? 2 : 1 }, svg);
        if (k % 10 === 0) txt(cx + Math.cos(a) * (R - 24), cy + Math.sin(a) * (R - 24) + 5, String(k), { class: 'ray-small' });
      }
      const frac = (r.dl * 100) % 100 / 100, a = -Math.PI / 2 + frac * Math.PI * 2;
      // small mm counter
      const ma = -Math.PI / 2 + Math.floor(r.dl + 1e-9) / 5 * Math.PI * 2;
      S('circle', { cx, cy: cy + 30, r: 13, fill: 'none', stroke: 'var(--muted)' }, svg);
      S('line', { x1: cx, y1: cy + 30, x2: cx + Math.cos(ma) * 11, y2: cy + 30 + Math.sin(ma) * 11, stroke: '#c0392b', 'stroke-width': 2 }, svg);
      S('line', { x1: cx, y1: cy, x2: cx + Math.cos(a) * (R - 8), y2: cy + Math.sin(a) * (R - 8), stroke: '#c0392b', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
      S('circle', { cx, cy, r: 5, fill: '#c0392b' }, svg);
      txt(cx, cy + R + 30, `Δl = ${N(r.dlShown, 2)} mm`, { 'font-weight': 600 });
      readout.textContent = `${T_(MATS[st.mat].name)}, l₀ = ${N(st.l0 * 100, 0)} cm  ·  T = ${N(st.T, 0)} °C, ΔT = ${N(st.T - 20, 0)} K  ·  ${T_(STR.gauge)}: Δl = ${N(r.dlShown, 2)} mm`;
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T_(STR.matS), x => T_(MATS[x.mat].name));
        row('l₀', x => `${N(x.l0 * 100, 0)} cm`);
        row('ΔT', x => `${N(x.T - 20, 0)} K`);
        row('Δl', x => `${N(x.dl, 2)} mm`);
        row('Δl / (l₀ · ΔT)', x => x.T > 20 ? `${N(x.dl / x.l0 / (x.T - 20), 3)} mm/(m·K)` : '–');
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
    }

    function drawBimetal() {
      const r = st.res;
      txt(320, 18, T_(STR.strip));
      // clamp at left, strip 400 px = 20 cm (so 1 px = 0.5 mm); deflection drawn twice as large as true scale
      const x0 = 110, y0 = 170, L = 400, scale = 2 / 0.5;   // px per mm (×2 magnified)
      S('rect', { x: x0 - 50, y: y0 - 30, width: 50, height: 60, fill: 'var(--muted)', opacity: 0.6 }, svg);
      const k = r.d * scale / (L * L / 2);                   // y = k x² / … parabola approximation of the arc
      const path = (off) => { let s = ''; for (let i = 0; i <= 40; i++) { const x = i / 40 * L; s += `${i ? 'L' : 'M'}${(x0 + x).toFixed(1)},${(y0 - k * x * x / 2 * 1 + off).toFixed(1)} `; } return s; };
      S('path', { d: path(-3), fill: 'none', stroke: MATS.fe.color, 'stroke-width': 6 }, svg);
      S('path', { d: path(3), fill: 'none', stroke: MATS.cu.color, 'stroke-width': 6 }, svg);
      S('line', { x1: x0, y1: y0, x2: x0 + L + 20, y2: y0, stroke: 'var(--muted)', 'stroke-dasharray': '4 4' }, svg);
      const tipY = y0 - r.d * scale;
      S('line', { x1: x0 + L + 10, y1: y0, x2: x0 + L + 10, y2: tipY, stroke: '#c0392b', 'stroke-width': 2 }, svg);
      txt(x0 + L + 16, (y0 + tipY) / 2 + 5, `${N(r.dShown, 1)} mm`, { 'text-anchor': 'start', fill: '#c0392b' });
      txt(x0 + 10, y0 + 54, T_(STR.feL), { 'text-anchor': 'start', fill: MATS.fe.color });
      txt(x0 + 10, y0 + 84, T_(STR.cuL), { 'text-anchor': 'start', fill: MATS.cu.color });
      txt(x0 + 10, y0 + 114, '(× 2)', { 'text-anchor': 'start' });
      const state = Math.abs(r.d) < 0.05 ? STR.straight : r.d > 0 ? STR.up : STR.down;
      readout.textContent = `T = ${N(st.T, 0)} °C  ·  ${T_(STR.tip)}: ${N(r.dShown, 1)} mm – ${T_(state)}`;
    }

    const api_ = {
      get state() { return st; },
      MATS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if ('mode' in cfg || 'T' in cfg) st.seen = { max: st.T, min: st.T };
        update(true);
      },
      setT(t) {
        if (locked('T')) return;
        const [lo, hi] = tRange();
        const v = Math.max(lo, Math.min(hi, Math.round(t / 5) * 5));
        if (v !== st.T) { st.T = v; update(); }
      },
      nextMat() {
        if (locked('mat') || st.mode !== 'rod') return;
        const ks = st.mats;
        st.mat = ks[(ks.indexOf(st.mat) + 1) % ks.length];
        update();
      },
      nextL0() { if (locked('l0') || st.mode !== 'rod') return; st.l0 = st.l0 === 0.6 ? 0.3 : 0.6; update(); },
      record() {
        if (locked('record') || st.mode !== 'rod') return;
        const rec = { mat: st.mat, l0: st.l0, T: st.T, dl: st.res.dlShown };
        st.records = st.records.filter(x => !(x.mat === rec.mat && x.l0 === rec.l0 && x.T === rec.T)).concat(rec).slice(-16);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
