/* Schwingungen & Wellen – noise and noise protection (Kl. 7/8). Outdoors on a large meadow (no reflections).
   One or two identical loudspeakers each produce 90.0 dB at 1 m. A sound level meter (or the ear of a dummy head)
   stands at the distance r = 1, 2, 4, 8, 16 or 32 m. Model (point sources, free field, incoherent noise):
     L = 90 dB + 10 lg(n) − 20 lg(r / 1 m) − D
   with the protection D = 0 (none), 15 dB (a noise barrier wall between source and listener, model value) or 25 dB
   (ear defenders on the dummy head). Doubling r: −6.0 dB; two sources: +3.0 dB. The meter shows 0.1 dB.
   This file holds the model, the controls and the 2D view (level scale and a side view); sims/noise3d.js renders 3D.

   apply(cfg) keys: n (1|2), r (m), prot ('none'|'wall'|'muffs'), prots (allowed list), records, cols,
                    locked (any of 'n','r','prot','record')
   state.res = { L (dB, exact), Ls (shown, 0.1 dB) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const RS = [1, 2, 4, 8, 16, 32], PROTS = ['none', 'wall', 'muffs'], DP = { none: 0, wall: 15, muffs: 25 };

  const STR = {
    n:     { de: 'Lautsprecher', zh: '扬声器数量', en: 'Loudspeakers' },
    r:     { de: 'Abstand r', zh: '距离 r', en: 'Distance r' },
    prot:  { de: 'Schutz', zh: '防护', en: 'Protection' },
    none:  { de: 'keiner', zh: '无', en: 'none' },
    wall:  { de: 'Lärmschutzwand', zh: '隔音墙', en: 'noise barrier' },
    muffs: { de: 'Gehörschutz', zh: '护耳器', en: 'ear defenders' },
    level: { de: 'Schallpegel', zh: '声级', en: 'Sound level' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    danger:{ de: 'ab etwa 85 dB: auf Dauer schädlich', zh: '约 85 dB 以上：长期会损伤听力', en: 'from about 85 dB: harmful over time' },
    scale: [
      [20, { de: 'Blätterrauschen', zh: '树叶沙沙声', en: 'rustling leaves' }],
      [40, { de: 'leise Wohnung', zh: '安静的房间', en: 'quiet flat' }],
      [60, { de: 'Gespräch', zh: '谈话', en: 'conversation' }],
      [80, { de: 'starker Straßenverkehr', zh: '繁忙的交通', en: 'heavy traffic' }],
      [100, { de: 'Disco', zh: '迪斯科舞厅', en: 'disco' }],
      [120, { de: 'Schmerzgrenze', zh: '痛阈', en: 'threshold of pain' }]
    ],
    hint:  { de: 'Einstellungen unten wählen. Der Pegel wird am Messgerät bzw. im Ohr des Kunstkopfs gemessen.', zh: '在下面选择设置。声级在声级计处或人头模型的耳朵里测量。', en: 'Choose the settings below. The level is measured at the meter, i.e. in the ear of the dummy head.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.noise = function (init) {
    const st = Object.assign({ n: 1, r: 1, prot: 'none', prots: PROTS.slice(), records: [], cols: null, locked: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);
    const level = (n, r, p) => 90 + 10 * Math.log10(n) - 20 * Math.log10(r) - DP[p];

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 460, class: 'noise-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      ctl.n = Controls.segmented({ label: () => T_(STR.n), options: [1, 2].map(v => ({ value: v, label: () => String(v) })), value: st.n, onChange: v => { st.n = v; update(); } });
      ctl.r = Controls.segmented({ label: () => T_(STR.r), options: RS.map(v => ({ value: v, label: () => `${v} m` })), value: st.r, onChange: v => { st.r = v; update(); } });
      ctl.prot = Controls.segmented({ label: () => T_(STR.prot), options: PROTS.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.prot, onChange: v => { st.prot = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.n.el, ctl.r.el, ctl.prot.el), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }
    function update(silent) {
      if (!st.prots.includes(st.prot)) st.prot = st.prots[0];
      const L = level(st.n, st.r, st.prot);
      st.res = { L, Ls: Math.round(L * 10) / 10 };
      ['n', 'r', 'prot'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.prot.el.style.display = st.prots.length > 1 ? '' : 'none';
      [...ctl.prot.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.prots.includes(PROTS[i]); });
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }
    function label(s, x, y, col = '#e8eaec', align = 'left', size = 18) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function draw() {
      const w = canvas.width, h = canvas.height, L = st.res.Ls;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      // level scale (left)
      const x0 = 70, y0 = h - 30, sh = h - 60, Y = l => y0 - l / 130 * sh;
      const g = ctx.createLinearGradient(0, Y(0), 0, Y(130));
      g.addColorStop(0, '#2e7d32'); g.addColorStop(0.5, '#f9a825'); g.addColorStop(0.65, '#ef6c00'); g.addColorStop(1, '#c62828');
      ctx.fillStyle = g; ctx.fillRect(x0, Y(130), 26, sh);
      for (let l = 0; l <= 130; l += 10) { ctx.fillStyle = '#aab4be'; ctx.fillRect(x0 - 8, Y(l) - 1, 8, 2); label(String(l), x0 - 12, Y(l), '#aab4be', 'right', 15); }
      STR.scale.forEach(([l, t]) => label(`${l} dB  ${T_(t)}`, x0 + 40, Y(l), '#cfd6dd', 'left', 15));
      ctx.strokeStyle = '#ff5252'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, Y(85)); ctx.lineTo(x0 + 260, Y(85)); ctx.stroke(); ctx.setLineDash([]);
      label(T_(STR.danger), x0 + 40, Y(85) - 14, '#ff8a80', 'left', 14);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x0 + 30, Y(L)); ctx.lineTo(x0 + 46, Y(L) - 10); ctx.lineTo(x0 + 46, Y(L) + 10); ctx.closePath(); ctx.fill();
      // side view (right): sources, wall, listener on a log distance axis
      const ax = 420, aw = 340, ay = 260, X = r => ax + Math.log2(r) / 5 * aw;
      ctx.fillStyle = '#2e5e2e'; ctx.fillRect(ax - 40, ay + 20, aw + 80, 12);
      for (let i = 0; i < st.n; i++) { ctx.fillStyle = '#3a3f46'; ctx.fillRect(ax - 34, ay - 40 - i * 46, 30, 40); ctx.fillStyle = '#9aa2ab'; ctx.beginPath(); ctx.arc(ax - 19, ay - 20 - i * 46, 10, 0, 2 * Math.PI); ctx.fill(); }
      RS.forEach(r => { ctx.fillStyle = '#aab4be'; ctx.fillRect(X(r) - 1, ay + 32, 2, 8); label(`${r} m`, X(r), ay + 52, '#aab4be', 'center', 14); });
      if (st.prot === 'wall') { ctx.fillStyle = '#9e9e9e'; ctx.fillRect((ax + X(st.r)) / 2 - 6, ay - 80, 12, 100); }
      ctx.fillStyle = '#f1d3b0'; ctx.beginPath(); ctx.arc(X(st.r), ay - 20, 16, 0, 2 * Math.PI); ctx.fill();
      if (st.prot === 'muffs') { ctx.fillStyle = '#c62828'; ctx.fillRect(X(st.r) - 6, ay - 30, 12, 20); }
      label(`${N_(L, 1)} dB`, X(st.r), ay - 60, '#fff', 'center', 22);
      label(T_({ de: 'Abstand (logarithmisch dargestellt)', zh: '距离（对数刻度）', en: 'distance (log scale)' }), ax + aw / 2, ay + 80, '#8d98a3', 'center', 14);
      readout.textContent = `${T_(STR.level)}: L = ${N_(L, 1)} dB  ·  r = ${st.r} m  ·  ${st.n} × 90 dB (1 m)  ·  ${T_(STR.prot)}: ${T_(STR[st.prot])}`;
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      canvas.setAttribute('aria-label', readout.textContent);
    }
    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        n: () => row(T_(STR.n), x => String(x.n)),
        r: () => row('r', x => `${x.r} m`),
        prot: () => row(T_(STR.prot), x => T_(STR[x.prot])),
        L: () => row('L', x => `${N_(x.Ls, 1)} dB`)
      };
      (st.cols || ['n', 'r', 'prot', 'L']).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }
    const api_ = {
      get state() { return st; },
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        update(true);
      },
      record() {
        if (locked('record')) return;
        const rec = { n: st.n, r: st.r, prot: st.prot, L: st.res.L, Ls: st.res.Ls };
        st.records = st.records.filter(q => !(q.n === rec.n && q.r === rec.r && q.prot === rec.prot)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
