/* Elektrik – electromagnetic induction, generator and transformer.
   mode 'magnet': a coil (N = 300 / 600 / 1200 turns, no iron) is wired to a centre-zero millivoltmeter. A bar magnet
                  lies on the coil axis, start x = −25 cm (centre of the coil at x = 0). Flux through the coil:
                  Φ(x) = pol · Φ₀ · (1 + x²/a²)^−1.5 with Φ₀ = 1 µWb, a = 4 cm, pol = +1 (N pole towards the coil) or −1.
                  Induced voltage U = −N · dΦ/dt. "Push in" / "pull out" move the magnet at v = 0.25 or 0.5 m/s;
                  the peak is |U|max = N · Φ₀ · 0.8586/a · v → 600 turns: 3.22 mV (slow), 6.44 mV (fast).
                  The voltage–time area is always N·Φ₀ (0.6 mV·s for 600 turns), whatever the speed.
   mode 'gen'   : a coil (N = 200 / 400 turns, A = 16 cm²) turns at f = 1, 2 or 4 Hz in a uniform field B = 0.1 T.
                  U = Û sin(2πft) with Û = N·B·A·2πf (200 turns, 1 Hz: 0.201 V). With a commutator (split ring)
                  instead of slip rings: U = Û |sin(2πft)| (pulsating direct voltage).
   mode 'trafo' : iron core (U core + yoke) with primary N₁ and secondary N₂ (300 / 600 / 1200), U₁ = 6 V. AC with the
                  yoke on: U₂ = U₁ · N₂/N₁ (ideal); without the yoke only 35 % of that. DC: U₂ = 0 (only a short pulse
                  when switching, not modelled). Load R = 10 Ω: I₂ = U₂/R; I₁ = P₂ / (U₁ · η) with η = 1 (yoke) or 0.5.
   mode 'motor' : the generator rotor as a DC motor: supply U = 2 / 4 / 6 V (polarity reversible), R = 2 Ω,
                  k = N·B·A = 0.032 V·s. J θ'' = k·I·c(θ) − b θ', back voltage k θ' c(θ), with c = cos θ (slip rings)
                  or |cos θ| (commutator: the current is reversed every half turn). J = 5·10⁻⁴, b = 3.24·10⁻³.
                  With slip rings the coil swings into the position across the field and stops; with the commutator it
                  runs, faster at higher voltage.
   mode 'lorentz': current balance – a straight conductor (l = 2 / 4 / 8 cm) between n = 1, 2, 3 pairs of magnets
                  (B = 0.05 T per pair), current I = 0…5 A; force sensor F = I · l · B (8 mN at 2 A, 4 cm, 0.1 T).
                  Reversing the current or turning the magnets round reverses the force (up / down).
   This file holds the physics, the controls and the 2D views; sims/induction3d.js renders 3D.

   apply(cfg) keys: mode, modes, N, v ('slow'|'fast'), pol (1|−1), Ng (200|400), f (1|2|4), comm (bool), run (bool),
                    N1, N2, src ('ac'|'dc'), yoke (bool), load (bool), records, cols, reset,
                    locked (any of 'mode','N','v','flip','move','Ng','f','comm','run','N1','N2','src','yoke','load','record')
   state: x (m, magnet), U (mV in 'magnet', V in 'gen'), peak (signed mV of the last motion), seen (keys
          'in|<pol>|<v>|<N>', 'out|<pol>', 'rest' (magnet inside and still ≥ 1 s), 'gen|<Ng>|<f>|<rings|comm>',
          'tr|<src>|<N1>|<N2>|<yoke>|<load>')
   state.res = { Uhat (V, gen), U2, I1, I2 (trafo) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const PHI0 = 1e-6, A_ = 0.04, X0 = -0.25, VS = { slow: 0.25, fast: 0.5 }, BG = 0.1, AG = 16e-4, U1 = 6, RL = 10;

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    magnet: { de: 'Magnet und Spule', zh: '磁铁和线圈', en: 'Magnet and coil' },
    gen:    { de: 'Generator', zh: '发电机', en: 'Generator' },
    trafo:  { de: 'Transformator', zh: '变压器', en: 'Transformer' },
    motor:  { de: 'Elektromotor', zh: '电动机', en: 'Electric motor' },
    lorentz:{ de: 'Stromwaage', zh: '电流天平', en: 'Current balance' },
    Um:     { de: 'Spannung der Quelle', zh: '电源电压', en: 'Supply voltage' },
    swapU:  { de: 'Pole der Quelle tauschen', zh: '对调电源正负极', en: 'Swap the supply terminals' },
    motorOn:{ de: '▶ Strom einschalten', zh: '▶ 接通电流', en: '▶ Switch the current on' },
    motorOff:{ de: '■ Strom aus', zh: '■ 断开电流', en: '■ Switch the current off' },
    rot:    { de: 'Drehfrequenz', zh: '转速', en: 'Rotation frequency' },
    cw:     { de: 'im Uhrzeigersinn', zh: '顺时针', en: 'clockwise' },
    ccw:    { de: 'gegen den Uhrzeigersinn', zh: '逆时针', en: 'anticlockwise' },
    still:  { de: 'steht still', zh: '静止', en: 'at rest' },
    rings:  { de: 'Schleifringe', zh: '滑环', en: 'slip rings' },
    commS:  { de: 'Kommutator', zh: '换向器', en: 'commutator' },
    Ia:     { de: 'Stromstärke I', zh: '电流 I', en: 'Current I' },
    l:      { de: 'Leiterlänge im Feld l', zh: '磁场中导体的长度 l', en: 'Conductor length in the field l' },
    nm:     { de: 'Magnetpaare (je 0,05 T)', zh: '磁铁对数（每对 0.05 T）', en: 'Magnet pairs (0.05 T each)' },
    swapI:  { de: 'Stromrichtung umkehren', zh: '改变电流方向', en: 'Reverse the current' },
    swapB:  { de: 'Magnete umdrehen', zh: '把磁铁调头', en: 'Turn the magnets round' },
    up:     { de: 'nach oben', zh: '向上', en: 'upwards' },
    down:   { de: 'nach unten', zh: '向下', en: 'downwards' },
    needM:  { de: 'Erst den Motor 2 s laufen lassen.', zh: '请先让电动机转 2 秒。', en: 'Let the motor run for 2 s first.' },
    N:      { de: 'Windungen der Spule', zh: '线圈匝数', en: 'Turns of the coil' },
    v:      { de: 'Geschwindigkeit', zh: '速度', en: 'Speed' },
    slow:   { de: 'langsam (0,25 m/s)', zh: '慢（0.25 m/s）', en: 'slow (0.25 m/s)' },
    fast:   { de: 'schnell (0,5 m/s)', zh: '快（0.5 m/s）', en: 'fast (0.5 m/s)' },
    pushIn: { de: '▶ Magnet hineinschieben', zh: '▶ 把磁铁插进去', en: '▶ Push the magnet in' },
    pullOut:{ de: '◀ Magnet herausziehen', zh: '◀ 把磁铁拔出来', en: '◀ Pull the magnet out' },
    flip:   { de: 'Magnet umdrehen', zh: '把磁铁调头', en: 'Turn the magnet round' },
    poleN:  { de: 'Nordpol zur Spule', zh: 'N 极朝向线圈', en: 'north pole towards the coil' },
    poleS:  { de: 'Südpol zur Spule', zh: 'S 极朝向线圈', en: 'south pole towards the coil' },
    meter:  { de: 'Spannungsmesser', zh: '电压表', en: 'Voltmeter' },
    peak:   { de: 'größter Ausschlag', zh: '最大偏转', en: 'largest reading' },
    f:      { de: 'Drehfrequenz', zh: '转动频率', en: 'Rotation frequency' },
    comm:   { de: 'Kommutator statt Schleifringen', zh: '用换向器代替滑环', en: 'Commutator instead of slip rings' },
    start:  { de: '▶ Kurbel drehen', zh: '▶ 转动手柄', en: '▶ Turn the crank' },
    stop:   { de: '■ Anhalten', zh: '■ 停下', en: '■ Stop' },
    scope:  { de: 'Oszilloskop: U über t', zh: '示波器：U 随 t 变化', en: 'Oscilloscope: U against t' },
    N1:     { de: 'Primärspule N₁', zh: '原线圈 N₁', en: 'Primary coil N₁' },
    N2:     { de: 'Sekundärspule N₂', zh: '副线圈 N₂', en: 'Secondary coil N₂' },
    src:    { de: 'Eingangsspannung 6 V', zh: '输入电压 6 V', en: 'Input voltage 6 V' },
    ac:     { de: 'Wechselspannung', zh: '交流电压', en: 'alternating' },
    dc:     { de: 'Gleichspannung', zh: '直流电压', en: 'direct' },
    yoke:   { de: 'Joch aufgelegt (geschlossener Eisenkern)', zh: '装上铁轭（闭合铁芯）', en: 'Yoke on (closed iron core)' },
    load:   { de: 'Lampe (10 Ω) anschließen', zh: '接上灯泡（10 Ω）', en: 'Connect a lamp (10 Ω)' },
    prim:   { de: 'Primärseite', zh: '原线圈一侧', en: 'Primary side' },
    sec:    { de: 'Sekundärseite', zh: '副线圈一侧', en: 'Secondary side' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needP:  { de: 'Erst den Magneten mit einem Knopf bewegen.', zh: '请先用按钮移动磁铁。', en: 'Move the magnet with a button first.' },
    needR:  { de: 'Erst die Kurbel drehen.', zh: '请先转动手柄。', en: 'Turn the crank first.' },
    hint:   { de: 'Im 3D-Bild: Magnet ziehen (oder Knöpfe) · Kurbel anklicken: drehen / anhalten · Joch anklicken: auflegen / abnehmen.',
              zh: '在 3D 画面中：拖动磁铁（或用按钮）· 点击手柄：转动 / 停下 · 点击铁轭：装上 / 取下。',
              en: 'In the 3D view: drag the magnet (or use the buttons) · click the crank: turn / stop · click the yoke: put on / take off.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const fx = x => Math.pow(1 + (x / A_) ** 2, -1.5);
  const dfx = x => -3 * x / (A_ * A_) * Math.pow(1 + (x / A_) ** 2, -2.5);

  window.Sims = window.Sims || {};
  window.Sims.induction = function (init) {
    const st = Object.assign({ mode: 'magnet', modes: ['magnet', 'gen', 'trafo', 'motor', 'lorentz'], N: 600, v: 'fast', pol: 1, x: X0, target: X0,
      Ng: 200, f: 1, comm: false, run: false, th: 0, N1: 600, N2: 300, src: 'ac', yoke: true, load: false,
      U: 0, peak: 0, tStill: 0, t: 0, Um: 6, upol: 1, om: 0, fRot: 0, tRun: 0,
      Ia: 2, l: 4, nm: 2, idir: 1, bdir: 1, records: [], cols: null, locked: [], seen: [] }, init);
    let api, svg, ctl = {}, readout, swapUBtn, swapIBtn, swapBBtn, inBtn, outBtn, flipBtn, runBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    let trace = [], dragV = null, gtrace = [];
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['magnet', 'gen', 'trafo', 'motor', 'lorentz'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.N = Controls.segmented({ label: () => T_(STR.N), options: [300, 600, 1200].map(v => ({ value: v, label: () => String(v) })), value: st.N, onChange: v => { st.N = v; update(); } });
      ctl.v = Controls.segmented({ label: () => T_(STR.v), options: ['slow', 'fast'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.v, onChange: v => { st.v = v; update(); } });
      ctl.Ng = Controls.segmented({ label: () => T_(STR.N), options: [200, 400].map(v => ({ value: v, label: () => String(v) })), value: st.Ng, onChange: v => { st.Ng = v; gtrace = []; update(); } });
      ctl.f = Controls.segmented({ label: () => T_(STR.f), options: [1, 2, 4].map(v => ({ value: v, label: () => `${v} Hz` })), value: st.f, onChange: v => { st.f = v; gtrace = []; update(); } });
      ctl.comm = Controls.toggle({ label: () => T_(STR.comm), value: st.comm, onChange: v => { st.comm = !!v; gtrace = []; update(); } });
      ctl.N1 = Controls.segmented({ label: () => T_(STR.N1), options: [300, 600, 1200].map(v => ({ value: v, label: () => String(v) })), value: st.N1, onChange: v => { st.N1 = v; update(); } });
      ctl.N2 = Controls.segmented({ label: () => T_(STR.N2), options: [300, 600, 1200].map(v => ({ value: v, label: () => String(v) })), value: st.N2, onChange: v => { st.N2 = v; update(); } });
      ctl.src = Controls.segmented({ label: () => T_(STR.src), options: ['ac', 'dc'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.src, onChange: v => { st.src = v; update(); } });
      ctl.yoke = Controls.toggle({ label: () => T_(STR.yoke), value: st.yoke, onChange: v => api_.setYoke(v) });
      ctl.load = Controls.toggle({ label: () => T_(STR.load), value: st.load, onChange: v => { st.load = !!v; update(); } });
      ctl.Um = Controls.segmented({ label: () => T_(STR.Um), options: [2, 4, 6].map(v => ({ value: v, label: () => `${v} V` })), value: st.Um, onChange: v => { st.Um = v; st.tRun = st.t; update(); } });
      ctl.Ia = Controls.segmented({ label: () => T_(STR.Ia), options: [1, 2, 3, 4, 5].map(v => ({ value: v, label: () => `${v} A` })), value: st.Ia, onChange: v => { st.Ia = v; update(); } });
      ctl.l = Controls.segmented({ label: () => T_(STR.l), options: [2, 4, 8].map(v => ({ value: v, label: () => `${v} cm` })), value: st.l, onChange: v => { st.l = v; update(); } });
      ctl.nm = Controls.segmented({ label: () => T_(STR.nm), options: [1, 2, 3].map(v => ({ value: v, label: () => String(v) })), value: st.nm, onChange: v => { st.nm = v; update(); } });
      swapUBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.swapU() });
      swapIBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.swapI() });
      swapBBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.swapB() });
      inBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.push() });
      outBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.pull() });
      flipBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => api_.flip() });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggleRun() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.N.el, ctl.v.el, ctl.Ng.el, ctl.f.el, ctl.comm.el, ctl.N1.el, ctl.N2.el, ctl.src.el, ctl.yoke.el, ctl.load.el, ctl.Um.el, ctl.Ia.el, ctl.l.el, ctl.nm.el),
        el('div', { class: 'ray-rec' }, inBtn, outBtn, flipBtn, runBtn, swapUBtn, swapIBtn, swapBBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function results() {
      const r = {};
      r.Uhat = st.Ng * BG * AG * 2 * Math.PI * st.f;
      const ideal = U1 * st.N2 / st.N1;
      r.U2 = st.src === 'ac' ? ideal * (st.yoke ? 1 : 0.35) : 0;
      r.I2 = st.load ? r.U2 / RL : 0;
      r.I1 = st.load ? r.U2 * r.I2 / (U1 * (st.yoke ? 1 : 0.5)) : 0;
      r.B = 0.05 * st.nm;
      r.F = st.Ia * st.l / 100 * r.B * st.idir * st.bdir * 1000;   // mN, + = up
      return r;
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.res = results();
      const m = st.mode;
      if (m === 'trafo') see(`tr|${st.src}|${st.N1}|${st.N2}|${st.yoke ? 1 : 0}|${st.load ? 1 : 0}`);
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(['magnet', 'gen', 'trafo', 'motor', 'lorentz'][i]); });
      show(ctl.N, m === 'magnet'); show(ctl.v, m === 'magnet');
      show(ctl.Ng, m === 'gen'); show(ctl.f, m === 'gen'); show(ctl.comm, m === 'gen' || m === 'motor');
      show(ctl.Um, m === 'motor'); ['Ia', 'l', 'nm'].forEach(k => show(ctl[k], m === 'lorentz'));
      ['N1', 'N2', 'src', 'yoke', 'load'].forEach(k => show(ctl[k], m === 'trafo'));
      ctl.mode.set(m); ctl.mode.disable(locked('mode'));
      ['N', 'v', 'Ng', 'f', 'comm', 'N1', 'N2', 'src', 'yoke', 'load', 'Um', 'Ia', 'l', 'nm'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      inBtn.style.display = outBtn.style.display = flipBtn.style.display = m === 'magnet' ? '' : 'none';
      inBtn.disabled = locked('move') || st.x > -0.1; outBtn.disabled = locked('move') || st.x < X0 + 0.1;
      flipBtn.disabled = locked('flip') || Math.abs(st.x - X0) > 1e-6;
      runBtn.style.display = m === 'gen' || m === 'motor' ? '' : 'none';
      runBtn.disabled = locked('run');
      swapUBtn.style.display = m === 'motor' ? '' : 'none'; swapUBtn.disabled = locked('swapU');
      swapIBtn.style.display = swapBBtn.style.display = m === 'lorentz' ? '' : 'none';
      swapIBtn.disabled = locked('swapI'); swapBBtn.disabled = locked('swapB');
      if (m === 'lorentz' && st.Ia > 0) see(`lz|${st.idir}|${st.bdir}`);
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    function txt(x, y, s, attrs = {}) {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    }

    function dial(cx, cy, R, val, max, unit, label) {
      S('path', { d: `M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`, fill: '#f7f5ef', stroke: '#555', 'stroke-width': 2 }, svg);
      for (let i = -5; i <= 5; i++) {
        const a = Math.PI / 2 - i / 5 * 0.9 * Math.PI / 2;
        S('line', { x1: cx + Math.cos(a) * R * 0.86, y1: cy - Math.sin(a) * R * 0.86, x2: cx + Math.cos(a) * R * (i % 5 === 0 ? 0.68 : 0.76), y2: cy - Math.sin(a) * R * (i % 5 === 0 ? 0.68 : 0.76), stroke: '#333', 'stroke-width': 1.5 }, svg);
      }
      const v = Math.max(-1.08, Math.min(1.08, val / max));
      const a = Math.PI / 2 - v * 0.9 * Math.PI / 2;
      S('line', { x1: cx, y1: cy, x2: cx + Math.cos(a) * R * 0.92, y2: cy - Math.sin(a) * R * 0.92, stroke: '#c0392b', 'stroke-width': 3 }, svg);
      txt(cx - R * 0.7, cy - 6, `−${max}`, { class: 'ray-small', 'text-anchor': 'start' });
      txt(cx + R * 0.7, cy - 6, `${max}`, { class: 'ray-small', 'text-anchor': 'end' });
      txt(cx, cy + 22, label);
    }

    function drawMagnet() {
      const cx = 260, cy = 110, sc = 500;   // 1 m = 500 px; x = position of the facing pole
      // coil
      for (let i = 0; i < 14; i++) S('ellipse', { cx: cx - 52 + i * 8, cy, rx: 4, ry: 34, fill: 'none', stroke: '#b5651d', 'stroke-width': 3 }, svg);
      S('line', { x1: cx + 56, y1: cy + 30, x2: 470, y2: 200, stroke: '#555', 'stroke-width': 2 }, svg);
      S('line', { x1: cx - 56, y1: cy + 30, x2: 470, y2: 215, stroke: '#555', 'stroke-width': 2 }, svg);
      // magnet (60 mm long, the facing pole at its right end)
      const mx = cx + st.x * sc, L = 120;
      const facing = st.pol > 0 ? ['#c0392b', 'N'] : ['#27ae60', 'S'], back = st.pol > 0 ? ['#27ae60', 'S'] : ['#c0392b', 'N'];
      S('rect', { x: mx - L, y: cy - 12, width: L / 2, height: 24, fill: back[0] }, svg);
      S('rect', { x: mx - L / 2, y: cy - 12, width: L / 2, height: 24, fill: facing[0] }, svg);
      txt(mx - L * 0.75, cy + 6, back[1], { fill: '#fff', 'font-weight': 700 });
      txt(mx - L * 0.25, cy + 6, facing[1], { fill: '#fff', 'font-weight': 700 });
      dial(530, 150, 90, st.U, 15, 'mV', `${T_(STR.meter)}: ${N_(st.U, 1)} mV`);
      // small U–t trace
      if (trace.length > 1) {
        const x0 = 30, y0 = 240, w = 330, h = 30, t1 = trace[trace.length - 1][0];
        S('line', { x1: x0, y1: y0, x2: x0 + w, y2: y0, stroke: 'var(--line)' }, svg);
        S('polyline', { points: trace.map(([t, u]) => `${(x0 + w - (t1 - t) / 3 * w).toFixed(1)},${(y0 - u / 14 * h).toFixed(1)}`).join(' '), fill: 'none', stroke: '#1f5fd6', 'stroke-width': 2 }, svg);
        txt(x0 + w + 6, y0 + 5, 'U(t)', { 'text-anchor': 'start' });
      }
    }

    function drawGen(r) {
      const x0 = 40, y0 = 40, w = 560, h = 190, Tw = 2, Umax = r.Uhat > 1 ? 2 : 1;
      txt(x0 + w / 2, 22, T_(STR.scope));
      S('rect', { x: x0, y: y0, width: w, height: h, fill: '#10202a', stroke: 'var(--line)' }, svg);
      for (let i = 1; i < 8; i++) S('line', { x1: x0 + i * w / 8, y1: y0, x2: x0 + i * w / 8, y2: y0 + h, stroke: '#28404d', 'stroke-width': 0.8 }, svg);
      for (let i = 1; i < 4; i++) S('line', { x1: x0, y1: y0 + i * h / 4, x2: x0 + w, y2: y0 + i * h / 4, stroke: i === 2 ? '#4a6878' : '#28404d', 'stroke-width': 0.8 }, svg);
      const Y = u => y0 + h / 2 - u / Umax * h / 2;
      if (gtrace.length > 1) {
        const t1 = gtrace[gtrace.length - 1][0];
        S('polyline', { points: gtrace.filter(p => t1 - p[0] <= Tw).map(([t, u]) => `${(x0 + w - (t1 - t) / Tw * w).toFixed(1)},${Y(u).toFixed(1)}`).join(' '), fill: 'none', stroke: '#5dff7a', 'stroke-width': 2.2 }, svg);
      }
      txt(x0 + 6, y0 + 16, `${N_(0.25, 2)} s / Div`, { 'text-anchor': 'start', fill: '#9fe3ff' });
      txt(x0 + w - 6, y0 + 16, `${N_(Umax / 2, 1)} V / Div`, { 'text-anchor': 'end', fill: '#9fe3ff' });
      txt(x0 + w / 2, y0 + h + 22, `Û = ${N_(r.Uhat, 2)} V  ·  T = ${N_(1 / st.f / (st.comm ? 2 : 1), 2)} s`);
    }

    function drawTrafo(r) {
      // core
      const cx = 240, cy = 130;
      S('rect', { x: cx - 150, y: cy - 20, width: 300, height: 110, fill: 'none', stroke: '#6d737a', 'stroke-width': 26 }, svg);
      if (!st.yoke) S('rect', { x: cx - 165, y: cy - 36, width: 330, height: 30, fill: 'var(--panel, #1d2127)' }, svg);
      const coil = (x, n, col) => { const k = Math.round(6 + n / 120); for (let i = 0; i < k; i++) S('rect', { x: x - 26, y: cy + 6 + i * (80 / k), width: 52, height: 80 / k - 2, rx: 3, fill: col }, svg); };
      coil(cx - 150, st.N1, '#c0392b'); coil(cx + 150, st.N2, '#1f5fd6');
      txt(cx - 150, cy + 120, `N₁ = ${st.N1}`); txt(cx + 150, cy + 120, `N₂ = ${st.N2}`);
      txt(12, cy - 104, 'U₁ = 6 V', { 'text-anchor': 'start' });
      txt(12, cy - 72, `(${T_(STR[st.src])})`, { 'text-anchor': 'start', class: 'ray-small' });
      txt(cx + 150, cy - 50, `U₂ = ${N_(r.U2, 2)} V`, { class: 'ray-medium', fill: '#1f5fd6' });
      if (st.load) {
        S('circle', { cx: 560, cy: cy + 50, r: 18, fill: r.U2 > 0.5 ? `rgba(255,214,90,${Math.min(1, r.U2 / 6)})` : '#444', stroke: '#888' }, svg);
        txt(560, cy + 96, `I₂ = ${N_(r.I2, 2)} A`);
        txt(12, cy - 40, `I₁ = ${N_(r.I1, 2)} A`, { 'text-anchor': 'start', class: 'ray-small' });
      }
    }

    function drawMotor() {
      const cx = 240, cy = 140, R = 90;
      S('rect', { x: cx - R - 70, y: cy - 70, width: 40, height: 140, fill: '#c0392b', rx: 4 }, svg);
      S('rect', { x: cx + R + 30, y: cy - 70, width: 40, height: 140, fill: '#27ae60', rx: 4 }, svg);
      txt(cx - R - 50, cy + 6, 'N', { fill: '#fff', 'font-weight': 700 }); txt(cx + R + 50, cy + 6, 'S', { fill: '#fff', 'font-weight': 700 });
      for (let i = -2; i <= 2; i++) S('line', { x1: cx - R - 28, y1: cy + i * 26, x2: cx + R + 28, y2: cy + i * 26, stroke: '#7d8a99', 'stroke-width': 1, 'stroke-dasharray': '6 5' }, svg);
      const a = st.th, dx = Math.cos(a) * R, dy = Math.sin(a) * R;   // coil plane seen from above
      S('line', { x1: cx - dx, y1: cy + dy, x2: cx + dx, y2: cy - dy, stroke: '#b8692c', 'stroke-width': 8, 'stroke-linecap': 'round' }, svg);
      S('circle', { cx, cy, r: 6, fill: '#555' }, svg);
      txt(500, 70, T_(STR.rot) + ':');
      txt(500, 100, Math.abs(st.fRot) < 0.05 ? T_(STR.still) : `${N_(Math.abs(st.fRot), 2)} Hz`, { class: 'ray-medium' });
      if (Math.abs(st.fRot) >= 0.05) {
        // the column right of the S pole is narrow: smaller font, then two lines, so the text stays off the magnet
        const s = T_(st.fRot > 0 ? STR.ccw : STR.cw), fits = t => { const b = t.getBBox(); return !b.width || b.width <= 228; };
        let t = txt(500, 130, s);
        if (!fits(t)) t.setAttribute('class', 'ray-small');
        const cut = s.lastIndexOf(' ');
        if (!fits(t) && cut > 0) {
          t.textContent = s.slice(0, cut);
          txt(500, 130 + Math.max(20, t.getBBox().height * 0.95), s.slice(cut + 1), { class: 'ray-small' });
        }
      }
      txt(500, 190, `U = ${st.run ? (st.upol > 0 ? '+' : '−') + st.Um : 0} V`);
      txt(500, 220, T_(st.comm ? STR.commS : STR.rings), { class: 'ray-small' });
    }

    function drawLorentz(r) {
      const cx = 260, top = 40;
      S('rect', { x: cx - 60, y: top, width: 120, height: 40, rx: 4, fill: '#3a4048' }, svg);
      txt(cx, top + 27, `${N_(Math.abs(r.F), 1)} mN`, { fill: '#7dff6a', class: 'ray-medium' });
      S('line', { x1: cx, y1: top + 40, x2: cx, y2: 151, stroke: '#888', 'stroke-width': 3 }, svg);
      const nL = st.bdir > 0;   // field horizontal, conductor seen end-on
      S('rect', { x: cx - 72, y: 185, width: 144, height: 18, fill: '#6d737a' }, svg);
      S('rect', { x: cx - 72, y: 135, width: 44, height: 50, fill: nL ? '#c0392b' : '#27ae60' }, svg);
      S('rect', { x: cx + 28, y: 135, width: 44, height: 50, fill: nL ? '#27ae60' : '#c0392b' }, svg);
      txt(cx - 50, 166, nL ? 'N' : 'S', { fill: '#fff', 'font-weight': 700 });
      txt(cx + 50, 166, nL ? 'S' : 'N', { fill: '#fff', 'font-weight': 700 });
      S('circle', { cx, cy: 160, r: 9, fill: '#b8692c' }, svg);
      txt(cx, 165, st.idir > 0 ? '⊙' : '⊗', { fill: '#fff', 'font-weight': 700 });
      txt(cx, 236, `l = ${st.l} cm · ${st.nm} × N–S`, { class: 'ray-small' });
      txt(cx + 120, 130, `B = ${N_(r.B, 2)} T ${st.bdir > 0 ? '→' : '←'}`, { 'text-anchor': 'start' });
      txt(cx + 120, 164, `I = ${st.Ia} A ${st.idir > 0 ? '⊙' : '⊗'}`, { 'text-anchor': 'start' });
      if (r.F !== 0) {
        const len = Math.min(90, Math.abs(r.F) * 1.5 + 10), dir = r.F > 0 ? -1 : 1, ax = cx + 90;
        S('line', { x1: ax, y1: 160, x2: ax, y2: 160 + dir * len, stroke: '#f1c40f', 'stroke-width': 4 }, svg);
        S('path', { d: `M ${ax - 8} ${160 + dir * (len - 4)} L ${ax + 8} ${160 + dir * (len - 4)} L ${ax} ${160 + dir * (len + 8)} Z`, fill: '#f1c40f' }, svg);
      }
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res;
      let s = '';
      if (st.mode === 'magnet') {
        drawMagnet();
        s = `N = ${st.N}  ·  ${T_(st.pol > 0 ? STR.poleN : STR.poleS)}  ·  U = ${N_(st.U, 1)} mV  ·  ${T_(STR.peak)}: ${N_(st.peak, 1)} mV`;
      }
      if (st.mode === 'gen') { drawGen(r); s = `N = ${st.Ng}  ·  f = ${st.f} Hz  ·  Û = ${N_(r.Uhat, 2)} V  ·  U = ${N_(st.U, 2)} V`; }
      if (st.mode === 'motor') {
        drawMotor();
        const dir = Math.abs(st.fRot) < 0.05 ? T_(STR.still) : `${N_(Math.abs(st.fRot), 2)} Hz, ${T_(st.fRot > 0 ? STR.ccw : STR.cw)}`;
        s = `U = ${st.run ? (st.upol > 0 ? '+' : '−') + st.Um : 0} V  ·  ${T_(STR.rot)}: ${dir}`;
      }
      if (st.mode === 'lorentz') { drawLorentz(r); s = `I = ${st.Ia} A · l = ${st.l} cm · B = ${N_(r.B, 2)} T  →  F = ${N_(Math.abs(r.F), 1)} mN ${r.F === 0 ? '' : T_(r.F > 0 ? STR.up : STR.down)}`; }
      if (st.mode === 'trafo') { drawTrafo(r); s = `N₁ = ${st.N1}, N₂ = ${st.N2}  ·  U₁ = 6 V  →  U₂ = ${N_(r.U2, 2)} V` + (st.load ? `  ·  I₁ = ${N_(r.I1, 2)} A, I₂ = ${N_(r.I2, 2)} A` : ''); }
      readout.textContent = s;
      inBtn.textContent = T_(STR.pushIn); outBtn.textContent = T_(STR.pullOut); flipBtn.textContent = T_(STR.flip);
      runBtn.textContent = st.mode === 'motor' ? T_(st.run ? STR.motorOff : STR.motorOn) : T_(st.run ? STR.stop : STR.start);
      swapUBtn.textContent = T_(STR.swapU); swapIBtn.textContent = T_(STR.swapI); swapBBtn.textContent = T_(STR.swapB);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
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
        N: () => row('N', x => String(x.N)),
        v: () => row('v', x => `${N_(VS[x.v], 2)} m/s`),
        pol: () => row(T_({ de: 'Pol', zh: '磁极', en: 'Pole' }), x => (x.pol > 0 ? 'N' : 'S')),
        dir: () => row('', x => x.dir === 'in' ? '→' : '←'),
        peak: () => row('U<sub>max</sub>', x => `${N_(x.peak, 1)} mV`),
        Ng: () => row('N', x => String(x.Ng)),
        f: () => row('f', x => `${x.f} Hz`),
        Uhat: () => row('Û', x => `${N_(x.Uhat, 2)} V`),
        UhatF: () => row('Û / f', x => `${N_(x.Uhat / x.f, 3)} V/Hz`),
        N1: () => row('N₁', x => String(x.N1)),
        N2: () => row('N₂', x => String(x.N2)),
        U2: () => row('U₂', x => `${N_(x.U2, 2)} V`),
        ratioU: () => row('U₂ / U₁', x => N_(x.U2 / U1, 2)),
        ratioN: () => row('N₂ / N₁', x => N_(x.N2 / x.N1, 2)),
        I1: () => row('I₁', x => `${N_(x.I1, 2)} A`),
        I2: () => row('I₂', x => `${N_(x.I2, 2)} A`),
        Um: () => row('U', x => `${x.Um} V`),
        fRot: () => row(T_(STR.rot), x => `${N_(x.fRot, 2)} Hz`),
        fU: () => row('f / U', x => `${N_(x.fRot / x.Um, 3)} Hz/V`),
        Ia: () => row('I', x => `${x.Ia} A`),
        lc: () => row('l', x => `${x.l} cm`),
        Bt: () => row('B', x => `${N_(x.B, 2)} T`),
        F: () => row('F', x => `${N_(x.F, 1)} mN`),
        FIl: () => row('F / (I · l)', x => (x.Ia ? `${N_(x.F / 1000 / (x.Ia * x.l / 100), 2)} T` : '—')),
        P: () => row('U₁·I₁ / U₂·I₂', x => `${N_(U1 * x.I1, 2)} W / ${N_(x.U2 * x.I2, 2)} W`)
      };
      const cols = st.cols || (st.mode === 'magnet' ? ['N', 'v', 'pol', 'dir', 'peak'] : st.mode === 'gen' ? ['Ng', 'f', 'Uhat'] : st.mode === 'motor' ? ['Um', 'fRot'] : st.mode === 'lorentz' ? ['Ia', 'lc', 'Bt', 'F'] : ['N1', 'N2', 'U2']);
      cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    /* ---- magnet motion ---- */
    let motion = null;   // { dir, v }
    function stepMagnet(dt) {
      const xOld = st.x;
      if (motion) {
        const d = st.target - st.x, s = VS[motion.v] * dt;
        st.x = Math.abs(d) <= s ? st.target : st.x + Math.sign(d) * s;
      }
      const vx = dragV != null ? dragV : (st.x - xOld) / dt;
      if (dragV != null) dragV = null;
      const U = -st.N * st.pol * PHI0 * dfx(st.x) * vx * 1000;   // mV
      st.U = Math.abs(U) < 1e-6 ? 0 : U;
      if (motion && Math.abs(st.U) > Math.abs(st.peak)) st.peak = st.U;
      if (motion && st.x === st.target) {
        motion.done = true;
        see(motion.dir === 'in' ? `in|${st.pol}|${motion.v}|${st.N}` : `out|${st.pol}`);
        lastMotion = { dir: motion.dir, v: motion.v, pol: st.pol, N: st.N, peak: st.peak };
        motion = null;
        needUpdate = true;
      }
      if (!motion && Math.abs(st.x) < 0.005 && st.U === 0) { st.tStill += dt; if (st.tStill >= 1) see('rest'); } else st.tStill = 0;
      st.t += dt;
      trace.push([st.t, st.U]);
      while (trace.length && trace[0][0] < st.t - 3) trace.shift();
    }
    let lastMotion = null, needUpdate = false;

    function stepGen(dt) {
      if (!st.run) { st.U = 0; return; }
      st.th += 2 * Math.PI * st.f * dt;
      const s = Math.sin(st.th);
      st.U = st.res.Uhat * (st.comm ? Math.abs(s) : s);
      st.t += dt;
      gtrace.push([st.t, st.U]);
      while (gtrace.length && gtrace[0][0] < st.t - 2.2) gtrace.shift();
      if (st.t - (st.tRun || 0) >= 1 / st.f) see(`gen|${st.Ng}|${st.f}|${st.comm ? 'comm' : 'rings'}`);
    }

    const KM = 0.032, RM = 2, JM = 5e-4, BM = 3.24e-3;
    function stepMotor(dt) {
      const U = st.run ? st.upol * st.Um : 0;
      const c = Math.cos(st.th), g = st.comm ? (c >= 0 ? 1 : -1) : 1;   // commutator: coil current reversed when cos θ < 0
      const I = (U * g - KM * st.om * c) / RM;                           // current in the coil
      const torque = KM * I * c - BM * st.om;
      st.om += torque / JM * dt;
      st.th += st.om * dt;
      st.t += dt;
      st.fRot += (st.om / (2 * Math.PI) - st.fRot) * Math.min(1, dt / 1.0);
      if (st.run && st.t - st.tRun > 2) {
        if (st.comm && Math.abs(st.fRot) > 0.5) { see('motor|comm|run'); see(`motor|dir|${st.fRot > 0 ? 1 : -1}`); }
        if (!st.comm && Math.abs(st.om) < 0.05 && Math.abs(Math.cos(st.th)) < 0.05) see('motor|rings|stopped');
      }
    }

    function advance(dt) {
      const n = Math.max(1, Math.ceil(dt / 0.002));
      for (let i = 0; i < n; i++) { if (st.mode === 'magnet') stepMagnet(dt / n); else if (st.mode === 'gen') stepGen(dt / n); else if (st.mode === 'motor') stepMotor(dt / n); }
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt) return;
      const busy = (st.mode === 'magnet' && (motion || st.U !== 0 || Math.abs(st.x) < 0.005 && st.tStill < 1.1)) || (st.mode === 'gen' && st.run) || (st.mode === 'motor' && (st.run || Math.abs(st.om) > 1e-3));
      if (!busy) return;
      advance(dt);
      if (needUpdate) { needUpdate = false; update(); return; }
      draw();
      if (now - lastNotify > 250 && api) { lastNotify = now; api.changed(); }
    }

    function resetMotion() { motion = null; st.U = 0; st.peak = 0; trace = []; gtrace = []; st.tStill = 0; }

    const api_ = {
      get state() { return st; },
      get moving() { return !!motion; },
      X0,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 20); },
      apply(cfg) {
        if (('mode' in cfg && cfg.mode !== st.mode) || cfg.reset) { resetMotion(); st.run = false; }
        Object.assign(st, cfg);
        if (cfg.reset) { st.x = st.target = X0; st.seen = []; st.run = false; st.om = 0; st.th = 0; st.fRot = 0; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { resetMotion(); st.run = false; st.mode = m; st.records = []; } update(); },
      push() { if (locked('move') || st.mode !== 'magnet' || motion || st.x > -0.1) return; st.target = 0; st.peak = 0; motion = { dir: 'in', v: st.v }; lastT = performance.now(); update(); },
      pull() { if (locked('move') || st.mode !== 'magnet' || motion || st.x < X0 + 0.1) return; st.target = X0; st.peak = 0; motion = { dir: 'out', v: st.v }; lastT = performance.now(); update(); },
      flip() { if (locked('flip') || motion || Math.abs(st.x - X0) > 1e-6) return; st.pol = -st.pol; update(); },
      /** 3D drag: move the magnet to x (m) — the voltage follows from the real drag speed */
      dragTo(x, dt) {
        if (locked('move') || st.mode !== 'magnet' || motion) return;
        lastMotion = null;
        const nx = Math.max(X0, Math.min(0, x));
        if (dt > 0) dragV = (nx - st.x) / dt;
        st.x = nx; st.target = nx;
        stepMagnet(Math.max(dt, 1e-3));
        if (Math.abs(st.U) > Math.abs(st.peak)) st.peak = st.U;
        draw();
        if (api) api.changed();
      },
      dragEnd() { if (Math.abs(st.x) < 0.01) see(`in|${st.pol}|drag|${st.N}`); if (Math.abs(st.x - X0) < 0.01) see(`out|${st.pol}`); update(); },
      toggleRun() { if (locked('run') || (st.mode !== 'gen' && st.mode !== 'motor')) return; st.run = !st.run; if (st.run) { st.tRun = st.t; gtrace = []; lastT = performance.now(); if (st.mode === 'motor' && st.comm && Math.abs(Math.cos(st.th)) < 0.3) st.th -= 0.5; /* dead spot: nudge the coil, as one would by hand */ } else st.U = 0; update(); },
      swapU() { if (locked('swapU')) return; st.upol = -st.upol; st.tRun = st.t; update(); },
      swapI() { if (locked('swapI')) return; st.idir = -st.idir; update(); },
      swapB() { if (locked('swapB')) return; st.bdir = -st.bdir; update(); },
      setYoke(v) { if (locked('yoke')) return; st.yoke = !!v; update(); },
      /** testing aid: run s seconds of lab time at once */
      runFor(s) { advance(s); needUpdate = false; update(); },
      record() {
        if (locked('record')) return;
        st.res = results();
        note.textContent = '';
        let rec;
        if (st.mode === 'magnet') {
          if (!lastMotion) { note.textContent = T_(STR.needP); return; }
          rec = Object.assign({}, lastMotion);
          st.records = st.records.filter(x => !(x.N === rec.N && x.v === rec.v && x.pol === rec.pol && x.dir === rec.dir));
        } else if (st.mode === 'gen') {
          if (!st.run) { note.textContent = T_(STR.needR); return; }
          rec = { Ng: st.Ng, f: st.f, comm: st.comm, Uhat: st.res.Uhat };
          st.records = st.records.filter(x => !(x.Ng === rec.Ng && x.f === rec.f && x.comm === rec.comm));
        } else if (st.mode === 'motor') {
          if (!st.run || st.t - st.tRun < 2) { note.textContent = T_(STR.needM); return; }
          rec = { Um: st.Um, comm: st.comm, fRot: Math.abs(st.fRot) };
          st.records = st.records.filter(x => !(x.Um === rec.Um && x.comm === rec.comm));
        } else if (st.mode === 'lorentz') {
          rec = { Ia: st.Ia, l: st.l, nm: st.nm, B: st.res.B, F: Math.abs(st.res.F) };
          st.records = st.records.filter(x => !(x.Ia === rec.Ia && x.l === rec.l && x.nm === rec.nm));
        } else {
          rec = { N1: st.N1, N2: st.N2, src: st.src, yoke: st.yoke, load: st.load, U2: st.res.U2, I1: st.res.I1, I2: st.res.I2 };
          st.records = st.records.filter(x => !(x.N1 === rec.N1 && x.N2 === rec.N2 && x.src === rec.src && x.yoke === rec.yoke && x.load === rec.load));
        }
        st.records = st.records.concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
