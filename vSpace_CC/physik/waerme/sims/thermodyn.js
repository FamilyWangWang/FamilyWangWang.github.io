/* Wärmelehre – internal energy and thermodynamics.
   mode 'shot'    : Joule's lead-shot tube. A closed cardboard tube (height of fall L = 0.5 or 1.0 m) holds m = 100 or
                    200 g of lead shot (c = 129 J/(kg·K)) or copper shot (c = 385 J/(kg·K)) at 20.0 °C. Each time the
                    tube is turned over, the shot falls the height L; its potential energy m g L ends up as internal
                    energy of the shot. Model: no heat losses, the tube takes no heat: ΔT = n · g · L / c (independent
                    of m!). Lead, 1 m: 0.076 K per turn → 50 turns 3.8 K, 100 turns 7.6 K; copper 100 turns: 2.5 K.
                    The thermometer shows 0.1 °C.
   mode 'process' : n = 0.04 mol of air (ideal diatomic gas, Cv = 5/2 R, γ = 1.4) in a cylinder, start V = 1.0 L,
                    T = 300 K (p = 0.998 bar). Processes from the start point: isochoric (T slider), isobaric (T slider),
                    isothermal (V slider), adiabatic (V slider). First law ΔU = Q + W with W = work done ON the gas.
                    ΔU = n Cv ΔT; isochoric W = 0; isobaric W = −p ΔV; isothermal W = −n R T ln(V/V0);
                    adiabatic Q = 0, T V^0.4 = const. 300 → 400 K: isochoric Q = 83.1 J; isobaric Q = 116.4 J,
                    W = −33.3 J; isothermal 1 → 2 L: Q = 69.2 J; adiabatic 1 → 2 L: T = 227.4 K, W = −60.4 J.
                    "New start point" makes the current state the start of the next process (to build up a cycle).
   mode 'stirling': hot-air (Stirling) engine with the same gas, V between 0.5 and 1.0 L, hot side Th = 500 / 600 /
                    800 K, cold side Tc = 300 / 400 K. Cycle: isothermal expansion at Th, isochoric cooling, isothermal
                    compression at Tc, isochoric heating. W per cycle = n R (Th − Tc) ln 2. With regenerator the heat
                    of the isochoric steps is stored and returned: η = 1 − Tc/Th (Carnot); without:
                    η = W / (n R Th ln 2 + n Cv (Th − Tc)). 600/300: 50 % (17.8 % without regenerator).
   This file holds the physics, the controls and the 2D view (canvas); sims/thermodyn3d.js renders 3D.

   apply(cfg) keys: mode, modes, mat ('pb'|'cu'), L, m, n (turns) ; proc ('V'|'p'|'T'|'Q'), x (slider target: T in K
                    for 'V'/'p', V in L for 'T'/'Q'), reset (start back to 1 L / 300 K) ; Th, Tc, reg (bool), run ;
                    records, cols, locked (any of 'mode','mat','L','m','turn','cool','proc','x','start','Th','Tc','reg','run','record')
   state: n, flip (0…1 animation), V, T, p (process), ph (stirling phase 0…4), cycles
   state.res = { dT (K, exact), Tshown (°C, 0.1) ; p, dU, Q, W ; Wc, Qin, eta, carnot } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const G = 9.81, CS = { pb: 129, cu: 385 }, NMOL = 0.04, R = 8.314, CV = 2.5 * R, GAM = 1.4;
  const V0 = 1.0, T0 = 300, VA = 0.5, VB = 1.0;
  const MODES = ['shot', 'process', 'stirling'], PROCS = ['V', 'p', 'T', 'Q'];

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    shot:  { de: 'Fallrohr', zh: '落管', en: 'Shot tube' },
    process: { de: 'Zustandsänderungen', zh: '状态变化', en: 'Changes of state' },
    stirling: { de: 'Heißluftmotor', zh: '热气机', en: 'Hot-air engine' },
    mat:   { de: 'Schrot', zh: '金属粒', en: 'Shot' },
    pb:    { de: 'Blei', zh: '铅', en: 'lead' },
    cu:    { de: 'Kupfer', zh: '铜', en: 'copper' },
    L:     { de: 'Fallhöhe', zh: '下落高度', en: 'Height of fall' },
    m:     { de: 'Masse des Schrots', zh: '金属粒质量', en: 'Mass of the shot' },
    turn1: { de: '↻ 1× umdrehen', zh: '↻ 翻转 1 次', en: '↻ Turn over 1×' },
    turn10:{ de: '↻ 10× umdrehen', zh: '↻ 翻转 10 次', en: '↻ Turn over 10×' },
    cool:  { de: 'Neu: Schrot auf 20 °C', zh: '重新开始：金属粒回到 20 °C', en: 'Start again: shot at 20 °C' },
    turns: { de: 'Umdrehungen', zh: '翻转次数', en: 'Turns' },
    proc:  { de: 'Zustandsänderung', zh: '状态变化过程', en: 'Process' },
    V:     { de: 'isochor (V konstant)', zh: '等容（V 不变）', en: 'isochoric (V constant)' },
    p:     { de: 'isobar (p konstant)', zh: '等压（p 不变）', en: 'isobaric (p constant)' },
    T:     { de: 'isotherm (T konstant)', zh: '等温（T 不变）', en: 'isothermal (T constant)' },
    Q:     { de: 'adiabatisch (wärmeisoliert)', zh: '绝热（与外界无热交换）', en: 'adiabatic (insulated)' },
    xT:    { de: 'Temperatur', zh: '温度', en: 'Temperature' },
    xV:    { de: 'Volumen', zh: '体积', en: 'Volume' },
    newStart: { de: 'Neuer Startpunkt', zh: '设为新的起点', en: 'New start point' },
    resetP:{ de: '↺ Zurück zu 1 L / 300 K', zh: '↺ 回到 1 L / 300 K', en: '↺ Back to 1 L / 300 K' },
    Th:    { de: 'heiße Seite T_h', zh: '热端 T_h', en: 'Hot side T_h' },
    Tc:    { de: 'kalte Seite T_k', zh: '冷端 T_k', en: 'Cold side T_c' },
    reg:   { de: 'Regenerator (Wärmespeicher)', zh: '回热器（储热器）', en: 'Regenerator (heat store)' },
    run:   { de: '▶ Motor starten', zh: '▶ 启动发动机', en: '▶ Start the engine' },
    stop:  { de: '■ Motor anhalten', zh: '■ 停止发动机', en: '■ Stop the engine' },
    needCycle: { de: 'Lass den Motor erst mindestens eine volle Umdrehung laufen.', zh: '请先让发动机至少运转一整圈。', en: 'Let the engine run for at least one full turn first.' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint: {
      shot: { de: 'Im 3D-Bild: das Rohr anklicken, um es umzudrehen.', zh: '在 3D 画面中：点击管子把它翻转过来。', en: 'In the 3D view: click the tube to turn it over.' },
      process: { de: 'Wähle die Art der Zustandsänderung und verändere dann mit dem Schieberegler den Zustand (Pfeiltasten für feine Schritte).', zh: '选择状态变化的类型，然后用滑块改变状态（方向键可微调）。', en: 'Choose the kind of process, then change the state with the slider (arrow keys for fine steps).' },
      stirling: { de: 'Der Punkt im Diagramm läuft mit dem Motor um. Im 3D-Bild: Schwungrad anklicken = starten/anhalten.', zh: '图中的点随发动机一起循环。在 3D 画面中：点击飞轮 = 启动 / 停止。', en: 'The dot in the diagram goes round with the engine. In the 3D view: click the flywheel = start/stop.' }
    }
  };

  window.Sims = window.Sims || {};
  window.Sims.thermodyn = function (init) {
    const st = Object.assign({ mode: 'shot', modes: MODES.slice(), mat: 'pb', L: 1, m: 100, n: 0, flip: 0,
      proc: 'V', x: 300, sV: V0, sT: T0, path: [], V: V0, T: T0,
      Th: 600, Tc: 300, reg: true, run: false, ph: 0, cycles: 0,
      records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, note, btn1, btn10, coolBtn, startBtn, resetBtn, runBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);

    /* ---------- physics ---------- */
    const pOf = (V, T) => NMOL * R * T / (V / 1000) / 1e5;           // bar
    function stateOf(proc, x) {                                         // from the start point (sV, sT)
      if (proc === 'V') return { V: st.sV, T: x };
      if (proc === 'p') return { V: st.sV * x / st.sT, T: x };
      if (proc === 'T') return { V: x, T: st.sT };
      return { V: x, T: st.sT * Math.pow(st.sV / x, GAM - 1) };
    }
    function energies(proc, V, T) {
      const dU = NMOL * CV * (T - st.sT);
      let W;
      if (proc === 'V') W = 0;
      else if (proc === 'p') W = -pOf(st.sV, st.sT) * 1e5 * (V - st.sV) / 1000;
      else if (proc === 'T') W = -NMOL * R * st.sT * Math.log(V / st.sV);
      else W = dU;
      return { dU, W, Q: dU - W };
    }
    const xRange = proc => (proc === 'V' || proc === 'p' ? [150, 700, 1] : [0.4, 2.5, 0.01]);
    function clampX() {
      const [lo, hi] = xRange(st.proc);
      st.x = Math.max(lo, Math.min(hi, st.x));
      if (st.proc === 'p') st.x = Math.max(lo, Math.min(st.sT * 2.5 / st.sV, st.x));      // keep V ≤ 2.5 L
      if (st.proc === 'Q') { const Tn = st.sT * Math.pow(st.sV / st.x, GAM - 1); if (Tn > 700) st.x = st.sV * Math.pow(st.sT / 700, 1 / (GAM - 1)); }
    }
    const stirW = () => NMOL * R * (st.Th - st.Tc) * Math.log(VB / VA);
    const stirQin = () => NMOL * R * st.Th * Math.log(VB / VA) + (st.reg ? 0 : NMOL * CV * (st.Th - st.Tc));
    function stirState(ph) {     // ph 0…4
      const k = ph % 4, f = k - Math.floor(k);
      if (k < 1) return { V: VA + (VB - VA) * f, T: st.Th };
      if (k < 2) return { V: VB, T: st.Th + (st.Tc - st.Th) * f };
      if (k < 3) return { V: VB - (VB - VA) * f, T: st.Tc };
      return { V: VA, T: st.Tc + (st.Th - st.Tc) * f };
    }

    function results() {
      const r = {};
      if (st.mode === 'shot') { r.dT = st.n * G * st.L / CS[st.mat]; r.Tshown = Math.round((20 + r.dT) * 10) / 10; }
      else if (st.mode === 'process') { const s = stateOf(st.proc, st.x); st.V = s.V; st.T = s.T; Object.assign(r, energies(st.proc, s.V, s.T)); r.p = pOf(s.V, s.T); }
      else { r.Wc = stirW(); r.Qin = stirQin(); r.eta = r.Wc / r.Qin; r.carnot = 1 - st.Tc / st.Th; const s = stirState(st.ph); st.V = s.V; st.T = s.T; r.p = pOf(s.V, s.T); }
      return r;
    }

    /* ---------- UI ---------- */
    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 600, class: 'thermo-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      const seg = (k, vals, lab) => Controls.segmented({ label: () => T_(STR[k]), options: vals.map(v => ({ value: v, label: lab ? () => lab(v) : () => T_(STR[v]) })), value: st[k], onChange: v => { st[k] = v; changed(k); } });
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: MODES.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.mat = seg('mat', ['pb', 'cu']);
      ctl.L = seg('L', [0.5, 1], v => `${N_(v, 1)} m`);
      ctl.m = seg('m', [100, 200], v => `${v} g`);
      ctl.proc = seg('proc', PROCS);
      ctl.x = Controls.slider({ label: () => T_(st.proc === 'V' || st.proc === 'p' ? STR.xT : STR.xV), min: 150, max: 700, step: 1, value: st.x,
        format: v => (st.proc === 'V' || st.proc === 'p' ? `T = ${v} K` : `V = ${N_(v / 100, 2)} L`), onChange: v => api_.setX(v) });
      ctl.Th = seg('Th', [500, 600, 800], v => `${v} K`);
      ctl.Tc = seg('Tc', [300, 400], v => `${v} K`);
      ctl.reg = Controls.toggle({ label: () => T_(STR.reg), value: st.reg, onChange: v => { if (!locked('reg')) { st.reg = !!v; st.cycles = 0; update(); } } });
      btn1 = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.turn(1) });
      btn10 = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.turn(10) });
      coolBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.cool() });
      startBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.newStart() });
      resetBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.resetProcess() });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggleRun() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.mat.el, ctl.L.el, ctl.m.el, ctl.proc.el, ctl.x.el, ctl.Th.el, ctl.Tc.el, ctl.reg.el),
        el('div', { class: 'ray-rec' }, btn1, btn10, coolBtn, startBtn, resetBtn, runBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }
    function changed(k) {
      if (k === 'mat' || k === 'L' || k === 'm') { st.n = 0; }
      if (k === 'proc') { st.x = st.proc === 'V' || st.proc === 'p' ? st.sT : st.sV; }
      if (k === 'Th' || k === 'Tc') st.cycles = 0;
      update();
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (st.mode === 'process') clampX();
      st.res = results();
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      ['mat', 'L', 'm'].forEach(k => show(ctl[k], m === 'shot'));
      show(ctl.proc, m === 'process'); show(ctl.x, m === 'process');
      ['Th', 'Tc', 'reg'].forEach(k => show(ctl[k], m === 'stirling'));
      ['mode', 'mat', 'L', 'm', 'proc', 'Th', 'Tc'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || (k !== 'mode' && k !== 'proc' && m === 'stirling' && st.run)); });
      ctl.reg.set(st.reg); ctl.reg.disable(locked('reg') || st.run);
      const inp = ctl.x.el.querySelector('input'), [lo, hi, stp] = xRange(st.proc);
      if (st.proc === 'V' || st.proc === 'p') { inp.min = lo; inp.max = hi; inp.step = stp; ctl.x.set(Math.round(st.x)); }
      else { inp.min = lo * 100; inp.max = hi * 100; inp.step = 1; ctl.x.set(Math.round(st.x * 100)); }
      ctl.x.relabel(); ctl.x.disable(locked('x'));
      [btn1, btn10, coolBtn].forEach(b => { b.style.display = m === 'shot' ? '' : 'none'; });
      btn1.disabled = btn10.disabled = locked('turn'); coolBtn.disabled = locked('cool');
      startBtn.style.display = resetBtn.style.display = m === 'process' ? '' : 'none';
      startBtn.disabled = locked('start'); resetBtn.disabled = locked('start');
      runBtn.style.display = m === 'stirling' ? '' : 'none'; runBtn.disabled = locked('run');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    /* ---------- drawing ---------- */
    function label(s, x, y, col = '#e8eaec', align = 'center', size = 22) {
      ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
    }
    function pvAxes(x0, y0, w, h, vMax, pMax) {
      ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1;
      for (let v = 0; v <= vMax + 1e-9; v += 0.5) { const x = x0 + v / vMax * w; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 - h); ctx.stroke(); label(N_(v, 1), x, y0 + 22, '#aab4be', 'center', 17); }
      for (let p = 0; p <= pMax + 1e-9; p += 1) { const y = y0 - p / pMax * h; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke(); label(String(p), x0 - 14, y, '#aab4be', 'right', 17); }
      ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 - h); ctx.lineTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.stroke();
      label('V / L', x0 + w, y0 + 48, '#cfd6dd', 'right', 18); label('p / bar', x0 - 10, y0 - h - 22, '#cfd6dd', 'center', 18);
    }
    function draw() {
      const w = canvas.width, h = canvas.height, m = st.mode, r = st.res;
      ctx.save();
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (m === 'shot') {
        const cx = 260, top = 70, bot = h - 70, tw = 70;
        ctx.save(); ctx.translate(cx, (top + bot) / 2); ctx.rotate(st.flip * Math.PI);
        ctx.fillStyle = '#8c4b3a'; ctx.fillRect(-tw / 2, -(bot - top) / 2, tw, bot - top);
        ctx.fillStyle = '#5a3127'; ctx.fillRect(-tw / 2 - 6, -(bot - top) / 2 - 10, tw + 12, 14); ctx.fillRect(-tw / 2 - 6, (bot - top) / 2 - 4, tw + 12, 14);
        let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        const ns = st.m === 200 ? 90 : 50;
        ctx.fillStyle = st.mat === 'pb' ? '#9aa2ab' : '#c87533';
        for (let i = 0; i < ns; i++) { const x = (rnd() - 0.5) * (tw - 14), y = (bot - top) / 2 - 10 - rnd() * (st.m === 200 ? 46 : 28); ctx.beginPath(); ctx.arc(x, y, 5, 0, 2 * Math.PI); ctx.fill(); }
        ctx.restore();
        label(`L = ${N_(st.L, 1)} m`, cx - 90, (top + bot) / 2, '#cfd6dd', 'right', 20);
        // thermometer display
        const dx = 470, dy = 140;
        ctx.fillStyle = '#2d3540'; ctx.fillRect(dx, dy, 250, 140);
        ctx.fillStyle = '#0d1a10'; ctx.fillRect(dx + 16, dy + 40, 218, 70);
        label(T_({ de: 'Thermometer', zh: '温度计', en: 'Thermometer' }), dx + 125, dy + 20, '#cfd6dd', 'center', 17);
        label(`${N_(r.Tshown, 1)} °C`, dx + 125, dy + 76, '#7CFC9A', 'center', 36);
        label(`${T_(STR.turns)}: ${st.n}`, dx + 125, dy + 190, '#e8eaec', 'center', 26);
        label(`${T_(STR[st.mat])}, ${st.m} g`, dx + 125, dy + 232, '#aab4be', 'center', 20);
        readout.textContent = `${T_(STR.turns)}: ${st.n}  ·  ϑ = ${N_(r.Tshown, 1)} °C  ·  Δϑ = ${N_(r.Tshown - 20, 1)} K`;
      } else {
        const x0 = 90, y0 = h - 70, gw = w - 140, gh = h - 130;
        const vMax = m === 'process' ? 2.5 : 1.5, pMax = 6;
        const X = v => x0 + v / vMax * gw, Y = p => y0 - p / pMax * gh;
        pvAxes(x0, y0, gw, gh, vMax, pMax);
        if (m === 'process') {
          // isotherms for orientation
          [200, 300, 400, 500, 600].forEach(T => { ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1; ctx.beginPath(); for (let v = 0.35; v <= 2.5; v += 0.02) { const y = Y(pOf(v, T)); if (y < y0 - gh) continue; ctx.lineTo(X(v), y); } ctx.stroke(); });
          ctx.strokeStyle = 'rgba(150,180,210,0.6)'; ctx.lineWidth = 3;
          st.path.forEach(seg => { ctx.beginPath(); seg.forEach(([v, p], i) => (i ? ctx.lineTo(X(v), Y(p)) : ctx.moveTo(X(v), Y(p)))); ctx.stroke(); });
          const seg = curSeg();
          ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 4; ctx.beginPath(); seg.forEach(([v, p], i) => (i ? ctx.lineTo(X(v), Y(p)) : ctx.moveTo(X(v), Y(p)))); ctx.stroke();
          // work area for the current step
          if (st.proc !== 'V' && seg.length > 1) { ctx.fillStyle = 'rgba(241,196,15,0.14)'; ctx.beginPath(); ctx.moveTo(X(seg[0][0]), y0); seg.forEach(([v, p]) => ctx.lineTo(X(v), Y(p))); ctx.lineTo(X(seg[seg.length - 1][0]), y0); ctx.closePath(); ctx.fill(); }
          ctx.fillStyle = '#9fd3ff'; ctx.beginPath(); ctx.arc(X(st.sV), Y(pOf(st.sV, st.sT)), 6, 0, 2 * Math.PI); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(st.V), Y(r.p), 8, 0, 2 * Math.PI); ctx.fill();
          const sgn = v => (v > 0.05 ? '+' : v < -0.05 ? '−' : '');
          const J = v => `${sgn(v)}${N_(Math.abs(v), 1)} J`;
          label(`V = ${N_(st.V, 2)} L   T = ${N_(st.T, 0)} K   p = ${N_(r.p, 2)} bar`, x0 + gw / 2, 26, '#e8eaec', 'center', 21);
          readout.textContent = `${T_(STR[st.proc])}: Q = ${J(r.Q)}  ·  W = ${J(r.W)}  ·  ΔU = ${J(r.dU)}`;
        } else {
          ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 4; ctx.beginPath();
          for (let i = 0; i <= 400; i++) { const s = stirState(i / 100); const x = X(s.V), y = Y(pOf(s.V, s.T)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
          ctx.closePath(); ctx.stroke();
          ctx.fillStyle = 'rgba(241,196,15,0.15)'; ctx.fill();
          const s = stirState(st.ph);
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(s.V), Y(pOf(s.V, s.T)), 9, 0, 2 * Math.PI); ctx.fill();
          label(`T_h = ${st.Th} K`, X(VB) + 12, Y(pOf(VB, st.Th)) - 18, '#ff8a65', 'left', 19);
          label(`T_k = ${st.Tc} K`.replace('T_k', T_({ de: 'T_k', zh: 'T_c', en: 'T_c' })), X(VB) + 12, Y(pOf(VB, st.Tc)) + 18, '#81d4fa', 'left', 19);
          const pct = v => `${N_(v * 100, 1)} %`;
          readout.textContent = `W = ${N_(r.Wc, 1)} J  ·  Q_zu = ${N_(r.Qin, 1)} J  ·  η = ${pct(r.eta)}`.replace('Q_zu', T_({ de: 'Q_zu', zh: 'Q_吸', en: 'Q_in' }));
        }
      }
      ctx.restore();
      btn1.textContent = T_(STR.turn1); btn10.textContent = T_(STR.turn10); coolBtn.textContent = T_(STR.cool);
      startBtn.textContent = T_(STR.newStart); resetBtn.textContent = T_(STR.resetP);
      runBtn.textContent = st.run ? T_(STR.stop) : T_(STR.run);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint[m]);
      canvas.setAttribute('aria-label', readout.textContent);
    }
    function curSeg() {
      const out = [], [lo, hi] = [0, 1];
      const a = st.proc === 'V' || st.proc === 'p' ? st.sT : st.sV;
      for (let i = 0; i <= 60; i++) { const x = a + (st.x - a) * (lo + (hi - lo) * i / 60); const s = stateOf(st.proc, x); out.push([s.V, pOf(s.V, s.T)]); }
      return out;
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const sJ = v => `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${N_(Math.abs(v), 1)} J`;
      const COLS = {
        mat: () => row(T_(STR.mat), x => T_(STR[x.mat])),
        L: () => row('L', x => `${N_(x.L, 1)} m`),
        m: () => row('m', x => `${x.m} g`),
        n: () => row(T_(STR.turns), x => String(x.n)),
        dT: () => row('Δϑ', x => `${N_(x.dTs, 1)} K`),
        E: () => row('n · m · g · L', x => `${N_(x.n * x.m / 1000 * G * x.L, 1)} J`),
        c: () => row('c = n·g·L / Δϑ', x => (x.dTs > 0 ? `${N_(x.n * G * x.L / x.dTs, 0)} J/(kg·K)` : '–')),
        proc: () => row(T_(STR.proc), x => T_(STR[x.proc]).split(' (')[0]),
        V: () => row('V', x => `${N_(x.V0, 2)} → ${N_(x.V, 2)} L`),
        T: () => row('T', x => `${N_(x.T0, 0)} → ${N_(x.T, 0)} K`),
        Q: () => row('Q', x => sJ(x.Q)),
        W: () => row('W', x => sJ(x.W)),
        dU: () => row('ΔU', x => sJ(x.dU)),
        Th: () => row('T_h', x => `${x.Th} K`),
        Tc: () => row(T_({ de: 'T_k', zh: 'T_c', en: 'T_c' }), x => `${x.Tc} K`),
        reg: () => row(T_({ de: 'Regenerator', zh: '回热器', en: 'Regenerator' }), x => (x.reg ? '✓' : '–')),
        Wc: () => row('W', x => `${N_(x.Wc, 1)} J`),
        Qin: () => row(T_({ de: 'Q_zu', zh: 'Q_吸', en: 'Q_in' }), x => `${N_(x.Qin, 1)} J`),
        eta: () => row('η = W / Q', x => `${N_(x.eta * 100, 1)} %`),
        carnot: () => row(T_({ de: '1 − T_k / T_h', zh: '1 − T_c / T_h', en: '1 − T_c / T_h' }), x => `${N_((1 - x.Tc / x.Th) * 100, 1)} %`)
      };
      const def = { shot: ['mat', 'L', 'm', 'n', 'dT'], process: ['proc', 'T', 'V', 'Q', 'W', 'dU'], stirling: ['Th', 'Tc', 'reg', 'Wc', 'Qin', 'eta'] };
      (st.cols || def[st.mode]).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    let flipQueue = 0;
    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt) return;
      if (st.mode === 'shot' && (flipQueue > 0 || st.flip > 0)) {
        st.flip += dt * 3;
        if (st.flip >= 1) { st.flip = 0; st.n++; flipQueue--; update(); } else draw();
      } else if (st.mode === 'stirling' && st.run) {
        const before = Math.floor(st.ph / 4);
        st.ph += dt * 1.0;
        if (Math.floor(st.ph / 4) > before) st.cycles++;
        st.res = results();
        draw();
        if (now - lastNotify > 300) { lastNotify = now; update(); }
      }
    }

    const api_ = {
      get state() { return st; },
      get canvas() { return canvas; },
      stirState, pOf, VA, VB, V0, T0,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const prevMode = st.mode;
        Object.assign(st, cfg);
        if (cfg.reset) { st.sV = V0; st.sT = T0; st.path = []; st.x = st.proc === 'V' || st.proc === 'p' ? T0 : V0; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if (('proc' in cfg) && !('x' in cfg)) st.x = st.proc === 'V' || st.proc === 'p' ? st.sT : st.sV;
        if (st.mode !== prevMode) { st.run = false; flipQueue = 0; st.flip = 0; }
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { st.mode = m; st.records = []; st.run = false; } update(); },
      turn(k) { if (locked('turn') || st.mode !== 'shot') return; flipQueue += k; if (!st.flip) st.flip = 0.0001; lastT = performance.now(); },
      cool() { if (locked('cool')) return; st.n = 0; flipQueue = 0; st.flip = 0; update(); },
      setX(v) { if (locked('x')) return; st.x = st.proc === 'V' || st.proc === 'p' ? v : v / 100; update(); },
      newStart() { if (locked('start') || st.mode !== 'process') return; st.path.push(curSeg()); st.sV = st.V; st.sT = st.T; st.x = st.proc === 'V' || st.proc === 'p' ? st.sT : st.sV; update(); },
      resetProcess() { if (locked('start')) return; st.sV = V0; st.sT = T0; st.path = []; st.x = st.proc === 'V' || st.proc === 'p' ? T0 : V0; update(); },
      toggleRun() { if (locked('run') || st.mode !== 'stirling') return; st.run = !st.run; if (st.run) { st.cycles = 0; st.ph = 0; lastT = performance.now(); } update(); },
      /** testing aid: n quick turns, or s seconds of engine running */
      runFor(s) {
        if (st.mode === 'shot') { st.n += Math.round(s); update(); return; }
        if (st.mode === 'stirling') { if (!st.run) { st.run = true; st.ph = 0; st.cycles = 0; } st.ph += s; st.cycles += Math.floor(s / 4); update(); }
      },
      record() {
        if (locked('record')) return;
        st.res = results();
        const r = st.res;
        note.textContent = '';
        let rec;
        if (st.mode === 'shot') {
          if (flipQueue > 0 || st.flip > 0) return;
          rec = { mat: st.mat, L: st.L, m: st.m, n: st.n, dT: r.dT, dTs: Math.round((r.Tshown - 20) * 10) / 10 };
          st.records = st.records.filter(q => !(q.mat === rec.mat && q.L === rec.L && q.m === rec.m && q.n === rec.n));
        } else if (st.mode === 'process') {
          rec = { proc: st.proc, V0: st.sV, T0: st.sT, V: st.V, T: st.T, Q: r.Q, W: r.W, dU: r.dU };
        } else {
          if (st.cycles < 1) { note.textContent = T_(STR.needCycle); return; }
          rec = { Th: st.Th, Tc: st.Tc, reg: st.reg, Wc: r.Wc, Qin: r.Qin, eta: r.eta };
          st.records = st.records.filter(q => !(q.Th === rec.Th && q.Tc === rec.Tc && q.reg === rec.reg));
        }
        st.records = st.records.concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
