/* Mechanik – inclined plane (schiefe Ebene). A cart with smooth wheels (friction neglected) is pulled up a board
   with a spring balance held parallel to the board. Between the marks A and B the path is l = 50 cm long; the stand
   lifts B by h above A. Pulling force F = G · h / l (Hangabtriebskraft), normal force F_N = G · √(1 − (h/l)²).
   This file holds the physics, the controls and the 2D view; sims/incline3d.js renders the same state in 3D.

   apply(cfg) keys: m (g, 100…500, cart + slotted weights), h (cm, 5…30), s (cm pulled from A, 0…50),
                    parts (bool, show the force components), hide (bool: F shown as ?), records, locked (any of 'm','h','s','parts','record')
   state.res = { G, FH, FN, F, sin, cos, alpha (deg), range, lift (height gained at s) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const L = 50;          // cm between A and B
  const g = 9.81;

  const STR = {
    m:      { de: 'Masse des Wagens (mit Auflegemassen)', zh: '小车质量（含配重）', en: 'Mass of the cart (with weights)' },
    h:      { de: 'Höhe h von B über A', zh: 'B 比 A 高出的高度 h', en: 'Height h of B above A' },
    s:      { de: 'Wagen hochziehen: Weg s ab A', zh: '拉动小车：从 A 起的路程 s', en: 'Pull the cart: distance s from A' },
    parts:  { de: 'Kraftzerlegung zeigen', zh: '显示力的分解', en: 'Show force components' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle (l = 50 cm)', zh: '测量记录（l = 50 cm）', en: 'Readings (l = 50 cm)' },
    weight: { de: 'Gewichtskraft', zh: '重力', en: 'Weight' },
    pull:   { de: 'Zugkraft', zh: '拉力', en: 'Pull' },
    fh:     { de: 'Hangabtriebskraft', zh: '下滑分力', en: 'Downhill force' },
    fn:     { de: 'Normalkraft', zh: '垂直分力（压力）', en: 'Normal force' },
    hint:   { de: 'Die Zugkraft wirkt parallel zum Brett. Der Wagen rollt fast ohne Reibung. l ist der Weg von A nach B, h der Höhenunterschied.',
              zh: '拉力与木板平行。小车几乎没有摩擦。l 是从 A 到 B 的路程，h 是两点的高度差。',
              en: 'The pull acts parallel to the board. The cart rolls almost without friction. l is the path from A to B, h the difference in height.' }
  };

  function compute(st) {
    const G = st.m / 1000 * g, sin = st.h / L, cos = Math.sqrt(1 - sin * sin);
    const FH = G * sin, FN = G * cos;
    return { G, FH, FN, F: FH, sin, cos, alpha: Math.asin(sin) * 180 / Math.PI, range: FH <= 1.0001 ? 1 : 5, lift: st.s * sin };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.incline = function (init) {
    const st = Object.assign({ m: 200, h: 25, s: 0, parts: false, hide: false, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const fmtN = F => `${N(F, 2)} N`;
    const cm = x => `${N(x, 0)} cm`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 392', role: 'img', class: 'ray-svg lens-svg incl-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.m = Controls.slider({ label: () => T(STR.m), min: 100, max: 500, step: 100, value: st.m, format: x => `${N(x, 0)} g`, onChange: v => { st.m = v; update(); } });
      ctl.h = Controls.slider({ label: () => T(STR.h), min: 5, max: 30, step: 5, value: st.h, format: cm, onChange: v => { st.h = v; update(); } });
      ctl.s = Controls.slider({ label: () => T(STR.s), min: 0, max: 50, step: 1, value: st.s, format: cm, onChange: v => { st.s = v; update(); } });
      ctl.parts = Controls.toggle({ label: () => T(STR.parts), value: st.parts, onChange: v => { st.parts = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.m.el, ctl.h.el, ctl.s.el, ctl.parts.el), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.m = Math.max(100, Math.min(500, Math.round(st.m / 100) * 100));
      st.h = Math.max(5, Math.min(30, Math.round(st.h / 5) * 5));
      st.s = Math.max(0, Math.min(L, Math.round(st.s)));
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    // text; "F_H" is drawn with a subscript H
    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      s.split(/(_[A-Z])/).forEach(part => {
        if (/^_[A-Z]$/.test(part)) S('tspan', { 'baseline-shift': 'sub', 'font-size': '75%' }, t).textContent = part[1];
        else if (part) t.appendChild(document.createTextNode(part));
      });
      return t;
    };
    function arrow(x0, y0, x1, y1, color, dashed) {
      const len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 3) return;
      const ux = (x1 - x0) / len, uy = (y1 - y0) / len, hx = x1 - ux * 10, hy = y1 - uy * 10;
      S('line', Object.assign({ x1: x0, y1: y0, x2: hx, y2: hy, stroke: color, 'stroke-width': 3 }, dashed ? { 'stroke-dasharray': '6 4' } : {}), svg);
      S('path', { d: `M${x1},${y1} L${hx - uy * 5},${hy + ux * 5} L${hx + uy * 5},${hy - ux * 5} Z`, fill: color }, svg);
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      // board from the hinge (d = 0) to d = 68 cm, PX px per cm; A at d = 10, B at d = 60
      const PX = 5.8, H0 = { x: 44, y: 290 };   // leaves room for the cart at the top (h = 30, s = 50) and a long G arrow below
      const ux = r.cos, uy = -r.sin;                 // along the board (SVG y points down)
      const nx = -r.sin, ny = -r.cos;                // normal, away from the board
      const P = (d, up = 0) => ({ x: H0.x + d * PX * ux + up * nx, y: H0.y + d * PX * uy + up * ny });
      S('line', { x1: 10, y1: H0.y + 6, x2: 470, y2: H0.y + 6, stroke: 'var(--muted)', 'stroke-width': 1 }, svg);
      const b0 = P(0), b1 = P(68), b1d = P(68, -7), b0d = P(0, -7);
      S('polygon', { points: `${b0.x},${b0.y} ${b1.x},${b1.y} ${b1d.x},${b1d.y} ${b0d.x},${b0d.y}`, fill: '#c9a878', stroke: '#8a6440' }, svg);
      const A = P(10), B = P(60);
      // height triangle
      S('line', { x1: A.x, y1: A.y, x2: B.x, y2: A.y, stroke: 'var(--muted)', 'stroke-dasharray': '5 4' }, svg);
      S('line', { x1: B.x, y1: A.y, x2: B.x, y2: B.y, stroke: '#7a3fb0', 'stroke-width': 2 }, svg);
      // h label low at the right of the h line: F (from the cart near B) always points up and away from there
      const hLab = txt(B.x + 8, A.y - 8, `h = ${cm(st.h)}`, { 'text-anchor': 'start', fill: '#7a3fb0' });
      const ptLabs = [];
      [[A, 'A'], [B, 'B']].forEach(([p, s]) => {
        S('circle', { cx: p.x, cy: p.y, r: 4, fill: 'var(--text)' }, svg);
        const q = { x: p.x - 20 * nx + 8 * ux, y: p.y - 20 * ny + 8 * uy };
        ptLabs.push(txt(q.x + 4, q.y + 10, s, { class: 'ray-medium' }));
      });
      // l along the board (below it), on the half of the board away from the cart and its G arrow
      const lm = P(10 + st.s < 35 ? 47 : 22, -24);
      // only the letter: l = 50 cm stands in the summary, the table title and the readout
      txt(lm.x, lm.y + 5, 'l', { transform: `rotate(${-r.alpha} ${lm.x} ${lm.y})` });
      // angle
      const ar = 40, aP = P(0);
      S('path', { d: `M${aP.x + ar},${aP.y} A${ar},${ar} 0 0 0 ${aP.x + ar * ux},${aP.y + ar * uy}`, fill: 'none', stroke: 'var(--muted)' }, svg);
      // the corner at the hinge is too tight for the value: the arc only gets the letter (if the wedge is wide enough),
      // the value stands in the summary on the right
      if (r.alpha >= 20) txt(aP.x + ar + 8, aP.y - 2, 'α', { 'text-anchor': 'start' });
      // cart (10 cm long), centre at d = 10 + s
      const dc = 10 + st.s;
      const cc = P(dc, 16);
      const corner = (dd, up) => P(dc + dd, up);
      const c1 = corner(-5, 6), c2 = corner(5, 6), c3 = corner(5, 24), c4 = corner(-5, 24);
      S('polygon', { points: [c1, c2, c3, c4].map(p => `${p.x},${p.y}`).join(' '), fill: '#3b6ea8', stroke: '#1e3f66' }, svg);
      [-3, 3].forEach(dd => { const w = corner(dd, 3); S('circle', { cx: w.x, cy: w.y, r: 4, fill: '#222' }, svg); });
      // forces at the centre of the cart: G and F on the SAME scale (22 px per N), so F < G is visible;
      // the picture is 392 high so that even G = 4.9 N (500 g) fits below the cart
      const k = 22;
      arrow(cc.x, cc.y, cc.x, cc.y + r.G * k, '#c0392b');
      const gLab = txt(cc.x - 8, cc.y + r.G * k + 2, 'G', { 'text-anchor': 'end', fill: '#c0392b', class: 'ray-medium' });
      const hook = P(dc + 5, 15);
      const Fk = st.hide ? 30 : r.F * k;      // hidden: arrow of fixed length, only the direction
      arrow(hook.x, hook.y, hook.x + ux * Fk, hook.y + uy * Fk, '#1a9a4a');
      const fLab = txt(hook.x + ux * Fk + 6, Math.max(24, hook.y + uy * Fk - 8), st.hide ? 'F = ?' : 'F', { 'text-anchor': 'start', fill: '#1a9a4a', class: 'ray-medium' });
      const sketchLabs = [];
      if (st.parts && !st.hide) {
        // force components in a separate sketch on the right (G drawn 88 px long), below the summary lines
        const O = { x: 552, y: 190 }, kk = 88 / r.G;
        S('line', { x1: O.x - ux * 44, y1: O.y - uy * 44, x2: O.x + ux * 44, y2: O.y + uy * 44, stroke: '#c9a878', 'stroke-width': 4 }, svg);
        const gx = O.x, gy = O.y + r.G * kk;
        const hx = O.x - ux * r.FH * kk, hy = O.y - uy * r.FH * kk;
        const nX = O.x - nx * r.FN * kk, nY = O.y - ny * r.FN * kk;
        S('line', { x1: hx, y1: hy, x2: gx, y2: gy, stroke: 'var(--muted)', 'stroke-dasharray': '3 3' }, svg);
        S('line', { x1: nX, y1: nY, x2: gx, y2: gy, stroke: 'var(--muted)', 'stroke-dasharray': '3 3' }, svg);
        arrow(O.x, O.y, gx, gy, '#c0392b');
        arrow(O.x, O.y, hx, hy, '#e07a10');
        arrow(O.x, O.y, nX, nY, '#1f5fd6');
        S('circle', { cx: O.x, cy: O.y, r: 4, fill: 'var(--text)' }, svg);
        sketchLabs.push(txt(gx - 6, gy + 2, 'G', { 'text-anchor': 'end', fill: '#c0392b', class: 'ray-medium' }));
        sketchLabs.push(txt(hx - 6, hy + 4, 'F_H', { 'text-anchor': 'end', fill: '#e07a10', class: 'ray-medium' }));
        sketchLabs.push(txt(nX + 6, nY + 4, 'F_N', { 'text-anchor': 'start', fill: '#1f5fd6', class: 'ray-medium' }));
      }
      // right-hand summary
      const rx = 632;
      txt(rx, 30, `G = ${fmtN(r.G)}`, { 'text-anchor': 'end', class: 'ray-medium ray-small incl-sum', fill: '#c0392b' });
      txt(rx, 56, `h / l = ${N(st.h, 0)} / 50 = ${N(r.sin, 2)}`, { 'text-anchor': 'end', class: 'ray-medium ray-small incl-sum' });
      txt(rx, 82, `α = ${N(r.alpha, 0)}°`, { 'text-anchor': 'end', class: 'ray-medium ray-small incl-sum' });
      txt(rx, 108, st.hide ? 'F = ?' : `F = G · h / l = ${fmtN(r.F)}`, { 'text-anchor': 'end', class: 'ray-medium ray-small incl-sum', fill: '#1a9a4a' });
      if (st.parts && !st.hide) {
        txt(rx, 134, `F_H = ${fmtN(r.FH)}`, { 'text-anchor': 'end', class: 'ray-medium ray-small incl-sum', fill: '#e07a10' });
        txt(rx, 160, `F_N = ${fmtN(r.FN)}`, { 'text-anchor': 'end', class: 'ray-medium ray-small incl-sum', fill: '#1f5fd6' });
      }
      // at the larger phone font F and h can run into other labels: F moves down, h moves up (room above B)
      const fixed = [...svg.querySelectorAll('.incl-sum'), ...sketchLabs, ...ptLabs];
      CC.declutter([gLab], 1, 2, fixed);    // G (end of the weight arrow) can land on A
      CC.declutter([fLab], 1, 3, fixed);
      CC.declutter([hLab], 1, 3, [...fixed, fLab, gLab]);

      readout.textContent = `${T(STR.weight)} G = ${fmtN(r.G)}  ·  ${T(STR.pull)} F = ${st.hide ? '?' : fmtN(r.F)}  ·  h = ${cm(st.h)}, l = 50 cm, α = ${N(r.alpha, 0)}°  ·  s = ${cm(st.s)}`
        + (st.parts && !st.hide ? `  ·  ${T(STR.fh)} ${fmtN(r.FH)}, ${T(STR.fn)} ${fmtN(r.FN)}` : '');
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { text: h }), ...st.records.map(x => el('td', { text: f(x) }))));
        row('G', x => fmtN(x.G)); row('h', x => cm(x.h)); row('F', x => fmtN(x.F));
        row('h / l', x => N(x.h / L, 2)); row('F / G', x => N(x.F / x.G, 2));
        row('F · l', x => `${N(x.F * L, 1)} N·cm`); row('G · h', x => `${N(x.G * x.h, 1)} N·cm`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      L,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) { Object.assign(st, cfg); if (cfg.records) st.records = cfg.records.slice(); if (!cfg.locked) st.locked = []; st.hide = !!cfg.hide; update(true); },
      /** 3D: pull the cart to s (cm from A). */
      pullTo(s) { if (locked('s')) return; const v = Math.max(0, Math.min(L, Math.round(s))); if (v !== st.s) { st.s = v; update(); } },
      record() {
        if (locked('record')) return;
        const r = st.res;
        const rec = { m: st.m, G: r.G, h: st.h, F: r.F };
        st.records = st.records.filter(x => !(x.m === rec.m && x.h === rec.h)).concat(rec).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
