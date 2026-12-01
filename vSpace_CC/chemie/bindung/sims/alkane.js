/* Atombau und Bindung – Alkane / 烷烃 / alkanes.
   Chain length n = 1…8 (methane … octane), CnH2n+2. For n = 4 and 5 a branched isomer can be shown:
   2-methylpropane (isobutane) and 2,2-dimethylpropane (neopentane). Boiling points (°C, 1013 hPa):
   −161.5, −88.6, −42.1, −0.5, 36.1, 68.7, 98.4, 125.7; isobutane −11.7, neopentane 9.5.
   The 2D panel plots the boiling points against n. This file holds logic, controls and 2D; alkane3d.js renders 3D.

   apply(cfg) keys: n, iso (bool), reset, locked (any of 'n', 'iso')
   state: n, iso, seen ('n|8', 'iso|5' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const NAMES = {
    de: ['Methan', 'Ethan', 'Propan', 'Butan', 'Pentan', 'Hexan', 'Heptan', 'Octan'],
    zh: ['甲烷', '乙烷', '丙烷', '丁烷', '戊烷', '己烷', '庚烷', '辛烷'],
    en: ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane']
  };
  const ISO = {
    4: { de: '2-Methylpropan (Isobutan)', zh: '2-甲基丙烷（异丁烷）', en: '2-methylpropane (isobutane)', bp: -11.7, f: 'CH(CH₃)₃' },
    5: { de: '2,2-Dimethylpropan (Neopentan)', zh: '2,2-二甲基丙烷（新戊烷）', en: '2,2-dimethylpropane (neopentane)', bp: 9.5, f: 'C(CH₃)₄' }
  };
  const BP = [-161.5, -88.6, -42.1, -0.5, 36.1, 68.7, 98.4, 125.7];
  const SUB = s => String(s).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const STR = {
    n: { de: 'C-Atome n', zh: '碳原子数 n', en: 'C atoms n' },
    iso: { de: 'verzweigtes Isomer', zh: '支链异构体', en: 'branched isomer' },
    read: { de: '{name}: C{c}H{h} · {f} · Siedetemperatur {bp} °C · bei 20 °C {state}', zh: '{name}：C{c}H{h} · {f} · 沸点 {bp} °C · 20 °C 时是{state}', en: '{name}: C{c}H{h} · {f} · boiling point {bp} °C · at 20 °C a {state}' },
    gas: { de: 'gasförmig', zh: '气体', en: 'gas' }, liq: { de: 'flüssig', zh: '液体', en: 'liquid' },
    axis: { de: 'Siedetemperatur in °C', zh: '沸点 / °C', en: 'boiling point in °C' }
  };
  const chain = n => n === 1 ? 'CH₄' : ['CH₃', ...Array(n - 2).fill('CH₂'), 'CH₃'].join('–');

  window.Sims = window.Sims || {};
  window.Sims.alkane = function (init) {
    const st = Object.assign({ n: 1, iso: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const hasIso = () => !!ISO[st.n];

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 320 180');
      stage.append(svg);
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 8, value: st.n, onChange: v => { if (locked('n')) return; st.n = v; if (!ISO[v]) st.iso = false; update(); } });
      ctl.iso = Controls.toggle({ label: () => T(STR.iso), value: st.iso, onChange: v => { if (locked('iso') || !hasIso()) return; st.iso = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.n.el, ctl.iso.el), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const L = 44, R = 310, Tp = 16, B = 150, X = n => L + (R - L) * (n - 0.5) / 8, Y = v => B - (B - Tp) * (v + 180) / 320;
      const css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      for (let v = -150; v <= 150; v += 50) { S_('line', { x1: L, y1: Y(v), x2: R, y2: Y(v), style: `stroke:${v === 0 ? '#8a958f' : '#e2ddd2'}` }); txt(L - 4, Y(v) + 4, String(v).replace('-', '−'), css, 'end'); }
      S_('line', { x1: L, y1: Y(20), x2: R, y2: Y(20), style: 'stroke:#d0632c;stroke-dasharray:4 3' });
      txt(R - 2, Y(20) - 3, '20 °C', 'font-size:9px;fill:#d0632c;font-family:var(--font)', 'end');
      txt(L, Tp - 5, T(STR.axis), css, 'start');
      for (let n = 1; n <= 8; n++) {
        const on = n === st.n && !st.iso;
        S_('circle', { cx: X(n), cy: Y(BP[n - 1]), r: on ? 6 : 4, style: `fill:${on ? '#d8392c' : '#2f6fae'};stroke:#fff;stroke-width:1` });
        txt(X(n), B + 14, 'C' + SUB(n), css);
      }
      S_('polyline', { points: BP.map((v, i) => `${X(i + 1)},${Y(v)}`).join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:1.5' });
      [4, 5].forEach(n => { const on = n === st.n && st.iso; S_('rect', { x: X(n) - (on ? 6 : 4), y: Y(ISO[n].bp) - (on ? 6 : 4), width: on ? 12 : 8, height: on ? 12 : 8, style: `fill:${on ? '#d8392c' : '#e0a321'};stroke:#fff;stroke-width:1` }); });
    }
    function update() {
      see('n|' + st.n); if (st.iso) see('iso|' + st.n);
      ctl.n.set(st.n); ctl.n.disable(locked('n'));
      ctl.iso.set(st.iso); ctl.iso.disable(locked('iso') || !hasIso());
      const iso = st.iso && ISO[st.n], bp = iso ? iso.bp : BP[st.n - 1];
      readout.textContent = T(STR.read).replace('{name}', iso ? T(iso) : T({ de: NAMES.de[st.n - 1], zh: NAMES.zh[st.n - 1], en: NAMES.en[st.n - 1] }))
        .replace('{c}', SUB(st.n === 1 ? '' : st.n)).replace('{h}', SUB(2 * st.n + 2)).replace('{f}', iso ? iso.f : chain(st.n))
        .replace('{bp}', (bp < 0 ? '−' : '') + N_(Math.abs(bp), 1)).replace('{state}', T(bp < 20 ? STR.gas : STR.liq));
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['n', 'iso'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if (!ISO[st.n]) st.iso = false;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
