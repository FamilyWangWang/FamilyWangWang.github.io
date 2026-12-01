/* Elektrizität – magnets, magnetic fields and the electromagnet. Three set-ups:
   'poles'  A bar magnet lies fixed on the left; a second one rides on a small car on a track and can be turned round.
            Released, the car rolls towards the fixed magnet (unlike poles facing) or away from it (like poles).
            Below, test objects can be held to the magnet: only iron, steel, nickel (and a steel-cored coin) are attracted.
   'field'  Magnets lie under a glass plate sprinkled with iron filings; a small compass can be moved around.
            Arrangements: one bar magnet, two bar magnets N–S (unlike poles), N–N (like poles), a horseshoe magnet, none.
   'coil'   A coil (100 / 200 / 400 turns) with a current 0…2 A (either direction) and an optional iron core; it lifts
            paper clips and turns the compass.
   Model: every pole is a point "magnetic charge" ±q in the plane, B = Σ q · r / |r|³ (dipole-like), plus a weak
   uniform earth field pointing north (screen up). The coil acts like a bar magnet of strength ∝ N · I (× 40 with iron
   core). The number of clips a magnet holds grows with its pole strength (an empirical rule, not a calculation).
   This file holds the logic, the controls and the 2D view (field lines); sims/magnet3d.js renders 3D.

   apply(cfg) keys: mode, flip (bool, car magnet turned round), carX (released position, run), obj (test object),
                    arr ('one'|'ns'|'nn'|'horse'|'none'), cx, cy (compass position, units), N, I (A), core (bool),
                    locked (any of 'mode','flip','run','obj','arr','compass','N','I','core'), records
   state.res = { carState ('rest'|'attract'|'repel'), attracted (bool, test object), angle (compass needle, rad,
                 0 = north), B (relative), clips } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const OBJS = {
    nail:   { mag: true,  name: { de: 'Eisennagel', zh: '铁钉', en: 'iron nail' } },
    clip:   { mag: true,  name: { de: 'Büroklammer (Stahl)', zh: '回形针（钢）', en: 'paper clip (steel)' } },
    nickel: { mag: true,  name: { de: 'Nickelblech', zh: '镍片', en: 'nickel sheet' } },
    coin:   { mag: true,  name: { de: '5-Cent-Münze', zh: '5 欧分硬币', en: '5-cent coin' } },
    cu:     { mag: false, name: { de: 'Kupferdraht', zh: '铜丝', en: 'copper wire' } },
    alu:    { mag: false, name: { de: 'Alufolie', zh: '铝箔', en: 'aluminium foil' } },
    brass:  { mag: false, name: { de: 'Messingschraube', zh: '黄铜螺丝', en: 'brass screw' } },
    wood:   { mag: false, name: { de: 'Holzstab', zh: '木棒', en: 'wooden stick' } },
    plast:  { mag: false, name: { de: 'Kunststofflineal', zh: '塑料尺', en: 'plastic ruler' } },
    glass:  { mag: false, name: { de: 'Glasmurmel', zh: '玻璃球', en: 'glass marble' } }
  };
  const ARRS = ['one', 'ns', 'nn', 'horse', 'none'];
  const EARTH = 0.012;

  const STR = {
    mode:  { de: 'Versuch', zh: '实验', en: 'Experiment' },
    poles: { de: 'Pole', zh: '磁极', en: 'Poles' },
    field: { de: 'Magnetfeld', zh: '磁场', en: 'Magnetic field' },
    coil:  { de: 'Elektromagnet', zh: '电磁铁', en: 'Electromagnet' },
    flip:  { de: 'Wagenmagnet umdrehen', zh: '把小车上的磁铁调转方向', en: 'Turn the car magnet round' },
    run:   { de: '▶ Wagen loslassen', zh: '▶ 松开小车', en: '▶ Release the car' },
    back:  { de: '⟲ Wagen zurückstellen', zh: '⟲ 把小车放回原处', en: '⟲ Put the car back' },
    obj:   { de: 'An den Magneten halten', zh: '拿到磁铁旁边', en: 'Hold to the magnet' },
    arr:   { de: 'Anordnung', zh: '摆放方式', en: 'Arrangement' },
    one:   { de: 'ein Stabmagnet', zh: '一根条形磁铁', en: 'one bar magnet' },
    ns:    { de: 'zwei: N gegenüber S', zh: '两根：N 对 S', en: 'two: N facing S' },
    nn:    { de: 'zwei: N gegenüber N', zh: '两根：N 对 N', en: 'two: N facing N' },
    horse: { de: 'Hufeisenmagnet', zh: '蹄形磁铁', en: 'horseshoe magnet' },
    none:  { de: 'kein Magnet', zh: '没有磁铁', en: 'no magnet' },
    N:     { de: 'Windungszahl', zh: '线圈匝数', en: 'Number of turns' },
    I:     { de: 'Stromstärke (Vorzeichen = Richtung)', zh: '电流（正负号表示方向）', en: 'Current (sign = direction)' },
    core:  { de: 'Eisenkern', zh: '铁芯', en: 'Iron core' },
    attract:{ de: 'Die Magnete ziehen sich an – der Wagen rollt zum festen Magneten.', zh: '两块磁铁相互吸引——小车向固定的磁铁滚去。', en: 'The magnets attract – the car rolls towards the fixed magnet.' },
    repel: { de: 'Die Magnete stoßen sich ab – der Wagen rollt weg.', zh: '两块磁铁相互排斥——小车滚开了。', en: 'The magnets repel – the car rolls away.' },
    yes:   { de: 'wird angezogen', zh: '被吸引', en: 'is attracted' },
    no:    { de: 'wird nicht angezogen', zh: '不被吸引', en: 'is not attracted' },
    needle:{ de: 'Kompassnadel (Nordpol rot) zeigt nach', zh: '指南针（红色为 N 极）指向', en: 'Compass needle (north end red) points' },
    clips: { de: 'Gehaltene Büroklammern', zh: '吸住的回形针', en: 'Paper clips held' },
    top:   { de: 'Draufsicht mit Feldlinien', zh: '俯视图和磁感线', en: 'Top view with field lines' },
    hint:  { de: 'Im 3D-Bild: Kompass über die Glasplatte ziehen; Klick auf den Wagenmagneten dreht ihn um; Klick auf einen Gegenstand hält ihn an den Magneten.',
             zh: '在 3D 画面中：在玻璃板上拖动指南针；点击小车上的磁铁可以把它调转；点击一个物体，把它拿到磁铁旁边。',
             en: 'In the 3D view: drag the compass over the glass plate; click the car magnet to turn it round; click an object to hold it to the magnet.' }
  };
  const dirName = a => {
    const d = ((a * 180 / Math.PI) % 360 + 360) % 360;
    const names = [['N', '北', 'N'], ['NO', '东北', 'NE'], ['O', '东', 'E'], ['SO', '东南', 'SE'], ['S', '南', 'S'], ['SW', '西南', 'SW'], ['W', '西', 'W'], ['NW', '西北', 'NW']];
    const n = names[Math.round(d / 45) % 8];
    return { de: n[0], zh: n[1], en: n[2] };
  };

  /* Poles of the current arrangement: [{x, y, q}] (units: 1 = 10 cm; q > 0 = north pole). */
  function poles(st) {
    if (st.mode === 'coil') {
      const k = st.N * st.I / 200 * (st.core ? 1 : 0.025);   // pole strength, 1 = strong bar magnet
      return k === 0 ? [] : [{ x: 0.9, y: 0, q: k }, { x: -0.9, y: 0, q: -k }];
    }
    switch (st.arr) {
      case 'one': return [{ x: 0.9, y: 0, q: 1 }, { x: -0.9, y: 0, q: -1 }];
      case 'ns': return [{ x: -0.5, y: 0, q: 1 }, { x: -2.3, y: 0, q: -1 }, { x: 0.5, y: 0, q: -1 }, { x: 2.3, y: 0, q: 1 }];
      case 'nn': return [{ x: -0.5, y: 0, q: 1 }, { x: -2.3, y: 0, q: -1 }, { x: 0.5, y: 0, q: 1 }, { x: 2.3, y: 0, q: -1 }];
      case 'horse': return [{ x: -0.5, y: 0.9, q: 1 }, { x: 0.5, y: 0.9, q: -1 }];
      default: return [];
    }
  }
  function field(ps, x, y, earth = true) {
    let bx = 0, by = earth ? EARTH : 0;
    ps.forEach(p => { const dx = x - p.x, dy = y - p.y, r2 = dx * dx + dy * dy + 0.02, r3 = r2 * Math.sqrt(r2); bx += p.q * dx / r3; by += p.q * dy / r3; });
    return [bx, by];
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  window.Sims = window.Sims || {};
  window.Sims.magnet = function (init) {
    const st = Object.assign({ mode: 'poles', flip: false, car: 'rest', carT: 0, obj: null, objs: Object.keys(OBJS), tested: [], arr: 'one', arrs: ARRS.slice(),
      cx: 0, cy: -1.6, N: 200, I: 0, core: true, records: [], locked: [], seen: [], visits: [] }, init);
    let api, svg, ctl = {}, readout, runBtn, objBox, objCap, hint, timer = 0, lastT = 0;
    const locked = k => st.locked.includes(k);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 300', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['poles', 'field', 'coil'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => { st.mode = v; update(); } });
      ctl.flip = Controls.toggle({ label: () => T_(STR.flip), value: st.flip, onChange: v => { st.flip = v; st.car = 'rest'; update(); } });
      ctl.arr = Controls.segmented({ label: () => T_(STR.arr), options: ARRS.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.arr, onChange: v => { st.arr = v; update(); } });
      ctl.N = Controls.segmented({ label: () => T_(STR.N), options: [100, 200, 400].map(v => ({ value: v, label: () => String(v) })), value: st.N, onChange: v => { st.N = v; update(); } });
      ctl.I = Controls.slider({ label: () => T_(STR.I), min: -2, max: 2, step: 0.5, value: st.I, format: v => `${I18N.num(v, 1)} A`, onChange: v => { st.I = v; update(); } });
      ctl.core = Controls.toggle({ label: () => T_(STR.core), value: st.core, onChange: v => { st.core = v; update(); } });
      ['arr'].forEach(k => ctl[k].el.classList.add('is-many'));
      runBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => (st.car === 'rest' ? api_.release() : api_.carBack()) });
      objCap = el('span', { class: 'ctl-label' });
      objBox = el('div', { class: 'seg', role: 'group' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.flip.el, ctl.arr.el, ctl.N.el, ctl.I.el, ctl.core.el,
        el('div', { class: 'ctl ctl-seg is-many' }, objCap, objBox)), el('div', { class: 'ray-rec' }, runBtn), readout, hint);
    }

    function compute() {
      const r = {};
      r.carState = st.car;
      r.attracted = st.obj ? OBJS[st.obj].mag : null;
      const ps = poles(st);
      const [bx, by] = field(ps, st.cx, st.cy);
      r.angle = Math.atan2(bx, by);         // 0 = north (screen up), positive = clockwise towards east
      r.B = Math.hypot(...field(ps, st.cx, st.cy, false));
      const k = st.mode === 'coil' ? Math.abs(st.N * st.I / 200 * (st.core ? 1 : 0.025)) : 0;
      r.clips = Math.min(12, Math.floor(k * 4 + 1e-9));
      r.pole = st.mode === 'coil' && st.I !== 0 ? (st.I > 0 ? 'N' : 'S') : null;   // pole at the right-hand end
      st.res = r;
    }

    function update(silent) {
      if (st.obj && !st.tested.includes(st.obj)) st.tested = st.tested.concat(st.obj);
      compute();
      const key = `${st.mode}|${st.arr}|${st.N}|${st.I}|${st.core}`;
      if (!st.seen.includes(key)) st.seen = st.seen.concat(key);
      draw();
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode'));
      ctl.flip.set(st.flip); ctl.flip.disable(locked('flip') || st.car !== 'rest');
      ctl.arr.set(st.arr); ctl.arr.disable(locked('arr'));
      ctl.N.set(st.N); ctl.N.disable(locked('N'));
      ctl.I.set(st.I); ctl.I.disable(locked('I'));
      ctl.core.set(st.core); ctl.core.disable(locked('core'));
      const m = st.mode;
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.flip.el.style.display = runBtn.style.display = m === 'poles' ? '' : 'none';
      objBox.parentNode.style.display = m === 'poles' && st.showObjs ? '' : 'none';
      ctl.arr.el.style.display = m === 'field' ? '' : 'none';
      ctl.arr.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.arrs.includes(ARRS[i]); });
      ctl.N.el.style.display = ctl.I.el.style.display = ctl.core.el.style.display = m === 'coil' ? '' : 'none';
      runBtn.disabled = locked('run');
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };
    function barMagnet(cx, cy, len, flip, sc) {
      const h = 0.36 * sc, w = len * sc;
      const left = flip ? 'N' : 'S', right = flip ? 'S' : 'N';
      S('rect', { x: cx - w / 2, y: cy - h / 2, width: w / 2, height: h, fill: left === 'N' ? '#d23a2f' : '#2e8b57' }, svg);
      S('rect', { x: cx, y: cy - h / 2, width: w / 2, height: h, fill: right === 'N' ? '#d23a2f' : '#2e8b57' }, svg);
      txt(cx - w / 4, cy + 6, left, { fill: '#fff', 'font-weight': 700 });
      txt(cx + w / 4, cy + 6, right, { fill: '#fff', 'font-weight': 700 });
    }

    function drawField() {
      const cx0 = 320, cy0 = 160, sc = 55;            // 1 unit = 55 px
      const X = x => cx0 + x * sc, Y = y => cy0 - y * sc;
      const ps = poles(st);
      txt(cx0, 18, T_(STR.top));
      S('rect', { x: 20, y: 30, width: 600, height: 260, rx: 8, fill: 'var(--surface)', stroke: 'var(--line)' }, svg);
      // field lines from the north poles (and from the south poles backwards where needed)
      const lines = [];
      ps.filter(p => p.q > 0).forEach(p => {
        const n = Math.max(8, Math.round(14 * Math.min(1.5, Math.abs(p.q))));
        for (let k = 0; k < n; k++) {
          const a = (k + 0.5) / n * Math.PI * 2;
          let x = p.x + Math.cos(a) * 0.12, y = p.y + Math.sin(a) * 0.12;
          const pts = [[x, y]];
          for (let i = 0; i < 400; i++) {
            const [bx, by] = field(ps, x, y, false), b = Math.hypot(bx, by) || 1;
            x += bx / b * 0.05; y += by / b * 0.05;
            pts.push([x, y]);
            if (ps.some(q => q.q < 0 && Math.hypot(x - q.x, y - q.y) < 0.1) || Math.abs(x) > 5.6 || Math.abs(y) > 2.4) break;
          }
          lines.push(pts);
        }
      });
      if (!ps.some(p => p.q > 0) && st.mode !== 'coil') {
        for (let x = -5; x <= 5; x += 1) lines.push([[x, -2.3], [x, 2.3]]);    // earth field only: straight lines north
      }
      lines.forEach(pts => S('polyline', { points: pts.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' '), fill: 'none', stroke: 'var(--muted)', 'stroke-width': 1.1, opacity: 0.8 }, svg));
      // magnets
      if (st.mode === 'coil') {
        S('rect', { x: X(-0.9), y: Y(0.35), width: 1.8 * sc, height: 0.7 * sc, fill: 'none', stroke: '#c8743a', 'stroke-width': 3 }, svg);
        for (let i = 0; i < 12; i++) S('line', { x1: X(-0.85 + i * 0.155), y1: Y(0.35), x2: X(-0.85 + i * 0.155 + 0.08), y2: Y(-0.35), stroke: '#c8743a', 'stroke-width': 2 }, svg);
        if (st.core) S('rect', { x: X(-1.1), y: Y(0.12), width: 2.2 * sc, height: 0.24 * sc, fill: '#7d848c' }, svg);
        if (st.res.pole) { txt(X(1.25), Y(0) + 6, st.res.pole, { 'font-weight': 700, fill: st.res.pole === 'N' ? '#d23a2f' : '#2e8b57' }); txt(X(-1.25), Y(0) + 6, st.res.pole === 'N' ? 'S' : 'N', { 'font-weight': 700, fill: st.res.pole === 'N' ? '#2e8b57' : '#d23a2f' }); }
      } else if (st.arr === 'one') barMagnet(X(0), Y(0), 2.0, false, sc);
      else if (st.arr === 'ns' || st.arr === 'nn') { barMagnet(X(-1.4), Y(0), 2.0, false, sc); barMagnet(X(1.4), Y(0), 2.0, st.arr === 'nn', sc); }
      else if (st.arr === 'horse') {
        S('path', { d: `M${X(-0.5)},${Y(1.0)} L${X(-0.5)},${Y(-0.2)} A${0.5 * sc},${0.5 * sc} 0 0 0 ${X(0.5)},${Y(-0.2)} L${X(0.5)},${Y(1.0)}`, fill: 'none', stroke: '#888', 'stroke-width': 18 }, svg);
        txt(X(-0.5), Y(1.0) + 6, 'N', { fill: '#d23a2f', 'font-weight': 700 }); txt(X(0.5), Y(1.0) + 6, 'S', { fill: '#2e8b57', 'font-weight': 700 });
      }
      // compass
      const a = st.res.angle, cxp = X(st.cx), cyp = Y(st.cy);
      S('circle', { cx: cxp, cy: cyp, r: 16, fill: 'var(--surface)', stroke: 'var(--text, #333)', 'stroke-width': 2 }, svg);
      S('line', { x1: cxp, y1: cyp, x2: cxp + Math.sin(a) * 13, y2: cyp - Math.cos(a) * 13, stroke: '#d23a2f', 'stroke-width': 3.5 }, svg);
      S('line', { x1: cxp, y1: cyp, x2: cxp - Math.sin(a) * 13, y2: cyp + Math.cos(a) * 13, stroke: '#7d848c', 'stroke-width': 3.5 }, svg);
      txt(600, 48, '↑ N', { 'text-anchor': 'end' });
    }

    function drawPoles() {
      const sc = 50;
      txt(320, 18, T_(STR.poles));
      S('line', { x1: 40, y1: 150, x2: 600, y2: 150, stroke: 'var(--muted)', 'stroke-width': 3 }, svg);
      barMagnet(120, 130, 2.0, false, sc);    // fixed: S left, N right
      const pos = 330 + (st.car === 'attract' ? -100 * Math.min(1, st.carT) : st.car === 'repel' ? 220 * Math.min(1, st.carT) : 0);
      S('rect', { x: pos - 55, y: 140, width: 110, height: 12, rx: 3, fill: 'var(--muted)' }, svg);
      [pos - 35, pos + 35].forEach(x => S('circle', { cx: x, cy: 156, r: 7, fill: 'var(--text, #333)' }, svg));
      barMagnet(pos, 130, 2.0, !st.flip, sc);  // car magnet: normally N facing left (towards the fixed N) → repel
      if (st.obj) {
        const ok = OBJS[st.obj].mag;
        txt(320, 225, `${T_(OBJS[st.obj].name)} ${T_(ok ? STR.yes : STR.no)}`, { 'font-weight': 700, fill: ok ? '#1a9a4a' : 'var(--muted)' });
      }
    }

    function draw() {
      svg.innerHTML = '';
      if (st.mode === 'poles') drawPoles(); else drawField();
      const r = st.res;
      if (st.mode === 'poles') {
        readout.textContent = st.car === 'attract' ? T_(STR.attract) : st.car === 'repel' ? T_(STR.repel) : '';
        runBtn.textContent = T_(st.car === 'rest' ? STR.run : STR.back);
      } else {
        readout.textContent = `${T_(STR.needle)}: ${T_(dirName(r.angle))}` + (st.mode === 'coil' ? `  ·  ${T_(STR.clips)}: ${r.clips}` : '');
      }
      readout.style.display = readout.textContent ? '' : 'none';
      objCap.textContent = T_(STR.obj);
      objBox.innerHTML = '';
      st.objs.forEach(k => {
        const b = el('button', { type: 'button', 'aria-pressed': String(st.obj === k), onclick: () => api_.hold(k) }, T_(OBJS[k].name));
        b.disabled = locked('obj');
        objBox.append(b);
      });
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent || T_(STR[st.mode]));
    }

    function tick() {
      const now = performance.now(), dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (st.mode === 'poles' && st.car !== 'rest' && st.carT < 1) { st.carT = Math.min(1, st.carT + dt * 1.6); draw(); if (st.carT >= 1 && api) api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      OBJS, poles, field,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (!cfg.locked) st.locked = [];
        if ('flip' in cfg || 'mode' in cfg) { st.car = 'rest'; st.carT = 0; }
        update(true);
      },
      release() {
        if (locked('run') || st.car !== 'rest') return;
        st.car = st.flip ? 'attract' : 'repel'; st.carT = 0; lastT = performance.now();
        if (!st.seen.includes('car:' + st.car)) st.seen = st.seen.concat('car:' + st.car);
        update();
      },
      carBack() { if (locked('run')) return; st.car = 'rest'; st.carT = 0; update(); },
      flipCar() { if (locked('flip') || st.car !== 'rest') return; st.flip = !st.flip; update(); },
      hold(k) { if (locked('obj') || !st.objs.includes(k)) return; st.obj = st.obj === k ? null : k; update(); },
      moveCompass(x, y) {
        if (locked('compass')) return;
        st.cx = Math.max(-5.2, Math.min(5.2, x)); st.cy = Math.max(-2.2, Math.min(2.2, y));
        poles(st).forEach(p => { if (Math.hypot(st.cx - p.x, st.cy - p.y) < 0.9) { const v = (p.q > 0 ? 'N' : 'S') + '@' + st.mode + st.arr; if (!st.visits.includes(v)) st.visits = st.visits.concat(v); } });
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
