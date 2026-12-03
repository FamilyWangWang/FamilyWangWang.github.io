/* Mechanik – friction (Reibung). A wooden block (200 g, 10 cm × 6 cm × 4 cm) lies on a board and is pulled
   horizontally with a spring balance. The hand moves; the spring stretches until the static friction is overcome,
   then the block slides and the balance shows the (smaller) sliding friction. Options: surface of the board,
   large or small face down, extra 200 g weights on top, round rods under the block (rolling friction).
   Friction is modelled with fixed coefficients: F_H,max = μH · F_N, F_Gl = μG · F_N, F_N = G.
   This file holds the physics, the controls and the 2D view (force–distance graph); sims/friction3d.js renders 3D.

   apply(cfg) keys: surf ('wood'|'sand'|'plastic'), face ('large'|'small'), nW (0…2 extra 200 g weights),
                    roll (bool, block on round rods), hand (cm the hand has moved), records,
                    locked (any of 'surf','face','nW','roll','hand','record')
   state.res = { G, FN, FH (static max), FG (sliding / rolling), F (reading now), range, k (N per cm), slid, sliding } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const g = 9.81, M0 = 200, MW = 200, HAND_MAX = 30;

  const SURF = {
    wood:    { muH: 0.50, muG: 0.35, name: { de: 'Holz', zh: '木板', en: 'wood' } },
    sand:    { muH: 0.80, muG: 0.65, name: { de: 'Schmirgelpapier', zh: '砂纸', en: 'sandpaper' } },
    plastic: { muH: 0.30, muG: 0.20, name: { de: 'glatter Kunststoff', zh: '光滑塑料板', en: 'smooth plastic' } }
  };
  const ROLL = { muH: 0.03, muG: 0.02 };

  const STR = {
    surf:   { de: 'Unterlage', zh: '接触面', en: 'Surface' },
    face:   { de: 'Klotz liegt auf', zh: '木块放置方式', en: 'Block lies on' },
    large:  { de: 'großer Fläche (60 cm²)', zh: '大面（60 cm²）', en: 'large face (60 cm²)' },
    small:  { de: 'kleiner Fläche (40 cm²)', zh: '小面（40 cm²）', en: 'small face (40 cm²)' },
    nW:     { de: 'Zusatzmassen (je 200 g)', zh: '加放的砝码（每个 200 g）', en: 'Extra weights (200 g each)' },
    roll:   { de: 'Klotz auf Rundstäben (rollen)', zh: '木块下垫圆棍（滚动）', en: 'Block on round rods (rolling)' },
    hand:   { de: 'Hand ziehen: Weg', zh: '用手拉：移动距离', en: 'Pull with the hand: distance' },
    reset:  { de: '↺ Zurück an den Start', zh: '↺ 回到起点', en: '↺ Back to the start' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    reading:{ de: 'Kraftmesser', zh: '测力计读数', en: 'Spring balance' },
    maxF:   { de: 'größter Wert', zh: '最大值', en: 'largest value' },
    rests:  { de: 'Klotz haftet', zh: '木块静止', en: 'block sticks' },
    slides: { de: 'Klotz gleitet', zh: '木块在滑动', en: 'block slides' },
    rolls:  { de: 'Klotz rollt', zh: '木块在滚动', en: 'block rolls' },
    moved:  { de: 'Klotz bewegt', zh: '木块移动了', en: 'block moved' },
    static: { de: 'Haftreibung', zh: '最大静摩擦力', en: 'static friction' },
    sliding:{ de: 'Gleitreibung', zh: '滑动摩擦力', en: 'sliding friction' },
    rolling:{ de: 'Rollreibung', zh: '滚动摩擦力', en: 'rolling friction' },
    graph:  { de: 'Anzeige des Kraftmessers über dem Weg der Hand', zh: '测力计读数随手移动距离的变化', en: 'Spring balance reading against the distance of the hand' },
    needSlide: { de: 'Zieh erst so weit, bis der Klotz rutscht.', zh: '先拉到木块开始滑动为止。', en: 'Pull until the block slides first.' },
    surfName: { de: 'Unterlage', zh: '接触面', en: 'Surface' },
    faceName: { de: 'Fläche', zh: '接触面积', en: 'Face' },
    rods:   { de: 'Rundstäbe', zh: '圆棍', en: 'rods' },
    hint:   { de: 'Ziehe langsam und gleichmäßig – mit dem Regler oder im 3D-Bild am Kraftmesser.',
              zh: '慢慢地、匀速地拉——用滑块，或者在 3D 画面里拖动测力计。',
              en: 'Pull slowly and steadily – with the slider or by dragging the spring balance in the 3D view.' }
  };

  function coeffs(st) { return st.roll ? ROLL : SURF[st.surf]; }
  function base(st) {
    const G = (M0 + st.nW * MW) / 1000 * g, c = coeffs(st);
    const FH = c.muH * G, FG = c.muG * G;
    const range = FH <= 0.95 ? 1 : 5;
    return { G, FN: G, FH, FG, range, k: range / 10 };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.friction = function (init) {
    const st = Object.assign({ surf: 'wood', face: 'large', nW: 0, roll: false, hand: 0, records: [], locked: [] }, init);
    // motion state (not part of a step config): block position, sliding flag, peak and trace
    let mo = { block: 0, sliding: false, peak: 0, broke: false, trace: [[0, 0]], hand: 0 };
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, resetBtn, hint, cfgKey = '';
    const locked = k => st.locked.includes(k);
    const fmtN = F => `${N(F, 2)} N`;
    const cm = x => `${N(x, 1)} cm`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.surf = Controls.segmented({ label: () => T(STR.surf), options: Object.keys(SURF).map(k => ({ value: k, label: () => T(SURF[k].name) })),
        value: st.surf, onChange: v => { st.surf = v; update(); } });
      ctl.surf.el.classList.add('is-many');
      ctl.face = Controls.segmented({ label: () => T(STR.face), options: ['large', 'small'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.face, onChange: v => { st.face = v; update(); } });
      ctl.face.el.classList.add('is-many');
      ctl.nW = Controls.stepper({ label: () => T(STR.nW), min: 0, max: 2, value: st.nW, onChange: v => { st.nW = v; update(); } });
      ctl.roll = Controls.toggle({ label: () => T(STR.roll), value: st.roll, onChange: v => { st.roll = v; update(); } });
      ctl.hand = Controls.slider({ label: () => T(STR.hand), min: 0, max: HAND_MAX, step: 0.5, value: st.hand, format: cm, onChange: v => { api_.pullTo(v); } });
      resetBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.restart() });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.surf.el, ctl.face.el, ctl.nW.el, ctl.roll.el, ctl.hand.el), el('div', { class: 'ray-rec' }, resetBtn),
        status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    /** Move the hand to x in small steps: the spring stretches, the block sticks or slides. */
    function moveHand(x) {
      const b = st.res || base(st);
      x = Math.max(0, Math.min(HAND_MAX, x));
      const n = Math.max(1, Math.ceil(Math.abs(x - mo.hand) / 0.05));
      const x0 = mo.hand;
      for (let i = 1; i <= n; i++) {
        const h = x0 + (x - x0) * i / n;
        let F = b.k * Math.max(0, h - mo.block);
        if (mo.sliding) {
          if (F >= b.FG) { mo.block = h - b.FG / b.k; F = b.FG; } else mo.sliding = false;
        }
        if (!mo.sliding && F > b.FH) {
          mo.peak = Math.max(mo.peak, b.FH);
          mo.trace.push([mo.block + b.FH / b.k, b.FH]);
          mo.sliding = true; mo.broke = true;
          mo.block = h - b.FG / b.k; F = b.FG;
        }
        mo.peak = Math.max(mo.peak, F);
        mo.hand = h;
        const last = mo.trace[mo.trace.length - 1];
        if (Math.abs(last[0] - h) >= 0.2 || Math.abs(last[1] - F) > 0.02 || i === n) mo.trace.push([h, F]);
      }
      if (mo.trace.length > 1500) mo.trace = mo.trace.slice(-1500);
      st.hand = Math.round(mo.hand * 100) / 100;
    }

    function restartMotion() { mo = { block: 0, sliding: false, peak: 0, broke: false, trace: [[0, 0]], hand: 0 }; }

    function update(silent) {
      st.nW = Math.max(0, Math.min(2, Math.round(st.nW)));
      const key = [st.surf, st.face, st.nW, st.roll].join();
      if (key !== cfgKey) { cfgKey = key; restartMotion(); st.hand = 0; }
      st.res = base(st);
      if (Math.abs(st.hand - mo.hand) > 1e-9) moveHand(st.hand);
      const b = st.res;
      Object.assign(st.res, {
        F: b.k * Math.max(0, mo.hand - mo.block), block: mo.block, sliding: mo.sliding, slid: mo.broke && mo.block >= 1,
        peak: mo.peak, broke: mo.broke
      });
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.face.disable(locked('face'));
      resetBtn.disabled = locked('hand');
      recBtn.disabled = locked('record') || !st.res.slid;
      recBtn.title = st.res.slid ? '' : T(STR.needSlide);
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg).textContent = s; };

    // after every redraw: chart titles must not cover the axis labels (phone font)
    function draw() { drawChart(); CC.clearTitles(svg); }
    function drawChart() {
      svg.innerHTML = '';
      const r = st.res;
      // force–distance graph: hand 0…30 cm, F 0…range
      const X = x => 70 + x * 18, Y = F => 262 - F / r.range * 210;
      S('rect', { x: X(0), y: Y(r.range), width: HAND_MAX * 18, height: 210, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let x = 0; x <= HAND_MAX; x += 5) { S('line', { x1: X(x), y1: Y(0), x2: X(x), y2: Y(r.range), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(X(x), 280, String(x)); }
      const dF = r.range === 1 ? 0.2 : 1;
      for (let F = 0; F <= r.range + 1e-9; F += dF) { S('line', { x1: X(0), y1: Y(F), x2: X(HAND_MAX), y2: Y(F), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(60, Y(F) + 5, N(F, r.range === 1 ? 1 : 0), { 'text-anchor': 'end' }); }
      txt(X(HAND_MAX), 298, 's / cm', { 'text-anchor': 'end' });
      txt(14, Y(r.range) - 18, 'F / N', { 'text-anchor': 'start' });
      txt(X(HAND_MAX / 2), 18, T(STR.graph));
      // reference lines once the block has broken loose
      if (mo.broke) {
        const lab = st.roll ? STR.rolling : STR.sliding;
        S('line', { x1: X(0), y1: Y(r.peak), x2: X(HAND_MAX), y2: Y(r.peak), stroke: '#c0392b', 'stroke-dasharray': '5 4' }, svg);
        S('line', { x1: X(0), y1: Y(r.FG), x2: X(HAND_MAX), y2: Y(r.FG), stroke: '#1f5fd6', 'stroke-dasharray': '5 4' }, svg);
        const close = Y(r.FG) - Y(r.peak) < 30;
        txt(X(HAND_MAX) - 4, Y(r.peak) - 6, `${T(STR.static)} ${fmtN(r.peak)}`, { 'text-anchor': 'end', fill: '#c0392b' });
        if (close && Y(r.FG) + 18 < Y(0) - 4) txt(X(HAND_MAX) - 4, Y(r.FG) + 18, `${T(lab)} ${fmtN(r.FG)}`, { 'text-anchor': 'end', fill: '#1f5fd6' });
        else if (close) txt(X(0) + 14, Y(r.FG) - 6, `${T(lab)} ${fmtN(r.FG)}`, { 'text-anchor': 'start', fill: '#1f5fd6' });
        else txt(X(HAND_MAX) - 4, Y(r.FG) - 6, `${T(lab)} ${fmtN(r.FG)}`, { 'text-anchor': 'end', fill: '#1f5fd6' });
      }
      const pts = mo.trace.map(([x, F]) => `${X(x)},${Y(F)}`).join(' ');
      S('polyline', { points: pts, fill: 'none', stroke: '#1a9a4a', 'stroke-width': 2.5 }, svg);
      S('circle', { cx: X(mo.hand), cy: Y(r.F), r: 5, fill: '#1a9a4a' }, svg);

      const moving = mo.sliding;
      status.textContent = moving ? T(st.roll ? STR.rolls : STR.slides) : T(STR.rests);
      status.classList.toggle('is-good', moving);
      readout.textContent = `${T(STR.reading)}: ${fmtN(r.F)}  ·  ${T(STR.maxF)}: ${fmtN(r.peak)}  ·  G = ${fmtN(r.G)}  ·  ${T(STR.moved)}: ${cm(mo.block)}`;
      recBtn.textContent = '＋ ' + T(STR.record);
      resetBtn.textContent = T(STR.reset);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { html: h }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.surfName), x => x.roll ? T(STR.rods) : T(SURF[x.surf].name));
        row(T(STR.faceName), x => x.face === 'large' ? '60 cm²' : '40 cm²');
        row('F<sub>N</sub>', x => fmtN(x.G));
        row(T(STR.static), x => fmtN(x.FH));
        row(T(STR.sliding) + ' / ' + T(STR.rolling), x => fmtN(x.FG));
        row('F<sub>Gl</sub> / F<sub>N</sub>', x => N(x.FG / x.G, 2));
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      SURF, HAND_MAX,
      get motion() { return mo; },
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if ('hand' in cfg) { restartMotion(); cfgKey = [st.surf, st.face, st.nW, st.roll].join(); st.res = base(st); }
        update(true);
      },
      /** Move the hand to x (cm). */
      pullTo(x) { if (locked('hand')) return; st.hand = Math.max(0, Math.min(HAND_MAX, x)); update(); },
      restart() { if (locked('hand')) return; restartMotion(); st.hand = 0; update(); },
      record() {
        if (locked('record') || !st.res.slid) return;
        const r = st.res;
        const rec = { surf: st.surf, face: st.face, roll: st.roll, nW: st.nW, G: r.G, FH: r.peak, FG: r.FG };
        st.records = st.records.filter(x => !(x.surf === rec.surf && x.face === rec.face && x.roll === rec.roll && x.nW === rec.nW)).concat(rec).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
