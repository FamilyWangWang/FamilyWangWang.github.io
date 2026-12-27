/* Schwingungen & Wellen – sound on the oscilloscope. A function generator drives a loudspeaker; a microphone at the
   distance d picks up the sound and an oscilloscope shows its voltage over time. The tone can really be heard
   (Web Audio; only after the "listen" button is pressed).
   Signal: 'sine' (pure tone), 'tone' (musical sound: fundamental + overtones 2f, 3f, 4f), 'noise'.
   Model: sound pressure amplitude p = a · 0.02 Pa · (0.5 m / d) (a = volume setting 1…10, inverse-distance law),
   microphone 200 mV/Pa, so the oscilloscope voltage amplitude û = p · 200 mV/Pa. Sound level
   L = 20 · log10(p_rms / 20 µPa) in dB (no frequency weighting). Sound runs 343 m/s, so the trace is delayed by d / c
   (shown as a phase shift only).
   This file holds the physics, the controls and the 2D oscilloscope screen; sims/sound3d.js renders 3D.

   apply(cfg) keys: f (Hz), a (1…10), wave ('sine'|'tone'|'noise'), d (m: 0.25|0.5|1|2), tb (ms/div), yd (mV/div),
                    waves (allowed list), locked (any of 'f','a','wave','d','tb','yd','sound','record'), records, cols
   state.res = { T (ms), p (Pa), u (mV amplitude), L (dB), periods (on the 10-div screen), divA (amplitude in div),
                 divT (period in div) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const FREQS = [20, 50, 100, 200, 220, 250, 300, 400, 440, 500, 600, 800, 880, 1000, 2000, 4000, 8000, 12000, 16000, 20000];
  const TBS = [0.1, 0.2, 0.5, 1, 2, 5, 10];   // ms per division
  const YDS = [5, 10, 20, 50];                  // mV per division
  const DS = [0.25, 0.5, 1, 2];                 // m
  const C = 343;
  const OVER = [1, 0.5, 0.33, 0.22];            // 'tone': relative overtone amplitudes (1f…4f)
  const TONE_NORM = 1 / 1.4;

  const STR = {
    f:     { de: 'Frequenz am Generator', zh: '信号发生器的频率', en: 'Generator frequency' },
    a:     { de: 'Lautstärkeregler', zh: '音量旋钮', en: 'Volume knob' },
    wave:  { de: 'Signal', zh: '信号', en: 'Signal' },
    sine:  { de: 'Ton (Sinus)', zh: '纯音（正弦）', en: 'pure tone (sine)' },
    tone:  { de: 'Klang', zh: '乐音', en: 'musical sound' },
    noise: { de: 'Geräusch', zh: '噪声', en: 'noise' },
    d:     { de: 'Abstand Lautsprecher – Mikrofon', zh: '扬声器到话筒的距离', en: 'Loudspeaker – microphone distance' },
    tb:    { de: 'Zeitbasis (x)', zh: '时基（x 轴）', en: 'Time base (x)' },
    yd:    { de: 'Empfindlichkeit (y)', zh: '灵敏度（y 轴）', en: 'Sensitivity (y)' },
    on:    { de: '🔊 Ton anhören', zh: '🔊 听声音', en: '🔊 Listen' },
    off:   { de: '🔇 Ton aus', zh: '🔇 关闭声音', en: '🔇 Sound off' },
    level: { de: 'Schallpegelmesser', zh: '声级计', en: 'Sound level meter' },
    scope: { de: 'Oszilloskop', zh: '示波器', en: 'Oscilloscope' },
    div:   { de: 'Kästchen', zh: '格', en: 'div' },
    record:{ de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hearNo:{ de: 'Für Menschen unhörbar (nur 20 Hz bis 20 kHz, im Alter weniger).', zh: '超出人耳的听觉范围（只能听到 20 Hz 到 20 kHz，年龄越大范围越小）。', en: 'Outside human hearing (only 20 Hz to 20 kHz, less with age).' },
    hint:  { de: 'Im 3D-Bild: Frequenzknopf am Generator ziehen, Mikrofon auf dem Tisch verschieben. Vorsicht beim Anhören: Lautstärke am Computer zuerst leise stellen!',
             zh: '在 3D 画面中：拖动信号发生器上的频率旋钮，在桌面上移动话筒。听声音时请注意：先把电脑的音量调小！',
             en: 'In the 3D view: drag the frequency knob on the generator, slide the microphone along the table. Careful when listening: turn the computer volume down first!' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const fmtF = f => f >= 1000 ? `${N(f / 1000, f % 1000 ? 1 : 0)} kHz` : `${N(f, 0)} Hz`;

  /* deterministic noise sample for a time index */
  function noiseAt(i) { let x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; x -= Math.floor(x); return x * 2 - 1; }

  /* signal shape s(t) with peak ≈ 1 */
  function shape(wave, f, t) {
    if (wave === 'noise') return 0.8 * noiseAt(Math.floor(t * 40000));
    const w = 2 * Math.PI * f;
    if (wave === 'tone') return TONE_NORM * OVER.reduce((s, A, k) => s + A * Math.sin((k + 1) * w * t + k * 0.6), 0);
    return Math.sin(w * t);
  }

  /* ---------- Web Audio (shared) ---------- */
  let ctx = null, osc = null, gain = null, noiseSrc = null, voice = [];
  function audioStart(st) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      audioStop();
      gain = ctx.createGain();
      gain.gain.value = 0;
      gain.connect(ctx.destination);
      if (st.wave === 'noise') {
        const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        noiseSrc = ctx.createBufferSource(); noiseSrc.buffer = buf; noiseSrc.loop = true; noiseSrc.connect(gain); noiseSrc.start();
      } else {
        const n = st.wave === 'tone' ? 4 : 1;
        voice = [];
        for (let k = 0; k < n; k++) {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.value = st.f * (k + 1); g.gain.value = st.wave === 'tone' ? OVER[k] * TONE_NORM : 1;
          o.connect(g); g.connect(gain); o.start(); voice.push({ o, g, k });
        }
      }
      audioSet(st);
      return true;
    } catch (e) { return false; }
  }
  function audioSet(st) {
    if (!ctx || !gain) return;
    const now = ctx.currentTime;
    voice.forEach(v => v.o.frequency.setTargetAtTime(st.f * (v.k + 1), now, 0.01));
    // level follows the pressure at the microphone (the listener sits there); kept gentle
    const p = st.res.p;
    gain.gain.setTargetAtTime(Math.min(0.25, p * 0.9), now, 0.03);
  }
  function audioStop() {
    voice.forEach(v => { try { v.o.stop(); } catch (e) { /* already stopped */ } });
    voice = [];
    if (noiseSrc) { try { noiseSrc.stop(); } catch (e) { /* ignore */ } noiseSrc = null; }
    if (gain) { gain.disconnect(); gain = null; }
  }

  window.Sims = window.Sims || {};
  window.Sims.sound = function (init) {
    const st = Object.assign({ f: 440, a: 5, wave: 'sine', waves: ['sine', 'tone', 'noise'], d: 0.5, tb: 1, yd: 10, playing: false,
      records: [], cols: ['f', 'divT', 'T'], locked: [] }, init);
    let api, svg, ctl = {}, readout, playBtn, note, tableBox, recBtn, clrBtn, hint, phase0 = 0, timer = 0;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 340', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.f = Controls.slider({ label: () => T_(STR.f), min: 0, max: FREQS.length - 1, step: 1, value: FREQS.indexOf(st.f), format: i => fmtF(FREQS[i]),
        onChange: i => api_.setF(FREQS[i]) });
      ctl.a = Controls.slider({ label: () => T_(STR.a), min: 1, max: 10, step: 1, value: st.a, format: v => N(v, 0), onChange: v => { st.a = v; update(); } });
      ctl.wave = Controls.segmented({ label: () => T_(STR.wave), options: ['sine', 'tone', 'noise'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.wave,
        onChange: v => { st.wave = v; if (st.playing) audioStart(st); update(); } });
      ctl.d = Controls.segmented({ label: () => T_(STR.d), options: DS.map(v => ({ value: v, label: () => `${N(v, 2).replace(/[.,]?0+$/, '')} m` })), value: st.d, onChange: v => { st.d = v; update(); } });
      ctl.tb = Controls.segmented({ label: () => T_(STR.tb), options: TBS.map(v => ({ value: v, label: () => `${N(v, v < 1 ? 1 : 0)} ms` })), value: st.tb, onChange: v => { st.tb = v; update(); } });
      ctl.yd = Controls.segmented({ label: () => T_(STR.yd), options: YDS.map(v => ({ value: v, label: () => `${v} mV` })), value: st.yd, onChange: v => { st.yd = v; update(); } });
      ['wave', 'd', 'tb', 'yd'].forEach(k => ctl[k].el.classList.add('is-many'));
      playBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.togglePlay() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.f.el, ctl.a.el, ctl.wave.el, ctl.d.el, ctl.tb.el, ctl.yd.el), el('div', { class: 'ray-rec' }, playBtn), readout, note,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function compute() {
      const T = 1000 / st.f;
      const p = st.a * 0.02 * (0.5 / st.d) * (st.wave === 'noise' ? 0.8 : 1);
      const u = p * 200;
      const L = 20 * Math.log10(p / Math.SQRT2 / 20e-6);
      st.res = { T, p, u, L, Lshown: Math.round(L), periods: 10 * st.tb / T, divA: u / st.yd, divT: T / st.tb };
    }

    function update(silent) {
      if (!FREQS.includes(st.f)) st.f = 440;
      st.a = Math.max(1, Math.min(10, Math.round(st.a)));
      if (!DS.includes(st.d)) st.d = 0.5;
      if (!TBS.includes(st.tb)) st.tb = 1;
      if (!YDS.includes(st.yd)) st.yd = 10;
      if (!st.waves.includes(st.wave)) st.wave = st.waves[0];
      compute();
      draw();
      ctl.f.set(FREQS.indexOf(st.f)); ctl.f.disable(locked('f'));
      ['a', 'wave', 'd', 'tb', 'yd'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.wave.el.style.display = st.waves.length < 2 ? 'none' : '';
      ctl.wave.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.waves.includes(['sine', 'tone', 'noise'][i]); });
      playBtn.disabled = locked('sound');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (st.playing) audioSet(st);
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    /* oscilloscope trace points on a W × H screen (10 × 8 div) */
    function trace(W, H, x0, y0) {
      const r = st.res, n = 600, pts = [];
      const span = 10 * st.tb / 1000;                       // s across the screen
      const delay = st.d / C;
      for (let i = 0; i <= n; i++) {
        const t = i / n * span + phase0 - delay;
        const v = shape(st.wave, st.f, t) * r.divA;           // divisions
        const y = Math.max(-4.3, Math.min(4.3, v));
        pts.push(`${(x0 + i / n * W).toFixed(1)},${(y0 + H / 2 - y * H / 8).toFixed(1)}`);
      }
      return pts.join(' ');
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      const W = 480, H = 288, x0 = 20, y0 = 34;
      txt(x0 + W / 2, 18, `${T_(STR.scope)} · ${N(st.tb, st.tb < 1 ? 1 : 0)} ms/${T_(STR.div)} · ${st.yd} mV/${T_(STR.div)}`);
      S('rect', { x: x0 - 6, y: y0 - 6, width: W + 12, height: H + 12, rx: 10, fill: '#0c1a14' }, svg);
      for (let i = 0; i <= 10; i++) S('line', { x1: x0 + i * W / 10, y1: y0, x2: x0 + i * W / 10, y2: y0 + H, stroke: '#2e5a45', 'stroke-width': i === 5 ? 1.4 : 0.8 }, svg);
      for (let j = 0; j <= 8; j++) S('line', { x1: x0, y1: y0 + j * H / 8, x2: x0 + W, y2: y0 + j * H / 8, stroke: '#2e5a45', 'stroke-width': j === 4 ? 1.4 : 0.8 }, svg);
      for (let i = 0; i <= 50; i++) S('line', { x1: x0 + i * W / 50, y1: y0 + H / 2 - 3, x2: x0 + i * W / 50, y2: y0 + H / 2 + 3, stroke: '#2e5a45' }, svg);
      for (let j = 0; j <= 40; j++) S('line', { x1: x0 + W / 2 - 3, y1: y0 + j * H / 40, x2: x0 + W / 2 + 3, y2: y0 + j * H / 40, stroke: '#2e5a45' }, svg);
      S('polyline', { points: trace(W, H, x0, y0), fill: 'none', stroke: '#5dff8a', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, svg);
      // sound level meter
      const mx = 520;
      S('rect', { x: mx, y: y0 + 20, width: 110, height: 150, rx: 12, fill: '#2b2f34' }, svg);
      S('rect', { x: mx + 10, y: y0 + 34, width: 90, height: 46, rx: 4, fill: '#b9c7a8' }, svg);
      txt(mx + 55, y0 + 68, `${r.Lshown}`, { fill: '#1d2418', style: 'font: 700 30px Consolas, monospace' });
      txt(mx + 55, y0 + 104, 'dB', { fill: '#e8eaec' });
      txt(mx + 55, y0 + 196, T_(STR.level), { class: 'ray-small' });
      // frequency and period
      const noT = st.wave === 'noise';
      if (!noT) txt(mx + 55, y0 + 236, fmtF(st.f), { 'font-weight': 600 });
      if (!noT && !st.hideT) txt(mx + 55, y0 + 262, `T = ${N(r.T, r.T < 1 ? 3 : r.T < 10 ? 2 : 1)} ms`);

      readout.textContent = [noT ? '' : `f = ${fmtF(st.f)}`, noT || st.hideT ? '' : `T = 1/f = ${N(r.T, r.T < 1 ? 3 : 2)} ms`, `${T_(STR.scope)}: ${noT || st.hideT ? '' : `${N(r.divT, 1)} ${T_(STR.div)} / T, `}û = ${N(r.u, 1)} mV`, `${T_(STR.level)}: ${r.Lshown} dB`].filter(Boolean).join('  ·  ');
      playBtn.textContent = T_(st.playing ? STR.off : STR.on);
      note.textContent = T_(STR.hearNo);
      note.style.display = st.f < 20 || st.f > 20000 ? '' : 'none';
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
      const COLS = {
        f: () => row('f', x => x.wave === 'noise' ? '–' : fmtF(x.f)),
        tb: () => row(T_(STR.tb), x => `${N(x.tb, x.tb < 1 ? 1 : 0)} ms/${T_(STR.div)}`),
        divT: () => row(`T (${T_(STR.div)})`, x => x.wave === 'noise' ? '–' : N(x.divT, 1)),
        T: () => row('T', x => x.wave === 'noise' ? '–' : `${N(x.T, 2)} ms`),
        fT: () => row('f · T', x => N(x.f * x.T / 1000, 2)),
        a: () => row(T_(STR.a), x => N(x.a, 0)),
        d: () => row('d', x => `${N(x.d, 2)} m`),
        divA: () => row(`û (${T_(STR.div)})`, x => N(x.divA, 1)),
        u: () => row('û', x => `${N(x.u, 1)} mV`),
        L: () => row('L', x => `${x.L} dB`)
      };
      st.cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    const api_ = {
      get state() { return st; },
      FREQS, DS, fmtF, shape,
      mount(stage, controls, a) {
        api = a; build(stage, controls); update(true);
        // the trace drifts very slowly for 'noise' only; tones are triggered (still)
        if (!timer) timer = setInterval(() => { if (st.wave === 'noise') { phase0 += 0.013; draw(); } }, 120);
      },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        st.hideT = !!cfg.hideT;
        if (st.playing && st.locked.includes('sound')) { st.playing = false; audioStop(); }
        if (st.playing && 'wave' in cfg) audioStart(st);
        update(true);
      },
      setF(f) {
        if (locked('f')) return;
        const v = FREQS.reduce((b, x) => Math.abs(Math.log(x / f)) < Math.abs(Math.log(b / f)) ? x : b, FREQS[0]);
        if (v !== st.f) { st.f = v; update(); }
      },
      stepF(k) { if (locked('f')) return; const i = Math.max(0, Math.min(FREQS.length - 1, FREQS.indexOf(st.f) + k)); if (FREQS[i] !== st.f) { st.f = FREQS[i]; update(); } },
      setD(d) { if (locked('d')) return; if (DS.includes(d) && d !== st.d) { st.d = d; update(); } },
      togglePlay() {
        if (locked('sound')) return;
        if (st.playing) { audioStop(); st.playing = false; } else { st.playing = true; compute(); if (!audioStart(st)) st.playing = false; }
        update();
      },
      stop() { if (st.playing) { audioStop(); st.playing = false; update(true); } },
      record() {
        if (locked('record')) return;
        const r = st.res;
        const rec = { f: st.f, tb: st.tb, a: st.a, d: st.d, wave: st.wave, divT: Math.round(r.divT * 10) / 10, T: Math.round(r.T * 100) / 100,
          divA: Math.round(r.divA * 10) / 10, u: Math.round(r.u * 10) / 10, L: r.Lshown };
        const same = x => x.f === rec.f && x.a === rec.a && x.d === rec.d && x.tb === rec.tb && x.wave === rec.wave;
        st.records = st.records.filter(x => !same(x)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    window.addEventListener('pagehide', () => audioStop());
    return api_;
  };
})();
