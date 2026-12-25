/* Wahrscheinlichkeit – ein oder zwei Würfel / 一个或两个骰子 / one or two dice.
   n = 1: one red die; the number thrown 1 … 6 is counted, P = 1/6 each (lesson P-A01).
   n = 2: a red and a blue fair die are thrown together; the sum (Augensumme) 2 … 12 is counted. The 36 ordered results
   (red, blue) are equally likely, so P(sum = s) = (6 − |s − 7|) / 36. Single throws are animated in 3D; "×100" and
   "×1000" throw at once. Random numbers come from Math.random (different every time the page opens).
   This file holds the logic, the controls and the 2D view (SVG: relative frequencies of the sums, optionally with the
   theoretical values, and the 6 × 6 table of results); sims/dice3d.js renders 3D.

   init: n (1 or 2, fixed for a lesson), view ('hist' | 'trace'). The trace view (n = 1, lesson P-B02) plots the relative
   frequency of the 6 against the number of throws on a logarithmic axis; "new series" keeps up to three earlier series
   in grey.
   apply(cfg) keys: reset (clears all throws), mark (sum 2…12 highlighted in the table, or null), theory (bool),
                    locked (any of 'throw', 'many', 'mark', 'theory', 'reset')
   state: n, total, counts[1…6] or counts[2…12], last [red] / [red, blue] or null, mark, theory, seen ('mark|7' …), throwId (counts single throws) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const P2 = s => (6 - Math.abs(s - 7)) / 36;

  const STR = {
    throw1: { de: '🎲 Werfen', zh: '🎲 掷一次', en: '🎲 Throw' },
    many:   { de: '× {n}', zh: '× {n}', en: '× {n}' },
    reset:  { de: '↺ Neu anfangen', zh: '↺ 重新开始', en: '↺ Start again' },
    theory: { de: 'Wahrscheinlichkeiten zeigen', zh: '显示概率', en: 'Show probabilities' },
    total:  { de: 'Würfe', zh: '投掷次数', en: 'Throws' },
    last:   { de: 'letzter Wurf', zh: '上一次', en: 'last throw' },
    relH:   { de: 'relative Häufigkeit', zh: '频率', en: 'relative frequency' },
    sum:    { de: 'Augensumme', zh: '点数之和', en: 'Sum' },
    table:  { de: 'Alle 36 Ergebnisse (rot, blau)', zh: '全部 36 种结果（红，蓝）', en: 'All 36 results (red, blue)' },
    markInfo: { de: 'Augensumme {s}: {k} von 36 Ergebnissen → Wahrscheinlichkeit {k}/36 ≈ {p} · gemessen: {h} von {n}{r}',
                zh: '点数之和 {s}：36 种结果中有 {k} 种 → 概率 {k}/36 ≈ {p} · 实测：{n} 次中 {h} 次{r}',
                en: 'Sum {s}: {k} of 36 results → probability {k}/36 ≈ {p} · measured: {h} of {n}{r}' },
    clickHint: { de: 'Klicke auf eine Säule oder ein Feld der Tabelle, um eine Augensumme zu markieren.', zh: '点击一根柱子或表格中的一格，可以标出一个点数之和。', en: 'Click a bar or a table cell to mark a sum.' },
    trace:  { de: 'relative Häufigkeit der 6 nach n Würfen', zh: '掷 n 次后 6 的频率', en: 'relative frequency of the 6 after n throws' },
    newSeries: { de: '＋ Neue Versuchsreihe', zh: '＋ 新一组试验', en: '＋ New series' },
    sixNow: { de: 'Sechsen: {h} von {n} = {r}', zh: '6 出现了 {h} 次，共 {n} 次 = {r}', en: 'Sixes: {h} of {n} = {r}' },
    clickHint1: { de: 'Klicke auf eine Säule, um eine Augenzahl zu markieren.', zh: '点击一根柱子，可以标出一个点数。', en: 'Click a bar to mark a number.' },
    absH:   { de: 'Zahl über der Säule: absolute Häufigkeit', zh: '柱子上方的数：频数', en: 'Number above a bar: absolute frequency' },
    markInfo1: { de: 'Augenzahl {s}: 1 von 6 Ergebnissen → Wahrscheinlichkeit 1/6 ≈ {p} · gemessen: {h} von {n}{r}',
                 zh: '点数 {s}：6 种结果中的 1 种 → 概率 1/6 ≈ {p} · 实测：{n} 次中 {h} 次{r}',
                 en: 'Number {s}: 1 of 6 results → probability 1/6 ≈ {p} · measured: {h} of {n}{r}' }
  };

  window.Sims = window.Sims || {};
  window.Sims.dice = function (init) {
    const st = Object.assign({ n: 2, view: 'hist', series: [], old: [], seriesNo: 1, total: 0, counts: new Array(13).fill(0), last: null, mark: null, theory: false, seen: [], locked: [], throwId: 0 }, init);
    let api = null, svg, readout, info, btn1, btnM = [], btnR, btnNew, ctlTheory;
    function newSeries() {
      if (locked('reset') || !st.total) return;
      st.old.push(st.series); if (st.old.length > 3) st.old.shift();
      st.series = []; st.total = 0; st.counts = new Array(13).fill(0); st.last = null; st.seriesNo++;
      see('series|' + st.seriesNo); update();
    }
    function drawTrace(S_, txt) {
      const W = 760, H = 300, gx = 50, gy = 24, gw = 680, gh = 230, nmax = 100000;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const X = n => gx + Math.log10(Math.max(1, n)) / Math.log10(nmax) * gw, Y = v => gy + gh - Math.min(v, 0.5) / 0.5 * gh;
      [0, 0.1, 0.2, 0.3, 0.4, 0.5].forEach(v => { S_('line', { x1: gx, x2: gx + gw, y1: Y(v), y2: Y(v), style: `stroke:var(--muted);opacity:${v ? 0.25 : 0.8}` }); txt(gx - 6, Y(v) + 5, N_(v, 1), 13, 'end', 'var(--muted)'); });
      [1, 10, 100, 1000, 10000, 100000].forEach(n => { S_('line', { x1: X(n), x2: X(n), y1: gy, y2: gy + gh, style: 'stroke:var(--muted);opacity:.25' }); txt(X(n), gy + gh + 18, n.toLocaleString(I18N.locale), 13, 'middle', 'var(--muted)'); });
      txt(gx, 14, T(STR.trace), 13, 'start', 'var(--muted)');
      S_('line', { x1: gx, x2: gx + gw, y1: Y(1 / 6), y2: Y(1 / 6), style: 'stroke:#e3b552;stroke-width:3;stroke-dasharray:8 5' });
      txt(gx + gw - 4, Y(1 / 6) - 6, '1/6', 13, 'end', '#b07c14');
      const line = (all, color, w) => { const pts = all.filter(p => p[0] <= nmax); if (pts.length < 2) return; S_('polyline', { points: pts.map(([n, v]) => `${X(n).toFixed(1)},${Y(v).toFixed(1)}`).join(' '), style: `fill:none;stroke:${color};stroke-width:${w}` }); };
      st.old.forEach(p => line(p, 'var(--muted)', 1.5));
      line(st.series, '#2f6fae', 2.5);
    }
    const phone = window.matchMedia('(max-width: 600px)');
    phone.addEventListener?.('change', () => { if (svg) draw(); });
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const roll = () => 1 + Math.floor(Math.random() * 6);
    const one = () => st.n === 1;
    const lo = () => one() ? 1 : 2, hi = () => one() ? 6 : 12;
    const P = s => one() ? 1 / 6 : P2(s);

    function throwN(n, animate) {
      for (let i = 0; i < n; i++) {
        if (one()) { const a = roll(); st.counts[a]++; st.last = [a]; }
        else { const a = roll(), b = roll(); st.counts[a + b]++; st.last = [a, b]; }
        st.total++;
        if (st.view === 'trace') {
          const t = st.total;
          if (t <= 200 || (t <= 2000 && t % 5 === 0) || (t <= 20000 && t % 50 === 0) || t % 500 === 0) st.series.push([t, st.counts[6] / t]);
        }
      }
      if (animate) st.throwId++;
      update();
    }
    function setMark(s) { if (locked('mark')) return; st.mark = s; see('mark|' + s); update(); }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'dice-svg');
      info = el('p', { class: 'sim-readout ray-readout' });
      stage.append(svg, info);
      btn1 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (!locked('throw')) throwN(1, true); } });
      btnNew = el('button', { type: 'button', class: 'link-btn', onclick: () => newSeries() });
      btnM = (st.view === 'trace' ? [10, 100, 1000, 10000] : one() ? [10, 100, 1000] : [100, 1000]).map(n => el('button', { type: 'button', class: 'btn btn-small', 'data-n': n, onclick: () => { if (!locked('many')) throwN(n, false); } }));
      btnR = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('reset')) return; st.total = 0; st.counts = new Array(13).fill(0); st.last = null; update(); } });
      ctlTheory = Controls.toggle({ label: () => T(STR.theory), value: st.theory, onChange: v => { if (locked('theory')) return; st.theory = v; if (v) see('theory'); update(); } });
      readout = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, btn1, ...btnM, ctlTheory.el, btnR, btnNew), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs, parent = svg) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
      // the .schematic CSS enlarges .sim-label / .sim-muted, so sizes are set inline here
      const txt = (x, y, str, size, anchor = 'start', fill = 'var(--text)', weight = 500) => {
        const t = S_('text', { x, y, 'text-anchor': anchor, 'pointer-events': 'none' });
        t.textContent = str; t.style.cssText = `font-size:${size}px;fill:${fill};font-weight:${weight};font-family:var(--font)`;
        return t;
      };
      // phones: table below the chart, so the text stays readable
      const narrow = phone.matches;
      const W = narrow ? 470 : 760, H = one() ? 300 : narrow ? 585 : 300;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = '';
      if (st.view === 'trace') return drawTrace(S_, txt);
      // histogram of relative frequencies
      const gx = 46, gy = 30, gw = one() ? W - 70 : narrow ? 410 : 420, gh = 216;
      // after only a few throws a bar can be higher than the usual axis: then the axis goes up to 1
      const hMax = st.total ? Math.max(...st.counts) / st.total : 0, base = one() ? 0.35 : 0.25, ymax = hMax > base ? 1 : base;
      const Y = v => gy + gh - Math.min(v, ymax) / ymax * gh;
      (ymax === 1 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : one() ? [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35] : [0, 0.05, 0.1, 0.15, 0.2, 0.25]).forEach(v => {
        S_('line', { x1: gx, x2: gx + gw, y1: Y(v), y2: Y(v), stroke: '#8a958f', 'stroke-opacity': v ? 0.25 : 0.8 });
        txt(gx - 6, Y(v) + 5, N_(v, 2), 13, 'end', 'var(--muted)');
      });
      txt(gx, 13, T(STR.relH) + '   ·   ' + T(STR.absH), 13, 'start', 'var(--muted)');
      const nb = hi() - lo() + 1, bw = gw / nb;
      for (let s = lo(); s <= hi(); s++) {
        const x = gx + (s - lo()) * bw, h = st.total ? st.counts[s] / st.total : 0, on = st.mark === s;
        const r = S_('rect', { x: x + 4, y: Y(h), width: bw - 8, height: gy + gh - Y(h), fill: on ? '#c44832' : '#2f6fae', opacity: 0.85, class: 'dice-bar' });
        const hit = S_('rect', { x, y: gy, width: bw, height: gh + 24, fill: 'transparent', style: 'cursor:pointer' });
        hit.addEventListener('click', () => setMark(s));
        if (st.theory) S_('line', { x1: x + 2, x2: x + bw - 2, y1: Y(P(s)), y2: Y(P(s)), stroke: '#e3b552', 'stroke-width': 4 });
        txt(x + bw / 2, gy + gh + 20, s, 16, 'middle', on ? '#c44832' : 'var(--text)', 700);
        if (st.total) txt(x + bw / 2, Y(h) - 5, st.counts[s], 11, 'middle', 'var(--muted)');
        r.setAttribute('pointer-events', 'none');
      }
      if (one()) return;
      // 6 × 6 table
      const tx = narrow ? 115 : 500, ty = narrow ? 322 : 40, c = 36;
      txt(tx + 20, ty - 25, T(STR.table), 14, 'start', 'var(--muted)');
      for (let a = 1; a <= 6; a++) {
        txt(tx + 8, ty + 30 + (a - 1) * c + c / 2 + 3, a, 16, 'middle', '#c0392b', 700);
        txt(tx + 20 + (a - 1) * c + (c - 3) / 2, ty + 20, a, 16, 'middle', '#2f6fae', 700);
        for (let b = 1; b <= 6; b++) {
          const s = a + b, on = st.mark === s, isLast = st.last && st.last[0] === a && st.last[1] === b;
          const x = tx + 20 + (b - 1) * c, y = ty + 30 + (a - 1) * c;
          const cell = S_('rect', { x, y, width: c - 3, height: c - 3, rx: 3, 'stroke-width': 3, style: `cursor:pointer;fill:${on ? '#c44832' : 'var(--surface-2)'};stroke:${isLast ? 'var(--text)' : 'none'}` });
          cell.addEventListener('click', () => setMark(s));
          txt(x + (c - 3) / 2, y + c / 2 + 3, s, 14, 'middle', on ? '#fff' : 'var(--text)', on ? 700 : 500);
        }
      }
    }

    function update() {
      btn1.textContent = T(STR.throw1);
      btnM.forEach(b => { b.textContent = T(STR.many).replace('{n}', b.dataset.n); b.disabled = locked('many'); b.style.display = locked('many') ? 'none' : ''; });
      btn1.disabled = locked('throw');
      btnR.textContent = T(STR.reset); btnR.hidden = !st.total || locked('reset');
      ctlTheory.set(st.theory); ctlTheory.disable(locked('theory'));
      ctlTheory.el.style.display = locked('theory') && !st.theory ? 'none' : '';
      const last = !st.last ? '' : one() ? ` · ${T(STR.last)}: ${st.last[0]}` : ` · ${T(STR.last)}: ${st.last[0]} + ${st.last[1]} = ${st.last[0] + st.last[1]}`;
      readout.textContent = `${T(STR.total)}: ${st.total}${last}`;
      if (st.mark && one()) {
        const h = st.counts[st.mark];
        info.textContent = T(STR.markInfo1).replace('{s}', st.mark).replace('{p}', N_(1 / 6, 3))
          .replace('{h}', h).replace('{n}', st.total).replace('{r}', st.total ? ` = ${N_(h / st.total, 3)}` : '');
      } else if (st.mark) {
        const k = 6 - Math.abs(st.mark - 7), h = st.counts[st.mark];
        info.textContent = T(STR.markInfo).replace('{s}', st.mark).replace(/\{k\}/g, k).replace('{p}', N_(k / 36, 3))
          .replace('{h}', h).replace('{n}', st.total).replace('{r}', st.total ? ` = ${N_(h / st.total, 3)}` : '');
      } else info.textContent = T(one() ? STR.clickHint1 : STR.clickHint);
      info.style.display = locked('mark') && !st.mark ? 'none' : '';
      if (st.view === 'trace') {
        info.style.display = '';
        info.textContent = T(STR.sixNow).replace('{h}', st.counts[6]).replace('{n}', st.total).replace('{r}', st.total ? N_(st.counts[6] / st.total, 4) : '–');
        ctlTheory.el.style.display = 'none';
      }
      btnNew.textContent = T(STR.newSeries); btnNew.style.display = st.view === 'trace' && st.total && !locked('reset') ? '' : 'none';
      if (st.view === 'trace') btnR.hidden = true;
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      P: P2,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.total = 0; st.counts = new Array(13).fill(0); st.last = null; st.seen = []; st.mark = null; st.series = []; st.old = []; st.seriesNo = 1; }
        if ('mark' in cfg) st.mark = cfg.mark;
        if ('theory' in cfg) st.theory = cfg.theory;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      throwN,
      relabel() { ctlTheory.relabel(); update(); }
    };
  };
})();
