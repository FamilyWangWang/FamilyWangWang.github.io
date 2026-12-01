/* Mechanik – recognising forces by their effects (Kl. 5/6).
   mode 'move'  : a steel ball rolls across a smooth table (60 cm × 40 cm, x −30…30, y −20…20 cm), starting at
                  x = −25 cm with 25 cm/s. A little rolling friction slows it by 1 cm/s² (hardly visible).
                    'none'  : nothing else → (almost) straight on at (almost) constant speed
                    'magnet': a magnet lies 10 cm beside the path (at x = 0, y = 10 cm): attraction a = 1200 cm³/s² / r²
                              → the path bends towards the magnet (about 23°), the ball does not get stuck
                    'block' : a heavy wooden block at x = 13 cm: the ball bounces back with half its speed
                    'push'  : at x = 0 a short tap from behind doubles the speed (25 → 50 cm/s)
                    'side'  : at x = 0 a short tap from the side (+y, 20 cm/s) changes the direction
   mode 'deform': a weight (2 N) is put on / taken off a spring (k = 50 N/m: 4 cm longer, springs back), a foam
                  cube (1.5 cm squashed, springs back) or a ball of modelling clay (squashed 1 cm, stays squashed).
   This file holds the physics, the controls and the 2D view (canvas); sims/forces3d.js renders 3D.

   apply(cfg) keys: mode, modes, scen, scens, obj, records, locked (any of 'mode','scen','run','obj','load')
   state: seen ('mv|<scen>' after a run has ended, 'df|<obj>|on', 'df|<obj>|off'), t, run, x, y, vx, vy, path,
          load (bool), clay (permanent squash, cm) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const W = 60, H = 40, V0 = 25, KM = 1200, MY = 10, XB = 13, FR = 1;
  const SCENS = ['none', 'magnet', 'block', 'push', 'side'], OBJS = ['spring', 'foam', 'clay'], MODES = ['move', 'deform'];

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    move:  { de: 'Rollende Kugel', zh: '滚动的小球', en: 'Rolling ball' },
    deform:{ de: 'Verformen', zh: '形变', en: 'Deforming' },
    scen:  { de: 'Was passiert unterwegs?', zh: '途中发生什么？', en: 'What happens on the way?' },
    none:  { de: 'nichts', zh: '什么也没有', en: 'nothing' },
    magnet:{ de: 'Magnet daneben', zh: '旁边有磁铁', en: 'magnet beside it' },
    block: { de: 'Holzklotz im Weg', zh: '路上有木块', en: 'wooden block in the way' },
    push:  { de: 'Stoß von hinten', zh: '从后面推一下', en: 'tap from behind' },
    side:  { de: 'Stoß von der Seite', zh: '从侧面推一下', en: 'tap from the side' },
    roll:  { de: '▶ Kugel anstoßen', zh: '▶ 推动小球', en: '▶ Start the ball' },
    obj:   { de: 'Gegenstand', zh: '物体', en: 'Object' },
    spring:{ de: 'Schraubenfeder', zh: '弹簧', en: 'coil spring' },
    foam:  { de: 'Schaumstoffwürfel', zh: '泡沫块', en: 'foam cube' },
    clay:  { de: 'Knetkugel', zh: '橡皮泥球', en: 'ball of clay' },
    put:   { de: '⬇ Wägestück auflegen / anhängen', zh: '⬇ 放上 / 挂上砝码', en: '⬇ Put on / hang on the weight' },
    take:  { de: '⬆ Wägestück wegnehmen', zh: '⬆ 拿走砝码', en: '⬆ Take the weight off' },
    newClay: { de: 'neue Knetkugel', zh: '换一个新的橡皮泥球', en: 'new ball of clay' },
    speed: { de: 'Geschwindigkeit', zh: '速度', en: 'Speed' },
    hint: {
      move:   { de: 'Im 3D-Bild: die Kugel anklicken, um sie anzustoßen.', zh: '在 3D 画面中：点击小球推动它。', en: 'In the 3D view: click the ball to start it.' },
      deform: { de: 'Im 3D-Bild: das Wägestück anklicken.', zh: '在 3D 画面中：点击砝码。', en: 'In the 3D view: click the weight.' }
    }
  };

  window.Sims = window.Sims || {};
  window.Sims.forces = function (init) {
    const st = Object.assign({ mode: 'move', modes: MODES.slice(), scen: 'none', scens: SCENS.slice(), obj: 'spring',
      t: 0, run: false, x: -25, y: 0, vx: 0, vy: 0, path: [], done: false, tapped: false, load: false, clay: 0,
      records: [], locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, readout, runBtn, loadBtn, newBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };

    function resetBall() { st.x = -25; st.y = 0; st.vx = 0; st.vy = 0; st.t = 0; st.path = [[st.x, st.y]]; st.run = false; st.done = false; st.tapped = false; }
    function stepBall(dt) {
      if (!st.run) return;
      let ax = 0, ay = 0;
      if (st.scen === 'magnet') { const dx = -st.x, dy = MY - st.y, r = Math.hypot(dx, dy); const a = KM / (r * r); ax += a * dx / r; ay += a * dy / r; }
      st.vx += ax * dt; st.vy += ay * dt;
      const v = Math.hypot(st.vx, st.vy);
      if (v > 0) { const dv = Math.min(v, FR * dt); st.vx -= st.vx / v * dv; st.vy -= st.vy / v * dv; }
      const xOld = st.x;
      st.x += st.vx * dt; st.y += st.vy * dt; st.t += dt;
      if (st.scen === 'block' && st.vx > 0 && st.x >= XB - 1.2) { st.x = XB - 1.2; st.vx = -0.5 * st.vx; }
      if (!st.tapped && xOld < 0 && st.x >= 0) {
        if (st.scen === 'push') { st.vx = 2 * V0; st.tapped = true; }
        if (st.scen === 'side') { st.vy = 20; st.tapped = true; }
      }
      if (st.path.length === 0 || Math.hypot(st.x - st.path[st.path.length - 1][0], st.y - st.path[st.path.length - 1][1]) > 0.4) st.path.push([st.x, st.y]);
      if (Math.abs(st.x) > W / 2 - 1 || Math.abs(st.y) > H / 2 - 1 || st.t > 8) { st.run = false; st.done = true; see(`mv|${st.scen}`); }
    }
    const deformCm = () => {
      if (st.obj === 'spring') return st.load ? 4 : 0;
      if (st.obj === 'foam') return st.load ? 1.5 : 0;
      return st.load ? Math.max(1, st.clay) : st.clay;
    };

    /* ---------- UI ---------- */
    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 540, class: 'forces-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px' });
      ctx = canvas.getContext('2d');
      stage.append(canvas);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: MODES.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.scen = Controls.segmented({ label: () => T_(STR.scen), options: SCENS.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.scen, onChange: v => { st.scen = v; resetBall(); update(); } });
      ctl.obj = Controls.segmented({ label: () => T_(STR.obj), options: OBJS.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.obj, onChange: v => { st.obj = v; st.load = false; update(); } });
      runBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.start() });
      loadBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.toggleLoad() });
      newBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { st.clay = 0; st.load = false; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.scen.el, ctl.obj.el), el('div', { class: 'ray-rec' }, runBtn, loadBtn, newBtn), readout, hint);
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (!st.scens.includes(st.scen)) st.scen = st.scens[0];
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      [...ctl.scen.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.scens.includes(SCENS[i]); });
      show(ctl.scen, m === 'move' && st.scens.length > 1); show(ctl.obj, m === 'deform');
      ['mode', 'scen', 'obj'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || (k === 'scen' && st.run)); });
      runBtn.style.display = m === 'move' ? '' : 'none'; runBtn.disabled = locked('run') || st.run;
      loadBtn.style.display = m === 'deform' ? '' : 'none'; loadBtn.disabled = locked('load');
      newBtn.style.display = m === 'deform' && st.obj === 'clay' && st.clay > 0 && !st.load ? '' : 'none';
      draw();
      if (!silent && api) api.changed();
    }

    function arrow(x1, y1, x2, y2, col, w = 4, head = 14) {
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - head * Math.cos(a - 0.4), y2 - head * Math.sin(a - 0.4)); ctx.lineTo(x2 - head * Math.cos(a + 0.4), y2 - head * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill();
    }
    function label(s, x, y, col = '#e8eaec', align = 'center', size = 22) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }

    function draw() {
      const w = canvas.width, h = canvas.height;
      ctx.save();
      if (st.mode === 'move') {
        const S = w / W, X = x => (x + W / 2) * S, Y = y => h / 2 - y * S * 0.9 * (H / W) * (w / h);
        const Yf = y => h / 2 - y * (h / H);
        ctx.fillStyle = '#c9b48a'; ctx.fillRect(0, 0, w, h);
        if (st.scen === 'magnet') { ctx.fillStyle = '#c0392b'; ctx.fillRect(X(-3), Yf(MY + 1.5), 3 * S, 3 * S); ctx.fillStyle = '#2e7d32'; ctx.fillRect(X(0), Yf(MY + 1.5), 3 * S, 3 * S); label('N', X(-1.5), Yf(MY), '#fff'); label('S', X(1.5), Yf(MY), '#fff'); }
        if (st.scen === 'block') { ctx.fillStyle = '#8d5a2b'; ctx.fillRect(X(XB), Yf(8), 8 * S, 16 * (h / H)); }
        if (st.scen === 'push' || st.scen === 'side') { ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h); ctx.stroke(); ctx.setLineDash([]); }
        ctx.strokeStyle = 'rgba(40,60,120,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); st.path.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Yf(y)) : ctx.moveTo(X(x), Yf(y)))); ctx.stroke();
        const g = ctx.createRadialGradient(X(st.x) - 4, Yf(st.y) - 4, 2, X(st.x), Yf(st.y), 13);
        g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#6b737c');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(X(st.x), Yf(st.y), 13, 0, 2 * Math.PI); ctx.fill();
        const v = Math.hypot(st.vx, st.vy);
        if (v > 0.5) arrow(X(st.x), Yf(st.y), X(st.x) + st.vx * 2.4, Yf(st.y) - st.vy * 2.4 * (h / H) / S, '#1f5fd6', 4, 12);
        label('10 cm', 20 + 5 * S, h - 20, '#3a3f46', 'center', 18);
        ctx.fillStyle = '#3a3f46'; ctx.fillRect(20, h - 40, 10 * S, 5);
        readout.textContent = `${T_(STR.speed)}: ${N_(v, 0)} cm/s`;
      } else {
        ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
        const base = h - 60, cx = w / 2, d = deformCm(), S = 18;
        ctx.fillStyle = '#3a3f46'; ctx.fillRect(cx - 200, base, 400, 12);
        if (st.obj === 'spring') {
          const top = 60, len = (12 + d) * S, n = 14;
          ctx.fillStyle = '#7d8790'; ctx.fillRect(cx - 120, top - 14, 240, 14);
          ctx.strokeStyle = '#cfd6dd'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx, top);
          for (let i = 1; i <= n * 2; i++) ctx.lineTo(cx + (i % 2 ? 26 : -26), top + len * i / (n * 2));
          ctx.lineTo(cx, top + len); ctx.stroke();
          if (st.load) { ctx.fillStyle = '#9aa2ab'; ctx.fillRect(cx - 30, top + len, 60, 50); label('2 N', cx, top + len + 25, '#1d232b'); arrow(cx, top + len + 60, cx, top + len + 130, '#e74c3c'); }
          label(`${T_({ de: 'Verlängerung', zh: '伸长量', en: 'Extension' })}: ${N_(d, 1)} cm`, w - 40, 60, '#e8eaec', 'right');
        } else {
          const hh = (st.obj === 'foam' ? 6 : 5) * S - d * S, ww = (st.obj === 'foam' ? 6 : 5) * S + d * S * (st.obj === 'clay' ? 1.2 : 0.2);
          ctx.fillStyle = st.obj === 'foam' ? '#f2d16b' : '#4caf50';
          if (st.obj === 'clay') { ctx.beginPath(); ctx.ellipse(cx, base - hh / 2, ww / 2, hh / 2, 0, 0, 2 * Math.PI); ctx.fill(); } else ctx.fillRect(cx - ww / 2, base - hh, ww, hh);
          if (st.load) { ctx.fillStyle = '#9aa2ab'; ctx.fillRect(cx - 30, base - hh - 50, 60, 50); label('2 N', cx, base - hh - 25, '#1d232b'); arrow(cx, base - hh - 120, cx, base - hh - 56, '#e74c3c'); }
          label(`${T_({ de: 'Zusammengedrückt um', zh: '被压扁了', en: 'Squashed by' })}: ${N_(d, 1)} cm`, w - 40, 60, '#e8eaec', 'right');
        }
        readout.textContent = `${T_(STR[st.obj])}: ${st.load ? '2 N' : '–'}`;
      }
      ctx.restore();
      runBtn.textContent = T_(STR.roll); loadBtn.textContent = st.load ? T_(STR.take) : T_(STR.put); newBtn.textContent = T_(STR.newClay);
      hint.textContent = T_(STR.hint[st.mode]);
      canvas.setAttribute('aria-label', readout.textContent);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0;
      lastT = now;
      if (!dt || st.mode !== 'move' || !st.run) return;
      for (let i = 0; i < 10; i++) stepBall(dt / 10);
      draw();
      if (!st.run || now - lastNotify > 300) { lastNotify = now; update(); }
    }

    const api_ = {
      get state() { return st; },
      W, H, MY, XB, deformCm,
      mount(stage, controls, a) { api = a; build(stage, controls); resetBall(); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (!cfg.locked) st.locked = [];
        if ('scen' in cfg || 'mode' in cfg) resetBall();
        if ('obj' in cfg || 'mode' in cfg) st.load = false;
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; st.mode = m; resetBall(); st.load = false; update(); },
      start() { if (locked('run') || st.mode !== 'move' || st.run) return; resetBall(); st.vx = V0; st.run = true; lastT = performance.now(); update(); },
      toggleLoad() {
        if (locked('load') || st.mode !== 'deform') return;
        st.load = !st.load;
        if (st.load && st.obj === 'clay') st.clay = Math.max(st.clay, 1);
        see(`df|${st.obj}|${st.load ? 'on' : 'off'}`);
        update();
      },
      /** testing aid: let the ball run to the end at once */
      runFor(s) { if (st.mode !== 'move') return; if (!st.run) { resetBall(); st.vx = V0; st.run = true; } for (let t = 0; t < s && st.run; t += 0.005) stepBall(0.005); update(); },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
