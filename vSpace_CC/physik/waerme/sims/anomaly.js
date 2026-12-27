/* Wärmelehre – the anomaly of water. A 250 ml flask filled completely with water is closed by a stopper with a thin
   riser tube (inner diameter 2 mm). It stands in a cooling bath; after waiting, flask and bath have the same
   temperature (0…12 °C). The water level in the riser shows tiny volume changes:
     relative density (Thiesen): ρ/ρ_max = 1 − (ϑ + 288.9414) / (508929.2 · (ϑ + 68.12963)) · (ϑ − 3.9863)²,
     V(ϑ) = 250 ml · ρ_max / ρ(ϑ), level h = 50 mm + ΔV / A (A = 0.0314 cm²). The glass's own expansion is ignored.
   At 0 °C the water can be frozen: ice takes up about 9 % more space (ρ_ice = 0.917 g/cm³) – the flask would burst.
   This file holds the physics, the controls and the 2D view (h–ϑ graph and a lake in winter); sims/anomaly3d.js renders 3D.

   apply(cfg) keys: T (°C), frozen (bool), records, locked (any of 'T','freeze','record')
   state.res = { h (mm, shown to 0.5 mm), dV (ml), rho (relative) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const V0 = 250, A = Math.PI * 0.1 * 0.1;
  const rho = T => 1 - (T + 288.9414) / (508929.2 * (T + 68.12963)) * Math.pow(T - 3.9863, 2);
  const hOf = T => 50 + V0 * (rho(4) / rho(T) - 1) / A * 10;

  const STR = {
    T:      { de: 'Temperatur des Kältebads (und des Wassers)', zh: '冷却浴（以及水）的温度', en: 'Temperature of the cooling bath (and the water)' },
    freeze: { de: '❄ Einfrieren lassen', zh: '❄ 让水结冰', en: '❄ Let it freeze' },
    thaw:   { de: 'Wieder auftauen', zh: '重新融化', en: 'Thaw again' },
    level:  { de: 'Wasserstand im Steigrohr', zh: '细管中的水位', en: 'Water level in the riser' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    graph:  { de: 'Wasserstand h über der Temperatur ϑ', zh: '水位 h 与温度 ϑ 的关系', en: 'Level h against temperature ϑ' },
    lake:   { de: 'See im Winter', zh: '冬天的湖', en: 'Lake in winter' },
    ice:    { de: 'Eis 0 °C', zh: '冰 0 °C', en: 'ice 0 °C' },
    burst:  { de: 'Das Wasser ist gefroren: Eis braucht etwa 9 % mehr Platz (hier rund 23 ml). Das Steigrohr reicht dafür nicht – eine verschlossene Glasflasche würde platzen!',
              zh: '水结冰了：冰比水多占大约 9 % 的空间（这里约 23 ml）。细管容纳不下——密闭的玻璃瓶会被胀破！',
              en: 'The water has frozen: ice needs about 9 % more room (here about 23 ml). The riser cannot take that – a closed glass bottle would burst!' },
    hint:   { de: 'Im 3D-Bild: Drehknopf am Kältethermostat ziehen ändert die Temperatur.',
              zh: '在 3D 画面中：拖动冷却恒温器上的旋钮可以改变温度。',
              en: 'In the 3D view: drag the knob on the cooling thermostat to change the temperature.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.anomaly = function (init) {
    const st = Object.assign({ T: 12, frozen: false, records: [], locked: [], seen: [] }, init);
    let api, svg, ctl = {}, readout, frBtn, note, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.T = Controls.slider({ label: () => T_(STR.T), min: 0, max: 12, step: 1, value: st.T, format: v => `${N(v, 0)} °C`, onChange: v => api_.setT(v) });
      frBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.freeze(!st.frozen) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'lens-status is-bad' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.T.el), el('div', { class: 'ray-rec' }, frBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.T = Math.max(0, Math.min(12, Math.round(st.T)));
      if (st.T > 0) st.frozen = false;
      if (!st.seen.includes(st.T)) st.seen = st.seen.concat(st.T);
      const h = hOf(st.T);
      st.res = { h: Math.round(h * 2) / 2, dV: V0 * (rho(4) / rho(st.T) - 1), rho: rho(st.T) };
      draw();
      ctl.T.set(st.T); ctl.T.disable(locked('T') || st.frozen);
      frBtn.style.display = st.T === 0 ? '' : 'none';
      frBtn.disabled = locked('freeze');
      recBtn.disabled = locked('record') || st.frozen;
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    // after every redraw: chart titles must not cover the axis labels (phone font)
    function draw() { drawChart(); CC.clearTitles(svg); }
    function drawChart() {
      svg.innerHTML = '';
      const x0 = 60, y0 = 58, w = 330, h = 168, hLo = 45, hHi = 90;
      const X = T => x0 + T / 12 * w, Y = v => y0 + h - (v - hLo) / (hHi - hLo) * h;
      txt(x0 + w / 2, 18, T_(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let T = 0; T <= 12; T += 2) { S('line', { x1: X(T), y1: y0, x2: X(T), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': T === 4 ? 1.4 : 0.6 }, svg); txt(X(T), y0 + h + 18, N(T, 0)); }
      for (let v = 50; v <= 90; v += 10) { S('line', { x1: x0, y1: Y(v), x2: x0 + w, y2: Y(v), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(v) + 5, N(v, 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 44, 'ϑ / °C', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'h / mm', { 'text-anchor': 'start' });
      const pts = st.records.slice().sort((a, b) => a.T - b.T);
      if (pts.length > 1) S('polyline', { points: pts.map(p => `${X(p.T)},${Y(p.h)}`).join(' '), fill: 'none', stroke: '#1f5fd6', 'stroke-width': 1.5, opacity: 0.6 }, svg);
      pts.forEach(p => S('circle', { cx: X(p.T), cy: Y(p.h), r: 5, fill: '#1f5fd6' }, svg));
      if (!st.frozen) S('circle', { cx: X(st.T), cy: Y(st.res.h), r: 7, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      // lake in winter (hidden while a step asks about it)
      if (!st.hideLake) {
      const lx = 430, ly = 46, lw = 190, lh = 180;
      txt(lx + lw / 2, 18, T_(STR.lake));
      const ib = 28;   // ice band: tall enough for the phone font
      S('rect', { x: lx, y: ly, width: lw, height: ib, fill: '#e8f4ff', stroke: '#9cc' }, svg);
      [1, 2, 3, 4].forEach((temp, i) => {
        const lay = (lh - ib) / 4, y = ly + ib + i * lay;
        S('rect', { x: lx, y, width: lw, height: lay, fill: `rgb(${70 - i * 12},${130 - i * 15},${200 - i * 20})`, opacity: 0.85 }, svg);
        txt(lx + lw / 2, y + lay / 2 + 6, `${temp} °C${i === 3 ? ' (ρ max)' : ''}`, { fill: '#fff', class: 'ray-small' });
      });
      txt(lx + lw / 2, ly + ib / 2 + 6, T_(STR.ice), { class: 'ray-small', fill: '#336' });
      }
      readout.textContent = st.frozen ? T_(STR.ice) : `ϑ = ${N(st.T, 0)} °C  ·  ${T_(STR.level)}: h = ${N(st.res.h, 1)} mm`;
      frBtn.textContent = T_(st.frozen ? STR.thaw : STR.freeze);
      note.textContent = st.frozen ? T_(STR.burst) : '';
      note.style.display = st.frozen ? '' : 'none';
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...pts.map(x => el('td', { text: f(x) }))));
        row('ϑ', x => `${N(x.T, 0)} °C`);
        row('h', x => `${N(x.h, 1)} mm`);
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      hOf,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        st.hideLake = !!cfg.hideLake;
        if ('T' in cfg) st.seen = [st.T];
        update(true);
      },
      setT(t) { if (locked('T') || st.frozen) return; const v = Math.max(0, Math.min(12, Math.round(t))); if (v !== st.T) { st.T = v; update(); } },
      freeze(on) { if (locked('freeze') || st.T !== 0) return; st.frozen = !!on; update(); },
      record() {
        if (locked('record') || st.frozen) return;
        const rec = { T: st.T, h: st.res.h };
        st.records = st.records.filter(x => x.T !== rec.T).concat(rec).slice(-13);
        update();
      },
      relabel() { ctl.T.relabel(); draw(); }
    };
    return api_;
  };
})();
