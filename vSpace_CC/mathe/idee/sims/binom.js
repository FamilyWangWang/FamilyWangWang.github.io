/* Mathematische Intuition – binomische Formeln / 完全平方（立方）公式 / binomial formulas.
   A square of side a + b (mode 'sq') or a cube of edge a + b (mode 'cube') is cut at a on every edge.
   'sq'  : 4 tiles  a², ab, ab, b²                → (a+b)² = a² + 2ab + b²
   'cube': 8 blocks a³, 3 × a²b, 3 × ab², b³       → (a+b)³ = a³ + 3a²b + 3ab² + b³
   explode (0…1) pulls the pieces apart; sort (0…1, animated) lines up equal pieces side by side.
   This file holds the logic, the controls and the 2D view (SVG); sims/binom3d.js renders 3D.

   apply(cfg) keys: mode, a, b, explode, sort (0 / 1, jumps), reset (clears seen), locked (any of 'mode', 'a', 'b', 'explode', 'sort')
   state: mode, a, b, explode, sort, target (running sort animation), seen ('explode-sq', 'explode-cube', 'sort-sq', 'sort-cube'),
          res { side, total, terms: [{ key, n, each, sum }] } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;

  const STR = {
    mode: { de: 'Form', zh: '形状', en: 'Shape' },
    sq: { de: 'Quadrat (a + b)²', zh: '正方形 (a + b)²', en: 'Square (a + b)²' },
    cube: { de: 'Würfel (a + b)³', zh: '正方体 (a + b)³', en: 'Cube (a + b)³' },
    explode: { de: 'Auseinanderziehen', zh: '拉开', en: 'Pull apart' },
    sort: { de: '▶ Gleiche Teile sortieren', zh: '▶ 把相同的块排在一起', en: '▶ Sort equal pieces' },
    unsort: { de: '◀ Wieder zusammensetzen', zh: '◀ 重新拼回去', en: '◀ Put back together' },
    pieces: { de: '{n} Teile', zh: '{n} 块', en: '{n} pieces' },
    check: { de: 'Probe: ({a} + {b}){p} = {s}{p} = {t}', zh: '验算：({a} + {b}){p} = {s}{p} = {t}', en: 'Check: ({a} + {b}){p} = {s}{p} = {t}' }
  };
  const COL = { A: '#2f6fae', AB: '#e0a530', ABB: '#5c9e6e', B: '#c44832' };
  const SUP = { 2: '²', 3: '³' };

  window.Sims = window.Sims || {};
  window.Sims.binom = function (init) {
    const st = Object.assign({ mode: 'sq', a: 3, b: 2, explode: 0, sort: 0, target: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btnSort, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    // the numbers are shown once the pieces were pulled apart or sorted in this mode
    const known = () => st.seen.includes('explode-' + st.mode) || st.seen.includes('sort-' + st.mode);

    function compute() {
      const { a, b } = st, s = a + b;
      const terms = st.mode === 'sq'
        ? [{ key: 'A', n: 1, each: a * a }, { key: 'AB', n: 2, each: a * b }, { key: 'B', n: 1, each: b * b }]
        : [{ key: 'A', n: 1, each: a ** 3 }, { key: 'AB', n: 3, each: a * a * b }, { key: 'ABB', n: 3, each: a * b * b }, { key: 'B', n: 1, each: b ** 3 }];
      terms.forEach(t => { t.sum = t.n * t.each; });
      st.res = { side: s, total: st.mode === 'sq' ? s * s : s ** 3, terms };
      if (st.explode >= 0.85) see('explode-' + st.mode);
      if (st.sort >= 0.999 && st.target == null) see('sort-' + st.mode);
    }

    function startSort(target) {
      if (locked('sort')) return;
      st.target = target; last = performance.now();
      if (!timer) timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.sort, s = 0.7 * dt;
        st.sort = Math.abs(d) <= s ? st.target : st.sort + Math.sign(d) * s;
        if (st.sort === st.target) st.target = null;
        update();
      }, 30);
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'binom-svg');
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode,
        options: [{ value: 'sq', label: () => T(STR.sq) }, { value: 'cube', label: () => T(STR.cube) }],
        onChange: v => { if (locked('mode')) return; st.mode = v; st.sort = 0; st.target = null; update(); } });
      ctl.a = Controls.stepper({ label: () => 'a', min: 1, max: 5, value: st.a, onChange: v => { if (locked('a')) return; st.a = v; update(); } });
      ctl.b = Controls.stepper({ label: () => 'b', min: 1, max: 4, value: st.b, onChange: v => { if (locked('b')) return; st.b = v; update(); } });
      ctl.explode = Controls.slider({ label: () => T(STR.explode), min: 0, max: 1, step: 0.01, value: st.explode,
        format: v => Math.round(v * 100) + ' %', onChange: v => { if (locked('explode')) return; st.explode = v; update(); } });
      btnSort = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => startSort(st.sort > 0.5 ? 0 : 1) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.a.el, ctl.b.el, ctl.explode.el, btnSort), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)', weight = 600) => {
        const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str;
        t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:${weight}`; return t;
      };
      svg.innerHTML = '';
      const { a, b } = st, r = st.res;
      if (!known()) {
        // before the pieces were looked at: only the outline with its sides (no answer given away)
        const W = 340, H = 230, s = 150, x0 = 40, y0 = 40;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        S_('rect', { x: x0, y: y0, width: s, height: s, style: 'fill:rgba(47,111,174,.12);stroke:#24302c;stroke-width:1.5;stroke-dasharray:5 4' });
        txt(x0 + s * a / (a + b) / 2, y0 - 10, 'a = ' + a, 12, 'middle', 'var(--muted)');
        txt(x0 + s * (a + b / 2) / (a + b), y0 - 10, 'b = ' + b, 12, 'middle', 'var(--muted)');
        S_('line', { x1: x0 + s * a / (a + b), x2: x0 + s * a / (a + b), y1: y0 - 4, y2: y0 + 4, style: 'stroke:#24302c;stroke-width:2' });
        txt(x0 + s + 24, y0 + s / 2 + 6, `(a + b)${st.mode === 'sq' ? '²' : '³'} = ?`, 16, 'start', 'var(--text)', 700);
        return;
      }
      const countsKnown = st.mode === 'sq' || st.seen.includes('sort-cube');
      if (st.mode === 'sq') {
        // the classic picture: square a + b cut into a², ab, ab, b²
        const W = 340, H = 250, u = 170 / (a + b), x0 = 40, y0 = 30;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const R = (x, y, w, h, col, lab) => {
          S_('rect', { x, y, width: w, height: h, style: `fill:${col};fill-opacity:.85;stroke:#24302c;stroke-width:1.5` });
          if (w > 18 && h > 14) txt(x + w / 2, y + h / 2 + 5, lab, 13, 'middle', '#fff');
        };
        R(x0, y0, a * u, a * u, COL.A, 'a²');
        R(x0 + a * u, y0, b * u, a * u, COL.AB, 'ab');
        R(x0, y0 + a * u, a * u, b * u, COL.AB, 'ab');
        R(x0 + a * u, y0 + a * u, b * u, b * u, COL.B, 'b²');
        txt(x0 + a * u / 2, y0 - 8, 'a = ' + a, 12, 'middle', 'var(--muted)');
        txt(x0 + a * u + b * u / 2, y0 - 8, 'b = ' + b, 12, 'middle', 'var(--muted)');
        // term list on the right
        const lx = x0 + 170 + 22;
        r.terms.forEach((t, i) => {
          const y = y0 + 22 + i * 34, name = t.key === 'A' ? 'a²' : t.key === 'B' ? 'b²' : '2ab';
          S_('rect', { x: lx, y: y - 13, width: 14, height: 14, rx: 2, style: `fill:${COL[t.key]}` });
          txt(lx + 20, y, `${name} = ${t.sum}`, 14, 'start');
        });
        txt(lx, y0 + 22 + 3 * 34 + 4, `Σ = ${r.total}`, 15, 'start', 'var(--text)', 700);
        txt(lx, y0 + 22 + 3 * 34 + 26, `= ${a + b}²`, 15, 'start', 'var(--text)', 700);
      } else {
        // the four kinds of blocks with their numbers
        const W = 340, H = 230;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const names = { A: 'a³', AB: 'a²b', ABB: 'ab²', B: 'b³' };
        r.terms.forEach((t, i) => {
          const y = 34 + i * 40;
          S_('rect', { x: 20, y: y - 16, width: 20, height: 20, rx: 3, style: `fill:${COL[t.key]}` });
          if (!countsKnown) { txt(50, y, `? × ${names[t.key]}`, 15, 'start'); return; }
          txt(50, y, `${t.n} × ${names[t.key]}`, 15, 'start');
          txt(150, y, `= ${t.n} × ${t.each}`, 15, 'start', 'var(--muted)', 500);
          txt(320, y, `= ${t.sum}`, 15, 'end');
        });
        if (!countsKnown) return;
        S_('line', { x1: 20, x2: 320, y1: 34 + 4 * 40 - 20, y2: 34 + 4 * 40 - 20, style: 'stroke:var(--line);stroke-width:1.5' });
        txt(20, 34 + 4 * 40 + 2, `1 + 3 + 3 + 1 = 8`, 14, 'start', 'var(--muted)', 500);
        txt(320, 34 + 4 * 40 + 2, `Σ = ${r.total} = ${a + b}³`, 15, 'end', 'var(--text)', 700);
      }
    }

    function update() {
      compute();
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode') || st.target != null);
      ['a', 'b'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || st.target != null || st.sort > 0); });
      ctl.explode.set(st.explode); ctl.explode.disable(locked('explode') || st.sort > 0);
      btnSort.textContent = st.sort > 0.5 ? T(STR.unsort) : T(STR.sort);
      btnSort.disabled = locked('sort') || st.target != null;
      const p = SUP[st.mode === 'sq' ? 2 : 3], n = st.mode === 'sq' ? 4 : 8;
      readout.textContent = !known() ? `(${st.a} + ${st.b})${p} = ?` : T(STR.pieces).replace('{n}', n) + ' · ' + T(STR.check).replace('{a}', st.a).replace('{b}', st.b)
        .replace(/\{p\}/g, p).replace('{s}', st.a + st.b).replace('{t}', st.res.total);
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      get known() { return known(); },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['mode', 'a', 'b', 'explode'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('sort' in cfg) { st.sort = cfg.sort; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      /** testing aid: finish a running sort animation */
      finish() { if (st.target != null) { st.sort = st.target; st.target = null; update(); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
