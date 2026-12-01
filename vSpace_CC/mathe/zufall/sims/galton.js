/* Wahrscheinlichkeit – Galtonbrett / 高尔顿板 / Galton board.
   n rows of pegs (4…20). At every peg a ball goes right with probability p (0.5 upright, 0.7 with the board tilted)
   and left otherwise; it ends in bin k = number of right turns (0…n). P(k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ – the binomial
   distribution B(n, p) with expected value n · p. Random numbers from Math.random.
   One ball is animated ("1 Kugel"), × 10 animates ten, × 100 / × 1000 only add to the bins.
   This file holds the logic, the controls and the 2D chart (SVG); sims/galton3d.js renders 3D.

   Normal approximation (lesson P-D03): μ = n·p, σ = √(n·p·(1−p)); toggle 'normal' draws the Gauss curve
   φ(x) = e^(−(x−μ)²/(2σ²)) / (σ√(2π)) over the bars (bin width 1, so it is on the same scale), toggle 'band' shades
   μ ± 2σ and reports the measured share of balls in the bins inside the band.
   apply(cfg) keys: n, p, reset (clears bins and seen), theory (bool), nd (bool: offer the two toggles), normal (bool), band (bool),
                    locked (any of 'drop', 'many', 'n', 'p', 'theory', 'normal', 'band')
   state: n, p, balls, bins[0…n], paths (last animated paths, each an array of 0/1), dropId, theory, seen, res { mean } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const B = (n, p, k) => C(n, k) * p ** k * (1 - p) ** (n - k);

  const STR = {
    one: { de: '● 1 Kugel', zh: '● 1 个球', en: '● 1 ball' },
    many: { de: '× {n}', zh: '× {n}', en: '× {n}' },
    reset: { de: '↺ Leeren', zh: '↺ 清空', en: '↺ Empty' },
    n: { de: 'Reihen n', zh: '行数 n', en: 'Rows n' },
    p: { de: 'Brett', zh: '板子', en: 'Board' },
    p5: { de: 'gerade (p = 0,5)', zh: '竖直（p = 0.5）', en: 'upright (p = 0.5)' },
    p7: { de: 'geneigt (p = 0,7)', zh: '倾斜（p = 0.7）', en: 'tilted (p = 0.7)' },
    theory: { de: 'Wahrscheinlichkeiten zeigen', zh: '显示概率', en: 'Show probabilities' },
    rel: { de: 'relative Häufigkeit · Fach k = Zahl der Rechts-Abpraller', zh: '频率 · 第 k 格 = 向右弹的次数', en: 'relative frequency · bin k = number of bounces to the right' },
    info: { de: 'Kugeln: {b} · Mittelwert der Fächer: {m}', zh: '球数：{b} · 所落格子的平均值：{m}', en: 'Balls: {b} · mean bin: {m}' },
    infoT: { de: ' · Erwartungswert n · p = {e}', zh: ' · 期望 n · p = {e}', en: ' · expected value n · p = {e}' },
    normal: { de: 'Gauß-Kurve zeigen', zh: '显示高斯曲线', en: 'Show Gaussian curve' },
    band: { de: 'Bereich μ ± 2σ', zh: 'μ ± 2σ 范围', en: 'Range μ ± 2σ' },
    musig: { de: 'μ = n · p = {mu} · σ = √(n · p · (1 − p)) ≈ {s}', zh: 'μ = n · p = {mu} · σ = √(n · p · (1 − p)) ≈ {s}', en: 'μ = n · p = {mu} · σ = √(n · p · (1 − p)) ≈ {s}' },
    share: { de: 'In μ ± 2σ (Fächer {a} bis {b}): {h} von {n} Kugeln = {r} %', zh: '在 μ ± 2σ 内（第 {a} 到第 {b} 格）：{n} 个球中有 {h} 个 = {r} %', en: 'Within μ ± 2σ (bins {a} to {b}): {h} of {n} balls = {r} %' }
  };

  window.Sims = window.Sims || {};
  window.Sims.galton = function (init) {
    const st = Object.assign({ n: 6, p: 0.5, balls: 0, bins: [], paths: [], dropId: 0, theory: false, nd: false, normal: false, band: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btn1, btnM = [], btnR;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const clear = () => { st.balls = 0; st.bins = new Array(st.n + 1).fill(0); st.paths = []; };
    clear();

    function drop(n, animate) {
      const paths = [];
      for (let i = 0; i < n; i++) {
        const path = []; for (let r = 0; r < st.n; r++) path.push(Math.random() < st.p ? 1 : 0);
        st.bins[path.reduce((a, b) => a + b, 0)]++; st.balls++;
        if (animate) paths.push(path);
      }
      if (animate) { st.paths = paths; st.dropId++; }
      update();
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'galton-svg');
      stage.append(svg);
      btn1 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (!locked('drop')) drop(1, true); } });
      btnM = [10, 100, 1000].map(n => el('button', { type: 'button', class: 'btn btn-small', 'data-n': n, onclick: () => { if (!locked(n === 10 ? 'drop' : 'many')) drop(n, n === 10); } }));
      btnR = el('button', { type: 'button', class: 'link-btn', onclick: () => { clear(); update(); } });
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 4, max: 20, value: st.n, onChange: v => { if (locked('n')) return; st.n = v; clear(); update(); } });
      ctl.p = Controls.segmented({ label: () => T(STR.p), options: [{ value: 0.5, label: () => T(STR.p5) }, { value: 0.7, label: () => T(STR.p7) }], value: st.p,
        onChange: v => { if (locked('p')) return; st.p = v; clear(); update(); } });
      ctl.theory = Controls.toggle({ label: () => T(STR.theory), value: st.theory, onChange: v => { if (locked('theory')) return; st.theory = v; if (v) see('theory'); update(); } });
      ctl.normal = Controls.toggle({ label: () => T(STR.normal), value: st.normal, onChange: v => { if (locked('normal')) return; st.normal = v; if (v) see('normal'); update(); } });
      ctl.band = Controls.toggle({ label: () => T(STR.band), value: st.band, onChange: v => { if (locked('band')) return; st.band = v; if (v) see('band'); update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, btn1, ...btnM, btnR), el('div', { class: 'lens-ctl' }, ctl.n.el, ctl.p.el, ctl.theory.el, ctl.normal.el, ctl.band.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 13, anchor = 'middle', fill = 'var(--text)', w = 600) => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str; t.style.cssText = `font-size:${size * fs}px;fill:${fill};font-family:var(--font);font-weight:${w}`; };
      const W = 560, H = 260, gx = 46, gy = 28, gw = 490, gh = 190;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = '';
      const fs = window.matchMedia('(max-width: 600px)').matches ? 1.35 : 1; // phones: bigger text
      const n = st.n, maxT = Math.max(...st.bins.map((_, k) => B(n, st.p, k)));
      const ymax = Math.max(0.1, Math.ceil(Math.max(maxT, ...st.bins.map(c => st.balls ? c / st.balls : 0)) * 10 + 0.5) / 10);
      const Y = v => gy + gh - v / ymax * gh, bw = gw / (n + 1);
      const mu = n * st.p, sg = Math.sqrt(n * st.p * (1 - st.p)), Xc = k => gx + (k + 0.5) * bw;
      if (st.band) S_('rect', { x: Xc(mu - 2 * sg), y: gy, width: Xc(mu + 2 * sg) - Xc(mu - 2 * sg), height: gh, style: 'fill:#e3b552;opacity:.18' });
      for (let v = 0; v <= ymax + 1e-9; v += ymax > 0.4 ? 0.1 : 0.05) {
        S_('line', { x1: gx, x2: gx + gw, y1: Y(v), y2: Y(v), style: `stroke:var(--muted);opacity:${v ? 0.25 : 0.8}` });
        txt(gx - 6, Y(v) + 4, N_(v, 2), 12, 'end', 'var(--muted)', 500);
      }
      txt(gx, 14, T(STR.rel), 12, 'start', 'var(--muted)', 500);
      for (let k = 0; k <= n; k++) {
        const x = gx + k * bw, h = st.balls ? st.bins[k] / st.balls : 0;
        S_('rect', { x: x + 3, y: Y(h), width: bw - 6, height: gy + gh - Y(h), fill: '#2f6fae', opacity: 0.85 });
        if (st.theory) S_('line', { x1: x + 1, x2: x + bw - 1, y1: Y(B(n, st.p, k)), y2: Y(B(n, st.p, k)), stroke: '#e3b552', 'stroke-width': 4 });
        if (n <= 12 || k % 2 === 0) txt(x + bw / 2, gy + gh + 18, k, 14);
      }
      if (st.normal) {
        const pts = [];
        for (let i = 0; i <= 200; i++) { const x = -0.5 + (n + 1) * i / 200, f = Math.exp(-((x - mu) ** 2) / (2 * sg * sg)) / (sg * Math.sqrt(2 * Math.PI)); pts.push(`${Xc(x).toFixed(1)},${Y(Math.min(f, ymax)).toFixed(1)}`); }
        S_('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#c44832;stroke-width:3' });
      }
    }

    function update() {
      if (st.bins.length !== st.n + 1) clear();
      const mean = st.balls ? st.bins.reduce((s, c, k) => s + c * k, 0) / st.balls : 0;
      st.res = { mean };
      btn1.textContent = T(STR.one); btn1.disabled = locked('drop');
      btnM.forEach(b => { const nn = +b.dataset.n; b.textContent = T(STR.many).replace('{n}', nn); const lk = locked(nn === 10 ? 'drop' : 'many'); b.disabled = lk; b.style.display = lk ? 'none' : ''; });
      btnR.textContent = T(STR.reset); btnR.hidden = !st.balls || locked('drop');
      ctl.n.set(st.n); ctl.n.disable(locked('n'));
      ctl.p.set(st.p); ctl.p.disable(locked('p')); ctl.p.el.style.display = locked('p') && st.p === 0.5 ? 'none' : '';
      ctl.theory.set(st.theory); ctl.theory.disable(locked('theory')); ctl.theory.el.style.display = locked('theory') && !st.theory ? 'none' : '';
      readout.innerHTML = '';
      readout.append(el('div', { text: T(STR.info).replace('{b}', st.balls).replace('{m}', st.balls ? N_(mean, 2) : '–') + (st.theory ? T(STR.infoT).replace('{e}', N_(st.n * st.p, 1)) : '') }));
      const mu = st.n * st.p, sg = Math.sqrt(st.n * st.p * (1 - st.p));
      if (st.normal || st.band) readout.append(el('div', { text: T(STR.musig).replace('{mu}', N_(mu, 1)).replace('{s}', N_(sg, 2)) }));
      if (st.band) {
        const a = Math.max(0, Math.ceil(mu - 2 * sg - 1e-9)), b = Math.min(st.n, Math.floor(mu + 2 * sg + 1e-9));
        let h = 0; for (let k = a; k <= b; k++) h += st.bins[k];
        st.res.share = st.balls ? h / st.balls : 0;
        readout.append(el('div', { text: T(STR.share).replace('{a}', a).replace('{b}', b).replace('{h}', h).replace('{n}', st.balls).replace('{r}', st.balls ? N_(100 * h / st.balls, 1) : '–') }));
      }
      ctl.normal.set(st.normal); ctl.normal.disable(locked('normal')); ctl.normal.el.style.display = !st.nd || (locked('normal') && !st.normal) ? 'none' : '';
      ctl.band.set(st.band); ctl.band.disable(locked('band')); ctl.band.el.style.display = !st.nd || (locked('band') && !st.band) ? 'none' : '';
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      B,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.seen = []; }
        let changed = cfg.reset;
        ['n', 'p'].forEach(k => { if (k in cfg && cfg[k] !== st[k]) { st[k] = cfg[k]; changed = true; } });
        if (changed) clear();
        if ('theory' in cfg) st.theory = cfg.theory;
        if ('nd' in cfg) st.nd = cfg.nd;
        if ('normal' in cfg) st.normal = cfg.normal;
        if ('band' in cfg) st.band = cfg.band;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      drop,
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
