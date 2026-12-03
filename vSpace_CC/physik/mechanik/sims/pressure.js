/* Mechanik – pressure (Druck). Iron blocks (1 kg each, 10 cm × 5 cm × 2.5 cm) stand on a block of soft foam.
   Each block can lie on its large (50 cm²), medium (25 cm²) or small face (12.5 cm²); up to 3 blocks are stacked.
   The foam is treated like a spring: the depth of the dent is proportional to the pressure, d = 10 mm · p / (N/cm²).
   This file holds the physics, the controls and the 2D view (section + d–p graph); sims/pressure3d.js renders 3D.

   apply(cfg) keys: face ('large'|'medium'|'small'), n (1…3 blocks), seen (faces tried with one block), records,
                    locked (any of 'face','n','record')
   state.res = { F (N), A (cm²), p (N/cm²), pa (Pa), d (mm) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const G1 = 1 * 9.81;
  // footprint (cm) and height (cm) of one block for each face
  const FACES = {
    large:  { a: 10, b: 5, h: 2.5, A: 50 },
    medium: { a: 10, b: 2.5, h: 5, A: 25 },
    small:  { a: 5, b: 2.5, h: 10, A: 12.5 }
  };
  const DMM = 10;   // mm of dent per N/cm²

  const STR = {
    face:   { de: 'Quader steht auf', zh: '铁块放置方式', en: 'Block stands on' },
    large:  { de: 'großer Fläche', zh: '大面', en: 'large face' },
    medium: { de: 'mittlerer Fläche', zh: '中面', en: 'medium face' },
    small:  { de: 'kleiner Fläche', zh: '小面', en: 'small face' },
    n:      { de: 'Anzahl der Eisenquader (je 1 kg)', zh: '铁块个数（每个 1 kg）', en: 'Number of iron blocks (1 kg each)' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    force:  { de: 'Gewichtskraft', zh: '压力（重力）', en: 'Weight' },
    area:   { de: 'Auflagefläche', zh: '受力面积', en: 'Contact area' },
    depth:  { de: 'Eindrucktiefe', zh: '凹陷深度', en: 'Depth of the dent' },
    press:  { de: 'Druck', zh: '压强', en: 'Pressure' },
    foam:   { de: 'Schaumstoff', zh: '海绵', en: 'foam' },
    hint:   { de: 'Im 3D-Bild: Klick auf den Quader dreht ihn auf eine andere Fläche, Klick auf einen Quader neben dem Schaumstoff stellt ihn obendrauf.',
              zh: '在 3D 画面中：点击海绵上的铁块可以换一个面着地；点击海绵旁边的铁块，可以把它叠放上去。',
              en: 'In the 3D view: click the block on the foam to turn it onto another face; click a block next to the foam to stack it on top.' }
  };

  function compute(st) {
    const f = FACES[st.face], F = st.n * G1, p = F / f.A;
    return { F, A: f.A, p, pa: p * 10000, d: p * DMM };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.pressure = function (init) {
    const st = Object.assign({ face: 'large', n: 1, seen: [], records: [], locked: [] }, init);
    let api, svg, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const fmtN = F => `${N(F, 2)} N`;
    const fmtA = A => `${N(A, A % 1 ? 1 : 0)} cm²`;
    const fmtP = p => `${N(p, 2)} N/cm²`;
    const fmtPa = pa => `${N(Math.round(pa), 0)} Pa`;
    const fmtD = d => `${N(d, 1)} mm`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 310', role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      stage.append(svg);
      ctl.face = Controls.segmented({ label: () => T(STR.face), options: Object.keys(FACES).map(k => ({ value: k, label: () => `${T(STR[k])} (${fmtA(FACES[k].A)})` })),
        value: st.face, onChange: v => { st.face = v; update(); } });
      ctl.face.el.classList.add('is-many');
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 3, value: st.n, onChange: v => { st.n = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.face.el, ctl.n.el), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.n = Math.max(1, Math.min(3, Math.round(st.n)));
      if (!FACES[st.face]) st.face = 'large';
      if (st.n === 1 && !st.seen.includes(st.face)) st.seen = st.seen.concat(st.face);
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => { S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg).textContent = s; };

    function draw() {
      svg.innerHTML = '';
      const r = st.res, f = FACES[st.face];
      // section through the foam (front view), 6 px per cm; the dent is drawn 1.6 × deeper so it is easy to see
      const PX = 6, cx = 180, top = 226, fw = 36 * PX, fh = 6 * PX;
      const dpx = r.d / 10 * PX * 1.6;
      const half = f.a / 2 * PX;
      const pts = [];
      for (let x = -fw / 2; x <= fw / 2; x += 3) {
        const out = Math.max(0, Math.abs(x) - half);
        pts.push(`${cx + x},${top + dpx * Math.exp(-((out / 14) ** 2))}`);
      }
      S('path', { d: `M${cx - fw / 2},${top + fh} L${pts.join(' L')} L${cx + fw / 2},${top + fh} Z`, fill: '#f2d36b', stroke: '#b8962e' }, svg);
      txt(cx - fw / 2 + 8, top + fh - 8, T(STR.foam), { 'text-anchor': 'start', fill: '#6b5410' });
      // stack of blocks
      for (let i = 0; i < st.n; i++) {
        const y0 = top + dpx - (i + 1) * f.h * PX;
        S('rect', { x: cx - half, y: y0, width: 2 * half, height: f.h * PX, rx: 2, fill: '#4b5560', stroke: '#2b2f34' }, svg);
      }
      // depth marker
      S('line', { x1: cx + fw / 2 + 8, y1: top, x2: cx + fw / 2 + 24, y2: top, stroke: 'var(--muted)' }, svg);
      S('line', { x1: cx + half + 4, y1: top + dpx, x2: cx + fw / 2 + 24, y2: top + dpx, stroke: 'var(--muted)', 'stroke-dasharray': '3 3' }, svg);
      S('line', { x1: cx + fw / 2 + 16, y1: top, x2: cx + fw / 2 + 16, y2: top + dpx, stroke: '#c0392b', 'stroke-width': 2 }, svg);
      txt(cx + fw / 2 + 24, top + fh + 22, `d = ${fmtD(r.d)}`, { 'text-anchor': 'end', fill: '#c0392b', class: 'ray-medium' });
      // arrow F on top of the stack
      const ytop = top + dpx - st.n * f.h * PX;
      // a tall stack reaches the title line: shorter arrow, label beside the top block instead of above it
      const tall = ytop < 96;
      S('line', { x1: cx, y1: Math.max(ytop - 46, 36), x2: cx, y2: ytop - 12, stroke: '#1a9a4a', 'stroke-width': 3 }, svg);
      S('path', { d: `M${cx - 6},${ytop - 14} L${cx + 6},${ytop - 14} L${cx},${ytop - 3} Z`, fill: '#1a9a4a' }, svg);
      if (tall) txt(cx + half + 10, ytop + 20, `F = ${fmtN(r.F)}`, { 'text-anchor': 'start', fill: '#1a9a4a' });
      else txt(cx + 10, ytop - 30, `F = ${fmtN(r.F)}`, { 'text-anchor': 'start', fill: '#1a9a4a' });
      txt(cx - fw / 2, top + fh + 42, `A = ${fmtA(r.A)}`, { 'text-anchor': 'start' });

      // d–p graph on the right: p 0…2.5 N/cm², d 0…25 mm
      const X = p => 444 + p * 72, Y = d => 250 - d * 8;
      S('rect', { x: X(0), y: Y(25), width: 180, height: 200, fill: 'none', stroke: 'var(--line)' }, svg);
      for (let p = 0; p <= 2.5 + 1e-9; p += 0.5) {
        S('line', { x1: X(p), y1: Y(0), x2: X(p), y2: Y(25), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg);
        if (Math.abs(p - Math.round(p)) < 1e-9) txt(X(p), 270, String(p));
      }
      for (let d = 0; d <= 25; d += 5) {
        S('line', { x1: X(0), y1: Y(d), x2: X(2.5), y2: Y(d), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg);
        if (d % 10 === 0) txt(X(0) - 6, Y(d) + 5, String(d), { 'text-anchor': 'end' });
      }
      txt(X(2.5), 296, 'p / (N/cm²)', { 'text-anchor': 'end' });
      txt(X(0) + 4, Y(25) - 10, 'd / mm', { 'text-anchor': 'start' });
      st.records.forEach(x => S('circle', { cx: X(x.p), cy: Y(x.d), r: 5, fill: '#7a3fb0' }, svg));
      S('circle', { cx: X(r.p), cy: Y(r.d), r: 6, fill: 'none', stroke: '#c0392b', 'stroke-width': 2 }, svg);
      txt(cx - fw / 2, 24, `p = F / A = ${fmtP(r.p)}`, { 'text-anchor': 'start', fill: '#c0392b', class: 'ray-medium' });

      readout.textContent = `${T(STR.force)} F = ${fmtN(r.F)}  ·  ${T(STR.area)} A = ${fmtA(r.A)}  ·  ${T(STR.press)} p = ${fmtP(r.p)} = ${fmtPa(r.pa)}  ·  ${T(STR.depth)} d = ${fmtD(r.d)}`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (h, fn) => tbl.append(el('tr', {}, el('th', { text: h }), ...st.records.map(x => el('td', { text: fn(x) }))));
        row('F', x => fmtN(x.F)); row('A', x => fmtA(x.A)); row('p = F / A', x => fmtP(x.p)); row('d', x => fmtD(x.d));
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      FACES,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (cfg.seen) st.seen = cfg.seen.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      /** 3D: turn the stack onto the next face. */
      turn() { if (locked('face')) return; const k = Object.keys(FACES); st.face = k[(k.indexOf(st.face) + 1) % k.length]; update(); },
      setN(n) { if (locked('n')) return; st.n = n; update(); },
      record() {
        if (locked('record')) return;
        const r = st.res;
        const rec = { face: st.face, n: st.n, F: r.F, A: r.A, p: r.p, d: r.d };
        st.records = st.records.filter(x => !(x.face === rec.face && x.n === rec.n)).concat(rec).slice(-9);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
