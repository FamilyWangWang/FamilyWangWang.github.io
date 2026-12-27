/* Mechanik – lever (Hebel): a beam with a pivot in the middle and holes every 5 cm (up to 40 cm on each side).
   mode 'two'  : 50 g hook weights hang on the left and on the right (two-sided lever).
   mode 'meter': weights hang on the left; a spring balance holds the beam at a chosen hole –
                 on the right it pulls down (two-sided lever), on the left it pulls up (one-sided lever).
   The beam is level only when F1·a1 = F2·a2; otherwise it tips onto its stop.
   This file holds the physics, the controls and the 2D view; sims/lever3d.js renders the same state in 3D.

   apply(cfg) keys: mode, nL, pL (cm 5…40), nR, pR (cm), mp (cm, −40…40 without 0; < 0 = left side, pulls up),
                    records, locked (any of 'mode','nL','pL','nR','pR','mp','record')
   state.res = { F1, a1, M1, F2, a2, M2, balanced, tilt (−1 | 0 | 1, +1 = left side down), over, range } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const G = 9.81, PIECE = 0.05, FP = PIECE * G;   // one weight: 0.49 N

  const STR = {
    mode:  { de: 'Aufbau', zh: '装置', en: 'Set-up' },
    two:   { de: 'Gewichte rechts', zh: '右边挂钩码', en: 'Weights on the right' },
    meter: { de: 'Kraftmesser', zh: '弹簧测力计', en: 'Spring balance' },
    nL:    { de: 'Massestücke links', zh: '左边钩码个数', en: 'Weights on the left' },
    nR:    { de: 'Massestücke rechts', zh: '右边钩码个数', en: 'Weights on the right' },
    pL:    { de: 'Abstand links', zh: '左边到支点的距离', en: 'Distance on the left' },
    pR:    { de: 'Abstand rechts', zh: '右边到支点的距离', en: 'Distance on the right' },
    mp:    { de: 'Kraftmesser bei', zh: '测力计的位置', en: 'Spring balance at' },
    left:  { de: 'links', zh: '左边', en: 'left' },
    right: { de: 'rechts', zh: '右边', en: 'right' },
    up:    { de: 'zieht nach oben', zh: '向上拉', en: 'pulls up' },
    down:  { de: 'zieht nach unten', zh: '向下拉', en: 'pulls down' },
    record:{ de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle (nur im Gleichgewicht)', zh: '测量记录（只在平衡时记录）', en: 'Readings (only in equilibrium)' },
    ok:    { de: 'Gleichgewicht: Der Hebel ist waagerecht.', zh: '平衡了：杠杆是水平的。', en: 'Equilibrium: the lever is level.' },
    tipL:  { de: 'Kein Gleichgewicht – der Hebel kippt nach links.', zh: '不平衡——杠杆向左边倾斜。', en: 'No equilibrium – the lever tips to the left.' },
    tipR:  { de: 'Kein Gleichgewicht – der Hebel kippt nach rechts.', zh: '不平衡——杠杆向右边倾斜。', en: 'No equilibrium – the lever tips to the right.' },
    over:  { de: 'Mehr als 10 N – das schafft dieser Kraftmesser nicht. Häng ihn weiter nach außen!', zh: '超过 10 N 了——这个测力计测不了。把它挂到离支点更远的地方！', en: 'More than 10 N – too much for this spring balance. Hang it further out!' },
    hint:  { de: 'Ziehe im 3D-Bild die Massestücke (oder den Kraftmesser) an ein anderes Loch – oder benutze die Regler.',
             zh: '在 3D 画面里把钩码（或测力计）拖到别的孔上，也可以使用下面的控件。',
             en: 'Drag the weights (or the spring balance) to another hole in the 3D view – or use the controls.' },
    side1: { de: 'links', zh: '左', en: 'left' },
    side2: { de: 'rechts', zh: '右', en: 'right' }
  };

  function compute(st) {
    const r = { F1: st.nL * FP, a1: st.pL };
    r.M1 = r.F1 * r.a1;
    if (st.mode === 'two') {
      r.F2 = st.nR * FP; r.a2 = st.pR; r.M2 = r.F2 * r.a2;
      const d = st.nL * st.pL - st.nR * st.pR;    // integers: exact comparison
      r.balanced = d === 0;
      r.tilt = Math.sign(d);
    } else {
      r.a2 = Math.abs(st.mp);
      const need = r.M1 / r.a2;
      r.over = need > 10.0001;
      r.range = need <= 1 ? 1 : need <= 5 ? 5 : 10;
      r.F2 = Math.min(need, 10.4);
      r.M2 = r.F2 * r.a2;
      r.balanced = !r.over;
      r.tilt = r.over ? 1 : 0;
      r.dir = st.mp < 0 ? 'up' : 'down';
    }
    return r;
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.lever = function (init) {
    const st = Object.assign({ mode: 'two', nL: 2, pL: 20, nR: 0, pR: 20, mp: 40, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const fmtN = F => `${N(F, 2)} N`;
    const cm = a => `${N(a, 0)} cm`;
    const mpText = v => `${cm(Math.abs(v))} ${T(v < 0 ? STR.left : STR.right)}`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), options: ['two', 'meter'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.mode, onChange: v => { st.mode = v; update(); } });
      ctl.nL = Controls.stepper({ label: () => T(STR.nL), min: 0, max: 6, value: st.nL, onChange: v => { st.nL = v; update(); } });
      ctl.pL = Controls.slider({ label: () => T(STR.pL), min: 5, max: 40, step: 5, value: st.pL, format: cm, onChange: v => { st.pL = v; update(); } });
      ctl.nR = Controls.stepper({ label: () => T(STR.nR), min: 0, max: 6, value: st.nR, onChange: v => { st.nR = v; update(); } });
      ctl.pR = Controls.slider({ label: () => T(STR.pR), min: 5, max: 40, step: 5, value: st.pR, format: cm, onChange: v => { st.pR = v; update(); } });
      ctl.mp = Controls.slider({ label: () => T(STR.mp), min: -40, max: 40, step: 5, value: st.mp, format: mpText,
        onChange: v => { st.mp = v === 0 ? (st.mp < 0 ? 5 : -5) : v; update(); } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.nL.el, ctl.pL.el, ctl.nR.el, ctl.pR.el, ctl.mp.el), status, readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.nL = Math.max(0, Math.min(6, Math.round(st.nL)));
      st.nR = Math.max(0, Math.min(6, Math.round(st.nR)));
      const snap = v => Math.max(5, Math.min(40, Math.round(v / 5) * 5));
      st.pL = snap(st.pL); st.pR = snap(st.pR);
      st.mp = Math.sign(st.mp || 1) * snap(Math.abs(st.mp));
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      const two = st.mode === 'two';
      ctl.nR.el.style.display = ctl.pR.el.style.display = two ? '' : 'none';
      ctl.mp.el.style.display = two ? 'none' : '';
      recBtn.disabled = locked('record') || !st.res.balanced || st.nL === 0;
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg); t.textContent = s; return t; };
    function arrow(g, x, y1, y2, color) {
      S('line', { x1: x, y1, x2: x, y2: y2 - Math.sign(y2 - y1) * 8, stroke: color, 'stroke-width': 3 }, g);
      const d = Math.sign(y2 - y1);
      S('path', { d: `M${x - 6},${y2 - d * 10} L${x + 6},${y2 - d * 10} L${x},${y2} Z`, fill: color }, g);
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res, PX = 6.4, cx = 320, cy = 112;
      const X = a => cx + a * PX;   // a in cm, negative = left
      const ang = r.tilt * -8;      // degrees in SVG (positive = clockwise): left side down → counter-clockwise
      // stand and pivot
      S('rect', { x: cx - 8, y: cy, width: 16, height: 176, fill: '#5b6470' }, svg);
      S('rect', { x: cx - 70, y: cy + 176, width: 140, height: 10, rx: 3, fill: '#3b424b' }, svg);
      const g = S('g', { transform: `rotate(${ang} ${cx} ${cy})` }, svg);
      S('rect', { x: X(-43), y: cy - 7, width: 86 * PX, height: 14, rx: 3, fill: '#c9ced4', stroke: '#6b737c' }, g);
      const ticks = [];
      for (let a = -40; a <= 40; a += 5) {
        if (a === 0) continue;
        S('circle', { cx: X(a), cy, r: 3, fill: '#4a525a' }, g);
        if (a % 10 === 0) {
          const t = S('text', { x: X(a), y: cy - 12, 'text-anchor': 'middle', class: 'ray-small', 'font-size': 12, fill: 'var(--muted)' }, g);
          t.textContent = String(Math.abs(a)); ticks.push(t);
        }
      }
      S('circle', { cx, cy, r: 6, fill: '#2b2f34' }, svg);
      // rotate a point of the beam (a cm, 0) into the tilted frame
      const rad = (ang * Math.PI) / 180;
      const P = a => [cx + a * PX * Math.cos(rad), cy + a * PX * Math.sin(rad)];
      const stack = (a, n, color) => {
        if (!n) return;
        const [x, y] = P(a);
        S('line', { x1: x, y1: y, x2: x, y2: y + 10, stroke: '#555', 'stroke-width': 1.5 }, svg);
        for (let i = 0; i < n; i++) S('rect', { x: x - 7, y: y + 10 + i * 9, width: 14, height: 8, rx: 2, fill: '#c9a04a', stroke: '#8a6a2a' }, svg);
        arrow(svg, x + (a < 0 ? -16 : 16), y, y + 22 * n + 10, color);
      };
      stack(-st.pL, st.nL, '#d0331f');
      if (st.mode === 'two') stack(st.pR, st.nR, '#1f5fd6');
      else {
        const [x, y] = P(st.mp);
        const len = Math.min(110, 14 + r.F2 * 18);
        if (r.dir === 'up') {
          S('rect', { x: x - 6, y: y - 58, width: 12, height: 46, rx: 4, fill: '#2c6fbb', opacity: 0.85 }, svg);
          arrow(svg, x + (st.mp < 0 ? -16 : 16), y, y - len, '#1a9a4a');
        } else {
          S('rect', { x: x - 6, y: y + 12, width: 12, height: 46, rx: 4, fill: '#2c6fbb', opacity: 0.85 }, svg);
          arrow(svg, x + 16, y, y + len, '#1a9a4a');
        }
      }
      // arms (only meaningful while level)
      // arms: a₁ on the first row, a₂ on a second row below, so short arms never overlap
      const arm = (a, y, color, label) => {
        S('line', { x1: X(0), y1: y, x2: X(a), y2: y, stroke: color, 'stroke-width': 2 }, svg);
        S('line', { x1: X(a), y1: y - 5, x2: X(a), y2: y + 5, stroke: color, 'stroke-width': 2 }, svg);
        S('line', { x1: X(0), y1: y - 5, x2: X(0), y2: y + 5, stroke: color, 'stroke-width': 2 }, svg);
        txt((X(0) + X(a)) / 2, y + 16, label, { fill: color });
      };
      const c2 = st.mode === 'two' ? '#1f5fd6' : '#1a9a4a';
      if (st.nL) arm(-st.pL, cy + 106, '#d0331f', `a₁ = ${cm(st.pL)}`);
      if (st.mode === 'two' ? st.nR : true) arm(st.mode === 'two' ? st.pR : st.mp, cy + 140, c2, `a₂ = ${cm(r.a2)}`);
      // moments, one per line
      const f = (F, a) => `${fmtN(F)} · ${cm(a)} = ${N(F * a, 1)} N·cm`;
      txt(14, 22, `F₁ · a₁ = ${f(r.F1, r.a1)}`, { fill: '#d0331f', 'text-anchor': 'start' });
      const m2 = (st.mode === 'two' || !r.over) && txt(14, 44, `F₂ · a₂ = ${f(r.F2, r.a2)}`, { fill: c2, 'text-anchor': 'start' });
      // a steeply tilted beam lifts its end numbers into the moment lines: drop those numbers
      if (m2) {
        const mb = m2.getBoundingClientRect();
        ticks.forEach(t => { const b = t.getBoundingClientRect(); if (b.width && b.left < mb.right && b.right > mb.left && b.top < mb.bottom && b.bottom > mb.top) t.remove(); });
      }
      txt(626, 33, r.balanced ? (st.nL ? '=' : '') : '≠', { class: 'ray-angle', 'text-anchor': 'end' });

      status.classList.toggle('is-bad', !r.balanced);
      status.classList.toggle('is-sharp', r.balanced && st.nL > 0);
      status.textContent = r.over ? T(STR.over) : r.balanced ? (st.nL ? T(STR.ok) : '') : T(r.tilt > 0 ? STR.tipL : STR.tipR);
      readout.textContent = st.mode === 'two'
        ? `F₁ = ${fmtN(r.F1)}, a₁ = ${cm(r.a1)}  ·  F₂ = ${fmtN(r.F2)}, a₂ = ${cm(r.a2)}`
        : `F₁ = ${fmtN(r.F1)}, a₁ = ${cm(r.a1)}  ·  ${T(STR.meter)}: ${r.over ? '> 10 N' : fmtN(r.F2)} (${T(r.dir === 'up' ? STR.up : STR.down)}), a₂ = ${cm(r.a2)}`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, fn) => tbl.append(el('tr', {}, el('th', { text: h }), ...st.records.map(x => el('td', { text: fn(x) }))));
        row('F₁', x => fmtN(x.F1)); row('a₁', x => cm(x.a1)); row('F₁ · a₁', x => `${N(x.F1 * x.a1, 1)} N·cm`);
        row('F₂', x => fmtN(x.F2)); row('a₂', x => cm(x.a2)); row('F₂ · a₂', x => `${N(x.F2 * x.a2, 1)} N·cm`);
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent + ' · ' + status.textContent);
    }

    const api_ = {
      get state() { return st; },
      FP,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) { Object.assign(st, cfg); if (cfg.records) st.records = cfg.records.slice(); if (!cfg.locked) st.locked = []; update(true); },
      /** 3D drag: move the left / right stack or the spring balance to signed position x (cm). */
      dragTo(which, x) {
        if (which === 'L' && !locked('pL')) { const v = Math.max(5, Math.min(40, Math.round(-x / 5) * 5)); if (v !== st.pL) { st.pL = v; update(); } }
        if (which === 'R' && !locked('pR')) { const v = Math.max(5, Math.min(40, Math.round(x / 5) * 5)); if (v !== st.pR) { st.pR = v; update(); } }
        if (which === 'M' && !locked('mp')) {
          let v = Math.max(-40, Math.min(40, Math.round(x / 5) * 5));
          if (v === 0) v = st.mp < 0 ? -5 : 5;
          if (v !== st.mp) { st.mp = v; update(); }
        }
      },
      record() {
        const r = st.res;
        if (locked('record') || !r.balanced || st.nL === 0) return;
        const rec = { mode: st.mode, F1: r.F1, a1: r.a1, F2: r.F2, a2: r.a2, dir: r.dir };
        const same = x => x.mode === rec.mode && Math.abs(x.F1 - rec.F1) < 1e-9 && x.a1 === rec.a1 && Math.abs(x.F2 - rec.F2) < 1e-9 && x.a2 === rec.a2 && x.dir === rec.dir;
        st.records = st.records.filter(x => !same(x)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
