/* Mathematische Intuition – unendliche Summen / 无穷级数 / infinite sums.
   'half'  : a glass unit cube is filled piece by piece; piece i is half of what is still empty (cut along x, y, z in turn)
             → after k pieces ½ + ¼ + … + 1/2^k = 1 − 1/2^k, the gap 1/2^k shrinks below any bound → the infinite sum is 1.
   'eighth': the cube is split into 8 octants, 7 get one colour each, the 8th is split again (L levels)
             → every colour gets 1/8 + 1/64 + … ; the seven colours share the whole cube equally → each 1/7.
   This file holds the logic, the controls and the 2D view (SVG); sims/series3d.js renders 3D.

   apply(cfg) keys: mode, k (0…14), L (1…5), reset, locked (any of 'mode', 'k', 'L')
   state: mode, k, L, seen ('half8' once k ≥ 8, 'eighth3' once L ≥ 3), res { sum, gap, colour } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);

  const STR = {
    mode: { de: 'Versuch', zh: '实验', en: 'Experiment' },
    half: { de: 'immer die Hälfte', zh: '每次填一半', en: 'always half' },
    eighth: { de: 'sieben Farben', zh: '七种颜色', en: 'seven colours' },
    k: { de: 'Teile k', zh: '块数 k', en: 'Pieces k' },
    L: { de: 'Stufen', zh: '层数', en: 'Levels' },
    halfInfo: { de: '{k} Teile: Summe = 1 − 1/{p} = {s} · es fehlen noch 1/{p}', zh: '{k} 块：和 = 1 − 1/{p} = {s} · 还差 1/{p}', en: '{k} pieces: sum = 1 − 1/{p} = {s} · still missing 1/{p}' },
    halfNone: { de: 'Der Würfel ist noch leer.', zh: '正方体还是空的。', en: 'The cube is still empty.' },
    eighthInfo: { de: 'Jede Farbe: {terms} = {s} · noch offen: {g}', zh: '每种颜色：{terms} = {s} · 还剩：{g}', en: 'Each colour: {terms} = {s} · still open: {g}' }
  };
  const fmt = (x, d) => N_(x, d);

  window.Sims = window.Sims || {};
  window.Sims.series = function (init) {
    const st = Object.assign({ mode: 'half', k: 0, L: 1, seen: [], locked: [], added: 0 }, init);
    let api = null, ctl = {}, svg, readout;
    const locked = k => st.locked.includes(k);
    const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };

    function compute() {
      st.k = Math.max(0, Math.min(14, st.k)); st.L = Math.max(1, Math.min(5, st.L));
      if (st.mode === 'half') st.res = { sum: 1 - 2 ** -st.k, gap: 2 ** -st.k };
      else { const g = 8 ** -st.L; st.res = { sum: (1 - g) / 7, gap: g, colour: (1 - g) / 7 }; }
      if (st.mode === 'half' && st.k >= 8) see('half8');
      if (st.mode === 'eighth' && st.L >= 3) see('eighth3');
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'series-svg');
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode,
        options: ['half', 'eighth'].map(v => ({ value: v, label: () => T(STR[v]) })),
        onChange: v => { if (locked('mode')) return; st.mode = v; update(); } });
      ctl.k = Controls.stepper({ label: () => T(STR.k), min: 0, max: 14, value: st.k, onChange: v => { if (locked('k')) return; if (v > st.k) st.added++; st.k = v; update(); } });
      ctl.L = Controls.stepper({ label: () => T(STR.L), min: 1, max: 5, value: st.L, onChange: v => { if (locked('L')) return; st.L = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.k.el, ctl.L.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)', weight = 600) => {
        const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str;
        t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:${weight}`; return t;
      };
      svg.innerHTML = '';
      const W = 340, H = 170, PAL = window.Sims.series.PAL;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const x0 = 20, w = 300, y = 70, h = 30;
      // a bar from 0 to 1, filled with the pieces (half) or with one colour's share (eighth)
      S_('rect', { x: x0, y, width: w, height: h, style: 'fill:none;stroke:var(--text);stroke-width:1.5' });
      if (st.mode === 'half') {
        let a = 0;
        for (let i = 1; i <= st.k; i++) { const p = 2 ** -i; S_('rect', { x: x0 + a * w, y, width: Math.max(0.4, p * w - 1), height: h, style: `fill:${PAL[(i - 1) % PAL.length]}` }); a += p; }
        ['½', '¼', '⅛'].forEach((s, i) => { if (st.k > i) txt(x0 + (1 - 2 ** -i + 2 ** -(i + 1) / 2) * w, y + h / 2 + 5, s, 13, 'middle', '#fff'); });
        txt(x0, y + h + 20, '0', 12, 'middle', 'var(--muted)');
        txt(x0 + w, y + h + 20, '1', 12, 'middle', 'var(--muted)');
        txt(x0, 34, st.k ? `S = ${2 ** st.k - 1}/${2 ** st.k} ≈ ${fmt(st.res.sum, 6)}` : 'S = 0', 15, 'start');
        if (st.seen.includes('half8')) txt(x0, 152, 'S → 1', 15, 'start', '#2e8a6e', 700);
      } else {
        // one colour (blue): 1/8 + 1/64 + … compared with 1/7
        let a = 0;
        for (let l = 1; l <= st.L; l++) { const p = 8 ** -l; S_('rect', { x: x0 + a * w, y, width: Math.max(0.4, p * w - 0.5), height: h, style: `fill:${PAL[0]};fill-opacity:${1 - 0.15 * (l - 1)}` }); a += p; }
        const known = st.seen.includes('eighth3');
        if (known) {
          S_('line', { x1: x0 + w / 7, x2: x0 + w / 7, y1: y - 8, y2: y + h + 8, style: 'stroke:#c44832;stroke-width:2;stroke-dasharray:4 3' });
          txt(x0 + w / 7, y + h + 22, '1/7', 13, 'middle', '#c44832');
        }
        txt(x0, 34, `1/8 + 1/64 + … ≈ ${fmt(st.res.colour, 6)}`, 15, 'start');
        if (known) txt(x0, 152, `1/7 ≈ ${fmt(1 / 7, 6)}`, 15, 'start', '#2e8a6e', 700);
      }
    }

    function update() {
      compute();
      const m = st.mode;
      ctl.mode.set(m); ctl.mode.disable(locked('mode'));
      ctl.k.set(st.k); ctl.k.disable(locked('k')); ctl.k.el.style.display = m === 'half' ? '' : 'none';
      ctl.L.set(st.L); ctl.L.disable(locked('L')); ctl.L.el.style.display = m === 'eighth' ? '' : 'none';
      if (m === 'half') readout.textContent = st.k ? T(STR.halfInfo).replace('{k}', st.k).replace(/\{p\}/g, 2 ** st.k).replace('{s}', fmt(st.res.sum, 6)) : T(STR.halfNone);
      else {
        const terms = Array.from({ length: Math.min(st.L, 3) }, (_, i) => '1/' + 8 ** (i + 1)).join(' + ') + (st.L > 3 ? ' + …' : '');
        readout.textContent = T(STR.eighthInfo).replace('{terms}', terms).replace('{s}', fmt(st.res.colour, 6)).replace('{g}', '1/' + 8 ** st.L);
      }
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['mode', 'k', 'L'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
  window.Sims.series.PAL = ['#2f6fae', '#e0a530', '#c44832', '#5c9e6e', '#8a5cb8', '#d9822b', '#3a9fb0', '#b5486f'];
})();
