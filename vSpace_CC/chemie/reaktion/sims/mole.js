/* Chemische Reaktionen – Stoffmenge und Mol / 物质的量和摩尔 / amount of substance and the mole.
   Weigh out n mol (0.1 … 2.0) of a substance: m = n · M, N = n · 6.022·10²³, V = m / ρ.
   Molar masses (g/mol) and densities (g/cm³): C (graphite) 12.01 / 2.26, Fe 55.85 / 7.87, S 32.06 / 2.07,
   Cu 63.55 / 8.96, NaCl 58.44 / 2.16, H2O 18.02 / 1.00, sucrose C12H22O11 342.30 / 1.59.
   This file holds logic, controls and the comparison table; mole3d.js renders 3D.

   apply(cfg) keys: sub, subs, n, reset, locked (any of 'sub', 'n')
   state: sub, n, seen ('n|Fe|1.0' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const SUB = f => f.replace(/\d+/g, d => d.replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]));
  const S = {
    C:    { M: 12.01, rho: 2.26, part: 'atom', name: { de: 'Kohlenstoff', zh: '碳', en: 'carbon' }, color: 0x2b2b2e },
    Fe:   { M: 55.85, rho: 7.87, part: 'atom', name: { de: 'Eisen', zh: '铁', en: 'iron' }, color: 0x7d8288 },
    S:    { M: 32.06, rho: 2.07, part: 'atom', name: { de: 'Schwefel', zh: '硫', en: 'sulfur' }, color: 0xe8cf3a },
    Cu:   { M: 63.55, rho: 8.96, part: 'atom', name: { de: 'Kupfer', zh: '铜', en: 'copper' }, color: 0xb87333 },
    NaCl: { M: 58.44, rho: 2.16, part: 'unit', name: { de: 'Kochsalz', zh: '食盐', en: 'table salt' }, color: 0xf4f4f0 },
    H2O:  { M: 18.02, rho: 1.00, part: 'mol', name: { de: 'Wasser', zh: '水', en: 'water' }, color: 0x9cc7ea, liquid: true },
    C12H22O11: { M: 342.30, rho: 1.59, part: 'mol', name: { de: 'Zucker', zh: '蔗糖', en: 'sugar' }, color: 0xfbfaf5 }
  };
  const PART = { atom: { de: 'Atome', zh: '个原子', en: 'atoms' }, unit: { de: 'Na⁺- und ebenso viele Cl⁻-Ionen', zh: '个 Na⁺ 和同样多的 Cl⁻', en: 'Na⁺ ions and as many Cl⁻ ions' }, mol: { de: 'Moleküle', zh: '个分子', en: 'molecules' } };
  const STR = {
    sub: { de: 'Stoff', zh: '物质', en: 'Substance' }, n: { de: 'Stoffmenge n', zh: '物质的量 n', en: 'Amount n' },
    read: { de: '{name} ({f}): n = {n} mol · M = {M} g/mol · m = n · M = {m} g · N = {N} · 10²³ {p} · V ≈ {V} cm³', zh: '{name}（{f}）：n = {n} mol · M = {M} g/mol · m = n · M = {m} g · N = {N} × 10²³ {p} · V ≈ {V} cm³', en: '{name} ({f}): n = {n} mol · M = {M} g/mol · m = n · M = {m} g · N = {N} · 10²³ {p} · V ≈ {V} cm³' },
    head: { de: ['Stoff', 'M in g/mol', 'm in g'], zh: ['物质', 'M / (g/mol)', 'm / g'], en: ['Substance', 'M in g/mol', 'm in g'] }
  };

  window.Sims = window.Sims || {};
  window.Sims.mole = function (init) {
    const st = Object.assign({ sub: 'C', subs: Object.keys(S), n: 1, seen: [], locked: [] }, init);
    let api = null, ctl = {}, box, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const res = () => { const s = S[st.sub], m = st.n * s.M; return { m, V: m / s.rho, N: st.n * 6.022 }; };

    function build(stage, controls) {
      box = el('div', { class: 'journal' });
      stage.append(box);
      ctl.sub = Controls.segmented({ label: () => T(STR.sub), options: Object.keys(S).map(k => ({ value: k, label: () => T(S[k].name) })), value: st.sub,
        onChange: v => { if (locked('sub')) return; st.sub = v; update(); } });
      ctl.sub.el.classList.add('ctl-wrap');
      ctl.n = Controls.slider({ label: () => T(STR.n), min: 0.1, max: 2, step: 0.1, value: st.n, format: v => `${N_(v, 1)} mol`, onChange: v => { if (locked('n')) return; st.n = Math.round(v * 10) / 10; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.sub.el), el('div', { class: 'lens-ctl' }, ctl.n.el), readout);
    }
    function table() {
      box.innerHTML = '';
      const t = el('table', { class: 'meter-table eq-table journal-table' });
      t.append(el('tr', {}, ...T(STR.head).map(h => el('th', { text: h }))));
      st.subs.forEach(k => t.append(el('tr', { class: k === st.sub ? 'is-cur' : '' }, el('th', { text: `${T(S[k].name)} ${SUB(k)}` }), el('td', { text: N_(S[k].M) }), el('td', { text: N_(st.n * S[k].M) }))));
      box.append(t);
    }
    function update() {
      see('n|' + st.sub + '|' + st.n.toFixed(1));
      ctl.sub.set(st.sub); ctl.sub.disable(locked('sub'));
      [...ctl.sub.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.subs.includes(Object.keys(S)[i]) ? '' : 'none'; });
      ctl.sub.el.style.display = st.subs.length > 1 ? '' : 'none';
      ctl.n.set(st.n); ctl.n.disable(locked('n'));
      const s = S[st.sub], r = res();
      readout.textContent = T(STR.read).replace('{name}', T(s.name)).replace('{f}', SUB(st.sub)).replace(/\{n\}/g, N_(st.n, 1)).replace('{M}', N_(s.M)).replace('{m}', N_(r.m))
        .replace('{N}', N_(r.N, 2)).replace('{p}', T(PART[s.part])).replace('{V}', N_(r.V, r.V < 10 ? 1 : 0));
      table();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      S, res,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('subs' in cfg) st.subs = cfg.subs.slice();
        ['sub', 'n'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
