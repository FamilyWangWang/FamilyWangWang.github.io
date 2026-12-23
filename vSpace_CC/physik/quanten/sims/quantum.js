/* Quantenphysik – matter waves, probability, uncertainty and spectra.
   mode 'tube'   : electron diffraction tube. Electrons accelerated by U = 2.0…8.0 kV pass a thin polycrystalline
                   graphite foil; the fluorescent screen at L = 13.5 cm shows two rings from the lattice spacings
                   d1 = 213 pm and d2 = 123 pm. λ = h / √(2 m e U) (non-relativistic; the exact value is at most 0.4 %
                   smaller): 4 kV → 19.4 pm. Bragg: 2 d sin θ = λ, ring diameter D = 2 L tan 2θ:
                   4 kV → D1 = 24.7 mm, D2 = 43.0 mm; 2 kV → 35.0 / 61.4 mm; 8 kV → 17.4 / 30.2 mm.
                   A measuring circle (diameter slider) is laid over the screen.
   mode 'double' : electrons hit a double slit one at a time and are registered as dots on a screen (±12 mm after
                   magnification). Probability density P(x) ∝ cos²(π x / 2 mm) · sinc²(π x / 8 mm) (fringe spacing 2 mm).
                   With "which-slit detector" the interference term disappears: P(x) ∝ sinc²(π x / 8 mm).
                   Rate 'slow' 4 electrons/s or 'fast' 400 electrons/s. Random numbers from the clock.
   mode 'single' : electrons with λ = 50 pm (p = h/λ = 1.33·10⁻²³ kg·m/s) pass a single slit of width b = 0.2, 0.5,
                   1 or 2 µm; screen at L = 0.5 m. First minimum at x1 = L · λ / b (125 / 50 / 25 / 12.5 µm). The cursor
                   measures x1 (0.5 µm steps). Δx = b, Δp_x ≈ p · x1 / L = h / b → Δx · Δp_x ≈ h.
   mode 'spectra': a grating spectroscope with a wavelength scale (nm). Lamps: hydrogen (656.3, 486.1, 434.0,
                   410.2 nm), sodium (589.3 – the doublet is not resolved –, 568.8, 498.3), mercury (404.7, 435.8, 491.6,
                   546.1, 577.0, 579.1), white (continuous). Photon energy E = h c / λ = 1239.84 eV·nm / λ.
                   Hydrogen levels E_n = −13.6 eV / n²; the Balmer lines end on n = 2.
   This file holds the physics, the controls and the 2D views (canvas); sims/quantum3d.js renders 3D.

   apply(cfg) keys: mode, modes, U (kV), D (mm), rate, which (bool), b (µm), x1 (µm), lamp, lamps, lam (nm cursor),
                    records, cols, reset, locked (any of 'mode','U','D','rate','which','run','clear','b','x1','lamp','lam','record')
   state: hits (double: array of x in mm), n, run, seen ('dbl|20', 'dbl|2000', 'which|2000')
   state.res = { lam (pm, tube), D1, D2 (mm) ; x1 (µm, single) ; E (eV, spectra), line (nearest line or null) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const H = 6.62607e-34, ME = 9.10938e-31, QE = 1.602177e-19, L = 135, D1 = 213, D2 = 123;
  const LS = 50, LDIST = 0.5;
  const LINES = {
    h: [[656.3, 1], [486.1, 0.6], [434.0, 0.35], [410.2, 0.2]],
    na: [[589.3, 1], [568.8, 0.15], [498.3, 0.12]],
    hg: [[404.7, 0.6], [435.8, 0.9], [491.6, 0.15], [546.1, 1], [577.0, 0.55], [579.1, 0.55]],
    white: []
  };
  const MODES = ['tube', 'double', 'single', 'spectra'], LAMPS = ['h', 'na', 'hg', 'white'];

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    tube:  { de: 'Elektronenbeugungsröhre', zh: '电子衍射管', en: 'Electron diffraction tube' },
    double:{ de: 'Doppelspalt mit Elektronen', zh: '电子双缝实验', en: 'Double slit with electrons' },
    single:{ de: 'Einzelspalt', zh: '单缝', en: 'Single slit' },
    spectra:{ de: 'Spektren', zh: '光谱', en: 'Spectra' },
    U:     { de: 'Beschleunigungsspannung U', zh: '加速电压 U', en: 'Accelerating voltage U' },
    D:     { de: 'Messkreis: Durchmesser', zh: '测量圆：直径', en: 'Measuring circle: diameter' },
    rate:  { de: 'Elektronen pro Sekunde', zh: '每秒电子数', en: 'Electrons per second' },
    slow:  { de: 'wenige (4/s)', zh: '很少（4/s）', en: 'few (4/s)' },
    fast:  { de: 'viele (400/s)', zh: '很多（400/s）', en: 'many (400/s)' },
    which: { de: 'Detektor: durch welchen Spalt?', zh: '探测器：电子通过哪条缝？', en: 'Detector: which slit?' },
    run:   { de: '▶ Elektronenquelle an', zh: '▶ 打开电子源', en: '▶ Electron source on' },
    stop:  { de: '■ Quelle aus', zh: '■ 关闭电子源', en: '■ Source off' },
    clearS:{ de: 'Schirm löschen', zh: '清除屏幕', en: 'Clear the screen' },
    b:     { de: 'Spaltbreite b', zh: '缝宽 b', en: 'Slit width b' },
    x1:    { de: 'Messmarke auf dem Schirm', zh: '屏上的测量标记', en: 'Mark on the screen' },
    lamp:  { de: 'Lampe', zh: '灯', en: 'Lamp' },
    h:     { de: 'Wasserstoff', zh: '氢', en: 'hydrogen' },
    na:    { de: 'Natrium', zh: '钠', en: 'sodium' },
    hg:    { de: 'Quecksilber', zh: '汞', en: 'mercury' },
    white: { de: 'Glühlampe', zh: '白炽灯', en: 'light bulb' },
    lam:   { de: 'Messmarke', zh: '测量标记', en: 'Mark' },
    hits:  { de: 'registrierte Elektronen', zh: '探测到的电子', en: 'electrons detected' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint: {
      tube:   { de: 'Den gelben Messkreis genau auf den inneren Ring legen (Pfeiltasten: 0,1 mm).', zh: '把黄色测量圆准确地放到内环上（方向键：0.1 mm）。', en: 'Lay the yellow measuring circle exactly on the inner ring (arrow keys: 0.1 mm).' },
      double: { de: 'Jeder Punkt ist ein einzelnes Elektron.', zh: '每一个点都是一个电子。', en: 'Every dot is one single electron.' },
      single: { de: 'Messmarke auf das erste Minimum rechts schieben (Pfeiltasten: 0,5 µm).', zh: '把测量标记移到右边第一个暗处（方向键：0.5 µm）。', en: 'Move the mark onto the first minimum on the right (arrow keys: 0.5 µm).' },
      spectra:{ de: 'Messmarke auf eine Linie schieben (Pfeiltasten: 0,1 nm).', zh: '把测量标记移到一条谱线上（方向键：0.1 nm）。', en: 'Move the mark onto a line (arrow keys: 0.1 nm).' }
    }
  };

  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const sinc2 = u => (Math.abs(u) < 1e-9 ? 1 : (Math.sin(u) / u) ** 2);
  const lamPm = U => H / Math.sqrt(2 * ME * QE * U * 1000) * 1e12;
  const ringD = (U, d) => 2 * L * Math.tan(2 * Math.asin(lamPm(U) / (2 * d)));
  const Pdbl = (x, which) => (which ? 1 : Math.cos(Math.PI * x / 2) ** 2) * sinc2(Math.PI * x / 8);

  window.Sims = window.Sims || {};
  window.Sims.quantum = function (init) {
    const st = Object.assign({ mode: 'tube', modes: MODES.slice(), U: 4, D: 20, rate: 'slow', which: false, b: 1, x1: 0, lamp: 'h', lamps: LAMPS.slice(), lam: 550,
      hits: [], run: false, records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, runBtn, clrScr, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0, acc = 0;
    const rand = rng(Date.now() % 100000 + 3);
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const x1true = () => LDIST * LS * 1e-12 / (st.b * 1e-6) * 1e6;   // µm

    function results() {
      const r = {};
      if (st.mode === 'tube') { r.lam = lamPm(st.U); r.D1 = ringD(st.U, D1); r.D2 = ringD(st.U, D2); }
      else if (st.mode === 'single') r.x1 = x1true();
      else if (st.mode === 'spectra') {
        r.E = 1239.84 / st.lam;
        let best = null; (LINES[st.lamp] || []).forEach(([l]) => { if (Math.abs(l - st.lam) <= 1.0 && (!best || Math.abs(l - st.lam) < Math.abs(best - st.lam))) best = l; });
        r.line = best;
      }
      return r;
    }

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 460, class: 'quantum-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      const seg = (k, vals, lab) => Controls.segmented({ label: () => T_(STR[k]), options: vals.map(v => ({ value: v, label: lab ? () => lab(v) : () => T_(STR[v]) })), value: st[k], onChange: v => api_.set(k, v) });
      ctl.mode = seg('mode', MODES);
      ctl.U = Controls.slider({ label: () => T_(STR.U), min: 20, max: 80, step: 1, value: Math.round(st.U * 10), format: v => `${N_(v / 10, 1)} kV`, onChange: v => api_.set('U', v / 10) });
      ctl.D = Controls.slider({ label: () => T_(STR.D), min: 100, max: 700, step: 1, value: Math.round(st.D * 10), format: v => `${N_(v / 10, 1)} mm`, onChange: v => api_.set('D', v / 10) });
      ctl.rate = seg('rate', ['slow', 'fast']);
      ctl.which = Controls.toggle({ label: () => T_(STR.which), value: st.which, onChange: v => api_.set('which', !!v) });
      ctl.b = seg('b', [0.2, 0.5, 1, 2], v => `${N_(v, 1)} µm`);
      ctl.x1 = Controls.slider({ label: () => T_(STR.x1), min: 0, max: 300, step: 1, value: Math.round(st.x1 * 2), format: v => `x = ${N_(v / 2, 1)} µm`, onChange: v => api_.set('x1', v / 2) });
      ctl.lamp = seg('lamp', LAMPS);
      ctl.lam = Controls.slider({ label: () => T_(STR.lam), min: 3800, max: 7000, step: 1, value: Math.round(st.lam * 10), format: v => `λ = ${N_(v / 10, 1)} nm`, onChange: v => api_.set('lam', v / 10) });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggleRun() });
      clrScr = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.clearScreen() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.U.el, ctl.D.el, ctl.rate.el, ctl.which.el, ctl.b.el, ctl.x1.el, ctl.lamp.el, ctl.lam.el), el('div', { class: 'ray-rec' }, runBtn, clrScr), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (!st.lamps.includes(st.lamp)) st.lamp = st.lamps[0];
      st.res = results();
      const m = st.mode;
      if (m === 'double') { if (!st.which && st.hits.length >= 20) see('dbl|20'); if (!st.which && st.hits.length >= 2000) see('dbl|2000'); if (st.which && st.hits.length >= 2000) see('which|2000'); }
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      show(ctl.U, m === 'tube'); show(ctl.D, m === 'tube'); show(ctl.rate, m === 'double'); show(ctl.which, m === 'double');
      show(ctl.b, m === 'single'); show(ctl.x1, m === 'single'); show(ctl.lamp, m === 'spectra' && st.lamps.length > 1); show(ctl.lam, m === 'spectra');
      [...ctl.lamp.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.lamps.includes(LAMPS[i]); });
      ['mode', 'rate', 'b', 'lamp'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.U.set(Math.round(st.U * 10)); ctl.U.disable(locked('U'));
      ctl.D.set(Math.round(st.D * 10)); ctl.D.disable(locked('D'));
      ctl.which.set(st.which); ctl.which.disable(locked('which'));
      ctl.x1.set(Math.round(st.x1 * 2)); ctl.x1.disable(locked('x1'));
      ctl.lam.set(Math.round(st.lam * 10)); ctl.lam.disable(locked('lam'));
      runBtn.style.display = clrScr.style.display = m === 'double' ? '' : 'none';
      runBtn.disabled = locked('run'); clrScr.disabled = locked('clear');
      recBtn.parentNode.style.display = m === 'double' || (locked('record') && !st.records.length) ? 'none' : '';
      recBtn.disabled = locked('record');
      draw();
      if (!silent && api) api.changed();
    }

    function label(s, x, y, col = '#e8eaec', align = 'center', size = 16) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function lamRGB(l) {
      let r = 0, g = 0, b = 0;
      if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; }
      else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else { r = 1; }
      const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 680 ? 0.3 + 0.7 * (750 - l) / 70 : 1;
      return `rgb(${Math.round(r * f * 255)},${Math.round(g * f * 255)},${Math.round(b * f * 255)})`;
    }
    /** screen image for the tube (also used as a 3D texture) */
    function drawTube(c, w, h) {
      const cx = w / 2, cy = h / 2, S = Math.min(w, h) / 2 / 40;     // px per mm, screen ±40 mm
      c.fillStyle = '#0d1a10'; c.fillRect(0, 0, w, h);
      const g = c.createRadialGradient(cx, cy, 0, cx, cy, 6 * S); g.addColorStop(0, 'rgba(180,255,190,1)'); g.addColorStop(1, 'rgba(120,255,140,0)');
      c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 6 * S, 0, 2 * Math.PI); c.fill();
      const r = results();
      [[r.D1, 0.9], [r.D2, 0.55]].forEach(([D, a]) => { c.strokeStyle = `rgba(150,255,160,${a})`; c.lineWidth = Math.max(2, 0.9 * S); c.beginPath(); c.arc(cx, cy, D / 2 * S, 0, 2 * Math.PI); c.stroke(); });
      return S;
    }
    function draw() {
      const w = canvas.width, h = canvas.height, m = st.mode, r = st.res;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (m === 'tube') {
        ctx.save(); ctx.translate(170, 0);
        const S = drawTube(ctx, 460, 460);
        ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.arc(230, 230, st.D / 2 * S, 0, 2 * Math.PI); ctx.stroke(); ctx.setLineDash([]);
        ctx.restore();
        label(`U = ${N_(st.U, 1)} kV`, 20, 30, '#e8eaec', 'left', 18);
        label(`D = ${N_(st.D, 1)} mm`, 20, 60, '#f1c40f', 'left', 18);
        readout.textContent = `U = ${N_(st.U, 1)} kV  ·  ${T_(STR.D)}: ${N_(st.D, 1)} mm  ·  L = ${N_(13.5, 1)} cm`;
      } else if (m === 'double') {
        const x0 = 40, sw = 720, X = x => x0 + (x + 12) / 24 * sw;
        ctx.fillStyle = '#0c1410'; ctx.fillRect(x0, 30, sw, 260);
        ctx.fillStyle = 'rgba(150,255,170,0.85)';
        st.hits.forEach((x, i) => { const y = 32 + ((i * 7919) % 256); ctx.fillRect(X(x) - 1, y, 2.2, 2.2); });
        // histogram
        const bins = 96, cnt = new Array(bins).fill(0);
        st.hits.forEach(x => { const k = Math.floor((x + 12) / 24 * bins); if (k >= 0 && k < bins) cnt[k]++; });
        const mx = Math.max(1, ...cnt);
        ctx.fillStyle = '#7fd8ff'; cnt.forEach((n, k) => { const hh = n / mx * 130; ctx.fillRect(x0 + k * sw / bins + 1, 430 - hh, sw / bins - 2, hh); });
        ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, 430); ctx.lineTo(x0 + sw, 430); ctx.stroke();
        for (let x = -12; x <= 12; x += 4) label(`${x}`, X(x), 446, '#aab4be', 'center', 13);
        label('x / mm', x0 + sw, 300, '#aab4be', 'right', 13);
        readout.textContent = `${T_(STR.hits)}: ${st.hits.length}` + (st.which ? `  ·  ${T_(STR.which)} ✓` : '');
      } else if (m === 'single') {
        const x0 = 60, sw = 680, span = 300, X = x => x0 + (x + span) / (2 * span) * sw, y0 = 380;
        const I = x => sinc2(Math.PI * x / x1true());
        for (let i = 0; i < sw; i++) { const x = -span + 2 * span * i / sw, v = Math.pow(I(x), 0.45); ctx.fillStyle = `rgba(150,255,170,${v})`; ctx.fillRect(x0 + i, 40, 1.2, 120); }
        ctx.strokeStyle = '#7fd8ff'; ctx.lineWidth = 2; ctx.beginPath();
        for (let i = 0; i <= sw; i++) { const x = -span + 2 * span * i / sw, y = y0 - I(x) * 180; i ? ctx.lineTo(x0 + i, y) : ctx.moveTo(x0 + i, y); }
        ctx.stroke();
        ctx.strokeStyle = '#cfd6dd'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + sw, y0); ctx.stroke();
        for (let x = -300; x <= 300; x += 100) label(`${x}`, X(x), y0 + 18, '#aab4be', 'center', 13);
        label('x / µm', x0 + sw, y0 + 38, '#aab4be', 'right', 13);
        ctx.strokeStyle = '#f1c40f'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(st.x1), 30); ctx.lineTo(X(st.x1), y0); ctx.stroke(); ctx.setLineDash([]);
        readout.textContent = `b = ${N_(st.b, 1)} µm  ·  λ = 50 pm  ·  L = ${N_(0.5, 1)} m  ·  x = ${N_(st.x1, 1)} µm`;
      } else {
        const x0 = 60, sw = 680, X = l => x0 + (l - 380) / 320 * sw;
        ctx.fillStyle = '#000'; ctx.fillRect(x0, 60, sw, 120);
        if (st.lamp === 'white') { for (let i = 0; i < sw; i++) { ctx.fillStyle = lamRGB(380 + 320 * i / sw); ctx.fillRect(x0 + i, 60, 1.2, 120); } }
        (LINES[st.lamp] || []).forEach(([l, a]) => { ctx.globalAlpha = 0.35 + 0.65 * a; ctx.fillStyle = lamRGB(l); ctx.fillRect(X(l) - 2, 60, 4, 120); ctx.globalAlpha = 1; });
        for (let l = 400; l <= 700; l += 10) { ctx.fillStyle = '#aab4be'; ctx.fillRect(X(l) - 0.5, 182, 1, l % 50 ? 6 : 12); if (!(l % 50)) label(String(l), X(l), 206, '#aab4be', 'center', 13); }
        label('λ / nm', x0 + sw, 226, '#aab4be', 'right', 13);
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(st.lam), 50); ctx.lineTo(X(st.lam), 190); ctx.stroke();
        // hydrogen energy levels
        if (st.lamp === 'h') {
          const lx = 120, lw = 560;
          // energy levels n = 2 … 6, scaled from −3.4 eV (n = 2) to 0 eV at the top; n = 1 (−13.6 eV) lies far below
          const Y2 = E => 430 - (E + 3.4) / 3.4 * 160;
          [2, 3, 4, 5, 6].forEach(n => { const E = -13.6 / (n * n); ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, Y2(E)); ctx.lineTo(lx + lw, Y2(E)); ctx.stroke(); label(`n = ${n}   ${N_(E, 2)} eV`, lx - 8, Y2(E), '#aab4be', 'right', 12); });
          ctx.setLineDash([4, 4]); ctx.strokeStyle = '#555'; ctx.beginPath(); ctx.moveTo(lx, Y2(0)); ctx.lineTo(lx + lw, Y2(0)); ctx.stroke(); ctx.setLineDash([]);
          const found = st.records.filter(q => q.mode === 'spectra' && q.lamp === 'h' && q.line).map(q => q.line);
          LINES.h.forEach(([l], i) => { const n = i + 3, x = lx + 80 + i * 120; if (!found.includes(l)) return; ctx.strokeStyle = lamRGB(l); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, Y2(-13.6 / (n * n))); ctx.lineTo(x, Y2(-3.4) - 8); ctx.stroke(); ctx.fillStyle = lamRGB(l); ctx.beginPath(); ctx.moveTo(x, Y2(-3.4)); ctx.lineTo(x - 7, Y2(-3.4) - 12); ctx.lineTo(x + 7, Y2(-3.4) - 12); ctx.closePath(); ctx.fill(); label(`${N_(l, 1)} nm`, x + 8, Y2(-3.4) + 16, lamRGB(l), 'left', 12); });
        }
        readout.textContent = `λ = ${N_(st.lam, 1)} nm  ·  E = h c / λ = ${N_(r.E, 3)} eV`;
      }
      runBtn.textContent = st.run ? T_(STR.stop) : T_(STR.run); clrScr.textContent = T_(STR.clearS);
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
        U: () => row('U', x => `${N_(x.U, 1)} kV`),
        D: () => row('D', x => `${N_(x.D, 1)} mm`),
        lamD: () => row('λ = 2 d₁ sin(½ arctan(D / 2L))', x => `${N_(2 * D1 * Math.sin(Math.atan(x.D / (2 * L)) / 2), 1)} pm`),
        lamB: () => row('λ = h / √(2 m e U)', x => `${N_(lamPm(x.U), 1)} pm`),
        b: () => row('Δx = b', x => `${N_(x.b, 1)} µm`),
        x1: () => row('x₁', x => `${N_(x.x1, 1)} µm`),
        dp: () => row('Δp_x ≈ p · x₁ / L', x => `${N_(H / (LS * 1e-12) * x.x1 * 1e-6 / LDIST * 1e29, 2)} · 10⁻²⁹ kg·m/s`),
        prod: () => row('Δx · Δp_x / h', x => N_(x.b * 1e-6 * (H / (LS * 1e-12)) * x.x1 * 1e-6 / LDIST / H, 2)),
        lamp: () => row(T_(STR.lamp), x => T_(STR[x.lamp])),
        lam: () => row('λ', x => `${N_(x.lam, 1)} nm`),
        E: () => row('E = h c / λ', x => `${N_(1239.84 / x.lam, 3)} eV`)
      };
      const def = { tube: ['U', 'D', 'lamD', 'lamB'], single: ['b', 'x1', 'prod'], spectra: ['lamp', 'lam', 'E'], double: [] };
      (st.cols || def[st.mode]).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function emit(n) {
      for (let i = 0; i < n; i++) {
        let x;
        do { x = -12 + 24 * rand(); } while (rand() > Pdbl(x, st.which));
        st.hits.push(x);
      }
      if (st.hits.length > 30000) st.hits.splice(0, st.hits.length - 30000);
    }
    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt || st.mode !== 'double' || !st.run) return;
      acc += dt * (st.rate === 'slow' ? 4 : 400);
      const n = Math.floor(acc); acc -= n;
      if (n) { emit(n); draw(); }
      if (now - lastNotify > 300) { lastNotify = now; update(); }
    }

    const api_ = {
      get state() { return st; },
      drawTube, lamRGB, LINES, Pdbl,
      get canvas() { return canvas; },
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        update(true);
      },
      set(k, v) {
        if (locked(k)) return;
        if (k === 'mode') { if (!st.modes.includes(v)) return; st.mode = v; st.records = []; st.run = false; update(); return; }
        st[k] = v;
        if (k === 'which') st.hits = [];
        update();
      },
      toggleRun() { if (locked('run') || st.mode !== 'double') return; st.run = !st.run; lastT = performance.now(); update(); },
      clearScreen() { if (locked('clear')) return; st.hits = []; update(); },
      /** testing aid: emit s seconds' worth of electrons at once */
      runFor(s) { if (st.mode === 'double') emit(Math.round(s * (st.rate === 'slow' ? 4 : 400))); update(); },
      record() {
        if (locked('record')) return;
        st.res = results();
        let rec;
        if (st.mode === 'tube') { rec = { mode: 'tube', U: st.U, D: st.D, D1: st.res.D1 }; st.records = st.records.filter(q => !(q.mode === 'tube' && q.U === rec.U)); }
        else if (st.mode === 'single') { rec = { mode: 'single', b: st.b, x1: st.x1, x1t: x1true() }; st.records = st.records.filter(q => !(q.mode === 'single' && q.b === rec.b)); }
        else if (st.mode === 'spectra') { rec = { mode: 'spectra', lamp: st.lamp, lam: st.lam, line: st.res.line }; st.records = st.records.filter(q => !(q.mode === 'spectra' && q.lamp === rec.lamp && q.line && q.line === rec.line)); }
        else return;
        st.records = st.records.concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
