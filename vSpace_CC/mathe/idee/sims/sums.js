/* Mathematische Intuition – Summen aus Bauklötzen / 积木求和 / sums built from blocks.
   'odd'  : the angles 1, 3, 5, … (2n − 1) cubes slide together into an n × n square     → 1 + 3 + … + (2n − 1) = n²
   'gauss': two staircases 1 + 2 + … + n, the second turned over, form an n × (n + 1) wall → 2 · (1 + … + n) = n(n + 1)
   'sq'   : six stepped pyramids 1² + 2² + … + n² fill an n × (n + 1) × (2n + 1) box      → 6 · (1² + … + n²) = n(n + 1)(2n + 1)
   join (0…1, animated) moves the pieces from their places on the table into the finished shape.
   This file holds the logic, the controls and the 2D view (SVG); sims/sums3d.js renders 3D.

   apply(cfg) keys: mode, n, join (0 / 1, jumps), reset (clears seen), locked (any of 'mode', 'n', 'join')
   state: mode, n, join, target, seen ('join-odd', 'join-gauss', 'join-sq'), res { sum, whole, text } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;

  const STR = {
    mode: { de: 'Summe', zh: '求和', en: 'Sum' },
    odd: { de: 'ungerade Zahlen', zh: '奇数', en: 'odd numbers' },
    gauss: { de: '1 + 2 + … + n', zh: '1 + 2 + … + n', en: '1 + 2 + … + n' },
    sq: { de: 'Quadratzahlen', zh: '平方数', en: 'square numbers' },
    n: { de: 'Anzahl n', zh: '项数 n', en: 'Number n' },
    join: { de: '▶ Zusammensetzen', zh: '▶ 拼起来', en: '▶ Put together' },
    split: { de: '◀ Auseinandernehmen', zh: '◀ 拆开', en: '◀ Take apart' }
  };
  const MAXN = { odd: 8, gauss: 8, sq: 5 };
  const sup2 = '²';

  function terms(mode, n) {
    const a = [];
    for (let k = 1; k <= n; k++) a.push(mode === 'odd' ? 2 * k - 1 : mode === 'gauss' ? k : k * k);
    return a;
  }
  const list = (mode, n) => {
    const t = mode === 'sq' ? terms('gauss', n).map(k => k + sup2) : terms(mode, n).map(String);
    return n <= 6 ? t.join(' + ') : t.slice(0, 3).join(' + ') + ' + … + ' + t[t.length - 1];
  };

  window.Sims = window.Sims || {};
  window.Sims.sums = function (init) {
    const st = Object.assign({ mode: 'odd', n: 4, join: 0, target: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btnJoin, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      st.n = Math.max(1, Math.min(MAXN[st.mode], st.n));
      const n = st.n, sum = terms(st.mode, n).reduce((s, x) => s + x, 0);
      const whole = st.mode === 'odd' ? n * n : st.mode === 'gauss' ? n * (n + 1) : n * (n + 1) * (2 * n + 1);
      st.res = { sum, whole };
      if (st.join >= 0.999 && st.target == null) see('join-' + st.mode);
    }

    function startJoin(target) {
      if (locked('join')) return;
      st.target = target; last = performance.now();
      if (!timer) timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.join, s = (st.mode === 'sq' ? 0.32 : 0.55) * dt;
        st.join = Math.abs(d) <= s ? st.target : st.join + Math.sign(d) * s;
        if (st.join === st.target) st.target = null;
        update();
      }, 30);
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'sums-svg');
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode,
        options: ['odd', 'gauss', 'sq'].map(v => ({ value: v, label: () => T(STR[v]) })),
        onChange: v => { if (locked('mode')) return; st.mode = v; st.join = 0; st.target = null; update(); } });
      ctl.mode.el.classList.add('ctl-wrap');
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 8, value: st.n, onChange: v => { if (locked('n')) return; st.n = v; st.join = 0; update(); } });
      btnJoin = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => startJoin(st.join > 0.5 ? 0 : 1) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.n.el, btnJoin), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)', weight = 600) => {
        const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str;
        t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:${weight}`; return t;
      };
      svg.innerHTML = '';
      const n = st.n, r = st.res, PAL = window.Sims.sums.PAL;
      if (!st.seen.includes('join-' + st.mode)) {
        // before the pieces were put together: just the sum (the shape is the discovery)
        const W = 340, H = 140;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        txt(20, 56, list(st.mode, n) + ' = ' + r.sum, 16, 'start');
        txt(20, 96, T({ de: 'Welche Form ergeben die Teile zusammen?', zh: '这些块拼起来是什么形状？', en: 'What shape do the pieces make together?' }), 13, 'start', 'var(--muted)', 500);
        return;
      }
      if (st.mode === 'odd' || st.mode === 'gauss') {
        // flat picture of the finished shape: n × n angles, or the n × (n + 1) wall of two staircases
        const W = 340, H = 220, rows = st.mode === 'odd' ? n : n + 1, u = Math.min(22, 170 / rows), x0 = 24, y0 = 20;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
          const col = st.mode === 'odd' ? PAL[Math.max(i, n - 1 - j) % PAL.length] : (j >= rows - 1 - i ? PAL[0] : PAL[1]);
          S_('rect', { x: x0 + i * u, y: y0 + j * u, width: u - 1.5, height: u - 1.5, rx: 2, style: `fill:${col}` });
        }
        const lx = x0 + n * u + 24;
        if (st.mode === 'odd') {
          txt(lx, y0 + 18, `${n} × ${n} = ${n * n}`, 16, 'start', 'var(--text)', 700);
          txt(lx, y0 + 46, T({ de: 'jeder Winkel: 2 mehr', zh: '每个直角：多 2 块', en: 'each angle: 2 more' }), 13, 'start', 'var(--muted)', 500);
        } else {
          txt(lx, y0 + 18, `${n} × ${n + 1} = ${n * (n + 1)}`, 16, 'start', 'var(--text)', 700);
          txt(lx, y0 + 46, `= 2 · ${r.sum}`, 15, 'start', 'var(--text)', 600);
        }
      } else {
        const W = 340, H = 200;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        txt(20, 36, `1² + … + ${n}² = ${r.sum}`, 16, 'start');
        txt(20, 76, `6 · ${r.sum} = ${6 * r.sum}`, 16, 'start');
        txt(20, 116, `${n} · ${n + 1} · ${2 * n + 1} = ${r.whole}`, 16, 'start');
        txt(20, 166, 'Σ k² = n(n+1)(2n+1) / 6', 15, 'start', '#2e8a6e', 700);
        for (let k = 0; k < 6; k++) S_('rect', { x: 250 + (k % 3) * 22, y: 24 + Math.floor(k / 3) * 22, width: 18, height: 18, rx: 3, style: `fill:${PAL[k]}` });
      }
    }

    function update() {
      compute();
      const busy = st.target != null;
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode') || busy);
      ctl.n.set(st.n); ctl.n.disable(locked('n') || busy);
      if (st.n >= MAXN[st.mode]) ctl.n.el.querySelectorAll('button')[1].disabled = true; // the pyramids stop at n = 5
      btnJoin.textContent = st.join > 0.5 ? T(STR.split) : T(STR.join);
      btnJoin.disabled = locked('join') || busy;
      const n = st.n, r = st.res, L = list(st.mode, n);
      readout.textContent = !st.seen.includes('join-' + st.mode) ? `${L} = ${r.sum}` : st.mode === 'odd' ? `${L} = ${r.sum} = ${n}²`
        : st.mode === 'gauss' ? `${L} = ${r.sum} = ${n} · ${n + 1} / 2`
        : `${L} = ${r.sum} = ${n} · ${n + 1} · ${2 * n + 1} / 6`;
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('mode' in cfg) st.mode = cfg.mode;
        if ('n' in cfg) st.n = cfg.n;
        if ('join' in cfg) { st.join = cfg.join; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      /** testing aid: finish a running animation */
      finish() { if (st.target != null) { st.join = st.target; st.target = null; update(); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };

  };
  window.Sims.sums.PAL = ['#2f6fae', '#e0a530', '#c44832', '#5c9e6e', '#8a5cb8', '#d9822b', '#3a9fb0', '#b5486f'];
})();
