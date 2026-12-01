/* Atombau und Bindung – Periodensystem / 元素周期表 / periodic table (Z = 1…20).
   A 3D "landscape": each element is a column in its place (main groups I–VIII, periods 1–4) whose height shows the
   chosen property – covalent radius, first ionisation energy or electronegativity (data in chemie/shared/elements.js).
   The 2D panel plots the property against Z, so the periodic ups and downs show. Click a column to read its value.
   This file holds logic, controls and the 2D plot; pse3d.js renders 3D.

   apply(cfg) keys: prop ('rcov' | 'ie' | 'en'), props (offered), pick (Z or null), reset, locked (any of 'prop', 'pick')
   state: prop, pick, seen ('prop|ie', 'pick|ie|2' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const PROP = {
    rcov: { name: { de: 'Atomradius', zh: '原子半径', en: 'Atomic radius' }, unit: 'pm', dec: 0, max: 210 },
    ie:   { name: { de: 'Ionisierungsenergie', zh: '电离能', en: 'Ionisation energy' }, unit: 'kJ/mol', dec: 0, max: 2400 },
    en:   { name: { de: 'Elektronegativität', zh: '电负性', en: 'Electronegativity' }, unit: '', dec: 2, max: 4 }
  };
  const STR = {
    prop: { de: 'Säulenhöhe', zh: '柱子高度', en: 'Column height' },
    read: { de: '{name} {sym} (Z = {z}): {p} = {v}', zh: '{name} {sym}（Z = {z}）：{p} = {v}', en: '{name} {sym} (Z = {z}): {p} = {v}' },
    none: { de: 'kein Wert – Edelgase gehen kaum Bindungen ein', zh: '没有数值——稀有气体几乎不成键', en: 'no value – noble gases hardly form bonds' },
    hint: { de: 'Klick auf eine Säule zeigt ihren Wert.', zh: '点击一根柱子可以看到它的数值。', en: 'Click a column to see its value.' },
    kinds: { de: 'blau: Metalle · gelb: Halbmetalle · grün: Nichtmetalle · violett: Edelgase', zh: '蓝：金属 · 黄：类金属 · 绿：非金属 · 紫：稀有气体', en: 'blue: metals · yellow: semimetals · green: non-metals · violet: noble gases' }
  };

  window.Sims = window.Sims || {};
  window.Sims.pse = function (init) {
    const st = Object.assign({ prop: 'rcov', props: ['rcov', 'ie', 'en'], pick: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, legend;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const C = () => window.CHEM;
    const fmt = v => v == null ? '–' : N_(v, PROP[st.prop].dec) + (PROP[st.prop].unit ? ' ' + PROP[st.prop].unit : '');

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'atom-svg'); svg.setAttribute('viewBox', '0 0 340 170');
      legend = el('div', { class: 'shape-cap' });
      stage.append(svg, legend);
      ctl.prop = Controls.segmented({ label: () => T(STR.prop), options: Object.keys(PROP).map(k => ({ value: k, label: () => T(PROP[k].name) })), value: st.prop,
        onChange: v => { if (locked('prop')) return; st.prop = v; update(); } });
      ctl.prop.el.classList.add('ctl-wrap');
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.prop.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const P = PROP[st.prop], vals = C().PROPS[st.prop], L = 40, R = 330, Tp = 14, B = 140;
      const X = z => L + (R - L) * (z - 1) / 19, Y = v => B - (B - Tp) * v / P.max;
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
      for (let k = 0; k <= 4; k++) { const v = P.max * k / 4; S_('line', { x1: L, y1: Y(v), x2: R, y2: Y(v), style: 'stroke:#e2ddd2' }); txt(L - 4, Y(v) + 4, N_(v, st.prop === 'en' ? 0 : 0), 'font-size:9px;fill:#55615c;font-family:var(--font)', 'end'); }
      [2, 10, 18].forEach(z => S_('line', { x1: X(z), y1: Tp, x2: X(z), y2: B, style: 'stroke:#cbb8ea;stroke-dasharray:3 3' }));
      let seg = [];
      const flush = () => { if (seg.length > 1) S_('polyline', { points: seg.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' }); seg = []; };
      for (let z = 1; z <= 20; z++) { const v = vals[z]; if (v == null) { flush(); continue; } seg.push(`${X(z).toFixed(1)},${Y(v).toFixed(1)}`); }
      flush();
      for (let z = 1; z <= 20; z++) {
        const v = vals[z], on = z === st.pick;
        if (v != null) S_('circle', { cx: X(z), cy: Y(v), r: on ? 5 : 2.8, style: `fill:${on ? '#d8392c' : '#2f6fae'};stroke:#fff;stroke-width:1` });
        txt(X(z), B + 12, C().E[z].sym, `font-size:${on ? 10 : 8.5}px;font-weight:${on ? 700 : 500};fill:${on ? '#d8392c' : '#55615c'};font-family:var(--font)`);
      }
      txt(L, Tp - 4, T(P.name) + (P.unit ? ' / ' + P.unit : ''), 'font-size:10px;fill:#55615c;font-family:var(--font)', 'start');
      txt((L + R) / 2, B + 26, 'Z →', 'font-size:10px;fill:#55615c;font-family:var(--font)');
    }

    function update() {
      see('prop|' + st.prop);
      if (st.pick != null) see('pick|' + st.prop + '|' + st.pick);
      ctl.prop.set(st.prop); ctl.prop.disable(locked('prop'));
      [...ctl.prop.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.props.includes(Object.keys(PROP)[i]) ? '' : 'none'; });
      legend.textContent = T(STR.kinds);
      if (st.pick == null) readout.textContent = T(STR.hint);
      else {
        const E = C().E[st.pick], v = C().PROPS[st.prop][st.pick];
        readout.textContent = T(STR.read).replace('{name}', T(E.name)).replace('{sym}', E.sym).replace('{z}', st.pick).replace('{p}', T(PROP[st.prop].name)).replace('{v}', v == null ? T(STR.none) : fmt(v));
      }
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      PROP,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('props' in cfg) st.props = cfg.props.slice();
        ['prop', 'pick'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      pick(z) { if (locked('pick')) return; st.pick = z; update(); },
      relabel() { ctl.prop.relabel(); update(); }
    };
  };
})();
