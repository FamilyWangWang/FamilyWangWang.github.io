/* Wärmelehre – feeling temperature and the thermometer (Kl. 5–6). Two set-ups:
   'hands' Three bowls: cold (10 °C), lukewarm (25 °C), hot (40 °C). Each hand sits in a bowl or outside. The skin of a hand
           adapts to its water (time constant 20 s); what we feel is the difference water − skin:
           more than +3 K "warm", less than −3 K "cold", otherwise "neither". A button lets one minute pass.
   'calib' A liquid thermometer with no scale yet: a red-coloured liquid rises 1.5 mm per kelvin from 20 mm at 0 °C.
           It is dipped into ice water (0 °C), tap water (18 °C), water at body temperature (37 °C), hot tea (62 °C) or
           boiling water (100 °C). A ruler beside it reads the column height to 0.5 mm.
   This file holds the logic, the controls and the 2D view; sims/thermo3d.js renders 3D.

   apply(cfg) keys: mode, left / right ('cold'|'mid'|'hot'|'out'), skin [L, R] (°C), bath ('ice'|'tap'|'body'|'tea'|'boil'),
                    baths (allowed), marked (bool, show the °C scale), records, locked (any of 'mode','hands','wait','bath','record')
   state.res = { feel: ['warm'|'cold'|'none'|'', …], h (mm, shown), T (°C, true) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const BOWLS = { cold: 10, mid: 25, hot: 40 };
  const BATHS = {
    ice:  { T: 0,   short: { de: 'Eis', zh: '冰水', en: 'ice' }, name: { de: 'Eiswasser', zh: '冰水混合物', en: 'ice water' } },
    tap:  { T: 18,  short: { de: 'Leitung', zh: '自来水', en: 'tap' }, name: { de: 'Leitungswasser', zh: '自来水', en: 'tap water' } },
    body: { T: 37,  short: { de: 'Körper', zh: '温水', en: 'body' }, name: { de: 'Wasser mit Körpertemperatur', zh: '与体温相同的水', en: 'water at body temperature' } },
    tea:  { T: 62,  short: { de: 'Tee', zh: '热茶', en: 'tea' }, name: { de: 'heißer Tee', zh: '热茶', en: 'hot tea' } },
    boil: { T: 100, short: { de: 'kochend', zh: '沸水', en: 'boiling' }, name: { de: 'siedendes Wasser', zh: '沸水', en: 'boiling water' } }
  };
  const H0 = 20, K = 1.5, TAU = 20, SKIN0 = 27;
  const hOf = T => H0 + K * T;

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    hands: { de: 'Drei Schüsseln', zh: '三个水盆', en: 'Three bowls' },
    calib: { de: 'Thermometer eichen', zh: '给温度计标刻度', en: 'Calibrating a thermometer' },
    left:  { de: 'Linke Hand', zh: '左手', en: 'Left hand' },
    right: { de: 'Rechte Hand', zh: '右手', en: 'Right hand' },
    lS:    { de: 'L', zh: '左', en: 'L' },
    rS:    { de: 'R', zh: '右', en: 'R' },
    cold:  { de: 'kalt (links)', zh: '冷水（左）', en: 'cold (left)' },
    mid:   { de: 'lauwarm (Mitte)', zh: '温水（中）', en: 'lukewarm (middle)' },
    hot:   { de: 'heiß (rechts)', zh: '热水（右）', en: 'hot (right)' },
    out:   { de: 'draußen', zh: '不放入', en: 'out' },
    wait:  { de: '⏱ Eine Minute warten', zh: '⏱ 等一分钟', en: '⏱ Wait one minute' },
    feels: { de: 'fühlt sich an', zh: '感觉', en: 'feels' },
    warm:  { de: 'warm', zh: '热', en: 'warm' },
    coldF: { de: 'kalt', zh: '冷', en: 'cold' },
    none:  { de: 'weder warm noch kalt', zh: '不冷也不热', en: 'neither warm nor cold' },
    bath:  { de: 'Thermometer steckt in', zh: '温度计插在', en: 'The thermometer is in' },
    column:{ de: 'Länge der Flüssigkeitssäule', zh: '液柱长度', en: 'Length of the liquid column' },
    record:{ de: 'Messwert eintragen', zh: '记录数据', en: 'Record value' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    thermo:{ de: 'Thermometer', zh: '温度计', en: 'Thermometer' },
    water: { de: 'Wasser', zh: '水', en: 'Water' },
    hint:  { de: 'Im 3D-Bild: Klick auf eine Schüssel bzw. ein Gefäß – die Hand oder das Thermometer wandert dorthin.',
             zh: '在 3D 画面中：点击一个水盆或一个容器——手或温度计就会移到那里。',
             en: 'In the 3D view: click a bowl or a vessel – the hand or the thermometer moves there.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const feelOf = (place, skin) => {
    if (place === 'out') return '';
    const d = BOWLS[place] - skin;
    return d > 3 ? 'warm' : d < -3 ? 'coldF' : 'none';
  };

  window.Sims = window.Sims || {};
  window.Sims.thermo = function (init) {
    const st = Object.assign({ mode: 'hands', left: 'out', right: 'out', skin: [SKIN0, SKIN0], bath: 'tap', baths: Object.keys(BATHS),
      marked: false, records: [], locked: [], waited: 0 }, init);
    let api, svg, ctl = {}, readout, waitBtn, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const places = ['cold', 'mid', 'hot', 'out'];

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 260', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['hands', 'calib'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => { st.mode = v; update(); } });
      ctl.left = Controls.segmented({ label: () => T_(STR.left), options: places.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.left, onChange: v => api_.put('left', v) });
      ctl.right = Controls.segmented({ label: () => T_(STR.right), options: places.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.right, onChange: v => api_.put('right', v) });
      ctl.bath = Controls.segmented({ label: () => T_(STR.bath), options: Object.keys(BATHS).map(k => ({ value: k, label: () => T_(BATHS[k].name) })), value: st.bath, onChange: v => api_.setBath(v) });
      ['left', 'right', 'bath'].forEach(k => ctl[k].el.classList.add('is-many'));
      waitBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.wait(60) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.left.el, ctl.right.el, ctl.bath.el), el('div', { class: 'ray-rec' }, waitBtn), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function compute() {
      const T = BATHS[st.bath].T;
      st.res = { feel: [feelOf(st.left, st.skin[0]), feelOf(st.right, st.skin[1])], T, h: Math.round(hOf(T) * 2) / 2 };
    }

    function update(silent) {
      compute();
      draw();
      ['mode', 'left', 'right', 'bath'].forEach(k => ctl[k].set(st[k]));
      ctl.mode.disable(locked('mode')); ctl.left.disable(locked('hands')); ctl.right.disable(locked('hands')); ctl.bath.disable(locked('bath'));
      const hands = st.mode === 'hands';
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.left.el.style.display = ctl.right.el.style.display = hands ? '' : 'none';
      waitBtn.style.display = hands ? '' : 'none';
      waitBtn.disabled = locked('wait');
      ctl.bath.el.style.display = hands ? 'none' : '';
      ctl.bath.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.baths.includes(Object.keys(BATHS)[i]); });
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = hands || (locked('record') && !st.records.length) ? 'none' : '';
      tableBox.style.display = hands ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    function draw() {
      svg.innerHTML = '';
      if (st.mode === 'hands') {
        const COL = { cold: '#4f8fe0', mid: '#9db8c9', hot: '#e0704f' };
        ['cold', 'mid', 'hot'].forEach((k, i) => {
          const x = 110 + i * 210;
          S('path', { d: `M${x - 80},120 Q${x},210 ${x + 80},120 Z`, fill: COL[k], opacity: 0.55 }, svg);
          S('path', { d: `M${x - 80},120 Q${x},210 ${x + 80},120`, fill: 'none', stroke: 'var(--muted)', 'stroke-width': 3 }, svg);
          txt(x, 234, `${BOWLS[k]} °C`, { 'font-weight': 600 });
        });
        [['left', 0], ['right', 1]].forEach(([h, i]) => {
          const p = st[h];
          const x = p === 'out' ? (i ? 600 : 40) : 110 + places.indexOf(p) * 210 + (i ? 30 : -30);
          const y = p === 'out' ? 60 : 110;
          S('rect', { x: x - 16, y: y - 50, width: 32, height: 60, rx: 14, fill: '#e8b896', stroke: '#b5835f', 'stroke-width': 2 }, svg);
          // L / R on the hand itself (the full names are in the controls and the read-out); the space above the
          // hands stays free for what they feel
          txt(x, y - 14, T_(i ? STR.rS : STR.lS), { class: 'ray-small', 'font-weight': 700, fill: '#6b4226' });
          const f = st.res.feel[i];
          if (f) txt(x, 26 + i * 22, T_(STR[f]), { 'font-weight': 700, fill: f === 'warm' ? '#c0392b' : f === 'coldF' ? '#1f5fd6' : 'var(--muted)' });
        });
        const fs = st.res.feel.map((f, i) => f ? `${T_(i ? STR.right : STR.left)} ${T_(STR.feels)}: ${T_(STR[f])}` : '').filter(Boolean);
        readout.textContent = fs.length ? fs.join('  ·  ') : '';
        waitBtn.textContent = T_(STR.wait);
      } else {
        // thermometer with an (optional) scale
        const x = 200, yBot = 240, mmPx = 1.2;   // 1 mm = 1.2 px
        const Y = h => yBot - h * mmPx;
        S('rect', { x: x - 10, y: Y(190), width: 20, height: 190 * mmPx, rx: 10, fill: 'var(--surface)', stroke: 'var(--muted)', 'stroke-width': 2 }, svg);
        S('circle', { cx: x, cy: yBot + 4, r: 16, fill: '#d23a2f' }, svg);
        S('rect', { x: x - 4, y: Y(hOf(st.res.T)), width: 8, height: hOf(st.res.T) * mmPx, fill: '#d23a2f' }, svg);
        // ruler (mm)
        for (let h = 0; h <= 190; h += 5) S('line', { x1: x + 30, y1: Y(h), x2: x + 30 + (h % 10 ? 8 : 16), y2: Y(h), stroke: 'var(--muted)', 'stroke-width': h % 10 ? 1 : 2 }, svg);
        for (let h = 0; h <= 190; h += 20) txt(x + 60, Y(h) + 5, h === 180 ? '180 mm' : String(h), { 'text-anchor': 'start' });   // unit at the top number
        if (st.marked) {
          const tl = [];
          for (let T = 0; T <= 100; T += 10) { S('line', { x1: x - 26, y1: Y(hOf(T)), x2: x - 12, y2: Y(hOf(T)), stroke: '#c0392b', 'stroke-width': 2 }, svg); tl.push(txt(x - 30, Y(hOf(T)) + 5, T === 100 ? '100 °C' : `${T}`, { 'text-anchor': 'end', fill: '#c0392b' })); }   // unit at the top number
          // marks 10 °C apart can be closer than one line of text (phone font): then only every 20 °C gets a number
          if (tl[0].getBBox().height > Math.abs(Y(hOf(10)) - Y(hOf(0)))) tl.forEach((t, i) => { if (i % 2) t.remove(); });
        }
        // vessel
        S('rect', { x: 400, y: 120, width: 160, height: 120, rx: 8, fill: '#6ab6ea', opacity: 0.35, stroke: 'var(--muted)' }, svg);
        txt(480, 110, T_(BATHS[st.bath].name), { 'font-weight': 600 });
        readout.textContent = `${T_(STR.column)}: ${N(st.res.h, 1)} mm` + (st.marked ? `  ·  ${T_(STR.thermo)}: ${N(st.res.T, 0)} °C` : '');
      }
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const row = (hd, f) => tbl.append(el('tr', {}, el('th', { text: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
        row(T_(STR.water), x => T_(BATHS[x.bath].name));
        row('h', x => `${N(x.h, 1)} mm`);
        if (st.records.some(x => x.T != null)) row(T_(STR.thermo), x => x.T != null ? `${N(x.T, 0)} °C` : '–');
        tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
      }
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent || T_(STR[st.mode]));
    }

    const api_ = {
      get state() { return st; },
      BOWLS, BATHS, hOf,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (cfg.skin) st.skin = cfg.skin.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      put(hand, place) {
        if (locked('hands') || !places.includes(place)) return;
        st[hand] = place;
        update();
      },
      wait(s) {
        if (locked('wait')) return;
        [st.left, st.right].forEach((p, i) => { const Tw = p === 'out' ? SKIN0 : BOWLS[p]; st.skin[i] = Tw + (st.skin[i] - Tw) * Math.exp(-s / TAU); });
        st.waited += s;
        update();
      },
      setBath(b) { if (locked('bath') || !st.baths.includes(b) || b === st.bath) return; st.bath = b; update(); },
      record() {
        if (locked('record') || st.mode !== 'calib') return;
        const rec = { bath: st.bath, h: st.res.h, T: st.marked ? st.res.T : null };
        st.records = st.records.filter(x => x.bath !== rec.bath).concat(rec).slice(-8);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
