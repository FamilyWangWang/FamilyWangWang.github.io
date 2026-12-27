/* Optik – colours: a glass prism splits white light into a spectrum (with colour filters), and three
   coloured spotlights mix additively on a white screen (with coloured shadows of a stick).
   This file holds the ray tracing, the controls, the 2D top view and the picture on the screen.
   sims/colors3d.js renders the same state in 3D.

   mode 'prism': filter 'none'|'red'|'green'|'blue'|'redgreen'
   mode 'mix'  : r, g, b (lamps on/off), stick (bool)
   apply(cfg) keys: mode, filter, r, g, b, stick, locked (any of 'filter','r','g','b','stick') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const NS = 'http://www.w3.org/2000/svg';
  const D2R = Math.PI / 180;

  const STR = {
    filter: { de: 'Farbfilter', zh: '滤色片', en: 'Colour filter' },
    filters: {
      none: { de: 'keiner', zh: '不放', en: 'none' }, red: { de: 'rot', zh: '红', en: 'red' }, green: { de: 'grün', zh: '绿', en: 'green' },
      blue: { de: 'blau', zh: '蓝', en: 'blue' }, redgreen: { de: 'rot + grün', zh: '红 + 绿', en: 'red + green' }
    },
    r: { de: 'rote Lampe', zh: '红灯', en: 'red lamp' }, g: { de: 'grüne Lampe', zh: '绿灯', en: 'green lamp' }, b: { de: 'blaue Lampe', zh: '蓝灯', en: 'blue lamp' },
    stick: { de: 'Stab vor dem Schirm', zh: '光屏前放一根杆', en: 'Rod in front of the screen' },
    preview: { de: 'Auf dem Schirm', zh: '光屏上', en: 'On the screen' },
    lightbox: { de: 'Lampe', zh: '光源', en: 'lamp' },
    prism: { de: 'Prisma', zh: '棱镜', en: 'prism' },
    screen: { de: 'Schirm', zh: '光屏', en: 'screen' },
    rod: { de: 'Stab', zh: '杆', en: 'rod' },
    mixOut: { de: 'In der Mitte: {c}', zh: '中间的颜色：{c}', en: 'In the middle: {c}' },
    colours: {
      black: { de: 'schwarz', zh: '黑', en: 'black' }, red: { de: 'rot', zh: '红', en: 'red' }, green: { de: 'grün', zh: '绿', en: 'green' }, blue: { de: 'blau', zh: '蓝', en: 'blue' },
      yellow: { de: 'gelb', zh: '黄', en: 'yellow' }, cyan: { de: 'cyan (türkis)', zh: '青', en: 'cyan' }, magenta: { de: 'magenta (pink)', zh: '品红', en: 'magenta' }, white: { de: 'weiß', zh: '白', en: 'white' }
    },
    spec: { de: 'Spektrum: {a} bis {b}', zh: '光谱：从{a}到{b}', en: 'Spectrum: {a} to {b}' },
    nothing: { de: 'Kein Licht kommt durch.', zh: '没有光能通过。', en: 'No light gets through.' }
  };

  /* ---------- light ---------- */
  const LAMBDAS = [];
  for (let l = 400; l <= 700; l += 6) LAMBDAS.push(l);
  const nGlass = l => 1.46 + 20000 / (l * l);           // exaggerated dispersion for visibility
  const FILTER = {
    none: () => true, red: l => l >= 615, green: l => l >= 495 && l <= 570, blue: l => l <= 490, redgreen: () => false
  };
  function hueName(l) { return l < 450 ? 'violett' : l < 490 ? 'blue' : l < 510 ? 'cyan' : l < 570 ? 'green' : l < 590 ? 'yellow' : l < 615 ? 'orange' : 'red'; }
  const HUE = {
    violett: { de: 'Violett', zh: '紫', en: 'violet' }, blue: { de: 'Blau', zh: '蓝', en: 'blue' }, cyan: { de: 'Türkis', zh: '青', en: 'cyan' },
    green: { de: 'Grün', zh: '绿', en: 'green' }, yellow: { de: 'Gelb', zh: '黄', en: 'yellow' }, orange: { de: 'Orange', zh: '橙', en: 'orange' }, red: { de: 'Rot', zh: '红', en: 'red' }
  };
  /** Approximate sRGB colour of a wavelength (0..1). */
  function lambdaRGB(l) {
    let r = 0, g = 0, b = 0;
    if (l < 440) { r = -(l - 440) / 40; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; }
    else if (l < 510) { g = 1; b = -(l - 510) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; }
    else if (l < 645) { r = 1; g = -(l - 645) / 65; } else r = 1;
    const f = l < 420 ? 0.3 + 0.7 * (l - 400) / 20 : l > 680 ? 0.3 + 0.7 * (700 - l) / 20 : 1;
    return [r * f, g * f, b * f];
  }

  /* ---------- prism geometry (cm, top view; x to the right, z towards the viewer = down in the sketch) ---------- */
  const SIDE = 10, CR = SIDE / Math.sqrt(3);
  const TRI = [[0, -CR], [SIDE / 2, CR / 2], [-SIDE / 2, CR / 2]];     // apex away from the viewer
  const IN_DIR = [Math.cos(-19 * D2R), Math.sin(-19 * D2R)];
  const AIM = [(TRI[0][0] + TRI[2][0]) / 2, (TRI[0][1] + TRI[2][1]) / 2];
  const SRC = [AIM[0] - IN_DIR[0] * 40, AIM[1] - IN_DIR[1] * 40];
  const FILTER_AT = [AIM[0] - IN_DIR[0] * 18, AIM[1] - IN_DIR[1] * 18];
  const OUT_DIR = [Math.cos(19 * D2R), Math.sin(19 * D2R)];
  const EXIT_C = [(TRI[0][0] + TRI[1][0]) / 2, (TRI[0][1] + TRI[1][1]) / 2];
  const SCR_D = 60;
  const SCR_C = [EXIT_C[0] + OUT_DIR[0] * SCR_D, EXIT_C[1] + OUT_DIR[1] * SCR_D];
  const SCR_U = [-OUT_DIR[1], OUT_DIR[0]];                      // along the screen
  const SCR_HALF = 12;

  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  function refract(d, nrm, n1, n2) {
    // nrm points against d
    const eta = n1 / n2, ci = -dot(nrm, d), k = 1 - eta * eta * (1 - ci * ci);
    if (k < 0) return null;
    const ct = Math.sqrt(k);
    return [eta * d[0] + (eta * ci - ct) * nrm[0], eta * d[1] + (eta * ci - ct) * nrm[1]];
  }
  function hitEdge(p, d, skip) {
    let best = null;
    for (let i = 0; i < 3; i++) {
      if (i === skip) continue;
      const a = TRI[i], b = TRI[(i + 1) % 3], e = [b[0] - a[0], b[1] - a[1]];
      const den = d[0] * e[1] - d[1] * e[0];
      if (Math.abs(den) < 1e-9) continue;
      const t = ((a[0] - p[0]) * e[1] - (a[1] - p[1]) * e[0]) / den;
      const u = ((a[0] - p[0]) * d[1] - (a[1] - p[1]) * d[0]) / den;
      if (t > 1e-6 && u >= 0 && u <= 1 && (!best || t < best.t)) {
        let nrm = [e[1] / Math.hypot(...e), -e[0] / Math.hypot(...e)];
        const cen = [0, 0], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        if (dot(nrm, [mid[0] - cen[0], mid[1] - cen[1]]) < 0) nrm = [-nrm[0], -nrm[1]]; // outward
        best = { t, i, P: [p[0] + d[0] * t, p[1] + d[1] * t], nrm };
      }
    }
    return best;
  }
  function traceLambda(l) {
    const n = nGlass(l);
    const h1 = hitEdge(SRC, IN_DIR, -1);
    const d1 = refract(IN_DIR, h1.nrm, 1, n);
    const h2 = hitEdge(h1.P, d1, h1.i);
    const d2 = refract(d1, [-h2.nrm[0], -h2.nrm[1]], n, 1);
    if (!d2) return null;
    // to the screen line
    const den = dot(d2, OUT_DIR);
    const t = dot([SCR_C[0] - h2.P[0], SCR_C[1] - h2.P[1]], OUT_DIR) / den;
    const Q = [h2.P[0] + d2[0] * t, h2.P[1] + d2[1] * t];
    const s = dot([Q[0] - SCR_C[0], Q[1] - SCR_C[1]], SCR_U);
    return { l, A: h1.P, B: h2.P, Q, s, rgb: lambdaRGB(l) };
  }
  const RAYS = LAMBDAS.map(traceLambda).filter(Boolean);

  /* ---------- additive mixing ---------- */
  const SPOTS = { r: { u: -3.2, v: 2, c: [1, 0, 0] }, g: { u: 3.2, v: 2, c: [0, 1, 0] }, b: { u: 0, v: -3.4, c: [0, 0.25, 1] } };
  const SPOT_R = 6;
  const LAMP_X = { r: -20, g: 0, b: 20 };   // lamp positions (lateral, cm), 60 cm in front of the screen
  const STICK_D = 5.5;                       // stick in front of the screen
  const stickShadow = k => -LAMP_X[k] * STICK_D / (60 - STICK_D);

  function mixName(st) {
    const on = ['r', 'g', 'b'].filter(k => st[k]).join('');
    return { '': 'black', r: 'red', g: 'green', b: 'blue', rg: 'yellow', gb: 'cyan', rb: 'magenta', rgb: 'white' }[on];
  }

  function drawScreen(c, W, H, st) {
    c.save();
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#121316';
    c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'lighter';
    if (st.mode === 'prism') {
      const px = W / (2 * SCR_HALF), pass = FILTER[st.filter];
      RAYS.forEach(r => {
        if (st.hide || !pass(r.l)) return;
        const x = W / 2 + r.s * px;
        const g = c.createLinearGradient(x - 0.9 * px, 0, x + 0.9 * px, 0);
        const [R, G, B] = r.rgb.map(v => Math.round(v * 255));
        g.addColorStop(0, `rgba(${R},${G},${B},0)`); g.addColorStop(0.5, `rgba(${R},${G},${B},0.55)`); g.addColorStop(1, `rgba(${R},${G},${B},0)`);
        c.fillStyle = g;
        c.fillRect(x - 0.9 * px, H * 0.18, 1.8 * px, H * 0.64);
      });
    } else {
      const px = W / 24, cx = W / 2, cy = H / 2;
      ['r', 'g', 'b'].forEach(k => {
        if (!st[k]) return;
        const s = SPOTS[k];
        c.save();
        c.beginPath(); c.arc(cx + s.u * px, cy - s.v * px, SPOT_R * px, 0, Math.PI * 2); c.clip();
        c.beginPath(); c.rect(0, 0, W, H);
        if (st.stick) c.rect(cx + stickShadow(k) * px - 0.6 * px, cy - 12 * px, 1.2 * px, 24 * px);
        c.fillStyle = `rgb(${s.c.map(v => Math.round(v * 255)).join(',')})`;
        c.fill('evenodd');
        c.restore();
      });
    }
    c.restore();
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const VW = 640, VH = 280;
  // prism view: x −45..80 cm, z −20..35
  const PX = x => 20 + (x + 45) * 4.6, PZ = z => 120 + z * 4.6;
  // mix view: lateral −30..30, depth 0..65
  const MX = x => 320 + x * 5.6, MZ = y => 30 + y * 3.6;

  window.Sims = window.Sims || {};
  window.Sims.colors = function (init) {
    const st = Object.assign({ mode: 'prism', filter: 'none', r: true, g: false, b: false, stick: false, locked: [] }, init);
    let api, svg, g0, gT, ctl = {}, readout, prev, prevCap, groups = {};
    const locked = k => st.locked.includes(k);
    const rgbStr = c => `rgb(${c.map(v => Math.round(v * 255)).join(',')})`;

    function build(stage, controls) {
      svg = S('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', class: 'ray-svg lens-svg' });
      svg.style.cursor = 'default';
      g0 = S('g', {}, svg); gT = S('g', { class: 'sim-text' }, svg);
      stage.append(svg);
      ctl.filter = Controls.segmented({ label: () => T(STR.filter), options: Object.keys(FILTER).map(k => ({ value: k, label: () => T(STR.filters[k]) })),
        value: st.filter, onChange: v => { st.filter = v; update(); } });
      ['r', 'g', 'b', 'stick'].forEach(k => {
        ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: v => { st[k] = v; update(); } });
      });
      prev = el('canvas', { class: 'lens-preview-img', width: 240, height: 176 });
      prev.style.height = 'auto';
      prevCap = el('div', { class: 'lens-preview-cap' });
      readout = el('div', { class: 'lens-status' });
      groups.prism = el('div', { class: 'lens-ctl' }, ctl.filter.el);
      groups.mix = el('div', { class: 'lens-ctl' }, ctl.r.el, ctl.g.el, ctl.b.el, ctl.stick.el);
      controls.append(el('div', { class: 'lens-preview' }, prev, el('div', {}, prevCap, readout)), groups.prism, groups.mix);
    }

    function update(silent) {
      draw();
      Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      groups.prism.style.display = st.mode === 'prism' ? '' : 'none';
      groups.mix.style.display = st.mode === 'mix' ? '' : 'none';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, anchor = 'middle', cls = 'ray-medium ray-small') => { S('text', { x, y, 'text-anchor': anchor, class: cls }, gT).textContent = s; };

    function draw() {
      g0.innerHTML = ''; gT.innerHTML = '';
      if (st.mode === 'prism') drawPrism(); else drawMix();
      prevCap.textContent = T(STR.preview);
      drawScreen(prev.getContext('2d'), prev.width, prev.height, st);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawPrism() {
      const pass = FILTER[st.filter];
      const line = (a, b, col, w, op = 1) => S('line', { x1: PX(a[0]), y1: PZ(a[1]), x2: PX(b[0]), y2: PZ(b[1]), stroke: col, 'stroke-width': w, opacity: op, 'stroke-linecap': 'round' }, g0);
      // light box
      const ang = Math.atan2(IN_DIR[1], IN_DIR[0]) * 180 / Math.PI;
      S('rect', { x: PX(SRC[0]) - 22, y: PZ(SRC[1]) - 10, width: 30, height: 20, rx: 3, fill: '#30343a', transform: `rotate(${ang} ${PX(SRC[0])} ${PZ(SRC[1])})` }, g0);
      txt(PX(SRC[0]) - 6, PZ(SRC[1]) - 18, T(STR.lightbox));
      // incoming white beam (coloured after the filter)
      const passing = RAYS.filter(r => pass(r.l));
      const fc = passing.length ? mixRGB(passing) : null;
      line(SRC, st.filter === 'none' ? AIM : FILTER_AT, '#f4f1e6', 4);
      if (st.filter !== 'none') {
        if (fc) line(FILTER_AT, AIM, rgbStr(fc), 4);
        const fa = Math.atan2(IN_DIR[1], IN_DIR[0]) * 180 / Math.PI + 90;
        const fcol = { red: '#e0261b', green: '#1f9d3a', blue: '#2456d6', redgreen: '#6b4a12' }[st.filter];
        S('rect', { x: PX(FILTER_AT[0]) - 3, y: PZ(FILTER_AT[1]) - 22, width: 6, height: 44, fill: fcol, opacity: 0.85, transform: `rotate(${fa - 90} ${PX(FILTER_AT[0])} ${PZ(FILTER_AT[1])})` }, g0);
      }
      // prism
      S('polygon', { points: TRI.map(p => `${PX(p[0])},${PZ(p[1])}`).join(' '), fill: 'var(--medium)', stroke: 'var(--medium-line)', 'stroke-width': 2 }, g0);
      txt(PX(0), PZ(CR / 2) + 22, T(STR.prism));
      // rays inside and after
      (st.hide ? [] : passing).forEach(r => {
        const col = rgbStr(r.rgb);
        line(r.A, r.B, col, 1.6, 0.8);
        line(r.B, r.Q, col, 1.8, 0.9);
      });
      // screen
      const e1 = [SCR_C[0] - SCR_U[0] * SCR_HALF, SCR_C[1] - SCR_U[1] * SCR_HALF], e2 = [SCR_C[0] + SCR_U[0] * SCR_HALF, SCR_C[1] + SCR_U[1] * SCR_HALF];
      line(e1, e2, 'var(--mirror)', 6);
      txt(PX(e1[0]) + 14, PZ(e1[1]) - 6, T(STR.screen), 'start');
      if (st.hide) readout.textContent = '?';
      else if (!passing.length) readout.textContent = T(STR.nothing);
      else {
        const a = hueName(passing[0].l), b = hueName(passing[passing.length - 1].l);
        readout.textContent = a === b ? T(HUE[a]) : T(STR.spec).replace('{a}', T(HUE[a])).replace('{b}', T(HUE[b]));
      }
    }

    function drawMix() {
      const scrY = 62;
      S('line', { x1: MX(-28), y1: MZ(scrY), x2: MX(28), y2: MZ(scrY), stroke: 'var(--mirror)', 'stroke-width': 6 }, g0);
      txt(MX(28), MZ(scrY) - 10, T(STR.screen), 'end');
      ['r', 'g', 'b'].forEach(k => {
        const x = LAMP_X[k], col = rgbStr(SPOTS[k].c);
        if (st[k]) {
          const u = SPOTS[k].u;
          S('polygon', { points: `${MX(x)},${MZ(2)} ${MX(u - SPOT_R)},${MZ(scrY)} ${MX(u + SPOT_R)},${MZ(scrY)}`, fill: col, opacity: 0.18 }, g0);
        }
        S('rect', { x: MX(x) - 10, y: MZ(0) - 6, width: 20, height: 14, rx: 3, fill: st[k] ? col : 'var(--line)', stroke: 'var(--text)', 'stroke-width': 1 }, g0);
      });
      if (st.stick) {
        S('circle', { cx: MX(0), cy: MZ(scrY - STICK_D), r: 5, fill: '#e9e6dc', stroke: 'var(--text)' }, g0);
        txt(MX(0) + 10, MZ(scrY - STICK_D) + 5, T(STR.rod), 'start');
      }
      readout.textContent = T(STR.mixOut).replace('{c}', T(STR.colours[mixName(st)]));
    }

    function mixRGB(list) {
      const s = [0, 0, 0];
      list.forEach(r => r.rgb.forEach((v, i) => { s[i] += v; }));
      const m = Math.max(...s) || 1;
      return s.map(v => v / m);
    }

    const api_ = {
      get state() { return st; },
      RAYS, TRI, SRC, IN_DIR, AIM, FILTER_AT, SCR_C, SCR_U, SCR_HALF, OUT_DIR, SPOTS, SPOT_R, LAMP_X, STICK_D, FILTER,
      mixRGB, mixName: () => mixName(st),
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) { Object.assign(st, cfg); st.hide = !!cfg.hide; if (!cfg.locked) st.locked = []; update(true); },
      drawScreen(c, w, h) { drawScreen(c, w, h, st); },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
