/* Raumgeometrie – Ansichten und Schrägbilder / 三视图和斜二测画法 / views and oblique drawings.
   Small buildings of unit cubes (voxels [x, y, z]: x to the right, y backwards, z up). The camera can be sent to the
   front, the top or the right side. The 2D panel draws the front view (x–z), the top view (x–y, back at the top), the
   side view from the right (y–z, front at the left) and an oblique drawing (cavalier projection: front faces true size,
   depth lines at 45° and halved).
   This file holds the data, the logic, the controls and the 2D drawings; sims/views3d.js renders 3D.

   apply(cfg) keys: build (preset), views (which drawings: 'front', 'top', 'right', 'oblique'), cam ('free' | 'front' |
                    'top' | 'right'), reset (clears seen), locked (any of 'cam')
   state: build, views, cam, seen ('cam|top|T' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const BUILDS = {
    P: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 2]],
    T: [[0, 0, 0], [1, 0, 0], [2, 0, 0], [1, 1, 0], [1, 0, 1]],
    stairs: (() => { const v = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 2; y++) for (let z = 0; z < 3 - x; z++) v.push([x, y, z]); return v; })()
  };
  const STR = {
    cam: { de: 'Blick', zh: '视角', en: 'View' },
    free: { de: 'frei', zh: '自由', en: 'free' }, front: { de: 'von vorn', zh: '从前面', en: 'from the front' },
    top: { de: 'von oben', zh: '从上面', en: 'from above' }, right: { de: 'von rechts', zh: '从右面', en: 'from the right' },
    vFront: { de: 'Vorderansicht', zh: '主视图', en: 'Front view' }, vTop: { de: 'Draufsicht', zh: '俯视图', en: 'Top view' },
    vRight: { de: 'Seitenansicht', zh: '右视图', en: 'Side view' }, vObl: { de: 'Schrägbild', zh: '斜二测图', en: 'Oblique drawing' },
    cubes: { de: '{n} Würfel', zh: '{n} 个小正方体', en: '{n} cubes' }
  };

  window.Sims = window.Sims || {};
  window.Sims.views = function (init) {
    const st = Object.assign({ build: 'P', views: [], cam: 'free', seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'views-svg');
      stage.append(svg);
      ctl.cam = Controls.segmented({ label: () => T(STR.cam), options: ['free', 'front', 'top', 'right'].map(k => ({ value: k, label: () => T(STR[k]) })), value: st.cam,
        onChange: v => { if (locked('cam')) return; st.cam = v; update(); } });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.cam.el));
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs, parent = svg) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
      const txt = (x, y, s, size = 13, parent = svg) => { const t = S_('text', { x, y, 'text-anchor': 'middle' }, parent); t.textContent = s; t.style.cssText = `font-size:${size}px;fill:var(--muted);font-family:var(--font);font-weight:600`; };
      svg.innerHTML = '';
      const vox = BUILDS[st.build], c = 26;
      const panels = st.views;
      svg.style.display = panels.length ? '' : 'none';
      if (!panels.length) return;
      const PW = 170, H = 190;
      const cols = window.matchMedia('(max-width: 600px)').matches && panels.length > 2 ? 2 : panels.length; // phones: 2 × 2
      svg.setAttribute('viewBox', `0 0 ${PW * cols} ${H * Math.ceil(panels.length / cols)}`);
      svg.style.maxHeight = cols < panels.length ? '420px' : '';
      panels.forEach((p, i) => {
        const g = S_('g', { transform: `translate(${(i % cols) * PW} ${Math.floor(i / cols) * H})` });
        const cell = (x, y, fill = '#e9c46a') => S_('rect', { x, y, width: c, height: c, style: `fill:${fill};stroke:#24302c;stroke-width:1.5` }, g);
        const base = 160, left = (PW - 3 * c) / 2;
        if (p === 'front') { const set = new Set(vox.map(v => v[0] + ',' + v[2])); set.forEach(k => { const [x, z] = k.split(',').map(Number); cell(left + x * c, base - (z + 1) * c); }); }
        if (p === 'top') { const set = new Set(vox.map(v => v[0] + ',' + v[1])); set.forEach(k => { const [x, y] = k.split(',').map(Number); cell(left + x * c, base - (y + 1) * c); }); }
        if (p === 'right') { const set = new Set(vox.map(v => v[1] + ',' + v[2])); set.forEach(k => { const [y, z] = k.split(',').map(Number); cell(left + 0.5 * c + y * c, base - (z + 1) * c); }); }
        if (p === 'oblique') {
          // cavalier projection: depth y at 45° up-right, halved; paint back to front, bottom to top
          const d = c / 2 * Math.SQRT1_2, P = (x, y, z) => [left - 10 + x * c + y * d, base - z * c - y * d];
          [...vox].sort((a, b) => b[1] - a[1] || a[2] - b[2] || a[0] - b[0]).forEach(([x, y, z]) => {
            const poly = (pts, fill) => S_('polygon', { points: pts.map(q => q.join(',')).join(' '), style: `fill:${fill};stroke:#24302c;stroke-width:1.3;stroke-linejoin:round` }, g);
            poly([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], '#f2d58a');   // top
            poly([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], '#c9a24a'); // right
            poly([P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], '#e9c46a');                // front
          });
        }
        txt(PW / 2, H - 6, T({ front: STR.vFront, top: STR.vTop, right: STR.vRight, oblique: STR.vObl }[p]), 15, g);
      });
    }

    function update() {
      ctl.cam.set(st.cam); ctl.cam.disable(locked('cam'));
      see(`cam|${st.cam}|${st.build}`);
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      BUILDS,
      cubeCount: () => BUILDS[st.build].length,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['build', 'views', 'cam'].forEach(k => { if (k in cfg) st[k] = Array.isArray(cfg[k]) ? cfg[k].slice() : cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { ctl.cam.relabel(); update(); }
    };
  };
})();
