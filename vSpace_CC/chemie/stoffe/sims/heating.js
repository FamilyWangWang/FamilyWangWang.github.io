/* Stoffe und Teilchen – Reinstoff oder Gemisch? Heizkurve und Teilchenmodell / 纯净物还是混合物？加热曲线和粒子模型.
   1 g sample heated with constant power from −20 °C; x-axis = energy supplied Q in J (time at constant heating).
   pure water: ice c = 2.1 J/(g·K) to 0 °C (42 J), melting 334 J at 0 °C, water c = 4.19 to 100 °C (419 J),
               boiling 2257 J at 100 °C, steam c = 2.0 to 120 °C (40 J) → total 3092 J. Flat plateaus.
   salt water (about 3.5 % salt, simplified model): melts gradually from −20 °C until it is completely liquid at
               −1.9 °C (334 J; really, brine pockets form from about −21 °C),
               liquid c ≈ 3.9 to 100.6 °C, boils over 100.6 … 104 °C while 85 % of the water evaporates; the salt stays.
   Returned per Q: temperature and the fractions solid / liquid / gas (for the 3D particle box).
   This file holds the model, controls and the heating curve; heating3d.js renders the particles.

   apply(cfg) keys: sample ('pure' | 'salt'), samples, Q, reset, locked (any of 'sample', 'run')
   state: sample, Q, running, curves {pure: [[Q, T]], salt: [...]}, seen ('run|pure', 'run|salt') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  // segments: [Q length, T start, T end, solid fraction start→end, gas fraction start→end]
  const SEG = {
    pure: [[42, -20, 0, 1, 1, 0, 0], [334, 0, 0, 1, 0, 0, 0], [419, 0, 100, 0, 0, 0, 0], [2257, 100, 100, 0, 0, 0, 1], [40, 100, 120, 0, 0, 1, 1]],
    salt: [[334, -20, -1.9, 1, 0, 0, 0], [399, -1.9, 100.6, 0, 0, 0, 0], [1918, 100.6, 104, 0, 0, 0, 0.85]]
  };
  const QMAX = { pure: 3092, salt: 2651 };
  function at(sample, Q) {
    let q = Q;
    for (const [L, t0, t1, s0, s1, g0, g1] of SEG[sample]) {
      if (q <= L) { const f = q / L; return { T: t0 + (t1 - t0) * f, solid: s0 + (s1 - s0) * f, gas: g0 + (g1 - g0) * f }; }
      q -= L;
    }
    const last = SEG[sample][SEG[sample].length - 1];
    return { T: last[2], solid: last[4], gas: last[6] };
  }
  const STR = {
    sample: { de: 'Probe', zh: '样品', en: 'Sample' }, pure: { de: 'reines Wasser', zh: '纯水', en: 'pure water' }, salt: { de: 'Salzwasser', zh: '盐水', en: 'salt water' },
    run: { de: '▶ Heizen', zh: '▶ 加热', en: '▶ Heat' }, pause: { de: '❚❚ Pause', zh: '❚❚ 暂停', en: '❚❚ Pause' }, again: { de: 'Neu (−20 °C)', zh: '重新开始（−20 °C）', en: 'Again (−20 °C)' },
    read: { de: 'ϑ = {t} °C · zugeführt {q} J · {state}', zh: 'ϑ = {t} °C · 已提供 {q} J · {state}', en: 'ϑ = {t} °C · supplied {q} J · {state}' },
    s: { de: 'fest', zh: '固态', en: 'solid' }, sl: { de: 'schmilzt', zh: '正在熔化', en: 'melting' }, l: { de: 'flüssig', zh: '液态', en: 'liquid' }, lg: { de: 'siedet', zh: '正在沸腾', en: 'boiling' }, g: { de: 'gasförmig', zh: '气态', en: 'gas' },
    axQ: { de: 'zugeführte Energie Q in J (gleichmäßig geheizt)', zh: '提供的能量 Q / J（匀速加热）', en: 'energy supplied Q in J (steady heating)' }
  };

  window.Sims = window.Sims || {};
  window.Sims.heating = function (init) {
    const st = Object.assign({ sample: 'pure', samples: ['pure', 'salt'], Q: 0, running: false, curves: {}, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, bRun, bAgain, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const cur = () => at(st.sample, st.Q);

    function tick() {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      st.Q = Math.min(QMAX[st.sample], st.Q + dt * QMAX[st.sample] / 24);
      const c = st.curves[st.sample] = st.curves[st.sample] || [];
      c.push([st.Q, cur().T]);
      if (st.Q >= QMAX[st.sample]) { st.running = false; clearInterval(timer); timer = null; see('run|' + st.sample); }
      update();
    }
    function toggle() {
      if (locked('run')) return;
      if (st.Q >= QMAX[st.sample]) return;
      st.running = !st.running;
      if (st.running && !timer) { last = performance.now(); if (!st.curves[st.sample] || !st.Q) st.curves[st.sample] = [[0, at(st.sample, 0).T]]; timer = setInterval(tick, 40); }
      if (!st.running && timer) { clearInterval(timer); timer = null; }
      update();
    }
    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 330 190');
      stage.append(svg);
      ctl.sample = Controls.segmented({ label: () => T_(STR.sample), options: ['pure', 'salt'].map(k => ({ value: k, label: () => T_(STR[k]) })), value: st.sample,
        onChange: v => { if (locked('sample') || st.running) return; st.sample = v; st.Q = 0; update(); } });
      bRun = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: toggle });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('run') || st.running) return; st.Q = 0; st.curves[st.sample] = []; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.sample.el, bRun, bAgain), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const L = 36, R = 320, Tp = 14, B = 156, X = q => L + (R - L) * q / 3100, Y = t => B - (B - Tp) * (t + 30) / 160, css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
      for (let t = -20; t <= 120; t += 20) { S_('line', { x1: L, y1: Y(t), x2: R, y2: Y(t), style: `stroke:${t === 0 || t === 100 ? '#cbb8ea' : '#e2ddd2'}` }); txt(L - 4, Y(t) + 4, String(t).replace('-', '−'), css, 'end'); }
      for (let q = 0; q <= 3000; q += 1000) txt(X(q), B + 12, String(q), css);
      txt(L, Tp - 4, 'ϑ / °C', css, 'start'); txt((L + R) / 2, B + 26, T_(STR.axQ), css);
      [['pure', '#2f6fae'], ['salt', '#d0632c']].forEach(([k, c]) => {
        const p = st.curves[k];
        if (p && p.length > 1) S_('polyline', { points: p.map(([q, t]) => `${X(q).toFixed(1)},${Y(t).toFixed(1)}`).join(' '), style: `fill:none;stroke:${c};stroke-width:2;opacity:${k === st.sample ? 1 : 0.45}` });
        if (p && p.length) { const l = p[p.length - 1]; txt(Math.min(R - 30, X(l[0]) + 4), Y(l[1]) - 5, T_(STR[k]), `font-size:9.5px;font-weight:700;fill:${c};font-family:var(--font)`, 'start'); }
      });
    }
    function stateName(c) { return c.solid > 0.999 ? 's' : c.solid > 0.001 ? 'sl' : c.gas < 0.001 ? 'l' : c.gas < 0.999 ? 'lg' : 'g'; } // salt water never becomes all gas: the salt stays
    function update() {
      ctl.sample.set(st.sample); ctl.sample.disable(locked('sample') || st.running);
      [...ctl.sample.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.samples.includes(['pure', 'salt'][i]) ? '' : 'none'; });
      bRun.textContent = T_(st.running ? STR.pause : STR.run); bRun.disabled = locked('run') || st.Q >= QMAX[st.sample];
      bAgain.textContent = T_(STR.again); bAgain.hidden = st.running || !st.Q || locked('run');
      const c = cur();
      readout.textContent = T_(STR.read).replace('{t}', N_(c.T).replace('-', '−')).replace('{q}', N_(st.Q, 0)).replace('{state}', T_(STR[stateName(c)]));
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      cur, at,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('samples' in cfg) st.samples = cfg.samples.slice();
        if ('sample' in cfg && cfg.sample !== st.sample) { st.sample = cfg.sample; st.Q = 0; }
        if ('Q' in cfg) st.Q = cfg.Q;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      toggle, finish() { if (st.running) st.Q = QMAX[st.sample] - 1; },
      relabel() { ctl.sample.relabel(); update(); }
    };
  };
})();
