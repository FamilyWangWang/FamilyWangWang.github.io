/* Elektrik – AND / OR circuits and two-way switching (Kl. 7/8). A 4.5 V battery, two switches and a lamp.
   mode 'and'   : S1 and S2 in series → the lamp lights only when both are closed.
   mode 'or'    : S1 and S2 in parallel → the lamp lights when at least one is closed.
   mode 'toggle': two two-way switches joined by two wires (staircase switching) → the lamp lights when both levers
                  point to the same wire; flipping either switch always changes the lamp.
   s1, s2: true = closed (and/or) or "upper wire" (toggle).
   This file holds the logic, the controls and the 2D view (circuit diagram + truth table); sims/logic3d.js renders 3D.

   apply(cfg) keys: mode, modes, s1, s2, reset, locked (any of 'mode','s1','s2')
   state: lamp (bool), seen ('<mode>|<s1 0/1><s2 0/1>' for every combination tried) */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t;
  const MODES = ['and', 'or', 'toggle'];

  const STR = {
    mode:   { de: 'Schaltung', zh: '电路', en: 'Circuit' },
    and:    { de: 'UND (Reihe)', zh: '与（串联）', en: 'AND (series)' },
    or:     { de: 'ODER (parallel)', zh: '或（并联）', en: 'OR (parallel)' },
    toggle: { de: 'Wechselschaltung', zh: '双控电路', en: 'Two-way switching' },
    open:   { de: 'offen', zh: '断开', en: 'open' },
    closed: { de: 'zu', zh: '闭合', en: 'closed' },
    up:     { de: 'oben', zh: '上', en: 'up' },
    down:   { de: 'unten', zh: '下', en: 'down' },
    lamp:   { de: 'Lampe', zh: '灯', en: 'Lamp' },
    on:     { de: 'leuchtet', zh: '亮', en: 'on' },
    off:    { de: 'aus', zh: '灭', en: 'off' },
    table:  { de: 'Wertetabelle (ausprobierte Fälle)', zh: '真值表（已试过的情况）', en: 'Truth table (cases tried)' },
    sw:     { de: 'Schalter', zh: '开关', en: 'Switch' },
    hint:   { de: 'Klicke auf die Schalter – hier oder im 3D-Bild.', zh: '点击开关——在这里或在 3D 画面中。', en: 'Click the switches – here or in the 3D view.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.logic = function (init) {
    const st = Object.assign({ mode: 'and', modes: MODES.slice(), s1: false, s2: false, lamp: false, locked: [], seen: [] }, init);
    let api, canvas, ctx, ctl = {}, b1, b2, readout, tableBox, hint;
    const locked = k => st.locked.includes(k);
    const see = k => { if (!st.seen.includes(k)) st.seen.push(k); };
    const lampOf = (m, a, b) => (m === 'and' ? a && b : m === 'or' ? a || b : a === b);
    const swText = v => T_(st.mode === 'toggle' ? (v ? STR.up : STR.down) : (v ? STR.closed : STR.open));

    function build(stage, controls) {
      canvas = el('canvas', { width: 800, height: 420, class: 'logic-canvas', style: 'width:100%;height:auto;display:block;border-radius:10px;cursor:pointer' });
      ctx = canvas.getContext('2d');
      canvas.addEventListener('click', e => {
        const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 800, y = (e.clientY - r.top) / r.height * 420;
        const p = swPos();
        if (Math.hypot(x - p[0][0], y - p[0][1]) < 50) api_.flip(1); else if (Math.hypot(x - p[1][0], y - p[1][1]) < 50) api_.flip(2);
      });
      stage.append(canvas);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: MODES.map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      b1 = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.flip(1) });
      b2 = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.flip(2) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el), el('div', { class: 'ray-rec' }, b1, b2), readout, tableBox, hint);
    }
    function swPos() {
      if (st.mode === 'and') return [[300, 90], [500, 90]];
      if (st.mode === 'or') return [[400, 70], [400, 170]];
      return [[230, 150], [570, 150]];
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      st.lamp = lampOf(st.mode, st.s1, st.s2);
      see(`${st.mode}|${st.s1 ? 1 : 0}${st.s2 ? 1 : 0}`);
      ctl.mode.el.style.display = !locked('mode') && st.modes.length > 1 ? '' : 'none';
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(MODES[i]); });
      ctl.mode.set(st.mode); ctl.mode.disable(locked('mode'));
      b1.disabled = locked('s1'); b2.disabled = locked('s2');
      draw();
      if (!silent && api) api.changed();
    }

    function line(pts, col = '#cfd6dd', w = 4) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
    function dot(x, y) { ctx.fillStyle = '#cfd6dd'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 2 * Math.PI); ctx.fill(); }
    function label(s, x, y, col = '#e8eaec', size = 20) { ctx.fillStyle = col; ctx.font = `600 ${size}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
    /** simple switch symbol between (x1,y) and (x2,y) */
    function sw(x1, x2, y, closed, name) {
      dot(x1, y); dot(x2, y);
      const ang = closed ? 0 : -0.5;
      line([[x1, y], [x1 + (x2 - x1) * Math.cos(ang), y + (x2 - x1) * Math.sin(ang)]], '#f1c40f', 5);
      label(name, (x1 + x2) / 2, y + 28, '#f1c40f');
    }
    function draw() {
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = '#1d232b'; ctx.fillRect(0, 0, w, h);
      const on = st.lamp;
      // battery (left) and lamp (right) on the bottom wire
      const by = 330;
      line([[100, by], [370, by]]); line([[430, by], [700, by]]);
      ctx.fillStyle = '#cfd6dd'; ctx.fillRect(372, by - 30, 6, 60); ctx.fillRect(398, by - 16, 12, 32);
      label(`${I18N.num(4.5, 1)} V`, 390, by + 50, '#aab4be', 18);
      const ly = 210;
      if (on) { const g = ctx.createRadialGradient(700, ly, 4, 700, ly, 70); g.addColorStop(0, 'rgba(255,230,120,0.9)'); g.addColorStop(1, 'rgba(255,230,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(700, ly, 70, 0, 2 * Math.PI); ctx.fill(); }
      ctx.strokeStyle = on ? '#ffd54f' : '#cfd6dd'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(700, ly, 26, 0, 2 * Math.PI); ctx.stroke();
      line([[682, ly - 18], [718, ly + 18]], on ? '#ffd54f' : '#cfd6dd', 3); line([[682, ly + 18], [718, ly - 18]], on ? '#ffd54f' : '#cfd6dd', 3);
      line([[700, by], [700, ly + 26]]);
      if (st.mode === 'and') {
        line([[100, by], [100, 90], [260, 90]]); line([[340, 90], [460, 90]]); line([[540, 90], [700, 90], [700, ly - 26]]);
        sw(260, 340, 90, st.s1, 'S1'); sw(460, 540, 90, st.s2, 'S2');
      } else if (st.mode === 'or') {
        line([[100, by], [100, 120], [250, 120]]); line([[250, 70], [250, 170]]); line([[550, 70], [550, 170]]); line([[550, 120], [700, 120], [700, ly - 26]]);
        line([[250, 70], [360, 70]]); line([[440, 70], [550, 70]]); line([[250, 170], [360, 170]]); line([[440, 170], [550, 170]]);
        sw(360, 440, 70, st.s1, 'S1'); sw(360, 440, 170, st.s2, 'S2');
        dot(250, 120); dot(550, 120);
      } else {
        // two-way switches: common at the outside, two wires (upper y=100, lower y=200) between
        line([[100, by], [100, 150], [180, 150]]); line([[620, 150], [700, 150], [700, ly - 26]]);
        line([[270, 100], [530, 100]]); line([[270, 200], [530, 200]]);
        dot(180, 150); dot(270, 100); dot(270, 200); dot(620, 150); dot(530, 100); dot(530, 200);
        line([[180, 150], st.s1 ? [270, 100] : [270, 200]], '#f1c40f', 5);
        line([[620, 150], st.s2 ? [530, 100] : [530, 200]], '#f1c40f', 5);
        label('S1', 225, 235, '#f1c40f'); label('S2', 575, 235, '#f1c40f');
      }
      label(`${T_(STR.lamp)}: ${on ? T_(STR.on) : T_(STR.off)}`, 700, 290, on ? '#ffd54f' : '#aab4be', 20);
      b1.textContent = `S1: ${swText(st.s1)}`; b2.textContent = `S2: ${swText(st.s2)}`;
      readout.textContent = `S1 ${swText(st.s1)} · S2 ${swText(st.s2)} → ${T_(STR.lamp)} ${on ? T_(STR.on) : T_(STR.off)}`;
      drawTable();
      hint.textContent = T_(STR.hint);
      canvas.setAttribute('aria-label', readout.textContent);
    }
    function drawTable() {
      tableBox.innerHTML = '';
      const tbl = el('table', { class: 'meter-table' });
      tbl.append(el('tr', {}, el('th', { text: 'S1' }), el('th', { text: 'S2' }), el('th', { text: T_(STR.lamp) })));
      [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([a, b]) => {
        const tried = st.seen.includes(`${st.mode}|${a}${b}`);
        const sv = v => (st.mode === 'toggle' ? T_(v ? STR.up : STR.down) : T_(v ? STR.closed : STR.open));
        tbl.append(el('tr', {}, el('td', { text: sv(a) }), el('td', { text: sv(b) }), el('td', { text: tried ? (lampOf(st.mode, !!a, !!b) ? T_(STR.on) : T_(STR.off)) : '?' })));
      });
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    const api_ = {
      get state() { return st; },
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) { st.seen = []; delete st.reset; }
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; st.mode = m; st.s1 = false; st.s2 = false; update(); },
      flip(n) { if (locked('s' + n)) return; st['s' + n] = !st['s' + n]; update(); },
      relabel() { ctl.mode.relabel(); draw(); }
    };
    return api_;
  };
})();
