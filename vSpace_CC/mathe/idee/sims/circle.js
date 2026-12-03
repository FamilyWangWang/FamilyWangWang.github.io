/* Mathematische Intuition – Kreisfläche / 圆的面积 / area of a circle.
   'rings'  : the disc is cut into k rings; each ring is cut at its front point and bent straight (t: 0 → 1). A ring of
              middle radius ρ and width w becomes a strip 2πρ × w (same area, π(r_o² − r_i²) = 2πρw). Stacked, the strips
              form a stepped triangle with base 2πr and height r → A = ½ · 2πr · r = πr².
   'sectors': the disc is cut into m sectors (m even), laid alternately up and down → nearly a rectangle πr × r.
   This file holds the logic, the controls and the 2D view (SVG); sims/circle3d.js renders 3D.

   apply(cfg) keys: mode, r (cm, 1…5), k (rings 3…30), m (sectors 4…48, even), t (0 / 1, jumps), reset, locked (any of 'mode', 'r', 'k', 'm', 't')
   state: mode, r, k, m, t, target, seen ('rings', 'sectors' once fully unrolled / laid out; 'rings20' with k ≥ 20, 'sectors40' with m ≥ 40),
          res { C, A } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);

  const STR = {
    mode: { de: 'Zerlegung', zh: '切法', en: 'Cut into' },
    rings: { de: 'Ringe', zh: '圆环', en: 'Rings' },
    sectors: { de: 'Kreisausschnitte', zh: '扇形', en: 'Sectors' },
    r: { de: 'Radius r (cm)', zh: '半径 r (cm)', en: 'Radius r (cm)' },
    k: { de: 'Anzahl Ringe', zh: '圆环数', en: 'Number of rings' },
    m: { de: 'Anzahl Ausschnitte', zh: '扇形数', en: 'Number of sectors' },
    go: { rings: { de: '▶ Ringe aufbiegen', zh: '▶ 把圆环拉直', en: '▶ Straighten the rings' },
          sectors: { de: '▶ Ausschnitte umlegen', zh: '▶ 重新摆放扇形', en: '▶ Rearrange the sectors' } },
    back: { de: '◀ Zurück zum Kreis', zh: '◀ 回到圆', en: '◀ Back to the circle' },
    circ: { de: 'Umfang 2πr ≈ {C} cm', zh: '周长 2πr ≈ {C} cm', en: 'Circumference 2πr ≈ {C} cm' },
    tri: { de: 'Dreieck: ½ · 2πr · r = πr² ≈ {A} cm²', zh: '三角形：½ · 2πr · r = πr² ≈ {A} cm²', en: 'Triangle: ½ · 2πr · r = πr² ≈ {A} cm²' },
    rect: { de: 'Fast ein Rechteck: πr · r = πr² ≈ {A} cm²', zh: '几乎是长方形：πr · r = πr² ≈ {A} cm²', en: 'Almost a rectangle: πr · r = πr² ≈ {A} cm²' }
  };

  window.Sims = window.Sims || {};
  window.Sims.circle = function (init) {
    const st = Object.assign({ mode: 'rings', r: 3, k: 8, m: 8, t: 0, target: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btnGo, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };

    function compute() {
      st.m = Math.max(4, Math.min(48, 2 * Math.round(st.m / 2)));
      st.res = { C: 2 * Math.PI * st.r, A: Math.PI * st.r * st.r };
      if (st.t >= 0.999 && st.target == null) {
        see(st.mode);
        if (st.mode === 'rings' && st.k >= 20) see('rings20');
        if (st.mode === 'sectors' && st.m >= 40) see('sectors40');
      }
    }
    function startGo(target) {
      if (locked('t')) return;
      st.target = target; last = performance.now();
      if (!timer) timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.t, s = 0.45 * dt;
        st.t = Math.abs(d) <= s ? st.target : st.t + Math.sign(d) * s;
        if (st.t === st.target) st.target = null;
        update();
      }, 30);
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'circle-svg');
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode,
        options: ['rings', 'sectors'].map(v => ({ value: v, label: () => T(STR[v]) })),
        onChange: v => { if (locked('mode')) return; st.mode = v; st.t = 0; st.target = null; update(); } });
      ctl.r = Controls.stepper({ label: () => T(STR.r), min: 1, max: 5, value: st.r, onChange: v => { if (locked('r')) return; st.r = v; update(); } });
      ctl.k = Controls.slider({ label: () => T(STR.k), min: 3, max: 30, step: 1, value: st.k, format: v => String(v), onChange: v => { if (locked('k')) return; st.k = v; st.t = 0; update(); } });
      ctl.m = Controls.slider({ label: () => T(STR.m), min: 4, max: 48, step: 2, value: st.m, format: v => String(v), onChange: v => { if (locked('m')) return; st.m = v; st.t = 0; update(); } });
      btnGo = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => startGo(st.t > 0.5 ? 0 : 1) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(ctl.mode.el, el('div', { class: 'lens-ctl' }, ctl.r.el, ctl.k.el, ctl.m.el, btnGo), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)', weight = 600) => {
        const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str;
        t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:${weight}`; return t;
      };
      svg.innerHTML = '';
      const W = 340, H = 200;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const r = st.r, C = st.res.C;
      if (st.t < 0.999) {
        // before laying out: only the circle (the limit shape would give the answer away)
        const cx = 120, cy = 100, rr = 72;
        S_('circle', { cx, cy, r: rr, style: 'fill:rgba(47,111,174,.12);stroke:#2f6fae;stroke-width:2' });
        if (st.mode === 'rings') for (let i = 1; i < Math.min(st.k, 12); i++) S_('circle', { cx, cy, r: rr * i / Math.min(st.k, 12), style: 'fill:none;stroke:#2f6fae;stroke-opacity:.35' });
        else for (let j = 0; j < st.m; j++) { const a = 2 * Math.PI * j / st.m; S_('line', { x1: cx, y1: cy, x2: cx + rr * Math.sin(a), y2: cy - rr * Math.cos(a), style: 'stroke:#c98a12;stroke-opacity:.6' }); }
        S_('line', { x1: cx, y1: cy, x2: cx + rr, y2: cy, style: 'stroke:var(--text);stroke-width:1.5' });
        txt(cx + rr / 2, cy - 6, 'r', 14);
        txt(215, 80, `r = ${r} cm`, 14, 'start');
        txt(215, 106, `${T({ de: 'U', zh: 'C', en: 'C' })} = 2πr ≈ ${N_(C)} cm`, 14, 'start', '#2f6fae');
        txt(215, 132, 'A = ?', 15, 'start', 'var(--text)', 700);
        return;
      }
      if (st.mode === 'rings') {
        // the limit shape: triangle base 2πr, height r (scaled to the box)
        const sx = 280 / (2 * Math.PI), sy = 110, x0 = 30, yb = 160;
        const L = [x0, yb], R = [x0 + 2 * Math.PI * sx, yb], A = [(L[0] + R[0]) / 2, yb - sy];
        S_('path', { d: `M${L} L${R} L${A} Z`, style: 'fill:rgba(47,111,174,.18);stroke:#2f6fae;stroke-width:2' });
        S_('line', { x1: A[0], y1: A[1], x2: A[0], y2: yb, style: 'stroke:var(--text);stroke-width:1.5;stroke-dasharray:4 3' });
        txt((L[0] + R[0]) / 2, yb + 22, `2πr ≈ ${N_(C)} cm`, 14, 'middle', '#2f6fae');
        txt(A[0] + 8, yb - sy / 2 + 5, `r = ${r} cm`, 14, 'start');
        txt(R[0], 26, `A = ½ · 2πr · r`, 14, 'end');
        txt(R[0], 48, `= πr² ≈ ${N_(st.res.A)} cm²`, 14, 'end', 'var(--text)', 700);
      } else {
        // the limit shape: rectangle πr × r
        const w = 240, h = 90, x0 = 40, y0 = 50;
        S_('rect', { x: x0, y: y0, width: w, height: h, style: 'fill:rgba(224,165,48,.2);stroke:#c98a12;stroke-width:2' });
        txt(x0 + w / 2, y0 + h + 22, `πr ≈ ${N_(C / 2)} cm  (½ · 2πr)`, 14, 'middle', '#a87a12');
        txt(x0 + w + 8, y0 + h / 2 + 5, `r`, 14, 'start');
        txt(x0, 30, `A = πr · r = πr² ≈ ${N_(st.res.A)} cm²`, 14, 'start', 'var(--text)', 700);
      }
    }

    function update() {
      compute();
      const busy = st.target != null, m = st.mode;
      ctl.mode.set(m); ctl.mode.disable(locked('mode') || busy);
      ctl.r.set(st.r); ctl.r.disable(locked('r') || busy);
      ctl.k.set(st.k); ctl.k.disable(locked('k') || busy); ctl.k.el.style.display = m === 'rings' ? '' : 'none';
      ctl.m.set(st.m); ctl.m.disable(locked('m') || busy); ctl.m.el.style.display = m === 'sectors' ? '' : 'none';
      btnGo.textContent = st.t > 0.5 ? T(STR.back) : T(STR.go[m]);
      btnGo.disabled = locked('t') || busy;
      const f = s => s.replace('{C}', N_(st.res.C)).replace('{A}', N_(st.res.A));
      readout.textContent = st.t < 0.999 ? f(T(STR.circ)) : f(T(m === 'rings' ? STR.tri : STR.rect));
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['mode', 'r', 'k', 'm'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('t' in cfg) { st.t = cfg.t; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      /** testing aid: finish a running animation */
      finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
