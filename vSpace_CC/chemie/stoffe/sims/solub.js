/* Stoffe und Teilchen – Lösen und Löslichkeit / 溶解与溶解度 / dissolving and solubility.
   100 g water in a beaker on a hot plate. Solubility in g per 100 g water (table values, linear in between):
     NaCl   0 °C 35.7 · 20 °C 35.9 · 40 °C 36.4 · 60 °C 37.1 · 80 °C 38.0 · 100 °C 39.2
     KNO3   0 °C 13.3 · 20 °C 31.6 · 40 °C 63.9 · 60 °C 110 · 80 °C 169 · 100 °C 246
     sugar  0 °C 179 · 20 °C 204 · 40 °C 238 · 60 °C 287 · 80 °C 362 · 100 °C 487
   Dissolved = min(added, solubility); the rest lies at the bottom (undissolved solid). Each click adds 10 g.
   This file holds logic, controls and the solubility curves; solub3d.js renders 3D.

   apply(cfg) keys: sub ('NaCl' | 'KNO3' | 'sugar'), subs, temp (°C), m (g added), reset, locked (any of 'sub', 'add', 'temp')
   state: sub, temp, m, allHot (all dissolved at least once since the last addition), seen ('sat|NaCl', 'hot|NaCl',
          'diss|KNO3', 'cryst|KNO3') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const S = {
    NaCl:  { pts: [35.7, 35.9, 36.4, 37.1, 38.0, 39.2], color: 0xf4f4f0, name: { de: 'Kochsalz', zh: '食盐', en: 'table salt' }, f: 'NaCl' },
    KNO3:  { pts: [13.3, 31.6, 63.9, 110, 169, 246], color: 0xf6f3ff, name: { de: 'Kaliumnitrat', zh: '硝酸钾', en: 'potassium nitrate' }, f: 'KNO₃' },
    sugar: { pts: [179, 204, 238, 287, 362, 487], color: 0xfbfaf2, name: { de: 'Zucker', zh: '蔗糖', en: 'sugar' }, f: 'C₁₂H₂₂O₁₁' }
  };
  const sol = (k, t) => { const p = S[k].pts, x = Math.max(0, Math.min(100, t)) / 20, i = Math.min(4, Math.floor(x)); return p[i] + (p[i + 1] - p[i]) * (x - i); };
  const STR = {
    sub: { de: 'Stoff', zh: '物质', en: 'Substance' }, temp: { de: 'Temperatur', zh: '温度', en: 'Temperature' },
    add: { de: '+ 10 g', zh: '+ 10 g', en: '+ 10 g' }, again: { de: 'Neu ansetzen', zh: '重新开始', en: 'Start again' },
    read: { de: '{n}: {m} g in 100 g Wasser bei {t} °C · löslich: {s} g · gelöst: {d} g · Bodensatz: {r} g', zh: '{n}：{m} g 加入 100 g 水中，{t} °C · 溶解度：{s} g · 已溶解：{d} g · 未溶解：{r} g', en: '{n}: {m} g in 100 g water at {t} °C · solubility: {s} g · dissolved: {d} g · undissolved: {r} g' },
    sat: { de: ' – gesättigt', zh: '——饱和', en: ' – saturated' },
    axT: { de: 'ϑ in °C', zh: 'ϑ / °C', en: 'ϑ in °C' }, axS: { de: 'Löslichkeit in g / 100 g Wasser', zh: '溶解度 / (g/100 g 水)', en: 'solubility in g / 100 g water' }
  };

  window.Sims = window.Sims || {};
  window.Sims.solub = function (init) {
    const st = Object.assign({ sub: 'NaCl', subs: Object.keys(S), temp: 20, m: 0, allHot: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, bAdd, bAgain;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const res = () => { const s = sol(st.sub, st.temp), d = Math.min(st.m, s); return { s, d, r: st.m - d }; };

    function evaluate() {
      const r = res();
      if (r.r > 0.05) see('sat|' + st.sub);
      if (st.sub === 'NaCl' && st.temp >= 80 && st.m > 38) see('hot|NaCl');
      if (st.m >= (st.sub === 'KNO3' ? 60 : 40) && r.r < 0.05 && st.temp > 20) { st.allHot = true; see('diss|' + st.sub); }
      if (st.allHot && r.r > 0.05) see('cryst|' + st.sub);
    }
    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 330 200');
      stage.append(svg);
      ctl.sub = Controls.segmented({ label: () => T(STR.sub), options: Object.keys(S).map(k => ({ value: k, label: () => T(S[k].name) })), value: st.sub,
        onChange: v => { if (locked('sub')) return; st.sub = v; st.m = 0; st.allHot = false; update(); } });
      ctl.sub.el.classList.add('ctl-wrap');
      ctl.temp = Controls.slider({ label: () => T(STR.temp), min: 0, max: 100, step: 5, value: st.temp, format: v => `${Math.round(v)} °C`, onChange: v => { if (locked('temp')) return; st.temp = Math.round(v); update(); } });
      bAdd = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (locked('add') || st.m >= 300) return; st.m += 10; st.allHot = false; update(); } });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('add')) return; st.m = 0; st.allHot = false; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.sub.el), el('div', { class: 'lens-ctl' }, ctl.temp.el, bAdd, bAgain), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const L = 36, R = 316, Tp = 14, B = 164, X = t => L + (R - L) * t / 100, Y = g => B - (B - Tp) * Math.min(g, 260) / 260, css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
      for (let g = 0; g <= 250; g += 50) { S_('line', { x1: L, y1: Y(g), x2: R, y2: Y(g), style: 'stroke:#e2ddd2' }); txt(L - 4, Y(g) + 4, String(g), css, 'end'); }
      for (let t = 0; t <= 100; t += 20) txt(X(t), B + 12, String(t), css);
      txt(L, Tp - 4, T(STR.axS), css, 'start'); txt((L + R) / 2, B + 26, T(STR.axT), css);
      [['NaCl', '#2f6fae'], ['KNO3', '#d0632c'], ['sugar', '#3e8e4f']].forEach(([k, c]) => {
        const pts = []; for (let t = 0; t <= 100; t += 2) pts.push(`${X(t).toFixed(1)},${Y(sol(k, t)).toFixed(1)}`);
        S_('polyline', { points: pts.join(' '), style: `fill:none;stroke:${c};stroke-width:${k === st.sub ? 2.4 : 1.2};opacity:${k === st.sub ? 1 : 0.5}` });
        const tl = k === 'sugar' ? 18 : k === 'KNO3' ? 66 : 88; txt(X(tl), Y(sol(k, tl)) - 6, T(S[k].name), `font-size:9.5px;font-weight:700;fill:${c};font-family:var(--font)`);
      });
      const r = res();
      S_('circle', { cx: X(st.temp), cy: Y(st.m), r: 5, style: `fill:${r.r > 0.05 ? '#d8392c' : '#ffffff'};stroke:#1d2724;stroke-width:1.5` });
    }
    function update() {
      evaluate();
      ctl.sub.set(st.sub); ctl.sub.disable(locked('sub'));
      [...ctl.sub.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.subs.includes(Object.keys(S)[i]) ? '' : 'none'; });
      ctl.sub.el.style.display = st.subs.length > 1 ? '' : 'none';
      ctl.temp.set(st.temp); ctl.temp.disable(locked('temp'));
      bAdd.textContent = T(STR.add); bAdd.disabled = locked('add') || st.m >= 300;
      bAgain.textContent = T(STR.again); bAgain.hidden = !st.m || locked('add');
      const r = res();
      readout.textContent = T(STR.read).replace('{n}', `${T(S[st.sub].name)} (${S[st.sub].f})`).replace('{m}', st.m).replace('{t}', st.temp).replace('{s}', N_(r.s)).replace('{d}', N_(r.d)).replace('{r}', N_(r.r)) + (r.r > 0.05 ? T(STR.sat) : '');
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      S, sol, res,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('subs' in cfg) st.subs = cfg.subs.slice();
        if ('sub' in cfg && cfg.sub !== st.sub) { st.sub = cfg.sub; st.m = 0; st.allHot = false; }
        ['temp', 'm'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('m' in cfg) st.allHot = false;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
