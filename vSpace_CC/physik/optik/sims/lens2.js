/* Optik – optical bench with up to two thin lenses (converging or diverging), an object (candle, small
   luminous arrow, or a far-away tower) and either a screen or an observer's eye behind the last lens.
   Used for diverging lenses, magnifier, microscope and telescope. Paraxial ray tracing:
   free path y += u·dx, thin lens u −= y/f. sims/lens2_3d.js renders the same state in 3D.

   Lengths in cm, positions are rail marks (0 … 100).
   apply(cfg) keys:
     obj 'candle'|'arrow'|'far', x1 (lens 1 position), g (object distance to lens 1), f1, two (bool), d (lens 1 → lens 2), f2,
     view 'screen'|'eye', s (screen distance behind the last lens), rays (bool),
     opts { f1: [...], f2: [...], view: bool (offer screen/eye choice), gStep, gMin, gMax, dMin, dMax,
            eyeGap (eye distance behind the last lens, default 2), ref 'near' (compare with the object at 25 cm) | 'same' (same place without lens) },
     locked (any of 'g','f1','two','d','f2','s','view','rays')
   state.res = { sharp, spread (screen), V (eye: visual magnification, negative = upside down), v (vergence 1/cm),
                 img: { x, y, inf, virtual } final image, mid: intermediate image after lens 1 } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';

  const D_AP = 4;              // lens aperture (diameter)
  const NEAR = 25;             // deutliche Sehweite
  const EYE_GAP = 2;           // eye behind the last lens
  const SIZE = { candle: 2.5, arrow: 1 };
  const FAR_ANGLE = 0.03;      // angular height of the far tower (rad)
  const SCREEN_CM = 12;

  const STR = {
    g:    { de: 'Gegenstand: Abstand zur Linse 1', zh: '物体：到透镜 1 的距离', en: 'Object: distance to lens 1' },
    f1:   { de: 'Linse 1', zh: '透镜 1', en: 'Lens 1' },
    f2:   { de: 'Linse 2', zh: '透镜 2', en: 'Lens 2' },
    two:  { de: 'zweite Linse', zh: '第二块透镜', en: 'second lens' },
    d:    { de: 'Abstand Linse 1 → Linse 2', zh: '透镜 1 到透镜 2 的距离', en: 'Lens 1 → lens 2 distance' },
    s:    { de: 'Schirm: Abstand zur letzten Linse', zh: '光屏：到最后一块透镜的距离', en: 'Screen: distance to the last lens' },
    view: { de: 'Beobachten mit', zh: '观察方式', en: 'Observe with' },
    views:{ screen: { de: 'Schirm', zh: '光屏', en: 'screen' }, eye: { de: 'Auge', zh: '眼睛', en: 'eye' } },
    rays: { de: 'Strahlen zeigen', zh: '显示光线', en: 'Show rays' },
    onScreen: { de: 'Auf dem Schirm', zh: '光屏上', en: 'On the screen' },
    naked:{ de: 'ohne Linse', zh: '不用透镜', en: 'without lens' },
    naked25: { de: 'ohne Linse (25 cm)', zh: '不用透镜（25 cm）', en: 'without lens (25 cm)' },
    through: { de: 'durch die Linse(n)', zh: '透过透镜', en: 'through the lens(es)' },
    sharp:{ de: 'scharf', zh: '清晰', en: 'sharp' },
    blurry:{ de: 'unscharf', zh: '模糊', en: 'blurred' },
    eyeBlur: { de: 'unscharf – das Auge kann so nicht scharf stellen', zh: '模糊——眼睛无法看清', en: 'blurred – the eye cannot focus on this' },
    V:    { de: 'Vergrößerung', zh: '放大倍数', en: 'Magnification' },
    upright: { de: 'aufrecht', zh: '正立', en: 'upright' },
    inverted:{ de: 'umgekehrt', zh: '倒立', en: 'upside down' },
    lens: { de: 'Linse', zh: '透镜', en: 'lens' },
    screen:{ de: 'Schirm', zh: '光屏', en: 'screen' },
    eye:  { de: 'Auge', zh: '眼睛', en: 'eye' },
    tower:{ de: 'Turm, weit weg', zh: '远处的塔', en: 'tower, far away' },
    virt: { de: 'virtuelles Bild', zh: '虚像', en: 'virtual image' },
    mid:  { de: 'Zwischenbild', zh: '中间像', en: 'intermediate image' },
    hint: { de: 'Ziehe Gegenstand, Linse 2 oder Schirm im 3D-Bild auf der Schiene – oder benutze die Schieberegler.',
            zh: '在 3D 画面里沿导轨拖动物体、透镜 2 或光屏，或者使用滑块。',
            en: 'Drag the object, lens 2 or the screen along the rail in the 3D view – or use the sliders.' }
  };

  /* ---------- optics ---------- */
  function lensesOf(st) {
    const L = [{ x: st.x1, f: st.f1, id: 1 }];
    if (st.two) L.push({ x: st.x1 + st.d, f: st.f2, id: 2 });
    return L.sort((a, b) => a.x - b.x);
  }
  /** Trace a ray (y, u) starting at x0 through the lenses, up to xEnd. Returns path points and final (y, u). */
  function trace(lenses, x0, y, u, xEnd) {
    const pts = [[x0, y]];
    let x = x0;
    for (const L of lenses) {
      if (L.x < x - 1e-9) continue;
      y += u * (L.x - x); x = L.x;
      pts.push([x, y]);
      u -= y / L.f;
    }
    if (xEnd != null) { y += u * (xEnd - x); x = xEnd; pts.push([x, y]); }
    return { pts, y, u, x };
  }
  /** Rays from the object tip that hit lens 1 at height h. */
  function tipRay(st, h) {
    if (st.obj === 'far') { const u = -FAR_ANGLE; return { x0: 0, y: h - u * st.x1, u }; }
    const G = SIZE[st.obj], xO = st.x1 - st.g;
    return { x0: xO, y: G, u: (h - G) / st.g };
  }
  /** Image of the object tip formed by the given lenses (from two rays). */
  function imageOf(st, lenses) {
    const a = tipRay(st, 0), b = tipRay(st, 1);
    const ra = trace(lenses, a.x0, a.y, a.u), rb = trace(lenses, b.x0, b.y, b.u);
    const du = ra.u - rb.u;
    if (Math.abs(du) < 1e-7) return { inf: true, u: ra.u, x: Infinity, y: 0 };
    const t = (rb.y - ra.y) / du;
    return { inf: false, x: ra.x + t, y: ra.y + ra.u * t, virtual: t < 0, u: ra.u };
  }

  function compute(st) {
    const lenses = lensesOf(st);
    const last = lenses[lenses.length - 1].x;
    const res = { lenses, last, img: imageOf(st, lenses) };
    res.mid = st.two ? imageOf(st, [lenses[0]]) : null;
    if (st.view === 'screen') {
      const xs = last + st.s;
      const ends = [-D_AP / 2, D_AP / 2].map(h => { const r = tipRay(st, h); return trace(lenses, r.x0, r.y, r.u, xs).y; });
      res.spread = Math.abs(ends[1] - ends[0]);
      res.yScreen = (ends[0] + ends[1]) / 2;     // image of the tip on the screen
      res.sharp = res.spread < 0.3;
      res.xs = xs;
    } else {
      const xe = last + st.opts.eyeGap, img = res.img;
      // vergence of the light entering the eye: 1/(distance of the image in front of the eye); 0 = parallel
      res.v = img.inf ? 0 : 1 / (xe - img.x);
      res.theta = img.inf ? -img.u : img.y / (xe - img.x);
      // naked eye: far object as it is; near object at 25 cm, or seen from the same eye position (ref 'same')
      res.theta0 = st.obj === 'far' ? FAR_ANGLE : SIZE[st.obj] / (st.opts.ref === 'same' ? st.g + st.opts.eyeGap : NEAR);
      res.V = res.theta / res.theta0;
      res.blurErr = res.v > 0.044 ? res.v - 0.044 : res.v < -0.003 ? -0.003 - res.v : 0;
      res.sharp = res.blurErr === 0;
      res.xe = xe;
    }
    return res;
  }

  /* ---------- pictures ---------- */
  /** Unit shape: base at (0,0), tip at (0,1), width about ±0.5. */
  function unitShape(c, type) {
    if (type === 'candle') {
      c.beginPath();
      c.moveTo(0, 1);
      c.bezierCurveTo(0.35, 0.55, 0.38, 0.05, 0, -0.08);
      c.bezierCurveTo(-0.38, 0.05, -0.35, 0.55, 0, 1);
      c.fillStyle = '#ffb347'; c.fill();
    } else if (type === 'arrow') {
      c.fillStyle = '#7dff9a';
      c.fillRect(-0.06, 0, 0.12, 0.72);
      c.beginPath(); c.moveTo(-0.26, 0.68); c.lineTo(0.26, 0.68); c.lineTo(0, 1); c.closePath(); c.fill();
      c.fillRect(0.06, 0.25, 0.22, 0.09);           // small side mark → shows left/right
    } else {
      c.fillStyle = '#d9d2c3';
      c.fillRect(-0.16, 0, 0.32, 0.72);
      c.beginPath(); c.moveTo(-0.22, 0.72); c.lineTo(0.22, 0.72); c.lineTo(0, 0.92); c.closePath(); c.fillStyle = '#b5523a'; c.fill();
      c.fillStyle = '#d9d2c3'; c.fillRect(-0.01, 0.92, 0.02, 0.08);
      c.fillStyle = '#e0261b'; c.fillRect(0.01, 0.93, 0.13, 0.06);   // flag to the right
      c.fillStyle = '#4a6fa5'; c.fillRect(-0.06, 0.3, 0.12, 0.14);    // window
    }
  }
  function drawShape(c, type, x, yBase, hPx, blur, alpha = 1) {
    if (!isFinite(hPx) || Math.abs(hPx) < 0.5) return;
    c.save();
    c.filter = blur > 0.6 ? `blur(${Math.min(40, blur).toFixed(1)}px)` : 'none';
    c.globalAlpha = alpha;
    c.translate(x, yBase);
    c.scale(hPx, -hPx);           // negative hPx: rotated by 180° (upside down and side-reversed)
    unitShape(c, type);
    c.restore();
  }

  function drawPreview(c, W, H, st, span = SCREEN_CM) {
    const res = st.res;
    c.save();
    c.fillStyle = '#121316'; c.fillRect(0, 0, W, H);
    if (st.view === 'screen') {
      const px = W / span;
      const blur = (res.spread / 2) * px;
      const bright = Math.max(0.15, Math.min(1, 1 / (1 + res.spread * 0.6)));
      // the blurred patch of light (all the light from the object that passes the lens)
      const r = Math.max(4, (res.spread / 2) * px), cy = H / 2 - (res.yScreen / 2) * px;
      const grd = c.createRadialGradient(W / 2, cy, 0, W / 2, cy, r);
      const col = st.obj === 'arrow' ? '125,255,154' : st.obj === 'far' ? '217,210,195' : '255,179,71';
      grd.addColorStop(0, `rgba(${col},${0.55 * bright})`); grd.addColorStop(1, `rgba(${col},0)`);
      c.fillStyle = grd; c.fillRect(0, 0, W, H);
      drawShape(c, st.obj, W / 2, H / 2, res.yScreen * px, blur, bright);
    } else {
      // two panels: naked eye | through the instrument (same scale)
      // px per rad: same scale in both panels, chosen so that the enlarged image still fits
      const k = Math.min((H * (st.opts.ref === 'same' ? 0.3 : 0.18)) / res.theta0, (H * 0.75) / Math.max(1e-6, Math.abs(res.theta)));
      const half = W / 2;
      c.fillStyle = '#1c1e22'; c.fillRect(half, 0, half, H);
      c.strokeStyle = '#3a3e45'; c.beginPath(); c.moveTo(half, 0); c.lineTo(half, H); c.stroke();
      const h0 = res.theta0 * k;
      drawShape(c, st.obj, half / 2, H / 2 + h0 / 2, h0, 0);
      c.save(); c.beginPath(); c.rect(half, 0, half, H); c.clip();
      const h1 = res.theta * k;
      drawShape(c, st.obj, half * 1.5, H / 2 + h1 / 2, h1, res.blurErr * 2500);
      c.restore();
    }
    c.restore();
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const VW = 660, VH = 300, AX = 150, HS = 9;
  const X = r => 30 + r * 6;
  const Y = y => AX - y * HS;

  window.Sims = window.Sims || {};
  window.Sims.lens2 = function (init) {
    const st = Object.assign({ obj: 'candle', x1: 40, g: 30, f1: 10, two: false, d: 10, f2: 10, view: 'screen', s: 20, rays: true, opts: {}, locked: [] }, init);
    st.opts = Object.assign({ f1: [st.f1], f2: [st.f2], view: false, gStep: 0.5, gMin: 2, gMax: 60, dMin: 0, dMax: 70, eyeGap: EYE_GAP, ref: 'near' }, st.opts);
    let api, svg, g0, g1, gT, ctl = {}, readout, status, prev, prevCap, prevCap2, hint, row2;
    const locked = k => st.locked.includes(k);
    const cm = v => `${N(v)} cm`;
    const fLabel = f => `f = ${N(f, 0).replace('-', '−')} cm`;

    function clamp() {
      const o = st.opts;
      const rs = (v, step) => Math.round(v / step) * step;
      st.g = Math.max(o.gMin, Math.min(Math.min(o.gMax, st.x1), rs(st.g, o.gStep)));
      st.g = Math.round(st.g * 100) / 100;
      st.d = Math.max(o.dMin, Math.min(Math.min(o.dMax, 98 - st.x1), rs(st.d, 0.5)));
      const last = st.two ? st.x1 + st.d : st.x1;
      st.s = Math.max(3, Math.min(100 - last, rs(st.s, 0.5)));
    }

    function build(stage, controls) {
      svg = S('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', class: 'ray-svg lens-svg' });
      g0 = S('g', {}, svg); g1 = S('g', {}, svg); gT = S('g', { class: 'sim-text' }, svg);
      stage.append(svg);
      let drag = null;
      const railAt = ev => { const r = svg.getBoundingClientRect(); return ((ev.clientX - r.left) / r.width * VW - 30) / 6; };
      svg.addEventListener('pointerdown', ev => {
        const r = railAt(ev), cands = [];
        if (st.obj !== 'far' && !locked('g')) cands.push(['g', Math.abs(r - (st.x1 - st.g))]);
        if (st.two && !locked('d')) cands.push(['d', Math.abs(r - (st.x1 + st.d))]);
        if (st.view === 'screen' && !locked('s')) cands.push(['s', Math.abs(r - st.res.xs)]);
        cands.sort((a, b) => a[1] - b[1]);
        if (!cands.length || cands[0][1] > 5) return;
        drag = cands[0][0];
        svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener('pointermove', ev => { if (drag) api_.moveTo(drag, railAt(ev)); });
      svg.addEventListener('pointerup', () => { drag = null; });

      const o = st.opts;
      ctl.g = Controls.slider({ label: () => T(STR.g), min: o.gMin, max: o.gMax, step: o.gStep, value: st.g, format: v => cm(v), onChange: v => { st.g = v; update(); } });
      ctl.f1 = Controls.segmented({ label: () => T(STR.f1), options: o.f1.map(f => ({ value: f, label: () => fLabel(f) })), value: st.f1, onChange: v => { st.f1 = v; update(); } });
      ctl.two = Controls.toggle({ label: () => T(STR.two), value: st.two, onChange: v => { st.two = v; update(); } });
      ctl.d = Controls.slider({ label: () => T(STR.d), min: o.dMin, max: o.dMax, step: 0.5, value: st.d, format: v => cm(v), onChange: v => { st.d = v; update(); } });
      ctl.f2 = Controls.segmented({ label: () => T(STR.f2), options: o.f2.map(f => ({ value: f, label: () => fLabel(f) })), value: st.f2, onChange: v => { st.f2 = v; update(); } });
      ctl.s = Controls.slider({ label: () => T(STR.s), min: 3, max: 70, step: 0.5, value: st.s, format: v => cm(v), onChange: v => { st.s = v; update(); } });
      ctl.view = Controls.segmented({ label: () => T(STR.view), options: ['screen', 'eye'].map(v => ({ value: v, label: () => T(STR.views[v]) })), value: st.view, onChange: v => { st.view = v; update(); } });
      ctl.rays = Controls.toggle({ label: () => T(STR.rays), value: st.rays, onChange: v => { st.rays = v; update(); } });
      prev = el('canvas', { class: 'lens-preview-img', width: 240, height: 160 });
      prev.style.width = '180px'; prev.style.height = '120px';
      prevCap = el('div', { class: 'lens-preview-cap' });
      prevCap2 = el('div', { class: 'lens-preview-cap' });
      status = el('div', { class: 'lens-status' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      hint = el('p', { class: 'sim-hint' });
      row2 = el('div', { class: 'lens-ctl' }, ctl.two.el, ctl.d.el, ctl.f2.el);
      controls.append(el('div', { class: 'lens-preview' }, prev, el('div', {}, prevCap, prevCap2, status)),
        el('div', { class: 'lens-ctl' }, ctl.g.el, ctl.f1.el, ctl.view.el), row2,
        el('div', { class: 'lens-ctl' }, ctl.s.el, ctl.rays.el), readout, hint);
    }

    function update(silent) {
      clamp();
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.g.el.style.display = st.obj === 'far' ? 'none' : '';
      ctl.f1.el.style.display = st.opts.f1.length > 1 ? '' : 'none';
      ctl.f2.el.style.display = st.two && st.opts.f2.length > 1 ? '' : 'none';
      ctl.d.el.style.display = st.two ? '' : 'none';
      ctl.two.el.style.display = locked('two') ? 'none' : '';
      row2.style.display = st.two || !locked('two') ? '' : 'none';
      ctl.s.el.style.display = st.view === 'screen' ? '' : 'none';
      ctl.view.el.style.display = st.opts.view ? '' : 'none';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, cls = 'ray-medium ray-small', anchor = 'middle') => { const t = S('text', { x, y, 'text-anchor': anchor, class: cls }, gT); t.textContent = s; return t; };
    function lensPath(x, f) {
      const half = 62, top = AX - half, bot = AX + half, t = Math.min(16, 4 + 90 / Math.abs(f));
      if (f > 0) return `M${x},${top} Q${x + t},${AX} ${x},${bot} Q${x - t},${AX} ${x},${top} Z`;
      const e = t / 2 + 2, dd = 2 * (e - 1.5);
      return `M${x - e},${top} L${x + e},${top} Q${x + e - dd},${AX} ${x + e},${bot} L${x - e},${bot} Q${x - e + dd},${AX} ${x - e},${top} Z`;
    }
    function arrowShape(x, h, attrs, g = g1) {
      // vertical arrow from the axis to height h (cm, may be negative)
      const y0 = Y(0), y1 = Y(h), dir = h >= 0 ? 1 : -1;
      S('line', Object.assign({ x1: x, y1: y0, x2: x, y2: y1, 'stroke-width': 3 }, attrs), g);
      S('path', Object.assign({ d: `M${x - 6},${y1 + dir * 10} L${x},${y1} L${x + 6},${y1 + dir * 10}`, fill: 'none', 'stroke-width': 3 }, attrs), g);
    }

    function draw() {
      [g0, g1, gT].forEach(g => { g.innerHTML = ''; });
      const res = st.res, lenses = res.lenses;
      S('line', { x1: 14, y1: AX, x2: VW - 14, y2: AX, stroke: 'var(--muted)', 'stroke-width': 1.2, 'stroke-dasharray': '14 5 3 5' }, g0);
      // lenses with focal points
      const lensLabs = [];
      lenses.forEach(L => {
        const x = X(L.x);
        S('line', { x1: x, y1: AX - 70, x2: x, y2: AX + 70, stroke: 'var(--medium-line)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }, g0);
        S('path', { d: lensPath(x, L.f), fill: 'var(--medium)', stroke: 'var(--medium-line)', 'stroke-width': 2 }, g0);
        [-1, 1].forEach(k => {
          const xf = X(L.x + k * Math.abs(L.f));
          if (xf > 16 && xf < VW - 16) S('circle', { cx: xf, cy: AX, r: 3.5, fill: 'var(--text)' }, g0);
        });
        lensLabs.push(txt(x, AX - 78, `${lenses.length > 1 ? L.id + ': ' : ''}${fLabel(L.f)}`));
      });
      CC.declutter(lensLabs); // lenses close together: lift the second label
      // object
      if (st.obj === 'far') {
        txt(X(0) + 4, AX + 96, '← ' + T(STR.tower), 'ray-medium ray-small', 'start'); // below the incoming rays, clear of the screen label
      } else {
        const xO = X(st.x1 - st.g), G = SIZE[st.obj];
        if (st.obj === 'candle') {
          S('rect', { x: xO - 5, y: AX, width: 10, height: 60, rx: 2, fill: '#efe6cf', stroke: '#b9ab86' }, g1);
          arrowShape(xO, G, { stroke: '#e07b12' });
        } else arrowShape(xO, G, { stroke: '#1a9a4a' });
      }
      // end: screen or eye
      if (st.view === 'screen') {
        S('rect', { x: X(res.xs) - 3, y: AX - 110, width: 6, height: 220, rx: 2, fill: 'var(--mirror)' }, g1);
        // the screen close behind a lens: its name goes below the screen instead of onto the lens labels
        const sl = txt(X(res.xs), AX - 116, T(STR.screen)), sb = sl.getBoundingClientRect();
        if (sb.width && lensLabs.some(l => { const b = l.getBoundingClientRect(); return b.left < sb.right && sb.left < b.right && b.top < sb.bottom && sb.top < b.bottom; })) sl.setAttribute('y', AX + 134);
      } else {
        const ex = X(res.xe);
        S('ellipse', { cx: ex + 8, cy: AX, rx: 9, ry: 14, fill: '#fff', stroke: 'var(--text)', 'stroke-width': 1.5 }, g1);
        S('circle', { cx: ex + 3, cy: AX, r: 4, fill: '#2c5d8a' }, g1);
        lensLabs.push(txt(ex + 8, AX - 22, T(STR.eye)));
      }
      // rays from the tip
      if (st.rays) {
        const xEnd = st.view === 'screen' ? res.xs : res.xe + 6;
        [-D_AP / 2, 0, D_AP / 2].forEach((h, i) => {
          const r = tipRay(st, h);
          const tr = trace(lenses, r.x0, r.y, r.u, xEnd);
          S('polyline', { points: tr.pts.map(([x, y]) => `${X(x)},${Y(y)}`).join(' '), fill: 'none', stroke: 'var(--ray)', 'stroke-width': i === 1 ? 2 : 1.6, opacity: 0.85 }, g1);
        });
        // backward extensions to a virtual final image
        const img = res.img;
        if (!img.inf && img.virtual && img.x > -20 && Math.abs(img.y) < 30) {
          [-D_AP / 2, D_AP / 2].forEach(h => {
            const r = tipRay(st, h);
            const tr = trace(lenses, r.x0, r.y, r.u);
            S('line', { x1: X(res.last), y1: Y(tr.y), x2: X(img.x), y2: Y(img.y), stroke: 'var(--ray)', 'stroke-width': 1.2, 'stroke-dasharray': '5 5', opacity: 0.7 }, g1);
          });
        }
      }
      // intermediate image (real, after lens 1)
      if (res.mid && !res.mid.inf && !res.mid.virtual && res.mid.x < 100 && Math.abs(res.mid.y) < 16) {
        arrowShape(X(res.mid.x), res.mid.y, { stroke: '#e07b12', 'stroke-dasharray': '4 3', opacity: 0.85 });
        lensLabs.push(txt(X(res.mid.x), Y(res.mid.y) + (res.mid.y < 0 ? 22 : -10), T(STR.mid)));
      }
      // final image
      const img = res.img;
      if (!st.hideImg && !img.inf && img.x > -20 && img.x < 110 && Math.abs(img.y) < 16) {
        if (img.virtual) {
          arrowShape(X(img.x), img.y, { stroke: '#e07b12', 'stroke-dasharray': '5 4', opacity: 0.8 });
          // keep clear of the eye, the intermediate image and the lens labels
          CC.declutter([txt(X(img.x), Y(img.y) - (img.y >= 0 ? 10 : -22), T(STR.virt))], img.y >= 0 ? -1 : 1, 3, lensLabs);
        } else if (!res.mid || Math.abs(img.x - res.mid.x) > 1) {
          arrowShape(X(img.x), img.y, { stroke: '#e07b12', opacity: st.view === 'screen' && res.sharp ? 1 : 0.5, 'stroke-dasharray': st.view === 'screen' && res.sharp ? '' : '5 4' });
        }
      }

      // readouts
      if (st.view === 'screen') {
        prevCap.textContent = T(STR.onScreen);
        prevCap2.textContent = '';
        status.textContent = T(res.sharp ? STR.sharp : STR.blurry);
        readout.textContent = (st.obj === 'far' ? '' : `g = ${cm(st.g)}  ·  `) + `${T(STR.screen)}: ${cm(st.s)}`;
      } else {
        prevCap.textContent = `◧ ${T(st.obj === 'far' || st.opts.ref === 'same' ? STR.naked : STR.naked25)}`;
        prevCap2.textContent = `◨ ${T(STR.through)}`;
        status.textContent = res.sharp ? `${T(STR.V)} ≈ ${N(Math.abs(res.V), 1)} (${T(res.V >= 0 ? STR.upright : STR.inverted)})` : T(STR.eyeBlur);
        readout.textContent = st.obj === 'far' ? '' : `g = ${cm(st.g)}`;
      }
      status.classList.toggle('is-sharp', !!res.sharp);
      drawPreview(prev.getContext('2d'), prev.width, prev.height, st);
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', status.textContent);
    }

    const api_ = {
      get state() { return st; },
      SIZE, FAR_ANGLE, D_AP, EYE_GAP, SCREEN_CM, tipRay: h => tipRay(st, h), trace, lensesOf: () => lensesOf(st),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const { opts, ...rest } = cfg;
        Object.assign(st, rest);
        st.hideImg = !!cfg.hideImg;
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      /** Drag: move element k ('g' object, 'd' lens 2, 's' screen) to rail mark r. */
      moveTo(k, r) {
        if (locked(k)) return;
        const before = st[k];
        if (k === 'g') st.g = st.x1 - r;
        else if (k === 'd') st.d = r - st.x1;
        else if (k === 's') st.s = r - (st.two ? st.x1 + st.d : st.x1);
        clamp();
        if (st[k] !== before) update();
      },
      drawPreview(c, w, h, span) { drawPreview(c, w, h, st, span); },
      /** For tests: recompute without a DOM. */
      compute(cfg) { Object.assign(st, cfg || {}); clamp(); st.res = compute(st); return st.res; },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
