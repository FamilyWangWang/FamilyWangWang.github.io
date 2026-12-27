/* Optik – image in a plane mirror, studied with a glass plate (the classic "two candles" experiment).
   A burning candle stands in front of an upright glass plate, an unlit candle behind it. Looking into
   the plate you see the mirror image of the flame. If the unlit candle stands exactly where the image
   is, it seems to burn. This file holds the geometry, the controls and the 2D top view;
   sims/mirror3d.js renders the same state in 3D.

   Coordinates (cm, top view): plate along x = 0, front side x < 0. Candle 1 at (−g, 0),
   candle 2 at (b2, z2), observer's eye at (−55, ez). The image of candle 1 is at (g, 0).
   apply(cfg) keys: g, b2, z2, ez, rays (bool), records [{g, b}], locked (any of 'g','b2','z2','ez','rays','record') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const EYE_X = -55;
  const MATCH = 0.25;

  const STR = {
    g:     { de: 'Kerze 1 (brennt): Abstand zur Scheibe', zh: '蜡烛 1（点燃）：到玻璃板的距离', en: 'Candle 1 (lit): distance to the plate' },
    b2:    { de: 'Kerze 2: Abstand hinter der Scheibe', zh: '蜡烛 2：在玻璃板后的距离', en: 'Candle 2: distance behind the plate' },
    z2:    { de: 'Kerze 2: seitlich', zh: '蜡烛 2：左右位置', en: 'Candle 2: sideways' },
    ez:    { de: 'Beobachter: seitlich', zh: '观察者：左右位置', en: 'Observer: sideways' },
    rays:  { de: 'Lichtwege zeigen', zh: '显示光路', en: 'Show light paths' },
    record:{ de: 'Messwert eintragen', zh: '记录这组数据', en: 'Record reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    rowG:  { de: 'g (Kerze 1 vor der Scheibe)', zh: 'g（蜡烛 1 在板前）', en: 'g (candle 1 in front)' },
    rowB:  { de: 'b (Bild hinter der Scheibe)', zh: 'b（像在板后）', en: 'b (image behind)' },
    burns: { de: '✓ Kerze 2 scheint zu brennen!', zh: '✓ 蜡烛 2 好像被点燃了！', en: '✓ Candle 2 seems to be burning!' },
    notYet:{ de: 'Kerze 2 steht noch nicht am Ort des Bildes.', zh: '蜡烛 2 还没有放在像的位置上。', en: 'Candle 2 is not yet where the image is.' },
    need:  { de: 'Erst Kerze 2 an den Ort des Bildes stellen.', zh: '先把蜡烛 2 放到像的位置上。', en: 'First put candle 2 where the image is.' },
    pos:   { de: 'Kerze 1: {g} vor der Scheibe  ·  Kerze 2: {b} dahinter, {z} seitlich', zh: '蜡烛 1：板前 {g}  ·  蜡烛 2：板后 {b}，偏离 {z}', en: 'Candle 1: {g} in front of the plate  ·  Candle 2: {b} behind, {z} sideways' },
    plate: { de: 'Glasscheibe', zh: '玻璃板', en: 'glass plate' },
    eye:   { de: 'Auge', zh: '眼睛', en: 'eye' },
    image: { de: 'Bild', zh: '像', en: 'image' },
    hint:  { de: 'Ziehe die Kerzen im 3D-Bild über den Tisch – oder benutze die Schieberegler.',
             zh: '在 3D 画面里拖动桌上的蜡烛，或者使用滑块。',
             en: 'Drag the candles across the table in the 3D view – or use the sliders.' }
  };

  function compute(st) {
    const off = Math.hypot(st.b2 - st.g, st.z2);
    // reflection points on the plate for two points of the eye pupil
    const refl = [-1.5, 1.5].map(dz => {
      const E = [EYE_X, st.ez + dz], I = [st.g, 0];
      const t = -E[0] / (I[0] - E[0]);
      return { E, P: [0, E[1] + t * (I[1] - E[1])] };
    });
    return { off, match: off <= MATCH, refl };
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const VW = 640, VH = 280;
  const X = x => 40 + (x + 60) * 5.4;
  const Y = z => 140 + z * 4.4;

  window.Sims = window.Sims || {};
  window.Sims.mirror = function (init) {
    const st = Object.assign({ g: 20, b2: 32, z2: 6, ez: 14, rays: true, records: [], locked: [] }, init);
    let api, svg, g0, g1, gT, ctl = {}, readout, status, tableBox, recBtn, clrBtn, recNote, hint;
    const locked = k => st.locked.includes(k);
    const cm = v => `${N(v)} cm`;
    const R = (v, a, b) => Math.max(a, Math.min(b, Math.round(v * 2) / 2)) + 0;
    function clamp() { st.g = R(st.g, 5, 40); st.b2 = R(st.b2, 5, 40); st.z2 = R(st.z2, -15, 15); st.ez = R(st.ez, -25, 25); }

    function build(stage, controls) {
      svg = S('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', class: 'ray-svg lens-svg' });
      g0 = S('g', {}, svg); g1 = S('g', {}, svg); gT = S('g', { class: 'sim-text' }, svg);
      stage.append(svg);
      let drag = null;
      const at = ev => { const r = svg.getBoundingClientRect(); return [((ev.clientX - r.left) / r.width * VW - 40) / 5.4 - 60, ((ev.clientY - r.top) / r.height * VH - 140) / 4.4]; };
      svg.addEventListener('pointerdown', ev => {
        const [x, z] = at(ev);
        if (x < 0 && !locked('g') && Math.hypot(x + st.g, z) < 6) drag = 'c1';
        else if (x > 0 && !locked('b2') && Math.hypot(x - st.b2, z - st.z2) < 6) drag = 'c2';
        else return;
        svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener('pointermove', ev => { if (!drag) return; const [x, z] = at(ev); drag === 'c1' ? api_.moveCandle1(-x) : api_.moveCandle2(x, z); });
      svg.addEventListener('pointerup', () => { drag = null; });

      const sl = (k, min, max) => Controls.slider({ label: () => T(STR[k]), min, max, step: 0.5, value: st[k], format: cm, onChange: v => { st[k] = v; update(); } });
      ctl.g = sl('g', 5, 40); ctl.b2 = sl('b2', 5, 40); ctl.z2 = sl('z2', -15, 15); ctl.ez = sl('ez', -25, 25);
      ctl.rays = Controls.toggle({ label: () => T(STR.rays), value: st.rays, onChange: v => { st.rays = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      status = el('div', { class: 'lens-status' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      recNote = el('span', { class: 'sim-hint lens-recnote' });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ...Object.values(ctl).map(c => c.el)), status, readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn, recNote), tableBox, hint);
    }

    function update(silent) {
      clamp();
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      recBtn.disabled = locked('record') || !st.res.match;
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const line = (a, b, attrs, g = g1) => S('line', Object.assign({ x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]) }, attrs), g);
    const txt = (x, y, s, cls = 'ray-medium ray-small', anchor = 'middle') => { S('text', { x, y, 'text-anchor': anchor, class: cls }, gT).textContent = s; };
    function arrowMid(a, b) {
      const mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2, an = Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0])) * 180 / Math.PI;
      S('path', { d: 'M-7,-5 L5,0 L-7,5 z', fill: 'var(--ray)', transform: `translate(${mx},${my}) rotate(${an})` }, g1);
    }

    function draw() {
      [g0, g1, gT].forEach(g => { g.innerHTML = ''; });
      const res = st.res;
      // plate
      S('rect', { x: X(0) - 3, y: Y(-28), width: 6, height: 56 * 4.4, rx: 2, fill: 'var(--medium)', stroke: 'var(--medium-line)', 'stroke-width': 1.5 }, g0);
      txt(X(0) + 8, Y(-25), T(STR.plate), 'ray-medium ray-small', 'start');
      // perpendicular helper line candle1 → image
      line([-st.g, 0], [st.hideImg ? 0 : st.g, 0], { stroke: 'var(--muted)', 'stroke-width': 1, 'stroke-dasharray': '3 5' }, g0);
      // rays
      if (st.rays) {
        res.refl.forEach(({ E, P }) => {
          line([-st.g, 0], P, { stroke: 'var(--ray)', 'stroke-width': 2 });
          line(P, E, { stroke: 'var(--ray)', 'stroke-width': 2 });
          line(P, [st.g, 0], { stroke: 'var(--ray)', 'stroke-width': 1.6, 'stroke-dasharray': '6 5', opacity: 0.8 });
        });
        arrowMid([-st.g, 0], res.refl[0].P);
        arrowMid(res.refl[0].P, res.refl[0].E);
      }
      // image (virtual)
      if (!st.hideImg) S('circle', { cx: X(st.g), cy: Y(0), r: 7, fill: 'none', stroke: '#e07b12', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, g1);
      if (!st.hideImg) txt(X(st.g), Y(0) + 26, T(STR.image));
      // candle 2
      S('circle', { cx: X(st.b2), cy: Y(st.z2), r: 8, fill: '#efe6cf', stroke: '#9b8c66', 'stroke-width': 1.5 }, g1);
      if (res.match) S('circle', { cx: X(st.b2), cy: Y(st.z2), r: 4, fill: '#ffae3b' }, g1);
      txt(X(st.b2) + 12, Y(st.z2) - 10, '2', 'ray-medium', 'start');
      // candle 1
      S('circle', { cx: X(-st.g), cy: Y(0), r: 8, fill: '#efe6cf', stroke: '#9b8c66', 'stroke-width': 1.5 }, g1);
      S('circle', { cx: X(-st.g), cy: Y(0), r: 4.5, fill: '#ffae3b' }, g1);
      txt(X(-st.g) - 12, Y(0) - 10, '1', 'ray-medium', 'end');
      // eye
      const eg = S('g', { transform: `translate(${X(EYE_X)},${Y(st.ez)})` }, g1);
      S('ellipse', { rx: 9, ry: 14, fill: '#fff', stroke: 'var(--text)', 'stroke-width': 1.5 }, eg);
      S('circle', { cx: 4, r: 4.5, fill: '#2c5d8a' }, eg);
      txt(X(EYE_X), Y(st.ez) + (st.ez > 15 ? -22 : 32), T(STR.eye));
      // distances
      const dy = VH - 12;
      [[-st.g, 0, 'g'], [0, st.g, 'b']].slice(0, st.hideImg ? 1 : 2).forEach(([a, b, s]) => {
        S('line', { x1: X(a), y1: dy, x2: X(b), y2: dy, stroke: 'var(--muted)', 'stroke-width': 1.2 }, g0);
        [a, b].forEach(x => S('line', { x1: X(x), y1: dy - 5, x2: X(x), y2: dy + 5, stroke: 'var(--muted)', 'stroke-width': 1.2 }, g0));
        txt((X(a) + X(b)) / 2, dy - 6, s);
      });

      status.textContent = T(res.match ? STR.burns : STR.notYet);
      status.classList.toggle('is-sharp', res.match);
      readout.textContent = T(STR.pos).replace('{g}', cm(st.g)).replace('{b}', cm(st.b2)).replace('{z}', cm(st.z2));
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      recNote.textContent = res.match ? '' : T(STR.need);
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        tbl.append(el('tr', {}, el('th', { text: T(STR.rowG) }), ...st.records.map(r => el('td', { text: cm(r.g) }))));
        tbl.append(el('tr', {}, el('th', { text: T(STR.rowB) }), ...st.records.map(r => el('td', { text: cm(r.b) }))));
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', status.textContent);
    }

    const api_ = {
      get state() { return st; },
      EYE_X,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) { Object.assign(st, cfg); st.hideImg = !!cfg.hideImg; if (cfg.records) st.records = cfg.records.slice(); if (!cfg.locked) st.locked = []; update(true); },
      moveCandle1(g) { if (locked('g')) return; const o = st.g; st.g = g; clamp(); if (st.g !== o) update(); },
      moveCandle2(x, z) {
        const o = [st.b2, st.z2];
        if (!locked('b2')) st.b2 = x;
        if (!locked('z2')) st.z2 = z;
        clamp();
        // dragging: snap onto the image when close (like feeling for the right spot)
        if (!locked('b2') && !locked('z2') && Math.hypot(st.b2 - st.g, st.z2) <= 2) { st.b2 = st.g; st.z2 = 0; }
        if (st.b2 !== o[0] || st.z2 !== o[1]) update();
      },
      moveEye(z) { if (locked('ez')) return; const o = st.ez; st.ez = z; clamp(); if (st.ez !== o) update(); },
      record() {
        if (locked('record') || !st.res.match) return;
        st.records = st.records.filter(r => r.g !== st.g).concat({ g: st.g, b: st.b2 }).sort((p, q) => p.g - q.g).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
