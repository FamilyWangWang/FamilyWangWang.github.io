/* Atom- & Kernphysik – nuclear fission, chain reaction, fusion, mass defect and binding energy.
   mode 'chain' : a model of a chain reaction in uranium. Every fission releases 2 or 3 neutrons (mean 2.5). Each neutron
                  causes a new fission with the probability p, set by the control rods: out p = 0.5 (k = 1.25),
                  half in p = 0.4 (k = 1.00), fully in p = 0.28 (k = 0.70). k = mean neutrons of the next generation per
                  neutron. Start: 200 neutrons. Random numbers from the clock. After ≥ 10 generations:
                  seen 'ch|<rods>|grow' (N > 3·N0), 'ch|<rods>|die' (N < N0/5) or 'ch|<rods>|steady'.
   mode 'curve' : binding energy per nucleon B/A against the nucleon number A for real nuclides (computed from atomic
                  masses: B = (Z·m_H + N·m_n − m_atom) · 931.494 MeV/u). Highest values: Ni-62 8.795 MeV and
                  Fe-56 8.790 MeV. Reactions: fission U-235 + n → Ba-141 + Kr-92 + 3 n, Q = 173 MeV (prompt; with the
                  later decays of the fragments about 200 MeV in total); fusion H-2 + H-3 → He-4 + n, Q = 17.6 MeV.
   mode 'defect': for one nuclide the masses of its separate protons (as H atoms) and neutrons are compared with the
                  atom: Δm = Z·m_H + N·m_n − m_atom, E_B = Δm · c² (He-4: 0.0304 u → 28.3 MeV).
   This file holds the physics, the controls and the 2D view (canvas); sims/fission3d.js renders 3D.

   apply(cfg) keys: mode, modes, rods ('out'|'half'|'in'), nuc, nucs, rx ('none'|'fission'|'fusion'), records, cols, reset,
                    locked (any of 'mode','rods','step','run','reset!','nuc','rx','record')
   state: gen, hist (neutrons per generation), seen (also 'rx|fission', 'rx|fusion'); res = { k ; B, BA, dm, Z, N, A } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const MH = 1.00782503, MN = 1.00866492, UC = 931.494, N0 = 200, CAP = 1e6;
  const P = { out: 0.5, half: 0.4, in: 0.28 };
  // [Z, N, atomic mass in u]
  const NUC = { 'H-2': [1, 1, 2.01410178], 'H-3': [1, 2, 3.01604928], 'He-3': [2, 1, 3.01602932], 'He-4': [2, 2, 4.00260325], 'Li-6': [3, 3, 6.0151229], 'Li-7': [3, 4, 7.016004],
    'C-12': [6, 6, 12], 'N-14': [7, 7, 14.003074], 'O-16': [8, 8, 15.99491462], 'Ne-20': [10, 10, 19.99244018], 'Fe-56': [26, 30, 55.9349375], 'Ni-62': [28, 34, 61.9283451],
    'Kr-92': [36, 56, 91.926156], 'Sr-94': [38, 56, 93.915361], 'Xe-140': [54, 86, 139.921641], 'Ba-141': [56, 85, 140.914411], 'Pb-208': [82, 126, 207.9766521], 'U-235': [92, 143, 235.0439299], 'U-238': [92, 146, 238.0507882] };
  const NAMES = Object.keys(NUC);
  const bind = k => { const [Z, N, m] = NUC[k]; const dm = Z * MH + N * MN - m; return { Z, N, A: Z + N, m, dm, B: dm * UC, BA: dm * UC / (Z + N) }; };
  const MODES = ['chain', 'curve', 'defect'];

  const STR = {
    mode:  { de: 'Ansicht', zh: '视图', en: 'View' },
    chain: { de: 'Kettenreaktion', zh: '链式反应', en: 'Chain reaction' },
    curve: { de: 'Bindungsenergie-Kurve', zh: '比结合能曲线', en: 'Binding energy curve' },
    defect:{ de: 'Massendefekt', zh: '质量亏损', en: 'Mass defect' },
    rods:  { de: 'Steuerstäbe', zh: '控制棒', en: 'Control rods' },
    out:   { de: 'herausgezogen', zh: '拔出', en: 'pulled out' },
    half:  { de: 'halb eingefahren', zh: '插入一半', en: 'half in' },
    in:    { de: 'ganz eingefahren', zh: '全部插入', en: 'fully in' },
    step:  { de: '▶ nächste Generation', zh: '▶ 下一代', en: '▶ Next generation' },
    run10: { de: '▶▶ 10 Generationen', zh: '▶▶ 10 代', en: '▶▶ 10 generations' },
    restart: { de: '↺ Neu starten (200 Neutronen)', zh: '↺ 重新开始（200 个中子）', en: '↺ Restart (200 neutrons)' },
    gen:   { de: 'Generation', zh: '代', en: 'Generation' },
    neut:  { de: 'Neutronen', zh: '中子数', en: 'Neutrons' },
    nuc:   { de: 'Kern', zh: '原子核', en: 'Nucleus' },
    rx:    { de: 'Reaktion zeigen', zh: '显示反应', en: 'Show reaction' },
    none:  { de: 'keine', zh: '无', en: 'none' },
    fission: { de: 'Spaltung U-235', zh: 'U-235 裂变', en: 'fission of U-235' },
    fusion:  { de: 'Fusion H-2 + H-3', zh: 'H-2 + H-3 聚变', en: 'fusion H-2 + H-3' },
    parts: { de: 'einzelne Protonen (als H-Atome) und Neutronen', zh: '单个的质子（以氢原子计）和中子', en: 'separate protons (as H atoms) and neutrons' },
    atom:  { de: 'fertiges Atom', zh: '组成的原子', en: 'the atom' },
    record:{ de: 'Messwert eintragen', zh: '记录数值', en: 'Record the value' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Tabelle', zh: '表格', en: 'Table' },
    hint: {
      chain: { de: 'Jede Generation: Jedes Neutron spaltet mit einer bestimmten Wahrscheinlichkeit einen Kern, jede Spaltung setzt 2 oder 3 neue Neutronen frei.', zh: '每一代：每个中子以一定的概率使一个原子核裂变，每次裂变放出 2 个或 3 个新中子。', en: 'Each generation: every neutron splits a nucleus with a certain probability, and each fission releases 2 or 3 new neutrons.' },
      curve: { de: 'Kern auswählen; die Reaktion ist im Diagramm als Pfeil eingezeichnet.', zh: '选择原子核；反应在图中用箭头表示。', en: 'Choose a nucleus; the reaction is drawn as arrows in the diagram.' },
      defect: { de: 'Kern auswählen und die Massen vergleichen.', zh: '选择原子核，比较质量。', en: 'Choose a nucleus and compare the masses.' }
    }
  };

  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  window.Sims = window.Sims || {};
  window.Sims.fission = function (init) {
    const st = Object.assign({ mode: 'chain', modes: MODES.slice(), rods: 'half', nuc: 'He-4', nucs: NAMES.slice(), rx: 'none',
      gen: 0, hist: [N0], records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, stepBtn, runBtn, resetBtn, tableBox, recBtn, clrBtn, hint, timer = 0, toRun = 0, lastStep = 0;
    const rand = rng(Date.now() % 100000 + 17);
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const binom = (n, p) => { if (n < 40) { let k = 0; for (let i = 0; i < n; i++) if (rand() < p) k++; return k; } const u = Math.max(1e-12, rand()), v = rand(); return Math.max(0, Math.min(n, Math.round(n * p + Math.sqrt(n * p * (1 - p)) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)))); };

    function nextGen() {
      const n = st.hist[st.hist.length - 1];
      if (n === 0 || n >= CAP) return;
      const F = binom(n, P[st.rods]);
      const nn = Math.min(CAP, 2 * F + binom(F, 0.5));
      st.hist.push(nn); st.gen++;
      if (st.gen >= 10) {
        const last = st.hist[st.hist.length - 1];
        see(`ch|${st.rods}|${last > 3 * N0 ? 'grow' : last < N0 / 5 ? 'die' : 'steady'}`);
      }
    }
    function restart() { st.gen = 0; st.hist = [N0]; toRun = 0; }

    function results() {
      if (st.mode === 'chain') return { k: 2.5 * P[st.rods] };
      return bind(st.nuc);
    }

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 460, class: 'fission-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      const seg = (k, vals, lab) => Controls.segmented({ label: () => T_(STR[k]), options: vals.map(v => ({ value: v, label: lab ? () => lab(v) : () => T_(STR[v]) })), value: st[k], onChange: v => api_.set(k, v) });
      ctl.mode = seg('mode', MODES);
      ctl.rods = seg('rods', ['out', 'half', 'in']);
      ctl.nuc = seg('nuc', NAMES, v => v);
      ctl.rx = seg('rx', ['none', 'fission', 'fusion']);
      stepBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.step() });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.run10() });
      resetBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('reset!')) { restart(); update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.rods.el, ctl.nuc.el, ctl.rx.el), el('div', { class: 'ray-rec' }, stepBtn, runBtn, resetBtn), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (!st.nucs.includes(st.nuc)) st.nuc = st.nucs[0];
      st.res = results();
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      show(ctl.rods, m === 'chain'); show(ctl.nuc, m !== 'chain'); show(ctl.rx, m === 'curve');
      [...ctl.nuc.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.nucs.includes(NAMES[i]); });
      ['mode', 'rods', 'nuc', 'rx'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || (k === 'rods' && toRun > 0)); });
      const n = st.hist[st.hist.length - 1];
      [stepBtn, runBtn, resetBtn].forEach(b => { b.style.display = m === 'chain' ? '' : 'none'; });
      stepBtn.disabled = locked('step') || toRun > 0 || n === 0 || n >= CAP;
      runBtn.disabled = locked('run') || toRun > 0 || n === 0 || n >= CAP;
      resetBtn.disabled = locked('reset!');
      recBtn.parentNode.style.display = m === 'chain' || (locked('record') && !st.records.length) ? 'none' : '';
      recBtn.disabled = locked('record');
      draw();
      if (!silent && api) api.changed();
    }

    function label(s, x, y, col = '#e8eaec', align = 'center', size = 16) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function axes(x0, y0, w, h) { ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 - h); ctx.lineTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.stroke(); }
    function draw() {
      const w = canvas.width, h = canvas.height, m = st.mode, r = st.res;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (m === 'chain') {
        const x0 = 90, y0 = 400, gw = 670, gh = 340, Y = n => y0 - Math.log10(Math.max(n, 1)) / 6 * gh, bw = gw / 22;
        axes(x0, y0, gw, gh);
        for (let e = 0; e <= 6; e++) { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x0, Y(10 ** e), gw, 1); label(e === 0 ? '1' : `10${['', '¹', '²', '³', '⁴', '⁵', '⁶'][e]}`, x0 - 12, Y(10 ** e), '#aab4be', 'right', 14); }
        st.hist.slice(-21).forEach((n, i) => { const g = st.hist.length > 21 ? st.hist.length - 21 + i : i; ctx.fillStyle = n >= CAP ? '#ff5252' : '#7fd8ff'; const yy = Y(Math.max(n, 1)); ctx.fillRect(x0 + 6 + i * bw, n ? yy : y0 - 2, bw - 6, n ? y0 - yy : 2); if (g % 5 === 0) label(String(g), x0 + 6 + i * bw + (bw - 6) / 2, y0 + 16, '#aab4be', 'center', 13); });
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x0, Y(N0)); ctx.lineTo(x0 + gw, Y(N0)); ctx.stroke(); ctx.setLineDash([]);
        label(T_(STR.neut), x0, y0 - gh - 18, '#aab4be', 'left', 14); label(T_(STR.gen), x0 + gw, y0 + 36, '#aab4be', 'right', 14);
        const n = st.hist[st.hist.length - 1];
        readout.textContent = `${T_(STR.rods)}: ${T_(STR[st.rods])}  ·  k = ${N_(r.k, 2)}  ·  ${T_(STR.gen)} ${st.gen}: ${n >= CAP ? '≥ 10⁶' : n} ${T_(STR.neut)}`;
      } else if (m === 'curve') {
        const x0 = 80, y0 = 400, gw = 690, gh = 340, X = A => x0 + A / 250 * gw, Y = b => y0 - b / 9.5 * gh;
        axes(x0, y0, gw, gh);
        for (let A = 0; A <= 250; A += 50) label(String(A), X(A), y0 + 16, '#aab4be', 'center', 13);
        for (let b = 0; b <= 9; b += 1) label(String(b), x0 - 10, Y(b), '#aab4be', 'right', 13);
        label('A', x0 + gw, y0 + 34, '#aab4be', 'right', 14); label('B / A in MeV', x0, y0 - gh - 16, '#aab4be', 'left', 14);
        const pts = NAMES.map(k => [k, bind(k)]).sort((a, b) => a[1].A - b[1].A);
        ctx.strokeStyle = 'rgba(241,196,15,0.45)'; ctx.lineWidth = 2; ctx.beginPath();
        pts.filter(([k]) => !['H-3', 'He-3', 'Li-6', 'Li-7'].includes(k)).forEach(([, b], i) => (i ? ctx.lineTo(X(b.A), Y(b.BA)) : ctx.moveTo(X(b.A), Y(b.BA))));
        ctx.stroke();
        pts.forEach(([k, b]) => { const sel = k === st.nuc; ctx.fillStyle = sel ? '#ff8a80' : '#7fd8ff'; ctx.beginPath(); ctx.arc(X(b.A), Y(b.BA), sel ? 8 : 5, 0, 2 * Math.PI); ctx.fill(); if (sel || ['He-4', 'Fe-56', 'U-235', 'H-2'].includes(k)) label(k, X(b.A) + 8, Y(b.BA) - 14, sel ? '#ff8a80' : '#cfd6dd', 'left', 13); });
        const arrow = (a, b, col) => { const [xa, ya] = [X(a.A), Y(a.BA)], [xb, yb] = [X(b.A), Y(b.BA)]; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(xb, yb); ctx.stroke(); const an = Math.atan2(yb - ya, xb - xa); ctx.beginPath(); ctx.moveTo(xb, yb); ctx.lineTo(xb - 12 * Math.cos(an - 0.4), yb - 12 * Math.sin(an - 0.4)); ctx.lineTo(xb - 12 * Math.cos(an + 0.4), yb - 12 * Math.sin(an + 0.4)); ctx.closePath(); ctx.fill(); };
        if (st.rx === 'fission') { arrow(bind('U-235'), bind('Ba-141'), '#ff8a65'); arrow(bind('U-235'), bind('Kr-92'), '#ff8a65'); label(`U-235 + n → Ba-141 + Kr-92 + 3 n   Q ≈ ${N_(bind('Ba-141').B + bind('Kr-92').B - bind('U-235').B, 0)} MeV`, x0 + gw / 2, 40, '#ff8a65', 'center', 16); }
        if (st.rx === 'fusion') { arrow(bind('H-2'), bind('He-4'), '#81d4fa'); arrow(bind('H-3'), bind('He-4'), '#81d4fa'); label(`H-2 + H-3 → He-4 + n   Q ≈ ${N_(bind('He-4').B - bind('H-2').B - bind('H-3').B, 1)} MeV`, x0 + gw / 2, 40, '#81d4fa', 'center', 16); }
        readout.textContent = `${st.nuc}: A = ${r.A}  ·  B = ${N_(r.B, 1)} MeV  ·  B / A = ${N_(r.BA, 3)} MeV`;
      } else {
        const parts = r.Z * MH + r.N * MN;
        const x0 = 120, base = 380, scale = 300 / parts;
        ctx.fillStyle = '#7fd8ff'; ctx.fillRect(x0, base - parts * scale, 180, parts * scale);
        ctx.fillStyle = '#f1c40f'; ctx.fillRect(x0 + 260, base - r.m * scale, 180, r.m * scale);
        label(T_(STR.parts), x0 + 90, base + 22, '#cfd6dd', 'center', 14);
        label(T_(STR.atom), x0 + 350, base + 22, '#cfd6dd', 'center', 14);
        label(`${N_(parts, 6)} u`, x0 + 90, base - parts * scale - 18, '#7fd8ff', 'center', 16);
        label(`${N_(r.m, 6)} u`, x0 + 350, base - r.m * scale - 18, '#f1c40f', 'center', 16);
        label(`${r.Z} · ${N_(MH, 6)} u + ${r.N} · ${N_(MN, 6)} u`, x0 + 90, base + 46, '#aab4be', 'center', 13);
        // magnified difference
        const dx = 600, dh = r.dm / parts * 300 * 30;
        ctx.fillStyle = '#ff8a80'; ctx.fillRect(dx, base - dh, 60, dh);
        label(`Δm = ${N_(r.dm, 6)} u`, dx + 30, base - dh - 34, '#ff8a80', 'center', 16);
        label(T_({ de: '(30-fach vergrößert)', zh: '（放大 30 倍）', en: '(magnified 30 times)' }), dx + 30, base - dh - 14, '#aab4be', 'center', 12);
        readout.textContent = `${st.nuc}: Δm = ${N_(r.dm, 6)} u  ·  E_B = Δm · c² = ${N_(r.B, 1)} MeV  ·  ${N_(r.BA, 2)} MeV ${T_({ de: 'pro Nukleon', zh: '每个核子', en: 'per nucleon' })}`;
      }
      stepBtn.textContent = T_(STR.step); runBtn.textContent = T_(STR.run10); resetBtn.textContent = T_(STR.restart);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint[m]);
      canvas.setAttribute('aria-label', readout.textContent);
    }
    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        nuc: () => row(T_(STR.nuc), x => x.nuc),
        A: () => row('A', x => String(x.A)),
        dm: () => row('Δm', x => `${N_(x.dm, 5)} u`),
        B: () => row('E_B', x => `${N_(x.B, 1)} MeV`),
        BA: () => row('E_B / A', x => `${N_(x.BA, 2)} MeV`)
      };
      (st.cols || (st.mode === 'defect' ? ['nuc', 'dm', 'B', 'BA'] : ['nuc', 'A', 'BA'])).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      if (toRun <= 0) return;
      const now = performance.now();
      if (now - lastStep < 250) return;
      lastStep = now;
      nextGen(); toRun--;
      const n = st.hist[st.hist.length - 1];
      if (n === 0 || n >= CAP) toRun = 0;
      update();
    }

    const api_ = {
      get state() { return st; },
      bind, NUC, P, N0, CAP,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 50); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; restart(); delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if ('rods' in cfg) restart();
        update(true);
      },
      set(k, v) {
        if (locked(k)) return;
        if (k === 'mode') { if (!st.modes.includes(v)) return; st.mode = v; st.records = []; update(); return; }
        st[k] = v;
        if (k === 'rods') restart();
        if (k === 'rx' && v !== 'none') see(`rx|${v}`);
        update();
      },
      step() { if (locked('step') || toRun > 0) return; nextGen(); update(); },
      run10() { if (locked('run') || toRun > 0) return; toRun = 10; lastStep = 0; update(); },
      /** testing aid: n generations at once */
      runFor(n) { for (let i = 0; i < n; i++) nextGen(); toRun = 0; update(); },
      record() {
        if (locked('record') || st.mode === 'chain') return;
        const b = bind(st.nuc);
        const rec = Object.assign({ nuc: st.nuc }, b);
        st.records = st.records.filter(q => q.nuc !== rec.nuc).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
