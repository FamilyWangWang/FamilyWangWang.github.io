/* Mechanik – lab stand with springs and weights.
   mode 'spring': a coil spring (soft / hard) or a rubber band hangs from the stand; 50 g hook weights
                  stretch it; a ruler measures the extension s. 2D view: force–extension graph.
   mode 'meter' : a spring balance (Federkraftmesser, range 1 / 5 / 10 N) hangs from the stand; objects or
                  50 g weights hang on it; the place (Earth, Moon, Mars, Jupiter) sets g. 2D view: close-up of the scale.
   This file holds the physics, the controls and the 2D views; sims/springs3d.js renders the same state in 3D.

   apply(cfg) keys: mode, spring ('soft'|'hard'|'rubber'), n (0…6 weights of 50 g), body ('masses'|'apple'|'keys'|'case'),
                    range (1|5|10), place ('earth'|'moon'|'mars'|'jupiter'), records, locked (any of 'spring','n','body','range','place','record')
   state.res = { m (kg), F (N), s (m, extension), over (meter overloaded), g } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';

  const PLACES = {
    earth:   { g: 9.81, name: { de: 'Erde', zh: '地球', en: 'Earth' } },
    moon:    { g: 1.62, name: { de: 'Mond', zh: '月球', en: 'Moon' } },
    mars:    { g: 3.71, name: { de: 'Mars', zh: '火星', en: 'Mars' } },
    jupiter: { g: 24.79, name: { de: 'Jupiter', zh: '木星', en: 'Jupiter' } }
  };
  const SPRINGS = {
    soft:   { D: 10, name: { de: 'weiche Feder', zh: '软弹簧', en: 'soft spring' } },
    hard:   { D: 25, name: { de: 'harte Feder', zh: '硬弹簧', en: 'hard spring' } },
    rubber: { D: null, name: { de: 'Gummiband', zh: '橡皮筋', en: 'rubber band' } }
  };
  const BODIES = {
    masses: { m: null, name: { de: '50-g-Stücke', zh: '50 g 钩码', en: '50 g weights' } },
    apple:  { m: 0.15, name: { de: 'Apfel', zh: '苹果', en: 'apple' } },
    keys:   { m: 0.18, name: { de: 'Schlüsselbund', zh: '一串钥匙', en: 'bunch of keys' } },
    case:   { m: 0.32, name: { de: 'Federmäppchen', zh: '文具盒', en: 'pencil case' } }
  };
  const PIECE = 0.05;           // kg per hook weight
  const METER_TRAVEL = 0.1;     // m of travel for the full scale of a spring balance
  /** Extension of a rubber band (m) for a force F (N): not proportional. */
  const rubber = F => 0.12 * Math.log(1 + F / 0.6);

  const STR = {
    spring: { de: 'Feder', zh: '弹簧', en: 'Spring' },
    n:      { de: '50-g-Massestücke', zh: '50 g 钩码个数', en: '50 g weights' },
    body:   { de: 'Anhängen', zh: '挂上', en: 'Hang on' },
    range:  { de: 'Messbereich', zh: '量程', en: 'Range' },
    place:  { de: 'Ort', zh: '地点', en: 'Place' },
    record: { de: 'Messwert eintragen', zh: '记录这组数据', en: 'Record reading' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    over:   { de: 'Überlastet! Der Kraftmesser ist zu schwach – die Feder kann dauerhaft verbogen werden.', zh: '超量程了！这个测力计量程太小——弹簧可能会被永久拉坏。', en: 'Overloaded! This balance is too weak – its spring may be bent for good.' },
    ext:    { de: 'Verlängerung', zh: '伸长量', en: 'Extension' },
    force:  { de: 'Kraft', zh: '力', en: 'Force' },
    mass:   { de: 'Masse', zh: '质量', en: 'Mass' },
    reading:{ de: 'Anzeige', zh: '读数', en: 'Reading' },
    rowFm:  { de: 'F / m', zh: 'F / m', en: 'F / m' },
    graph:  { de: 'Kraft F (N) über Verlängerung s (cm)', zh: '力 F（N）与伸长量 s（cm）的关系', en: 'Force F (N) against extension s (cm)' },
    hint:   { de: 'Klicke im 3D-Bild auf die Massestücke oder Gegenstände auf dem Tisch, um sie anzuhängen – oder benutze die Regler.',
              zh: '在 3D 画面里点击桌上的钩码或物品就能把它挂上，也可以使用下面的控件。',
              en: 'Click the weights or objects on the table in the 3D view to hang them up – or use the controls.' }
  };

  function compute(st) {
    const g = PLACES[st.place].g;
    const m = st.mode === 'meter' && st.body !== 'masses' ? BODIES[st.body].m : st.n * PIECE;
    const F = m * g;
    const res = { m, F, g };
    if (st.mode === 'spring') {
      res.s = st.spring === 'rubber' ? rubber(F) : F / SPRINGS[st.spring].D;
    } else {
      res.over = F > st.range * 1.04;
      res.s = Math.min(1.08, F / st.range) * METER_TRAVEL;
    }
    return res;
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.springs = function (init) {
    const st = Object.assign({ mode: 'spring', spring: 'soft', n: 0, body: 'masses', range: 5, place: 'earth', records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, hint, groups = {};
    const locked = k => st.locked.includes(k);
    const fmtN = F => `${N(F, 2)} N`;
    const fmtCm = s => `${N(s * 100, 1)} cm`;
    const fmtG = m => `${N(m * 1000, 0)} g`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.spring = Controls.segmented({ label: () => T(STR.spring), options: Object.keys(SPRINGS).map(k => ({ value: k, label: () => T(SPRINGS[k].name) })),
        value: st.spring, onChange: v => { st.spring = v; update(); } });
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 0, max: 6, value: st.n, onChange: v => { st.n = v; update(); } });
      ctl.body = Controls.segmented({ label: () => T(STR.body), options: Object.keys(BODIES).map(k => ({ value: k, label: () => T(BODIES[k].name) })),
        value: st.body, onChange: v => { st.body = v; update(); } });
      ctl.body.el.classList.add('is-many');
      ctl.range = Controls.segmented({ label: () => T(STR.range), options: [1, 5, 10].map(r => ({ value: r, label: () => `${r} N` })),
        value: st.range, onChange: v => { st.range = v; update(); } });
      ctl.place = Controls.segmented({ label: () => T(STR.place), options: Object.keys(PLACES).map(k => ({ value: k, label: () => T(PLACES[k].name) })),
        value: st.place, onChange: v => { st.place = v; update(); } });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.spring.el, ctl.body.el, ctl.n.el, ctl.range.el, ctl.place.el), status, readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.n = Math.max(0, Math.min(6, Math.round(st.n)));
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      const sp = st.mode === 'spring';
      ctl.spring.el.style.display = sp ? '' : 'none';
      ctl.body.el.style.display = sp ? 'none' : '';
      ctl.range.el.style.display = sp ? 'none' : '';
      ctl.n.el.style.display = sp || st.body === 'masses' ? '' : 'none';
      ctl.place.el.style.display = sp && st.place === 'earth' && locked('place') ? 'none' : '';
      recBtn.disabled = locked('record') || (st.mode === 'meter' && st.res.over);
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg).textContent = s; };

    function drawGraph() {
      // F (N, vertical 0…3.2) over s (cm, horizontal 0…32)
      const X = s => 70 + s * 17, Y = F => 260 - F * 72;
      S('rect', { x: 70, y: Y(3.2), width: 32 * 17, height: 3.2 * 72, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let s = 0; s <= 30; s += 5) { S('line', { x1: X(s), y1: Y(0), x2: X(s), y2: Y(3.2), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); if (s < 30) txt(X(s), 282, String(s)); }
      for (let F = 0; F <= 3; F += 0.5) { S('line', { x1: X(0), y1: Y(F), x2: X(32), y2: Y(F), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(52, Y(F) + 6, N(F, 1)); }
      txt(X(32) - 6, 282, 's / cm', { 'text-anchor': 'end' }); // in the tick row, in place of the last tick label (no room below it on a phone)
      txt(40, Y(3.2) - 8, 'F / N', { 'text-anchor': 'start' });
      const colors = { soft: '#1f5fd6', hard: '#d0331f', rubber: '#1a9a4a' };
      Object.keys(SPRINGS).forEach(k => {
        const pts = st.records.filter(r => r.spring === k).sort((a, b) => a.F - b.F);
        if (!pts.length) return;
        if (k !== 'rubber' && pts.length >= 2) {
          // best line through the origin: D = Σ F·s / Σ s²
          const D = pts.reduce((a, p) => a + p.F * p.s, 0) / Math.max(1e-9, pts.reduce((a, p) => a + p.s * p.s, 0));
          const sMax = Math.min(0.32, 3.2 / D);
          S('line', { x1: X(0), y1: Y(0), x2: X(sMax * 100), y2: Y(D * sMax), stroke: colors[k], 'stroke-width': 2, opacity: 0.6 }, svg);
        } else if (k === 'rubber' && pts.length >= 2) {
          S('polyline', { points: [[0, 0], ...pts.map(p => [p.s, p.F])].map(([s, F]) => `${X(s * 100)},${Y(F)}`).join(' '), fill: 'none', stroke: colors[k], 'stroke-width': 2, opacity: 0.6 }, svg);
        }
        pts.forEach(p => S('circle', { cx: X(p.s * 100), cy: Y(p.F), r: 5, fill: colors[k] }, svg));
      });
      // legend
      Object.keys(SPRINGS).forEach((k, i) => {
        if (!st.records.some(r => r.spring === k)) return;
        S('circle', { cx: X(1.2), cy: Y(3.0) + i * 22, r: 5, fill: colors[k] }, svg);
        txt(X(1.2) + 12, Y(3.0) + i * 22 + 5, T(SPRINGS[k].name), { 'text-anchor': 'start' });
      });
      // current state
      const r = st.res;
      S('circle', { cx: X(r.s * 100), cy: Y(r.F), r: 7, fill: 'none', stroke: 'var(--text)', 'stroke-width': 2, 'stroke-dasharray': '3 2' }, svg);
      txt(X(16), 22, T(STR.graph), { class: 'ray-medium ray-small' });
    }

    function drawScale() {
      // close-up of the spring balance scale
      const top = 40, len = 210, x = 320;
      S('rect', { x: x - 46, y: top - 14, width: 92, height: len + 28, rx: 10, fill: '#e8e3d6', stroke: '#9a9078' }, svg);
      const step = st.range === 1 ? 0.1 : st.range === 5 ? 0.5 : 1;
      const minor = st.range === 1 ? 0.05 : st.range === 5 ? 0.1 : 0.2;
      for (let v = 0; v <= st.range + 1e-9; v += minor) {
        const y = top + (v / st.range) * len;
        const major = Math.abs(v / step - Math.round(v / step)) < 1e-6;
        S('line', { x1: x - 30, y1: y, x2: x - (major ? 4 : 16), y2: y, stroke: '#2a2a2a', 'stroke-width': major ? 2 : 1 }, svg);
        if (major) S('text', { x: x + 6, y: y + 5, class: 'ray-small', fill: '#2a2a2a', 'font-size': 15 }, svg).textContent = N(v, st.range === 1 ? 1 : st.range === 5 ? 1 : 0);
      }
      const yP = top + Math.min(1.08, st.res.F / st.range) * len;
      S('path', { d: `M${x - 44},${yP} L${x - 30},${yP - 7} L${x - 30},${yP + 7} Z`, fill: '#d0331f' }, svg);
      S('line', { x1: x - 30, y1: yP, x2: x + 40, y2: yP, stroke: '#d0331f', 'stroke-width': 2.5 }, svg);
      txt(x, top - 22, `${T(STR.range)}: ${st.range} N`);
      txt(x + 160, 130, `${T(STR.reading)}:`, { 'text-anchor': 'start' });
      S('text', { x: x + 160, y: 165, class: 'ray-angle', fill: st.res.over ? '#d0331f' : 'var(--text)' }, svg).textContent = st.res.over ? '> ' + fmtN(st.range) : fmtN(st.res.F);
      txt(x - 160, 130, `${T(PLACES[st.place].name)}:`, { 'text-anchor': 'end' });
      txt(x - 160, 158, `g = ${N(PLACES[st.place].g, 2)} N/kg`, { 'text-anchor': 'end' });
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      if (st.mode === 'spring') drawGraph(); else drawScale();
      status.classList.toggle('is-bad', !!r.over);
      status.textContent = r.over ? T(STR.over) : '';
      readout.textContent = st.mode === 'spring'
        ? `m = ${fmtG(r.m)}  ·  F = ${fmtN(r.F)}  ·  ${T(STR.ext)} s = ${fmtCm(r.s)}`
        : `m = ${fmtG(r.m)}  ·  ${T(STR.reading)}: ${r.over ? '—' : fmtN(r.F)}`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { text: h }), ...st.records.map(x => el('td', { text: f(x) }))));
        if (st.mode === 'spring') {
          row(T(STR.spring), x => T(SPRINGS[x.spring].name));
          row('m', x => fmtG(x.m)); row('F', x => fmtN(x.F)); row('s', x => fmtCm(x.s));
          if (st.records.some(x => x.spring !== 'rubber' && x.s > 0)) row('D = F / s', x => (x.s > 0 ? `${N(x.F / x.s, 1)} N/m` : '–'));
        } else {
          row(T(STR.place), x => T(PLACES[x.place].name));
          row('m', x => fmtG(x.m)); row('F', x => fmtN(x.F)); row(T(STR.rowFm), x => (x.m > 0 ? `${N(x.F / x.m, 2)} N/kg` : '–'));
        }
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      PLACES, SPRINGS, BODIES, PIECE, METER_TRAVEL,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) { Object.assign(st, cfg); if (cfg.records) st.records = cfg.records.slice(); if (!cfg.locked) st.locked = []; update(true); },
      /** 3D clicks */
      addPiece() { if (locked('n') || (st.mode === 'meter' && (locked('body') && st.body !== 'masses'))) return; if (st.mode === 'meter') st.body = 'masses'; if (st.n < 6) { st.n++; update(); } },
      removePiece() { if (locked('n') || st.n <= 0) return; st.n--; update(); },
      hangBody(b) { if (locked('body') || st.mode !== 'meter') return; st.body = st.body === b ? 'masses' : b; update(); },
      record() {
        if (locked('record') || st.res.over) return;
        const r = st.res;
        const rec = st.mode === 'spring' ? { spring: st.spring, m: r.m, F: r.F, s: r.s } : { place: st.place, m: r.m, F: r.F };
        const same = x => (st.mode === 'spring' ? x.spring === rec.spring && Math.abs(x.m - rec.m) < 1e-9 : x.place === rec.place && Math.abs(x.m - rec.m) < 1e-9);
        st.records = st.records.filter(x => !same(x)).concat(rec).slice(-16);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
