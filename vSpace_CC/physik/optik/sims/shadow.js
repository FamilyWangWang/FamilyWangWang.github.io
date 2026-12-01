/* Optik – shadow bench: lamp(s), a ball (or a slit plate) and a white screen, seen from above.
   This file holds the geometry, the controls, the 2D top view and the picture on the screen.
   sims/shadow3d.js renders the same state on a 3D lab table with real shadows.

   Lengths in cm. Lamps stand at bench mark 0 (two lamps: side by side, `sep` apart),
   the ball / slit plate at distance d, the screen at S = 120.
   mode 'shadow': ball, 1 or 2 lamps → shadow, umbra (Kernschatten), penumbra (Halbschatten)
   mode 'slit'  : plate with a vertical slit of width w → light bundle and bright stripe
   mode 'see'   : lamp, ball and an eye; a card can block the light path

   apply(cfg) keys: mode, lamps (1|2), sep, d, w, on (bool), card ('none'|'lamp'|'eye'), records [{d, B}],
                    locked (any of 'lamps','sep','d','w','on','card','record') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';

  const S = 120;            // lamp → screen
  const G = 8;              // ball diameter
  const SCR_W = 60, SCR_H = 44;
  const EYE = [28, -22];     // eye position relative to the ball (see mode)
  const SLOT = 12;          // height of the slit opening

  const STR = {
    lamps:  { de: 'Lampen', zh: '灯', en: 'Lamps' },
    sep:    { de: 'Abstand der Lampen', zh: '两灯间距', en: 'Distance between the lamps' },
    d:      { de: 'Ball: Abstand zur Lampe', zh: '小球：到灯的距离', en: 'Ball: distance to the lamp' },
    dSlit:  { de: 'Blende: Abstand zur Lampe', zh: '狭缝板：到灯的距离', en: 'Slit plate: distance to the lamp' },
    w:      { de: 'Spaltbreite', zh: '缝宽', en: 'Slit width' },
    on:     { de: 'Lampe an', zh: '开灯', en: 'Lamp on' },
    card:   { de: 'Pappe', zh: '硬纸板', en: 'Cardboard' },
    cards:  { none: { de: 'keine', zh: '不放', en: 'none' }, lamp: { de: 'zwischen Lampe und Ball', zh: '灯和球之间', en: 'between lamp and ball' }, eye: { de: 'zwischen Ball und Auge', zh: '球和眼睛之间', en: 'between ball and eye' } },
    record: { de: 'Messwert eintragen', zh: '记录这组数据', en: 'Record reading' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    rowD:   { de: 'Abstand Lampe–Ball', zh: '灯到球的距离', en: 'Lamp–ball distance' },
    rowB:   { de: 'Schattengröße', zh: '影子大小', en: 'Shadow size' },
    preview:{ de: 'Auf dem Schirm', zh: '光屏上', en: 'On the screen' },
    eyeView:{ de: 'Das sieht das Auge', zh: '眼睛看到的', en: 'What the eye sees' },
    shadowW:{ de: 'Schatten', zh: '影子', en: 'Shadow' },
    umbra:  { de: 'Kernschatten', zh: '本影', en: 'Umbra' },
    penumbra:{ de: 'Halbschatten', zh: '半影', en: 'Penumbra' },
    none:   { de: 'keiner', zh: '没有', en: 'none' },
    stripe: { de: 'Lichtstreifen', zh: '亮条', en: 'Light stripe' },
    seen:   { de: 'Das Auge sieht den Ball.', zh: '眼睛能看见小球。', en: 'The eye sees the ball.' },
    notSeen:{ de: 'Das Auge sieht den Ball nicht.', zh: '眼睛看不见小球。', en: 'The eye cannot see the ball.' },
    lamp:   { de: 'Lampe', zh: '灯', en: 'lamp' },
    ball:   { de: 'Ball', zh: '球', en: 'ball' },
    screen: { de: 'Schirm', zh: '光屏', en: 'screen' },
    eye:    { de: 'Auge', zh: '眼睛', en: 'eye' },
    topView:{ de: 'Ansicht von oben', zh: '俯视图', en: 'View from above' },
    hint:   { de: 'Ziehe den Ball (oder die Blende) im 3D-Bild über den Tisch – oder benutze die Schieberegler.',
              zh: '在 3D 画面里拖动小球（或狭缝板），或者使用滑块。',
              en: 'Drag the ball (or the slit plate) across the table in the 3D view – or use the sliders.' }
  };

  function lampsZ(st) { return st.lamps === 2 ? [-st.sep / 2, st.sep / 2] : [0]; }

  function compute(st) {
    const k = S / st.d;
    const res = { k };
    if (st.mode === 'shadow') {
      res.shadows = lampsZ(st).map(z => ({ z, c: z * (1 - k), r: (G / 2) * k }));
      const iv = res.shadows.map(s => [s.c - s.r, s.c + s.r]);
      const lo = Math.max(...iv.map(i => i[0])), hi = Math.min(...iv.map(i => i[1]));
      const ulo = Math.min(...iv.map(i => i[0])), uhi = Math.max(...iv.map(i => i[1]));
      res.umbra = hi > lo ? hi - lo : 0;
      res.total = uhi - ulo;
      res.penumbra = st.lamps === 2 ? res.total - res.umbra : 0;
      res.B = G * k;
    } else if (st.mode === 'slit') {
      res.stripe = st.w * k;
    } else {
      res.lit = st.on && st.card !== 'lamp';
      res.seen = res.lit && st.card !== 'eye';
    }
    if (!st.on) { res.dark = true; }
    return res;
  }

  /* ---------- picture on the screen / what the eye sees ---------- */
  function drawScreen(c, W, H, st) {
    const res = st.res;
    c.save();
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#16171a';
    c.fillRect(0, 0, W, H);
    if (st.mode === 'see') { drawEye(c, W, H, st); c.restore(); return; }
    if (!st.on) { c.restore(); return; }
    const px = W / SCR_W, cx = W / 2, cy = H / 2;
    c.globalCompositeOperation = 'lighter';
    if (st.mode === 'shadow') {
      const n = res.shadows.length;
      res.shadows.forEach(s => {
        c.beginPath();
        c.rect(0, 0, W, H);
        c.arc(cx + s.c * px, cy, s.r * px, 0, Math.PI * 2);
        const g = Math.round(235 / n);
        c.fillStyle = `rgb(${g},${Math.round(g * 0.96)},${Math.round(g * 0.86)})`;
        c.fill('evenodd');
      });
      // stand shadows (darken)
      c.globalCompositeOperation = 'multiply';
      res.shadows.forEach(s => {
        c.fillStyle = n === 2 ? 'rgb(128,128,128)' : 'rgb(20,20,20)';
        const sw = 1.2 * res.k * px;
        c.fillRect(cx + s.c * px - sw / 2, cy + s.r * px * 0.9, sw, H);
      });
    } else {
      const half = (res.stripe / 2) * px;
      const g = c.createLinearGradient(cx - half, 0, cx + half, 0);
      g.addColorStop(0, 'rgb(220,212,180)'); g.addColorStop(0.5, 'rgb(250,244,220)'); g.addColorStop(1, 'rgb(220,212,180)');
      c.fillStyle = g;
      const hh = (SLOT / 2) * res.k * px;
      c.fillRect(cx - half, cy - hh, half * 2, hh * 2);
    }
    c.restore();
  }

  function drawEye(c, W, H, st) {
    const res = st.res, cx = W / 2, cy = H / 2, r = W * 0.26;
    if (st.card === 'eye') {
      c.fillStyle = st.on ? '#6b5236' : '#1d1813';
      c.fillRect(0, 0, W, H);
      return;
    }
    // room: faint if lamp on
    if (st.on) { c.fillStyle = '#2a2722'; c.fillRect(0, 0, W, H); }
    if (res.lit) {
      // ball lit from the left (the lamp side)
      const g = c.createRadialGradient(cx - r * 0.45, cy - r * 0.2, r * 0.1, cx, cy, r);
      g.addColorStop(0, '#ff9b8a'); g.addColorStop(0.55, '#d63b2a'); g.addColorStop(1, '#3a0d08');
      c.fillStyle = g;
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
    }
  }

  function S2(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  // top view: bench cm → px, lateral cm → px
  const VW = 640, VH = 300, CY = 150, LS = 3.4;
  const X = x => 40 + x * 4.6;
  const Y = z => CY + z * LS;

  window.Sims = window.Sims || {};
  window.Sims.shadow = function (init) {
    const st = Object.assign({ mode: 'shadow', lamps: 1, sep: 16, d: 40, w: 4, on: true, card: 'none', records: [], locked: [] }, init);
    let api, svg, g0, g1, gT, ctl = {}, readout, tableBox, hint, recBtn, clrBtn, prev, prevCap, prevNote;
    const locked = k => st.locked.includes(k);
    const cm = v => `${N(v, v < 10 ? 1 : 0)} cm`;

    function clamp() {
      st.d = Math.max(20, Math.min(100, Math.round(st.d)));
      st.sep = Math.max(0, Math.min(40, Math.round(st.sep)));
      st.w = Math.max(0.5, Math.min(10, Math.round(st.w * 2) / 2));
    }

    function build(stage, controls) {
      svg = S2('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', class: 'ray-svg lens-svg' });
      g0 = S2('g', {}, svg); g1 = S2('g', {}, svg); gT = S2('g', { class: 'sim-text' }, svg);
      stage.append(svg);
      let drag = false;
      const at = ev => { const r = svg.getBoundingClientRect(); return (((ev.clientX - r.left) / r.width) * VW - 40) / 4.6; };
      svg.addEventListener('pointerdown', ev => {
        if (locked('d') || st.mode === 'see' || Math.abs(at(ev) - st.d) > 8) return;
        drag = true; svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener('pointermove', ev => { if (drag) api_.setD(at(ev)); });
      svg.addEventListener('pointerup', () => { drag = false; });

      if (st.mode === 'shadow') {
        ctl.lamps = Controls.segmented({ label: () => T(STR.lamps), options: [1, 2].map(v => ({ value: v, label: () => String(v) })),
          value: st.lamps, onChange: v => { st.lamps = v; update(); } });
        ctl.sep = Controls.slider({ label: () => T(STR.sep), min: 0, max: 40, step: 1, value: st.sep, format: cm, onChange: v => { st.sep = v; update(); } });
        ctl.d = Controls.slider({ label: () => T(STR.d), min: 20, max: 100, step: 1, value: st.d, format: cm, onChange: v => { st.d = v; update(); } });
      } else if (st.mode === 'slit') {
        ctl.d = Controls.slider({ label: () => T(STR.dSlit), min: 20, max: 100, step: 1, value: st.d, format: cm, onChange: v => { st.d = v; update(); } });
        ctl.w = Controls.slider({ label: () => T(STR.w), min: 0.5, max: 10, step: 0.5, value: st.w, format: cm, onChange: v => { st.w = v; update(); } });
      } else {
        ctl.card = Controls.segmented({ label: () => T(STR.card), options: ['none', 'lamp', 'eye'].map(v => ({ value: v, label: () => T(STR.cards[v]) })),
          value: st.card, onChange: v => { st.card = v; update(); } });
      }
      ctl.on = Controls.toggle({ label: () => T(STR.on), value: st.on, onChange: v => { st.on = v; update(); } });

      prev = el('canvas', { class: 'lens-preview-img', width: 240, height: 176 });
      prev.style.height = 'auto';
      prevCap = el('div', { class: 'lens-preview-cap' });
      prevNote = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-preview' }, prev, el('div', {}, prevCap, prevNote)),
        el('div', { class: 'lens-ctl' }, ...Object.values(ctl).map(c => c.el)), readout);
      if (st.mode === 'shadow') {
        recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
        clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
        tableBox = el('div', { class: 'ray-table-box' });
        controls.append(el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox);
      }
      controls.append(hint);
    }

    function update(silent) {
      clamp();
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      if (ctl.sep) ctl.sep.el.style.display = st.lamps === 2 ? '' : 'none';
      if (recBtn) { recBtn.disabled = locked('record') || st.lamps !== 1 || !st.on; recBtn.parentNode.style.display = (locked('record') && !st.records.length) || st.lamps !== 1 ? 'none' : ''; }
      if (!silent && api) api.changed();
    }

    function poly(pts, attrs) { return S2('polygon', Object.assign({ points: pts.map(([x, z]) => `${X(x)},${Y(z)}`).join(' ') }, attrs), g0); }
    function line(a, b, attrs, g = g1) { return S2('line', Object.assign({ x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]) }, attrs), g); }
    function txt(x, y, s, cls = 'ray-medium ray-small', anchor = 'middle') { S2('text', { x, y, 'text-anchor': anchor, class: cls }, gT).textContent = s; }

    function draw() {
      [g0, g1, gT].forEach(g => { g.innerHTML = ''; });
      const res = st.res, see = st.mode === 'see';
      const lamps = see ? [0] : lampsZ(st);
      const lampCol = st.on ? '#f2b705' : 'var(--muted)';
      const R = G / 2;
      // light fan / shadow space
      if (st.on && st.mode === 'shadow') {
        lamps.forEach(z => poly([[0, z], [S, z + (-SCR_W / 2 - z)], [S, z + (SCR_W / 2 - z)]], { fill: 'rgba(250,204,21,.13)' }));
        // shadow spaces behind the ball, one per lamp
        res.shadows.forEach(s => {
          const a = [st.d, -R], b = [st.d, R];
          poly([a, b, [S, s.c + s.r], [S, s.c - s.r]], { fill: st.lamps === 2 ? 'rgba(60,60,70,.28)' : 'rgba(40,40,50,.55)' });
          // edge rays
          [-R, R].forEach(e => line([0, s.z], [S, s.z + (e - s.z) * res.k], { stroke: '#e0a800', 'stroke-width': 1.6 }));
        });
      }
      if (st.on && st.mode === 'slit') {
        const h = st.w / 2;
        poly([[0, 0], [st.d, -h], [st.d, h]], { fill: 'rgba(250,204,21,.25)' });
        poly([[st.d, -h], [S, -h * res.k], [S, h * res.k], [st.d, h]], { fill: 'rgba(250,204,21,.45)' });
        [-h, h].forEach(e => line([0, 0], [S, e * res.k], { stroke: '#e0a800', 'stroke-width': 1.6 }));
      }
      // screen
      if (!see) {
        S2('rect', { x: X(S) - 3, y: Y(-SCR_W / 2), width: 6, height: SCR_W * LS, rx: 2, fill: 'var(--mirror)' }, g1);
        txt(X(S), Y(-SCR_W / 2) - 8, T(STR.screen));
        if (st.on && st.mode === 'shadow') {
          res.shadows.forEach(s => S2('rect', { x: X(S) - 6, y: Y(s.c - s.r), width: 12, height: 2 * s.r * LS, fill: st.lamps === 2 ? '#8b8f98' : '#202227' }, g1));
          if (st.lamps === 2 && res.umbra > 0) {
            const lo = Math.max(...res.shadows.map(s => s.c - s.r));
            S2('rect', { x: X(S) - 6, y: Y(lo), width: 12, height: res.umbra * LS, fill: '#202227' }, g1);
          }
        }
        if (st.on && st.mode === 'slit') S2('rect', { x: X(S) - 6, y: Y(-res.stripe / 2), width: 12, height: res.stripe * LS, fill: '#f6d24a' }, g1);
      }
      // object
      if (st.mode === 'slit') {
        const h = st.w / 2;
        S2('rect', { x: X(st.d) - 3, y: Y(-40), width: 6, height: (40 - h) * LS, fill: '#30343a' }, g1);
        S2('rect', { x: X(st.d) - 3, y: Y(h), width: 6, height: (40 - h) * LS, fill: '#30343a' }, g1);
      } else {
        S2('circle', { cx: X(st.d), cy: Y(0), r: R * LS * 1.1, fill: '#d63b2a', stroke: '#8a1f14', 'stroke-width': 1.5 }, g1);
        txt(X(st.d), Y(0) - R * LS - 8, T(STR.ball));
      }
      // see mode: eye, card, light paths
      if (see) {
        const eyeP = [st.d + EYE[0], EYE[1]];
        const len = Math.hypot(EYE[0], EYE[1]), ux = EYE[0] / len, uz = EYE[1] / len;
        const ang = Math.atan2(Y(eyeP[1]) - Y(0), X(eyeP[0]) - X(st.d)) * 180 / Math.PI;
        const eg = S2('g', { transform: `translate(${X(eyeP[0])},${Y(eyeP[1])}) rotate(${ang})` }, g1);
        S2('ellipse', { cx: 0, cy: 0, rx: 10, ry: 16, fill: '#fff', stroke: 'var(--text)', 'stroke-width': 1.5 }, eg);
        S2('circle', { cx: -5, cy: 0, r: 5, fill: '#2c5d8a' }, eg);
        txt(X(eyeP[0]) + 18, Y(eyeP[1]) - 14, T(STR.eye), 'ray-medium ray-small', 'start');
        const arrow = (a, b, on) => {
          const l = line(a, b, { stroke: on ? '#e0a800' : 'var(--line)', 'stroke-width': 3, 'stroke-dasharray': on ? '' : '6 5' });
          if (on) { const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2, an = Math.atan2(Y(b[1]) - Y(a[1]), X(b[0]) - X(a[0])) * 180 / Math.PI;
            S2('path', { d: 'M-7,-6 L6,0 L-7,6 z', fill: '#e0a800', transform: `translate(${X(mx)},${Y(mz)}) rotate(${an})` }, g1); }
          return l;
        };
        if (st.on) arrow([3, 0], [st.card === 'lamp' ? st.d / 2 - 2 : st.d - R - 1, 0], true);
        const reach = st.card === 'eye' ? len / 2 - 2 : len - 5;
        arrow([st.d + ux * (R + 1), uz * (R + 1)], [st.d + ux * reach, uz * reach], res.lit);
        if (res.lit) [[-1, 1], [0.3, 1], [-0.6, -1]].forEach(([dx, dz]) => { const n = Math.hypot(dx, dz); arrow([st.d + dx / n * (R + 1), dz / n * (R + 1)], [st.d + dx / n * 14, dz / n * 14], true); });
        if (st.card === 'lamp') S2('rect', { x: X(st.d / 2) - 4, y: Y(-14), width: 8, height: 28 * LS, fill: '#9a7446' }, g1);
        if (st.card === 'eye') {
          const cx = X(st.d + ux * len / 2), cy = Y(uz * len / 2);
          S2('rect', { x: -4, y: -48, width: 8, height: 96, fill: '#9a7446', transform: `translate(${cx},${cy}) rotate(${ang})` }, g1);
        }
      }
      // lamps
      lamps.forEach(z => {
        if (st.on) S2('circle', { cx: X(0), cy: Y(z), r: 13, fill: 'rgba(250,204,21,.35)' }, g1);
        S2('circle', { cx: X(0), cy: Y(z), r: 7, fill: lampCol, stroke: '#8a6a00', 'stroke-width': 1.5 }, g1);
      });
      txt(X(0), Y(lamps[0]) - 18, T(STR.lamp));

      // readout + preview
      let out;
      if (st.mode === 'shadow') {
        if (!st.on) out = '—';
        else if (st.lamps === 1) out = `d = ${cm(st.d)}  ·  ${T(STR.shadowW)}: ${cm(res.B)}`;
        else out = `${T(STR.umbra)}: ${res.umbra > 0.05 ? cm(res.umbra) : T(STR.none)}  ·  ${T(STR.penumbra)}: ${cm(res.penumbra)}`;
      } else if (st.mode === 'slit') out = st.on ? `${T(STR.stripe)}: ${cm(res.stripe)}` : '—';
      else out = T(res.seen ? STR.seen : STR.notSeen);
      readout.textContent = out;
      prevCap.textContent = T(see ? STR.eyeView : STR.preview);
      prevNote.textContent = '';
      drawScreen(prev.getContext('2d'), prev.width, prev.height, st);
      if (recBtn) {
        recBtn.textContent = '＋ ' + T(STR.record);
        clrBtn.textContent = T(STR.clear);
        clrBtn.hidden = !st.records.length;
        tableBox.innerHTML = '';
        if (st.records.length) {
          const tbl = el('table', { class: 'meter-table' });
          tbl.append(el('tr', {}, el('th', { text: T(STR.rowD) }), ...st.records.map(r => el('td', { text: cm(r.d) }))));
          tbl.append(el('tr', {}, el('th', { text: T(STR.rowB) }), ...st.records.map(r => el('td', { text: cm(r.B) }))));
          tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
        }
      }
      hint.textContent = see ? '' : T(STR.hint);
      svg.setAttribute('aria-label', out);
    }

    const api_ = {
      get state() { return st; },
      S, G, SCR_W, SCR_H, EYE, lampsZ: () => lampsZ(st),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      setD(d) {
        if (locked('d') || st.mode === 'see') return;
        const old = st.d; st.d = d; clamp();
        if (st.d !== old) update();
      },
      record() {
        if (locked('record') || st.lamps !== 1 || !st.on) return;
        st.records = st.records.filter(r => r.d !== st.d).concat({ d: st.d, B: st.res.B }).sort((p, q) => p.d - q.d).slice(-8);
        update();
      },
      drawScreen(c, w, h) { drawScreen(c, w, h, st); },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
