/* Mechanik – buoyancy (Auftrieb). A cylinder hangs on a spring balance above a beaker; a lab jack raises the beaker so
   the cylinder dips into the liquid by d (cm, depth of its bottom below the surface).
   Bodies (all 8 cm high): aluminium 100 cm³ (270 g), iron 100 cm³ (790 g), aluminium 200 cm³ (540 g), wood 100 cm³ (60 g).
   Liquids: water 1.00, salt water 1.20, spirit 0.80 g/cm³. F_A = ρ_liquid · V_under · g; the balance shows F = G − F_A.
   A body lighter than the liquid it displaces floats: once F_A would exceed G it rises with the liquid (thread slack),
   with d_float = m / (ρ · A) under the surface, and the balance shows 0.
   This file holds the physics, the controls and the 2D view (F_A against d); sims/buoy3d.js renders 3D.

   apply(cfg) keys: body ('alu'|'iron'|'alu2'|'wood'), liq ('water'|'salt'|'spirit'), d (cm, 0…10), records,
                    locked (any of 'body','liq','d','record')
   state.res = { G, FA, F (N, balance), Vsub (cm³), dEff (cm, how deep the body really is), floats (bool),
                 range (5|10 N), H (8 cm), A (cm²), rise (cm the jack lifts the body when floating) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81;
  const H = 8;           // cm, height of every body
  const BODIES = {
    alu:  { V: 100, m: 270, color: '#8a96a3', name: { de: 'Aluminium 100 cm³', zh: '铝块 100 cm³', en: 'aluminium 100 cm³' } },
    iron: { V: 100, m: 790, color: '#3c4650', name: { de: 'Eisen 100 cm³', zh: '铁块 100 cm³', en: 'iron 100 cm³' } },
    alu2: { V: 200, m: 540, color: '#a7b2bd', name: { de: 'Aluminium 200 cm³', zh: '铝块 200 cm³', en: 'aluminium 200 cm³' } },
    wood: { V: 100, m: 60,  color: '#b07a3e', name: { de: 'Holz 100 cm³', zh: '木块 100 cm³', en: 'wood 100 cm³' } }
  };
  const LIQS = {
    water:  { rho: 1.0, color: '#6ab6ea', name: { de: 'Wasser', zh: '水', en: 'water' } },
    salt:   { rho: 1.2, color: '#7fc9c0', name: { de: 'Salzwasser', zh: '盐水', en: 'salt water' } },
    spirit: { rho: 0.8, color: '#d9d4f2', name: { de: 'Spiritus', zh: '酒精', en: 'spirit' } }
  };
  const COLORS = ['#1f5fd6', '#e07a10', '#1a9a4a', '#7a3fb0', '#c0392b', '#127c8a'];

  const STR = {
    body:   { de: 'Körper (alle 8 cm hoch)', zh: '物体（高都是 8 cm）', en: 'Body (all 8 cm high)' },
    liq:    { de: 'Flüssigkeit', zh: '液体', en: 'Liquid' },
    d:      { de: 'Eintauchtiefe d', zh: '浸入深度 d', en: 'Depth d' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    meter:  { de: 'Kraftmesser', zh: '弹簧测力计', en: 'Spring balance' },
    floats: { de: 'Der Körper schwimmt – der Faden hängt locker.', zh: '物体漂浮着——细线松了。', en: 'The body floats – the thread is slack.' },
    graph:  { de: 'Auftriebskraft über der Eintauchtiefe d', zh: '浮力与浸入深度 d 的关系', en: 'Buoyant force against depth d' },
    under:  { de: 'ganz eingetaucht', zh: '完全浸没', en: 'fully under' },
    hint:   { de: 'Im 3D-Bild: Becherglas (oder Hebebühne) nach oben oder unten ziehen. Das Becherglas hat eine ml-Skala.',
              zh: '在 3D 画面中：上下拖动烧杯（或升降台）。烧杯上有毫升刻度。',
              en: 'In the 3D view: drag the beaker (or the lab jack) up or down. The beaker has a ml scale.' }
  };

  function compute(st) {
    const b = BODIES[st.body], rho = LIQS[st.liq].rho;
    const A = b.V / H, G = b.m / 1000 * g;
    const dFloat = b.m / (rho * A);                // depth at which F_A = G
    const floats = dFloat < H && st.d >= dFloat;
    const dEff = floats ? dFloat : Math.min(st.d, H);
    const Vsub = A * dEff;
    const FA = rho * Vsub / 1000 * g;
    const F = Math.max(0, G - FA);
    return { G, FA, F, Vsub, dEff, floats, A, H, range: G > 4.9 ? 10 : 5, rise: floats ? st.d - dFloat : 0, dFloat };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.buoy = function (init) {
    const st = Object.assign({ body: 'alu', liq: 'water', d: 0, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.body = Controls.segmented({ label: () => T(STR.body), options: Object.keys(BODIES).map(k => ({ value: k, label: () => T(BODIES[k].name) })),
        value: st.body, onChange: v => { st.body = v; update(); } });
      ctl.body.el.classList.add('is-many');
      ctl.liq = Controls.segmented({ label: () => T(STR.liq), options: Object.keys(LIQS).map(k => ({ value: k, label: () => T(LIQS[k].name) })),
        value: st.liq, onChange: v => { st.liq = v; update(); } });
      ctl.d = Controls.slider({ label: () => T(STR.d), min: 0, max: 10, step: 0.5, value: st.d, format: v => `${N(v, 1)} cm`, onChange: v => { st.d = v; update(); } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.body.el, ctl.liq.el, ctl.d.el), status, readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!BODIES[st.body]) st.body = 'alu';
      if (!LIQS[st.liq]) st.liq = 'water';
      st.d = Math.max(0, Math.min(10, Math.round(st.d * 2) / 2));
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
    const shownF = F => Math.round(F * 100) / 100;

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      const x0 = 70, y0 = 50, w = 520, h = 190, dMax = 10, fMax = 2.5;
      const X = d => x0 + d / dMax * w, Y = f => y0 + h - f / fMax * h;
      txt(x0 + w / 2, 18, T(STR.graph));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let d = 0; d <= dMax; d += 1) { S('line', { x1: X(d), y1: y0, x2: X(d), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (d % 2 === 0) txt(X(d), y0 + h + 18, N(d, 0)); }
      for (let f = 0; f <= fMax + 1e-9; f += 0.5) { S('line', { x1: x0, y1: Y(f), x2: x0 + w, y2: Y(f), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(f) + 5, N(f, 1), { 'text-anchor': 'end' }); }
      txt(x0 + w, y0 + h + 36, 'd / cm', { 'text-anchor': 'end' });
      const yl = txt(x0 + 4, y0 - 8, 'F', { 'text-anchor': 'start' });
      S('tspan', { 'baseline-shift': 'sub', 'font-size': '75%' }, yl).textContent = 'A';
      S('tspan', {}, yl).textContent = ' / N';
      // shaded "fully under" zone
      S('rect', { x: X(H), y: y0, width: X(dMax) - X(H), height: h, fill: 'var(--line)', opacity: 0.25 }, svg);
      txt((X(H) + X(dMax)) / 2, y0 + 16, T(STR.under));
      const keys = [...new Set(st.records.map(p => p.body + '|' + p.liq))];
      keys.forEach((k, i) => {
        const c = COLORS[i % COLORS.length];
        const [body, liq] = k.split('|');
        // model curve for this body and liquid, only up to the largest recorded depth (does not give away what comes next)
        const pts = [], dEnd = Math.max(...st.records.filter(p => p.body === body && p.liq === liq).map(p => p.d));
        for (let d = 0; d <= dEnd + 1e-9; d += 0.25) pts.push(`${X(d)},${Y(compute({ body, liq, d }).FA)}`);
        S('polyline', { points: pts.join(' '), fill: 'none', stroke: c, 'stroke-width': 2, opacity: 0.45 }, svg);
        st.records.filter(p => p.body === body && p.liq === liq).forEach(p => S('circle', { cx: X(p.d), cy: Y(p.G - p.F), r: 5, fill: c }, svg));
        txt(x0 + 8, y0 + 28 + i * 26, `${T(BODIES[body].name)} · ${T(LIQS[liq].name)}`, { 'text-anchor': 'start', fill: c });
      });
      // current state
      S('circle', { cx: X(st.d), cy: Y(shownF(r.G) - shownF(r.F)), r: 6, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);

      status.textContent = r.floats ? T(STR.floats) : '';
      status.classList.toggle('is-good', r.floats);
      readout.textContent = `${T(STR.meter)}: F = ${N(shownF(r.F), 2)} N  ·  d = ${N(st.d, 1)} cm  ·  ${T(LIQS[st.liq].name)} ρ = ${N(LIQS[st.liq].rho, 2)} g/cm³`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.body).replace(/ \(.*|（.*/, ''), x => T(BODIES[x.body].name));
        row(T(STR.liq), x => T(LIQS[x.liq].name));
        row('d', x => `${N(x.d, 1)} cm`);
        row('G (d = 0)', x => `${N(x.G, 2)} N`);
        row('F', x => `${N(x.F, 2)} N`);
        row('F<sub>A</sub> = G − F', x => `${N(x.G - x.F, 2)} N`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      BODIES, LIQS, H,
      compute: cfg => compute(Object.assign({}, st, cfg)),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      /** 3D: set the depth from a drag. */
      dTo(d) {
        if (locked('d')) return;
        const v = Math.max(0, Math.min(10, Math.round(d * 2) / 2));
        if (v !== st.d) { st.d = v; update(); }
      },
      record() {
        if (locked('record')) return;
        const r = st.res;
        const rec = { body: st.body, liq: st.liq, d: st.d, G: shownF(r.G), F: shownF(r.F) };
        st.records = st.records.filter(x => !(x.body === rec.body && x.liq === rec.liq && x.d === rec.d)).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
