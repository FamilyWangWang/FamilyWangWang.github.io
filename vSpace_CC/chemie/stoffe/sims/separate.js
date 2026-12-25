/* Stoffe und Teilchen – Trennverfahren / 分离方法 / separation methods.
   A mixture of sand and table salt is separated step by step:
     stage 0 dry mixture → 'water' (add water, stir: salt dissolves) → stage 1 suspension
     → 'filter' (sand stays in the filter as residue, salt water runs through as filtrate) → stage 2 filtrate
     → 'evap' (evaporate: water leaves as vapour, salt crystals remain) → stage 3,  or
     → 'distill' (boil, condense the vapour in a cooled test tube: pure water, salt stays in the flask) → stage 4.
   Wrong order gives an explanation instead of an action. Each action runs t 0 → 1 (2.5 s).
   This file holds logic, controls and the flow chart; separate3d.js renders 3D.

   apply(cfg) keys: stage, actions (offered), reset, locked (any of 'act')
   state: stage, act (running action), t, msg, seen ('act|water', 'act|filter', 'act|evap', 'act|distill', 'wrong') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const ACT = ['water', 'filter', 'evap', 'distill', 'magnet'];
  const NEED = { water: 0, filter: 1, evap: 2, distill: 2 };
  const STR = {
    water: { de: 'Wasser zugeben, umrühren', zh: '加水搅拌', en: 'Add water, stir' }, filter: { de: 'Filtrieren', zh: '过滤', en: 'Filter' },
    evap: { de: 'Eindampfen', zh: '蒸发', en: 'Evaporate' }, distill: { de: 'Destillieren', zh: '蒸馏', en: 'Distil' }, magnet: { de: 'Magnet', zh: '磁铁', en: 'Magnet' },
    again: { de: 'Neu beginnen', zh: '重新开始', en: 'Start again' },
    st: [
      { de: 'Trockenes Gemisch aus Sand (braun) und Salz (weiß).', zh: '沙子（棕色）和食盐（白色）的干燥混合物。', en: 'Dry mixture of sand (brown) and salt (white).' },
      { de: 'Das Salz hat sich im Wasser gelöst, der Sand liegt am Boden.', zh: '盐溶解在水里了，沙子沉在底部。', en: 'The salt has dissolved in the water, the sand lies at the bottom.' },
      { de: 'Im Filter: Sand (Rückstand). Im Kolben: klares Salzwasser (Filtrat).', zh: '滤纸上：沙子（滤渣）。锥形瓶里：澄清的盐水（滤液）。', en: 'In the filter: sand (residue). In the flask: clear salt water (filtrate).' },
      { de: 'Das Wasser ist verdampft, in der Schale bleiben weiße Salzkristalle.', zh: '水蒸发掉了，蒸发皿里留下白色的盐晶体。', en: 'The water has evaporated; white salt crystals remain in the dish.' },
      { de: 'Im Reagenzglas: reines Wasser (Destillat). Im Kolben: Salz.', zh: '试管里：纯水（蒸馏液）。烧瓶里：盐。', en: 'In the test tube: pure water (distillate). In the flask: salt.' }
    ],
    wrong: {
      filter0: { de: 'Sand und Salz sind beide feste Körnchen – beide bleiben im Filter hängen. Erst muss etwas gelöst werden.', zh: '沙子和盐都是固体颗粒——两者都会留在滤纸上。要先把其中一种溶解。', en: 'Sand and salt are both solid grains – both get stuck in the filter. First something has to be dissolved.' },
      evap: { de: 'Eindampfen würde nur das Wasser entfernen – Sand und Salz blieben zusammen zurück. Erst filtrieren!', zh: '蒸发只能除去水——沙子和盐会一起留下。要先过滤！', en: 'Evaporating would only remove the water – sand and salt would be left together. Filter first!' },
      evap0: { de: 'Hier ist noch gar kein Wasser, das verdampfen könnte. Erst muss etwas gelöst werden.', zh: '这里还没有水可以蒸发。要先把其中一种溶解。', en: 'There is no water here yet that could evaporate. First something has to be dissolved.' },
      magnet: { de: 'Weder Sand noch Salz ist magnetisch. Ein Magnet trennt nur Eisen (oder Nickel, Cobalt) aus einem Gemisch.', zh: '沙子和盐都没有磁性。磁铁只能从混合物中分离出铁（或镍、钴）。', en: 'Neither sand nor salt is magnetic. A magnet only separates iron (or nickel, cobalt) from a mixture.' },
      done: { de: 'Das ist schon erledigt.', zh: '这一步已经做过了。', en: 'That has already been done.' }
    },
    flow: { de: ['Gemisch', 'Lösen', 'Filtrieren', 'Eindampfen', 'oder Destillieren'], zh: ['混合物', '溶解', '过滤', '蒸发', '或蒸馏'], en: ['mixture', 'dissolve', 'filter', 'evaporate', 'or distil'] },
    prop: { de: ['', 'Löslichkeit', 'Teilchengröße', 'Siedetemperatur', 'Siedetemperatur'], zh: ['', '溶解性', '颗粒大小', '沸点', '沸点'], en: ['', 'solubility', 'particle size', 'boiling point', 'boiling point'] }
  };

  window.Sims = window.Sims || {};
  window.Sims.separate = function (init) {
    const st = Object.assign({ stage: 0, actions: ACT.slice(), act: null, t: 0, msg: null, seen: [], locked: [] }, init);
    let api = null, box, readout, btns = {}, bAgain, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function act(a) {
      if (locked('act') || st.act) return;
      st.msg = null;
      if (a === 'magnet') { st.msg = 'magnet'; see('wrong'); return update(); }
      // too early: explain why; already past this step: say so; otherwise run it
      if (st.stage < NEED[a]) { st.msg = a === 'filter' ? 'filter0' : st.stage === 0 ? 'evap0' : 'evap'; see('wrong'); return update(); }
      if (st.stage > NEED[a]) { st.msg = 'done'; return update(); }
      st.act = a; st.t = 0; last = performance.now();
      timer = setInterval(() => {
        const now = performance.now(); st.t = Math.min(1, st.t + (now - last) / 2500); last = now;
        if (st.t >= 1) { clearInterval(timer); timer = null; st.stage = a === 'distill' ? 4 : NEED[a] + 1; st.act = null; st.t = 0; see('act|' + a); }
        update();
      }, 30);
      update();
    }
    function build(stage, controls) {
      box = el('div', { class: 'sep-flow' });
      stage.append(box);
      ACT.forEach(a => { btns[a] = el('button', { type: 'button', class: 'btn btn-small', onclick: () => act(a) }); });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('act') || st.act) return; st.stage = 0; st.msg = null; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ...ACT.map(a => btns[a]), bAgain), readout);
    }
    function flow() {
      box.innerHTML = '';
      const F = T(STR.flow), P = T(STR.prop), done = [true, st.stage >= 1, st.stage >= 2, st.stage === 3, st.stage === 4];
      F.forEach((f, i) => {
        const n = el('div', { class: 'sep-step' + (done[i] ? ' is-done' : '') + (st.act && ['water', 'filter', 'evap', 'distill'].indexOf(st.act) + 1 === i ? ' is-now' : '') });
        n.append(el('b', { text: f }), el('small', { text: P[i] }));
        box.append(n);
      });
    }
    function update() {
      ACT.forEach(a => { const b = btns[a]; b.textContent = T(STR[a]); b.style.display = st.actions.includes(a) ? '' : 'none'; b.disabled = locked('act') || !!st.act; });
      bAgain.textContent = T(STR.again); bAgain.hidden = !st.stage || locked('act') || !!st.act;
      readout.textContent = st.msg ? T(STR.wrong[st.msg]) : T(STR.st[st.stage]);
      flow();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('actions' in cfg) st.actions = cfg.actions.slice();
        if ('stage' in cfg) { st.stage = cfg.stage; st.msg = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      act, finish() { if (st.act) st.t = 0.999; },
      relabel() { update(); }
    };
  };
})();
