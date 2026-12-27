/* Optik – optical bench (optische Bank): candle, converging lens, screen.
   This file holds the physics (thin lens), the controls, the 2D ray construction and the picture
   on the screen. sims/lensbench3d.js renders the same state on a 3D lab table.

   Lengths in cm. The lens stands at rail mark 40; the candle at 40 − g, the screen at 40 + s.
   mode 'bench': free optical bench (g, s, f adjustable)
   mode 'eye'  : eye model – the screen is the retina at a fixed distance (normal / short- / long-sighted),
                 the eye lens can change its focal length (accommodation), optional glasses in front.

   apply(cfg) keys:  mode, f, g, s, eye ('normal'|'myop'|'hyper'), glasses (0 | -1 | 1), rays (bool),
                     inv (bool: extra table rows 1/g + 1/b, b/g, B/G), records [{g, b, B}], locked (any of 'g','s','f','eye','glasses','rays','record')
   state.res = { fEff, invB, b, real, spread, sharp, m, B, size: 'smaller'|'equal'|'larger'|null } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';

  const LENS_AT = 40;       // rail mark of the lens
  const G = 2.5;            // flame height (object size)
  const BODY = 9;           // candle body below the wick
  const D = 5;              // lens aperture
  const SHARP = 0.25;       // blur diameter on the screen that still counts as sharp
  const SCREEN_CM = 20;     // screen size
  const EYE_S = { normal: 20, myop: 24, hyper: 17 };
  const GLASSES_F = 60;     // |focal length| of the spectacle lenses
  const RANGE = {
    bench: { g: [5, 38, 0.5], s: [5, 60, 0.5] },
    eye:   { g: [18, 38, 0.5], f: [9.5, 13.5, 0.1] }
  };

  const STR = {
    g:       { de: 'Kerze: Gegenstandsweite g', zh: '蜡烛：物距 g', en: 'Candle: object distance g' },
    s:       { de: 'Schirm: Abstand zur Linse', zh: '光屏：到透镜的距离', en: 'Screen: distance to the lens' },
    f:       { de: 'Linse', zh: '透镜', en: 'Lens' },
    fEye:    { de: 'Augenlinse: Brennweite f', zh: '晶状体：焦距 f', en: 'Eye lens: focal length f' },
    eye:     { de: 'Auge', zh: '眼睛', en: 'Eye' },
    eyes:    { normal: { de: 'normal', zh: '正常', en: 'normal' }, myop: { de: 'kurzsichtig', zh: '近视', en: 'short-sighted' }, hyper: { de: 'weitsichtig', zh: '远视', en: 'long-sighted' } },
    glasses: { de: 'Brille', zh: '眼镜', en: 'Glasses' },
    gl:      { '0': { de: 'keine', zh: '不戴', en: 'none' }, '-1': { de: 'Zerstreuungslinse', zh: '凹透镜', en: 'diverging lens' }, '1': { de: 'Sammellinse', zh: '凸透镜', en: 'converging lens' } },
    rays:    { de: 'Strahlen zeigen', zh: '显示光线', en: 'Show rays' },
    record:  { de: 'Messwert eintragen', zh: '记录这组数据', en: 'Record reading' },
    clear:   { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:   { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    needSharp: { de: 'Erst ein scharfes Bild einstellen.', zh: '先把像调清楚。', en: 'First get a sharp image.' },
    preview: { de: 'Bild auf dem Schirm', zh: '光屏上的像', en: 'Image on the screen' },
    previewEye: { de: 'Bild auf der Netzhaut', zh: '视网膜上的像', en: 'Image on the retina' },
    sharp:   { de: 'scharf', zh: '清晰', en: 'sharp' },
    blurry:  { de: 'unscharf', zh: '模糊', en: 'blurred' },
    size:    { smaller: { de: 'kleiner', zh: '缩小', en: 'smaller' }, equal: { de: 'gleich groß', zh: '等大', en: 'same size' }, larger: { de: 'größer', zh: '放大', en: 'larger' } },
    rowB:    { de: 'B (Flamme 2,5 cm)', zh: 'B（火焰 2.5 cm）', en: 'B (flame 2.5 cm)' },
    rowSize: { de: 'Bild', zh: '像', en: 'Image' },
    lens:    { de: 'Linse', zh: '透镜', en: 'lens' },
    screen:  { de: 'Schirm', zh: '光屏', en: 'screen' },
    eyeLens: { de: 'Augenlinse', zh: '晶状体', en: 'eye lens' },
    retina:  { de: 'Netzhaut', zh: '视网膜', en: 'retina' },
    hint:    { de: 'Ziehe Kerze und Schirm im 3D-Bild auf der Schiene – oder benutze die Schieberegler.',
               zh: '在 3D 画面里沿导轨拖动蜡烛和光屏，或者使用滑块。',
               en: 'Drag the candle and the screen along the rail in the 3D view – or use the sliders.' },
    hintEye: { de: 'Stelle mit der Augenlinse scharf. Die Kerze kannst du auf der Schiene verschieben.',
               zh: '调节晶状体，让像变清晰。蜡烛可以在导轨上移动。',
               en: 'Focus with the eye lens. You can move the candle along the rail.' }
  };

  function compute(st) {
    const gl = st.mode === 'eye' ? st.glasses : 0;
    const P = 1 / st.f + (gl ? gl / GLASSES_F : 0);
    const fEff = 1 / P;
    const invB = P - 1 / st.g;
    const real = invB > 1e-6;
    const b = real ? 1 / invB : null;
    const spread = D * Math.abs(1 - st.s * invB);
    const sharp = real && spread < SHARP;
    const m = real ? b / st.g : null;
    const B = real ? G * m : null;
    const size = !real ? null : m < 0.93 ? 'smaller' : m > 1.07 ? 'larger' : 'equal';
    return { fEff, invB, b, real, spread, sharp, m, B, size, P };
  }

  /* ---------- picture on the screen (shared with the 3D texture) ---------- */
  function flamePath(c, x, y0, h, w) {
    // teardrop from the wick (x, y0) to the tip (x, y0 + h); h may be negative (inverted)
    c.beginPath();
    c.moveTo(x, y0 + h);
    c.bezierCurveTo(x + w * 0.55, y0 + h * 0.55, x + w * 0.62, y0 + h * 0.05, x, y0 - h * 0.08);
    c.bezierCurveTo(x - w * 0.62, y0 + h * 0.05, x - w * 0.55, y0 + h * 0.55, x, y0 + h);
    c.closePath();
  }

  /** Draws what appears on the screen. dark = black background (for an emissive map). */
  function drawScreen(c, W, H, st, dark, span = SCREEN_CM) {
    const res = st.res;
    c.save();
    c.filter = 'none';
    c.fillStyle = dark ? '#4a4844' : (st.mode === 'eye' ? '#f6e4df' : '#f1efe8');
    c.fillRect(0, 0, W, H);
    const px = W / span;
    const k = st.s / st.g;                       // chief-ray scale at the screen
    const h = G * k * px, w = Math.max(2, 0.9 * k * px);
    const blur = Math.min(90, (res.spread / 2) * px);
    const hImg = G * k;
    const bright = Math.max(0.1, Math.min(1, (hImg * hImg) / (hImg * hImg + res.spread * res.spread * 0.6) * Math.min(1.3, 22 / st.s)));
    const cx = W / 2, cy = H / 2;
    c.filter = blur > 0.6 ? `blur(${blur.toFixed(1)}px)` : 'none';
    c.globalCompositeOperation = dark ? 'lighter' : 'multiply';
    // faint image of the candle body (above the axis, because the image is upside down)
    const bodyCol = dark ? `rgba(120,95,60,${0.5 * bright})` : `rgba(190,150,90,${0.35 * bright})`;
    c.fillStyle = bodyCol;
    const bw = 2.0 * k * px;
    c.fillRect(cx - bw / 2, cy - BODY * k * px, bw, BODY * k * px);
    // the flame (pointing down)
    if (dark) c.globalCompositeOperation = 'lighter';
    const grad = c.createLinearGradient(0, cy, 0, cy + h);
    grad.addColorStop(0, `rgba(255,170,60,${bright})`);
    grad.addColorStop(0.45, `rgba(255,215,120,${bright})`);
    grad.addColorStop(1, `rgba(255,120,40,${0.8 * bright})`);
    if (!dark) c.globalCompositeOperation = 'source-over';
    c.fillStyle = grad;
    flamePath(c, cx, cy, h, w * 1.6);
    c.fill();
    c.fillStyle = `rgba(255,250,225,${bright})`;
    flamePath(c, cx, cy + h * 0.12, h * 0.55, w * 0.8);
    c.fill();
    c.restore();
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  // diagram mapping: rail cm → px; height cm → px (vertically stretched, as in school sketches)
  const VW = 660, VH = 300, AX = 150, HS = 13;
  const X = r => 30 + r * 6;
  const Y = y => AX - y * HS;

  window.Sims = window.Sims || {};
  window.Sims.lensbench = function (init) {
    const st = Object.assign({ mode: 'bench', f: 10, g: 30, s: 20, eye: 'normal', glasses: 0, rays: true, inv: false, records: [], locked: [] }, init);
    let api, svg, gStatic, gRays, gText, ctl = {}, readout, status, tableBox, hint, recBtn, clrBtn, recNote, prevCanvas, prevCap;
    const locked = k => st.locked.includes(k);
    const cm = v => `${N(v)} cm`;

    function clampState() {
      const R = RANGE[st.mode];
      st.g = Math.max(R.g[0], Math.min(R.g[1], Math.round(st.g / R.g[2]) * R.g[2]));
      if (st.mode === 'eye') {
        st.s = EYE_S[st.eye];
        st.f = Math.max(R.f[0], Math.min(R.f[1], Math.round(st.f * 10) / 10));
      } else {
        st.s = Math.max(R.s[0], Math.min(R.s[1], Math.round(st.s / R.s[2]) * R.s[2]));
      }
    }

    function build(stage, controls) {
      svg = S('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', class: 'ray-svg lens-svg' });
      gStatic = S('g', {}, svg);
      gRays = S('g', {}, svg);
      gText = S('g', { class: 'sim-text' }, svg);
      stage.append(svg);

      // 2D: drag the candle or the screen
      let dragging = null;
      const railAt = ev => { const r = svg.getBoundingClientRect(); return (((ev.clientX - r.left) / r.width) * VW - 30) / 6; };
      svg.addEventListener('pointerdown', ev => {
        const r = railAt(ev);
        const dc = Math.abs(r - (LENS_AT - st.g)), ds = Math.abs(r - (LENS_AT + st.s));
        if (!locked('g') && dc < 6 && dc <= ds) dragging = 'g';
        else if (st.mode === 'bench' && !locked('s') && ds < 6) dragging = 's';
        else return;
        svg.setPointerCapture(ev.pointerId);
      });
      svg.addEventListener('pointermove', ev => {
        if (!dragging) return;
        const r = railAt(ev);
        if (dragging === 'g') api_.setG(LENS_AT - r); else api_.setS(r - LENS_AT);
      });
      svg.addEventListener('pointerup', () => { dragging = null; });

      const R = RANGE[st.mode];
      if (st.mode === 'eye') {
        ctl.eye = Controls.segmented({ label: () => T(STR.eye),
          options: Object.keys(EYE_S).map(k => ({ value: k, label: () => T(STR.eyes[k]) })),
          value: st.eye, onChange: v => { st.eye = v; update(); } });
        ctl.g = Controls.slider({ label: () => T(STR.g), min: R.g[0], max: R.g[1], step: R.g[2], value: st.g,
          format: v => cm(v), onChange: v => { st.g = v; update(); } });
        ctl.f = Controls.slider({ label: () => T(STR.fEye), min: R.f[0], max: R.f[1], step: R.f[2], value: st.f,
          format: v => cm(v), onChange: v => { st.f = v; update(); } });
        ctl.glasses = Controls.segmented({ label: () => T(STR.glasses),
          options: [0, -1, 1].map(k => ({ value: k, label: () => T(STR.gl[String(k)]) })),
          value: st.glasses, onChange: v => { st.glasses = v; update(); } });
      } else {
        ctl.g = Controls.slider({ label: () => T(STR.g), min: R.g[0], max: R.g[1], step: R.g[2], value: st.g,
          format: v => cm(v), onChange: v => { st.g = v; update(); } });
        ctl.s = Controls.slider({ label: () => T(STR.s), min: R.s[0], max: R.s[1], step: R.s[2], value: st.s,
          format: v => cm(v), onChange: v => { st.s = v; update(); } });
        ctl.f = Controls.segmented({ label: () => T(STR.f),
          options: [10, 15].map(k => ({ value: k, label: () => `f = ${k} cm` })),
          value: st.f, onChange: v => { st.f = v; st.records = []; update(); } });
      }
      ctl.rays = Controls.toggle({ label: () => T(STR.rays), value: st.rays, onChange: v => { st.rays = v; update(); } });

      prevCanvas = el('canvas', { class: 'lens-preview-img', width: 220, height: 220 });
      prevCap = el('div', { class: 'lens-preview-cap' });
      status = el('div', { class: 'lens-status' });
      const preview = el('div', { class: 'lens-preview' }, prevCanvas, el('div', {}, prevCap, status));
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('record')) return; st.records = []; update(); } });
      recNote = el('span', { class: 'sim-hint lens-recnote' });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      const sliders = el('div', { class: 'lens-ctl' }, ...['eye', 'g', 's', 'f', 'glasses', 'rays'].filter(k => ctl[k]).map(k => ctl[k].el));
      controls.append(preview, sliders, readout);
      if (st.mode === 'bench') controls.append(el('div', { class: 'ray-rec' }, recBtn, clrBtn, recNote), tableBox);
      controls.append(hint);
    }

    function update(silent) {
      clampState();
      st.res = compute(st);
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      if (recBtn) recBtn.disabled = locked('record') || !st.res.sharp;
      if (!silent && api) api.changed();
    }

    function lensShape(x, half, thick, concave) {
      // biconvex (thick in the middle) or biconcave (thick at the rim) outline
      const top = AX - half, bot = AX + half, t = thick;
      if (!concave) return `M${x},${top} Q${x + t},${AX} ${x},${bot} Q${x - t},${AX} ${x},${top} Z`;
      const e = t / 2, d = 2 * (e - 1.5);
      return `M${x - e},${top} L${x + e},${top} Q${x + e - d},${AX} ${x + e},${bot} L${x - e},${bot} Q${x - e + d},${AX} ${x - e},${top} Z`;
    }

    function draw() {
      [gStatic, gRays, gText].forEach(g => { g.innerHTML = ''; });
      const res = st.res, eye = st.mode === 'eye';
      const xL = X(LENS_AT), xO = X(LENS_AT - st.g), xS = X(LENS_AT + st.s);
      const txt = (x, y, s, cls = 'ray-medium ray-small', anchor = 'middle') => {
        const t = S('text', { x, y, 'text-anchor': anchor, class: cls }, gText); t.textContent = s; return t;
      };

      // eye outline
      if (eye) {
        const x1 = xL - 10, x2 = xS + 8;
        S('ellipse', { cx: (x1 + x2) / 2, cy: AX, rx: (x2 - x1) / 2, ry: 118, fill: 'rgba(240,200,190,.18)', stroke: 'var(--line)', 'stroke-width': 2 }, gStatic);
      }
      // optical axis
      S('line', { x1: 14, y1: AX, x2: VW - 14, y2: AX, stroke: 'var(--muted)', 'stroke-width': 1.2, 'stroke-dasharray': '14 5 3 5' }, gStatic);
      // focal points
      if (!eye) {
        [[-1, 'F'], [1, "F'"], [-2, '2F'], [2, "2F'"]].forEach(([k, name]) => {
          const x = X(LENS_AT + k * st.f);
          if (x < 20 || x > VW - 20) return;
          if (Math.abs(k) === 1) S('circle', { cx: x, cy: AX, r: 4.5, fill: 'var(--text)' }, gStatic);
          else S('line', { x1: x, y1: AX - 6, x2: x, y2: AX + 6, stroke: 'var(--muted)', 'stroke-width': 2 }, gStatic);
          txt(x, AX + 24, name, Math.abs(k) === 1 ? 'ray-medium' : 'ray-medium ray-small');
        });
      } else {
        const x = X(LENS_AT + res.fEff);
        if (x < VW - 20) { S('circle', { cx: x, cy: AX, r: 4, fill: 'var(--text)' }, gStatic); txt(x, AX + 22, "F'"); }
      }
      // lens
      S('line', { x1: xL, y1: AX - 112, x2: xL, y2: AX + 112, stroke: 'var(--medium-line)', 'stroke-width': 1, 'stroke-dasharray': '4 4' }, gStatic);
      const thick = eye ? 4 + 120 / st.f : (st.f === 10 ? 12 : 8);
      S('path', { d: lensShape(xL, 70, thick, false), fill: 'var(--medium)', stroke: 'var(--medium-line)', 'stroke-width': 2 }, gStatic);
      txt(xL, AX - 80, T(eye ? STR.eyeLens : STR.lens));
      if (eye && st.glasses) {
        const xg = X(LENS_AT - 4);
        S('path', { d: lensShape(xg, 62, st.glasses > 0 ? 10 : 12, st.glasses < 0), fill: 'var(--medium)', stroke: 'var(--medium-line)', 'stroke-width': 2 }, gStatic);
      }
      // screen
      S('rect', { x: xS - 3, y: AX - 120, width: 6, height: 240, rx: 2, fill: eye ? '#d98c84' : 'var(--mirror)' }, gStatic);
      txt(xS + (eye ? -8 : 8), AX - 126, T(eye ? STR.retina : STR.screen), 'ray-medium ray-small', eye ? 'end' : 'start');
      // candle
      const cw = 12;
      S('rect', { x: xO - cw / 2, y: AX, width: cw, height: BODY * HS * 0.85, rx: 2, fill: '#efe6cf', stroke: '#b9ab86' }, gStatic);
      S('path', { d: flameD(xO, AX, -G * HS, 15), fill: '#ffae3b', stroke: '#e07b12', 'stroke-width': 1.2 }, gStatic);

      // image (real)
      if (res.real && res.b < 75 && !st.hideImg) {
        const xi = X(LENS_AT + res.b);
        if (xi < VW + 40) {
          const op = res.sharp ? 1 : 0.45;
          S('path', { d: flameD(xi, AX, G * HS * res.m, 15 * Math.min(2.2, res.m)), fill: res.sharp ? '#ffae3b' : 'none', stroke: '#e07b12', 'stroke-width': 1.6, 'stroke-dasharray': res.sharp ? '' : '5 4', opacity: op }, gStatic);
        }
      }

      // construction rays from the flame tip
      if (st.rays) {
        const tip = [LENS_AT - st.g, G];
        const fE = res.fEff, xEnd = LENS_AT + st.s;
        const after = (y0, slope) => [xEnd, y0 + slope * st.s];
        const rays = [];
        // parallel ray → through F'
        rays.push([tip, [LENS_AT, G], after(G, -G / fE)]);
        // central ray (straight through the centre)
        rays.push([tip, [LENS_AT, 0], after(0, -G / st.g)]);
        // focal ray (through F, or coming from F) → parallel
        if (Math.abs(st.g - fE) > 0.6) {
          const yl = G * fE / (fE - st.g);
          if (Math.abs(yl) < 9) rays.push([tip, [LENS_AT, yl], [xEnd, yl]]);
        }
        rays.forEach((pts, i) => {
          S('polyline', { points: pts.map(([r, y]) => `${X(r)},${Y(y)}`).join(' '), fill: 'none', stroke: 'var(--ray)', 'stroke-width': 2.2, opacity: i === 1 ? 0.9 : 0.75, 'stroke-linejoin': 'round' }, gRays);
        });
      }

      // distances
      const dim = (x1, x2, y, label) => {
        S('line', { x1, y1: y, x2, y2: y, stroke: 'var(--muted)', 'stroke-width': 1.2 }, gStatic);
        [x1, x2].forEach(x => S('line', { x1: x, y1: y - 6, x2: x, y2: y + 6, stroke: 'var(--muted)', 'stroke-width': 1.2 }, gStatic));
        return txt((x1 + x2) / 2, y - 6, label, 'ray-medium ray-small');
      };
      const gLab = dim(xO, xL, VH - 14, `g = ${cm(st.g)}`);
      const bLab = dim(xL, xS, VH - 14, (res.sharp ? 'b = ' : '') + cm(st.s));
      CC.declutter([gLab, bLab]); // short distances: lift the second label instead of overlapping

      // readout, status, preview
      readout.textContent = res.sharp
        ? `g = ${cm(st.g)}  ·  b = ${cm(st.s)}` + (st.hideB ? '' : `  ·  B = ${cm(res.B)} (${T(STR.size[res.size])})`)
        : `g = ${cm(st.g)}  ·  ${T(eye ? STR.retina : STR.screen)}: ${cm(st.s)}`;
      status.textContent = res.sharp ? '✓ ' + T(STR.sharp) : T(STR.blurry);
      status.classList.toggle('is-sharp', res.sharp);
      prevCap.textContent = T(eye ? STR.previewEye : STR.preview);
      drawScreen(prevCanvas.getContext('2d'), prevCanvas.width, prevCanvas.height, st, true, 12);
      if (recBtn) {
        recBtn.textContent = '＋ ' + T(STR.record);
        clrBtn.textContent = T(STR.clear);
        clrBtn.hidden = !st.records.length;
        recNote.textContent = res.sharp ? '' : T(STR.needSharp);
        tableBox.innerHTML = '';
        if (st.records.length) {
          const tbl = el('table', { class: 'meter-table' });
          tbl.append(el('tr', {}, el('th', { text: 'g' }), ...st.records.map(r => el('td', { text: cm(r.g) }))));
          tbl.append(el('tr', {}, el('th', { text: 'b' }), ...st.records.map(r => el('td', { text: cm(r.b) }))));
          tbl.append(el('tr', {}, el('th', { text: T(STR.rowB) }), ...st.records.map(r => el('td', { text: cm(r.B) }))));
          tbl.append(el('tr', {}, el('th', { text: T(STR.rowSize) }), ...st.records.map(r => el('td', { text: T(STR.size[r.size]) }))));
          if (st.inv) {
            // lens equation check: 1/g + 1/b (in 1/cm) and image scale
            tbl.append(el('tr', {}, el('th', { text: '1/g + 1/b' }), ...st.records.map(r => el('td', { text: `${N(1 / r.g + 1 / r.b, 3)} 1/cm` }))));
            tbl.append(el('tr', {}, el('th', { text: 'b / g' }), ...st.records.map(r => el('td', { text: N(r.b / r.g, 2) }))));
            tbl.append(el('tr', {}, el('th', { text: 'B / G' }), ...st.records.map(r => el('td', { text: N(r.B / G, 2) }))));
          }
          tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
        }
      }
      hint.textContent = T(eye ? STR.hintEye : STR.hint);
      svg.setAttribute('aria-label', readout.textContent + ' · ' + status.textContent);
    }

    function flameD(x, y0, h, w) {
      // SVG teardrop, h < 0 points up (screen coordinates)
      return `M${x},${y0 + h} C${x + w * 0.55},${y0 + h * 0.55} ${x + w * 0.62},${y0 + h * 0.05} ${x},${y0 - h * 0.08} C${x - w * 0.62},${y0 + h * 0.05} ${x - w * 0.55},${y0 + h * 0.55} ${x},${y0 + h} Z`;
    }

    const api_ = {
      get state() { return st; },
      LENS_AT, G, D, SCREEN_CM, BODY,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        st.hideImg = !!cfg.hideImg; st.hideB = !!cfg.hideB;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      setG(g) {
        if (locked('g')) return;
        const old = st.g; st.g = g; clampState();
        if (st.g !== old) update(); else st.g = old;
      },
      setS(s) {
        if (locked('s') || st.mode === 'eye') return;
        const old = st.s; st.s = s; clampState();
        if (st.s !== old) update(); else st.s = old;
      },
      record() {
        if (locked('record') || !st.res.sharp) return;
        const r = { g: st.g, b: st.s, B: G * st.s / st.g, size: st.res.size }; // image size on the screen
        st.records = st.records.filter(x => x.g !== r.g).concat(r).sort((p, q) => q.g - p.g).slice(-8);
        update();
      },
      drawScreen(c, w, h, dark) { drawScreen(c, w, h, st, dark); },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
