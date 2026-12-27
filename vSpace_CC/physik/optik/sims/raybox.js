/* Optik – optical disc (optische Scheibe): a narrow light beam hits a plane mirror or a
   half-cylinder (acrylic glass / water) at the centre of a disc with a degree scale.
   This file holds the physics, the controls and the 2D ray diagram. sims/raybox3d.js renders
   the same state on a 3D lab table.

   Diagram coordinates: disc centre (0,0), disc radius 1, y points away from the viewer.
   The surface (mirror / flat face of the half-cylinder) lies on the x-axis, the normal (Lot) on the y-axis.

   apply(cfg) keys:
     setup     'mirror' | 'refract' (air → material) | 'total' (material → air)
     alpha     angle of incidence in degrees (0 … 85)      side  -1 = light from the left, +1 = from the right
     material  'acryl' | 'wasser'                          angles  show angle arcs and values
     records   [{ a, b }] recorded readings (b = null for total reflection)
     locked    any of 'alpha', 'material', 'angles', 'record'
   state.res = { alpha, beta, tir, R, critical, n1, n2, rays:[{ from, to, I, kind }] } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const NS = 'http://www.w3.org/2000/svg';
  const D2R = Math.PI / 180;

  const MATERIALS = {
    acryl:  { n: 1.49, name: { de: 'Plexiglas', zh: '有机玻璃', en: 'acrylic glass' } },
    wasser: { n: 1.33, name: { de: 'Wasser', zh: '水', en: 'water' } }
  };

  const STR = {
    alpha:    { de: 'Einfallswinkel α', zh: '入射角 α', en: 'Angle of incidence α' },
    material: { de: 'Material', zh: '材料', en: 'Material' },
    angles:   { de: 'Winkel anzeigen', zh: '显示角度', en: 'Show angles' },
    record:   { de: 'Messwert eintragen', zh: '记录这组数据', en: 'Record reading' },
    clear:    { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:    { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    tr:       { de: 'Totalreflexion', zh: '全反射', en: 'total reflection' },
    air:      { de: 'Luft', zh: '空气', en: 'air' },
    lot:      { de: 'Lot', zh: '法线', en: 'normal' },
    mirror:   { de: 'Spiegel', zh: '平面镜', en: 'mirror' },
    hintDrag: { de: 'Ziehe die Lichtquelle im 3D-Bild am Rand der Scheibe entlang – oder benutze den Schieberegler.',
                zh: '在 3D 画面里沿着圆盘边缘拖动光源，或者使用滑块。',
                en: 'Drag the light source along the edge of the disc in the 3D view – or use the slider.' }
  };

  /** Fresnel reflectance for unpolarised light. */
  function fresnel(n1, n2, ci, ct) {
    const rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct);
    const rp = (n2 * ci - n1 * ct) / (n2 * ci + n1 * ct);
    return (rs * rs + rp * rp) / 2;
  }

  function trace(st) {
    const a = st.alpha * D2R, side = st.side, hs = st.setup === 'total' ? -1 : 1;
    const n = MATERIALS[st.material].n;
    const n1 = st.setup === 'total' ? n : 1, n2 = st.setup === 'total' ? 1 : n;
    const S = [side * Math.sin(a), hs * Math.cos(a)];
    const res = { alpha: st.alpha, beta: null, tir: false, R: 0, n1, n2, S, hs, rays: [], critical: null };
    res.rays.push({ from: S, to: [0, 0], I: 1, kind: 'in' });
    const reflDir = [-side * Math.sin(a), hs * Math.cos(a)];
    if (st.setup === 'mirror') {
      res.beta = st.alpha;
      res.R = 0.92;
      res.rays.push({ from: [0, 0], to: reflDir, I: 0.92, kind: 'refl' });
      return res;
    }
    if (n1 > n2) res.critical = Math.asin(n2 / n1) / D2R;
    const sb = (n1 / n2) * Math.sin(a);
    if (sb >= 1) {
      res.tir = true;
      res.R = 1;
      res.rays.push({ from: [0, 0], to: reflDir, I: 1, kind: 'refl' });
      return res;
    }
    const b = Math.asin(sb);
    res.beta = b / D2R;
    res.R = fresnel(n1, n2, Math.cos(a), Math.cos(b));
    res.rays.push({ from: [0, 0], to: [-side * Math.sin(b), -hs * Math.cos(b)], I: 1 - res.R, kind: 'trans' });
    res.rays.push({ from: [0, 0], to: reflDir, I: res.R, kind: 'refl' });
    return res;
  }

  /** Opacity for a beam of relative intensity I (faint reflections stay visible). */
  const vis = I => (I < 0.002 ? 0 : 0.18 + 0.82 * Math.sqrt(I));

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const C = 250, RAD = 200;
  const P = ([x, y]) => [C + RAD * x, C - RAD * y];

  window.Sims = window.Sims || {};
  window.Sims.raybox = function (init) {
    const st = Object.assign({ setup: 'mirror', alpha: 30, side: -1, material: 'acryl', angles: true, records: [], locked: [] }, init);
    let api, svg, gStatic, gRays, gText, ctl = {}, readout, tableBox, hint, recBtn, clrBtn;
    const uid = 'r' + Math.random().toString(36).slice(2, 7);
    const locked = k => st.locked.includes(k);
    const deg = x => `${Math.round(x)}°`;
    const outName = () => (st.setup === 'mirror' || st.res.tir ? "α'" : 'β');

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 500 500', role: 'img', class: 'ray-svg' });
      const defs = S('defs', {}, svg);
      const mk = S('marker', { id: uid + 'arr', viewBox: '0 0 10 10', refX: 5, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto' }, defs);
      S('path', { d: 'M0,1 L9,5 L0,9 z', fill: 'var(--ray)' }, mk);
      gStatic = S('g', {}, svg);
      gRays = S('g', {}, svg);
      gText = S('g', { class: 'sim-text' }, svg);
      stage.append(svg);

      // 2D: click or drag on the disc to set the angle
      let dragging = false;
      const fromEvent = ev => {
        const r = svg.getBoundingClientRect();
        const x = ((ev.clientX - r.left) / r.width * 500 - C) / RAD;
        const y = -((ev.clientY - r.top) / r.height * 500 - C) / RAD;
        api_.setFromPoint(x, y);
      };
      svg.addEventListener('pointerdown', ev => { if (locked('alpha')) return; dragging = true; svg.setPointerCapture(ev.pointerId); fromEvent(ev); });
      svg.addEventListener('pointermove', ev => { if (dragging) fromEvent(ev); });
      svg.addEventListener('pointerup', () => { dragging = false; });

      ctl.alpha = Controls.slider({ label: () => T(STR.alpha), min: 0, max: 85, step: 1, value: st.alpha,
        format: v => `${v}°`, onChange: v => { st.alpha = v; update(); } });
      ctl.material = Controls.segmented({ label: () => T(STR.material),
        options: Object.keys(MATERIALS).map(k => ({ value: k, label: () => T(MATERIALS[k].name) })),
        value: st.material, onChange: v => { st.material = v; st.records = []; update(); } });
      ctl.angles = Controls.toggle({ label: () => T(STR.angles), value: st.angles, onChange: v => { st.angles = v; update(); } });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('record')) return; st.records = []; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(ctl.alpha.el, ctl.material.el, ctl.angles.el, readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function update(silent) {
      st.alpha = Math.max(0, Math.min(85, Math.round(st.alpha)));
      st.res = trace(st);
      draw();
      ctl.alpha.set(st.alpha); ctl.material.set(st.material); ctl.angles.set(st.angles);
      ctl.alpha.disable(locked('alpha')); ctl.material.disable(locked('material')); ctl.angles.disable(locked('angles'));
      ctl.material.el.style.display = st.setup === 'mirror' ? 'none' : '';
      recBtn.disabled = locked('record');
      if (!silent && api) api.changed();
    }

    function arcPath(r, t1, t2) {
      let d = t2 - t1;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      const [x1, y1] = P([r * Math.cos(t1), r * Math.sin(t1)]);
      const [x2, y2] = P([r * Math.cos(t1 + d), r * Math.sin(t1 + d)]);
      return { d: `M${x1},${y1} A${r * RAD},${r * RAD} 0 0 ${d > 0 ? 0 : 1} ${x2},${y2}`, mid: t1 + d / 2 };
    }

    function draw() {
      [gStatic, gRays, gText].forEach(g => { g.innerHTML = ''; });
      const res = st.res;
      // disc and scale
      S('circle', { cx: C, cy: C, r: RAD, fill: 'var(--surface)', stroke: 'var(--line)', 'stroke-width': 2 }, gStatic);
      for (let d = 0; d < 360; d += 5) {
        const t = d * D2R, long = d % 10 === 0;
        const [x1, y1] = P([Math.cos(t), Math.sin(t)]);
        const [x2, y2] = P([(long ? 0.93 : 0.96) * Math.cos(t), (long ? 0.93 : 0.96) * Math.sin(t)]);
        S('line', { x1, y1, x2, y2, stroke: 'var(--muted)', 'stroke-width': long ? 1.6 : 1 }, gStatic);
        if (d % 30 === 0) {
          let v = (d + 90) % 180; v = v > 90 ? 180 - v : v; // degrees from the normal
          const [tx, ty] = P([0.85 * Math.cos(t), 0.85 * Math.sin(t)]);
          S('text', { x: tx, y: ty + 5, 'text-anchor': 'middle', class: 'ray-scale' }, gText).textContent = v;
        }
      }
      // element
      if (st.setup === 'mirror') {
        const [x1, y1] = P([-0.62, 0]), [x2, y2] = P([0.62, 0]);
        for (let k = -0.58; k <= 0.58; k += 0.06) {
          const [hx, hy] = P([k, 0]);
          S('line', { x1: hx, y1: hy + 4, x2: hx - 8, y2: hy + 14, stroke: 'var(--muted)', 'stroke-width': 1.2 }, gStatic);
        }
        S('line', { x1, y1, x2, y2, stroke: 'var(--mirror)', 'stroke-width': 6, 'stroke-linecap': 'round' }, gStatic);
      } else {
        const r = 0.571;
        const [x1, y1] = P([-r, 0]), [x2, y2] = P([r, 0]);
        S('path', { d: `M${x1},${y1} A${r * RAD},${r * RAD} 0 0 0 ${x2},${y2} Z`, fill: 'var(--medium)', stroke: 'var(--medium-line)', 'stroke-width': 2 }, gStatic);
        const [mx, my] = P([0, -0.5]);
        S('text', { x: mx, y: my + 5, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, gText).textContent = T(MATERIALS[st.material].name);
        const [ax, ay] = P([0.62, 0.5]);
        S('text', { x: ax, y: ay, 'text-anchor': 'middle', class: 'ray-medium' }, gText).textContent = T(STR.air);
      }
      // normal (Lot)
      const [lx1, ly1] = P([0, 1]), [lx2, ly2] = P([0, -1]);
      S('line', { x1: lx1, y1: ly1, x2: lx2, y2: ly2, stroke: 'var(--muted)', 'stroke-width': 1.5, 'stroke-dasharray': '7 6' }, gStatic);
      const [lt, ltY] = P([0.04, 0.72]);
      S('text', { x: lt, y: ltY, class: 'ray-medium' }, gText).textContent = T(STR.lot);

      // rays
      res.rays.forEach(r => {
        const o = st.hideOut && !st.angles && r.kind === 'refl' ? 0 : vis(r.I);
        if (!o || (st.hide && r.kind !== 'in')) return;
        const from = r.kind === 'in' ? [r.from[0] * 1.08, r.from[1] * 1.08] : r.from;
        const [x1, y1] = P(from), [x2, y2] = P(r.to);
        S('polyline', {
          points: `${x1},${y1} ${(x1 + x2) / 2},${(y1 + y2) / 2} ${x2},${y2}`,
          fill: 'none', stroke: 'var(--ray)', 'stroke-width': 3.2, opacity: o, 'stroke-linecap': 'round',
          'marker-mid': `url(#${uid}arr)`
        }, gRays);
      });
      // light box
      const [bx, by] = P([res.S[0] * 1.13, res.S[1] * 1.13]);
      const ang = Math.atan2(-(res.S[1]), res.S[0]) * 180 / Math.PI;
      S('rect', { x: bx - 22, y: by - 11, width: 44, height: 22, rx: 4, fill: 'var(--wire)', transform: `rotate(${ang} ${bx} ${by})` }, gStatic);

      // angle arcs
      if (st.angles) {
        const lotIn = Math.atan2(res.hs, 0), lotOut = Math.atan2(-res.hs, 0);
        const arc = (r, t1, dir, cls, label) => {
          const a = arcPath(r, t1, Math.atan2(dir[1], dir[0]));
          S('path', { d: a.d, fill: 'none', class: cls, 'stroke-width': 2.4 }, gRays);
          const [tx, ty] = P([(r + 0.1) * Math.cos(a.mid), (r + 0.1) * Math.sin(a.mid)]);
          S('text', { x: tx, y: ty + 6, 'text-anchor': 'middle', class: 'ray-angle ' + cls }, gText).textContent = label;
        };
        arc(0.26, lotIn, res.S, 'ang-a', `α = ${deg(res.alpha)}`);
        const refl = res.rays.find(r => r.kind === 'refl');
        const trans = res.rays.find(r => r.kind === 'trans');
        if (!st.hide && (st.setup === 'mirror' || res.tir)) arc(0.4, lotIn, refl.to, 'ang-b', `α' = ${deg(res.alpha)}`);
        if (!st.hide && trans) arc(0.26, lotOut, trans.to, 'ang-b', `β = ${deg(res.beta)}`);
      }

      // readout and table
      const out = st.hide ? `${st.setup === 'mirror' ? "α'" : 'β'} = ?` : res.tir ? T(STR.tr) : `${outName()} = ${st.hideOut && !st.angles ? '?' : deg(res.beta)}`;
      readout.textContent = `α = ${deg(res.alpha)}  ·  ${out}` + (res.critical ? '' : '');
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      tableBox.innerHTML = '';
      if (st.records.length) {
        const tbl = el('table', { class: 'meter-table' });
        const colB = st.setup === 'mirror' ? "α'" : 'β';
        tbl.append(el('tr', {}, el('th', { text: 'α' }), ...st.records.map(r => el('td', { text: deg(r.a) }))));
        tbl.append(el('tr', {}, el('th', { text: colB }), ...st.records.map(r => el('td', { text: r.b == null ? 'TR' : deg(r.b) }))));
        tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
      }
      hint.textContent = T(STR.hintDrag);
      svg.setAttribute('aria-label', `α = ${deg(res.alpha)}, ${out}`);
    }

    const api_ = {
      get state() { return st; },
      materials: MATERIALS,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        const reset = ('setup' in cfg && cfg.setup !== st.setup);
        Object.assign(st, cfg);
        st.hideOut = !!cfg.hideOut; if (reset && !cfg.records) st.records = [];
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        st.hide = !!cfg.hide;
        update(true);
      },
      /** Point on the disc (diagram coords) → angle of incidence and side. */
      setFromPoint(x, y) {
        if (locked('alpha')) return;
        const hs = st.setup === 'total' ? -1 : 1;
        let a = Math.atan2(Math.abs(x), hs * y) / D2R;
        if (hs * y <= 0) a = 85;
        if (Math.abs(x) > 0.02) st.side = x < 0 ? -1 : 1;
        a = Math.max(0, Math.min(85, Math.round(a)));
        if (a === st.alpha) { update(true); return; }
        st.alpha = a;
        update();
      },
      record() {
        if (locked('record')) return;
        const r = { a: Math.round(st.res.alpha), b: st.res.tir ? null : Math.round(st.res.beta) };
        st.records = st.records.filter(x => x.a !== r.a).concat(r).sort((p, q) => p.a - q.a).slice(-8);
        update();
      },
      relabel() { ['alpha', 'material', 'angles'].forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
