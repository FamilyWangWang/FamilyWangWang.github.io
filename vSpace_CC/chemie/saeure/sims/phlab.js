/* Säuren und Basen – Indikatoren und pH-Wert / 指示剂和 pH 值 / indicators and pH.
   mode 'house' : eight test tubes with typical (approximate) pH values: hydrochloric acid 0.1 mol/L 1.0, lemon juice 2.3,
                  sparkling mineral water 5.5, tap water 7.5, baking soda solution 8.3, soap solution 10, lime water 12.4,
                  sodium hydroxide solution 0.1 mol/L 13.0. Indicator: none / universal indicator / red cabbage juice
                  (colours interpolated between whole pH steps). Clicking a tube measures it with the pH meter.
   mode 'dilute': dilution series of hydrochloric acid 0.1 mol/L, each step 1 : 10 (1 mL + 9 mL water), up to 4 steps;
                  pH from [H₃O⁺] = (c + √(c² + 4·10⁻¹⁴)) / 2 → 1.00, 2.00, 3.00, 4.00, 5.00.
   This file holds logic, controls and the colour scale; phlab3d.js renders 3D.

   apply(cfg) keys: mode, ind ('none' | 'uni' | 'rk'), inds, sel (sample id or tube index), n (dilution steps), reset, locked (any of 'ind', 'pick', 'dilute')
   state: mode, ind, sel, n, measured [], seen ('ind|uni', 'ind|rk', 'meas|lemon', 'dil|3' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const SAMPLES = [
    { id: 'hcl', pH: 1.0, base: 0xf1f4f6, name: { de: 'Salzsäure (0,1 mol/L)', zh: '盐酸（0.1 mol/L）', en: 'hydrochloric acid (0.1 mol/L)' } },
    { id: 'lemon', pH: 2.3, base: 0xf4eaa0, name: { de: 'Zitronensaft', zh: '柠檬汁', en: 'lemon juice' } },
    { id: 'sprudel', pH: 5.5, base: 0xeef6fb, name: { de: 'Mineralwasser mit Kohlensäure', zh: '含气矿泉水', en: 'sparkling mineral water' } },
    { id: 'tap', pH: 7.5, base: 0xeef6fb, name: { de: 'Leitungswasser', zh: '自来水', en: 'tap water' } },
    { id: 'natron', pH: 8.3, base: 0xf1f1ee, name: { de: 'Natronlösung (Haushaltsnatron)', zh: '小苏打溶液', en: 'baking soda solution' } },
    { id: 'soap', pH: 10.0, base: 0xf4f2ea, name: { de: 'Seifenlösung', zh: '肥皂水', en: 'soap solution' } },
    { id: 'lime', pH: 12.4, base: 0xf1f3f3, name: { de: 'Kalkwasser', zh: '石灰水', en: 'lime water' } },
    { id: 'naoh', pH: 13.0, base: 0xf1f4f6, name: { de: 'Natronlauge (0,1 mol/L)', zh: '氢氧化钠溶液（0.1 mol/L）', en: 'sodium hydroxide solution (0.1 mol/L)' } }
  ];
  // indicator colours at pH 0…14 (index = pH), interpolated in between
  const UNI = [[210, 30, 40], [220, 40, 40], [230, 70, 40], [240, 120, 40], [245, 170, 40], [240, 210, 50], [200, 210, 60], [110, 180, 70], [60, 150, 110], [50, 110, 170], [60, 70, 160], [90, 50, 140], [110, 40, 120], [110, 40, 120], [110, 40, 120]];
  const RK = [[200, 30, 60], [200, 30, 60], [200, 30, 60], [205, 50, 100], [180, 60, 140], [140, 70, 160], [140, 70, 160], [100, 80, 170], [60, 100, 180], [40, 130, 170], [50, 150, 100], [50, 150, 100], [130, 170, 50], [220, 200, 40], [220, 200, 40]];
  const tab = { uni: UNI, rk: RK };
  function color(ind, pH, base = 0xeef6fb) {
    if (ind === 'none') return [(base >> 16) & 255, (base >> 8) & 255, base & 255];
    const t = tab[ind], p = Math.max(0, Math.min(14, pH)), i = Math.min(13, Math.floor(p)), f = p - i;
    return t[i].map((x, k) => Math.round(x + (t[i + 1][k] - x) * f));
  }
  const dilPH = k => { const c = 0.1 * Math.pow(10, -k); return -Math.log10((c + Math.sqrt(c * c + 4e-14)) / 2); };
  const STR = {
    ind: { de: 'Indikator', zh: '指示剂', en: 'Indicator' }, none: { de: 'keiner', zh: '无', en: 'none' }, uni: { de: 'Universalindikator', zh: '通用指示剂', en: 'universal indicator' }, rk: { de: 'Rotkohlsaft', zh: '紫甘蓝汁', en: 'red cabbage juice' },
    dil: { de: '1 : 10 verdünnen', zh: '稀释 10 倍', en: 'dilute 1 : 10' }, again: { de: 'Neu beginnen', zh: '重新开始', en: 'Start again' },
    hint: { de: 'Klick auf ein Reagenzglas: mit dem pH-Meter messen.', zh: '点击一支试管：用 pH 计测量。', en: 'Click a test tube to measure it with the pH meter.' },
    read: { de: '{name}: pH ≈ {p} – {k}', zh: '{name}：pH ≈ {p}——{k}', en: '{name}: pH ≈ {p} – {k}' },
    readD: { de: 'Röhrchen {i}: c(HCl) = {c} mol/L → pH = {p}', zh: '第 {i} 支试管：c(HCl) = {c} mol/L → pH = {p}', en: 'Tube {i}: c(HCl) = {c} mol/L → pH = {p}' },
    acid: { de: 'sauer', zh: '酸性', en: 'acidic' }, neutral: { de: 'nahezu neutral', zh: '接近中性', en: 'nearly neutral' }, basic: { de: 'basisch (alkalisch)', zh: '碱性', en: 'basic (alkaline)' },
    scale: { de: 'pH-Skala', zh: 'pH 标尺', en: 'pH scale' }
  };
  const kind = p => p < 6.5 ? 'acid' : p <= 7.5 ? 'neutral' : 'basic';

  window.Sims = window.Sims || {};
  window.Sims.phlab = function (init) {
    const st = Object.assign({ mode: 'house', ind: 'none', inds: ['none', 'uni', 'rk'], sel: null, n: 0, measured: [], seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, bDil, bAgain;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function pick(x) {
      if (locked('pick')) return;
      st.sel = x;
      if (st.mode === 'house') { if (!st.measured.includes(x)) st.measured.push(x); see('meas|' + x); }
      update();
    }
    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 330 120');
      stage.append(svg);
      ctl.ind = Controls.segmented({ label: () => T(STR.ind), options: ['none', 'uni', 'rk'].map(k => ({ value: k, label: () => T(STR[k]) })), value: st.ind,
        onChange: v => { if (locked('ind')) return; st.ind = v; if (v !== 'none') see('ind|' + v); update(); } });
      ctl.ind.el.classList.add('ctl-wrap');
      bDil = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (locked('dilute') || st.n >= 4) return; st.n++; st.sel = st.n; see('dil|' + st.n); update(); } });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('dilute')) return; st.n = 0; st.sel = 0; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.ind.el), el('div', { class: 'lens-ctl' }, bDil, bAgain), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const L = 14, R = 316, X = p => L + (R - L) * p / 14, css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      for (let p = 0; p < 14; p += 0.25) { const c = st.ind === 'none' ? [220, 216, 206] : color(st.ind, p + 0.125); S_('rect', { x: X(p), y: 44, width: X(0.26) - X(0), height: 22, style: `fill:rgb(${c.join(',')})` }); }
      S_('rect', { x: L, y: 44, width: R - L, height: 22, style: 'fill:none;stroke:#8a958f' });
      for (let p = 0; p <= 14; p++) txt(X(p), 80, String(p), css);
      txt(X(3.25), 96, T(STR.acid), css); txt(X(7), 96, '7', css); txt(X(10.75), 96, T(STR.basic), css);
      txt(L, 14, T(STR.scale), css, 'start');
      const marks = st.mode === 'house' ? st.measured.map(id => { const s = SAMPLES.find(x => x.id === id); return [s.pH, T(s.name).split(' (')[0]]; }) : Array.from({ length: st.n + 1 }, (_, k) => [dilPH(k), '#' + (k + 1)]);
      marks.forEach(([p, name], i) => { const y = 38 - (i % 2) * 12; S_('line', { x1: X(p), y1: y + 2, x2: X(p), y2: 44, style: 'stroke:#1d2724;stroke-width:1.2' }); txt(X(p), y, name.length > 14 ? name.slice(0, 13) + '…' : name, 'font-size:9px;fill:#1d2724;font-family:var(--font)'); });
    }
    function update() {
      const h = st.mode === 'house';
      if (st.ind !== 'none') see('ind|' + st.ind);
      ctl.ind.set(st.ind); ctl.ind.disable(locked('ind'));
      [...ctl.ind.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.inds.includes(['none', 'uni', 'rk'][i]) ? '' : 'none'; });
      bDil.textContent = T(STR.dil); bDil.style.display = h ? 'none' : ''; bDil.disabled = locked('dilute') || st.n >= 4;
      bAgain.textContent = T(STR.again); bAgain.hidden = h || !st.n || locked('dilute');
      if (h) {
        const s = SAMPLES.find(x => x.id === st.sel);
        readout.textContent = s ? T(STR.read).replace('{name}', T(s.name)).replace('{p}', N_(s.pH)).replace('{k}', T(STR[kind(s.pH)])) : T(STR.hint);
      } else {
        const k = st.sel == null ? st.n : st.sel, c = 0.1 * Math.pow(10, -k);
        readout.textContent = T(STR.readD).replace('{i}', k + 1).replace('{c}', I18N.num(c, k + 1)).replace('{p}', N_(dilPH(k), 2));
      }
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      SAMPLES, color, dilPH,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.seen = []; st.measured = []; }
        if ('inds' in cfg) st.inds = cfg.inds.slice();
        ['mode', 'ind', 'sel', 'n'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      pick, relabel() { ctl.ind.relabel(); update(); }
    };
  };
})();
