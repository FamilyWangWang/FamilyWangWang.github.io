/* Atombau und Bindung – Molekülgestalt (EPA-Modell) / 分子构型（价层电子对互斥）/ molecular shape (VSEPR).
   Four molecules with real geometry (chemie/shared/molecules.js): CH4, NH3, H2O (4 electron pairs around the central
   atom: 4/3/2 bonding, 0/1/2 lone) and CO2 (two double bonds = 2 directions → linear).
   The 2D panel draws the Lewis structure (valence dashes), which is flat and does not show the real angle.
   This file holds the data, the logic, the controls and the 2D drawing; sims/shape3d.js renders 3D.

   apply(cfg) keys: mol, mols (offered), lp (bool: show lone pairs), angle (bool: show bond angle), reset, locked (any of 'mol', 'lp', 'angle')
   state: mol, mols, lp, angle, seen ('mol|H2O', 'lp|NH3', 'angle|CH4' …) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const DATA = {
    CH4: { bind: 4, lone: 0, dirs: 4, angle: 109.5, shape: { de: 'Tetraeder', zh: '正四面体形', en: 'tetrahedral' },
           name: { de: 'Methan', zh: '甲烷', en: 'methane' } },
    NH3: { bind: 3, lone: 1, dirs: 4, angle: 107, shape: { de: 'trigonale Pyramide', zh: '三角锥形', en: 'trigonal pyramid' },
           name: { de: 'Ammoniak', zh: '氨', en: 'ammonia' } },
    H2O: { bind: 2, lone: 2, dirs: 4, angle: 104.5, shape: { de: 'gewinkelt', zh: 'V 形（角形）', en: 'bent' },
           name: { de: 'Wasser', zh: '水', en: 'water' } },
    CO2: { bind: 2, lone: 0, dirs: 2, angle: 180, double: true, shape: { de: 'linear', zh: '直线形', en: 'linear' },
           name: { de: 'Kohlenstoffdioxid', zh: '二氧化碳', en: 'carbon dioxide' } }
  };
  const SUB = f => f.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const STR = {
    mol: { de: 'Molekül', zh: '分子', en: 'Molecule' },
    lp: { de: 'freie Elektronenpaare zeigen', zh: '显示孤电子对', en: 'show lone pairs' },
    angle: { de: 'Bindungswinkel zeigen', zh: '显示键角', en: 'show bond angle' },
    read: { de: '{name}: um das Zentralatom {b} bindende und {l} freie Elektronenpaare → {d} Richtungen · Gestalt: {s}', zh: '{name}：中心原子周围有 {b} 对成键电子对、{l} 对孤电子对 → {d} 个方向 · 构型：{s}', en: '{name}: around the central atom {b} bonding and {l} lone pairs → {d} directions · shape: {s}' },
    readCO2: { de: '{name}: zwei Doppelbindungen, keine freien Paare am C → 2 Richtungen · Gestalt: {s}', zh: '{name}：两个双键，C 上没有孤电子对 → 2 个方向 · 构型：{s}', en: '{name}: two double bonds, no lone pairs on C → 2 directions · shape: {s}' },
    lewis: { de: 'Valenzstrichformel (flach gezeichnet)', zh: '路易斯结构式（平面画法）', en: 'Lewis structure (drawn flat)' }
  };

  window.Sims = window.Sims || {};
  window.Sims.shape = function (init) {
    const st = Object.assign({ mol: 'CH4', mols: ['CH4', 'NH3', 'H2O', 'CO2'], lp: false, angle: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, cap, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function build(stage, controls) {
      cap = el('div', { class: 'shape-cap' });
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'lewis-svg'); svg.setAttribute('viewBox', '0 0 240 150');
      stage.append(cap, svg);
      ctl.mol = Controls.segmented({ label: () => T(STR.mol), options: Object.keys(DATA).map(k => ({ value: k, label: () => SUB(k) })), value: st.mol,
        onChange: v => { if (locked('mol')) return; st.mol = v; update(); } });
      ctl.lp = Controls.toggle({ label: () => T(STR.lp), value: st.lp, onChange: v => { if (locked('lp')) return; st.lp = v; update(); } });
      ctl.angle = Controls.toggle({ label: () => T(STR.angle), value: st.angle, onChange: v => { if (locked('angle')) return; st.angle = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mol.el), el('div', { class: 'lens-ctl' }, ctl.lp.el, ctl.angle.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const line = (x1, y1, x2, y2) => S_('line', { x1, y1, x2, y2, style: 'stroke:#1d2724;stroke-width:3;stroke-linecap:round' });
      const atom = (x, y, s) => { const t = S_('text', { x, y: y + 9, 'text-anchor': 'middle' }); t.textContent = s; t.style.cssText = 'font-size:26px;font-weight:700;fill:#1d2724;font-family:var(--font)'; };
      const pair = (x, y, dir) => dir === 'h' ? line(x - 9, y, x + 9, y) : line(x, y - 9, x, y + 9); // lone pair dash
      svg.innerHTML = '';
      const cx = 120, cy = 75, d = 62;
      if (st.mol === 'CO2') {
        atom(cx, cy, 'C'); atom(cx - d - 10, cy, 'O'); atom(cx + d + 10, cy, 'O');
        [-1, 1].forEach(sg => { const a = cx + sg * 16, b = cx + sg * (d - 4); line(a, cy - 5, b, cy - 5); line(a, cy + 5, b, cy + 5);
          const ox = cx + sg * (d + 10); pair(ox, cy - 22, 'h'); pair(ox, cy + 24, 'h'); });
        return;
      }
      atom(cx, cy, { CH4: 'C', NH3: 'N', H2O: 'O' }[st.mol]);
      const H = { up: [cx, cy - d], right: [cx + d, cy], down: [cx, cy + d], left: [cx - d, cy] };
      const bond = k => { const [x, y] = H[k]; atom(x, y, 'H'); const dx = Math.sign(x - cx), dy = Math.sign(y - cy); line(cx + dx * 17, cy + dy * 17, x - dx * 15, y - dy * 15); };
      const lp = k => ({ up: () => pair(cx, cy - 24, 'h'), down: () => pair(cx, cy + 26, 'h'), left: () => pair(cx - 22, cy, 'v'), right: () => pair(cx + 22, cy, 'v') })[k]();
      if (st.mol === 'CH4') ['up', 'right', 'down', 'left'].forEach(bond);
      if (st.mol === 'NH3') { ['left', 'right', 'down'].forEach(bond); lp('up'); }
      if (st.mol === 'H2O') { ['left', 'right'].forEach(bond); lp('up'); lp('down'); }
    }

    function update() {
      const D = DATA[st.mol];
      see('mol|' + st.mol); if (st.lp) see('lp|' + st.mol); if (st.angle) see('angle|' + st.mol);
      ctl.mol.set(st.mol); ctl.mol.disable(locked('mol'));
      [...ctl.mol.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.mols.includes(Object.keys(DATA)[i]) ? '' : 'none'; });
      ctl.mol.el.style.display = st.mols.length > 1 ? '' : 'none';
      ctl.lp.set(st.lp); ctl.lp.disable(locked('lp'));
      ctl.angle.set(st.angle); ctl.angle.disable(locked('angle'));
      cap.textContent = T(STR.lewis);
      readout.textContent = (D.double ? T(STR.readCO2) : T(STR.read)).replace('{name}', T(D.name) + ' ' + SUB(st.mol)).replace('{b}', D.bind).replace('{l}', D.lone).replace('{d}', D.dirs).replace('{s}', T(D.shape));
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      DATA,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('mols' in cfg) st.mols = cfg.mols.slice();
        ['mol', 'lp', 'angle'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
