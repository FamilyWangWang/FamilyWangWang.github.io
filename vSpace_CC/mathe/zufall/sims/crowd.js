/* Wahrscheinlichkeit – Vierfeldertafel / 四格表 / two-way table.
   400 people; a share `prev` (%) has an illness K. A rapid test is positive for `sens` % of the ill and for
   (100 − `spec`) % of the healthy. The counts are the expected numbers (rounded), so the table always adds up:
     ill & positive a = round(K · sens), ill & negative = K − a, healthy & positive c = round(G · (1 − spec)), …
   P(K | +) = a / (a + c) – very different from P(+ | K) = a / K when the illness is rare.
   This file holds the logic, the controls and the table; sims/crowd3d.js renders the crowd in 3D.

   apply(cfg) keys: prev, sens, spec (%), onlyPos (bool), hide (bool: hide the P(K | +) readout), reset (clears seen), locked (any of 'prev', 'sens', 'spec', 'onlyPos')
   state: prev, sens, spec, onlyPos, seen ('onlyPos', 'prev|20' …), res { N, K, G, a, b, c, d, pKpos, pPosK } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const STR = {
    prev: { de: 'Anteil der Kranken', zh: '患病比例', en: 'Share of ill people' },
    sens: { de: 'Test erkennt Kranke', zh: '检测出病人的比例', en: 'Test detects the ill' },
    spec: { de: 'Test erkennt Gesunde', zh: '正确识别健康人的比例', en: 'Test clears the healthy' },
    onlyPos: { de: 'nur positiv Getestete zeigen', zh: '只显示检测为阳性的人', en: 'Show only those who tested positive' },
    ill: { de: 'krank (K)', zh: '患病 (K)', en: 'ill (K)' }, healthy: { de: 'gesund (K̄)', zh: '健康 (K̄)', en: 'healthy (K̄)' },
    pos: { de: 'positiv (+)', zh: '阳性 (+)', en: 'positive (+)' }, neg: { de: 'negativ (−)', zh: '阴性 (−)', en: 'negative (−)' },
    sum: { de: 'Summe', zh: '合计', en: 'Total' },
    cond: { de: 'P(K | +) = {a} : {ac} ≈ {p} · P(+ | K) = {a} : {K} = {q}', zh: 'P(K | +) = {a} ÷ {ac} ≈ {p} · P(+ | K) = {a} ÷ {K} = {q}', en: 'P(K | +) = {a} ÷ {ac} ≈ {p} · P(+ | K) = {a} ÷ {K} = {q}' }
  };

  window.Sims = window.Sims || {};
  window.Sims.crowd = function (init) {
    const st = Object.assign({ prev: 5, sens: 90, spec: 90, onlyPos: false, hide: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, table, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const N = 400, K = Math.round(N * st.prev / 100), G = N - K;
      const a = Math.round(K * st.sens / 100), c = Math.round(G * (100 - st.spec) / 100);
      st.res = { N, K, G, a, b: K - a, c, d: G - c, pKpos: a + c ? a / (a + c) : 0, pPosK: K ? a / K : 0 };
      see('prev|' + st.prev); if (st.onlyPos) see('onlyPos');
    }
    function build(stage, controls) {
      table = el('div', { class: 'crowd-table' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      stage.append(table, readout);
      ctl.prev = Controls.slider({ label: () => T(STR.prev), min: 1, max: 50, step: 1, value: st.prev, format: v => `${v} %`, onChange: v => { if (locked('prev')) return; st.prev = v; update(); } });
      ctl.sens = Controls.slider({ label: () => T(STR.sens), min: 50, max: 100, step: 5, value: st.sens, format: v => `${v} %`, onChange: v => { if (locked('sens')) return; st.sens = v; update(); } });
      ctl.spec = Controls.slider({ label: () => T(STR.spec), min: 50, max: 100, step: 5, value: st.spec, format: v => `${v} %`, onChange: v => { if (locked('spec')) return; st.spec = v; update(); } });
      ctl.onlyPos = Controls.toggle({ label: () => T(STR.onlyPos), value: st.onlyPos, onChange: v => { if (locked('onlyPos')) return; st.onlyPos = v; update(); } });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.prev.el, ctl.sens.el, ctl.spec.el), el('div', { class: 'lens-ctl' }, ctl.onlyPos.el));
    }
    function update() {
      compute();
      ['prev', 'sens', 'spec'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.onlyPos.set(st.onlyPos); ctl.onlyPos.disable(locked('onlyPos'));
      const r = st.res;
      table.innerHTML = '';
      const t = el('table', { class: 'meter-table four-table' });
      t.append(el('tr', {}, el('th', { text: '' }), el('th', { text: T(STR.pos) }), el('th', { text: T(STR.neg) }), el('th', { text: T(STR.sum) })));
      const row = (h, x, y, cls = '') => el('tr', { class: cls }, el('th', { text: h }), el('td', { text: String(x), class: 'is-pos' }), el('td', { text: String(y) }), el('td', { text: String(x + y) }));
      t.append(row(T(STR.ill), r.a, r.b, 'is-ill'), row(T(STR.healthy), r.c, r.d), row(T(STR.sum), r.a + r.c, r.b + r.d, 'is-sum'));
      table.append(t);
      readout.textContent = T(STR.cond).replace(/\{a\}/g, r.a).replace('{ac}', r.a + r.c).replace('{p}', N_(r.pKpos, 2)).replace('{K}', r.K).replace('{q}', N_(r.pPosK, 2));
      readout.style.visibility = st.hide ? 'hidden' : '';
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['prev', 'sens', 'spec', 'onlyPos', 'hide'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
