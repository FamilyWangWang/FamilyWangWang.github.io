/* Mechanik – pressure in liquids (Schweredruck). A glass tank with a liquid; a pressure probe (a funnel closed by a
   rubber membrane) on a tube is lowered to the depth h (cm below the surface, measured at the membrane) and can face
   down, sideways or up. The tube leads to a U-tube manometer filled with coloured water: the pressure pushes its
   columns apart by Δh = p / (ρ_water · g). Model: p = ρ · g · h (air pressure on the surface not counted, the
   membrane's own stiffness neglected), so Δh = h · ρ / ρ_water.
   This file holds the physics, the controls and the 2D view (p–h graph); sims/liqpress3d.js renders 3D.

   apply(cfg) keys: liq ('water'|'salt'|'spirit'), h (cm, 0…20), dir ('down'|'side'|'up'), records,
                    locked (any of 'liq','h','dir','record')
   state.res = { rho (g/cm³), p (Pa), dh (cm, shown to 0.1 cm), pShown (hPa from Δh) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81;
  const LIQS = {
    water:  { rho: 1.0, color: '#6ab6ea', name: { de: 'Wasser', zh: '水', en: 'water' } },
    salt:   { rho: 1.2, color: '#4fa79b', name: { de: 'Salzwasser', zh: '盐水', en: 'salt water' } },
    spirit: { rho: 0.8, color: '#9b8fd6', name: { de: 'Spiritus', zh: '酒精', en: 'spirit' } }
  };
  const DIRS = ['down', 'side', 'up'];

  const STR = {
    liq:    { de: 'Flüssigkeit in der Wanne', zh: '水槽中的液体', en: 'Liquid in the tank' },
    h:      { de: 'Tiefe h der Membran', zh: '橡皮膜的深度 h', en: 'Depth h of the membrane' },
    dir:    { de: 'Öffnung der Drucksonde zeigt', zh: '探头开口朝向', en: 'The probe opening faces' },
    down:   { de: 'nach unten', zh: '向下', en: 'down' },
    side:   { de: 'zur Seite', zh: '侧面', en: 'sideways' },
    up:     { de: 'nach oben', zh: '向上', en: 'up' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    liqS:   { de: 'Flüssigkeit', zh: '液体', en: 'Liquid' },
    dirS:   { de: 'Öffnung', zh: '开口朝向', en: 'Opening' },
    mano:   { de: 'U-Rohr', zh: 'U 形管', en: 'U-tube' },
    graph:  { de: 'Druck p über der Tiefe h', zh: '压强 p 与深度 h 的关系', en: 'Pressure p against depth h' },
    hint:   { de: 'Im 3D-Bild: Drucksonde nach oben oder unten ziehen; ein Klick auf die Sonde dreht ihre Öffnung. Das U-Rohr ist mit gefärbtem Wasser gefüllt.',
              zh: '在 3D 画面中：上下拖动压强计探头；点击探头可以改变开口的朝向。U 形管里装的是染了色的水。',
              en: 'In the 3D view: drag the probe up or down; a click on the probe turns its opening. The U-tube is filled with coloured water.' }
  };
  const COLORS = { water: '#1f5fd6', salt: '#1a9a4a', spirit: '#7a3fb0' };

  function compute(st) {
    const rho = LIQS[st.liq].rho;
    const p = rho * 1000 * g * st.h / 100;              // Pa
    const dh = Math.round(st.h * rho * 10) / 10;        // cm on the U-tube, read to 1 mm
    return { rho, p, dh, pShown: 1000 * g * dh / 100 / 100 };   // hPa
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.liqpress = function (init) {
    const st = Object.assign({ liq: 'water', h: 5, dir: 'down', records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.liq = Controls.segmented({ label: () => T(STR.liq), options: Object.keys(LIQS).map(k => ({ value: k, label: () => T(LIQS[k].name) })),
        value: st.liq, onChange: v => { st.liq = v; update(); } });
      ctl.h = Controls.slider({ label: () => T(STR.h), min: 0, max: 20, step: 1, value: st.h, format: v => `${N(v, 0)} cm`, onChange: v => { st.h = v; update(); } });
      ctl.dir = Controls.segmented({ label: () => T(STR.dir), options: DIRS.map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.dir, onChange: v => { st.dir = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.liq.el, ctl.h.el, ctl.dir.el), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!LIQS[st.liq]) st.liq = 'water';
      if (!DIRS.includes(st.dir)) st.dir = 'down';
      st.h = Math.max(0, Math.min(20, Math.round(st.h)));
      st.res = compute(st);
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
      const x0 = 70, y0 = 50, w = 520, h = 190, hMax = 20, pMax = 25;
      const X = d => x0 + d / hMax * w, Y = p => y0 + h - p / pMax * h;
      txt(x0 + w / 2, 18, T(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let d = 0; d <= hMax; d += 2) { S('line', { x1: X(d), y1: y0, x2: X(d), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (d % 4 === 0) txt(X(d), y0 + h + 18, N(d, 0)); }
      for (let p = 0; p <= pMax; p += 5) { S('line', { x1: x0, y1: Y(p), x2: x0 + w, y2: Y(p), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(p) + 5, N(p, 0), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 'h / cm', { 'text-anchor': 'end' });
      txt(x0 + 4, y0 - 8, 'p / hPa', { 'text-anchor': 'start' });
      const liqs = Object.keys(LIQS).filter(l => st.records.some(p => p.liq === l));
      liqs.forEach((l, i) => {
        const c = COLORS[l], slope = LIQS[l].rho * 1000 * g / 100 / 100;   // hPa per cm
        S('line', { x1: X(0), y1: Y(0), x2: X(hMax), y2: Y(slope * hMax), stroke: c, 'stroke-width': 2, opacity: 0.45 }, svg);
        st.records.filter(p => p.liq === l).forEach(p => {
          const pp = 1000 * g * p.dh / 100 / 100;
          const cx = X(p.h), cy = Y(pp);
          if (p.dir === 'down') S('circle', { cx, cy, r: 5, fill: c }, svg);
          else if (p.dir === 'up') S('path', { d: `M${cx},${cy - 6} L${cx + 6},${cy + 5} L${cx - 6},${cy + 5} Z`, fill: c }, svg);
          else S('rect', { x: cx - 5, y: cy - 5, width: 10, height: 10, fill: c }, svg);
        });
        txt(x0 + w - 10, y0 + h - 12 - (liqs.length - 1 - i) * 26, T(LIQS[l].name), { 'text-anchor': 'end', fill: c });   // legend, bottom right
      });
      S('circle', { cx: X(st.h), cy: Y(r.pShown), r: 7, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);

      readout.textContent = `${T(STR.mano)}: Δh = ${N(r.dh, 1)} cm  →  p = ${N(r.pShown, 2)} hPa  ·  h = ${N(st.h, 0)} cm`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.liqS), x => T(LIQS[x.liq].name));
        row('h', x => `${N(x.h, 0)} cm`);
        row(T(STR.dirS), x => T(STR[x.dir]));
        row('Δh', x => `${N(x.dh, 1)} cm`);
        row('p', x => `${N(1000 * g * x.dh / 10000, 2)} hPa`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      LIQS, DIRS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      hTo(h) {
        if (locked('h')) return;
        const v = Math.max(0, Math.min(20, Math.round(h)));
        if (v !== st.h) { st.h = v; update(); }
      },
      turn() {
        if (locked('dir')) return;
        st.dir = DIRS[(DIRS.indexOf(st.dir) + 1) % 3];
        update();
      },
      record() {
        if (locked('record')) return;
        const rec = { liq: st.liq, h: st.h, dir: st.dir, dh: st.res.dh };
        st.records = st.records.filter(x => !(x.liq === rec.liq && x.h === rec.h && x.dir === rec.dir)).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
