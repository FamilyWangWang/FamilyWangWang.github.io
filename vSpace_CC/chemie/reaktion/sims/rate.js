/* Chemische Reaktionen – Reaktionsgeschwindigkeit / 反应速率 / rate of reaction.
   0.05 g magnesium in 50 mL hydrochloric acid (acid in excess): Mg + 2 HCl → MgCl2 + H2.
   0.05 g Mg = 2.06 mmol → 2.06 mmol H2 ≈ 49 mL at 20 °C (24 L/mol) – the final volume is the same in every run.
   Model (simplified, for comparison only): V(t) = 49 mL · (1 − e^(−k·t)),
     k = 0.02 /s · (c / 1 mol/L) · 2^((ϑ − 20 °C) / 10 K) · (6 for powder, 1 for ribbon)
   so the starting rate v₀ = 49 mL · k (ribbon, 1 mol/L, 20 °C: ≈ 1 mL/s). Time runs 24 × faster than real time;
   a run lasts 240 s of experiment time. Finished runs stay in the V–t diagram (up to 5).
   This file holds logic, controls and the diagram; rate3d.js renders 3D.

   apply(cfg) keys: c (0.5 | 1 | 2), temp (20 | 30 | 40), form ('ribbon' | 'powder'), runs (clear: []), reset, locked (any of 'c', 'temp', 'form', 'run')
   state: c, temp, form, t (s), running, runs [{c, temp, form, pts}], seen ('run|1|20|ribbon' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const VMAX = 49, TEND = 240, SPEED = 24;
  const STR = {
    c: { de: 'Konzentration der Salzsäure', zh: '盐酸浓度', en: 'Acid concentration' },
    temp: { de: 'Temperatur', zh: '温度', en: 'Temperature' },
    form: { de: 'Magnesium als', zh: '镁的形态', en: 'Magnesium as' }, ribbon: { de: 'Band', zh: '镁条', en: 'ribbon' }, powder: { de: 'Pulver', zh: '镁粉', en: 'powder' },
    run: { de: '▶ Magnesium hineingeben', zh: '▶ 放入镁', en: '▶ Add the magnesium' }, clear: { de: 'Diagramm leeren', zh: '清空图表', en: 'Clear diagram' },
    read: { de: 't = {t} s · V(H₂) = {v} mL · Anfangsgeschwindigkeit ≈ {r} mL/s', zh: 't = {t} s · V(H₂) = {v} mL · 初始速率 ≈ {r} mL/s', en: 't = {t} s · V(H₂) = {v} mL · starting rate ≈ {r} mL/s' },
    axT: { de: 't in s', zh: 't / s', en: 't in s' }, axV: { de: 'V(H₂) in mL', zh: 'V(H₂) / mL', en: 'V(H₂) in mL' }
  };
  const COLORS = ['#2f6fae', '#d0632c', '#3e8e4f', '#8e6cc9', '#b0892b'];

  window.Sims = window.Sims || {};
  window.Sims.rate = function (init) {
    const st = Object.assign({ c: 1, temp: 20, form: 'ribbon', t: 0, running: false, runs: [], seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, bRun, bClear, timer = null, last = 0, cur = null;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const k = () => 0.02 * st.c * Math.pow(2, (st.temp - 20) / 10) * (st.form === 'powder' ? 6 : 1);
    const vol = t => VMAX * (1 - Math.exp(-k() * t));
    const key = () => `run|${st.c}|${st.temp}|${st.form}`;

    function run() {
      if (locked('run') || st.running) return;
      st.running = true; st.t = 0; last = performance.now();
      cur = { c: st.c, temp: st.temp, form: st.form, pts: [[0, 0]] };
      st.runs.push(cur); if (st.runs.length > 5) st.runs.shift();
      timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        st.t = Math.min(TEND, st.t + dt * SPEED);
        cur.pts.push([st.t, vol(st.t)]);
        if (st.t >= TEND) { clearInterval(timer); timer = null; st.running = false; see(key()); }
        update();
      }, 40);
      update();
    }
    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 330 190');
      stage.append(svg);
      ctl.c = Controls.segmented({ label: () => T(STR.c), options: [0.5, 1, 2].map(v => ({ value: v, label: () => N_(v, v % 1 ? 1 : 0) + ' mol/L' })), value: st.c, onChange: v => { if (locked('c') || st.running) return; st.c = v; st.t = 0; update(); } });
      ctl.temp = Controls.segmented({ label: () => T(STR.temp), options: [20, 30, 40].map(v => ({ value: v, label: () => v + ' °C' })), value: st.temp, onChange: v => { if (locked('temp') || st.running) return; st.temp = v; st.t = 0; update(); } });
      ctl.form = Controls.segmented({ label: () => T(STR.form), options: ['ribbon', 'powder'].map(v => ({ value: v, label: () => T(STR[v]) })), value: st.form, onChange: v => { if (locked('form') || st.running) return; st.form = v; st.t = 0; update(); } });
      ['c', 'temp', 'form'].forEach(n => ctl[n].el.classList.add('ctl-wrap'));
      bRun = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: run });
      bClear = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (st.running) return; st.runs = []; st.t = 0; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.c.el, ctl.temp.el, ctl.form.el), el('div', { class: 'lens-ctl' }, bRun, bClear), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const L = 36, R = 228, Tp = 14, B = 160, X = t => L + (R - L) * t / TEND, Y = v => B - (B - Tp) * v / 60, css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
      for (let v = 0; v <= 60; v += 20) { S_('line', { x1: L, y1: Y(v), x2: R, y2: Y(v), style: 'stroke:#e2ddd2' }); txt(L - 4, Y(v) + 4, String(v), css, 'end'); }
      for (let t = 0; t <= TEND; t += 60) txt(X(t), B + 13, String(t), css);
      txt(L, Tp - 4, T(STR.axV), css, 'start'); txt((L + R) / 2, B + 26, T(STR.axT), css);
      st.runs.forEach((r, i) => {
        const col = COLORS[i % COLORS.length];
        S_('polyline', { points: r.pts.map(([t, v]) => `${X(t).toFixed(1)},${Y(v).toFixed(1)}`).join(' '), style: `fill:none;stroke:${col};stroke-width:2` });
        txt(R + 6, 24 + i * 16, `${N_(r.c, r.c % 1 ? 1 : 0)} M · ${r.temp} °C · ${T(STR[r.form])}`, `font-size:9.5px;fill:${col};font-weight:600;font-family:var(--font)`, 'start');
      });
    }
    function update() {
      ['c', 'temp', 'form'].forEach(n => { ctl[n].set(st[n]); ctl[n].disable(locked(n) || st.running); });
      bRun.textContent = T(STR.run); bRun.disabled = locked('run') || st.running;
      bClear.textContent = T(STR.clear); bClear.hidden = st.running || !st.runs.length;
      readout.textContent = T(STR.read).replace('{t}', N_(st.t)).replace('{v}', N_(st.running || st.t ? vol(st.t) : 0, 1)).replace('{r}', N_(VMAX * k(), 1));
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      vol, k, VMAX, TEND,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['c', 'temp', 'form'].forEach(n => { if (n in cfg) st[n] = cfg[n]; });
        if ('runs' in cfg) { st.runs = cfg.runs.slice(); st.t = 0; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      run, finish() { if (st.running && cur) { for (let t = st.t + 4; t < TEND; t += 4) cur.pts.push([t, vol(t)]); st.t = TEND - 0.001; } }, // testing aid: completes the curve
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
