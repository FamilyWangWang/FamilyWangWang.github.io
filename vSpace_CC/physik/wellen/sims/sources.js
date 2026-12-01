/* Schwingungen & Wellen – where sound comes from and how we hear it (Kl. 5/6).
   mode 'ruler': a steel ruler (0.8 mm thick) is clamped to the table edge and plucked. Overhang l = 5…30 cm.
                 Cantilever: f = 0.654 m²/s / l² → 5 cm 262 Hz, 10 cm 65 Hz, 15 cm 29 Hz, 20 cm 16 Hz, 25 cm 10 Hz,
                 30 cm 7 Hz. Below 20 Hz the vibration can be seen but not heard (infrasound). Amplitude decays (τ 1.5 s).
   mode 'drum' : a drum with rice grains on the skin. Hit lightly / medium / hard (s = 1, 2, 3): skin amplitude
                 0.3 mm · s at 120 Hz, decaying (τ 0.8 s; with a hand on the skin τ 0.05 s). The rice jumps up to
                 h = (2π f A)² / 2g = 2.6 / 10.4 / 23.5 mm. Level at 1 m: L = 62 dB + 20 lg(s).
   mode 'jar'  : an electric bell under a bell jar on a vacuum pump. Pumping: dp/dt = −p / 3 s (down to 0.5 mbar);
                 venting lets the air back in (τ 0.5 s). Level outside (model): L = 70 dB + 20 lg(p / 1000 mbar), but
                 never below 25 dB (room background; a little sound also passes through the base plate).
   mode 'ear'  : a hearing test (audiometer with headphones). A tone of frequency f and level L is heard when L is
                 at least the hearing threshold Tq(f) (x = f / kHz):
                 Tq = 3.64 x^−0.8 − 6.5 e^(−0.6 (x − 3.3)²) + 10⁻⁵ x^5.3 + c · x²  with c = 0 (12 years), 0.15 (40),
                 0.8 (70 years: age-related hearing loss at high frequencies). Values ≥ 85 dB damage the ear over time;
                 about 120 dB hurts.
   This file holds the physics, the controls and the 2D views; sims/sources3d.js renders 3D.

   apply(cfg) keys: mode, l (cm), s (1|2|3), hand (bool), ring (bool), pump (bool), p (mbar), fi (index into FREQS),
                    L (dB), age (12|40|70), modes (allowed list), records, cols, reset,
                    locked (any of 'mode','l','pluck','s','hit','hand','ring','pump','vent','f','L','age','record')
   state: t (s since pluck / hit), env (0…1), seen (keys: 'ruler|<l>' after a pluck, 'drum|<s>' after a hit,
          'drum|stop' when the hand stops a sounding drum, 'jar|vac' when the ringing bell is below 2 mbar,
          'jar|air' when it rings at 1000 mbar, 'ear|<f>|<L>|<age>|<0|1>' for every tone played)
   state.res = { f (Hz), aud (bool), hmax (mm), Ldb (dB), heard (bool), Tq (dB) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 0) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const FREQS = [10, 20, 50, 100, 250, 500, 1000, 2000, 4000, 8000, 12000, 16000, 20000, 25000];
  const KR = 0.654, F_DRUM = 120, G = 9.81, NRICE = 28;

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    ruler:  { de: 'Lineal', zh: '钢尺', en: 'Ruler' },
    drum:   { de: 'Trommel', zh: '鼓', en: 'Drum' },
    jar:    { de: 'Klingel im Vakuum', zh: '真空罩中的电铃', en: 'Bell in a vacuum' },
    ear:    { de: 'Hörtest', zh: '听力测试', en: 'Hearing test' },
    l:      { de: 'Überstand des Lineals', zh: '钢尺伸出桌面的长度', en: 'Ruler overhang' },
    pluck:  { de: '▶ Anzupfen', zh: '▶ 拨动', en: '▶ Pluck' },
    s:      { de: 'Schlagstärke', zh: '敲击力度', en: 'Strength of the hit' },
    s1:     { de: 'leicht', zh: '轻', en: 'light' },
    s2:     { de: 'mittel', zh: '中', en: 'medium' },
    s3:     { de: 'kräftig', zh: '重', en: 'hard' },
    hit:    { de: '▶ Auf die Trommel schlagen', zh: '▶ 敲鼓', en: '▶ Hit the drum' },
    hand:   { de: 'Hand auf das Trommelfell legen', zh: '把手按在鼓面上', en: 'Put a hand on the drum skin' },
    ring:   { de: 'Klingel einschalten', zh: '接通电铃', en: 'Switch the bell on' },
    pumpOn: { de: '▶ Luft abpumpen', zh: '▶ 抽出空气', en: '▶ Pump the air out' },
    pumpOff:{ de: '■ Pumpe aus', zh: '■ 关闭抽气机', en: '■ Pump off' },
    vent:   { de: 'Luft einlassen', zh: '放入空气', en: 'Let air in' },
    f:      { de: 'Frequenz des Tons', zh: '声音的频率', en: 'Frequency of the tone' },
    L:      { de: 'Schallpegel des Tons', zh: '声音的声级', en: 'Sound level of the tone' },
    age:    { de: 'Alter der Testperson', zh: '受试者的年龄', en: 'Age of the listener' },
    ageH:   { de: 'Alter', zh: '年龄', en: 'Age' },
    result: { de: 'Ergebnis', zh: '结果', en: 'Result' },
    years:  { de: 'Jahre', zh: '岁', en: 'years' },
    yes:    { de: 'ja', zh: '是', en: 'yes' },
    no:     { de: 'nein', zh: '否', en: 'no' },
    heard:  { de: 'gehört', zh: '听到了', en: 'heard' },
    notH:   { de: 'nicht gehört', zh: '没听到', en: 'not heard' },
    aud:    { de: 'Ton hörbar', zh: '能听到声音', en: 'Tone audible' },
    infra:  { de: 'unter 20 Hz: Infraschall', zh: '低于 20 Hz：次声波', en: 'below 20 Hz: infrasound' },
    ultra:  { de: 'über 20 kHz: Ultraschall', zh: '高于 20 kHz：超声波', en: 'above 20 kHz: ultrasound' },
    vib:    { de: '# Schwingungen pro Sekunde', zh: '每秒振动 # 次', en: '# vibrations per second' },
    rice:   { de: 'Reiskörner springen bis', zh: '米粒跳起的最大高度', en: 'Rice jumps up to' },
    level:  { de: 'Schallpegelmesser', zh: '声级计', en: 'Sound level meter' },
    press:  { de: 'Luftdruck in der Glocke', zh: '罩内气压', en: 'Air pressure in the jar' },
    quiet:  { de: 'still', zh: '安静', en: 'quiet' },
    thr:    { de: 'Hörschwelle', zh: '听阈', en: 'Threshold of hearing' },
    pain:   { de: 'Schmerzgrenze', zh: '痛阈', en: 'Threshold of pain' },
    danger: { de: 'ab 85 dB: Gehörschäden möglich', zh: '85 dB 以上：可能损伤听力', en: 'from 85 dB: hearing damage possible' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint:   { de: 'Im 3D-Bild kannst du auch direkt klicken: auf das Lineal (anzupfen), die Trommel (schlagen), die Pumpe (ein/aus), die Knöpfe am Hörtestgerät (Frequenz, Pegel).',
              zh: '在 3D 画面中也可以直接点击：钢尺（拨动）、鼓（敲击）、抽气机（开/关）、听力测试仪上的旋钮（频率、声级）。',
              en: 'You can also click in the 3D view: the ruler (pluck), the drum (hit), the pump (on/off), the knobs on the audiometer (frequency, level).' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const fmtF = f => f >= 1000 ? `${N(f / 1000, f % 1000 ? 1 : 0)} kHz` : `${N(f, 0)} Hz`;
  const AGE_C = { 12: 0, 40: 0.15, 70: 0.8 };
  function Tq(f, age) {
    const x = f / 1000;
    return 3.64 * Math.pow(x, -0.8) - 6.5 * Math.exp(-0.6 * (x - 3.3) ** 2) + 1e-5 * Math.pow(x, 5.3) + AGE_C[age] * x * x;
  }
  const rulerF = l => KR / (l / 100) ** 2;

  window.Sims = window.Sims || {};
  window.Sims.sources = function (init) {
    const st = Object.assign({ mode: 'ruler', modes: ['ruler', 'drum', 'jar', 'ear'], l: 20, s: 1, hand: false, ring: false, pump: false, p: 1000,
      fi: 6, L: 40, age: 12, t: 0, env: 0, venting: false, records: [], cols: null, locked: [], seen: [] }, init);
    const rice = [];
    for (let i = 0; i < NRICE; i++) rice.push({ x: (i + 0.5) / NRICE * 2 - 1 + (Math.sin(i * 7.3) * 0.02), h: 0, v: 0 });
    let api, svg, ctl = {}, readout, actBtn, ventBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['ruler', 'drum', 'jar', 'ear'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.l = Controls.slider({ label: () => T_(STR.l), min: 5, max: 30, step: 5, value: st.l, format: v => `${N(v, 0)} cm`, onChange: v => api_.setL(v) });
      ctl.s = Controls.segmented({ label: () => T_(STR.s), options: [1, 2, 3].map(v => ({ value: v, label: () => T_(STR['s' + v]) })), value: st.s, onChange: v => { st.s = v; update(); } });
      ctl.hand = Controls.toggle({ label: () => T_(STR.hand), value: st.hand, onChange: v => api_.setHand(v) });
      ctl.ring = Controls.toggle({ label: () => T_(STR.ring), value: st.ring, onChange: v => api_.setRing(v) });
      ctl.f = Controls.slider({ label: () => T_(STR.f), min: 0, max: FREQS.length - 1, step: 1, value: st.fi, format: v => fmtF(FREQS[v]), onChange: v => api_.setF(FREQS[v]) });
      ctl.L = Controls.slider({ label: () => T_(STR.L), min: 0, max: 120, step: 10, value: st.L, format: v => `${N(v, 0)} dB`, onChange: v => api_.setLevel(v) });
      ctl.age = Controls.segmented({ label: () => T_(STR.age), options: [12, 40, 70].map(v => ({ value: v, label: () => `${v} ${T_(STR.years)}` })), value: st.age, onChange: v => api_.setAge(v) });
      actBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.act() });
      ventBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.vent() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.l.el, ctl.s.el, ctl.hand.el, ctl.ring.el, ctl.f.el, ctl.L.el, ctl.age.el),
        el('div', { class: 'ray-rec' }, actBtn, ventBtn), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    const f = () => FREQS[st.fi];
    function results() {
      const r = {};
      if (st.mode === 'ruler') { r.f = rulerF(st.l); r.aud = r.f >= 20; }
      if (st.mode === 'drum') { const A = 0.3e-3 * st.s; r.f = F_DRUM; r.hmax = (2 * Math.PI * F_DRUM * A) ** 2 / (2 * G) * 1000; r.Ldb = st.env > 0.02 ? 62 + 20 * Math.log10(st.s * st.env) : null; }
      if (st.mode === 'jar') r.Ldb = st.ring ? Math.max(25, 70 + 20 * Math.log10(st.p / 1000)) : 25;
      if (st.mode === 'ear') { r.f = f(); r.Tq = Tq(r.f, st.age); r.heard = st.L >= r.Tq; }
      return r;
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.l = Math.max(5, Math.min(30, Math.round(st.l / 5) * 5));
      if (![1, 2, 3].includes(st.s)) st.s = 1;
      if (![12, 40, 70].includes(st.age)) st.age = 12;
      st.fi = Math.max(0, Math.min(FREQS.length - 1, Math.round(st.fi)));
      st.L = Math.max(0, Math.min(120, Math.round(st.L / 10) * 10));
      st.p = Math.max(0.5, Math.min(1000, st.p));
      st.res = results();
      if (st.mode === 'ear') see(`ear|${f()}|${st.L}|${st.age}|${st.res.heard ? 1 : 0}`);
      if (st.mode === 'jar' && st.ring) { if (st.p < 2) see('jar|vac'); if (st.p > 999) see('jar|air'); }
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      show(ctl.l, m === 'ruler'); show(ctl.s, m === 'drum'); show(ctl.hand, m === 'drum'); show(ctl.ring, m === 'jar');
      show(ctl.f, m === 'ear'); show(ctl.L, m === 'ear'); show(ctl.age, m === 'ear');
      ctl.mode.set(m); ctl.mode.disable(locked('mode'));
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(['ruler', 'drum', 'jar', 'ear'][i]); });
      ctl.l.set(st.l); ctl.l.disable(locked('l'));
      ctl.s.set(st.s); ctl.s.disable(locked('s'));
      ctl.hand.set(st.hand); ctl.hand.disable(locked('hand'));
      ctl.ring.set(st.ring); ctl.ring.disable(locked('ring'));
      ctl.f.set(st.fi); ctl.f.disable(locked('f'));
      ctl.L.set(st.L); ctl.L.disable(locked('L'));
      ctl.age.set(st.age); ctl.age.disable(locked('age'));
      const actKey = m === 'ruler' ? 'pluck' : m === 'drum' ? 'hit' : m === 'jar' ? 'pump' : null;
      actBtn.style.display = actKey ? '' : 'none';
      actBtn.disabled = actKey ? locked(actKey) : true;
      ventBtn.style.display = m === 'jar' ? '' : 'none';
      ventBtn.disabled = locked('vent');
      const recOk = m === 'ruler' || m === 'ear';
      recBtn.disabled = locked('record') || !recOk;
      recBtn.parentNode.style.display = (locked('record') || !recOk) && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    function txt(x, y, s, attrs = {}) {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    }

    function drawRuler(r) {
      const x0 = 150, y0 = 150, sc = 12, Lpx = st.l * sc;
      S('rect', { x: 20, y: y0 + 4, width: x0 - 20, height: 70, fill: '#b98b5a' }, svg);
      S('rect', { x: x0 - 40, y: y0 - 18, width: 34, height: 18, rx: 3, fill: '#4a4f57' }, svg);
      S('rect', { x: 30, y: y0 - 4, width: x0 - 30, height: 8, fill: '#c9ced4', stroke: '#7a8088' }, svg);
      const A = 40 * st.env;
      const shape = u => u * u * (3 - u) / 2;      // static cantilever shape, tip = 1
      const path = sgn => {
        let d = `M ${x0} ${y0}`;
        for (let i = 1; i <= 24; i++) { const u = i / 24; d += ` L ${(x0 + u * Lpx).toFixed(1)} ${(y0 + sgn * A * shape(u)).toFixed(1)}`; }
        return d;
      };
      if (r.f > 12 && st.env > 0.02) {
        let d = path(1);
        for (let i = 24; i >= 0; i--) { const u = i / 24; d += ` L ${(x0 + u * Lpx).toFixed(1)} ${(y0 - A * shape(u)).toFixed(1)}`; }
        S('path', { d: d + ' Z', fill: 'rgba(160,170,180,0.45)', stroke: 'none' }, svg);
        S('path', { d: path(0), stroke: '#8d949c', 'stroke-width': 4, fill: 'none' }, svg);
      } else {
        S('path', { d: path(Math.cos(2 * Math.PI * r.f * st.t)), stroke: '#8d949c', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, svg);
      }
      txt(x0 + Lpx / 2, y0 + 104, `${T_(STR.l)}: ${N(st.l, 0)} cm`);
      S('line', { x1: x0, y1: y0 + 75, x2: x0 + Lpx, y2: y0 + 75, stroke: 'var(--muted)', 'stroke-width': 1.2 }, svg);
      txt(520, 40, `f = ${N(r.f, 0)} Hz`, { class: 'ray-medium' });
      txt(520, 74, `${T_(STR.aud)}: ${T_(r.aud ? STR.yes : STR.no)}`);
      if (!r.aud) txt(520, 108, T_(STR.infra));
    }

    function drawDrum(r) {
      const cx = 320, top = 150, w = 300;
      S('rect', { x: cx - w / 2, y: top, width: w, height: 90, fill: '#b03a2e', rx: 6 }, svg);
      for (let i = 0; i < 6; i++) S('line', { x1: cx - w / 2 + 25 + i * 50, y1: top, x2: cx - w / 2 + 50 + i * 50, y2: top + 90, stroke: '#e8d9b0', 'stroke-width': 2 }, svg);
      const A = 6 * st.s * st.env * Math.sin(2 * Math.PI * 7 * st.t);
      S('path', { d: `M ${cx - w / 2} ${top} Q ${cx} ${top + A * 2} ${cx + w / 2} ${top}`, stroke: '#f3ead2', 'stroke-width': 5, fill: 'none' }, svg);
      rice.forEach(g => {
        const x = cx + g.x * (w / 2 - 14);
        const y = top - 4 - g.h * 1000 * 4;
        S('ellipse', { cx: x, cy: y, rx: 4, ry: 2.2, fill: '#f7f3e8', stroke: '#9a8f78', 'stroke-width': 0.8 }, svg);
      });
      if (st.hand) S('ellipse', { cx: cx + 90, cy: top - 12, rx: 40, ry: 14, fill: '#e7b99a', stroke: '#b9876a' }, svg);
      txt(cx, 30, `${T_(STR.rice)} ≈ ${N(r.hmax, 1)} mm`);
      txt(cx, 64, `${T_(STR.level)}: ${r.Ldb == null ? T_(STR.quiet) : N(r.Ldb, 0) + ' dB'}`);
      S('line', { x1: 40, y1: top, x2: 40, y2: top - 100, stroke: 'var(--muted)' }, svg);
      for (let mm = 0; mm <= 25; mm += 5) { S('line', { x1: 36, y1: top - 4 - mm * 4, x2: 44, y2: top - 4 - mm * 4, stroke: 'var(--muted)' }, svg); if (mm % 10 === 0) txt(50, top - mm * 4, `${mm}`, { 'text-anchor': 'start' }); }
      txt(40, top - 112, 'mm');
    }

    function drawJar(r) {
      const cx = 250, base = 230;
      S('rect', { x: cx - 130, y: base, width: 260, height: 16, fill: '#4a4f57', rx: 3 }, svg);
      S('path', { d: `M ${cx - 110} ${base} L ${cx - 110} ${base - 120} Q ${cx - 110} ${base - 190} ${cx} ${base - 190} Q ${cx + 110} ${base - 190} ${cx + 110} ${base - 120} L ${cx + 110} ${base} Z`, fill: `rgba(170,210,240,${0.12 + 0.25 * st.p / 1000})`, stroke: '#8fb6d6', 'stroke-width': 3 }, svg);
      S('line', { x1: cx, y1: base, x2: cx, y2: base - 70, stroke: '#7a8088', 'stroke-width': 4 }, svg);
      S('path', { d: `M ${cx - 34} ${base - 70} Q ${cx - 34} ${base - 120} ${cx} ${base - 120} Q ${cx + 34} ${base - 120} ${cx + 34} ${base - 70} Z`, fill: '#d4a63c', stroke: '#9c7a24' }, svg);
      const hit = st.ring ? Math.sin(st.t * 2 * Math.PI * 12) : 0;
      S('circle', { cx: cx + 44 + 6 * hit, cy: base - 90, r: 7, fill: '#555' }, svg);
      if (st.ring) {
        const a = Math.max(0, (r.Ldb - 25) / 45);
        for (let i = 1; i <= 3; i++) S('path', { d: `M ${cx + 130 + i * 22} ${base - 140} Q ${cx + 150 + i * 22} ${base - 100} ${cx + 130 + i * 22} ${base - 60}`, stroke: '#1f5fd6', 'stroke-width': 3, fill: 'none', opacity: (a * (1 - (i - 1) * 0.25)).toFixed(2) }, svg);
      }
      txt(530, 60, `${T_(STR.press)}:`);
      txt(530, 94, `p = ${N(st.p, st.p < 10 ? 1 : 0)} mbar`, { class: 'ray-medium' });
      txt(530, 140, `${T_(STR.level)}:`);
      txt(530, 174, st.ring ? `L = ${N(r.Ldb, 0)} dB` : `L = 25 dB (${T_(STR.quiet)})`, { class: 'ray-medium' });
    }

    function drawEar(r) {
      const x0 = 70, y0 = 20, w = 540, h = 210, lf0 = Math.log10(10), lf1 = Math.log10(30000);
      const X = fr => x0 + (Math.log10(fr) - lf0) / (lf1 - lf0) * w, Y = L => y0 + h - L / 130 * h;
      S('rect', { x: x0, y: Y(130), width: w, height: Y(85) - Y(130), fill: 'rgba(230,126,34,0.13)' }, svg);
      S('rect', { x: x0, y: y0, width: w, height: h, fill: 'none', stroke: 'var(--line)' }, svg);
      [10, 100, 1000, 10000].forEach(fr => { S('line', { x1: X(fr), y1: y0, x2: X(fr), y2: y0 + h, stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(X(fr), y0 + h + 18, fmtF(fr)); });
      [20, 20000].forEach(fr => S('line', { x1: X(fr), y1: y0, x2: X(fr), y2: y0 + h, stroke: '#7d8a99', 'stroke-dasharray': '4 4' }, svg));
      for (let L = 20; L <= 120; L += 20) { S('line', { x1: x0, y1: Y(L), x2: x0 + w, y2: Y(L), stroke: 'var(--line)', 'stroke-width': 0.6 }, svg); txt(x0 - 6, Y(L) + 5, N(L, 0), { 'text-anchor': 'end' }); }
      txt(x0 - 6, y0 - 4, 'dB', { 'text-anchor': 'end' });
      S('line', { x1: x0, y1: Y(120), x2: x0 + w, y2: Y(120), stroke: '#c0392b', 'stroke-width': 1.6 }, svg);
      txt(X(1000), Y(120) - 6, T_(STR.pain), { fill: '#c0392b' });
      txt(X(1000), Y(85) - 8, T_(STR.danger), { fill: '#b9651a' });
      [12, 40, 70].forEach(a => {
        let d = '', on = false;
        for (let i = 0; i <= 200; i++) {
          const fr = Math.pow(10, lf0 + (lf1 - lf0) * i / 200), L = Tq(fr, a);
          if (L > 130) { on = false; continue; }
          d += `${on ? 'L' : 'M'} ${X(fr).toFixed(1)} ${Y(Math.max(-5, L)).toFixed(1)} `; on = true;
        }
        S('path', { d, fill: 'none', stroke: a === st.age ? '#1f5fd6' : '#9aa7b5', 'stroke-width': a === st.age ? 2.6 : 1, 'stroke-dasharray': a === st.age ? '' : '3 3' }, svg);
      });
      txt(X(150), Y(Tq(150, st.age) + 16), `${T_(STR.thr)} (${st.age} ${T_(STR.years)})`, { fill: '#1f5fd6', 'text-anchor': 'start' });
      S('circle', { cx: X(r.f), cy: Y(st.L), r: 8, fill: r.heard ? '#27ae60' : '#c0392b', stroke: '#fff', 'stroke-width': 2 }, svg);
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      if (st.mode === 'ruler') drawRuler(r);
      if (st.mode === 'drum') drawDrum(r);
      if (st.mode === 'jar') drawJar(r);
      if (st.mode === 'ear') drawEar(r);
      let s = '';
      if (st.mode === 'ruler') s = `l = ${N(st.l, 0)} cm  ·  f = ${N(r.f, 0)} Hz (${T_(STR.vib).replace('#', N(r.f, 0))})  ·  ${T_(STR.aud)}: ${T_(r.aud ? STR.yes : STR.no)}`;
      if (st.mode === 'drum') s = `${T_(STR.s)}: ${T_(STR['s' + st.s])}  ·  ${T_(STR.rice)} ≈ ${N(r.hmax, 1)} mm  ·  L = ${r.Ldb == null ? T_(STR.quiet) : N(r.Ldb, 0) + ' dB'}`;
      if (st.mode === 'jar') s = `p = ${N(st.p, st.p < 10 ? 1 : 0)} mbar  ·  L = ${N(r.Ldb, 0)} dB`;
      if (st.mode === 'ear') s = `f = ${fmtF(r.f)}  ·  L = ${N(st.L, 0)} dB  ·  ${st.age} ${T_(STR.years)}  →  ${T_(r.heard ? STR.heard : STR.notH)}`
        + (r.f < 20 ? `  (${T_(STR.infra)})` : r.f > 20000 ? `  (${T_(STR.ultra)})` : '');
      readout.textContent = s;
      actBtn.textContent = st.mode === 'ruler' ? T_(STR.pluck) : st.mode === 'drum' ? T_(STR.hit) : T_(st.pump ? STR.pumpOff : STR.pumpOn);
      ventBtn.textContent = T_(STR.vent);
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', s);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        l: () => row('l', x => `${N(x.l, 0)} cm`),
        rf: () => row('f', x => `${N(rulerF(x.l), 0)} Hz`),
        aud: () => row(T_(STR.aud), x => T_(rulerF(x.l) >= 20 ? STR.yes : STR.no)),
        f: () => row('f', x => fmtF(x.f)),
        L: () => row('L', x => `${N(x.L, 0)} dB`),
        age: () => row(T_(STR.ageH), x => `${x.age}`),
        heard: () => row(T_(STR.result), x => T_(x.heard ? STR.heard : STR.notH))
      };
      const cols = st.cols || (st.mode === 'ruler' ? ['l', 'rf', 'aud'] : ['f', 'L', 'age', 'heard']);
      cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function advance(dt) {
      st.t = Math.round((st.t + dt) * 1e6) / 1e6;
      if (st.mode === 'ruler') st.env *= Math.exp(-dt / 1.5);
      if (st.mode === 'drum') {
        const tau = st.hand ? 0.05 : 0.8;
        const before = st.env;
        st.env *= Math.exp(-dt / tau);
        if (st.env < 0.01) st.env = 0;
        if (before > 0 && st.env === 0 && st.hand) see('drum|stop');
        const vm = 2 * Math.PI * F_DRUM * 0.3e-3 * st.s * st.env;
        rice.forEach((g, i) => {
          if (g.h <= 0 && g.v <= 0) { g.h = 0; g.v = vm > 0.03 ? vm * (0.55 + 0.45 * Math.abs(Math.sin(i * 12.9898 + st.t * 3))) : 0; }
          g.h += g.v * dt - G * dt * dt / 2; g.v -= G * dt;
          if (g.h < 0) { g.h = 0; g.v = 0; }
        });
      }
      if (st.mode === 'jar') {
        if (st.venting) { st.p = 1000 - (1000 - st.p) * Math.exp(-dt / 0.5); if (st.p > 999.5) { st.p = 1000; st.venting = false; } }
        else if (st.pump) st.p = Math.max(0.5, st.p * Math.exp(-dt / 3));
      }
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      const busy = st.env > 0 || (st.mode === 'drum' && rice.some(g => g.h > 0)) || (st.mode === 'jar' && (st.pump || st.venting || st.ring));
      if (!busy) return;
      const n = Math.max(1, Math.ceil(dt / 0.005));
      for (let i = 0; i < n; i++) advance(dt / n);
      st.res = results();
      if (st.mode === 'jar' && st.ring) { if (st.p < 2) see('jar|vac'); if (st.p > 999) see('jar|air'); }
      draw();
      if (now - lastNotify > 300 && api) { lastNotify = now; api.changed(); }
    }

    function quiet() { st.env = 0; st.t = 0; rice.forEach(g => { g.h = 0; g.v = 0; }); }

    const api_ = {
      get state() { return st; },
      rice,
      Tq, rulerF, FREQS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        if ('mode' in cfg && cfg.mode !== st.mode) quiet();
        Object.assign(st, cfg);
        if (cfg.reset) { quiet(); st.pump = false; st.venting = false; st.p = 1000; st.hand = false; st.ring = false; st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (cfg.seen) st.seen = cfg.seen.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { quiet(); st.mode = m; st.records = []; } update(); },
      setL(l) { if (locked('l')) return; const v = Math.max(5, Math.min(30, Math.round(l / 5) * 5)); if (v !== st.l) { st.l = v; quiet(); } update(); },
      pluck() { if (locked('pluck') || st.mode !== 'ruler') return; st.t = 0; st.env = 1; lastT = performance.now(); see(`ruler|${st.l}`); update(); },
      hit() { if (locked('hit') || st.mode !== 'drum') return; st.t = 0; st.env = 1; lastT = performance.now(); see(`drum|${st.s}`); update(); },
      setHand(v) { if (locked('hand')) return; st.hand = !!v; update(); },
      setRing(v) { if (locked('ring')) return; st.ring = !!v; lastT = performance.now(); update(); },
      togglePump() { if (locked('pump') || st.mode !== 'jar') return; st.pump = !st.pump; if (st.pump) st.venting = false; lastT = performance.now(); update(); },
      vent() { if (locked('vent') || st.mode !== 'jar') return; st.pump = false; st.venting = true; lastT = performance.now(); update(); },
      act() { if (st.mode === 'ruler') api_.pluck(); else if (st.mode === 'drum') api_.hit(); else if (st.mode === 'jar') api_.togglePump(); },
      setF(fr) { if (locked('f')) return; const i = FREQS.indexOf(fr); if (i >= 0) st.fi = i; update(); },
      setLevel(L) { if (locked('L')) return; st.L = L; update(); },
      setAge(a) { if (locked('age')) return; st.age = a; update(); },
      /** testing aid: run s seconds of lab time at once */
      runFor(s) { const n = Math.ceil(s / 0.005); for (let i = 0; i < n; i++) advance(s / n); update(); },
      record() {
        if (locked('record')) return;
        let rec;
        if (st.mode === 'ruler') { rec = { mode: 'ruler', l: st.l }; st.records = st.records.filter(x => x.l !== rec.l); }
        else if (st.mode === 'ear') { rec = { mode: 'ear', f: f(), L: st.L, age: st.age, heard: st.res.heard }; st.records = st.records.filter(x => !(x.f === rec.f && x.L === rec.L && x.age === rec.age)); }
        else return;
        st.records = st.records.concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
