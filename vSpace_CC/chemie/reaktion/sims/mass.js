/* Chemische Reaktionen – Erhaltung der Masse / 质量守恒 / conservation of mass.
   Three experiments on a digital balance (example values, as they might come out in class):
     wool   3.00 g steel wool on a 45.00 g tile, lit with a battery: part of the iron joins oxygen from the air
            → 48.00 g → 48.36 g (more);
     open   flask 85.00 g + 100.00 g water + 4.00 g effervescent tablet, open: carbon dioxide escapes
            → 189.00 g → 188.30 g (less);
     closed the same with a 5.00 g stopper (a rigid, closed flask): 194.00 g → 194.00 g (equal).
   This file holds logic, controls and the results table; mass3d.js renders 3D.

   apply(cfg) keys: exp, exps, t, reset, locked (any of 'exp', 'run')
   state: exp, t, target, res {exp: [before, after]}, seen ('done|wool' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const EXP = { wool: [48.00, 48.36], open: [189.00, 188.30], closed: [194.00, 194.00] };
  const STR = {
    exp: { de: 'Versuch', zh: '实验', en: 'Experiment' },
    wool: { de: 'Stahlwolle', zh: '钢丝绒', en: 'Steel wool' }, open: { de: 'Brausetablette offen', zh: '泡腾片（敞口）', en: 'Fizzy tablet, open' }, closed: { de: 'Brausetablette verschlossen', zh: '泡腾片（密闭）', en: 'Fizzy tablet, closed' },
    runW: { de: '▶ Anzünden', zh: '▶ 点燃', en: '▶ Light it' }, runF: { de: '▶ Tablette hineinfallen lassen', zh: '▶ 让泡腾片掉进水里', en: '▶ Let the tablet drop in' },
    again: { de: 'Neu ansetzen', zh: '重新开始', en: 'Start again' },
    read: { de: 'Waage: {m} g', zh: '天平：{m} g', en: 'Balance: {m} g' },
    diff: { de: ' · vorher {a} g, Änderung {d} g', zh: ' · 之前 {a} g，变化 {d} g', en: ' · before {a} g, change {d} g' },
    head: { de: ['Versuch', 'vorher', 'nachher', 'Änderung'], zh: ['实验', '之前', '之后', '变化'], en: ['Experiment', 'before', 'after', 'change'] },
    note: { de: 'Beispielwerte', zh: '示例数据', en: 'example values' }
  };
  const sgn = d => (d > 0.004 ? '+' : d < -0.004 ? '−' : '±') + N_(Math.abs(d));

  window.Sims = window.Sims || {};
  window.Sims.mass = function (init) {
    const st = Object.assign({ exp: 'wool', exps: Object.keys(EXP), t: 0, target: null, res: {}, seen: [], locked: [] }, init);
    let api = null, ctl = {}, box, readout, bRun, bAgain, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const mass = () => { const [a, b] = EXP[st.exp], u = st.t; return a + (b - a) * u * u * (3 - 2 * u); };

    function run() {
      if (locked('run') || st.t > 0 || st.target != null) return;
      st.target = 1; last = performance.now();
      timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        st.t = Math.min(1, st.t + dt / 4);
        if (st.t >= 1) { clearInterval(timer); timer = null; st.target = null; st.res[st.exp] = EXP[st.exp].slice(); see('done|' + st.exp); }
        update();
      }, 30);
      update();
    }
    function build(stage, controls) {
      box = el('div', { class: 'journal' });
      stage.append(box);
      ctl.exp = Controls.segmented({ label: () => T(STR.exp), options: Object.keys(EXP).map(k => ({ value: k, label: () => T(STR[k]) })), value: st.exp,
        onChange: v => { if (locked('exp') || st.target != null) return; st.exp = v; st.t = 0; update(); } });
      ctl.exp.el.classList.add('ctl-wrap');
      bRun = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: run });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('run') || st.target != null) return; st.t = 0; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.exp.el), el('div', { class: 'lens-ctl' }, bRun, bAgain), readout);
    }
    function table() {
      box.innerHTML = '';
      const t = el('table', { class: 'meter-table eq-table journal-table' });
      t.append(el('tr', {}, ...T(STR.head).map(h => el('th', { text: h }))));
      st.exps.forEach(k => { const r = st.res[k]; t.append(el('tr', { class: k === st.exp ? 'is-cur' : '' }, el('th', { text: T(STR[k]) }), el('td', { text: r ? N_(r[0]) + ' g' : '?' }), el('td', { text: r ? N_(r[1]) + ' g' : '?' }), el('td', { text: r ? sgn(r[1] - r[0]) + ' g' : '?' }))); });
      box.append(t, el('div', { class: 'shape-cap', text: T(STR.note) }));
    }
    function update() {
      const busy = st.target != null;
      ctl.exp.set(st.exp); ctl.exp.disable(locked('exp') || busy);
      [...ctl.exp.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.exps.includes(Object.keys(EXP)[i]) ? '' : 'none'; });
      ctl.exp.el.style.display = st.exps.length > 1 ? '' : 'none';
      bRun.textContent = T(st.exp === 'wool' ? STR.runW : STR.runF); bRun.disabled = locked('run') || busy || st.t > 0;
      bAgain.textContent = T(STR.again); bAgain.hidden = locked('run') || busy || st.t === 0;
      const m = mass(), a = EXP[st.exp][0];
      readout.textContent = T(STR.read).replace('{m}', N_(m)) + (st.t >= 1 ? T(STR.diff).replace('{a}', N_(a)).replace('{d}', sgn(m - a)) : '');
      table();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      mass,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.seen = []; st.res = {}; }
        if ('exps' in cfg) st.exps = cfg.exps.slice();
        if ('exp' in cfg && cfg.exp !== st.exp) { st.exp = cfg.exp; st.t = 0; }
        if ('t' in cfg) st.t = cfg.t;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      run, finish() { if (st.target != null) st.t = 0.9999; },
      relabel() { ctl.exp.relabel(); update(); }
    };
  };
})();
