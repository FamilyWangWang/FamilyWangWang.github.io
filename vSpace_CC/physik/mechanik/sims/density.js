/* Mechanik – density lab: an electronic balance, a measuring cylinder (100 ml, filled with 50 ml water) and a set of
   bodies (aluminium, iron, wood, a stone, an unknown body X). Mass is read on the balance, volume by the rise of the
   water (Differenzmethode). Wood floats – it must be pushed under with a needle to measure its volume.
   This file holds the physics, the controls and the 2D view (m–V graph); sims/density3d.js renders the same state in 3D.

   apply(cfg) keys: sel (body key), onScale (key|null), inCyl (key|null), pin (bool, needle pushes the body under),
                    meas ({key:{m?,V?}}), records ([{key,m,V}]), locked (any of 'sel','scale','cyl','pin','record')
   state.res = { m (g on the balance or null), level (ml), shift (ml rise), floats (bool), selMeas } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';

  const MATS = {
    alu:   { rho: 2.7,  color: '#8a96a3', name: { de: 'Aluminium', zh: '铝', en: 'aluminium' } },
    iron:  { rho: 7.9,  color: '#3c4650', name: { de: 'Eisen', zh: '铁', en: 'iron' } },
    wood:  { rho: 0.6,  color: '#b07a3e', name: { de: 'Holz', zh: '木头', en: 'wood' } },
    stone: { rho: 2.6,  color: '#7d7468', name: { de: 'Stein', zh: '石块', en: 'stone' } },
    x:     { rho: null, color: '#7a3fb0', name: { de: 'Körper X', zh: '物体 X', en: 'body X' } }
  };
  // V in cm³, m in g (rounded like a school set). Body X is copper: 15 cm³ · 8.96 g/cm³ ≈ 134 g.
  const BODIES = {
    alu1:  { mat: 'alu',   V: 10, m: 27,  name: { de: 'Aluminium klein', zh: '小铝块', en: 'small aluminium' } },
    alu2:  { mat: 'alu',   V: 20, m: 54,  name: { de: 'Aluminium groß', zh: '大铝块', en: 'large aluminium' } },
    iron1: { mat: 'iron',  V: 10, m: 79,  name: { de: 'Eisen klein', zh: '小铁块', en: 'small iron' } },
    iron2: { mat: 'iron',  V: 20, m: 158, name: { de: 'Eisen groß', zh: '大铁块', en: 'large iron' } },
    wood:  { mat: 'wood',  V: 20, m: 12,  name: { de: 'Holz', zh: '木块', en: 'wood' } },
    stone: { mat: 'stone', V: 15, m: 39,  name: { de: 'Stein', zh: '石块', en: 'stone' } },
    x:     { mat: 'x',     V: 15, m: 134, name: { de: 'Körper X', zh: '物体 X', en: 'body X' } }
  };
  const V0 = 50;        // ml of water in the cylinder
  const RHO_W = 1.0;    // g/cm³

  const STR = {
    sel:    { de: 'Körper', zh: '物体', en: 'Body' },
    toScale:{ de: 'Auf die Waage', zh: '放到秤上', en: 'On the balance' },
    toCyl:  { de: 'In den Messzylinder', zh: '放进量筒', en: 'Into the cylinder' },
    toTable:{ de: 'Zurück auf den Tisch', zh: '放回桌上', en: 'Back on the table' },
    pin:    { de: 'Mit Nadel unter Wasser drücken', zh: '用细针压入水中', en: 'Push under with a needle' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    scale:  { de: 'Waage', zh: '电子秤', en: 'Balance' },
    cyl:    { de: 'Messzylinder', zh: '量筒', en: 'Cylinder' },
    empty:  { de: 'leer', zh: '空', en: 'empty' },
    need:   { de: 'Für „eintragen“ brauchst du von diesem Körper die Masse (Waage) und das Volumen (Messzylinder).',
              zh: '要记录，需要先测出这个物体的质量（电子秤）和体积（量筒）。',
              en: 'To record, you need this body\'s mass (balance) and volume (cylinder).' },
    floats: { de: 'Das Holz schwimmt! Es taucht nur zum Teil ein – so misst du nicht sein ganzes Volumen.',
              zh: '木块浮在水面上！它只有一部分浸在水里——这样测不出它的全部体积。',
              en: 'The wood floats! Only part of it is under water – this way you do not measure its whole volume.' },
    graph:  { de: 'Masse m (g) über Volumen V (cm³)', zh: '质量 m（g）与体积 V（cm³）的关系', en: 'Mass m (g) against volume V (cm³)' },
    body:   { de: 'Körper', zh: '物体', en: 'Body' },
    hint:   { de: 'Klicke im 3D-Bild auf einen Körper: Tisch → Waage → Messzylinder → Tisch. Oder benutze die Knöpfe.',
              zh: '在 3D 画面里点击物体：桌上 → 电子秤 → 量筒 → 桌上。也可以用下面的按钮。',
              en: 'Click a body in the 3D view: table → balance → cylinder → table. Or use the buttons.' }
  };

  function compute(st) {
    const res = { m: st.onScale ? BODIES[st.onScale].m : null, shift: 0, floats: false };
    if (st.inCyl) {
      const b = BODIES[st.inCyl], rho = b.m / b.V;
      res.floats = rho < RHO_W && !st.pin;
      res.shift = res.floats ? b.m / RHO_W : b.V;    // a floating body displaces its own mass of water
    }
    res.level = V0 + res.shift;
    return res;
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.density = function (init) {
    const st = Object.assign({ sel: 'alu1', onScale: null, inCyl: null, pin: false, meas: {}, records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, status, tableBox, recBtn, clrBtn, hint, btn = {};
    const locked = k => st.locked.includes(k);
    const fmtG = m => `${N(m, 1)} g`;
    const fmtV = V => `${N(V, 0)} cm³`;
    const fmtRho = r => `${N(r, 2)} g/cm³`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.sel = Controls.segmented({ label: () => T(STR.sel), options: Object.keys(BODIES).map(k => ({ value: k, label: () => T(BODIES[k].name) })),
        value: st.sel, onChange: v => { st.sel = v; update(); } });
      ctl.sel.el.classList.add('is-many');
      ctl.pin = Controls.toggle({ label: () => T(STR.pin), value: st.pin, onChange: v => { st.pin = v; update(); } });
      btn.scale = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.place(st.sel, 'scale') });
      btn.cyl = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.place(st.sel, 'cyl') });
      btn.table = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.place(st.sel, 'table') });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.sel.el, el('div', { class: 'ray-rec' }, btn.scale, btn.cyl, btn.table), ctl.pin.el),
        status, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function measure() {
      // whatever is on the balance / in the cylinder right now is "measured"
      if (st.onScale) st.meas[st.onScale] = Object.assign({}, st.meas[st.onScale], { m: BODIES[st.onScale].m });
      if (st.inCyl) st.meas[st.inCyl] = Object.assign({}, st.meas[st.inCyl], { V: st.res.shift });
    }

    function update(silent) {
      if (st.onScale && st.onScale === st.inCyl) st.inCyl = null;
      if (!st.inCyl || BODIES[st.inCyl].mat !== 'wood') st.pin = false;
      st.res = compute(st);
      measure();
      st.res.selMeas = st.meas[st.sel] || {};
      draw();
      ctl.sel.set(st.sel); ctl.sel.disable(locked('sel'));
      ctl.pin.set(st.pin); ctl.pin.disable(locked('pin'));
      ctl.pin.el.style.display = st.inCyl && BODIES[st.inCyl].mat === 'wood' ? '' : 'none';
      const where = st.onScale === st.sel ? 'scale' : st.inCyl === st.sel ? 'cyl' : 'table';
      btn.scale.disabled = where === 'scale' || locked('scale');
      btn.cyl.disabled = where === 'cyl' || locked('cyl');
      btn.table.disabled = where === 'table' || (where === 'scale' ? locked('scale') : locked('cyl'));
      const sm = st.res.selMeas;
      recBtn.disabled = locked('record') || sm.m == null || sm.V == null;
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg).textContent = s; };

    function drawGraph() {
      // m (g, vertical 0…170) over V (cm³, horizontal 0…25)
      const X = V => 80 + V * 21, Y = m => 262 - m * 1.4;
      S('rect', { x: X(0), y: Y(170), width: 25 * 21, height: 170 * 1.4, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let V = 0; V <= 25; V += 5) { S('line', { x1: X(V), y1: Y(0), x2: X(V), y2: Y(170), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(X(V), 282, String(V)); }
      for (let m = 0; m <= 160; m += 20) { S('line', { x1: X(0), y1: Y(m), x2: X(25), y2: Y(m), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(60, Y(m) + 5, String(m)); }
      txt(X(25) - 4, 298, 'V / cm³', { 'text-anchor': 'end' });
      txt(44, Y(170) - 8, 'm / g', { 'text-anchor': 'start' });
      const mats = [...new Set(st.records.map(r => BODIES[r.key].mat))];
      mats.forEach((mk, i) => {
        const pts = st.records.filter(r => BODIES[r.key].mat === mk);
        const c = MATS[mk].color;
        // straight line through the origin: rho = Σ m·V / Σ V²
        const rho = pts.reduce((a, p) => a + p.m * p.V, 0) / pts.reduce((a, p) => a + p.V * p.V, 0);
        const Vend = Math.min(25, 170 / rho);
        S('line', { x1: X(0), y1: Y(0), x2: X(Vend), y2: Y(rho * Vend), stroke: c, 'stroke-width': 2, opacity: 0.55 }, svg);
        pts.forEach(p => S('circle', { cx: X(p.V), cy: Y(p.m), r: 5, fill: c }, svg));
        S('circle', { cx: X(0.9), cy: Y(160) + i * 20, r: 5, fill: c }, svg);
        txt(X(0.9) + 11, Y(160) + i * 20 + 5, `${T(MATS[mk].name)}${pts.length >= 1 ? '  ρ ≈ ' + N(rho, 1) + ' g/cm³' : ''}`, { 'text-anchor': 'start' });
      });
      txt(X(12.5), 18, T(STR.graph));
    }

    function draw() {
      svg.innerHTML = '';
      drawGraph();
      const r = st.res;
      status.classList.toggle('is-bad', r.floats);
      status.textContent = r.floats ? T(STR.floats) : '';
      const sm = r.selMeas;
      readout.textContent = `${T(STR.scale)}: ${fmtG(r.m == null ? 0 : r.m)}  ·  ${T(STR.cyl)}: ${N(r.level, 0)} ml`
        + `  ·  ${T(BODIES[st.sel].name)}: m = ${sm.m == null ? '?' : fmtG(sm.m)}, V = ${sm.V == null ? '?' : fmtV(sm.V)}`;
      btn.scale.textContent = T(STR.toScale);
      btn.cyl.textContent = T(STR.toCyl);
      btn.table.textContent = T(STR.toTable);
      recBtn.textContent = '＋ ' + T(STR.record);
      recBtn.title = recBtn.disabled ? T(STR.need) : '';
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, f) => tbl.append(el('tr', {}, el('th', { text: h }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T(STR.body), x => T(BODIES[x.key].name));
        row('m', x => fmtG(x.m)); row('V', x => fmtV(x.V)); row('ρ = m / V', x => fmtRho(x.m / x.V));
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      MATS, BODIES, V0,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (cfg.meas) st.meas = JSON.parse(JSON.stringify(cfg.meas));
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      /** Put body `k` on 'scale', into 'cyl' or back on the 'table'. */
      place(k, where) {
        const from = st.onScale === k ? 'scale' : st.inCyl === k ? 'cyl' : 'table';
        if (from === where) return;
        if ((from === 'scale' || where === 'scale') && locked('scale')) return;
        if ((from === 'cyl' || where === 'cyl') && locked('cyl')) return;
        if (from === 'scale') st.onScale = null;
        if (from === 'cyl') { st.inCyl = null; st.pin = false; }
        if (where === 'scale') st.onScale = k;
        if (where === 'cyl') { st.inCyl = k; st.pin = false; }
        if (!locked('sel')) st.sel = k;
        update();
      },
      /** 3D click: table → balance → cylinder → table; a locked balance is skipped. */
      cycle(k) {
        const from = st.onScale === k ? 'scale' : st.inCyl === k ? 'cyl' : 'table';
        if (locked('sel') && k !== st.sel) return;
        this.place(k, from === 'table' ? (locked('scale') ? 'cyl' : 'scale') : from === 'scale' ? 'cyl' : 'table');
      },
      togglePin() { if (locked('pin') || !st.inCyl || BODIES[st.inCyl].mat !== 'wood') return; st.pin = !st.pin; update(); },
      record() {
        const k = st.sel, sm = st.meas[k] || {};
        if (locked('record') || sm.m == null || sm.V == null) return;
        st.records = st.records.filter(x => x.key !== k).concat({ key: k, m: sm.m, V: sm.V }).slice(-12);
        update();
      },
      relabel() { ctl.sel.relabel(); ctl.pin.relabel(); draw(); }
    };
    return api_;
  };
})();
