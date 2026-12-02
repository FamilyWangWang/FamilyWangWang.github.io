/* Stoffe und Teilchen – Dichte / 密度 / density.
   Objects: cubes of 2 cm edge (V = 8 cm³) of aluminium (ρ 2.70 → 21.6 g), iron (7.87 → 63.0 g), copper (8.96 → 71.7 g)
   and beech wood (0.72 → 5.8 g; floats), plus an irregular metal lump "X" (6.0 cm³, 53.8 g → 8.97 g/cm³ ≈ copper).
   Mass: on the balance. Volume: in a 100 mL measuring cylinder with 50.0 mL water – the level rises by the volume of the
   submerged part (wood floats with 0.72 of its volume under water, so for wood the volume comes from the edges).
   This file holds logic, controls and the table; density3d.js renders 3D.

   apply(cfg) keys: obj, objs, place ('table' | 'balance' | 'cyl'), reset, locked (any of 'obj', 'move')
   state: obj, place, got {obj: {m, V}}, seen ('m|al', 'V|al', 'rho|x', 'float|wood' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const OBJ = {
    al:   { rho: 2.70, V: 8, cube: true, color: 0xc8ccd2, name: { de: 'Aluminium-Würfel', zh: '铝块', en: 'aluminium cube' } },
    fe:   { rho: 7.87, V: 8, cube: true, color: 0x6f757c, name: { de: 'Eisen-Würfel', zh: '铁块', en: 'iron cube' } },
    cu:   { rho: 8.96, V: 8, cube: true, color: 0xb87333, name: { de: 'Kupfer-Würfel', zh: '铜块', en: 'copper cube' } },
    wood: { rho: 0.72, V: 8, cube: true, color: 0xc89a62, name: { de: 'Holz-Würfel (Buche)', zh: '木块（山毛榉）', en: 'wooden cube (beech)' } },
    x:    { rho: 53.8 / 6, V: 6, cube: false, color: 0xa86a3a, name: { de: 'unbekanntes Metallstück X', zh: '未知金属块 X', en: 'unknown metal piece X' } }
  };
  const REF = [['Holz', '木头', 'wood', '0,5–0,8'], ['Aluminium', '铝', 'aluminium', '2,70'], ['Eisen', '铁', 'iron', '7,87'], ['Messing', '黄铜', 'brass', '8,4–8,7'], ['Kupfer', '铜', 'copper', '8,96'], ['Blei', '铅', 'lead', '11,3'], ['Gold', '金', 'gold', '19,3']];
  const mass = k => Math.round(OBJ[k].rho * OBJ[k].V * 10) / 10;
  const STR = {
    obj: { de: 'Gegenstand', zh: '物体', en: 'Object' },
    weigh: { de: '⚖ auf die Waage', zh: '⚖ 放到天平上', en: '⚖ onto the balance' }, dip: { de: '⬇ in den Messzylinder', zh: '⬇ 放进量筒', en: '⬇ into the measuring cylinder' }, back: { de: 'zurücklegen', zh: '放回去', en: 'put back' },
    rT: { de: '{n}: liegt auf dem Tisch.', zh: '{n}：放在桌上。', en: '{n}: lies on the table.' },
    rB: { de: '{n}: m = {m} g', zh: '{n}：m = {m} g', en: '{n}: m = {m} g' },
    rC: { de: '{n}: Wasserstand 50,0 mL → {l} mL, also V = {v} cm³', zh: '{n}：水面 50.0 mL → {l} mL，所以 V = {v} cm³', en: '{n}: water level 50.0 mL → {l} mL, so V = {v} cm³' },
    rW: { de: '{n}: schwimmt! Wasserstand 50,0 mL → {l} mL – das ist nur der eingetauchte Teil. Volumen aus den Kanten: 2 cm · 2 cm · 2 cm = 8 cm³', zh: '{n}：浮起来了！水面 50.0 mL → {l} mL——这只是浸入水中的部分。用棱长算体积：2 cm × 2 cm × 2 cm = 8 cm³', en: '{n}: floats! Water level 50.0 mL → {l} mL – that is only the submerged part. Volume from the edges: 2 cm · 2 cm · 2 cm = 8 cm³' },
    head: { de: ['Gegenstand', 'm in g', 'V in cm³', 'ρ in g/cm³'], zh: ['物体', 'm / g', 'V / cm³', 'ρ / (g/cm³)'], en: ['Object', 'm in g', 'V in cm³', 'ρ in g/cm³'] },
    ref: { de: 'Tabelle: Dichte in g/cm³', zh: '密度表（g/cm³）', en: 'Table: density in g/cm³' }
  };

  window.Sims = window.Sims || {};
  window.Sims.density = function (init) {
    const st = Object.assign({ obj: 'al', objs: Object.keys(OBJ), place: 'table', got: {}, seen: [], locked: [] }, init);
    let api = null, ctl = {}, box, readout, bW, bD, bB;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const level = () => { const o = OBJ[st.obj]; return 50 + (o.rho < 1 ? o.V * o.rho : o.V); };

    function move(p) {
      if (locked('move')) return;
      st.place = p; const k = st.obj, g = st.got[k] = st.got[k] || {};
      if (p === 'balance') { g.m = mass(k); see('m|' + k); }
      if (p === 'cyl') { g.V = OBJ[k].V; see('V|' + k); if (OBJ[k].rho < 1) see('float|' + k); }
      if (g.m != null && g.V != null) see('rho|' + k);
      update();
    }
    function build(stage, controls) {
      box = el('div', { class: 'journal' });
      stage.append(box);
      ctl.obj = Controls.segmented({ label: () => T(STR.obj), options: Object.keys(OBJ).map(k => ({ value: k, label: () => T(OBJ[k].name) })), value: st.obj,
        onChange: v => { if (locked('obj')) return; st.obj = v; st.place = 'table'; update(); } });
      ctl.obj.el.classList.add('ctl-wrap');
      bW = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => move('balance') });
      bD = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => move('cyl') });
      bB = el('button', { type: 'button', class: 'link-btn', onclick: () => move('table') });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.obj.el), el('div', { class: 'lens-ctl' }, bW, bD, bB), readout);
    }
    function table() {
      box.innerHTML = '';
      const t = el('table', { class: 'meter-table eq-table journal-table' });
      t.append(el('tr', {}, ...T(STR.head).map(h => el('th', { text: h }))));
      st.objs.forEach(k => {
        const g = st.got[k] || {};
        t.append(el('tr', { class: k === st.obj ? 'is-cur' : '' }, el('th', { text: T(OBJ[k].name) }), el('td', { text: g.m != null ? N_(g.m) : '?' }), el('td', { text: g.V != null ? N_(g.V) : '?' }), el('td', { text: g.m != null && g.V != null ? N_(g.m / g.V, 2) : '?' })));
      });
      const ref = el('div', { class: 'shape-cap', text: T(STR.ref) + ': ' + REF.map(r => `${I18N.lang === 'zh' ? r[1] : I18N.lang === 'en' ? r[2] : r[0]} ${I18N.lang === 'de' ? r[3] : r[3].replace(/,/g, '.')}`).join(' · ') });
      box.append(t, ref);
    }
    function update() {
      ctl.obj.set(st.obj); ctl.obj.disable(locked('obj'));
      [...ctl.obj.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.objs.includes(Object.keys(OBJ)[i]) ? '' : 'none'; });
      ctl.obj.el.style.display = st.objs.length > 1 ? '' : 'none';
      bW.textContent = T(STR.weigh); bD.textContent = T(STR.dip); bB.textContent = T(STR.back);
      bW.disabled = locked('move') || st.place === 'balance'; bD.disabled = locked('move') || st.place === 'cyl'; bB.hidden = locked('move') || st.place === 'table';
      const n = T(OBJ[st.obj].name), o = OBJ[st.obj];
      readout.textContent = st.place === 'table' ? T(STR.rT).replace('{n}', n) : st.place === 'balance' ? T(STR.rB).replace('{n}', n).replace('{m}', N_(mass(st.obj)))
        : (o.rho < 1 ? T(STR.rW) : T(STR.rC)).replace('{n}', n).replace('{l}', N_(level())).replace('{v}', N_(o.V));
      table();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      OBJ, mass, level,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.seen = []; st.got = {}; }
        if ('objs' in cfg) st.objs = cfg.objs.slice();
        if ('obj' in cfg && cfg.obj !== st.obj) { st.obj = cfg.obj; st.place = 'table'; }
        if ('place' in cfg) st.place = cfg.place;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      move, relabel() { ctl.obj.relabel(); update(); }
    };
  };
})();
