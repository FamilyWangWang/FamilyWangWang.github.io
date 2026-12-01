/* Raumgeometrie – Körper: Ecken, Kanten, Flächen / 立体：顶点、棱和面 / solids: vertices, edges, faces.
   Polyhedra (cube, cuboid, triangular prism, square pyramid) are given by their vertices and faces; the edges follow
   from the faces. In 3D the learner clicks vertices, edges or faces to mark them; once every element of one kind is
   marked, its number is entered in the table. Curved solids (cylinder, cone, sphere) can only be looked at.
   For every polyhedron: vertices − edges + faces = 2 (Euler).
   This file holds the data, the logic, the controls and the 2D table; sims/solids3d.js renders 3D.

   apply(cfg) keys: body, bodies (offered), count ('v' | 'e' | 'f'), reveal (show all numbers in the table),
                    reset (clears marks, table and seen), locked (any of 'body', 'count', 'mark')
   state: body, count, marked { v: [], e: [], f: [] } (for the current body), found { body: { v, e, f } },
          seen ('all|cube|v', 'body|kugel' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;

  function box(w, h, d) {
    const x = w / 2, z = d / 2;
    const v = [[-x, 0, -z], [x, 0, -z], [x, 0, z], [-x, 0, z], [-x, h, -z], [x, h, -z], [x, h, z], [-x, h, z]];
    const f = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
    return { v, f };
  }
  const BODIES = {
    wuerfel:  Object.assign(box(0.9, 0.9, 0.9), { name: { de: 'Würfel', zh: '正方体', en: 'Cube' } }),
    quader:   Object.assign(box(1.3, 0.6, 0.75), { name: { de: 'Quader', zh: '长方体', en: 'Cuboid' } }),
    prisma:   { name: { de: 'Dreiecksprisma', zh: '三棱柱', en: 'Triangular prism' },
                v: [[-0.55, 0, -0.5], [0.55, 0, -0.5], [0, 0.85, -0.5], [-0.55, 0, 0.5], [0.55, 0, 0.5], [0, 0.85, 0.5]],
                f: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] },
    pyramide: { name: { de: 'Quadratische Pyramide', zh: '正四棱锥', en: 'Square pyramid' },
                v: [[-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [0, 0.95, 0]],
                f: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]] },
    zylinder: { name: { de: 'Zylinder', zh: '圆柱', en: 'Cylinder' }, curved: true },
    kegel:    { name: { de: 'Kegel', zh: '圆锥', en: 'Cone' }, curved: true },
    kugel:    { name: { de: 'Kugel', zh: '球', en: 'Sphere' }, curved: true }
  };
  Object.values(BODIES).forEach(b => {
    if (b.curved) return;
    const set = new Map();
    b.f.forEach(face => face.forEach((a, i) => { const c = face[(i + 1) % face.length]; const k = Math.min(a, c) + '-' + Math.max(a, c); if (!set.has(k)) set.set(k, [a, c]); }));
    b.e = [...set.values()];
    b.n = { v: b.v.length, e: b.e.length, f: b.f.length };
  });

  const STR = {
    body:  { de: 'Körper', zh: '立体', en: 'Solid' },
    count: { de: 'Ich markiere', zh: '我要标出', en: 'I am marking' },
    v: { de: 'Ecken', zh: '顶点', en: 'Vertices' },
    e: { de: 'Kanten', zh: '棱', en: 'Edges' },
    f: { de: 'Flächen', zh: '面', en: 'Faces' },
    euler: { de: 'E − K + F', zh: '顶点 − 棱 + 面', en: 'V − E + F' },
    marked: { de: 'Markiert: {n} {what}', zh: '已标出：{n} 个{what}', en: 'Marked: {n} {what}' },
    allFound: { de: 'Alle {n} {what} gefunden ✓', zh: '全部 {n} 个{what}都找到了 ✓', en: 'All {n} {what} found ✓' },
    curved: { de: 'Ein Körper mit gekrümmten Flächen – hier gibt es nichts anzuklicken. Drehe ihn und schau ihn dir an.', zh: '这是有曲面的立体——这里没有可以点击的东西。转一转，仔细看看。', en: 'A solid with curved surfaces – there is nothing to click here. Turn it and have a look.' },
    hint: { de: 'Klicke im 3D-Bild auf die {what}. Noch einmal klicken hebt die Markierung auf.', zh: '在 3D 画面中点击{what}。再点一次取消标记。', en: 'Click the {what} in the 3D view. Click again to unmark.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.solids = function (init) {
    const st = Object.assign({ body: 'wuerfel', bodies: ['wuerfel'], count: 'v', reveal: false, marked: { v: [], e: [], f: [] }, found: {}, seen: [], locked: [] }, init);
    let api = null, ctl = {}, table, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const B = () => BODIES[st.body];

    function toggle(kind, i) {
      if (locked('mark') || kind !== st.count || B().curved) return;
      const m = st.marked[kind], k = m.indexOf(i);
      if (k >= 0) m.splice(k, 1); else m.push(i);
      update();
    }
    function compute() {
      const b = B();
      see('body|' + st.body);
      if (b.curved) return;
      ['v', 'e', 'f'].forEach(k => {
        if (st.marked[k].length === b.n[k]) { see(`all|${st.body}|${k}`); (st.found[st.body] = st.found[st.body] || {})[k] = b.n[k]; }
      });
    }

    function build(stage, controls) {
      table = el('div', { class: 'solids-table' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      stage.append(table, readout);
      ctl.body = Controls.segmented({ label: () => T(STR.body), options: Object.keys(BODIES).map(k => ({ value: k, label: () => T(BODIES[k].name) })),
        value: st.body, onChange: v => { if (locked('body')) return; st.body = v; st.marked = { v: [], e: [], f: [] }; update(); } });
      ctl.count = Controls.segmented({ label: () => T(STR.count), options: ['v', 'e', 'f'].map(k => ({ value: k, label: () => T(STR[k]) })),
        value: st.count, onChange: v => { if (locked('count')) return; st.count = v; update(); } });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.body.el), el('div', { class: 'lens-ctl' }, ctl.count.el));
    }

    function draw() {
      const polys = st.bodies.filter(k => !BODIES[k].curved);
      table.innerHTML = '';
      if (!polys.length) return;
      const t = el('table', { class: 'meter-table' });
      t.append(el('tr', {}, el('th', { text: '' }), ...['v', 'e', 'f'].map(k => el('th', { text: T(STR[k]) })), st.reveal ? el('th', { text: T(STR.euler) }) : null));
      polys.forEach(k => {
        const b = BODIES[k], f = st.reveal ? b.n : (st.found[k] || {});
        const tr = el('tr', {}, el('td', { text: T(b.name) }), ...['v', 'e', 'f'].map(x => el('td', { text: f[x] != null ? String(f[x]) : '?', class: k === st.body ? 'is-now' : '' })),
          st.reveal ? el('td', { text: `${b.n.v} − ${b.n.e} + ${b.n.f} = ${b.n.v - b.n.e + b.n.f}` }) : null);
        t.append(tr);
      });
      table.append(t);
    }

    function update() {
      compute();
      const b = B();
      ctl.body.set(st.body); ctl.body.disable(locked('body'));
      ctl.body.el.style.display = st.bodies.length > 1 ? '' : 'none';
      ctl.body.el.querySelectorAll('.seg button').forEach((btn, i) => { btn.style.display = st.bodies.includes(Object.keys(BODIES)[i]) ? '' : 'none'; });
      ctl.count.set(st.count); ctl.count.disable(locked('count') || b.curved);
      ctl.count.el.style.display = b.curved ? 'none' : '';
      if (b.curved) readout.textContent = T(STR.curved);
      else {
        const n = st.marked[st.count].length, what = T(STR[st.count]);
        readout.textContent = n === b.n[st.count] ? T(STR.allFound).replace('{n}', n).replace('{what}', what)
          : (n ? T(STR.marked).replace('{n}', n).replace('{what}', what) + ' · ' : '') + T(STR.hint).replace('{what}', what);
      }
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      BODIES, toggle,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.marked = { v: [], e: [], f: [] }; st.found = {}; st.seen = []; }
        if ('body' in cfg && cfg.body !== st.body) st.marked = { v: [], e: [], f: [] };
        ['body', 'bodies', 'count', 'reveal'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if (!st.bodies.includes(st.body)) st.body = st.bodies[0];
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      /** testing aid: mark every element of the current kind */
      markAll() { const b = B(); if (b.curved) return; st.marked[st.count] = [...Array(b.n[st.count]).keys()]; update(); },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
