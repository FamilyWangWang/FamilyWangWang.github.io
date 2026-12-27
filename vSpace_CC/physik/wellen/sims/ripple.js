/* Schwingungen & Wellen – ripple tank (Wellenwanne), seen from above. Tank 40 cm × 30 cm (x −20…20, y −15…15 cm),
   wave speed c = 10 cm/s (slowed down so the eye can follow).
   mode 'doppler': a dipper (f = 2 Hz) starts at x = −14 cm and moves to the right at v = 0, 3, 6, 10 or 13 cm/s until
                   x = +14 cm. Crest n is emitted at t_n = n / f from x_s(t_n) and is a circle of radius c (t − t_n).
                   Two observers at x = ±18 cm (y = 0) register the crests. In front: λ' = (c − v) / f,
                   f' = f · c / (c − v); behind: λ' = (c + v) / f, f' = f · c / (c + v). v = 6: 2 cm / 5 Hz and
                   8 cm / 1.25 Hz. For v ≥ c the crests pile up into a Mach cone, sin α = c / v (v = 13: α = 50.3°).
   mode 'slit'   : plane waves (λ = 2.5 / 5 cm, f = 4 / 2 Hz) arrive from the left at a barrier at x = −6 cm with a gap
                   of width w = 1.5 / 3 / 6 / 12 cm. Behind the gap the field is the superposition of Huygens wavelets
                   from points across the gap (Huygens–Fresnel, 2D: weight Δy / √(λ r), phase −π/4).
   mode 'double' : two coherent point sources at x = −15 cm, y = ±d/2 (d = 4 / 6 / 8 cm), λ = 2.5 / 5 cm. A probe
                   shows the local amplitude relative to one source alone and the path difference Δs = r₁ − r₂.
                   Quiet points (nodal lines): Δs = (k + ½) λ; loud points: Δs = k λ.
   Height field h(x, y, t) for the 3D water surface and the 2D top view (canvas).

   apply(cfg) keys: mode, modes, v, f, w, d, huy (bool), px, py (probe, cm), records, cols, reset,
                    locked (any of 'mode','v','f','w','d','huy','run','probe','record')
   state: t, run, seen ('dop|<v>' after the source has crossed the tank, 'slit|<w>|<lam>' after 2 s, 'dbl|<d>|<lam>')
   state.res = { lam, lf, lb, ff, fb (Doppler, analytic), mach (deg or null), amp (probe, relative), ds (cm) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const C = 10, X0 = -14, X1 = 14, XO = 18, XB = -6, XS = -15;
  const W = 40, H = 30;

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    doppler:{ de: 'Bewegte Quelle', zh: '运动的波源', en: 'Moving source' },
    slit:   { de: 'Spalt', zh: '狭缝', en: 'Gap' },
    double: { de: 'Zwei Quellen', zh: '两个波源', en: 'Two sources' },
    v:      { de: 'Geschwindigkeit der Quelle', zh: '波源的速度', en: 'Speed of the source' },
    f:      { de: 'Frequenz', zh: '频率', en: 'Frequency' },
    w:      { de: 'Spaltbreite', zh: '缝宽', en: 'Gap width' },
    d:      { de: 'Abstand der Quellen', zh: '两波源的间距', en: 'Distance between the sources' },
    huy:    { de: 'Elementarwellen zeigen', zh: '显示子波', en: 'Show wavelets' },
    start:  { de: '▶ Quelle starten', zh: '▶ 波源开始运动', en: '▶ Start the source' },
    again:  { de: '↺ Noch einmal', zh: '↺ 再来一次', en: '↺ Again' },
    front:  { de: 'Beobachter vorn', zh: '前方的观察者', en: 'Observer in front' },
    back:   { de: 'Beobachter hinten', zh: '后方的观察者', en: 'Observer behind' },
    waiting:{ de: 'wartet …', zh: '等待中……', en: 'waiting …' },
    boom:   { de: 'alle Wellenberge kommen gleichzeitig an – Knall!', zh: '所有波峰同时到达——“轰”！', en: 'all crests arrive at once – bang!' },
    boomSuper: { de: 'Überschall: Knall, danach kommen die Wellenberge in umgekehrter Reihenfolge an', zh: '超音速：先“轰”的一声，随后波峰按相反的顺序到达', en: 'supersonic: bang, then the crests arrive in reverse order' },
    mach:   { de: 'Machkegel', zh: '马赫锥', en: 'Mach cone' },
    probe:  { de: 'Messfühler', zh: '探针', en: 'Probe' },
    amp:    { de: 'Ausschlag (eine Quelle allein = 100 %)', zh: '振幅（只有一个波源时 = 100 %）', en: 'Amplitude (one source alone = 100 %)' },
    ds:     { de: 'Gangunterschied Δs = r₁ − r₂', zh: '波程差 Δs = r₁ − r₂', en: 'Path difference Δs = r₁ − r₂' },
    top:    { de: 'Wellenwanne von oben', zh: '从上方看水波槽', en: 'Ripple tank from above' },
    clickHint: { de: 'Klick ins Bild: Messfühler dorthin setzen.', zh: '点击图像：把探针放到那里。', en: 'Click in the picture: put the probe there.' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needRun:{ de: 'Erst die Quelle einmal durch die Wanne fahren lassen.', zh: '请先让波源穿过水槽一次。', en: 'Let the source cross the tank once first.' },
    hint:   { de: 'Im 3D-Bild: Messfühler auf dem Wasser ziehen · Quelle anklicken: starten.', zh: '在 3D 画面中：在水面上拖动探针 · 点击波源：开始运动。', en: 'In the 3D view: drag the probe on the water · click the source: start.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.ripple = function (init) {
    const st = Object.assign({ mode: 'doppler', modes: ['doppler', 'slit', 'double'], v: 0, f: 2, w: 12, d: 6, huy: false, px: 5, py: 3,
      t: 0, run: false, records: [], cols: null, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, runBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0, tStill = 0;
    let gridCache = null;   // static complex amplitude for 'slit' / 'double' on a given grid
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const lam = () => C / (st.mode === 'doppler' ? 2 : st.f);

    /* ---------- Doppler geometry ---------- */
    const xsAt = t => Math.min(X1, X0 + st.v * Math.max(0, t));
    const tStop = () => (st.v > 0 ? (X1 - X0) / st.v : Infinity);
    function rings(t) {           // emitted crests: [x_n, R_n]
      const f = 2, out = [];
      const nMax = Math.floor(t * f + 1e-9);
      for (let n = Math.max(0, nMax - 60); n <= nMax; n++) {
        const tn = n / f, R = C * (t - tn);
        if (R > 60) continue;
        out.push([xsAt(tn), R]);
      }
      return out;
    }
    function dopplerH(x, y, rs) {
      if (!rs.length) return 0;
      if (st.v < C) {
        // nested rings: find the pair the point lies between (inside ring n, outside ring n+1)
        let prev = null;
        for (let i = 0; i < rs.length; i++) {
          const [xn, R] = rs[i];
          const s = Math.hypot(x - xn, y) - R;      // < 0 inside
          if (s <= 0 && prev != null && prev > 0) { /* unreachable ordering guard */ }
          if (s > 0) {
            if (i === 0) return 0;                  // outside the oldest crest: still water
            const sp = Math.hypot(x - rs[i - 1][0], y) - rs[i - 1][1];
            const fr = sp / (sp - s);               // 0 at crest i−1, 1 at crest i
            const r = Math.hypot(x - rs[i][0], y) + 1;
            return Math.cos(2 * Math.PI * fr) * Math.min(1, 3 / Math.sqrt(r));
          }
          prev = s;
        }
        const r = Math.hypot(x - xsAt(st.t), y) + 1;
        const last = rs[rs.length - 1], s = Math.hypot(x - last[0], y) - last[1];
        return Math.cos(2 * Math.PI * Math.min(1, -s / lam())) * Math.min(1, 3 / Math.sqrt(r));
      }
      let h = 0;
      for (const [xn, R] of rs) {
        const dd = Math.hypot(x - xn, y) - R;
        if (Math.abs(dd) < 1.2) h += Math.exp(-((dd / 0.45) ** 2)) * Math.min(1, 3 / Math.sqrt(R + 1));
      }
      return Math.min(1.6, h);
    }

    /* ---------- static fields ---------- */
    function ampAt(x, y) {        // complex amplitude [re, im]
      const L = lam(), k = 2 * Math.PI / L;
      if (st.mode === 'slit') {
        if (x < XB) return [Math.cos(k * (x - XB)), Math.sin(k * (x - XB))];
        const M = Math.max(3, Math.ceil(st.w / (L / 6)) + 1), dy = st.w / M;
        let re = 0, im = 0;
        for (let j = 0; j < M; j++) {
          const yj = -st.w / 2 + (j + 0.5) * dy, r = Math.hypot(x - XB, y - yj) + 0.05;
          const a = dy / Math.sqrt(L * r), ph = k * r - Math.PI / 4;
          re += a * Math.cos(ph); im += a * Math.sin(ph);
        }
        return [re, im];
      }
      // double
      let re = 0, im = 0;
      for (const ys of [st.d / 2, -st.d / 2]) {
        const r = Math.hypot(x - XS, y - ys), a = single(r);
        re += a * Math.cos(k * r); im += a * Math.sin(k * r);
      }
      return [re, im];
    }
    const single = r => 1 / Math.sqrt(r / lam() + 0.25) * 0.6;
    function grid(nx, ny) {
      const key = [st.mode, st.f, st.w, st.d, nx, ny].join('|');
      if (gridCache && gridCache.key === key) return gridCache;
      const re = new Float32Array(nx * ny), im = new Float32Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const x = -W / 2 + (i + 0.5) / nx * W, y = -H / 2 + (j + 0.5) / ny * H;
        const blocked = st.mode === 'slit' && Math.abs(x - XB) < 0.4 && Math.abs(y) > st.w / 2;
        const [a, b] = blocked ? [0, 0] : ampAt(x, y);
        re[j * nx + i] = a; im[j * nx + i] = b;
      }
      gridCache = { key, re, im, nx, ny };
      return gridCache;
    }

    /** height field sampler for an nx × ny grid over the tank (row-major, y from −15 to +15) */
    function heights(nx, ny, out) {
      const w = 2 * Math.PI * (st.mode === 'doppler' ? 2 : st.f);
      if (st.mode === 'doppler') {
        const rs = rings(st.t);
        for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
          const x = -W / 2 + (i + 0.5) / nx * W, y = -H / 2 + (j + 0.5) / ny * H;
          out[j * nx + i] = st.run || st.t > 0 ? dopplerH(x, y, rs) : 0;
        }
        return out;
      }
      const g = grid(nx, ny), c = Math.cos(w * st.t), s = Math.sin(w * st.t);
      for (let n = 0; n < nx * ny; n++) out[n] = g.re[n] * c + g.im[n] * s;   // Re(Z e^{−iωt})
      return out;
    }

    /* ---------- observers (Doppler) ---------- */
    function observers() {
      const f = 2, res = { ff: null, fb: null, lf: (C - st.v) / f, lb: (C + st.v) / f };
      if (!(st.run || st.t > 0)) return res;
      const arr = side => {
        const xo = side * XO, ts = [];
        for (let n = 0; n / f <= Math.min(st.t, tStop()); n++) {
          const tn = n / f, ta = tn + Math.abs(xo - xsAt(tn)) / C;
          if (ta <= st.t) ts.push(ta);
        }
        return ts.sort((a, b) => a - b);
      };
      const fr = side => {
        const ts = arr(side);
        if (ts.length < 3) return null;
        const dt = ts[ts.length - 1] - ts[ts.length - 2];
        return dt < 1e-6 ? Infinity : 1 / dt;
      };
      res.ff = fr(1); res.fb = fr(-1);
      if (st.v >= C) res.ff = arr(1).length ? Infinity : null;   // from v = c on, the crests arrive together (or in reverse order after the bang)
      return res;
    }

    function results() {
      const r = { lam: lam() };
      if (st.mode === 'doppler') {
        Object.assign(r, observers());
        r.mach = st.v > C ? Math.asin(C / st.v) * 180 / Math.PI : null;
      }
      if (st.mode === 'double') {
        const [a, b] = ampAt(st.px, st.py);
        const r1 = Math.hypot(st.px - XS, st.py - st.d / 2), r2 = Math.hypot(st.px - XS, st.py + st.d / 2);
        r.amp = Math.hypot(a, b) / single((r1 + r2) / 2);
        r.ds = r1 - r2;
      }
      return r;
    }

    /* ---------- UI ---------- */
    function build(stage, controls) {
      canvas = el('canvas', { width: 400, height: 300, class: 'ripple-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px;cursor:crosshair;image-rendering:auto' });
      ctx = canvas.getContext('2d');
      canvas.addEventListener('click', e => {
        if (st.mode !== 'double' || locked('probe')) return;
        const b = canvas.getBoundingClientRect();
        api_.setProbe((e.clientX - b.left) / b.width * W - W / 2, (e.clientY - b.top) / b.height * H - H / 2);
      });
      stage.append(canvas);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['doppler', 'slit', 'double'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.v = Controls.segmented({ label: () => T_(STR.v), options: [0, 3, 6, 10, 13].map(v => ({ value: v, label: () => `${v} cm/s` })), value: st.v, onChange: v => { st.v = v; resetRun(); update(); } });
      ctl.f = Controls.segmented({ label: () => T_(STR.f), options: [2, 4].map(v => ({ value: v, label: () => `${v} Hz (λ = ${N_(C / v, 1)} cm)` })), value: st.f, onChange: v => { st.f = v; tStill = 0; update(); } });
      ctl.w = Controls.segmented({ label: () => T_(STR.w), options: [1.5, 3, 6, 12].map(v => ({ value: v, label: () => `${N_(v, 1)} cm` })), value: st.w, onChange: v => { st.w = v; tStill = 0; update(); } });
      ctl.d = Controls.segmented({ label: () => T_(STR.d), options: [4, 6, 8].map(v => ({ value: v, label: () => `${v} cm` })), value: st.d, onChange: v => { st.d = v; update(); } });
      ctl.huy = Controls.toggle({ label: () => T_(STR.huy), value: st.huy, onChange: v => { st.huy = !!v; update(); } });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.v.el, ctl.f.el, ctl.w.el, ctl.d.el, ctl.huy.el),
        el('div', { class: 'ray-rec' }, runBtn), readout, note, el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function resetRun() { st.t = 0; st.run = false; }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.px = Math.max(-19, Math.min(19, st.px)); st.py = Math.max(-14, Math.min(14, st.py));
      st.res = results();
      const m = st.mode;
      if (m === 'double') see(`dbl|${st.d}|${C / st.f}`);
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(['doppler', 'slit', 'double'][i]); });
      show(ctl.v, m === 'doppler'); show(ctl.f, m !== 'doppler'); show(ctl.w, m === 'slit'); show(ctl.d, m === 'double'); show(ctl.huy, m === 'slit');
      ['mode', 'v', 'f', 'w', 'd', 'huy'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      runBtn.style.display = m === 'doppler' ? '' : 'none';
      runBtn.disabled = locked('run');
      recBtn.disabled = locked('record') || m === 'slit';
      recBtn.parentNode.style.display = (locked('record') || m === 'slit') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    const fmtF = x => (x == null ? T_(STR.waiting) : !isFinite(x) ? '∞' : `${N_(x, 2)} Hz`);

    function draw() {
      const nx = 200, ny = 150;
      const hs = heights(nx, ny, new Float32Array(nx * ny));
      const img = ctx.createImageData(nx, ny);
      for (let n = 0; n < nx * ny; n++) {
        const v = Math.max(-1, Math.min(1, hs[n]));
        const b = 150 + v * 90;
        img.data[n * 4] = b * 0.55; img.data[n * 4 + 1] = b * 0.78; img.data[n * 4 + 2] = Math.min(255, b * 1.05); img.data[n * 4 + 3] = 255;
      }
      const off = draw.off || (draw.off = document.createElement('canvas'));
      off.width = nx; off.height = ny;
      off.getContext('2d').putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(off, 0, 0, canvas.width, canvas.height);
      const X = x => (x + W / 2) / W * canvas.width, Y = y => (y + H / 2) / H * canvas.height, S = canvas.width / W;
      ctx.lineWidth = 2;
      const r = st.res;
      ctx.font = '600 13px system-ui, sans-serif';
      if (st.mode === 'doppler') {
        ctx.fillStyle = '#c0392b';
        ctx.beginPath(); ctx.arc(X(xsAt(st.t)), Y(0), 6, 0, 2 * Math.PI); ctx.fill();
        [[1, STR.front], [-1, STR.back]].forEach(([s]) => { ctx.fillStyle = '#f1c40f'; ctx.fillRect(X(s * XO) - 5, Y(0) - 5, 10, 10); });
        if (r.mach != null && st.t > 0.5) {
          const xs = xsAt(st.t), a = r.mach * Math.PI / 180, L = 40;
          ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(X(xs), Y(0)); ctx.lineTo(X(xs - L * Math.cos(a)), Y(L * Math.sin(a)));
          ctx.moveTo(X(xs), Y(0)); ctx.lineTo(X(xs - L * Math.cos(a)), Y(-L * Math.sin(a))); ctx.stroke(); ctx.setLineDash([]);
        }
      }
      if (st.mode === 'slit') {
        ctx.fillStyle = '#3a3f46';
        ctx.fillRect(X(XB) - 3, 0, 6, Y(-st.w / 2)); ctx.fillRect(X(XB) - 3, Y(st.w / 2), 6, canvas.height - Y(st.w / 2));
        if (st.huy) {
          const M = Math.max(3, Math.min(9, Math.round(st.w / 1.5) + 1));
          ctx.strokeStyle = 'rgba(255,230,120,0.85)'; ctx.lineWidth = 1.2;
          for (let j = 0; j < M; j++) {
            const yj = -st.w / 2 + (j + 0.5) * st.w / M;
            ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(X(XB), Y(yj), 3, 0, 2 * Math.PI); ctx.fill();
            ctx.beginPath(); ctx.arc(X(XB), Y(yj), lam() * S, -Math.PI / 2, Math.PI / 2); ctx.stroke();
          }
        }
      }
      if (st.mode === 'double') {
        ctx.fillStyle = '#c0392b';
        [st.d / 2, -st.d / 2].forEach(ys => { ctx.beginPath(); ctx.arc(X(XS), Y(ys), 5, 0, 2 * Math.PI); ctx.fill(); });
        ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(X(st.px), Y(st.py), 7, 0, 2 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(st.px) - 11, Y(st.py)); ctx.lineTo(X(st.px) + 11, Y(st.py)); ctx.moveTo(X(st.px), Y(st.py) - 11); ctx.lineTo(X(st.px), Y(st.py) + 11); ctx.stroke();
      }
      // scale bar 5 cm
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(10, canvas.height - 14, 5 * S, 4);
      ctx.fillText('5 cm', 10, canvas.height - 20);

      let s = '';
      if (st.mode === 'doppler') {
        s = `v = ${st.v} cm/s, c = ${C} cm/s, f = 2 Hz  ·  ${T_(STR.front)}: ` + (r.ff === Infinity ? T_(st.v > C ? STR.boomSuper : STR.boom) : fmtF(r.ff)) + `  ·  ${T_(STR.back)}: ${fmtF(r.fb)}`
          + (r.mach != null ? `  ·  ${T_(STR.mach)}: α = ${N_(r.mach, 1)}°` : '');
      }
      if (st.mode === 'slit') s = `λ = ${N_(lam(), 1)} cm  ·  ${T_(STR.w)} = ${N_(st.w, 1)} cm  ·  w / λ = ${N_(st.w / lam(), 1)}`;
      if (st.mode === 'double') s = `λ = ${N_(lam(), 1)} cm, d = ${st.d} cm  ·  ${T_(STR.amp)}: ${N_(r.amp * 100, 0)} %  ·  Δs = ${N_(r.ds, 2)} cm = ${N_(r.ds / lam(), 2)} λ`;
      readout.textContent = s;
      runBtn.textContent = st.run || st.t > 0 ? T_(STR.again) : T_(STR.start);
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = st.mode === 'slit' ? '' : st.mode === 'double' ? T_({ de: 'Im 3D-Bild: Messfühler auf dem Wasser ziehen.', zh: '在 3D 画面中：在水面上拖动探针。', en: 'In the 3D view: drag the probe on the water.' }) + ' ' + T_(STR.clickHint) : T_({ de: 'Im 3D-Bild: Quelle anklicken: starten.', zh: '在 3D 画面中：点击波源：开始运动。', en: 'In the 3D view: click the source: start.' });
      canvas.setAttribute('aria-label', s);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        v: () => row('v', x => `${x.v} cm/s`),
        lf: () => row(`λ ${T_({ de: 'vorn', zh: '前方', en: 'in front' })}`, x => `${N_(x.lf, 1)} cm`),
        lb: () => row(`λ ${T_({ de: 'hinten', zh: '后方', en: 'behind' })}`, x => `${N_(x.lb, 1)} cm`),
        ff: () => row(`f′ ${T_({ de: 'vorn', zh: '前方', en: 'in front' })}`, x => (isFinite(x.ff) ? `${N_(x.ff, 2)} Hz` : '∞')),
        fb: () => row(`f′ ${T_({ de: 'hinten', zh: '后方', en: 'behind' })}`, x => `${N_(x.fb, 2)} Hz`),
        lam: () => row('λ', x => `${N_(x.lam, 1)} cm`),
        dd: () => row('d', x => `${x.d} cm`),
        amp: () => row(T_({ de: 'Ausschlag', zh: '振幅', en: 'Amplitude' }), x => `${N_(x.amp * 100, 0)} %`),
        ds: () => row('Δs', x => `${N_(x.ds, 2)} cm`),
        dsl: () => row('Δs / λ', x => N_(x.ds / x.lam, 2))
      };
      const cols = st.cols || (st.mode === 'doppler' ? ['v', 'lf', 'ff', 'lb', 'fb'] : ['lam', 'dd', 'amp', 'ds', 'dsl']);
      cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt) return;
      const moving = st.mode !== 'doppler' || st.run;
      if (!moving) return;
      st.t += dt;
      if (st.mode === 'doppler' && st.t > tStop() + 40 / C) { st.run = false; }
      if (st.mode === 'doppler' && st.t >= Math.min(tStop(), 1e9) + 0.01 && isFinite(tStop())) see(`dop|${st.v}`);
      if (st.mode === 'doppler' && st.v === 0 && st.t > 4) see('dop|0');
      if (st.mode === 'slit') { tStill += dt; if (tStill > 2) see(`slit|${st.w}|${lam()}`); }
      st.res = results();
      draw();
      if (now - lastNotify > 300 && api) { lastNotify = now; api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      heights, C, XO, XB, XS, W, H, xsAt: t => xsAt(t),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 40); },
      apply(cfg) {
        const re = ['mode', 'v'].some(k => k in cfg && cfg[k] !== st[k]) || cfg.reset;
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        if (re) resetRun();
        tStill = 0;
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { st.mode = m; st.records = []; resetRun(); tStill = 0; } update(); },
      start() { if (locked('run') || st.mode !== 'doppler') return; st.t = 0; st.run = true; lastT = performance.now(); update(); },
      setProbe(x, y) { if (locked('probe') || st.mode !== 'double') return; st.px = Math.round(x * 10) / 10; st.py = Math.round(y * 10) / 10; update(); },
      /** testing aid: advance s seconds at once */
      runFor(s) {
        if (st.mode === 'doppler' && !st.run) { st.t = 0; st.run = true; }
        st.t += s;
        if (st.mode === 'doppler' && isFinite(tStop()) && st.t >= tStop()) see(`dop|${st.v}`);
        if (st.mode === 'doppler' && st.v === 0 && st.t > 4) see('dop|0');
        if (st.mode === 'slit' && s >= 2) see(`slit|${st.w}|${lam()}`);
        update();
      },
      record() {
        if (locked('record')) return;
        st.res = results();
        note.textContent = '';
        let rec;
        if (st.mode === 'doppler') {
          const r = st.res;
          if (r.ff == null || r.fb == null || (st.v > 0 && st.t < Math.min(tStop(), 3))) { note.textContent = T_(STR.needRun); return; }
          rec = { v: st.v, lf: r.lf, lb: r.lb, ff: st.v >= C ? Infinity : 2 * C / (C - st.v), fb: 2 * C / (C + st.v) };
          st.records = st.records.filter(x => x.v !== rec.v);
        } else if (st.mode === 'double') {
          rec = { lam: lam(), d: st.d, amp: st.res.amp, ds: st.res.ds, x: st.px, y: st.py };
        } else return;
        st.records = st.records.concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
