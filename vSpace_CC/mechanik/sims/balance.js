/* Mechanik – beam balance (Balkenwaage) for Kl. 5–6. Objects go on the left pan, brass weights from a weight box
   (100, 50, 20, 20, 10, 5, 2, 2, 1 g) on the right pan. The beam tips towards the heavier side and stands level
   (pointer on the middle mark) when both masses are equal. Model: tilt angle = 10° · tanh(Δm / 8 g), Δm = left − right.
   This file holds the logic, the controls and the 2D view; sims/balance3d.js renders 3D.

   apply(cfg) keys: left [object keys], right [weight indices], objs [allowed objects], records, locked
                    (any of 'objs','weights','record')
   state.res = { mL, mR (g), diff, tilt (deg, + = left down), level (bool) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const WEIGHTS = [100, 50, 20, 20, 10, 5, 2, 2, 1];
  const OBJS = {
    eraser: { m: 23,  color: '#e2574c', name: { de: 'Radiergummi', zh: '橡皮', en: 'eraser' } },
    keys:   { m: 61,  color: '#c9a04a', name: { de: 'Schlüsselbund', zh: '一串钥匙', en: 'bunch of keys' } },
    stone:  { m: 87,  color: '#7d7468', name: { de: 'Stein', zh: '石块', en: 'stone' } },
    apple:  { m: 148, color: '#4f9a3a', name: { de: 'Apfel', zh: '苹果', en: 'apple' } },
    water:  { m: 100, color: '#4f9fe0', name: { de: 'Becher mit 100 ml Wasser (Becher 0 g gerechnet)', zh: '100 ml 水（不计杯重）', en: 'cup with 100 ml of water (cup counted as 0 g)' } }
  };

  const STR = {
    objs:   { de: 'Auf der linken Schale', zh: '左盘上放的物体', en: 'On the left pan' },
    weights:{ de: 'Wägestücke auf der rechten Schale', zh: '右盘上的砝码', en: 'Weights on the right pan' },
    clearW: { de: 'Alle Wägestücke zurück', zh: '砝码全部放回', en: 'All weights back' },
    record: { de: 'Masse eintragen', zh: '记录质量', en: 'Record mass' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    obj:    { de: 'Gegenstand', zh: '物体', en: 'Object' },
    sum:    { de: 'Summe der Wägestücke', zh: '砝码总质量', en: 'Sum of the weights' },
    left:   { de: 'links schwerer', zh: '左边重', en: 'left side heavier' },
    right:  { de: 'rechts schwerer', zh: '右边重', en: 'right side heavier' },
    level:  { de: 'im Gleichgewicht', zh: '平衡', en: 'balanced' },
    empty:  { de: 'leer', zh: '空', en: 'empty' },
    notLevel:{ de: 'Erst ins Gleichgewicht bringen!', zh: '请先使天平平衡！', en: 'Balance it first!' },
    hint:   { de: 'Im 3D-Bild: Klick auf einen Gegenstand legt ihn auf die linke Schale (oder zurück), Klick auf ein Wägestück im Kasten legt es auf die rechte Schale (oder zurück).',
              zh: '在 3D 画面中：点击物体，把它放到左盘上（或拿回来）；点击盒子里的砝码，把它放到右盘上（或放回）。',
              en: 'In the 3D view: click an object to put it on the left pan (or back), click a weight in the box to put it on the right pan (or back).' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.balance = function (init) {
    const st = Object.assign({ left: [], right: [], objs: Object.keys(OBJS), records: [], locked: [], note: false }, init);
    let api, svg, ctl = {}, readout, objBox, wBox, clrW, note, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 260', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      objBox = el('div', { class: 'seg', role: 'group' });
      wBox = el('div', { class: 'seg', role: 'group' });
      ctl.objCap = el('span', { class: 'ctl-label' });
      ctl.wCap = el('span', { class: 'ctl-label' });
      clrW = el('button', { type: 'button', class: 'link-btn', style: 'white-space:nowrap', onclick: () => { if (!locked('weights')) { st.right = []; update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(
        el('div', { class: 'lens-ctl' },
          el('div', { class: 'ctl ctl-seg is-many' }, ctl.objCap, objBox),
          el('div', { class: 'ctl ctl-seg is-many' }, ctl.wCap, wBox, clrW)),
        readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function compute() {
      const mL = st.left.reduce((s, k) => s + OBJS[k].m, 0);
      const mR = st.right.reduce((s, i) => s + WEIGHTS[i], 0);
      const diff = mL - mR;
      st.res = { mL, mR, diff, tilt: 10 * Math.tanh(diff / 8), level: diff === 0 && mL > 0 };
    }

    function update(silent) {
      st.left = st.left.filter((k, i, a) => OBJS[k] && a.indexOf(k) === i);
      st.right = st.right.filter((i, j, a) => i >= 0 && i < WEIGHTS.length && a.indexOf(i) === j).sort((a, b) => a - b);
      compute();
      draw();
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
      const cx = 320, py = 70, L = 200;
      const a = r.tilt * Math.PI / 180;     // + : left end down (screen y grows downwards)
      const lx = cx - L * Math.cos(a), ly = py + L * Math.sin(a), rx = cx + L * Math.cos(a), ry = py - L * Math.sin(a);
      S('rect', { x: cx - 70, y: 236, width: 140, height: 14, rx: 4, fill: 'var(--muted)' }, svg);
      S('line', { x1: cx, y1: py, x2: cx, y2: 236, stroke: 'var(--muted)', 'stroke-width': 8 }, svg);
      S('line', { x1: lx, y1: ly, x2: rx, y2: ry, stroke: 'var(--text, #333)', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg);
      S('circle', { cx, cy: py, r: 7, fill: '#c0392b' }, svg);
      // pointer and scale
      const pa = Math.PI / 2 - a, pl = 120;   // pointer fixed to the beam, swings to the right when the left side sinks
      for (let k = -5; k <= 5; k++) { const b = Math.PI / 2 + k * 0.05; S('line', { x1: cx + Math.cos(b) * 128, y1: py + Math.sin(b) * 128, x2: cx + Math.cos(b) * (k ? 136 : 142), y2: py + Math.sin(b) * (k ? 136 : 142), stroke: 'var(--muted)', 'stroke-width': k ? 1.5 : 3 }, svg); }
      S('line', { x1: cx, y1: py, x2: cx + Math.cos(pa) * pl, y2: py + Math.sin(pa) * pl, stroke: '#c0392b', 'stroke-width': 2.5 }, svg);
      // pans
      [[lx, ly, st.left.map(k => OBJS[k]), true], [rx, ry, st.right.map(i => WEIGHTS[i]), false]].forEach(([x, y, items, isL]) => {
        S('line', { x1: x, y1: y, x2: x - 50, y2: y + 90, stroke: 'var(--muted)' }, svg);
        S('line', { x1: x, y1: y, x2: x + 50, y2: y + 90, stroke: 'var(--muted)' }, svg);
        S('path', { d: `M${x - 62},${y + 90} Q${x},${y + 110} ${x + 62},${y + 90} Z`, fill: 'var(--muted)', opacity: 0.6 }, svg);
        if (isL) items.forEach((o, i) => S('circle', { cx: x - 30 + i * 18, cy: y + 80, r: 8 + Math.cbrt(o.m), fill: o.color }, svg));
        else items.forEach((m, i) => S('rect', { x: x - 44 + i * 10, y: y + 88 - (8 + Math.cbrt(m) * 3), width: 9, height: 8 + Math.cbrt(m) * 3, fill: '#c9a04a' }, svg));
        txt(x, y + 132, isL ? (st.left.length ? st.left.map(k => T(OBJS[k].name).split(' (')[0]).join(' + ') : T(STR.empty)) : `${N(r.mR)} g`, { 'font-weight': 600 });
      });
      const state = r.mL === 0 && r.mR === 0 ? '' : r.diff > 0 ? T(STR.left) : r.diff < 0 ? T(STR.right) : T(STR.level);
      readout.textContent = `${T(STR.sum)}: ${N(r.mR)} g  ·  ${state}` + (r.level ? `  ⇒  m = ${N(r.mL)} g` : '');
      // controls (rebuilt each time: few buttons)
      ctl.objCap.textContent = T(STR.objs);
      ctl.wCap.textContent = T(STR.weights);
      objBox.innerHTML = '';
      st.objs.forEach(k => {
        const b = el('button', { type: 'button', 'aria-pressed': String(st.left.includes(k)), onclick: () => api_.toggleObj(k) }, T(OBJS[k].name).split(' (')[0]);
        b.disabled = locked('objs');
        objBox.append(b);
      });
      wBox.innerHTML = '';
      WEIGHTS.forEach((m, i) => {
        const b = el('button', { type: 'button', 'aria-pressed': String(st.right.includes(i)), onclick: () => api_.toggleWeight(i) }, `${m} g`);
        b.disabled = locked('weights');
        wBox.append(b);
      });
      clrW.textContent = T(STR.clearW);
      clrW.hidden = !st.right.length || locked('weights');
      note.textContent = T(STR.notLevel);
      note.style.display = st.note ? '' : 'none';
      recBtn.textContent = '＋ ' + T(STR.record);
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        tbl.append(el('tr', {}, el('th', { text: T(STR.obj) }), el('th', { text: 'm' })));
        st.records.forEach(x => tbl.append(el('tr', {}, el('td', { text: x.objs.map(k => T(OBJS[k].name).split(' (')[0]).join(' + ') }), el('td', { text: `${N(x.m)} g` }))));
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    const api_ = {
      get state() { return st; },
      OBJS, WEIGHTS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.left) st.left = cfg.left.slice();
        if (cfg.right) st.right = cfg.right.slice();
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        st.left = st.left.filter(k => st.objs.includes(k));
        st.note = false;
        update(true);
      },
      toggleObj(k) {
        if (locked('objs') || !st.objs.includes(k)) return;
        st.left = st.left.includes(k) ? st.left.filter(x => x !== k) : st.left.concat(k);
        st.note = false;
        update();
      },
      toggleWeight(i) {
        if (locked('weights')) return;
        st.right = st.right.includes(i) ? st.right.filter(x => x !== i) : st.right.concat(i);
        st.note = false;
        update();
      },
      record() {
        if (locked('record')) return;
        if (!st.res.level) { st.note = true; update(true); return; }
        const rec = { objs: st.left.slice().sort(), m: st.res.mL };
        st.records = st.records.filter(x => x.objs.join() !== rec.objs.join()).concat(rec).slice(-10);
        update();
      },
      relabel() { draw(); }
    };
    return api_;
  };
})();
