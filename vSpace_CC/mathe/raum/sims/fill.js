/* Raumgeometrie – Pyramide und Kegel füllen / 棱锥和圆锥的体积 / filling pyramid and cone.
   mode 'pyr' : square prism, base 6 cm × 6 cm (G = 36 cm²), height 10 cm → V = 360 cm³; a hollow square pyramid with
                the same base and the height k · 10 cm (open at the base, held upside down in a stand).
   mode 'cone': cylinder r = 3 cm, h = 10 cm → V = 90π ≈ 282,7 cm³; a hollow cone r = 3 cm, height k · 10 cm.
   k = 1 or 0.5. The small vessel holds k/3 of the big one, so it takes 3/k fillings to fill the big one exactly.
   Water is counted in "small-vessel volumes" (units) to avoid rounding: the big vessel is full at 3/k units.
   Filling and pouring are animated (wall clock); finish() completes a running animation at once (testing aid).
   This file holds the logic, the controls and the 2D view (SVG front view); sims/fill3d.js renders 3D.

   apply(cfg) keys: mode, modes, k, ks, reset (empties both vessels and clears seen), empty (empties both vessels),
                    locked (any of 'mode', 'k', 'fill', 'pour', 'empty')
   state: mode, k, small (0…1 filled), big (units), pours (since last emptying), busy ('fill' | 'pour' | null), u (0…1 of
          the running animation), seen ('full|pyr|1', 'full|cone|0.5' …), res { cap (units), Vbig, Vsmall (cm³), full } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const DUR = { fill: 0.9, pour: 1.9 };

  const STR = {
    mode:  { de: 'Körper', zh: '立体', en: 'Solids' },
    pyr:   { de: 'Pyramide → Prisma', zh: '棱锥 → 棱柱', en: 'Pyramid → prism' },
    cone:  { de: 'Kegel → Zylinder', zh: '圆锥 → 圆柱', en: 'Cone → cylinder' },
    k:     { de: 'Höhe des kleinen Körpers', zh: '小立体的高', en: 'Height of the small solid' },
    k1:    { de: 'gleich hoch', zh: '一样高', en: 'same height' },
    k05:   { de: 'halb so hoch', zh: '一半高', en: 'half as high' },
    fill:  { de: '💧 Füllen', zh: '💧 灌满', en: '💧 Fill' },
    pour:  { de: '⤵ Umschütten', zh: '⤵ 倒进去', en: '⤵ Pour in' },
    empty: { de: 'Ausleeren', zh: '倒空', en: 'Empty' },
    pours: { de: 'Umschüttungen', zh: '倒的次数', en: 'Pourings' },
    level: { de: 'Wasser im großen Körper', zh: '大立体中的水', en: 'Water in the big solid' },
    full:  { de: 'voll!', zh: '满了！', en: 'full!' },
    big:   { pyr: { de: 'Prisma', zh: '棱柱', en: 'Prism' }, cone: { de: 'Zylinder', zh: '圆柱', en: 'Cylinder' } },
    small: { pyr: { de: 'Pyramide', zh: '棱锥', en: 'Pyramid' }, cone: { de: 'Kegel', zh: '圆锥', en: 'Cone' } }
  };
  const DIM = { pyr: { a: 6, h: 10 }, cone: { r: 3, h: 10 } };

  window.Sims = window.Sims || {};
  window.Sims.fill = function (init) {
    const st = Object.assign({ mode: 'pyr', modes: ['pyr'], k: 1, ks: [1], small: 0, big: 0, pours: 0, busy: null, u: 0, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btnFill, btnPour, btnEmpty, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const cap = 3 / st.k;
      const G = st.mode === 'pyr' ? DIM.pyr.a ** 2 : Math.PI * DIM.cone.r ** 2, H = 10;
      st.res = { cap, G, H, Vbig: G * H, Vsmall: G * H * st.k / 3, full: st.big >= cap - 1e-9 };
      if (st.res.full) see(`full|${st.mode}|${st.k}`);
    }
    function emptyAll() { st.small = 0; st.big = 0; st.pours = 0; st.busy = null; st.u = 0; }

    function start(kind) {
      if (st.busy) return;
      if (kind === 'fill' && (locked('fill') || st.small >= 1)) return;
      if (kind === 'pour' && (locked('pour') || st.small <= 0 || st.res.full)) return;
      st.busy = kind; st.u = 0; st.from = { small: st.small, big: st.big };
      last = performance.now();
      if (!timer) timer = setInterval(step, 30);
      update();
    }
    function step() {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (!st.busy) { clearInterval(timer); timer = null; return; }
      advance(dt / DUR[st.busy]);
    }
    function advance(du) {
      st.u = Math.min(1, st.u + du);
      const f = st.from;
      if (st.busy === 'fill') st.small = f.small + (1 - f.small) * st.u;
      else {
        // water flows while the vessel is tipped (u 0.3 … 0.7)
        const w = Math.min(1, Math.max(0, (st.u - 0.3) / 0.4));
        const move = Math.min(f.small, st.res.cap - f.big);
        st.big = f.big + move * w; st.small = f.small - move * w;
      }
      if (st.u >= 1) {
        if (st.busy === 'pour') { st.pours++; if (st.small < 1e-9) st.small = 0; }
        st.busy = null;
      }
      update();
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'fill-svg');
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), options: ['pyr', 'cone'].map(m => ({ value: m, label: () => T(STR[m]) })),
        value: st.mode, onChange: v => { if (locked('mode')) return; st.mode = v; emptyAll(); update(); } });
      ctl.k = Controls.segmented({ label: () => T(STR.k), options: [{ value: 1, label: () => T(STR.k1) }, { value: 0.5, label: () => T(STR.k05) }],
        value: st.k, onChange: v => { if (locked('k')) return; st.k = v; emptyAll(); update(); } });
      btnFill = el('button', { type: 'button', class: 'btn btn-small', onclick: () => start('fill') });
      btnPour = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => start('pour') });
      btnEmpty = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('empty') && !st.busy) { emptyAll(); update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.k.el), el('div', { class: 'lens-ctl' }, btnFill, btnPour, btnEmpty), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size, anchor = 'middle', fill = 'var(--text)') => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str; t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:600`; };
      svg.setAttribute('viewBox', '0 0 420 250');
      svg.innerHTML = '';
      const u = 15, base = 220, cone = st.mode === 'cone';
      const half = cone ? DIM.cone.r : DIM.pyr.a / 2, H = 10;
      // big vessel (front view), water level
      const bx = 280, bw = 2 * half * u, bh = H * u;
      const lvl = Math.min(1, st.big / st.res.cap);
      S_('rect', { x: bx - bw / 2, y: base - bh * lvl, width: bw, height: bh * lvl, fill: '#4f97d1', opacity: 0.75 });
      for (let i = 1; i < st.res.cap; i++) S_('line', { x1: bx - bw / 2 - 6, x2: bx - bw / 2, y1: base - bh * i / st.res.cap, y2: base - bh * i / st.res.cap, stroke: 'var(--muted)', style: 'stroke:var(--muted)' });
      S_('rect', { x: bx - bw / 2, y: base - bh, width: bw, height: bh, fill: 'none', style: 'stroke:var(--text)', 'stroke-width': 2.5 });
      txt(bx, base + 22, T(STR.big[st.mode]), 15);
      txt(bx + bw / 2 + 8, base - bh / 2, 'h = 10 cm', 13, 'start', 'var(--muted)');
      // small vessel upside down: apex at the bottom
      const sx = 100, sh = H * st.k * u, top = base - sh;
      const wy = sh * Math.cbrt(st.small), ww = half * u * (wy / sh);
      if (st.small > 0) S_('path', { d: `M${sx - ww},${base - wy} L${sx + ww},${base - wy} L${sx},${base} Z`, fill: '#4f97d1', opacity: 0.75 });
      S_('path', { d: `M${sx - half * u},${top} L${sx + half * u},${top} L${sx},${base} Z`, fill: 'none', style: 'stroke:var(--text)', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
      txt(sx, base + 22, T(STR.small[st.mode]) + (st.k === 1 ? '' : ' (½ h)'), 15);
      // pour tally
      for (let i = 0; i < st.pours; i++) S_('circle', { cx: 200 + (i % 6) * 14 - 35, cy: 40 + Math.floor(i / 6) * 14, r: 5, fill: '#c44832' });
      txt(200, 22, `${T(STR.pours)}: ${st.pours}`, 14, 'middle', 'var(--muted)');
    }

    function update() {
      compute();
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode') || !!st.busy); ctl.mode.el.style.display = st.modes.length > 1 ? '' : 'none';
      ctl.k.set(st.k); ctl.k.disable(locked('k') || !!st.busy); ctl.k.el.style.display = st.ks.length > 1 ? '' : 'none';
      btnFill.textContent = T(STR.fill); btnFill.disabled = locked('fill') || !!st.busy || st.small >= 1;
      btnPour.textContent = T(STR.pour); btnPour.disabled = locked('pour') || !!st.busy || st.small <= 0 || st.res.full;
      btnEmpty.textContent = T(STR.empty); btnEmpty.hidden = locked('empty') || (!st.big && !st.small);
      const r = st.res, vol = st.big / r.cap * r.Vbig;
      const dec = st.mode === 'cone' ? 1 : 0;
      readout.textContent = `${T(STR.pours)}: ${st.pours} · ${T(STR.level)}: ${N_(vol, dec)} cm³ / ${N_(r.Vbig, dec)} cm³` + (r.full ? ` – ${T(STR.full)}` : '');
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      DIM,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { emptyAll(); st.seen = []; }
        ['mode', 'modes', 'k', 'ks'].forEach(k => { if (k in cfg) { if (st[k] !== cfg[k] && (k === 'mode' || k === 'k')) emptyAll(); st[k] = cfg[k]; } });
        if (cfg.empty) emptyAll();
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      fill() { start('fill'); }, pour() { start('pour'); },
      /** testing aid: complete a running animation */
      finish() { if (st.busy) advance(1); },
      /** testing aid (screenshots): stop a running animation at the phase u */
      freeze(u) { if (timer) { clearInterval(timer); timer = null; } if (st.busy) { st.u = u; advance(0); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
