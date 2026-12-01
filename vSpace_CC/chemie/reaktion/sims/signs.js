/* Chemische Reaktionen – Kennzeichen einer Reaktion / 化学反应的特征 / signs of a chemical reaction.
   Four heating experiments over a Bunsen burner:
     wax  candle wax in a porcelain dish melts and sets again – a change of state, no new substance;
     fes  mixture of iron and sulfur powder in a test tube glows and turns into black iron sulfide; the glow keeps
          running after the flame is taken away (exothermic); a magnet pulls iron out of the mixture, not out of FeS;
     mg   magnesium ribbon burns with dazzling white light to white magnesium oxide;
     cu   copper sheet turns black where the flame touches it (copper oxide with oxygen from the air).
   The 2D panel is a lab journal: before / after / new substance? (filled in once an experiment has been done).
   This file holds logic, controls and the journal; signs3d.js renders 3D.

   apply(cfg) keys: exp, exps, t, phase ('start' | 'heated' | 'cooled'), magnet (bool), reset, locked (any of 'exp', 'heat', 'magnet')
   state: exp, t, target, phase, magnet, done {exp: true}, seen ('heat|fes', 'cool|wax', 'mag|fes|0', 'mag|fes|1') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const EXPS = ['wax', 'fes', 'mg', 'cu'];
  const STR = {
    exp: { de: 'Versuch', zh: '实验', en: 'Experiment' },
    wax: { de: 'Wachs', zh: '蜡', en: 'Wax' }, fes: { de: 'Eisen + Schwefel', zh: '铁 + 硫', en: 'Iron + sulfur' }, mg: { de: 'Magnesium', zh: '镁', en: 'Magnesium' }, cu: { de: 'Kupfer', zh: '铜', en: 'Copper' },
    heat: { de: '▶ Erhitzen', zh: '▶ 加热', en: '▶ Heat' }, cool: { de: '❄ Abkühlen lassen', zh: '❄ 冷却', en: '❄ Let it cool' },
    magnet: { de: 'Magnet-Test', zh: '用磁铁检验', en: 'Magnet test' }, again: { de: 'Neu ansetzen', zh: '重新开始', en: 'Start again' },
    obs: {
      wax: { start: { de: 'Kerzenwachs: weiß und fest.', zh: '蜡烛蜡：白色，固体。', en: 'Candle wax: white and solid.' },
             heated: { de: 'Das Wachs ist geschmolzen: klar und flüssig.', zh: '蜡熔化了：透明的液体。', en: 'The wax has melted: clear and liquid.' },
             cooled: { de: 'Wieder weiß und fest – es ist noch dasselbe Wachs.', zh: '又变成白色固体——还是原来的蜡。', en: 'White and solid again – it is still the same wax.' } },
      fes: { start: { de: 'Ein Gemisch aus grauem Eisenpulver und gelbem Schwefelpulver.', zh: '灰色铁粉和黄色硫粉的混合物。', en: 'A mixture of grey iron powder and yellow sulfur powder.' },
             heated: { de: 'Das Gemisch glühte auf, das Glühen lief von selbst weiter. Entstanden ist ein schwarzer, spröder Stoff.', zh: '混合物开始发红光，而且自己继续发光。生成了一种黑色、易碎的物质。', en: 'The mixture began to glow and the glow kept going by itself. A black, brittle substance has formed.' } },
      mg:  { start: { de: 'Magnesiumband: ein silbrig glänzendes Metall.', zh: '镁条：一种银白色、有光泽的金属。', en: 'Magnesium ribbon: a shiny silvery metal.' },
             heated: { de: 'Grell weißes Licht! Übrig bleibt ein weißes, pulvriges Produkt.', zh: '发出耀眼的白光！剩下白色粉末状的物质。', en: 'Dazzling white light! A white, powdery product is left.' } },
      cu:  { start: { de: 'Kupferblech: rotbraun glänzend.', zh: '铜片：紫红色，有光泽。', en: 'Copper sheet: shiny reddish brown.' },
             heated: { de: 'Wo die Flamme war, ist das Blech schwarz geworden. Abwischen lässt sich das nicht.', zh: '火焰烧过的地方变成了黑色，擦也擦不掉。', en: 'Where the flame was, the sheet has turned black. It cannot be wiped off.' } }
    },
    mag0: { de: ' · Magnet: zieht Eisenteilchen aus dem Gemisch heraus.', zh: ' · 磁铁：能把铁粉从混合物中吸出来。', en: ' · Magnet: pulls iron particles out of the mixture.' },
    mag1: { de: ' · Magnet: zieht nichts mehr an.', zh: ' · 磁铁：什么也吸不起来了。', en: ' · Magnet: no longer attracts anything.' },
    head: { de: ['Versuch', 'vorher', 'nachher', 'neuer Stoff?'], zh: ['实验', '之前', '之后', '有新物质吗？'], en: ['Experiment', 'before', 'after', 'new substance?'] },
    before: { wax: { de: 'weiß, fest', zh: '白色固体', en: 'white, solid' }, fes: { de: 'grau + gelb, magnetisch', zh: '灰 + 黄，有磁性', en: 'grey + yellow, magnetic' }, mg: { de: 'silbrig, Metall', zh: '银白色金属', en: 'silvery metal' }, cu: { de: 'rotbraun', zh: '紫红色', en: 'reddish brown' } },
    after: { wax: { de: 'weiß, fest', zh: '白色固体', en: 'white, solid' }, fes: { de: 'schwarz, nicht magnetisch', zh: '黑色，无磁性', en: 'black, not magnetic' }, mg: { de: 'weißes Pulver, Licht', zh: '白色粉末，发光', en: 'white powder, light' }, cu: { de: 'schwarzer Belag', zh: '黑色表层', en: 'black coating' } },
    yes: { de: 'ja', zh: '有', en: 'yes' }, no: { de: 'nein', zh: '没有', en: 'no' }
  };

  window.Sims = window.Sims || {};
  window.Sims.signs = function (init) {
    const st = Object.assign({ exp: 'wax', exps: EXPS.slice(), t: 0, target: null, phase: 'start', magnet: false, done: {}, seen: [], locked: [] }, init);
    let api = null, ctl = {}, box, readout, bHeat, bCool, bMag, bAgain, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function run(target, onEnd) {
      st.target = target; last = performance.now();
      clearInterval(timer);
      timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        const d = target - st.t, s = dt / 2.2;
        st.t = Math.abs(d) <= s ? target : st.t + Math.sign(d) * s;
        if (st.t === target) { clearInterval(timer); timer = null; st.target = null; onEnd(); }
        update();
      }, 30);
      update();
    }
    function heat() { if (locked('heat') || st.phase !== 'start' || st.target != null) return; st.magnet = false; run(1, () => { st.phase = 'heated'; st.done[st.exp] = true; see('heat|' + st.exp); }); }
    function cool() { if (locked('heat') || st.exp !== 'wax' || st.phase !== 'heated' || st.target != null) return; run(0, () => { st.phase = 'cooled'; see('cool|wax'); }); }
    function magnet() { if (locked('magnet') || st.exp !== 'fes' || st.target != null) return; st.magnet = !st.magnet; if (st.magnet) see('mag|fes|' + (st.phase === 'start' ? 0 : 1)); update(); }

    function build(stage, controls) {
      box = el('div', { class: 'journal' });
      stage.append(box);
      ctl.exp = Controls.segmented({ label: () => T(STR.exp), options: EXPS.map(k => ({ value: k, label: () => T(STR[k]) })), value: st.exp,
        onChange: v => { if (locked('exp') || st.target != null) return; st.exp = v; st.t = 0; st.phase = 'start'; st.magnet = false; update(); } });
      ctl.exp.el.classList.add('ctl-wrap');
      bHeat = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: heat });
      bCool = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: cool });
      bMag = el('button', { type: 'button', class: 'btn btn-small', onclick: magnet });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('heat') || st.target != null) return; st.t = 0; st.phase = 'start'; st.magnet = false; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.exp.el), el('div', { class: 'lens-ctl' }, bHeat, bCool, bMag, bAgain), readout);
    }
    function journal() {
      box.innerHTML = '';
      const t = el('table', { class: 'meter-table eq-table journal-table' });
      t.append(el('tr', {}, ...T(STR.head).map(h => el('th', { text: h }))));
      st.exps.forEach(k => {
        const d = st.done[k];
        t.append(el('tr', { class: k === st.exp ? 'is-cur' : '' }, el('th', { text: T(STR[k]) }), el('td', { text: T(STR.before[k]) }), el('td', { text: d ? T(STR.after[k]) : '?' }), el('td', { text: d ? T(k === 'wax' ? STR.no : STR.yes) : '?' })));
      });
      box.append(t);
    }
    function update() {
      const e = st.exp, busy = st.target != null;
      ctl.exp.set(e); ctl.exp.disable(locked('exp') || busy);
      [...ctl.exp.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.exps.includes(EXPS[i]) ? '' : 'none'; });
      ctl.exp.el.style.display = st.exps.length > 1 ? '' : 'none';
      bHeat.textContent = T(STR.heat); bHeat.disabled = locked('heat') || busy || st.phase !== 'start';
      bCool.textContent = T(STR.cool); bCool.style.display = e === 'wax' ? '' : 'none'; bCool.disabled = locked('heat') || busy || st.phase !== 'heated';
      bMag.textContent = T(STR.magnet); bMag.style.display = e === 'fes' ? '' : 'none'; bMag.disabled = locked('magnet') || busy; bMag.classList.toggle('is-on', st.magnet);
      bAgain.textContent = T(STR.again); bAgain.hidden = st.phase === 'start' || locked('heat') || busy;
      const ph = busy ? 'start' : st.phase;
      readout.textContent = T(STR.obs[e][ph] || STR.obs[e].heated) + (e === 'fes' && st.magnet ? T(st.phase === 'start' ? STR.mag0 : STR.mag1) : '');
      journal();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.seen = []; st.done = {}; }
        if ('exps' in cfg) st.exps = cfg.exps.slice();
        if ('exp' in cfg && cfg.exp !== st.exp) { st.exp = cfg.exp; st.t = 0; st.phase = 'start'; st.magnet = false; }
        ['t', 'phase', 'magnet'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if (cfg.phase === 'heated') st.done[st.exp] = true;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      heat, cool, magnet,
      finish() { if (st.target != null) st.t = st.target; }, // the running timer ends the step on its next tick
      relabel() { ctl.exp.relabel(); update(); }
    };
  };
})();
