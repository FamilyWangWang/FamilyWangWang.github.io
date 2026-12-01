/* Optik / Quanten – the photoelectric effect and photons.
   mode 'zinc' : Hallwachs experiment. A freshly polished zinc plate on an electroscope, charged negatively or
                 positively. Light: off / mercury-vapour lamp (with UV) / the same lamp behind a glass plate (glass absorbs
                 the UV) / a very bright LED lamp (visible light only, no UV). Only 'negative + Hg lamp without glass'
                 discharges the electroscope: D(t) = D0 · e^(−t / 2.5 s). After 5 s of watching a combination:
                 seen 'zn|<neg|pos>|<off|hg|glass|led>'.
   mode 'cell' : vacuum photocell (cathode work function W = 2.00 eV) lit through filters: red LED 650 nm, Hg lines
                 578, 546, 436, 405, 365 nm; light at 50 % or 100 %. A counter voltage U (0…2.00 V) brakes the electrons.
                 Model: photocurrent I = I_s · k · (1 − U / U0) for U < U0, otherwise 0, with I_s = 2.0 nA at 100 %,
                 k = intensity; U0 = (h f − W) / e: 578 nm 0.145 V, 546 nm 0.271 V, 436 nm 0.844 V, 405 nm 1.062 V,
                 365 nm 1.397 V; 650 nm: h f = 1.91 eV < W → no current at all. Slope of U0(f): h/e = 4.14·10⁻¹⁵ V·s.
   mode 'count': very weak green light (546 nm) on a single-photon detector, attenuated to 100 %, 10 % or 1 %.
                 Photons arrive at random times (Poisson process), mean rate 40 /s · k. A 10 s gate counts them
                 (expected 400, 40, 4). Random numbers seeded from the clock.
   This file holds the physics, the controls and the 2D views; sims/photo3d.js renders 3D.

   apply(cfg) keys: mode, modes, charge ('neg'|'pos'), lamp ('off'|'hg'|'glass'|'led'), lamps, lam, lams, k (0.5|1 cell;
                    1|0.1|0.01 count), U (V), records, cols, reset,
                    locked (any of 'mode','charge','lamp','charge!','lam','k','U','gate','record')
   state: D (electroscope deflection 0…1), seen, t; gate { on, t, n }, clicks (times within the last 2 s)
   state.res = { U0 (V, may be ≤ 0), I (nA), E (photon energy, eV), f (Hz) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const H = 6.62607e-34, QE = 1.602177e-19, C = 2.99792e8, W = 2.0, IS = 2.0, RATE = 40, GATE = 10;
  const LAMS = [650, 578, 546, 436, 405, 365], MODES = ['zinc', 'cell', 'count'], LAMPS = ['off', 'hg', 'glass', 'led'];
  const colOf = l => ({ 650: '#ff3b30', 578: '#ffd400', 546: '#4cd964', 436: '#3d7bff', 405: '#8a4dff', 365: '#b48cff' })[l];

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    zinc:  { de: 'Zinkplatte', zh: '锌板', en: 'Zinc plate' },
    cell:  { de: 'Fotozelle', zh: '光电管', en: 'Photocell' },
    count: { de: 'Photonen zählen', zh: '光子计数', en: 'Counting photons' },
    charge:{ de: 'Ladung der Zinkplatte', zh: '锌板所带电荷', en: 'Charge of the zinc plate' },
    neg:   { de: 'negativ', zh: '负', en: 'negative' },
    pos:   { de: 'positiv', zh: '正', en: 'positive' },
    lamp:  { de: 'Beleuchtung', zh: '照明', en: 'Light' },
    off:   { de: 'aus', zh: '关', en: 'off' },
    hg:    { de: 'Quecksilberdampflampe (mit UV)', zh: '汞灯（含紫外线）', en: 'mercury lamp (with UV)' },
    glass: { de: 'Hg-Lampe hinter Glasplatte', zh: '汞灯前放玻璃板', en: 'Hg lamp behind a glass plate' },
    led:   { de: 'sehr helle LED-Lampe (kein UV)', zh: '很亮的 LED 灯（无紫外线）', en: 'very bright LED lamp (no UV)' },
    recharge: { de: '⚡ Platte neu aufladen', zh: '⚡ 给锌板重新充电', en: '⚡ Charge the plate again' },
    lam:   { de: 'Licht', zh: '光', en: 'Light' },
    k:     { de: 'Lichtintensität', zh: '光强', en: 'Light intensity' },
    U:     { de: 'Gegenspannung U', zh: '反向电压 U', en: 'Counter voltage U' },
    gate:  { de: '▶ 10 s zählen', zh: '▶ 计数 10 s', en: '▶ Count for 10 s' },
    counting: { de: 'zählt …', zh: '正在计数……', en: 'counting …' },
    defl:  { de: 'Ausschlag des Elektroskops', zh: '验电器指针偏角', en: 'Electroscope deflection' },
    current: { de: 'Fotostrom', zh: '光电流', en: 'Photocurrent' },
    photonE: { de: 'Energie eines Photons', zh: '一个光子的能量', en: 'Energy of one photon' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint: {
      zinc:  { de: 'Beobachte das Elektroskop einige Sekunden lang.', zh: '观察验电器几秒钟。', en: 'Watch the electroscope for a few seconds.' },
      cell:  { de: 'Gegenspannung mit dem Schieberegler einstellen (Pfeiltasten: 0,01 V).', zh: '用滑块调节反向电压（方向键：每次 0.01 V）。', en: 'Set the counter voltage with the slider (arrow keys: 0.01 V).' },
      count: { de: 'Jeder Strich ist ein registriertes Photon.', zh: '每一条竖线代表探测到的一个光子。', en: 'Every tick is one detected photon.' }
    }
  };

  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  window.Sims = window.Sims || {};
  window.Sims.photo = function (init) {
    const st = Object.assign({ mode: 'zinc', modes: MODES.slice(), charge: 'neg', lamp: 'off', lamps: LAMPS.slice(), lam: 436, lams: LAMS.slice(), k: 1, U: 0,
      D: 1, t: 0, watch: 0, gate: { on: false, t: 0, n: 0 }, clicks: [], seed: Date.now() % 100000, records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, rechargeBtn, gateBtn, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0, rand = rng(1), nextClick = 0;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const fOf = l => C / (l * 1e-9);
    const U0of = l => (H * fOf(l) / QE - W);

    function results() {
      const f = fOf(st.lam), E = H * f / QE, U0 = E - W;
      const I = U0 > 0 && st.U < U0 ? IS * st.k * (1 - st.U / U0) : 0;
      return { f, E, U0, I };
    }

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 440, class: 'photo-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      const seg = (k, vals, lab) => Controls.segmented({ label: () => T_(STR[k]), options: vals.map(v => ({ value: v, label: lab ? () => lab(v) : () => T_(STR[v]) })), value: st[k], onChange: v => api_.set(k, v) });
      ctl.mode = seg('mode', MODES);
      ctl.charge = seg('charge', ['neg', 'pos']);
      ctl.lamp = seg('lamp', LAMPS);
      ctl.lam = seg('lam', LAMS, v => (v === 650 ? `${v} nm (LED)` : `${v} nm`));
      ctl.k = Controls.segmented({ label: () => T_(STR.k), options: [0.5, 1, 0.1, 0.01].map(v => ({ value: v, label: () => `${N_(v * 100, 0)} %` })), value: st.k, onChange: v => api_.set('k', v) });
      ctl.U = Controls.slider({ label: () => T_(STR.U), min: 0, max: 200, step: 1, value: Math.round(st.U * 100), format: v => `${N_(v / 100, 2)} V`, onChange: v => api_.set('U', v / 100) });
      rechargeBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.recharge() });
      gateBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.startGate() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.charge.el, ctl.lamp.el, ctl.lam.el, ctl.k.el, ctl.U.el), el('div', { class: 'ray-rec' }, rechargeBtn, gateBtn), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (!st.lamps.includes(st.lamp)) st.lamp = st.lamps[0];
      if (st.mode === 'count') { if (![1, 0.1, 0.01].includes(st.k)) st.k = 1; st.lam = 546; }
      else if (st.mode === 'cell' && ![0.5, 1].includes(st.k)) st.k = 1;
      st.res = results();
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      show(ctl.charge, m === 'zinc'); show(ctl.lamp, m === 'zinc'); show(ctl.lam, m === 'cell'); show(ctl.U, m === 'cell'); show(ctl.k, m !== 'zinc');
      [...ctl.lamp.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.lamps.includes(LAMPS[i]); });
      [...ctl.lam.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.lams.includes(LAMS[i]); });
      [...ctl.k.el.querySelectorAll('button')].forEach((b, i) => { const v = [0.5, 1, 0.1, 0.01][i]; b.hidden = m === 'cell' ? !(v === 0.5 || v === 1) : v === 0.5; });
      ['mode', 'charge', 'lamp', 'lam', 'k'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || (m === 'count' && st.gate.on)); });
      ctl.U.set(Math.round(st.U * 100)); ctl.U.disable(locked('U'));
      rechargeBtn.style.display = m === 'zinc' ? '' : 'none'; rechargeBtn.disabled = locked('charge!');
      gateBtn.style.display = m === 'count' ? '' : 'none'; gateBtn.disabled = locked('gate') || st.gate.on;
      recBtn.parentNode.style.display = m === 'zinc' || (locked('record') && !st.records.length) ? 'none' : '';
      recBtn.disabled = locked('record') || (m === 'count' && (st.gate.on || st.gate.t < GATE));
      draw();
      if (!silent && api) api.changed();
    }

    function label(s, x, y, col = '#e8eaec', align = 'center', size = 18) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    function draw() {
      const w = canvas.width, h = canvas.height, r = st.res, m = st.mode;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (m === 'zinc') {
        // electroscope: rod with pointer
        const cx = 360, cy = 260;
        ctx.strokeStyle = '#9aa2ab'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, 110, Math.PI, 2 * Math.PI); ctx.stroke();
        ctx.fillStyle = '#cfd6dd'; ctx.fillRect(cx - 4, cy - 150, 8, 170);
        ctx.fillStyle = '#b0b8c0'; ctx.fillRect(cx - 70, cy - 170, 140, 20);
        label(T_({ de: 'Zinkplatte', zh: '锌板', en: 'zinc plate' }), cx, cy - 190, '#cfd6dd', 'center', 16);
        const a = -Math.PI / 2 + st.D * 0.9;
        ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 60 * Math.cos(a), cy - 60 * Math.sin(a)); ctx.lineTo(cx + 95 * Math.cos(a), cy + 95 * Math.sin(a)); ctx.stroke();
        const sg = st.charge === 'neg' ? '−' : '+';
        for (let i = 0; i < Math.round(st.D * 6); i++) label(sg, cx - 60 + i * 24, cy - 148, st.charge === 'neg' ? '#9cc2ff' : '#ff9c96', 'center', 20);
        if (st.lamp !== 'off') {
          const uv = st.lamp === 'hg';
          ctx.fillStyle = st.lamp === 'led' ? '#fffbe6' : '#c8b8ff'; ctx.beginPath(); ctx.arc(110, 90, 26, 0, 2 * Math.PI); ctx.fill();
          ctx.strokeStyle = st.lamp === 'led' ? 'rgba(255,250,220,0.5)' : 'rgba(190,170,255,0.5)'; ctx.lineWidth = 16;
          ctx.beginPath(); ctx.moveTo(135, 105); ctx.lineTo(cx - 40, cy - 165); ctx.stroke();
          if (st.lamp === 'glass') { ctx.fillStyle = 'rgba(150,210,235,0.6)'; ctx.fillRect(200, 100, 10, 80); }
          label(T_(STR[st.lamp]), 110, 140, '#cfd6dd', 'center', 15);
          if (uv && st.charge === 'neg' && st.D > 0.02) for (let i = 0; i < 4; i++) { const t = (st.t * 2 + i / 4) % 1; label('e⁻', cx - 40 + i * 25, cy - 175 - t * 80, `rgba(156,194,255,${1 - t})`, 'center', 15); }
        }
        readout.textContent = `${T_(STR.defl)}: ${N_(st.D * 100, 0)} %  ·  ${T_(STR.charge)}: ${T_(STR[st.charge])}  ·  ${T_(STR.lamp)}: ${T_(STR[st.lamp])}`;
      } else if (m === 'cell') {
        // I–U curve (left)
        const x0 = 60, y0 = 380, gw = 330, gh = 300, X = u => x0 + u / 2 * gw, Y = i => y0 - i / 2.2 * gh;
        ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y0 - gh); ctx.lineTo(x0, y0); ctx.lineTo(x0 + gw, y0); ctx.stroke();
        for (let u = 0; u <= 2; u += 0.5) label(N_(u, 1), X(u), y0 + 18, '#aab4be', 'center', 14);
        label('U / V', x0 + gw, y0 + 38, '#aab4be', 'right', 14); label('I / nA', x0, y0 - gh - 16, '#aab4be', 'center', 14);
        for (let i = 0; i <= 2; i += 1) label(String(i), x0 - 12, Y(i), '#aab4be', 'right', 14);
        ctx.strokeStyle = colOf(st.lam); ctx.lineWidth = 3; ctx.beginPath();
        for (let u = 0; u <= 2.001; u += 0.01) { const i = r.U0 > 0 && u < r.U0 ? IS * st.k * (1 - u / r.U0) : 0; u ? ctx.lineTo(X(u), Y(i)) : ctx.moveTo(X(u), Y(i)); }
        ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(st.U), Y(r.I), 7, 0, 2 * Math.PI); ctx.fill();
        // U0–f diagram of the recorded stopping voltages (right)
        const fx0 = 470, fy0 = 380, fw = 300, fh = 300, FX = f => fx0 + (f - 4e14) / 5e14 * fw, FY = u => fy0 - u / 1.6 * fh;
        ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(fx0, fy0 - fh); ctx.lineTo(fx0, fy0); ctx.lineTo(fx0 + fw, fy0); ctx.stroke();
        for (let f = 4; f <= 9; f++) label(String(f), FX(f * 1e14), fy0 + 18, '#aab4be', 'center', 14);
        label('f / 10¹⁴ Hz', fx0 + fw, fy0 + 38, '#aab4be', 'right', 14); label('U₀ / V', fx0, fy0 - fh - 16, '#aab4be', 'center', 14);
        for (let u = 0; u <= 1.5; u += 0.5) label(N_(u, 1), fx0 - 10, FY(u), '#aab4be', 'right', 14);
        const pts = stopPoints();
        pts.forEach(p => { ctx.fillStyle = colOf(p.lam); ctx.beginPath(); ctx.arc(FX(p.f), FY(p.U), 7, 0, 2 * Math.PI); ctx.fill(); });
        const fit = fitLine(pts);
        if (fit) { ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(FX(4.5e14), FY(fit.a + fit.b * 4.5e14)); ctx.lineTo(FX(9e14), FY(fit.a + fit.b * 9e14)); ctx.stroke(); ctx.setLineDash([]); label(`h = e · ${T_({ de: 'Steigung', zh: '斜率', en: 'slope' })} = ${N_(fit.b * QE * 1e34, 2)} · 10⁻³⁴ J·s`, fx0 + fw / 2, 40, '#fff', 'center', 16); }
        readout.textContent = `λ = ${st.lam} nm  ·  f = ${N_(r.f / 1e14, 2)} · 10¹⁴ Hz  ·  U = ${N_(st.U, 2)} V  ·  ${T_(STR.current)}: I = ${N_(r.I, 2)} nA`;
      } else {
        // time strip of the last 2 s and the counter
        const x0 = 40, y0 = 170, sw = 720;
        ctx.fillStyle = '#0c1410'; ctx.fillRect(x0, y0 - 70, sw, 140);
        st.clicks.forEach(tc => { const x = x0 + sw - (st.t - tc) / 2 * sw; if (x >= x0) { ctx.fillStyle = '#7CFC9A'; ctx.fillRect(x - 1.5, y0 - 50, 3, 100); } });
        label(T_({ de: 'letzte 2 Sekunden', zh: '最近 2 秒', en: 'last 2 seconds' }), x0 + sw, y0 + 90, '#aab4be', 'right', 14);
        ctx.fillStyle = '#2d3540'; ctx.fillRect(250, 290, 300, 110);
        label(T_({ de: 'Zähler', zh: '计数器', en: 'Counter' }), 400, 310, '#cfd6dd', 'center', 15);
        label(String(st.gate.n), 400, 350, '#7CFC9A', 'center', 40);
        label(`${N_(Math.min(st.gate.t, GATE), 1)} s / 10 s`, 400, 388, '#aab4be', 'center', 15);
        readout.textContent = `${T_(STR.k)}: ${N_(st.k * 100, 0)} %  ·  λ = 546 nm  ·  N = ${st.gate.n}${st.gate.on ? ' (' + T_(STR.counting) + ')' : ''}  ·  ${T_(STR.photonE)}: ${N_(r.E, 2)} eV`;
      }
      rechargeBtn.textContent = T_(STR.recharge); gateBtn.textContent = st.gate.on ? T_(STR.counting) : T_(STR.gate);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint[m]);
      canvas.setAttribute('aria-label', readout.textContent);
    }
    /** recorded readings that sit at the stopping voltage (I = 0 within 0.03 V above U0) */
    function stopPoints() {
      return st.records.filter(x => x.mode === 'cell' && x.U0 > 0 && x.I === 0 && x.U - x.U0 <= 0.03);
    }
    function fitLine(pts) {
      const fs = [...new Set(pts.map(p => p.lam))];
      if (fs.length < 2) return null;
      const n = pts.length, sx = pts.reduce((s, p) => s + p.f, 0), sy = pts.reduce((s, p) => s + p.U, 0);
      const sxx = pts.reduce((s, p) => s + p.f * p.f, 0), sxy = pts.reduce((s, p) => s + p.f * p.U, 0);
      const b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
      return { a, b };
    }
    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        lam: () => row('λ', x => `${x.lam} nm`),
        f: () => row('f', x => `${N_(x.f / 1e14, 2)} · 10¹⁴ Hz`),
        k: () => row(T_(STR.k), x => `${N_(x.k * 100, 0)} %`),
        U: () => row('U', x => `${N_(x.U, 2)} V`),
        I: () => row('I', x => `${N_(x.I, 2)} nA`),
        E: () => row('h · f', x => `${N_(x.E, 2)} eV`),
        N: () => row(T_({ de: 'Zählung in 10 s', zh: '10 s 内计数', en: 'Count in 10 s' }), x => String(x.N))
      };
      (st.cols || (st.mode === 'count' ? ['k', 'N'] : ['lam', 'f', 'U', 'I'])).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function advance(dt) {
      st.t += dt;
      if (st.mode === 'zinc') {
        if (st.charge === 'neg' && st.lamp === 'hg') st.D *= Math.exp(-dt / 2.5);
        st.watch += dt;
        if (st.watch >= 5) see(`zn|${st.charge}|${st.lamp}`);
      } else if (st.mode === 'count') {
        const rate = RATE * st.k;
        while (nextClick <= st.t) {
          st.clicks.push(nextClick);
          if (st.gate.on && nextClick >= st.gate.start) st.gate.n++;
          nextClick += -Math.log(1 - rand()) / rate;
        }
        st.clicks = st.clicks.filter(c => st.t - c < 2);
        if (st.gate.on) { st.gate.t = st.t - st.gate.start; if (st.gate.t >= GATE) { st.gate.on = false; st.gate.t = GATE; st.gate.n = st.gate.nFinal(); } }
      }
    }
    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt || st.mode === 'cell') return;
      const wasOn = st.gate.on;
      advance(dt);
      draw();
      if (now - lastNotify > 300 || (wasOn && !st.gate.on)) { lastNotify = now; update(); }
    }
    function resetCount() {
      st.seed += 1; rand = rng(st.seed); st.t = 0; st.clicks = []; nextClick = -Math.log(1 - rand()) / (RATE * st.k);
      st.gate = { on: false, t: 0, n: 0, start: 0, nFinal() { return this.n; } };
    }

    const api_ = {
      get state() { return st; },
      LAMS, U0of, fOf, colOf,
      mount(stage, controls, a) { api = a; build(stage, controls); resetCount(); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const prev = st.mode;
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if ('charge' in cfg || 'lamp' in cfg || st.mode !== prev) { st.watch = 0; if ('charge' in cfg || st.mode !== prev) st.D = 1; }
        if ('k' in cfg || st.mode !== prev) resetCount();
        update(true);
      },
      set(k, v) {
        if (locked(k)) return;
        if (k === 'mode') { if (!st.modes.includes(v)) return; st.mode = v; st.records = []; resetCount(); st.watch = 0; st.D = 1; update(); return; }
        st[k] = v;
        if (k === 'charge') { st.D = 1; st.watch = 0; }
        if (k === 'lamp') st.watch = 0;
        if (k === 'k' && st.mode === 'count') resetCount();
        update();
      },
      recharge() { if (locked('charge!')) return; st.D = 1; st.watch = 0; update(); },
      startGate() {
        if (locked('gate') || st.mode !== 'count' || st.gate.on) return;
        st.gate = { on: true, t: 0, n: 0, start: st.t, nFinal() { return this.n; } };
        lastT = performance.now(); update();
      },
      /** testing aid: advance s seconds at once (zinc: watching; count: running) */
      runFor(s) { for (let t = 0; t < s; t += 0.01) advance(0.01); update(); },
      record() {
        if (locked('record')) return;
        st.res = results();
        const r = st.res;
        let rec;
        if (st.mode === 'cell') {
          rec = { mode: 'cell', lam: st.lam, f: r.f, k: st.k, U: st.U, I: Math.round(r.I * 100) / 100, U0: r.U0, E: r.E };
          st.records = st.records.filter(q => !(q.mode === 'cell' && q.lam === rec.lam && q.k === rec.k && q.U === rec.U));
        } else if (st.mode === 'count') {
          if (st.gate.on || st.gate.t < GATE) return;
          rec = { mode: 'count', k: st.k, N: st.gate.n };
          st.records = st.records.filter(q => !(q.mode === 'count' && q.k === rec.k));
        } else return;
        st.records = st.records.concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
