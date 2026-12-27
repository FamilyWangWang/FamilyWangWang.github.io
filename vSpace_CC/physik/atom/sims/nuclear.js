/* Atom- & Kernphysik – Rutherford scattering, radioactivity, half-life and radiation protection.
   mode 'ruth'   : Rutherford's experiment in a vacuum chamber. α particles (Am-241, 5.5 MeV) hit a thin gold foil; a
                   detector on a swivel arm counts at the angle θ (5°…170°). Mean count rate (Rutherford):
                   N(θ) = 5000 /min · sin⁴(5°) / sin⁴(θ/2) → 10°: 5000, 30°: 64, 60°: 4.6, 90°: 1.2, 150°: 0.33 per minute.
                   Gate 1 min or 10 min (time-lapse). Thomson's model would allow at most deflections of a few degrees.
   mode 'gm'     : Geiger–Müller counter at the distance r (2…20 cm) from a school source: Am-241 (α; its weak γ line is ignored), Sr-90 (β) or
                   Co-60 (γ), or no source. Mean rates in counts per minute without absorber:
                   α 2400 · (2 cm / r)² but 0 for r > 4 cm (range in air ≈ 4 cm); β 3000 · (2 cm / r)²; γ 1200 · (2 cm / r)².
                   Background (Nulleffekt) 20 /min. Absorbers (factors α / β / γ): paper 0 / 0.95 / 1; aluminium 5 mm
                   0 / 0 / 0.95 (Sr-90/Y-90 β: range in Al ≈ 4.6 mm); lead 5, 10, 20 mm 0 / 0 / 0.75, 0.56, 0.31 (half-value thickness of lead for Co-60
                   γ ≈ 1.2 cm). Gate 60 s; counts are Poisson-distributed (random numbers seeded from the clock).
   mode 'decay'  : Cs-137/Ba-137m isotope generator: the eluate (Ba-137m, T½ = 153 s = 2.55 min) is put under the
                   counter. Counts in each 10 s interval: mean 400 · 2^(−t/153 s) + 3 (background), Poisson. A run lasts
                   900 s (time-lapse ×10). A least-squares exponential fit (after background subtraction) gives a
                   smooth curve; a cursor reads the fitted rate at the time t.
   mode 'dice'   : 600 dice stand for 600 nuclei. Each throw, every die showing a six "decays" and is removed:
                   N(n) ≈ 600 · (5/6)ⁿ, half of them gone after about 3.8 throws.
   This file holds the physics, the controls and the 2D views (canvas); sims/nuclear3d.js renders 3D.

   apply(cfg) keys: mode, modes, theta, gate (1|10 min), src ('am'|'sr'|'co'|'none'), srcs, abs ('none'|'paper'|'al5'|
                    'pb5'|'pb10'|'pb20'), abss, r (cm), tc (s, decay cursor), records, cols, reset,
                    locked (any of 'mode','theta','gate','src','abs','r','measure','start','tc','throw','record')
   state: seen ('dice|half'), last { N, ... } (last measurement), run (decay), t (s), pts (decay data), dice (left),
          throws, history
   state.res = { mean (expected counts for the gate), fit { R0, T } (decay), Rt (fitted counts per 10 s at tc) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const RAD = Math.PI / 180, BG = 20, TH = 153, R0D = 400, BGD = 3, TEND = 900, ND = 600;
  const MODES = ['ruth', 'gm', 'decay', 'dice'], SRCS = ['am', 'sr', 'co', 'none'], ABSS = ['none', 'paper', 'al5', 'pb5', 'pb10', 'pb20'];
  const A0 = { am: 2400, sr: 3000, co: 1200, none: 0 };
  const F = { none: [1, 1, 1], paper: [0, 0.95, 1], al5: [0, 0, 0.95], pb5: [0, 0, 0.75], pb10: [0, 0, 0.56], pb20: [0, 0, 0.31] };
  const KIND = { am: 0, sr: 1, co: 2 };

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    ruth:  { de: 'Streuversuch', zh: 'α 粒子散射', en: 'Scattering' },
    gm:    { de: 'Zählrohr', zh: '盖革计数管', en: 'Geiger counter' },
    decay: { de: 'Zerfall Ba-137m', zh: 'Ba-137m 的衰变', en: 'Decay of Ba-137m' },
    dice:  { de: 'Würfelmodell', zh: '骰子模型', en: 'Dice model' },
    theta: { de: 'Streuwinkel θ', zh: '散射角 θ', en: 'Scattering angle θ' },
    gate:  { de: 'Messzeit', zh: '测量时间', en: 'Measuring time' },
    src:   { de: 'Präparat', zh: '放射源', en: 'Source' },
    am:    { de: 'Am-241 (α)', zh: 'Am-241（α）', en: 'Am-241 (α)' },
    sr:    { de: 'Sr-90 (β)', zh: 'Sr-90（β）', en: 'Sr-90 (β)' },
    co:    { de: 'Co-60 (γ)', zh: 'Co-60（γ）', en: 'Co-60 (γ)' },
    none:  { de: 'kein', zh: '无', en: 'none' },
    abs:   { de: 'Absorber', zh: '吸收体', en: 'Absorber' },
    paper: { de: 'Papier', zh: '纸', en: 'paper' },
    al5:   { de: 'Alu 5 mm', zh: '铝 5 mm', en: 'Al 5 mm' },
    pb5:   { de: 'Blei 5 mm', zh: '铅 5 mm', en: 'lead 5 mm' },
    pb10:  { de: 'Blei 10 mm', zh: '铅 10 mm', en: 'lead 10 mm' },
    pb20:  { de: 'Blei 20 mm', zh: '铅 20 mm', en: 'lead 20 mm' },
    r:     { de: 'Abstand r', zh: '距离 r', en: 'Distance r' },
    measure: { de: '▶ Messen', zh: '▶ 测量', en: '▶ Measure' },
    measuring: { de: 'misst …', zh: '正在测量……', en: 'measuring …' },
    start: { de: '▶ Eluat unter das Zählrohr – Messung starten', zh: '▶ 把洗脱液放到计数管下——开始测量', en: '▶ Eluate under the counter – start measuring' },
    tc:    { de: 'Messmarke auf der Ausgleichskurve', zh: '拟合曲线上的测量标记', en: 'Mark on the fitted curve' },
    throw: { de: '🎲 Alle Würfel werfen', zh: '🎲 掷所有骰子', en: '🎲 Throw all dice' },
    again: { de: '↺ Neu: 600 Würfel', zh: '↺ 重新开始：600 个骰子', en: '↺ Start again: 600 dice' },
    left:  { de: 'übrige Würfel', zh: '剩下的骰子', en: 'dice left' },
    throws:{ de: 'Würfe', zh: '掷骰次数', en: 'Throws' },
    count: { de: 'Zählung', zh: '计数', en: 'Count' },
    perMin:{ de: 'Impulse pro Minute', zh: '每分钟脉冲数', en: 'counts per minute' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    notYet:{ de: 'Noch nicht genug Messpunkte für die Ausgleichskurve.', zh: '测量点还不够，无法画出拟合曲线。', en: 'Not enough data points for the fitted curve yet.' },
    hint: {
      ruth:  { de: 'Winkel einstellen, dann messen. Große Winkel: lange Messzeit wählen.', zh: '设定角度后测量。角度大时，选择较长的测量时间。', en: 'Set the angle, then measure. Large angles: choose a long measuring time.' },
      gm:    { de: 'Präparat, Absorber und Abstand wählen, dann 60 s messen.', zh: '选择放射源、吸收体和距离，然后测量 60 s。', en: 'Choose source, absorber and distance, then measure for 60 s.' },
      decay: { de: 'Zeitraffer ×10: 15 min Messung dauern 90 s.', zh: '快进 ×10：15 分钟的测量只需 90 s。', en: 'Time-lapse ×10: a 15-minute run takes 90 s.' },
      dice:  { de: 'Jeder Würfel, der eine Sechs zeigt, scheidet aus.', zh: '每个掷出六点的骰子都被拿走。', en: 'Every die that shows a six is taken out.' }
    }
  };

  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function poisson(mean, rand) {
    if (mean <= 0) return 0;
    if (mean < 60) { const L = Math.exp(-mean); let k = 0, p = 1; do { k++; p *= rand(); } while (p > L); return k - 1; }
    const u = Math.max(1e-12, rand()), v = rand();
    return Math.max(0, Math.round(mean + Math.sqrt(mean) * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)));
  }
  const ruthRate = th => 5000 * Math.pow(Math.sin(5 * RAD), 4) / Math.pow(Math.sin(th / 2 * RAD), 4);

  window.Sims = window.Sims || {};
  window.Sims.nuclear = function (init) {
    const st = Object.assign({ mode: 'ruth', modes: MODES.slice(), theta: 10, gate: 1, src: 'sr', srcs: SRCS.slice(), abs: 'none', abss: ABSS.slice(), r: 4,
      tc: 0, run: false, t: 0, pts: [], dice: ND, throws: 0, history: [[0, ND]], last: null, busy: 0, seed: 7,
      records: [], cols: null, locked: [], seen: [] }, init);
    const seed0 = (Date.now() % 100000) + 1;   // a new random sequence each time the page is opened
    let api, canvas, ctx, ctl = {}, readout, actBtn, actBtn2, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0, rand = rng(seed0), drand = rng(seed0 + 4), nextPt = 10;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };

    function gmMean() {   // counts per minute
      let n = BG;
      if (st.src !== 'none') {
        const k = KIND[st.src];
        let a = A0[st.src] * (2 / st.r) ** 2 * F[st.abs][k];
        if (st.src === 'am' && st.r > 4) a = 0;
        n += a;
      }
      return n;
    }
    function fit() {
      const p = st.pts.filter(q => q[1] - BGD > 0);
      if (p.length < 6) return null;
      let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
      p.forEach(([t, c]) => { const y = Math.log(c - BGD), w = c - BGD; n += w; sx += w * t; sy += w * y; sxx += w * t * t; sxy += w * t * y; });
      const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
      return { R0: Math.exp(a), T: -Math.LN2 / b };
    }
    function results() {
      const r = {};
      if (st.mode === 'ruth') r.mean = ruthRate(st.theta) * st.gate;
      else if (st.mode === 'gm') r.mean = gmMean();
      else if (st.mode === 'decay') { r.fit = fit(); r.Rt = r.fit ? r.fit.R0 * Math.pow(2, -st.tc / r.fit.T) : null; }
      return r;
    }

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 440, class: 'nuclear-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      const seg = (k, vals, lab) => Controls.segmented({ label: () => T_(STR[k]), options: vals.map(v => ({ value: v, label: lab ? () => lab(v) : () => T_(STR[v]) })), value: st[k], onChange: v => api_.set(k, v) });
      ctl.mode = seg('mode', MODES);
      ctl.theta = Controls.slider({ label: () => T_(STR.theta), min: 5, max: 170, step: 5, value: st.theta, format: v => `${v}°`, onChange: v => api_.set('theta', v) });
      ctl.gate = seg('gate', [1, 10], v => `${v} min`);
      ctl.src = seg('src', SRCS);
      ctl.abs = seg('abs', ABSS);
      ctl.r = Controls.slider({ label: () => T_(STR.r), min: 2, max: 20, step: 1, value: st.r, format: v => `${v} cm`, onChange: v => api_.set('r', v) });
      ctl.tc = Controls.slider({ label: () => T_(STR.tc), min: 0, max: TEND, step: 5, value: st.tc, format: v => `t = ${v} s`, onChange: v => api_.set('tc', v) });
      actBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.act() });
      actBtn2 = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.resetDice() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.theta.el, ctl.gate.el, ctl.src.el, ctl.abs.el, ctl.r.el), el('div', { class: 'ray-rec' }, actBtn, actBtn2), ctl.tc.el, readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (!st.srcs.includes(st.src)) st.src = st.srcs[0];
      if (!st.abss.includes(st.abs)) st.abs = st.abss[0];
      st.res = results();
      if (st.mode === 'dice' && st.dice <= ND / 2) see('dice|half');
      if (st.mode === 'dice' && st.dice <= ND / 4) see('dice|quarter');
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      show(ctl.theta, m === 'ruth'); show(ctl.gate, m === 'ruth');
      show(ctl.src, m === 'gm' && st.srcs.length > 1); show(ctl.abs, m === 'gm' && st.abss.length > 1); show(ctl.r, m === 'gm');
      [...ctl.src.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.srcs.includes(SRCS[i]); });
      [...ctl.abs.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.abss.includes(ABSS[i]); });
      show(ctl.tc, m === 'decay');
      ['mode', 'gate', 'src', 'abs'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || st.busy > 0); });
      ['theta', 'r', 'tc'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || (k !== 'tc' && st.busy > 0)); });
      actBtn.style.display = m === 'decay' && st.run ? 'none' : '';
      actBtn.disabled = st.busy > 0 || (m === 'decay' ? locked('start') : m === 'dice' ? locked('throw') || st.dice === 0 : locked('measure'));
      actBtn2.style.display = m === 'dice' && st.throws > 0 && !locked('throw') ? '' : 'none';
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      recBtn.disabled = locked('record') || st.busy > 0 || ((m === 'ruth' || m === 'gm') && !st.last) || (m === 'decay' && st.res.Rt == null);
      draw();
      if (!silent && api) api.changed();
    }

    function label(s, x, y, col = '#e8eaec', align = 'center', size = 17) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function axes(x0, y0, w, h) { ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 - h); ctx.lineTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.stroke(); }
    function draw() {
      const w = canvas.width, h = canvas.height, m = st.mode, r = st.res;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (m === 'ruth') {
        // log plot of recorded rates vs θ with the Rutherford curve
        const x0 = 80, y0 = 390, gw = 680, gh = 340, X = th => x0 + th / 180 * gw, Y = n => y0 - (Math.log10(Math.max(n, 0.01)) + 2) / 7 * gh;
        axes(x0, y0, gw, gh);
        for (let e = -2; e <= 5; e++) { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x0, Y(10 ** e), gw, 1); label(e === 0 ? '1' : `10${['⁻²', '⁻¹', '', '¹', '²', '³', '⁴', '⁵'][e + 2]}`, x0 - 12, Y(10 ** e), '#aab4be', 'right', 14); }
        for (let th = 0; th <= 180; th += 30) label(`${th}°`, X(th), y0 + 18, '#aab4be', 'center', 14);
        label(T_(STR.perMin), x0, y0 - gh - 18, '#aab4be', 'left', 14);
        ctx.strokeStyle = 'rgba(241,196,15,0.7)'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.beginPath();
        for (let th = 5; th <= 175; th += 1) { const y = Y(ruthRate(th)); th === 5 ? ctx.moveTo(X(th), y) : ctx.lineTo(X(th), y); }
        ctx.stroke(); ctx.setLineDash([]);
        label(T_({ de: 'Rutherford (Atomkern)', zh: '卢瑟福（原子核）', en: 'Rutherford (nucleus)' }), X(120), Y(ruthRate(120)) - 18, '#f1c40f', 'center', 14);
        st.records.filter(q => q.mode === 'ruth').forEach(q => { const n = q.N / q.gate; ctx.fillStyle = '#7CFC9A'; ctx.beginPath(); ctx.arc(X(q.theta), Y(Math.max(n, 0.012)), 6, 0, 2 * Math.PI); ctx.fill(); });
        ctx.strokeStyle = '#ff8a80'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(st.theta), y0); ctx.lineTo(X(st.theta), y0 - gh); ctx.stroke();
        readout.textContent = `θ = ${st.theta}°  ·  ${T_(STR.gate)}: ${st.gate} min` + (st.last && st.last.mode === 'ruth' ? `  ·  ${T_(STR.count)}: ${st.last.N}` : '') + (st.busy ? `  ·  ${T_(STR.measuring)}` : '');
      } else if (m === 'gm') {
        // side view: source – absorber – counter on a scale
        const S = 30, x0 = 80, y = 200, X = cm => x0 + cm * S;
        ctx.fillStyle = '#3a3f46'; ctx.fillRect(x0 - 40, y + 40, 700, 10);
        for (let c = 0; c <= 20; c += 2) { ctx.fillStyle = '#aab4be'; ctx.fillRect(X(c) - 1, y + 50, 2, 8); label(String(c), X(c), y + 70, '#aab4be', 'center', 13); }
        label('cm', X(20) + 24, y + 70, '#aab4be', 'center', 13);
        if (st.src !== 'none') { ctx.fillStyle = '#c0392b'; ctx.fillRect(x0 - 30, y - 20, 30, 40); label(T_(STR[st.src]), x0 - 15, y - 40, '#ff8a80', 'center', 14); }
        const absC = { paper: '#f4f1e8', al5: '#b8bec5', pb5: '#5a6066', pb10: '#4a5056', pb20: '#3a4046' }[st.abs];
        if (absC) { const tw = { paper: 2, al5: 6, pb5: 8, pb10: 14, pb20: 24 }[st.abs]; ctx.fillStyle = absC; ctx.fillRect(X(Math.min(1, st.r / 2)) - tw / 2, y - 45, tw, 90); }
        ctx.fillStyle = '#9aa2ab'; ctx.fillRect(X(st.r), y - 18, 180, 36); ctx.fillStyle = '#3a3f46'; ctx.fillRect(X(st.r), y - 18, 8, 36);
        label(T_({ de: 'Zählrohr', zh: '计数管', en: 'counter tube' }), X(st.r) + 90, y - 34, '#cfd6dd', 'center', 14);
        ctx.fillStyle = '#2d3540'; ctx.fillRect(560, 300, 200, 110);
        label(T_(STR.count), 660, 320, '#cfd6dd', 'center', 14);
        label(st.busy ? '…' : st.last && st.last.mode === 'gm' ? String(st.last.N) : '–', 660, 360, '#7CFC9A', 'center', 34);
        label('/ 60 s', 660, 392, '#aab4be', 'center', 14);
        readout.textContent = `${T_(STR.src)}: ${T_(STR[st.src])}  ·  ${T_(STR.abs)}: ${T_(STR[st.abs])}  ·  r = ${st.r} cm` + (st.last && st.last.mode === 'gm' ? `  ·  ${T_(STR.count)}: ${st.last.N} / 60 s` : '');
      } else if (m === 'decay') {
        const x0 = 80, y0 = 390, gw = 680, gh = 330, X = t => x0 + t / TEND * gw, Y = n => y0 - n / 450 * gh;
        axes(x0, y0, gw, gh);
        for (let t = 0; t <= TEND; t += 150) label(`${t}`, X(t), y0 + 18, '#aab4be', 'center', 14);
        for (let n = 0; n <= 400; n += 100) label(String(n), x0 - 12, Y(n), '#aab4be', 'right', 14);
        label('t / s', x0 + gw, y0 + 38, '#aab4be', 'right', 14); label(T_({ de: 'Impulse pro 10 s', zh: '每 10 s 的脉冲数', en: 'counts per 10 s' }), x0, y0 - gh - 18, '#aab4be', 'left', 14);
        st.pts.forEach(([t, c]) => { ctx.fillStyle = '#7CFC9A'; ctx.beginPath(); ctx.arc(X(t), Y(c), 3.5, 0, 2 * Math.PI); ctx.fill(); });
        if (r.fit) {
          ctx.strokeStyle = 'rgba(241,196,15,0.85)'; ctx.lineWidth = 2; ctx.beginPath();
          for (let t = 0; t <= TEND; t += 5) { const y = Y(r.fit.R0 * Math.pow(2, -t / r.fit.T) + BGD); t ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); }
          ctx.stroke();
          ctx.strokeStyle = '#ff8a80'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(X(st.tc), y0); ctx.lineTo(X(st.tc), y0 - gh); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#ff8a80'; ctx.beginPath(); ctx.arc(X(st.tc), Y(r.Rt + BGD), 6, 0, 2 * Math.PI); ctx.fill();
        }
        ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x0, Y(BGD) - 1, gw, 2);
        readout.textContent = r.fit ? `t = ${st.tc} s  ·  ${T_({ de: 'Ausgleichskurve ohne Nulleffekt', zh: '扣除本底后的拟合曲线', en: 'fitted curve without background' })}: ${N_(r.Rt, 0)} / 10 s` : (st.run || st.pts.length ? T_(STR.notYet) : '');
      } else {
        // dice: dots for the dice left and a bar chart of the history
        const cols = 40, sz = 9;
        for (let i = 0; i < ND; i++) { const x = 30 + (i % cols) * (sz + 2), y = 30 + Math.floor(i / cols) * (sz + 2); ctx.fillStyle = i < st.dice ? '#f4f1e8' : 'rgba(255,255,255,0.08)'; ctx.fillRect(x, y, sz, sz); }
        const x0 = 500, y0 = 400, gw = 280, gh = 220, bw = 18;
        axes(x0, y0, gw, gh);
        st.history.forEach(([n, N], i) => { ctx.fillStyle = '#7fd8ff'; const hh = N / ND * gh; ctx.fillRect(x0 + 6 + i * (bw + 4), y0 - hh, bw, hh); if (i % 2 === 0) label(String(n), x0 + 6 + i * (bw + 4) + bw / 2, y0 + 14, '#aab4be', 'center', 12); });
        ctx.strokeStyle = 'rgba(255,138,128,0.8)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(x0, y0 - gh / 2); ctx.lineTo(x0 + gw, y0 - gh / 2); ctx.stroke(); ctx.setLineDash([]);
        label('300', x0 - 8, y0 - gh / 2, '#ff8a80', 'right', 13); label('600', x0 - 8, y0 - gh, '#aab4be', 'right', 13);
        label(T_(STR.throws), x0 + gw, y0 + 32, '#aab4be', 'right', 13);
        readout.textContent = `${T_(STR.throws)}: ${st.throws}  ·  ${T_(STR.left)}: ${st.dice}`;
      }
      actBtn.textContent = m === 'decay' ? T_(STR.start) : m === 'dice' ? T_(STR.throw) : (st.busy ? T_(STR.measuring) : T_(STR.measure));
      actBtn2.textContent = T_(STR.again);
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
        theta: () => row('θ', x => `${x.theta}°`),
        gate: () => row(T_(STR.gate), x => `${x.gate} min`),
        N: () => row(T_(STR.count), x => String(x.N)),
        perMin: () => row(T_(STR.perMin), x => N_(x.N / (x.gate || 1), x.gate > 1 ? 1 : 0)),
        src: () => row(T_(STR.src), x => T_(STR[x.src])),
        abs: () => row(T_(STR.abs), x => T_(STR[x.abs])),
        r: () => row('r', x => `${x.r} cm`),
        net: () => row(T_({ de: 'ohne Nulleffekt', zh: '扣除本底', en: 'minus background' }), x => String(Math.max(0, x.N - BG))),
        t: () => row('t', x => `${x.t} s`),
        Rt: () => row(T_({ de: 'Rate (Kurve)', zh: '计数率（曲线）', en: 'rate (curve)' }), x => `${N_(x.Rt, 0)} / 10 s`),
        n: () => row(T_(STR.throws), x => String(x.n)),
        left: () => row(T_(STR.left), x => String(x.left))
      };
      const def = { ruth: ['theta', 'gate', 'N', 'perMin'], gm: ['src', 'abs', 'r', 'N'], decay: ['t', 'Rt'], dice: ['n', 'left'] };
      (st.cols || def[st.mode]).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function finishMeasure() {
      st.busy = 0;
      const mean = st.mode === 'ruth' ? ruthRate(st.theta) * st.gate : gmMean();
      st.last = st.mode === 'ruth' ? { mode: 'ruth', theta: st.theta, gate: st.gate, N: poisson(mean, rand) } : { mode: 'gm', src: st.src, abs: st.abs, r: st.r, N: poisson(mean, rand) };
    }
    function stepDecay(dt) {
      if (!st.run) return;
      st.t = Math.min(TEND, st.t + dt);
      while (nextPt <= st.t) { const mean = R0D * Math.pow(2, -(nextPt - 5) / TH) + BGD; st.pts.push([nextPt - 5, poisson(mean, rand)]); nextPt += 10; }   // points stored at the middle of their 10 s interval
      if (st.t >= TEND) st.run = false;
    }
    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt) return;
      if (st.busy > 0) { st.busy -= dt; if (st.busy <= 0) { finishMeasure(); update(); } return; }
      if (st.mode === 'decay' && st.run) { stepDecay(dt * 10); draw(); if (now - lastNotify > 400 || !st.run) { lastNotify = now; update(); } }
    }

    const api_ = {
      get state() { return st; },
      ruthRate, gmMean, BG,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const prev = st.mode;
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if (st.mode !== prev || (st.last && ['theta', 'gate', 'src', 'abs', 'r'].some(k => k in st.last && st.last[k] !== st[k]))) { st.last = null; st.busy = 0; }
        update(true);
      },
      set(k, v) {
        if (locked(k) || st.busy > 0) return;
        if (k === 'mode') { if (!st.modes.includes(v)) return; st.mode = v; st.records = []; st.last = null; update(); return; }
        st[k] = v;
        if (k !== 'tc') st.last = null;
        update();
      },
      act() {
        if (st.mode === 'dice') return api_.throwDice();
        if (st.mode === 'decay') { if (locked('start') || st.run) return; st.run = true; st.t = 0; st.pts = []; nextPt = 10; st.tc = 0; lastT = performance.now(); update(); return; }
        if (locked('measure') || st.busy > 0) return;
        st.busy = 1.2; st.last = null; lastT = performance.now(); update();
      },
      throwDice() {
        if (locked('throw') || st.dice === 0) return;
        let left = 0; for (let i = 0; i < st.dice; i++) if (Math.floor(drand() * 6) !== 5) left++;
        st.dice = left; st.throws++; st.history.push([st.throws, left]); if (st.history.length > 12) st.history.shift();
        update();
      },
      resetDice() { if (locked('throw')) return; st.dice = ND; st.throws = 0; st.history = [[0, ND]]; update(); },
      /** testing aid: finish a measurement at once, or run the decay for s seconds of experiment time */
      runFor(s) { if (st.busy > 0) finishMeasure(); else if (st.mode === 'decay') { if (!st.run && !st.pts.length) { st.run = true; st.t = 0; nextPt = 10; } stepDecay(s); } update(); },
      record() {
        if (locked('record') || st.busy > 0) return;
        st.res = results();
        let rec;
        if (st.mode === 'ruth' || st.mode === 'gm') {
          if (!st.last || st.last.mode !== st.mode) return;
          rec = Object.assign({ mean: st.res.mean }, st.last);
          st.records = st.records.filter(q => !(q.mode === rec.mode && q.theta === rec.theta && q.gate === rec.gate && q.src === rec.src && q.abs === rec.abs && q.r === rec.r));
        } else if (st.mode === 'decay') {
          if (st.res.Rt == null) return;
          rec = { mode: 'decay', t: st.tc, Rt: st.res.Rt, R0: st.res.fit.R0, T: st.res.fit.T };
          st.records = st.records.filter(q => !(q.mode === 'decay' && q.t === rec.t));
        } else {
          rec = { mode: 'dice', n: st.throws, left: st.dice };
          st.records = st.records.filter(q => !(q.mode === 'dice' && q.n === rec.n));
        }
        st.records = st.records.concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
