/* Elektrizität – Ohm's law. An adjustable power supply (0…12 V), an ammeter in series and a voltmeter in parallel to
   a test object: resistor 50 Ω, resistor 100 Ω, or a small lamp 12 V / 0.1 A whose filament gets hotter and whose
   resistance rises with the current (model I = 0.1 A · (U / 12 V)^0.55; cold at 0 V it would be about 25 Ω).
   The voltmeter reads to 0.01 V, the ammeter to 0.1 mA. Meters ideal.
   This file holds the physics, the controls and the 2D view (I–U graph); sims/ohm3d.js renders 3D.

   apply(cfg) keys: comp ('r50'|'r100'|'lamp'), U (V, 0…12), records, locked (any of 'comp','U','record')
   state.res = { U, I (A), R (Ω, U/I or null), P (W), shownU, shownI (mA) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const COMPS = {
    r50:  { name: { de: 'Widerstand 50 Ω', zh: '电阻 50 Ω', en: 'resistor 50 Ω' }, color: '#1f5fd6' },
    r100: { name: { de: 'Widerstand 100 Ω', zh: '电阻 100 Ω', en: 'resistor 100 Ω' }, color: '#1a9a4a' },
    lamp: { name: { de: 'Glühlampe 12 V / 0,1 A', zh: '灯泡 12 V / 0.1 A', en: 'bulb 12 V / 0.1 A' }, color: '#e07a10' }
  };
  const current = (comp, U) => comp === 'r50' ? U / 50 : comp === 'r100' ? U / 100 : 0.1 * Math.pow(Math.max(0, U) / 12, 0.55);

  const STR = {
    comp:   { de: 'Bauteil', zh: '元件', en: 'Component' },
    U:      { de: 'Spannung am Netzgerät', zh: '电源电压', en: 'Power supply voltage' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    volt:   { de: 'Voltmeter', zh: '电压表', en: 'Voltmeter' },
    amp:    { de: 'Amperemeter', zh: '电流表', en: 'Ammeter' },
    graph:  { de: 'Stromstärke I über der Spannung U', zh: '电流 I 与电压 U 的关系', en: 'Current I against voltage U' },
    hint:   { de: 'Im 3D-Bild: Drehknopf am Netzgerät nach links oder rechts ziehen; ein Klick auf das Bauteil wechselt es aus.',
              zh: '在 3D 画面中：向左或向右拖动电源上的旋钮；点击元件可以更换元件。',
              en: 'In the 3D view: drag the knob on the power supply left or right; click the component to swap it.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.ohm = function (init) {
    const st = Object.assign({ comp: 'r100', U: 0, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.comp = Controls.segmented({ label: () => T(STR.comp), options: Object.keys(COMPS).map(k => ({ value: k, label: () => T(COMPS[k].name) })), value: st.comp, onChange: v => { st.comp = v; update(); } });
      ctl.comp.el.classList.add('is-many');
      ctl.U = Controls.slider({ label: () => T(STR.U), min: 0, max: 12, step: 1, value: st.U, format: v => `${N(v, 0)} V`, onChange: v => { st.U = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.comp.el, ctl.U.el), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!COMPS[st.comp]) st.comp = 'r100';
      st.U = Math.max(0, Math.min(12, Math.round(st.U)));
      const I = current(st.comp, st.U);
      st.res = { U: st.U, I, R: I > 0 ? st.U / I : null, P: st.U * I, shownU: Math.round(st.U * 100) / 100, shownI: Math.round(I * 10000) / 10 };
      draw();
      Object.keys(ctl).forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key)); });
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
      const x0 = 70, y0 = 50, w = 520, h = 190, uMax = 12, iMax = 250;
      const X = u => x0 + u / uMax * w, Y = i => y0 + h - i / iMax * h;
      txt(x0 + w / 2, 18, T(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let u = 0; u <= uMax; u += 1) { S('line', { x1: X(u), y1: y0, x2: X(u), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (u % 2 === 0) txt(X(u), y0 + h + 18, N(u, 0)); }
      for (let i = 0; i <= iMax; i += 50) { S('line', { x1: x0, y1: Y(i), x2: x0 + w, y2: Y(i), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(i) + 5, N(i, 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 'U / V', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'I / mA', { 'text-anchor': 'start' });
      const comps = Object.keys(COMPS).filter(k => st.records.some(p => p.comp === k));
      comps.forEach((k, idx) => {
        const c = COMPS[k].color, pts = st.records.filter(p => p.comp === k).sort((a, b) => a.U - b.U);
        if (pts.length > 1) S('polyline', { points: [{ U: 0, I: 0 }].concat(pts).map(p => `${X(p.U)},${Y(p.I)}`).join(' '), fill: 'none', stroke: c, 'stroke-width': 1.5, opacity: 0.5 }, svg);
        pts.forEach(p => S('circle', { cx: X(p.U), cy: Y(p.I), r: 5, fill: c }, svg));
        txt(x0 + 8, y0 + 26 + idx * 30, T(COMPS[k].name), { 'text-anchor': 'start', fill: c });
      });
      S('circle', { cx: X(r.shownU), cy: Y(r.shownI), r: 7, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);

      readout.textContent = `${T(STR.volt)}: U = ${N(r.shownU, 2)} V  ·  ${T(STR.amp)}: I = ${N(r.shownI, 1)} mA`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.comp), x => T(COMPS[x.comp].name));
        row('U', x => `${N(x.U, 2)} V`);
        row('I', x => `${N(x.I, 1)} mA`);
        row('R = U / I', x => x.I > 0 ? `${N(x.U / (x.I / 1000), 0)} Ω` : '–');
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      COMPS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      setU(u) {
        if (locked('U')) return;
        const v = Math.max(0, Math.min(12, Math.round(u)));
        if (v !== st.U) { st.U = v; update(); }
      },
      nextComp() {
        if (locked('comp')) return;
        const ks = Object.keys(COMPS);
        st.comp = ks[(ks.indexOf(st.comp) + 1) % ks.length];
        update();
      },
      record() {
        if (locked('record')) return;
        const rec = { comp: st.comp, U: st.res.shownU, I: st.res.shownI };
        st.records = st.records.filter(x => !(x.comp === rec.comp && x.U === rec.U)).concat(rec).slice(-24);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
