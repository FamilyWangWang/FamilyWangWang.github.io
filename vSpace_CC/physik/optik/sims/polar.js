/* Optik – polarisation (Kl. 11/12).
   mode 'filters' : an incandescent lamp (unpolarised light, intensity 100 %) shines through a polariser P1 (angle a1),
                    optionally a middle filter P3 (angle a3) and an analyser P2 (angle a2) onto a light meter.
                    Ideal filters: P1 lets through 50 % of unpolarised light; each further filter lets through
                    cos²(Δ) of the polarised light (law of Malus), Δ = angle between its axis and the light's
                    polarisation. Crossed P1/P2: 0 %; with P3 at 45° in between: 12.5 %.
   mode 'brewster': the lamp light falls at the angle φ on a glass plate (n = 1.50). The reflected beam passes an
                    analyser at the angle β (β = 0: axis in the plane of incidence) onto the light meter. Fresnel:
                    meter = (Rs sin²β + Rp cos²β) / (Rs + Rp) in % of the reflected light. At Brewster's angle
                    tan φ_B = n (56.3°) Rp = 0: the reflected light is completely polarised (s), β = 0 gives 0 %.
                    55.5°…57.0° stay below 0.1 %.
   This file holds the physics, the controls and the 2D view; sims/polar3d.js renders 3D.

   apply(cfg) keys: mode, modes, a1, a2, a3, p2 (bool), p3 (bool), phi, beta, records, cols,
                    locked (any of 'mode','a1','a2','a3','p2','p3','phi','beta','record')
   state: seen ('single' after P1 was turned with P1 alone), res = { I (%), Rs, Rp } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const NG = 1.5, RAD = Math.PI / 180, MODES = ['filters', 'brewster'];

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    filters: { de: 'Polarisationsfilter', zh: '偏振片', en: 'Polarising filters' },
    brewster: { de: 'Reflexion an Glas', zh: '玻璃上的反射', en: 'Reflection on glass' },
    a1:    { de: 'Polarisator P1', zh: '起偏器 P1', en: 'Polariser P1' },
    a2:    { de: 'Analysator P2', zh: '检偏器 P2', en: 'Analyser P2' },
    a3:    { de: 'mittleres Filter P3', zh: '中间的偏振片 P3', en: 'Middle filter P3' },
    p2:    { de: 'Analysator P2 einsetzen', zh: '放入检偏器 P2', en: 'Insert analyser P2' },
    p3:    { de: 'mittleres Filter P3 einsetzen', zh: '放入中间的偏振片 P3', en: 'Insert middle filter P3' },
    phi:   { de: 'Einfallswinkel φ', zh: '入射角 φ', en: 'Angle of incidence φ' },
    beta:  { de: 'Analysator β (0° = parallel zur Einfallsebene)', zh: '检偏器 β（0° = 平行于入射面）', en: 'Analyser β (0° = parallel to the plane of incidence)' },
    meter: { de: 'Lichtmesser', zh: '光强计', en: 'Light meter' },
    ofLamp:{ de: 'der Lampenhelligkeit', zh: '（相对灯的光强）', en: 'of the lamp' },
    ofRefl:{ de: 'des reflektierten Lichts', zh: '（相对反射光）', en: 'of the reflected light' },
    record:{ de: 'Messwert eintragen', zh: '记录测量值', en: 'Record the reading' },
    clear: { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table: { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint:  { de: 'Filter mit den Schiebereglern drehen (Pfeiltasten: 5°-Schritte).', zh: '用滑块转动偏振片（方向键：每次 5°）。', en: 'Turn the filters with the sliders (arrow keys: 5° steps).' },
    hintB: { de: 'Winkel mit den Schiebereglern einstellen (Pfeiltasten: 0,5°-Schritte).', zh: '用滑块调节角度（方向键：每次 0.5°）。', en: 'Set the angles with the sliders (arrow keys: 0.5° steps).' }
  };

  function fresnel(phi) {
    const t = phi * RAD;
    if (t < 1e-6) { const r = ((NG - 1) / (NG + 1)) ** 2; return [r, r]; }
    const tt = Math.asin(Math.sin(t) / NG);
    const rs = -Math.sin(t - tt) / Math.sin(t + tt), rp = Math.tan(t - tt) / Math.tan(t + tt);
    return [rs * rs, rp * rp];
  }

  window.Sims = window.Sims || {};
  window.Sims.polar = function (init) {
    const st = Object.assign({ mode: 'filters', modes: MODES.slice(), a1: 0, a2: 0, a3: 45, p2: false, p3: false, phi: 30, beta: 0,
      records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, tableBox, recBtn, clrBtn, hint, a1Start = null;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const c2 = d => Math.cos(d * RAD) ** 2;

    function results() {
      if (st.mode === 'filters') {
        let I = 50, pol = st.a1;
        if (st.p3) { I *= c2(st.a3 - pol); pol = st.a3; }
        if (st.p2) I *= c2(st.a2 - pol);
        return { I };
      }
      const [Rs, Rp] = fresnel(st.phi), b = st.beta * RAD;
      return { Rs, Rp, I: (Rs * Math.sin(b) ** 2 + Rp * Math.cos(b) ** 2) / (Rs + Rp) * 100 };
    }

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 420, class: 'polar-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: MODES.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      // half = true: the slider counts half degrees (0.5° steps)
      const ang = (k, max, step, fmt, half) => Controls.slider({ label: () => T_(STR[k]), min: 0, max: half ? max * 2 : max, step: half ? 1 : step, value: half ? st[k] * 2 : st[k], format: fmt, onChange: v => api_.set(k, half ? v / 2 : v) });
      ctl.a1 = ang('a1', 180, 5, v => `${v}°`);
      ctl.a3 = ang('a3', 180, 5, v => `${v}°`);
      ctl.a2 = ang('a2', 180, 5, v => `${v}°`);
      ctl.p3 = Controls.toggle({ label: () => T_(STR.p3), value: st.p3, onChange: v => { if (!locked('p3')) { st.p3 = !!v; update(); } } });
      ctl.p2 = Controls.toggle({ label: () => T_(STR.p2), value: st.p2, onChange: v => { if (!locked('p2')) { st.p2 = !!v; update(); } } });
      ctl.phi = ang('phi', 89, 1, v => `${N_(v / 2, 1)}°`, true);
      ctl.beta = ang('beta', 90, 5, v => `${v}°`);
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.a1.el, ctl.p3.el, ctl.a3.el, ctl.p2.el, ctl.a2.el, ctl.phi.el, ctl.beta.el), readout, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.res = results();
      const m = st.mode, f = m === 'filters';
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      show(ctl.a1, f); show(ctl.p3, f); show(ctl.a3, f && st.p3); show(ctl.p2, f); show(ctl.a2, f && st.p2);
      show(ctl.phi, !f); show(ctl.beta, !f);
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode'));
      ['a1', 'a2', 'a3', 'beta'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.phi.set(st.phi * 2); ctl.phi.disable(locked('phi'));
      ctl.p2.set(st.p2); ctl.p2.disable(locked('p2')); ctl.p3.set(st.p3); ctl.p3.disable(locked('p3'));
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    function label(s, x, y, col = '#e8eaec', align = 'center', size = 18) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    /** a filter seen along the beam: a disc with its transmission axis */
    function disc(x, y, ang, name) {
      ctx.fillStyle = 'rgba(120,140,160,0.35)'; ctx.beginPath(); ctx.arc(x, y, 46, 0, 2 * Math.PI); ctx.fill();
      ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 3; ctx.stroke();
      const a = -ang * RAD;
      ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 40 * Math.cos(a), y - 40 * Math.sin(a)); ctx.lineTo(x + 40 * Math.cos(a), y + 40 * Math.sin(a)); ctx.stroke();
      label(name, x, y + 66, '#cfd6dd'); label(`${N_(ang, 0)}°`, x, y + 88, '#f1c40f', 'center', 16);
    }
    /** light symbol: unpolarised star or a double arrow for linear polarisation, brightness by intensity */
    function lightSym(x, y, pol, I) {
      const al = 0.25 + 0.75 * Math.min(1, I / 50);
      ctx.strokeStyle = `rgba(255,220,120,${I > 0.05 ? al : 0.15})`; ctx.lineWidth = 3;
      const L = 8 + 22 * Math.sqrt(Math.min(1, I / 50));
      const angs = pol == null ? [0, 45, 90, 135] : [pol];
      angs.forEach(d => { const a = -d * RAD; ctx.beginPath(); ctx.moveTo(x - L * Math.cos(a), y - L * Math.sin(a)); ctx.lineTo(x + L * Math.cos(a), y + L * Math.sin(a)); ctx.stroke(); });
    }
    function draw() {
      const w = canvas.width, h = canvas.height, r = st.res;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      if (st.mode === 'filters') {
        const y = 170;
        ctx.fillStyle = '#ffe9a6'; ctx.beginPath(); ctx.arc(60, y, 22, 0, 2 * Math.PI); ctx.fill();
        const xs = { p1: 230, p3: 400, p2: 570 };
        lightSym(145, y, null, 100);
        disc(xs.p1, y, st.a1, 'P1');
        let I = 50, pol = st.a1;
        if (st.p3) { lightSym(315, y, pol, I); disc(xs.p3, y, st.a3, 'P3'); I *= c2(st.a3 - pol); pol = st.a3; lightSym(485, y, pol, I); }
        else lightSym(400, y, pol, I);
        if (st.p2) { disc(xs.p2, y, st.a2, 'P2'); I *= c2(st.a2 - pol); pol = st.a2; }
        lightSym(670, y, pol, I);
        ctx.fillStyle = '#2d3540'; ctx.fillRect(710, y - 40, 70, 80);
        label(`${N_(r.I, 1)} %`, 745, y, '#7CFC9A', 'center', 20);
        label(T_(STR.meter), 745, y + 60, '#aab4be', 'center', 15);
        readout.textContent = `${T_(STR.meter)}: ${N_(r.I, 1)} % ${T_(STR.ofLamp)}`;
      } else {
        const cx = 400, cy = 250, R = 200, p = st.phi * RAD;
        ctx.fillStyle = 'rgba(150,210,235,0.35)'; ctx.fillRect(cx - 220, cy, 440, 22);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy - 220); ctx.stroke(); ctx.setLineDash([]);
        const ix = cx - R * Math.sin(p), iy = cy - R * Math.cos(p), rx = cx + R * Math.sin(p);
        ctx.strokeStyle = '#ffe08a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.strokeStyle = `rgba(255,224,138,${0.3 + 0.7 * Math.min(1, (r.Rs + r.Rp) * 3)})`; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(rx, iy); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,224,138,0.35)'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 60 * Math.sin(Math.asin(Math.sin(p) / NG)), cy + 22); ctx.stroke();
        label(`φ = ${N_(st.phi, 1)}°`, cx - 70, cy - 40, '#ffe08a');
        // analyser + meter at the end of the reflected beam
        disc(rx + 50 * Math.sin(p) > w - 60 ? w - 70 : rx + 10, iy - 20 < 60 ? 70 : iy - 20, st.beta, T_({ de: 'Analysator', zh: '检偏器', en: 'Analyser' }));
        label(`${T_(STR.meter)}: ${N_(r.I, 2)} %`, 160, 40, '#7CFC9A', 'center', 20);
        label(`Rs = ${N_(r.Rs * 100, 1)} %   Rp = ${N_(r.Rp * 100, 2)} %`, 160, 70, '#aab4be', 'center', 15);
        readout.textContent = `φ = ${N_(st.phi, 1)}°  ·  β = ${st.beta}°  ·  ${T_(STR.meter)}: ${N_(r.I, 2)} % ${T_(STR.ofRefl)}`;
      }
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(st.mode === 'filters' ? STR.hint : STR.hintB);
      canvas.setAttribute('aria-label', readout.textContent);
    }
    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        a1: () => row('P1', x => (x.mode === 'filters' ? `${x.a1}°` : '–')),
        a3: () => row('P3', x => (x.p3 ? `${x.a3}°` : '–')),
        a2: () => row('P2', x => (x.p2 ? `${x.a2}°` : '–')),
        d: () => row('Δ = P2 − P1', x => (x.p2 && !x.p3 ? `${x.a2 - x.a1}°` : '–')),
        I: () => row('I', x => `${N_(x.I, x.mode === 'filters' ? 1 : 2)} %`),
        cos: () => row('50 % · cos²Δ', x => (x.p2 && !x.p3 ? `${N_(50 * Math.cos((x.a2 - x.a1) * RAD) ** 2, 1)} %` : '–')),
        phi: () => row('φ', x => `${N_(x.phi, 1)}°`),
        beta: () => row('β', x => `${x.beta}°`)
      };
      (st.cols || (st.mode === 'filters' ? ['a1', 'a3', 'a2', 'I'] : ['phi', 'beta', 'I'])).forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    const api_ = {
      get state() { return st; },
      fresnel, NG,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        a1Start = null;
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; st.mode = m; st.records = []; update(); },
      set(k, v) {
        if (locked(k)) return;
        if (k === 'a1' && !st.p2 && !st.p3) { if (a1Start === null) a1Start = st.a1; if (v !== a1Start) see('single'); }
        st[k] = v; update();
      },
      record() {
        if (locked('record')) return;
        st.res = results();
        const rec = { mode: st.mode, a1: st.a1, a2: st.a2, a3: st.a3, p2: st.p2, p3: st.p3, phi: st.phi, beta: st.beta, I: st.res.I };
        st.records = st.records.filter(q => !(q.mode === rec.mode && q.a1 === rec.a1 && q.a2 === rec.a2 && q.a3 === rec.a3 && q.p2 === rec.p2 && q.p3 === rec.p3 && q.phi === rec.phi && q.beta === rec.beta)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
