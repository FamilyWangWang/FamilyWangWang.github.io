/* Elektrik – electrostatics (Kl. 11/12).
   mode 'field' : field lines in a tray of oil with semolina (Grießkörner), seen from above. Tray 40 cm × 30 cm
                  (x −20…20, y −15…15 cm). Configurations:
                    'p'  : one point charge +Q (Q = 10 nC) at the centre        'n' : one point charge −Q
                    'pn' : +Q at x = −8 cm and −Q at x = +8 cm (dipole)          'pp': +Q at x = −8 cm and +Q at x = +8 cm
                    'plates': two parallel plates (24 cm long) at x = ±4 cm, U = 2 kV, d = 8 cm
                  Point charges: Coulomb field E = k Q / r² (k = 8.988·10⁹ N m²/C²) – 10 nC at 5 cm: 35.95 kV/m,
                  10 cm: 8.99 kV/m, 15 cm: 3.99 kV/m. Plates: 2D strip model (many line charges), scaled so that
                  E = U / d = 25 kV/m at the centre; in the middle region (|x| ≤ 2, |y| ≤ 6 cm) E stays within 2 % of that;
                  outside the plates the field is weak (at x = −10 cm: 15 %).
                  A probe (test charge q = +1 nC) shows E and the force F = q E (F in µN = E in kV/m).
   mode 'cap'   : plate capacitor (ideal: no edge effects), area A = 100 / 200 / 400 cm², distance d = 1…10 mm,
                  U = 0…300 V, air (εr = 1) or a 4 mm glass plate filling the gap (εr = 6, then d = 4 mm).
                  A charge meter shows Q = ε0 εr A U / d (A = 200 cm², d = 2 mm, U = 200 V: 17.7 nC; C = 88.5 pF).
   mode 'rc'    : C = 100 µF charged to U0 = 10 V discharges through R = 10 or 20 kΩ: U(t) = U0 e^(−t / RC),
                  τ = 1 s or 2 s, half-life t½ = τ ln 2 = 0.69 s or 1.39 s. A cursor on the recorded curve reads U(t).
   mode 'beam'  : an electron gun accelerates electrons with U_B = 1 / 2 / 4 kV (v = √(2 e U_B / m), non-relativistic:
                  1.88 / 2.65 / 3.75 ·10⁷ m/s; the exact values are at most 0.7 % lower), then they pass between
                  deflection plates (length L = 5 cm, distance d = 2 cm, U_y = −200…200 V) and fly s = 15 cm to the
                  screen. Deflection on the screen Y = U_y L (L/2 + s) / (2 d U_B); U_B = 2 kV, U_y = 100 V: 1.09 cm.
   This file holds the physics, the controls and the 2D view (canvas); sims/efield3d.js renders 3D.

   apply(cfg) keys: mode, modes, cfg, cfgs, px, py, A, d, U, diel, R, tc, UB, Uy, records, cols, reset,
                    locked (any of 'mode','cfg','probe','A','d','U','diel','R','run','tc','UB','Uy','record')
   state: seen ('f|<cfg>' when a configuration is shown), t (rc: time since the switch), run
   state.res = { E (V/m, null inside an electrode), Ex, Ey, r (cm, distance to the charge in 'p'/'n'),
                 Q (nC), C (pF), Ecap (V/m), tau, Ut (V at the cursor), v (m/s), Y (cm), y1 (cm) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const W = 40, H = 30, QN = 10, KQ = 89875.5;          // E (V/m) = KQ · Q(nC) / r(cm)²
  const PX = 4, PL = 12, UPL = 2000;                      // plates: x = ±4 cm, half length 12 cm, 2 kV
  const CRC = 100e-6, U0 = 10, TMAX = 10;
  const LP = 5, DP = 2, SP = 15, XP0 = 3;                 // beam geometry (cm): plates from x = 3 to 8, screen at 23
  const EM = 1.75882e11;                                  // e/m (C/kg)
  const MODES = ['field', 'cap', 'rc', 'beam'], CFGS = ['p', 'n', 'pn', 'pp', 'plates'];

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    field:  { de: 'Feldlinien', zh: '电场线', en: 'Field lines' },
    cap:    { de: 'Plattenkondensator', zh: '平行板电容器', en: 'Plate capacitor' },
    rc:     { de: 'Entladung', zh: '放电', en: 'Discharge' },
    beam:   { de: 'Elektronenstrahl', zh: '电子束', en: 'Electron beam' },
    cfg:    { de: 'Anordnung', zh: '布置', en: 'Arrangement' },
    p:      { de: '+Q', zh: '+Q', en: '+Q' },
    n:      { de: '−Q', zh: '−Q', en: '−Q' },
    pn:     { de: '+Q und −Q', zh: '+Q 和 −Q', en: '+Q and −Q' },
    pp:     { de: '+Q und +Q', zh: '+Q 和 +Q', en: '+Q and +Q' },
    plates: { de: 'zwei Platten', zh: '两块平行板', en: 'two plates' },
    px:     { de: 'Probeladung: x', zh: '试探电荷：x', en: 'Test charge: x' },
    py:     { de: 'Probeladung: y', zh: '试探电荷：y', en: 'Test charge: y' },
    inside: { de: 'Die Probeladung sitzt auf einer Elektrode.', zh: '试探电荷位于电极上。', en: 'The test charge sits on an electrode.' },
    A:      { de: 'Plattenfläche A', zh: '极板面积 A', en: 'Plate area A' },
    d:      { de: 'Plattenabstand d', zh: '极板间距 d', en: 'Plate distance d' },
    U:      { de: 'Spannung U', zh: '电压 U', en: 'Voltage U' },
    diel:   { de: 'Zwischen den Platten', zh: '极板之间', en: 'Between the plates' },
    air:    { de: 'Luft (εr = 1)', zh: '空气（εr = 1）', en: 'air (εr = 1)' },
    glass:  { de: 'Glasplatte 4 mm (εr = 6)', zh: '4 mm 玻璃板（εr = 6）', en: '4 mm glass plate (εr = 6)' },
    R:      { de: 'Widerstand R', zh: '电阻 R', en: 'Resistor R' },
    start:  { de: '▶ Schalter umlegen: entladen', zh: '▶ 拨动开关：开始放电', en: '▶ Flip the switch: discharge' },
    again:  { de: '↺ Neu aufladen und entladen', zh: '↺ 重新充电并放电', en: '↺ Recharge and discharge' },
    tc:     { de: 'Messmarke auf der Kurve', zh: '曲线上的测量标记', en: 'Mark on the curve' },
    notYet: { de: 'Die Kurve ist an dieser Stelle noch nicht aufgezeichnet.', zh: '曲线在这一点还没有记录下来。', en: 'The curve has not been recorded up to this point yet.' },
    UB:     { de: 'Beschleunigungsspannung U_B', zh: '加速电压 U_B', en: 'Accelerating voltage U_B' },
    Uy:     { de: 'Ablenkspannung U_y', zh: '偏转电压 U_y', en: 'Deflecting voltage U_y' },
    screenY:{ de: 'Ablenkung auf dem Schirm', zh: '屏上的偏移', en: 'Deflection on the screen' },
    speed:  { de: 'Geschwindigkeit', zh: '速度', en: 'Speed' },
    record: { de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    meter:  { de: 'Ladungsmesser', zh: '电荷计', en: 'Charge meter' },
    hint: {
      field: { de: 'Im 3D-Bild: Probeladung im Öl ziehen. Im Bild von oben: hinklicken. Feineinstellung: Schieberegler und Pfeiltasten.', zh: '在 3D 画面中：在油面上拖动试探电荷。在俯视图中：点击位置。微调：滑块和方向键。', en: 'In the 3D view: drag the test charge in the oil. In the top view: click a spot. Fine adjustment: sliders and arrow keys.' },
      cap:   { de: 'Im 3D-Bild: rechte Platte ziehen (Abstand d). Feineinstellung: Schieberegler und Pfeiltasten.', zh: '在 3D 画面中：拖动右侧极板（间距 d）。微调：滑块和方向键。', en: 'In the 3D view: drag the right plate (distance d). Fine adjustment: sliders and arrow keys.' },
      rc:    { de: 'Im 3D-Bild: Schalter anklicken. Dann die Messmarke auf der aufgezeichneten Kurve verschieben.', zh: '在 3D 画面中：点击开关。然后在记录下的曲线上移动测量标记。', en: 'In the 3D view: click the switch. Then move the mark along the recorded curve.' },
      beam:  { de: 'Ablenkspannung mit dem Schieberegler einstellen (Pfeiltasten für feine Schritte).', zh: '用滑块调节偏转电压（方向键可微调）。', en: 'Set the deflecting voltage with the slider (arrow keys for fine steps).' }
    }
  };

  /* ---------- physics ---------- */
  function charges(cfg) {
    if (cfg === 'p') return [[0, 0, QN]];
    if (cfg === 'n') return [[0, 0, -QN]];
    if (cfg === 'pn') return [[-8, 0, QN], [8, 0, -QN]];
    if (cfg === 'pp') return [[-8, 0, QN], [8, 0, QN]];
    return [];
  }
  // plates: line charges along both plates (2D field ∝ r⃗ / r²), normalised to U/d at the centre
  const NSEG = 241, plateSrc = [];
  for (let i = 0; i < NSEG; i++) { const y = -PL + 2 * PL * (i + 0.5) / NSEG, w = 1 + 0.5 / Math.sqrt(1 - (y / PL) ** 2); plateSrc.push([-PX, y, w], [PX, y, -w]); }   // more charge near the edges, as on real conducting plates
  function rawPlates(x, y) {
    let ex = 0, ey = 0;
    for (const [sx, sy, s] of plateSrc) { const dx = x - sx, dy = y - sy, r2 = dx * dx + dy * dy + 1e-4; ex += s * dx / r2; ey += s * dy / r2; }
    return [ex, ey];
  }
  const PLK = UPL / (2 * PX / 100) / rawPlates(0, 0)[0];
  /** E field (V/m) at (x, y) cm; null inside an electrode */
  function efield(cfg, x, y) {
    if (cfg === 'plates') {
      if (Math.abs(Math.abs(x) - PX) < 0.2 && Math.abs(y) <= PL + 0.2) return null;
      const [ex, ey] = rawPlates(x, y);
      return [ex * PLK, ey * PLK];
    }
    let ex = 0, ey = 0;
    for (const [sx, sy, q] of charges(cfg)) {
      const dx = x - sx, dy = y - sy, r2 = dx * dx + dy * dy;
      if (r2 < 0.36) return null;
      const r3 = r2 * Math.sqrt(r2);
      ex += KQ * q * dx / r3; ey += KQ * q * dy / r3;
    }
    return [ex, ey];
  }
  function fieldLines(cfg) {
    const lines = [];
    const starts = [];
    if (cfg === 'plates') {
      for (let y = -11; y <= 11.01; y += 2) starts.push([-PX + 0.25, y, 1]);
      [-11.5, -6, 6, 11.5].forEach(y => starts.push([-PX - 0.25, y, 1]));
      [-1, 1].forEach(s => starts.push([-PX + 0.3, s * (PL + 0.3), 1], [-PX - 0.3, s * (PL + 0.3), 1]));
    } else {
      charges(cfg).forEach(([sx, sy, q]) => {
        if (cfg === 'pn' && q < 0) return;
        for (let k = 0; k < 16; k++) { const a = (k + 0.5) / 16 * 2 * Math.PI; starts.push([sx + 0.65 * Math.cos(a), sy + 0.65 * Math.sin(a), q > 0 ? 1 : -1]); }
      });
    }
    for (const [x0, y0, dir] of starts) {
      const pts = [[x0, y0]];
      let x = x0, y = y0;
      for (let n = 0; n < 900; n++) {
        const e = efield(cfg, x, y);
        if (!e) break;
        const m = Math.hypot(e[0], e[1]);
        if (m < 1e-9) break;
        const h = 0.15;
        const mx = x + dir * h / 2 * e[0] / m, my = y + dir * h / 2 * e[1] / m;
        const e2 = efield(cfg, mx, my);
        if (!e2) break;
        const m2 = Math.hypot(e2[0], e2[1]);
        x += dir * h * e2[0] / m2; y += dir * h * e2[1] / m2;
        pts.push([x, y]);
        if (Math.abs(x) > W / 2 + 1 || Math.abs(y) > H / 2 + 1) break;
      }
      lines.push({ pts, dir });
    }
    return lines;
  }

  window.Sims = window.Sims || {};
  window.Sims.efield = function (init) {
    const st = Object.assign({ mode: 'field', modes: MODES.slice(), cfg: 'p', cfgs: CFGS.slice(), px: 5, py: 0,
      A: 200, d: 2, U: 200, diel: 'air', R: 10, tc: 0, UB: 2, Uy: 0,
      t: 0, run: false, records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, note, runBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const linesCache = {};
    const lines = cfg => linesCache[cfg] || (linesCache[cfg] = fieldLines(cfg));

    const er = () => (st.diel === 'glass' ? 6 : 1);
    const capQ = (A, d, U, e) => 8.8542e-4 * e * A * U / d;          // nC
    const tau = () => st.R * 1e3 * CRC;
    const Uat = t => U0 * Math.exp(-t / tau());
    const vOf = UB => Math.sqrt(2 * EM * UB * 1000);
    const Yof = (Uy, UB) => Uy * LP * (LP / 2 + SP) / (2 * DP * UB * 1000);

    function results() {
      const r = {};
      if (st.mode === 'field') {
        const e = efield(st.cfg, st.px, st.py);
        r.E = e ? Math.hypot(e[0], e[1]) : null; r.Ex = e ? e[0] : 0; r.Ey = e ? e[1] : 0;
        r.r = (st.cfg === 'p' || st.cfg === 'n') ? Math.hypot(st.px, st.py) : null;
      } else if (st.mode === 'cap') {
        r.Q = capQ(st.A, st.d, st.U, er()); r.C = 0.88542 * er() * st.A / st.d; r.Ecap = st.U / (st.d / 1000);
      } else if (st.mode === 'rc') {
        r.tau = tau(); r.Ut = st.tc <= st.t + 1e-9 ? Uat(st.tc) : null;
      } else {
        r.v = vOf(st.UB); r.Y = Yof(st.Uy, st.UB); r.y1 = st.Uy * LP * LP / (4 * DP * st.UB * 1000);
      }
      return r;
    }

    /* ---------- UI ---------- */
    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 600, class: 'efield-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px;cursor:crosshair' });
      ctx = canvas.getContext('2d');
      canvas.addEventListener('click', e => {
        if (st.mode !== 'field' || locked('probe')) return;
        const b = canvas.getBoundingClientRect();
        api_.setProbe((e.clientX - b.left) / b.width * W - W / 2, (e.clientY - b.top) / b.height * H - H / 2);
      });
      stage.append(canvas);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: MODES.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.cfg = Controls.segmented({ label: () => T_(STR.cfg), options: CFGS.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.cfg, onChange: v => api_.setCfg(v) });
      ctl.px = Controls.slider({ label: () => T_(STR.px), min: -38, max: 38, step: 1, value: st.px * 2, format: v => `${N_(v / 2, 1)} cm`, onChange: v => api_.setProbe(v / 2, st.py) });
      ctl.py = Controls.slider({ label: () => T_(STR.py), min: -28, max: 28, step: 1, value: st.py * 2, format: v => `${N_(v / 2, 1)} cm`, onChange: v => api_.setProbe(st.px, v / 2) });
      ctl.A = Controls.segmented({ label: () => T_(STR.A), options: [100, 200, 400].map(v => ({ value: v, label: () => `${v} cm²` })), value: st.A, onChange: v => { st.A = v; update(); } });
      ctl.d = Controls.slider({ label: () => T_(STR.d), min: 1, max: 10, step: 1, value: st.d, format: v => `${v} mm`, onChange: v => api_.setD(v) });
      ctl.U = Controls.slider({ label: () => T_(STR.U), min: 0, max: 300, step: 10, value: st.U, format: v => `${v} V`, onChange: v => { if (!locked('U')) { st.U = v; update(); } } });
      ctl.diel = Controls.segmented({ label: () => T_(STR.diel), options: ['air', 'glass'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.diel, onChange: v => { st.diel = v; if (v === 'glass') st.d = 4; update(); } });
      ctl.R = Controls.segmented({ label: () => T_(STR.R), options: [10, 20].map(v => ({ value: v, label: () => `${v} kΩ` })), value: st.R, onChange: v => { st.R = v; st.t = 0; st.run = false; st.tc = 0; update(); } });
      ctl.tc = Controls.slider({ label: () => T_(STR.tc), min: 0, max: TMAX * 100, step: 1, value: Math.round(st.tc * 100), format: v => `t = ${N_(v / 100, 2)} s`, onChange: v => { if (!locked('tc')) { st.tc = v / 100; update(); } } });
      ctl.UB = Controls.segmented({ label: () => T_(STR.UB), options: [1, 2, 4].map(v => ({ value: v, label: () => `${v} kV` })), value: st.UB, onChange: v => { st.UB = v; update(); } });
      ctl.Uy = Controls.slider({ label: () => T_(STR.Uy), min: -200, max: 200, step: 10, value: st.Uy, format: v => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)} V`, onChange: v => { if (!locked('Uy')) { st.Uy = v; update(); } } });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.cfg.el, ctl.px.el, ctl.py.el, ctl.A.el, ctl.d.el, ctl.U.el, ctl.diel.el, ctl.R.el, ctl.UB.el, ctl.Uy.el),
        el('div', { class: 'ray-rec' }, runBtn), ctl.tc.el, readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (!st.cfgs.includes(st.cfg)) st.cfg = st.cfgs[0];
      if (st.diel === 'glass') st.d = 4;
      st.px = Math.max(-19, Math.min(19, Math.round(st.px * 2) / 2)); st.py = Math.max(-14, Math.min(14, Math.round(st.py * 2) / 2));
      st.tc = Math.max(0, Math.min(TMAX, Math.round(st.tc * 100) / 100));
      st.res = results();
      const m = st.mode;
      if (m === 'field') see(`f|${st.cfg}`);
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      [...ctl.cfg.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.cfgs.includes(CFGS[i]); });
      show(ctl.cfg, m === 'field' && st.cfgs.length > 1); show(ctl.px, m === 'field'); show(ctl.py, m === 'field');
      ['A', 'd', 'U', 'diel'].forEach(k => show(ctl[k], m === 'cap'));
      show(ctl.R, m === 'rc'); show(ctl.tc, m === 'rc'); show(ctl.UB, m === 'beam'); show(ctl.Uy, m === 'beam');
      ['mode', 'cfg', 'A', 'diel', 'R', 'UB'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.px.set(st.px * 2); ctl.py.set(st.py * 2); ctl.px.disable(locked('probe')); ctl.py.disable(locked('probe'));
      ctl.d.set(st.d); ctl.d.disable(locked('d') || st.diel === 'glass');
      ctl.U.set(st.U); ctl.U.disable(locked('U'));
      ctl.tc.set(Math.round(st.tc * 100)); ctl.tc.disable(locked('tc'));
      ctl.Uy.set(st.Uy); ctl.Uy.disable(locked('Uy'));
      runBtn.style.display = m === 'rc' ? '' : 'none';
      runBtn.disabled = locked('run') || st.run;
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    /* ---------- drawing ---------- */
    const kv = E => `${N_(E / 1000, 2)} kV/m`;
    function arrow(x1, y1, x2, y2, col, w = 2, head = 9) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - head * Math.cos(a - 0.4), y2 - head * Math.sin(a - 0.4)); ctx.lineTo(x2 - head * Math.cos(a + 0.4), y2 - head * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    function label(s, x, y, col = '#e8eaec', align = 'center', size = 22) {
      ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle';
      ctx.fillText(s, x, y);
    }

    /** field-line picture (also used by the 3D tray as a texture when semolina = true) */
    function drawField(c, w, h, semolina) {
      const X = x => (x + W / 2) / W * w, Y = y => (y + H / 2) / H * h, S = w / W;
      if (semolina) {
        c.fillStyle = '#c9a659'; c.fillRect(0, 0, w, h);
        // oil sheen
        const g = c.createRadialGradient(w * 0.3, h * 0.3, 10, w * 0.5, h * 0.5, w * 0.7);
        g.addColorStop(0, 'rgba(255,240,190,0.35)'); g.addColorStop(1, 'rgba(120,80,20,0.15)');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        let seed = 7;
        const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
        c.strokeStyle = 'rgba(250,246,232,0.92)'; c.lineCap = 'round'; c.lineWidth = Math.max(1.4, w / 520);
        for (let n = 0; n < 5200; n++) {
          const x = (rnd() - 0.5) * W, y = (rnd() - 0.5) * H;
          const e = efield(st.cfg, x, y);
          if (!e) continue;
          const m = Math.hypot(e[0], e[1]);
          const a = Math.atan2(e[1], e[0]) + (rnd() - 0.5) * Math.PI * 2 / (1 + m / 600);
          const L = 0.28 * S;
          c.beginPath(); c.moveTo(X(x) - L * Math.cos(a), Y(y) - L * Math.sin(a)); c.lineTo(X(x) + L * Math.cos(a), Y(y) + L * Math.sin(a)); c.stroke();
        }
        return;
      }
      c.fillStyle = '#1d232b'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.06)'; c.lineWidth = 1;
      for (let x = -20; x <= 20; x += 5) { c.beginPath(); c.moveTo(X(x), 0); c.lineTo(X(x), h); c.stroke(); }
      for (let y = -15; y <= 15; y += 5) { c.beginPath(); c.moveTo(0, Y(y)); c.lineTo(w, Y(y)); c.stroke(); }
      c.strokeStyle = 'rgba(241,196,15,0.85)'; c.lineWidth = 2;
      lines(st.cfg).forEach(({ pts, dir }) => {
        c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(X(x), Y(y)) : c.moveTo(X(x), Y(y)))); c.stroke();
        for (let i = 40; !st.hideDir && i < pts.length - 5; i += 70) {
          const [x1, y1] = pts[i], [x2, y2] = pts[i + 3];
          const s = dir;   // pts run along +E for dir = 1, along −E for dir = −1
          const ax = s > 0 ? X(x2) : X(x1), ay = s > 0 ? Y(y2) : Y(y1), bx = s > 0 ? X(x1) : X(x2), by = s > 0 ? Y(y1) : Y(y2);
          const a = Math.atan2(ay - by, ax - bx);
          c.fillStyle = 'rgba(241,196,15,0.95)';
          c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax - 12 * Math.cos(a - 0.45), ay - 12 * Math.sin(a - 0.45)); c.lineTo(ax - 12 * Math.cos(a + 0.45), ay - 12 * Math.sin(a + 0.45)); c.closePath(); c.fill();
        }
      });
      // electrodes
      if (st.cfg === 'plates') {
        [[-PX, '#d9534f', '+'], [PX, '#3b7dd8', '−']].forEach(([x, col, sg]) => {
          c.fillStyle = col; c.fillRect(X(x) - 5, Y(-PL), 10, PL * 2 * S);
          for (let y = -10; y <= 10; y += 5) { c.fillStyle = '#fff'; c.font = '700 18px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(sg, X(x) + (x < 0 ? -16 : 16), Y(y)); }
        });
      } else {
        charges(st.cfg).forEach(([x, y, q]) => {
          c.fillStyle = q > 0 ? '#d9534f' : '#3b7dd8';
          c.beginPath(); c.arc(X(x), Y(y), 15, 0, 2 * Math.PI); c.fill();
          c.fillStyle = '#fff'; c.font = '700 22px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(q > 0 ? '+' : '−', X(x), Y(y) + 1);
        });
      }
    }

    function draw() {
      const w = canvas.width, h = canvas.height, m = st.mode, r = st.res;
      ctx.save();
      if (m === 'field') {
        drawField(ctx, w, h, false);
        const X = x => (x + W / 2) / W * w, Y = y => (y + H / 2) / H * h, S = w / W;
        // probe
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X(st.px), Y(st.py), 9, 0, 2 * Math.PI); ctx.stroke();
        if (r.E && !st.hideDir) { const a = Math.atan2(r.Ey, r.Ex); arrow(X(st.px), Y(st.py), X(st.px) + 60 * Math.cos(a), Y(st.py) + 60 * Math.sin(a), '#7CFC9A', 4, 14); }
        ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(20, h - 24, 5 * S, 6);
        label('5 cm', 20 + 2.5 * S, h - 44, '#fff', 'center', 20);
        readout.textContent = r.E == null ? T_(STR.inside)
          : `E = ${kv(r.E)}  ·  F = q · E = ${N_(r.E / 1000, 2)} µN (q = +1 nC)` + (r.r != null ? `  ·  r = ${N_(r.r, 1)} cm` : '');
      } else if (m === 'cap') {
        ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
        const side = Math.sqrt(st.A) * 14, gap = st.d * 34, cx = w / 2 - 40, cy = h / 2 - 10;
        const xl = cx - gap / 2, xr = cx + gap / 2;
        if (st.diel === 'glass') { ctx.fillStyle = 'rgba(150,210,235,0.35)'; ctx.fillRect(xl, cy - side / 2, gap, side); }
        ctx.strokeStyle = 'rgba(241,196,15,0.8)'; ctx.lineWidth = 2;
        const nl = 9;
        for (let i = 0; i < nl; i++) { const y = cy - side / 2 + side * (i + 0.5) / nl; arrow(xl + 6, y, xr - 6, y, 'rgba(241,196,15,0.85)', 2, 8); }
        ctx.fillStyle = '#d9534f'; ctx.fillRect(xl - 8, cy - side / 2, 8, side);
        ctx.fillStyle = '#3b7dd8'; ctx.fillRect(xr, cy - side / 2, 8, side);
        // charges on the plates (number ∝ surface density Q/A)
        const ns = Math.max(0, Math.min(24, Math.round(r.Q / st.A * 60)));
        for (let i = 0; i < ns; i++) { const y = cy - side / 2 + side * (i + 0.5) / ns; label('+', xl - 20, y, '#ff9c96', 'center', 18); label('−', xr + 22, y, '#9cc2ff', 'center', 18); }
        label(`d = ${st.d} mm`, cx, cy + side / 2 + 28);
        label(`A = ${st.A} cm²`, cx, cy - side / 2 - 24);
        label(`E = U / d = ${kv(r.Ecap)}`, cx, h - 26, '#f1c40f');
        // charge meter
        const mx = w - 170, my = 70;
        ctx.fillStyle = '#2d3540'; ctx.fillRect(mx, my, 150, 110);
        ctx.fillStyle = '#0d1a10'; ctx.fillRect(mx + 12, my + 38, 126, 50);
        label(T_(STR.meter), mx + 75, my + 20, '#cfd6dd', 'center', 16);
        label(`${N_(r.Q, 1)} nC`, mx + 75, my + 64, '#7CFC9A', 'center', 26);
        label(`U = ${st.U} V`, mx + 75, my + 150, '#e8eaec', 'center', 22);
        readout.textContent = `U = ${st.U} V  ·  A = ${st.A} cm²  ·  d = ${st.d} mm  ·  εr = ${er()}  ·  Q = ${N_(r.Q, 1)} nC`;
      } else if (m === 'rc') {
        ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
        const x0 = 90, x1 = w - 40, y0 = h - 80, y1 = 50, X = t => x0 + t / TMAX * (x1 - x0), Y = u => y0 - u / U0 * (y0 - y1);
        ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.lineWidth = 1;
        for (let t = 0; t <= TMAX; t++) { ctx.beginPath(); ctx.moveTo(X(t), y0); ctx.lineTo(X(t), y1); ctx.stroke(); label(String(t), X(t), y0 + 22, '#aab4be', 'center', 18); }
        for (let u = 0; u <= U0; u += 2) { ctx.beginPath(); ctx.moveTo(x0, Y(u)); ctx.lineTo(x1, Y(u)); ctx.stroke(); label(String(u), x0 - 16, Y(u), '#aab4be', 'right', 18); }
        label('t / s', x1, y0 + 50, '#aab4be', 'right', 18); label('U / V', x0 - 10, y1 - 26, '#aab4be', 'center', 18);
        ctx.strokeStyle = '#7CFC9A'; ctx.lineWidth = 3; ctx.beginPath();
        const tEnd = Math.min(st.t, TMAX);
        for (let i = 0; i <= 400; i++) { const t = tEnd * i / 400; i ? ctx.lineTo(X(t), Y(Uat(t))) : ctx.moveTo(X(t), Y(Uat(t))); }
        if (st.t > 0) ctx.stroke();
        ctx.strokeStyle = '#f1c40f'; ctx.setLineDash([8, 5]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(X(st.tc), y0); ctx.lineTo(X(st.tc), y1); ctx.stroke(); ctx.setLineDash([]);
        if (r.Ut != null) { ctx.fillStyle = '#f1c40f'; ctx.beginPath(); ctx.arc(X(st.tc), Y(r.Ut), 7, 0, 2 * Math.PI); ctx.fill(); }
        label(`C = 100 µF  ·  R = ${st.R} kΩ  ·  U₀ = 10 V`, (x0 + x1) / 2, 24, '#e8eaec', 'center', 20);
        readout.textContent = r.Ut == null ? `t = ${N_(st.tc, 2)} s: ${T_(STR.notYet)}` : `t = ${N_(st.tc, 2)} s  ·  U = ${N_(r.Ut, 2)} V  ·  I = U / R = ${N_(r.Ut / st.R, 3)} mA`;
      } else {
        ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
        const S = 30, x0 = 40, cy = h / 2, X = x => x0 + x * S, Y = y => cy - y * S;
        // gun
        ctx.fillStyle = '#6b737c'; ctx.fillRect(X(-1.2), cy - 22, 1.0 * S, 44);
        ctx.fillStyle = '#9aa2ab'; ctx.fillRect(X(-0.1), cy - 40, 6, 34); ctx.fillRect(X(-0.1), cy + 6, 6, 34);
        label('U_B', X(-0.6), cy - 52, '#e8eaec', 'center', 18);
        // plates
        ctx.fillStyle = st.Uy >= 0 ? '#d9534f' : '#3b7dd8'; ctx.fillRect(X(XP0), Y(DP / 2) - 6, LP * S, 6);
        ctx.fillStyle = st.Uy >= 0 ? '#3b7dd8' : '#d9534f'; ctx.fillRect(X(XP0), Y(-DP / 2), LP * S, 6);
        if (st.Uy) { label(st.Uy > 0 ? '+' : '−', X(XP0) - 14, Y(DP / 2) - 3, '#fff', 'center', 20); label(st.Uy > 0 ? '−' : '+', X(XP0) - 14, Y(-DP / 2) + 3, '#fff', 'center', 20); }
        // screen
        const xs = XP0 + LP + SP;
        ctx.fillStyle = '#5c8f62'; ctx.fillRect(X(xs), Y(5), 8, 10 * S);
        // trajectory
        ctx.strokeStyle = '#7fd8ff'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(XP0), Y(0));
        const k = st.Uy / (4 * DP * st.UB * 1000);    // y = k x² inside the plates (cm)
        for (let i = 1; i <= 40; i++) { const xx = LP * i / 40; ctx.lineTo(X(XP0 + xx), Y(k * xx * xx)); }
        ctx.lineTo(X(xs), Y(r.Y)); ctx.stroke();
        ctx.fillStyle = '#aaffb0'; ctx.beginPath(); ctx.arc(X(xs) + 4, Y(r.Y), 7, 0, 2 * Math.PI); ctx.fill();
        // scale
        ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(X(xs) + 30, Y(0) - 1, 14, 2);
        for (let y = -4; y <= 4; y += 1) { ctx.fillRect(X(xs) + 30, Y(y) - 1, y % 2 ? 8 : 14, 2); if (!(y % 2)) label(String(y), X(xs) + 60, Y(y), '#cfd6dd', 'center', 16); }
        label('cm', X(xs) + 60, Y(5.2), '#cfd6dd', 'center', 16);
        label(`L = ${LP} cm, d = ${DP} cm`, X(XP0 + LP / 2), Y(DP / 2) - 30, '#e8eaec', 'center', 18);
        label(`s = ${SP} cm`, X(XP0 + LP + SP / 2), h - 22, '#aab4be', 'center', 18);
        readout.textContent = `U_B = ${st.UB} kV  ·  v = ${N_(r.v / 1e7, 2)} · 10⁷ m/s  ·  U_y = ${st.Uy} V  ·  ${T_(STR.screenY)}: Y = ${N_(r.Y, 2)} cm`;
      }
      ctx.restore();
      note.textContent = note.dataset.keep ? note.textContent : '';
      runBtn.textContent = st.t > 0 ? T_(STR.again) : T_(STR.start);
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
        cfg: () => row(T_(STR.cfg), x => T_(STR[x.cfg])),
        x: () => row('x', x => `${N_(x.x, 1)} cm`),
        y: () => row('y', x => `${N_(x.y, 1)} cm`),
        r: () => row('r', x => (x.r == null ? '–' : `${N_(x.r, 1)} cm`)),
        E: () => row('E', x => (x.E == null ? '–' : kv(x.E))),
        F: () => row('F (q = 1 nC)', x => (x.E == null ? '–' : `${N_(x.E / 1000, 2)} µN`)),
        Er2: () => row('E · r²', x => (x.E == null || x.r == null ? '–' : `${N_(x.E * x.r * x.r / 1e4, 1)} V·m`)),
        A: () => row('A', x => `${x.A} cm²`),
        d: () => row('d', x => `${x.d} mm`),
        U: () => row('U', x => `${x.U} V`),
        er: () => row('εr', x => String(x.er)),
        Q: () => row('Q', x => `${N_(x.Q, 1)} nC`),
        C: () => row('C = Q / U', x => (x.U ? `${N_(x.Q / x.U * 1000, 1)} pF` : '–')),
        eps: () => row('C · d / A', x => (x.U ? `${N_(x.Q / x.U * 1e-9 * x.d * 1e-3 / (x.A * 1e-4) * 1e12, 2)} · 10⁻¹² F/m` : '–')),
        R: () => row('R', x => `${x.R} kΩ`),
        t: () => row('t', x => `${N_(x.t, 2)} s`),
        Ut: () => row('U', x => `${N_(x.Ut, 2)} V`),
        UU0: () => row('U / U₀', x => N_(x.Ut / U0, 3)),
        UB: () => row('U_B', x => `${x.UB} kV`),
        v: () => row('v', x => `${N_(x.v / 1e7, 2)} · 10⁷ m/s`),
        Uy: () => row('U_y', x => `${x.Uy} V`),
        Y: () => row('Y', x => `${N_(x.Y, 2)} cm`),
        YUy: () => row('Y / U_y', x => (x.Uy ? `${N_(x.Y / x.Uy * 100, 3)} cm/100 V` : '–'))
      };
      const def = { field: ['cfg', 'x', 'y', 'E'], cap: ['A', 'd', 'U', 'er', 'Q', 'C'], rc: ['R', 't', 'Ut'], beam: ['UB', 'Uy', 'Y'] };
      const cols = st.cols || def[st.mode];
      cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt || st.mode !== 'rc' || !st.run) return;
      st.t = Math.min(TMAX, st.t + dt);
      if (st.t >= TMAX) st.run = false;
      st.res = results();
      draw();
      if (now - lastNotify > 300 || !st.run) { lastNotify = now; update(); }
    }

    const api_ = {
      get state() { return st; },
      W, H, PX, PL, LP, DP, SP, XP0, efield: (x, y) => efield(st.cfg, x, y), charges: () => charges(st.cfg),
      drawField: (c, w, h) => drawField(c, w, h, true),
      get canvas() { return canvas; },
      Yof, tau,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 40); },
      apply(cfg) {
        const re = ['mode', 'R'].some(k => k in cfg && cfg[k] !== st[k]) || cfg.reset;
        Object.assign(st, cfg);
        st.hideDir = !!cfg.hideDir;
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if (re && !('t' in cfg)) { st.t = 0; st.run = false; }
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { st.mode = m; st.records = []; st.t = 0; st.run = false; } update(); },
      setCfg(c) { if (locked('cfg') || !st.cfgs.includes(c)) return; st.cfg = c; update(); },
      setProbe(x, y) { if (locked('probe') || st.mode !== 'field') return; st.px = x; st.py = y; update(); },
      setD(d) { if (locked('d') || st.diel === 'glass') return; st.d = Math.max(1, Math.min(10, Math.round(d))); update(); },
      start() { if (locked('run') || st.mode !== 'rc' || st.run) return; st.t = 0; st.tc = 0; st.run = true; lastT = performance.now(); update(); },
      /** testing aid: advance the discharge by s seconds at once */
      runFor(s) { if (st.mode !== 'rc') return; if (!st.run && st.t === 0) st.run = true; st.t = Math.min(TMAX, st.t + s); if (st.t >= TMAX) st.run = false; update(); },
      record() {
        if (locked('record')) return;
        st.res = results();
        const r = st.res;
        let rec;
        if (st.mode === 'field') {
          rec = { cfg: st.cfg, x: st.px, y: st.py, r: r.r, E: r.E };
          st.records = st.records.filter(q => !(q.cfg === rec.cfg && q.x === rec.x && q.y === rec.y));
        } else if (st.mode === 'cap') {
          rec = { A: st.A, d: st.d, U: st.U, er: er(), Q: r.Q };
          st.records = st.records.filter(q => !(q.A === rec.A && q.d === rec.d && q.U === rec.U && q.er === rec.er));
        } else if (st.mode === 'rc') {
          if (r.Ut == null) return;
          rec = { R: st.R, t: st.tc, Ut: r.Ut };
          st.records = st.records.filter(q => !(q.R === rec.R && q.t === rec.t));
        } else {
          rec = { UB: st.UB, Uy: st.Uy, Y: r.Y, v: r.v };
          st.records = st.records.filter(q => !(q.UB === rec.UB && q.Uy === rec.Uy));
        }
        st.records = st.records.concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
