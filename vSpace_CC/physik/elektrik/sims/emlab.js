/* Elektrik – fields and induction for Kl. 12/13.
   mode 'tube': fine-beam tube (Fadenstrahlrohr) between Helmholtz coils (N = 130, R = 15 cm):
                B = (4/5)^1.5 · μ0 · N · I / R = 0.7793 mT/A · I, uniform near the centre. Electrons are accelerated by
                U = 100…300 V and leave the gun horizontally at P0 (5 cm below the bulb centre); B points out of the
                picture, so they curve upwards on a circle of radius r = √(2 U m/e) / B. A vertical ladder above P0 has
                marks at 4, 6, 8, 10 cm: the beam hits a mark when the diameter 2r equals its height.
                U = 200 V, d = 8 cm: I = 1.53 A; U = 300 V, d = 8 cm: I = 1.875 A. e/m = 2U / (r² B²) = 1.759·10¹¹ C/kg.
                The Earth's field is ignored.
   mode 'ramp': a long field coil (n = 2000 turns per metre) carries a current that rises from 0 to 1 A in the time
                tr = 0.1 / 0.2 / 0.4 s and falls back in the same time (triangle), or the same peaks as a sine wave.
                B = μ0 n I (2.51 mT at 1 A). Inside sits an induction coil (N = 100 / 200 / 300 turns,
                A = 4 / 8 / 12 cm²). U = −N · A · dB/dt: N = 300, A = 8 cm², tr = 0.1 s → |U| = 6.03 mV.
   mode 'ring': Thomson's jumping ring. A coil (iron core sticking out at the top) and an aluminium ring, closed or
                slit, resting on the coil. DC switched on: the closed ring jumps 25 cm high (Lenz: the induced current
                opposes the increase of the flux, so ring and coil repel); the slit ring stays (no closed current path).
                Switched off: the closed ring is pulled down briefly (it already rests on the coil). AC: the closed ring
                floats 6 cm above the coil; the slit ring stays.
   mode 'lc'  : LC circuit. C = 10 / 40 µF charged to U0 = 10 V, coil L = 0.25 / 1 H with R = 10 Ω (or 100 Ω).
                q(t) = C U0 e^(−δt) (cos ωt + δ/ω sin ωt), δ = R/(2L), ω = √(1/(LC) − δ²). U = q/C, I = dq/dt.
                Thomson: T = 2π√(LC): L = 1 H, C = 40 µF: 39.7 ms; L = 0.25 H or C = 10 µF: 19.9 ms; both: 9.9 ms.
                With R = 10 Ω the damped period differs from Thomson by at most 0.2 %. Two cursors measure Δt.
   This file holds the physics, the controls and the 2D views (canvas); sims/emlab3d.js renders 3D.

   apply(cfg) keys: mode, modes, U, I (tube); N, A, tr, wave ('tri'|'sine') (ramp); src ('dc'|'ac'), ring
                    ('closed'|'slit') (ring); L, C, R, t1, t2 (lc); records, cols, reset,
                    locked (any of 'mode','U','I','N','A','tr','wave','src','ring','switch','L','C','R','t1','t2','record')
   state: seen ('tube|line' (I = 0 shown), 'tube|circle', 'ring|<src>|<ring>' after switching on), on, h (ring height, m)
   state.res = { B (T), d (cm, tube), dB (T/s), Uind (mV, ramp), T (s, lc, Thomson), Td (s, damped), dt (s) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const MU0 = 4e-7 * Math.PI, EM = 1.75882e11;
  const KB = Math.pow(0.8, 1.5) * MU0 * 130 / 0.15;        // T per A
  const Y0 = -5, RB = 8, MARKS = [4, 6, 8, 10];            // tube geometry (cm)
  const NF = 2000, IMAX = 1;                               // field coil
  const HJ = 0.25, HF = 0.06, G = 9.81;                    // ring
  const U0 = 10, TW = 0.1;                                 // lc: 10 V, 100 ms window
  const MODES = ['tube', 'ramp', 'ring', 'lc'];

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    tube:  { de: 'Fadenstrahlrohr', zh: '细电子束管', en: 'Fine-beam tube' },
    ramp:  { de: 'Feldspule', zh: '长直螺线管', en: 'Field coil' },
    ring:  { de: 'Springender Ring', zh: '跳环', en: 'Jumping ring' },
    lc:    { de: 'Schwingkreis', zh: '振荡电路', en: 'LC circuit' },
    U:     { de: 'Beschleunigungsspannung U', zh: '加速电压 U', en: 'Accelerating voltage U' },
    I:     { de: 'Spulenstrom I', zh: '线圈电流 I', en: 'Coil current I' },
    N:     { de: 'Induktionsspule: Windungen N', zh: '感应线圈：匝数 N', en: 'Induction coil: turns N' },
    A:     { de: 'Induktionsspule: Fläche A', zh: '感应线圈：面积 A', en: 'Induction coil: area A' },
    tr:    { de: 'Anstiegszeit des Stroms (0 → 1 A)', zh: '电流上升时间（0 → 1 A）', en: 'Rise time of the current (0 → 1 A)' },
    wave:  { de: 'Stromverlauf', zh: '电流波形', en: 'Current waveform' },
    tri:   { de: 'Dreieck', zh: '三角波', en: 'triangle' },
    sine:  { de: 'Sinus', zh: '正弦波', en: 'sine' },
    src:   { de: 'Stromquelle', zh: '电源', en: 'Supply' },
    dc:    { de: 'Gleichstrom', zh: '直流', en: 'DC' },
    ac:    { de: 'Wechselstrom', zh: '交流', en: 'AC' },
    ringT: { de: 'Ring', zh: '环', en: 'Ring' },
    closed:{ de: 'geschlossen', zh: '闭合', en: 'closed' },
    slit:  { de: 'geschlitzt', zh: '开口', en: 'slit' },
    on:    { de: '▶ Einschalten', zh: '▶ 接通', en: '▶ Switch on' },
    off:   { de: '■ Ausschalten', zh: '■ 断开', en: '■ Switch off' },
    L:     { de: 'Spule L', zh: '线圈 L', en: 'Coil L' },
    C:     { de: 'Kondensator C', zh: '电容器 C', en: 'Capacitor C' },
    R:     { de: 'Widerstand im Kreis', zh: '回路电阻', en: 'Resistance in the circuit' },
    t1:    { de: 'Messmarke 1', zh: '测量标记 1', en: 'Cursor 1' },
    t2:    { de: 'Messmarke 2', zh: '测量标记 2', en: 'Cursor 2' },
    hitGlass: { de: 'Der Strahl trifft die Glaswand.', zh: '电子束打到了玻璃壁上。', en: 'The beam hits the glass wall.' },
    noField:  { de: 'Ohne Magnetfeld fliegen die Elektronen geradeaus.', zh: '没有磁场时，电子沿直线飞行。', en: 'Without a magnetic field the electrons fly straight on.' },
    jump:  { de: 'Der Ring springt hoch!', zh: '环跳了起来！', en: 'The ring jumps up!' },
    float: { de: 'Der Ring schwebt über der Spule.', zh: '环悬浮在线圈上方。', en: 'The ring floats above the coil.' },
    stays: { de: 'Der Ring bleibt liegen.', zh: '环保持不动。', en: 'The ring stays where it is.' },
    offNote: { de: 'Beim Ausschalten wird der geschlossene Ring kurz zur Spule hin gezogen – er liegt schon auf und bleibt liegen.', zh: '断开时，闭合环被短暂地拉向线圈——它本来就放在线圈上，所以保持不动。', en: 'On switching off, the closed ring is pulled briefly towards the coil – it is already resting on it and stays there.' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint: {
      tube: { de: 'Feineinstellung: Schieberegler anklicken und die Pfeiltasten benutzen.', zh: '微调：点击滑块后用方向键。', en: 'Fine adjustment: click a slider and use the arrow keys.' },
      ramp: { de: 'Das Oszilloskop zeigt oben den Strom in der Feldspule, unten die induzierte Spannung.', zh: '示波器上方显示螺线管中的电流，下方显示感应电压。', en: 'The oscilloscope shows the current in the field coil at the top and the induced voltage at the bottom.' },
      ring: { de: 'Im 3D-Bild: Schalter am Netzgerät anklicken.', zh: '在 3D 画面中：点击电源上的开关。', en: 'In the 3D view: click the switch on the power supply.' },
      lc:   { de: 'Messmarken mit den Schiebereglern verschieben (Pfeiltasten: 0,1 ms).', zh: '用滑块移动测量标记（方向键：0.1 ms）。', en: 'Move the cursors with the sliders (arrow keys: 0.1 ms).' }
    }
  };

  window.Sims = window.Sims || {};
  window.Sims.emlab = function (init) {
    const st = Object.assign({ mode: 'tube', modes: MODES.slice(), U: 200, I: 0, N: 300, A: 8, tr: 0.1, wave: 'tri',
      src: 'dc', ring: 'closed', L: 1, C: 40, R: 10, t1: 0, t2: 50,
      on: false, h: 0, vh: 0, tOn: 0, tl: 0, records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, note, swBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };

    /* ---------- physics ---------- */
    const Bt = () => KB * st.I;
    const radius = () => (st.I > 0 ? Math.sqrt(2 * st.U / EM) / Bt() * 100 : Infinity);   // cm
    const Bmax = () => MU0 * NF * IMAX;
    const dBdt = () => Bmax() / st.tr;
    const Iramp = t => { const ph = (t % (2 * st.tr)) / st.tr; return st.wave === 'tri' ? (ph < 1 ? ph : 2 - ph) * IMAX : 0.5 * (1 - Math.cos(Math.PI * ph)) * IMAX; };
    const Uramp = t => {   // mV
      const ph = (t % (2 * st.tr)) / st.tr, k = st.N * st.A * 1e-4 * 1000;
      if (st.wave === 'tri') return -(ph < 1 ? 1 : -1) * k * dBdt();
      return -k * Bmax() * 0.5 * Math.PI / st.tr * Math.sin(Math.PI * ph);
    };
    const lcPar = () => { const L = st.L, C = st.C * 1e-6, d = st.R / (2 * L), w0 = 1 / Math.sqrt(L * C); return { L, C, d, w0, w: Math.sqrt(w0 * w0 - d * d) }; };
    const lcU = t => { const p = lcPar(); return U0 * Math.exp(-p.d * t) * (Math.cos(p.w * t) + p.d / p.w * Math.sin(p.w * t)); };
    const lcI = t => { const p = lcPar(); return -p.C * U0 * Math.exp(-p.d * t) * (p.w0 * p.w0 / p.w) * Math.sin(p.w * t); };

    function results() {
      const r = {};
      if (st.mode === 'tube') { r.B = Bt(); r.d = 2 * radius(); }
      else if (st.mode === 'ramp') { r.dB = dBdt(); r.Uind = st.N * st.A * 1e-4 * dBdt() * 1000; r.Upk = st.wave === 'tri' ? r.Uind : r.Uind * Math.PI / 2; }
      else if (st.mode === 'lc') { const p = lcPar(); r.T = 2 * Math.PI * Math.sqrt(p.L * p.C); r.Td = 2 * Math.PI / p.w; r.dt = Math.abs(st.t2 - st.t1) / 1000; }
      return r;
    }

    /* ---------- UI ---------- */
    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 600, class: 'emlab-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      const seg = (k, vals, lab) => Controls.segmented({ label: () => T_(STR[k === 'ring' ? 'ringT' : k]), options: vals.map(v => ({ value: v, label: lab ? () => lab(v) : () => T_(STR[v]) })), value: st[k], onChange: v => { st[k] = v; changedPar(k); } });
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: MODES.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.U = Controls.slider({ label: () => T_(STR.U), min: 100, max: 300, step: 10, value: st.U, format: v => `${v} V`, onChange: v => { if (!locked('U')) { st.U = v; update(); } } });
      ctl.I = Controls.slider({ label: () => T_(STR.I), min: 0, max: 300, step: 1, value: Math.round(st.I * 100), format: v => `${N_(v / 100, 2)} A`, onChange: v => { if (!locked('I')) { st.I = v / 100; update(); } } });
      ctl.N = seg('N', [100, 200, 300], v => String(v));
      ctl.A = seg('A', [4, 8, 12], v => `${v} cm²`);
      ctl.tr = seg('tr', [0.1, 0.2, 0.4], v => `${N_(v, 1)} s`);
      ctl.wave = seg('wave', ['tri', 'sine']);
      ctl.src = seg('src', ['dc', 'ac']);
      ctl.ring = seg('ring', ['closed', 'slit']);
      ctl.L = seg('L', [0.25, 1], v => `${N_(v, 2)} H`);
      ctl.C = seg('C', [10, 40], v => `${v} µF`);
      ctl.R = seg('R', [10, 100], v => `${v} Ω`);
      ctl.t1 = Controls.slider({ label: () => T_(STR.t1), min: 0, max: 1000, step: 1, value: Math.round(st.t1 * 10), format: v => `${N_(v / 10, 1)} ms`, onChange: v => { if (!locked('t1')) { st.t1 = v / 10; update(); } } });
      ctl.t2 = Controls.slider({ label: () => T_(STR.t2), min: 0, max: 1000, step: 1, value: Math.round(st.t2 * 10), format: v => `${N_(v / 10, 1)} ms`, onChange: v => { if (!locked('t2')) { st.t2 = v / 10; update(); } } });
      swBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggle() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.U.el, ctl.I.el, ctl.N.el, ctl.A.el, ctl.tr.el, ctl.wave.el, ctl.src.el, ctl.ring.el, ctl.L.el, ctl.C.el, ctl.R.el, ctl.t1.el, ctl.t2.el),
        el('div', { class: 'ray-rec' }, swBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }
    function changedPar(k) {
      if (k === 'src' || k === 'ring') { st.on = false; st.h = 0; st.vh = 0; note.textContent = ''; }
      update();
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.t1 = Math.max(0, Math.min(100, Math.round(st.t1 * 10) / 10)); st.t2 = Math.max(0, Math.min(100, Math.round(st.t2 * 10) / 10));
      st.res = results();
      const m = st.mode, r = st.res;
      if (m === 'tube') { if (st.I === 0) see('tube|line'); if (r.d <= 10.5) see('tube|circle'); }
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      show(ctl.U, m === 'tube'); show(ctl.I, m === 'tube');
      ['N', 'A', 'tr', 'wave'].forEach(k => show(ctl[k], m === 'ramp'));
      ['src', 'ring'].forEach(k => show(ctl[k], m === 'ring'));
      ['L', 'C', 'R', 't1', 't2'].forEach(k => show(ctl[k], m === 'lc'));
      ['mode', 'N', 'A', 'tr', 'wave', 'src', 'ring', 'L', 'C', 'R'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || (m === 'ring' && st.on && (k === 'src' || k === 'ring'))); });
      ctl.U.set(st.U); ctl.U.disable(locked('U')); ctl.I.set(Math.round(st.I * 100)); ctl.I.disable(locked('I'));
      ctl.t1.set(Math.round(st.t1 * 10)); ctl.t1.disable(locked('t1')); ctl.t2.set(Math.round(st.t2 * 10)); ctl.t2.disable(locked('t2'));
      swBtn.style.display = m === 'ring' ? '' : 'none';
      swBtn.disabled = locked('switch');
      recBtn.parentNode.style.display = (locked('record') || m === 'ring') && !st.records.length ? 'none' : '';
      recBtn.disabled = locked('record') || m === 'ring';
      draw();
      if (!silent && api) api.changed();
    }

    /* ---------- drawing ---------- */
    function label(s, x, y, col = '#e8eaec', align = 'center', size = 22) {
      ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y);
    }
    function arrow(x1, y1, x2, y2, col, w = 3, head = 12) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - head * Math.cos(a - 0.4), y2 - head * Math.sin(a - 0.4)); ctx.lineTo(x2 - head * Math.cos(a + 0.4), y2 - head * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    /** beam path in the tube (cm, bulb centre = 0,0), also used by 3D */
    function beamPath() {
      const r = radius(), pts = [[0, Y0]];
      if (!isFinite(r)) { for (let x = 0.2; x * x + Y0 * Y0 < (RB - 0.2) ** 2; x += 0.2) pts.push([x, Y0]); return { pts, hit: true }; }
      let hit = false;
      for (let i = 1; i <= 360; i++) {
        const ph = i / 360 * 2 * Math.PI, x = r * Math.sin(ph), y = Y0 + r * (1 - Math.cos(ph));
        if (x * x + y * y > (RB - 0.2) ** 2) { hit = true; break; }
        pts.push([x, y]);
      }
      return { pts, hit };
    }
    function scope(x0, y0, w, h, divX, divY) {
      ctx.fillStyle = '#0c1410'; ctx.fillRect(x0, y0, w, h);
      ctx.strokeStyle = 'rgba(120,200,140,0.18)'; ctx.lineWidth = 1;
      for (let i = 0; i <= divX; i++) { ctx.beginPath(); ctx.moveTo(x0 + w * i / divX, y0); ctx.lineTo(x0 + w * i / divX, y0 + h); ctx.stroke(); }
      for (let j = 0; j <= divY; j++) { ctx.beginPath(); ctx.moveTo(x0, y0 + h * j / divY); ctx.lineTo(x0 + w, y0 + h * j / divY); ctx.stroke(); }
    }

    function draw() {
      const w = canvas.width, h = canvas.height, m = st.mode, r = st.res;
      ctx.save();
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (m === 'tube') {
        const S = 32, cx = w / 2, cy = h / 2 + 10, X = x => cx + x * S, Y = y => cy - y * S;
        ctx.fillStyle = '#151a20'; ctx.beginPath(); ctx.arc(cx, cy, RB * S, 0, 2 * Math.PI); ctx.fill();
        ctx.strokeStyle = 'rgba(200,220,240,0.45)'; ctx.lineWidth = 3; ctx.stroke();
        // field symbol
        for (let gx = -6; gx <= 6; gx += 3) for (let gy = -6; gy <= 6; gy += 3) {
          if (gx * gx + gy * gy > 49 || st.I === 0) continue;
          ctx.strokeStyle = 'rgba(150,170,190,0.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(gx), Y(gy), 6, 0, 2 * Math.PI); ctx.stroke();
          ctx.fillStyle = 'rgba(150,170,190,0.5)'; ctx.beginPath(); ctx.arc(X(gx), Y(gy), 2, 0, 2 * Math.PI); ctx.fill();
        }
        // ladder and marks
        ctx.strokeStyle = 'rgba(210,210,210,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), Y(Y0)); ctx.lineTo(X(0), Y(Y0 + 10.6)); ctx.stroke();
        const bp = beamPath();
        MARKS.forEach(mk => {
          const lit = isFinite(radius()) && Math.abs(r.d - mk) < 0.15;
          ctx.fillStyle = lit ? '#a8f0ff' : 'rgba(230,230,230,0.7)';
          ctx.fillRect(X(0) - 10, Y(Y0 + mk) - 2, 20, 4);
          label(`${mk} cm`, X(0) - 44, Y(Y0 + mk), lit ? '#a8f0ff' : '#aab4be', 'center', 17);
        });
        // gun
        ctx.fillStyle = '#6b737c'; ctx.fillRect(X(-2.2), Y(Y0) - 9, 2.2 * S, 18);
        // beam
        ctx.strokeStyle = 'rgba(120,170,255,0.95)'; ctx.lineWidth = 5; ctx.shadowColor = '#6aa0ff'; ctx.shadowBlur = 14;
        ctx.beginPath(); bp.pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)))); ctx.stroke();
        ctx.shadowBlur = 0;
        label(st.I > 0 ? 'B ⊙' : 'B = 0', w - 70, 40, '#cfd6dd', 'center', 22);
        readout.textContent = `U = ${st.U} V  ·  I = ${N_(st.I, 2)} A  ·  B = ${N_(r.B * 1000, 3)} mT` + (isFinite(r.d) && !bp.hit ? `  ·  d = ${N_(r.d, 1)} cm` : '');
        note.textContent = st.I === 0 ? T_(STR.noField) : bp.hit ? T_(STR.hitGlass) : '';
      } else if (m === 'ramp') {
        const x0 = 60, y0 = 30, sw = w - 100, sh = h - 90;
        scope(x0, y0, sw, sh, 8, 8);
        const tw = 0.8, X = t => x0 + t / tw * sw;
        const Ym = y0 + sh * 0.25, Yu = y0 + sh * 0.72;
        const uMax = Math.max(1, Math.ceil(r.Upk * 1.15));
        ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 3; ctx.beginPath();
        for (let i = 0; i <= 800; i++) { const t = tw * i / 800, y = Ym + sh * 0.2 - Iramp(t) / IMAX * sh * 0.4; i ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); }
        ctx.stroke();
        ctx.strokeStyle = '#5fe0ff'; ctx.beginPath();
        for (let i = 0; i <= 800; i++) { const t = tw * i / 800, y = Yu - Uramp(t) / uMax * sh * 0.2; i ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); }
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(x0, Yu); ctx.lineTo(x0 + sw, Yu); ctx.stroke(); ctx.setLineDash([]);
        label('I', x0 - 20, Ym, '#f1c40f'); label('U', x0 - 20, Yu, '#5fe0ff');
        label(`1 A`, x0 + sw - 30, Ym - sh * 0.2 - 12, '#f1c40f', 'right', 16);
        label(`±${uMax} mV`, x0 + sw - 30, Yu - sh * 0.2 - 12, '#5fe0ff', 'right', 16);
        label(`${N_(0.1, 1)} s / Div`, x0 + sw, h - 30, '#aab4be', 'right', 18);
        readout.textContent = `N = ${st.N}  ·  A = ${st.A} cm²  ·  ${st.wave === 'tri' ? 'dB/dt' : '|dB/dt|max'} = ${N_(r.dB * (st.wave === 'tri' ? 1 : Math.PI / 2) * 1000, 1)} mT/s  ·  ` + (st.wave === 'tri' ? `|U| = ${N_(r.Uind, 2)} mV` : `|U|max = ${N_(r.Upk, 2)} mV`);
        note.textContent = '';
      } else if (m === 'ring') {
        const S = 9, base = h - 60, cx = w / 2 - 60, Y = cm => base - cm * S;
        ctx.fillStyle = '#3a3f46'; ctx.fillRect(cx - 120, base, 240, 14);
        ctx.fillStyle = '#b87333'; ctx.fillRect(cx - 80, Y(14), 160, 14 * S);
        ctx.fillStyle = '#7d8790'; ctx.fillRect(cx - 18, Y(54), 36, 54 * S);
        const hr = 14 + st.h * 100;
        ctx.fillStyle = st.ring === 'closed' ? '#cfd6dd' : '#aeb6bf';
        ctx.fillRect(cx - 44, Y(hr) - 12, 22, 12); ctx.fillRect(cx + 22, Y(hr) - 12, 22, 12);
        if (st.ring === 'slit') { ctx.fillStyle = '#1d232b'; ctx.fillRect(cx + 30, Y(hr) - 12, 4, 12); }
        // currents: coil (front side) and induced ring current while the flux changes
        const tOn = st.on ? st.tl - st.tOn : 1e9;
        const changing = st.on && (st.src === 'ac' || tOn < 0.25);
        if (st.on) { label('⊙', cx - 98, Y(7), '#ffd27a', 'center', 26); label('⊗', cx + 98, Y(7), '#ffd27a', 'center', 26); }
        if (changing && st.ring === 'closed') { label('⊗', cx - 58, Y(hr) - 6, '#7fd8ff', 'center', 22); label('⊙', cx + 58, Y(hr) - 6, '#7fd8ff', 'center', 22); }
        label(`${T_(STR[st.src])} · ${T_(STR.ringT)}: ${T_(STR[st.ring])}`, w / 2, 32, '#e8eaec', 'center', 22);
        if (st.on) label(st.src === 'ac' ? '~' : (st.ring === 'closed' && tOn < 0.25 ? 'I↑ → Φ↑' : 'I = const'), w - 120, Y(7), '#ffd27a', 'center', 22);
        readout.textContent = !st.on ? '' : st.ring === 'slit' ? T_(STR.stays) : st.src === 'ac' ? T_(STR.float) : T_(STR.jump);
      } else {
        const x0 = 60, y0 = 30, sw = w - 100, sh = h - 90, X = t => x0 + t / TW * sw, Yc = y0 + sh / 2;
        scope(x0, y0, sw, sh, 10, 8);
        const p = lcPar(), iMax = p.C * U0 * p.w0;
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#5fe0ff'; ctx.beginPath();
        for (let i = 0; i <= 1000; i++) { const t = TW * i / 1000, y = Yc - lcU(t) / U0 * sh * 0.45; i ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); }
        ctx.stroke();
        ctx.strokeStyle = 'rgba(241,196,15,0.8)'; ctx.beginPath();
        for (let i = 0; i <= 1000; i++) { const t = TW * i / 1000, y = Yc - lcI(t) / iMax * sh * 0.3; i ? ctx.lineTo(X(t), y) : ctx.moveTo(X(t), y); }
        ctx.stroke();
        [st.t1, st.t2].forEach((t, k) => { ctx.strokeStyle = k ? '#ff8a80' : '#b9f6ca'; ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(X(t / 1000), y0); ctx.lineTo(X(t / 1000), y0 + sh); ctx.stroke(); ctx.setLineDash([]); label(String(k + 1), X(t / 1000), y0 + sh + 18, k ? '#ff8a80' : '#b9f6ca', 'center', 18); });
        // slow-motion marker (also drives the 3D view)
        const ts = st.tl % TW;
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(ts), Yc - lcU(ts) / U0 * sh * 0.45, 6, 0, 2 * Math.PI); ctx.fill();
        label('U', x0 - 22, y0 + 20, '#5fe0ff'); label('I', x0 - 22, y0 + 50, '#f1c40f');
        label('10 ms / Div', x0 + sw, h - 22, '#aab4be', 'right', 18);
        readout.textContent = `L = ${N_(st.L, 2)} H  ·  C = ${st.C} µF  ·  R = ${st.R} Ω  ·  Δt = ${N_(r.dt * 1000, 1)} ms`;
        note.textContent = '';
      }
      ctx.restore();
      swBtn.textContent = st.on ? T_(STR.off) : T_(STR.on);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint[m]);
      canvas.setAttribute('aria-label', readout.textContent || T_(STR[m]));
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        U: () => row('U', x => `${x.U} V`),
        I: () => row('I', x => `${N_(x.I, 2)} A`),
        B: () => row('B', x => `${N_(x.B * 1000, 3)} mT`),
        d: () => row('d', x => `${N_(x.d, 1)} cm`),
        em: () => row('e/m = 2U / (r² B²)', x => `${N_(2 * x.U / ((x.d / 200) ** 2 * x.B * x.B) / 1e11, 2)} · 10¹¹ C/kg`),
        N: () => row('N', x => String(x.N)),
        A: () => row('A', x => `${x.A} cm²`),
        tr: () => row(T_({ de: 'Anstiegszeit', zh: '上升时间', en: 'Rise time' }), x => `${N_(x.tr, 1)} s`),
        dB: () => row('dB/dt', x => `${N_(x.dB * 1000, 1)} mT/s`),
        Uind: () => row('|U|', x => `${N_(x.Uind, 2)} mV` + (x.wave === 'sine' ? ' (max)' : '')),
        ratio: () => row('|U| / (N · A · dB/dt)', x => N_(x.Uind / 1000 / (x.N * x.A * 1e-4 * x.dB), 3)),
        L: () => row('L', x => `${N_(x.L, 2)} H`),
        C: () => row('C', x => `${x.C} µF`),
        dt: () => row('Δt', x => `${N_(x.dt * 1000, 1)} ms`),
        Tth: () => row('2π√(LC)', x => `${N_(2 * Math.PI * Math.sqrt(x.L * x.C * 1e-6) * 1000, 1)} ms`)
      };
      const def = { tube: ['U', 'I', 'd'], ramp: ['N', 'A', 'tr', 'Uind'], lc: ['L', 'C', 'dt'], ring: [] };
      (st.cols || def[st.mode]).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function stepRing(dt) {
      if (st.ring !== 'closed') { st.h = 0; st.vh = 0; return; }
      if (st.src === 'dc') {
        if (st.h > 0 || st.vh > 0) { st.vh -= G * dt; st.h += st.vh * dt; if (st.h <= 0) { st.h = 0; st.vh = 0; } }
      } else {
        const target = st.on ? HF : 0;
        if (st.on) st.h += (target - st.h) * Math.min(1, dt * 6);
        else if (st.h > 0) { st.vh -= G * dt; st.h += st.vh * dt; if (st.h <= 0) { st.h = 0; st.vh = 0; } }
      }
    }
    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt) return;
      if (st.mode === 'ring') {
        st.tl += dt;
        stepRing(dt);
        if (st.on && st.tl - st.tOn > (st.src === 'dc' ? 0.5 : 1)) see(`ring|${st.src}|${st.ring}`);
        draw();
        if (now - lastNotify > 300) { lastNotify = now; api && api.changed(); }
      } else if (st.mode === 'lc') {
        st.tl += dt * 0.01;     // slow motion 1 : 100
        draw();
      }
    }

    const api_ = {
      get state() { return st; },
      get canvas() { return canvas; },
      beamPath, Y0, RB, MARKS, lcU, lcI, lcPar, Iramp, Uramp, HJ,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if ('mode' in cfg || 'src' in cfg || 'ring' in cfg) { st.on = false; st.h = 0; st.vh = 0; }
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { st.mode = m; st.records = []; st.on = false; st.h = 0; st.vh = 0; } update(); },
      toggle() {
        if (locked('switch') || st.mode !== 'ring') return;
        st.on = !st.on; st.tOn = st.tl;
        if (st.on && st.ring === 'closed' && st.src === 'dc' && st.h === 0) st.vh = Math.sqrt(2 * G * HJ);
        note.textContent = !st.on && st.ring === 'closed' && st.src === 'dc' ? T_(STR.offNote) : '';
        update();
      },
      /** testing aid: advance the ring by s seconds at once */
      runFor(s) { for (let t = 0; t < s; t += 0.01) { st.tl += 0.01; stepRing(0.01); if (st.on && st.tl - st.tOn > (st.src === 'dc' ? 0.5 : 1)) see(`ring|${st.src}|${st.ring}`); } update(); },
      record() {
        if (locked('record')) return;
        st.res = results();
        const r = st.res;
        let rec;
        if (st.mode === 'tube') {
          if (!isFinite(r.d) || beamPath().hit) return;
          rec = { U: st.U, I: st.I, B: r.B, d: r.d };
          st.records = st.records.filter(q => !(q.U === rec.U && q.I === rec.I));
        } else if (st.mode === 'ramp') {
          rec = { N: st.N, A: st.A, tr: st.tr, dB: st.wave === 'tri' ? r.dB : r.dB * Math.PI / 2, Uind: r.Upk, wave: st.wave };
          st.records = st.records.filter(q => !(q.N === rec.N && q.A === rec.A && q.tr === rec.tr && q.wave === rec.wave));
        } else if (st.mode === 'lc') {
          rec = { L: st.L, C: st.C, R: st.R, dt: r.dt, Td: r.Td };
          st.records = st.records.filter(q => !(q.L === rec.L && q.C === rec.C && q.R === rec.R));
        } else return;
        st.records = st.records.concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
