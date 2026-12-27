/* Mechanik – pulleys (Rollen und Flaschenzug). 50 g hook weights hang on a rope; a spring balance pulls the free end.
   setup 'fixed' : one fixed pulley (feste Rolle) – changes only the direction, F = G.
         'loose' : one movable pulley (lose Rolle), rope end pulled upwards – F = G/2.
         'block2': movable + fixed pulley – F = G/2, pulled downwards.
         'block4': block and tackle with 2 + 2 pulleys side by side – F = G/4.
   Pulleys and rope are ideal (no mass, no friction). Pulling the rope end by s lifts the load by h = s / n.
   This file holds the physics, the geometry (shared with the 3D view), the controls and the 2D view.

   apply(cfg) keys: setup, n (1…6 weights), s (cm pulled, 0…20), hide (bool: F shown as ?), records, locked (any of 'setup','n','s','record')
   state.res = { G, F, nS (supporting rope sections), h, range, dir ('up'|'down') } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const FP = 0.05 * 9.81;
  const SUPPORT = { fixed: 1, loose: 2, block2: 2, block4: 4 };

  /* ---------- geometry in world units (1 unit = 10 cm), shared with pulley3d ---------- */
  const R = 0.3;              // pulley radius
  const BAR_Y = 6.55;         // crossbar
  const FY = 6.0;             // centres of the fixed pulleys
  const LY0 = 3.5;            // centres of the movable pulleys at h = 0
  const HOOK0 = 3.05;         // load hook at h = 0
  const END_DOWN = 4.6;       // rope end (pulled down) at s = 0
  const END_UP = 4.3;         // rope end (pulled up) at s = 0
  const CM = 0.1;             // units per cm

  /** Pulleys, rope path and load position for a state. Rope path: list of points (x, y). */
  function geom(setup, s) {
    const nS = SUPPORT[setup], h = s / nS;
    const fixed = [], loose = [];
    let start, wraps, end, loadX;
    const LY = LY0 + h * CM;
    if (setup === 'fixed') {
      fixed.push({ x: 0.6, y: FY });
      loadX = 0.3;
      start = { x: 0.3, y: HOOK0 + 0.2 + h * CM };
      wraps = [{ p: fixed[0], top: true }];
      end = { x: 0.9, y: END_DOWN - s * CM };
    } else {
      loose.push({ x: 0, y: LY });
      start = { x: -0.3, y: BAR_Y };
      loadX = 0;
      if (setup === 'loose') {
        wraps = [{ p: loose[0], top: false }];
        end = { x: 0.3, y: END_UP + s * CM };
      } else if (setup === 'block2') {
        fixed.push({ x: 0.6, y: FY });
        wraps = [{ p: loose[0], top: false }, { p: fixed[0], top: true }];
        end = { x: 0.9, y: END_DOWN - s * CM };
      } else {
        fixed.push({ x: 0.6, y: FY }, { x: 1.8, y: FY });
        loose.push({ x: 1.2, y: LY });
        loadX = 0.6;
        wraps = [{ p: loose[0], top: false }, { p: fixed[0], top: true }, { p: loose[1], top: false }, { p: fixed[1], top: true }];
        end = { x: 2.1, y: END_DOWN - s * CM };
      }
    }
    // rope: vertical runs between the tangent points, half turns around each pulley
    const pts = [start];
    const segs = [];          // [i0, i1] index ranges of the straight runs
    let last = 0;
    wraps.forEach(w => {
      const c = w.p;
      pts.push({ x: c.x - R, y: c.y });
      segs.push([last, pts.length - 1]);
      for (let k = 1; k < 16; k++) {
        const a = Math.PI + (w.top ? -1 : 1) * (k / 16) * Math.PI;
        pts.push({ x: c.x + R * Math.cos(a), y: c.y + R * Math.sin(a) });
      }
      pts.push({ x: c.x + R, y: c.y });
      last = pts.length - 1;
    });
    pts.push(end);
    segs.push([last, pts.length - 1]);
    const carrying = setup === 'fixed' ? [0] : setup === 'loose' ? [0, 1] : setup === 'block2' ? [0, 1] : [0, 1, 2, 3];
    const hook = setup === 'fixed' ? HOOK0 + h * CM : LY - 0.45;
    return { nS, h, fixed, loose, pts, segs, carrying, end, load: { x: loadX, y: hook }, dir: setup === 'loose' ? 'up' : 'down' };
  }

  const STR = {
    setup:  { de: 'Aufbau', zh: '装置', en: 'Set-up' },
    fixed:  { de: 'feste Rolle', zh: '定滑轮', en: 'fixed pulley' },
    loose:  { de: 'lose Rolle', zh: '动滑轮', en: 'movable pulley' },
    block2: { de: 'lose + feste Rolle', zh: '动滑轮 + 定滑轮', en: 'movable + fixed' },
    block4: { de: 'Flaschenzug (4 Rollen)', zh: '滑轮组（4 个滑轮）', en: 'block and tackle (4)' },
    n:      { de: '50-g-Massestücke', zh: '50 g 钩码个数', en: '50 g weights' },
    s:      { de: 'Am Seil ziehen: Zugweg s', zh: '拉绳子：拉动距离 s', en: 'Pull the rope: distance s' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    load:   { de: 'Last', zh: '物重', en: 'Load' },
    force:  { de: 'Zugkraft', zh: '拉力', en: 'Pull' },
    lift:   { de: 'Hubhöhe', zh: '物体升高', en: 'Lift' },
    ropes:  { de: 'tragende Seilstücke', zh: '承重绳子段数', en: 'supporting sections' },
    up:     { de: 'nach oben', zh: '向上', en: 'upwards' },
    down:   { de: 'nach unten', zh: '向下', en: 'downwards' },
    pullFirst: { de: 'Zieh erst am Seil (s > 0), dann kannst du eintragen.', zh: '先拉动绳子（s > 0），再记录。', en: 'Pull the rope first (s > 0), then you can record.' },
    hint:   { de: 'Mit dem Regler „Zugweg s“ ziehst du am Seil. Die orangen Seilstücke tragen die Last.',
              zh: '用“拉动距离 s”滑块拉绳子。橙色的绳子段承担物重。',
              en: 'The slider "distance s" pulls the rope. The orange rope sections carry the load.' },
    setupName: { de: 'Aufbau', zh: '装置', en: 'Set-up' }
  };

  function compute(st) {
    const nS = SUPPORT[st.setup], G = st.n * FP, F = G / nS;
    return { G, F, nS, h: st.s / nS, range: F <= 1.0001 ? 1 : 5, dir: st.setup === 'loose' ? 'up' : 'down' };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.pulley = function (init) {
    const st = Object.assign({ setup: 'fixed', n: 2, s: 0, hide: false, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const fmtN = F => `${N(F, 2)} N`;
    const cm = x => `${N(x, 0)} cm`;
    const cm1 = x => `${N(x, x % 1 ? 1 : 0)} cm`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.setup = Controls.segmented({ label: () => T(STR.setup), options: Object.keys(SUPPORT).map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.setup, onChange: v => { st.setup = v; st.s = 0; update(); } });
      ctl.setup.el.classList.add('is-many');
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 6, value: st.n, onChange: v => { st.n = v; update(); } });
      ctl.s = Controls.slider({ label: () => T(STR.s), min: 0, max: 20, step: 1, value: st.s, format: cm, onChange: v => { st.s = v; update(); } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.setup.el, ctl.n.el, ctl.s.el), status, readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.n = Math.max(1, Math.min(6, Math.round(st.n)));
      st.s = Math.max(0, Math.min(20, Math.round(st.s)));
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      recBtn.disabled = locked('record') || st.s === 0;
      recBtn.title = st.s === 0 ? T(STR.pullFirst) : '';
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg); t.textContent = s; return t; };

    function draw() {
      svg.innerHTML = '';
      const r = st.res, g = geom(st.setup, st.s);
      // units → px: x 100 px per unit, y 40 px per unit. The pulleys are drawn as true circles (radius R·100 px),
      // so the rope runs are rebuilt here in px rather than taken from the 3D path.
      const X = x => 230 + x * 100, Y = y => 310 - y * 40, RP = R * 100;
      S('rect', { x: X(-0.6), y: Y(BAR_Y) - 8, width: 3.0 * 100, height: 8, fill: '#5b6470' }, svg);
      const wraps = [];
      const order = st.setup === 'fixed' ? [['f', 0]] : st.setup === 'loose' ? [['l', 0]] : st.setup === 'block2' ? [['l', 0], ['f', 0]] : [['l', 0], ['f', 0], ['l', 1], ['f', 1]];
      order.forEach(([t, i]) => wraps.push({ p: t === 'f' ? g.fixed[i] : g.loose[i], top: t === 'f' }));
      let prev = { x: X(g.pts[0].x), y: Y(g.pts[0].y) };
      const runs = [];
      wraps.forEach(w => {
        const cx = X(w.p.x), cy = Y(w.p.y);
        runs.push([prev, { x: cx - RP, y: cy }]);
        const d = [];
        for (let k = 0; k <= 24; k++) { const a = Math.PI - (k / 24) * Math.PI; d.push(`${cx + RP * Math.cos(a)},${cy + (w.top ? -1 : 1) * RP * Math.sin(a)}`); }
        S('polyline', { points: d.join(' '), fill: 'none', stroke: '#8a7a5a', 'stroke-width': 2.5 }, svg);
        prev = { x: cx + RP, y: cy };
      });
      runs.push([prev, { x: X(g.end.x), y: Y(g.end.y) }]);
      runs.forEach(([p0, p1], i) => {
        const on = g.carrying.includes(i);
        S('line', { x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y, stroke: on ? '#e07a10' : '#8a7a5a', 'stroke-width': on ? 4 : 2.5 }, svg);
        if (on) txt(p0.x - 12, (p0.y + p1.y) / 2 + 5, String(g.carrying.indexOf(i) + 1), { fill: '#e07a10', class: 'ray-medium' });
      });
      // pulley wheels: red = fixed, blue = movable
      g.fixed.forEach(p => {
        S('line', { x1: X(p.x), y1: Y(p.y), x2: X(p.x), y2: Y(BAR_Y), stroke: '#5b6470', 'stroke-width': 3 }, svg);
        S('circle', { cx: X(p.x), cy: Y(p.y), r: RP - 4, fill: 'rgba(192,57,43,.18)', stroke: '#c0392b', 'stroke-width': 2 }, svg);
        S('circle', { cx: X(p.x), cy: Y(p.y), r: 4, fill: '#7a2318' }, svg);
      });
      g.loose.forEach(p => {
        S('circle', { cx: X(p.x), cy: Y(p.y), r: RP - 4, fill: 'rgba(31,95,214,.18)', stroke: '#1f5fd6', 'stroke-width': 2 }, svg);
        S('circle', { cx: X(p.x), cy: Y(p.y), r: 4, fill: '#12407f' }, svg);
      });
      // movable block and load
      if (g.loose.length) {
        const x0 = X(g.loose[0].x), x1 = X(g.loose[g.loose.length - 1].x);
        S('line', { x1: x0, y1: Y(g.loose[0].y), x2: x0, y2: Y(g.load.y), stroke: '#555', 'stroke-width': 2.5 }, svg);
        if (g.loose.length > 1) {
          S('line', { x1: x1, y1: Y(g.loose[1].y), x2: x1, y2: Y(g.load.y), stroke: '#555', 'stroke-width': 2.5 }, svg);
          S('line', { x1: x0, y1: Y(g.load.y), x2: x1, y2: Y(g.load.y), stroke: '#555', 'stroke-width': 3 }, svg);
        }
      }
      const lx = X(g.load.x), ly = Y(g.load.y);
      for (let i = 0; i < st.n; i++) S('rect', { x: lx - 12, y: ly + 4 + i * 13, width: 24, height: 11, rx: 2, fill: '#c9a04a', stroke: '#8a6a2a' }, svg);
      S('line', { x1: lx - 44, y1: ly + 4, x2: lx - 44, y2: ly + 4 + st.n * 13, stroke: 'var(--text)', 'stroke-width': 1 }, svg);
      txt(lx - 50, ly + 10 + st.n * 6.5, `G = ${fmtN(r.G)}`, { 'text-anchor': 'end' });
      // start marker of the load (h = 0) and lift h
      const g0 = geom(st.setup, 0);
      if (st.s > 0) {
        S('line', { x1: lx + 18, y1: Y(g0.load.y), x2: lx + 40, y2: Y(g0.load.y), stroke: 'var(--muted)', 'stroke-dasharray': '4 3' }, svg);
        txt(lx + 46, (Y(g0.load.y) + ly) / 2 + 5, `h = ${cm1(r.h)}`, { 'text-anchor': 'start' });
      }
      // hand: spring balance and pull arrow beside it
      const ex = X(g.end.x), ey = Y(g.end.y), d = g.dir === 'up' ? -1 : 1;
      S('rect', { x: ex - 6, y: d > 0 ? ey : ey - 52, width: 12, height: 52, rx: 4, fill: '#2c6fbb', opacity: 0.85 }, svg);
      const a0 = ey + d * 6, a1 = ey + d * 46;
      S('line', { x1: ex + 18, y1: a0, x2: ex + 18, y2: a1 - d * 8, stroke: '#1a9a4a', 'stroke-width': 3 }, svg);
      S('path', { d: `M${ex + 12},${a1 - d * 10} L${ex + 24},${a1 - d * 10} L${ex + 18},${a1} Z`, fill: '#1a9a4a' }, svg);
      const fT = txt(ex + 30, (a0 + a1) / 2, `F = ${st.hide ? '?' : fmtN(r.F)}`, { 'text-anchor': 'start', fill: '#1a9a4a' });
      // next line one real line height lower (the font is larger on phones)
      if (st.s > 0) txt(ex + 30, (a0 + a1) / 2 + Math.max(20, fT.getBBox().height * 0.95), `s = ${cm(st.s)}`, { 'text-anchor': 'start' });
      // right-hand summary
      txt(630, 70, `n = ${r.nS}`, { 'text-anchor': 'end', fill: '#e07a10', class: 'ray-medium' });
      if (!st.hide) {
        txt(630, 94, `F = G / ${r.nS}`, { 'text-anchor': 'end' });
        txt(630, 118, `h = s / ${r.nS}`, { 'text-anchor': 'end' });
      }

      status.textContent = '';
      readout.textContent = `${T(STR.load)} G = ${fmtN(r.G)}  ·  ${T(STR.force)} F = ${st.hide ? '?' : fmtN(r.F)} (${T(r.dir === 'up' ? STR.up : STR.down)})  ·  s = ${cm(st.s)}, h = ${cm1(r.h)}`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { text: h }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.setupName), x => T(STR[x.setup]));
        row('G', x => fmtN(x.G)); row('F', x => fmtN(x.F)); row('s', x => cm(x.s)); row('h', x => cm1(x.h));
        row('F · s', x => `${N(x.F * x.s, 1)} N·cm`); row('G · h', x => `${N(x.G * x.h, 1)} N·cm`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      geom, R, BAR_Y, FY, SUPPORT, FP,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) { Object.assign(st, cfg); if (cfg.records) st.records = cfg.records.slice(); if (!cfg.locked) st.locked = []; st.hide = !!cfg.hide; update(true); },
      /** 3D: pull the rope end to s (cm). */
      pullTo(s) { if (locked('s')) return; const v = Math.max(0, Math.min(20, Math.round(s))); if (v !== st.s) { st.s = v; update(); } },
      record() {
        if (locked('record') || st.s === 0) return;
        const r = st.res;
        const rec = { setup: st.setup, G: r.G, F: r.F, s: st.s, h: r.h };
        st.records = st.records.filter(x => !(x.setup === rec.setup && x.s === rec.s && Math.abs(x.G - rec.G) < 1e-9)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
