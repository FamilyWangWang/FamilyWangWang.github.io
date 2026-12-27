/* Mechanik – gravitation and orbits. Two modes:
   'cannon'  Newton's cannon: a body is fired horizontally at the height r₀ (in Earth radii R = 6371 km measured from
             the Earth's centre; r₀ = 1 means "from a very high mountain", air resistance ignored) with the speed v₀.
             Gravity a = GM / r² (GM_Earth = 3.986·10¹⁴ m³/s²). The read-out also gives the weight of a 1 kg body at r₀,
             g(r₀) = GM / r₀². The flight ends on impact, when the body leaves the view (escape) or after 3 orbits.
   'kepler'  A planet (or Halley's comet) around the Sun (GM = 4π² AU³/year²), started at perihelion with the speed for
             its real semi-major axis a and eccentricity e. Twelve equal time steps are marked on the orbit and the areas
             swept by the line Sun–planet are shaded (Kepler's 2nd law); the measured period goes into a table (3rd law).
   Integration: RK4 with steps scaled to the local orbital time (reproducible). This file holds the physics, the
   controls and the 2D view (top view of the orbit); sims/orbit3d.js renders 3D.

   apply(cfg) keys: mode, r0 (R), v0 (km/s), planet, speed (time-lapse factor index 0…2), records, cols, rs (allowed r0),
                    planets (allowed), locked (any of 'mode','r0','v0','planet','speed','fire','record')
   state: phase ('ready'|'fly'|'done'), t (s or years), x, y (R or AU), vx, vy, path [[x, y], …], status
          ('crash'|'orbit'|'escape'|''), Tm (measured period: s or years), revs, sectors (kepler: points at T/12 steps)
   state.res = { r, v (km/s), g0 (N/kg at r₀), vc (km/s, circular speed at r₀), ve (escape speed at r₀) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const GME = 3.986e14, RE = 6.371e6, GMS = 4 * Math.PI * Math.PI;   // m³/s² · m · AU³/yr²
  const AU_KM = 1.496e8, YR_S = 3.15576e7;
  const RS = [1, 2, 4, 6.6, 60];
  const PLANETS = {
    mercury: { a: 0.387, e: 0.206, color: '#a39a90', name: { de: 'Merkur', zh: '水星', en: 'Mercury' } },
    venus:   { a: 0.723, e: 0.007, color: '#e3c27a', name: { de: 'Venus', zh: '金星', en: 'Venus' } },
    earth:   { a: 1.0,   e: 0.017, color: '#3d7be0', name: { de: 'Erde', zh: '地球', en: 'Earth' } },
    mars:    { a: 1.524, e: 0.093, color: '#c8553a', name: { de: 'Mars', zh: '火星', en: 'Mars' } },
    jupiter: { a: 5.203, e: 0.048, color: '#c9a27a', name: { de: 'Jupiter', zh: '木星', en: 'Jupiter' } },
    halley:  { a: 17.8,  e: 0.967, color: '#9fd8ff', name: { de: 'Halleyscher Komet', zh: '哈雷彗星', en: "Halley's Comet" } }
  };
  // time-lapse: cannon in lab seconds per real second; kepler in years per real second
  const SPEEDS = { cannon: [300, 1500, 100000], kepler: [0.08, 0.25, 2] };

  const STR = {
    mode:   { de: 'Versuch', zh: '实验', en: 'Experiment' },
    cannon: { de: 'Newtons Kanone (Erde)', zh: '牛顿大炮（地球）', en: "Newton's cannon (Earth)" },
    kepler: { de: 'Planeten um die Sonne', zh: '行星绕太阳运动', en: 'Planets around the Sun' },
    r0:     { de: 'Abschusshöhe r₀ (vom Erdmittelpunkt)', zh: '发射处到地心的距离 r₀', en: 'Launch distance r₀ (from the Earth\'s centre)' },
    v0:     { de: 'Abschussgeschwindigkeit v₀', zh: '发射速度 v₀', en: 'Launch speed v₀' },
    planet: { de: 'Himmelskörper', zh: '天体', en: 'Body' },
    speed:  { de: 'Zeitraffer', zh: '快进', en: 'Time-lapse' },
    slow:   { de: 'langsam', zh: '慢', en: 'slow' },
    mid:    { de: 'mittel', zh: '中', en: 'medium' },
    fast:   { de: 'schnell', zh: '快', en: 'fast' },
    fire:   { de: '▶ Abschießen', zh: '▶ 发射', en: '▶ Fire' },
    start:  { de: '▶ Starten', zh: '▶ 开始', en: '▶ Start' },
    stop:   { de: '■ Anhalten', zh: '■ 停止', en: '■ Stop' },
    again:  { de: '⟲ Zurück auf Start', zh: '⟲ 回到起点', en: '⟲ Back to start' },
    crash:  { de: 'Aufschlag auf der Erde', zh: '落回地面', en: 'Hit the Earth' },
    orbit:  { de: 'Umlaufbahn', zh: '绕地球运行', en: 'In orbit' },
    escape: { de: 'Entkommen – fliegt davon', zh: '逃逸——飞走了', en: 'Escaped – flies away' },
    weight: { de: 'Gewichtskraft auf 1 kg', zh: '1 kg 受到的重力', en: 'Weight of 1 kg' },
    period: { de: 'Umlaufzeit', zh: '周期', en: 'Period' },
    dist:   { de: 'Abstand', zh: '距离', en: 'Distance' },
    vel:    { de: 'Geschwindigkeit', zh: '速度', en: 'Speed' },
    time:   { de: 'Zeit', zh: '时间', en: 'Time' },
    years:  { de: 'Jahre', zh: '年', en: 'years' },
    days:   { de: 'Tage', zh: '天', en: 'days' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    top:    { de: 'Draufsicht', zh: '俯视图', en: 'Top view' },
    needT:  { de: 'Erst einen vollen Umlauf abwarten.', zh: '请先等它绕完一整圈。', en: 'Wait for one full orbit first.' },
    hint:   { de: 'Im 3D-Bild: Klick auf die Kanone bzw. die Sonne startet. Bahn mit der Maus drehen und mit dem Mausrad zoomen.',
              zh: '在 3D 画面中：点击大炮或太阳即可开始。可以用鼠标旋转视角，用滚轮缩放。',
              en: 'In the 3D view: click the cannon or the Sun to start. Rotate with the mouse and zoom with the wheel.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const fmtDur = (s, T) => {
    if (s < 3600) return `${N(s / 60, 1)} min`;
    if (s < 3 * 86400) return `${N(s / 3600, 2)} h`;
    return `${N(s / 86400, 1)} ${T(STR.days)}`;
  };

  window.Sims = window.Sims || {};
  window.Sims.orbit = function (init) {
    const st = Object.assign({ mode: 'cannon', r0: 1, v0: 7, planet: 'earth', speed: 1, rs: RS.slice(), planets: Object.keys(PLANETS),
      phase: 'ready', t: 0, x: 0, y: 1, vx: 0, vy: 0, path: [], status: '', Tm: null, revs: 0, sectors: [], records: [],
      cols: ['r0', 'g0'], locked: [] }, init);
    let api, svg, ctl = {}, readout, fireBtn, againBtn, note, tableBox, recBtn, clrBtn, hint, timer = 0, lastT = 0, lastNotify = 0;
    const locked = k => st.locked.includes(k);
    let ang = 0, lastAng = 0;     // swept angle for period detection

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 390', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['cannon', 'kepler'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode,
        onChange: v => { st.mode = v; reset(); update(); } });
      ctl.r0 = Controls.segmented({ label: () => T_(STR.r0), options: RS.map(v => ({ value: v, label: () => `${N(v, v % 1 ? 1 : 0)} R` })), value: st.r0,
        onChange: v => { st.r0 = v; reset(); update(); } });
      ctl.v0 = Controls.slider({ label: () => T_(STR.v0), min: 0, max: 12, step: 0.1, value: st.v0, format: v => `${N(v, 1)} km/s`, onChange: v => { st.v0 = Math.round(v * 10) / 10; reset(); update(); } });
      ctl.planet = Controls.segmented({ label: () => T_(STR.planet), options: Object.keys(PLANETS).map(k => ({ value: k, label: () => T_(PLANETS[k].name) })), value: st.planet,
        onChange: v => { st.planet = v; reset(); update(); } });
      ctl.speed = Controls.segmented({ label: () => T_(STR.speed), options: [0, 1, 2].map(i => ({ value: i, label: () => T_([STR.slow, STR.mid, STR.fast][i]) })), value: st.speed,
        onChange: v => { st.speed = v; update(); } });
      ['r0', 'planet'].forEach(k => ctl[k].el.classList.add('is-many'));
      fireBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.fire() });
      againBtn = el('button', { type: 'button', class: 'link-btn', style: 'white-space:nowrap', onclick: () => { if (!locked('fire')) { reset(); update(); } } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      note = el('p', { class: 'sim-hint' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.r0.el, ctl.v0.el, ctl.planet.el, ctl.speed.el), el('div', { class: 'ray-rec' }, fireBtn, againBtn), readout, note,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    /* ---------- physics ---------- */
    // cannon units: R and s, GM in R³/s²; kepler units: AU and years
    const GMn = () => st.mode === 'cannon' ? GME / (RE * RE * RE) : GMS;
    function reset() {
      st.phase = 'ready'; st.t = 0; st.status = ''; st.Tm = null; st.revs = 0; st.sectors = [];
      if (st.mode === 'cannon') {
        st.x = 0; st.y = st.r0; st.vx = st.v0 * 1000 / RE; st.vy = 0;          // fired horizontally (to the right, clockwise)
      } else {
        const p = PLANETS[st.planet];
        const rp = p.a * (1 - p.e);
        st.x = rp; st.y = 0; st.vx = 0; st.vy = Math.sqrt(GMS * (1 + p.e) / rp);  // perihelion on the +x axis, counter-clockwise
      }
      st.path = [[st.x, st.y]];
      ang = 0; lastAng = Math.atan2(st.y, st.x);
      if (st.mode === 'kepler') st.sectors = [[st.x, st.y]];
    }
    function acc(x, y) { const r2 = x * x + y * y, r = Math.sqrt(r2), k = -GMn() / (r2 * r); return [k * x, k * y]; }
    function rk4(h) {
      const { x, y, vx, vy } = st;
      const a1 = acc(x, y);
      const a2 = acc(x + vx * h / 2, y + vy * h / 2);
      const v2x = vx + a1[0] * h / 2, v2y = vy + a1[1] * h / 2;
      const a3 = acc(x + v2x * h / 2, y + v2y * h / 2);
      const v3x = vx + a2[0] * h / 2, v3y = vy + a2[1] * h / 2;
      const a4 = acc(x + v3x * h, y + v3y * h);
      const v4x = vx + a3[0] * h, v4y = vy + a3[1] * h;
      st.x = x + h / 6 * (vx + 2 * v2x + 2 * v3x + v4x);
      st.y = y + h / 6 * (vy + 2 * v2y + 2 * v3y + v4y);
      st.vx = vx + h / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]);
      st.vy = vy + h / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
      st.t += h;
    }
    const period = () => {     // Kepler period from energy (for sector marks), in model time units
      const r = Math.hypot(st.path[0][0], st.path[0][1]);
      const v2 = st.mode === 'kepler' ? GMS * (1 + PLANETS[st.planet].e) / r : 0;
      const a = 1 / (2 / r - v2 / GMS);
      return 2 * Math.PI * Math.sqrt(a * a * a / GMS);
    };
    function advance(dt) {
      let left = dt;
      const Tk = st.mode === 'kepler' ? period() : 0;
      let guard = 0;
      while (left > 0 && st.phase === 'fly' && guard++ < 200000) {
        const r = Math.hypot(st.x, st.y);
        const h = Math.min(left, 0.004 * Math.sqrt(r * r * r / GMn()));
        rk4(h);
        left -= h;
        // swept angle (sign: cannon clockwise, kepler counter-clockwise)
        const a = Math.atan2(st.y, st.x);
        let d = a - lastAng;
        if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI;
        lastAng = a;
        ang += st.mode === 'cannon' ? -d : d;
        if (st.Tm == null && ang >= 2 * Math.PI) { const over = (ang - 2 * Math.PI) / Math.abs(d || 1); st.Tm = st.t - over * h; }
        st.revs = Math.floor(ang / (2 * Math.PI));
        if (st.mode === 'kepler' && Tk) { const k = Math.floor(st.t / (Tk / 12)); if (k >= st.sectors.length && k <= 12) st.sectors.push([st.x, st.y]); }
        const last = st.path[st.path.length - 1];
        const rr = Math.hypot(st.x, st.y);
        if (Math.hypot(st.x - last[0], st.y - last[1]) > rr * 0.01) st.path.push([st.x, st.y]);
        if (st.mode === 'cannon') {
          if (rr < 0.997) { const k = 0.997 / rr; st.x *= k; st.y *= k; st.path.push([st.x, st.y]); st.phase = 'done'; st.status = 'crash'; }
          else if (rr > Math.max(12, st.r0 * 3) && st.vx * st.x + st.vy * st.y > 0 && energy() >= 0) { st.phase = 'done'; st.status = 'escape'; }
          else if (st.revs >= 3) { st.phase = 'done'; st.status = 'orbit'; }
        } else if (st.revs >= 2 && st.planet !== 'halley') { st.phase = 'done'; }
        else if (st.planet === 'halley' && st.revs >= 1) { st.phase = 'done'; }
      }
      if (st.mode === 'cannon' && st.phase === 'fly' && st.Tm != null && !st.status) st.status = 'orbit';
      if (st.path.length > 4000) st.path = st.path.filter((p, i) => i % 2 === 0);
    }
    const energy = () => 0.5 * (st.vx * st.vx + st.vy * st.vy) - GMn() / Math.hypot(st.x, st.y);

    function compute() {
      const r = Math.hypot(st.x, st.y), v = Math.hypot(st.vx, st.vy);
      if (st.mode === 'cannon') {
        const g0 = GME / Math.pow(st.r0 * RE, 2), vc = Math.sqrt(GME / (st.r0 * RE)) / 1000;
        st.res = { r, v: v * RE / 1000, g0, vc, ve: vc * Math.SQRT2 };
      } else {
        st.res = { r, v: v * AU_KM / YR_S, g0: 0, vc: 0, ve: 0 };
      }
    }

    function update(silent) {
      if (!RS.includes(st.r0)) st.r0 = 1;
      if (!PLANETS[st.planet]) st.planet = 'earth';
      st.v0 = Math.max(0, Math.min(12, Math.round(st.v0 * 10) / 10));
      if (st.phase === 'ready') reset();
      compute();
      draw();
      ['mode', 'r0', 'planet', 'speed'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      ctl.v0.set(st.v0); ctl.v0.disable(locked('v0'));
      const can = st.mode === 'cannon';
      ctl.mode.el.style.display = locked('mode') ? 'none' : '';
      ctl.r0.el.style.display = ctl.v0.el.style.display = can ? '' : 'none';
      ctl.planet.el.style.display = can ? 'none' : '';
      ctl.r0.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.rs.includes(RS[i]); });
      ctl.planet.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.planets.includes(Object.keys(PLANETS)[i]); });
      fireBtn.disabled = locked('fire');
      againBtn.disabled = locked('fire');
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };

    /* extent of the picture in model units */
    function extent() {
      if (st.mode === 'cannon') {
        let m = Math.max(1.6, st.r0 * 1.25);
        st.path.forEach(p => { m = Math.max(m, Math.hypot(p[0], p[1]) * 1.08); });
        const e = energy();
        if (e < 0) { const a = -GMn() / (2 * e); m = Math.max(m, Math.min(2 * a, 40) * 1.05); }
        return Math.min(m, Math.max(12, st.r0 * 3) * 1.05);
      }
      const p = PLANETS[st.planet];
      return p.a * (1 + p.e) * 1.12;
    }

    function draw() {
      svg.innerHTML = '';
      const cx = 165, cy = 170, R = 145;
      const ext = extent(), k = R / ext;
      const X = x => cx + x * k, Y = y => cy - y * k;
      txt(cx, 16, T_(STR.top));
      S('rect', { x: cx - R - 8, y: cy - R - 8, width: 2 * R + 16, height: 2 * R + 16, rx: 8, fill: '#0b1020' }, svg);
      if (st.mode === 'cannon') {
        S('circle', { cx: X(0), cy: Y(0), r: Math.max(2, k), fill: '#2f6fb8' }, svg);
        if (k > 6) S('circle', { cx: X(0), cy: Y(0), r: k, fill: 'none', stroke: '#6fb27a', 'stroke-width': 2 }, svg);
        S('circle', { cx: X(0), cy: Y(st.r0), r: 3, fill: '#ffcc66' }, svg);
      } else {
        S('circle', { cx: X(0), cy: Y(0), r: 7, fill: '#ffcc33' }, svg);
        // sectors swept in equal times
        const sec = st.sectors;
        for (let i = 0; i + 1 < sec.length; i++) {
          const a = sec[i], b = sec[i + 1];
          const pts = st.path.filter(p => {
            const an = Math.atan2(p[1], p[0]), a0 = Math.atan2(a[1], a[0]), a1 = Math.atan2(b[1], b[0]);
            const norm = z => (z - a0 + 4 * Math.PI) % (2 * Math.PI);
            return norm(an) <= norm(a1);
          });
          const poly = [[0, 0], a, ...pts.filter(p => Math.hypot(p[0] - a[0], p[1] - a[1]) > 1e-9 && Math.hypot(p[0] - b[0], p[1] - b[1]) > 1e-9).sort((p, q) => {
            const a0 = Math.atan2(a[1], a[0]); const n = z => (Math.atan2(z[1], z[0]) - a0 + 4 * Math.PI) % (2 * Math.PI); return n(p) - n(q);
          }), b];
          S('polygon', { points: poly.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' '), fill: i % 2 ? '#3d7be0' : '#e0a03d', opacity: 0.35 }, svg);
        }
      }
      if (st.path.length > 1) S('polyline', { points: st.path.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' '), fill: 'none', stroke: st.mode === 'cannon' ? '#ffcc66' : PLANETS[st.planet].color, 'stroke-width': 1.8 }, svg);
      S('circle', { cx: X(st.x), cy: Y(st.y), r: 4.5, fill: '#ff5a4a' }, svg);
      // scale bar
      const unit = st.mode === 'cannon' ? 'R' : 'AU';
      const bar = [0.5, 1, 2, 5, 10, 20, 50].find(b => b * k > 40) || 50;
      S('line', { x1: cx - R + 6, y1: cy + R - 6, x2: cx - R + 6 + bar * k, y2: cy + R - 6, stroke: '#cfd6e4', 'stroke-width': 2 }, svg);
      txt(cx - R + 6 + bar * k / 2, cy + R - 12, `${N(bar, bar < 1 ? 1 : 0)} ${unit}`, { fill: '#cfd6e4' });

      // side panel
      const r = st.res, px = 340;
      const lines = [];
      if (st.mode === 'cannon') {
        lines.push([T_(STR.weight), `g = ${N(r.g0, r.g0 < 0.1 ? 4 : 2)} N`]);
        lines.push([`r₀ = ${N(st.r0, st.r0 % 1 ? 1 : 0)} R`, `v₀ = ${N(st.v0, 1)} km/s`]);
        lines.push([T_(STR.dist), `r = ${N(r.r, 2)} R = ${N(r.r * RE / 1000, 0)} km`]);
        lines.push([T_(STR.vel), `v = ${N(r.v, 2)} km/s`]);
        lines.push([T_(STR.time), fmtDur(st.t, T_)]);
        if (st.Tm != null) lines.push([T_(STR.period), fmtDur(st.Tm, T_)]);
        if (st.status) lines.push(['', T_(STR[st.status])]);
      } else {
        const p = PLANETS[st.planet];
        lines.push([T_(p.name), `a = ${N(p.a, 3)} AU, e = ${N(p.e, 3)}`]);
        lines.push([T_(STR.dist), `r = ${N(r.r, 3)} AU`]);
        lines.push([T_(STR.vel), `v = ${N(r.v, 1)} km/s`]);
        lines.push([T_(STR.time), `${N(st.t, 2)} ${T_(STR.years)}`]);
        if (st.Tm != null) lines.push([T_(STR.period), `T = ${N(st.Tm, 2)} ${T_(STR.years)}`]);
      }
      lines.forEach(([a, b], i) => {
        txt(px, 40 + i * 50, a, { 'text-anchor': 'start', class: 'ray-small' });
        txt(px, 40 + i * 50 + 24, b, { 'text-anchor': 'start', 'font-weight': 600 });
      });

      readout.textContent = lines.map(([a, b]) => a ? `${a}: ${b}` : b).join('  ·  ');
      fireBtn.textContent = T_(st.phase === 'fly' ? STR.stop : st.mode === 'cannon' ? STR.fire : STR.start);
      againBtn.textContent = T_(STR.again);
      note.textContent = T_(STR.needT);
      note.style.display = 'none';
      recBtn.textContent = '＋ ' + T_(STR.record);
      clrBtn.textContent = T_(STR.clear);
      clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
      const COLS = {
        r0: () => row('r₀', x => `${N(x.r0, x.r0 % 1 ? 1 : 0)} R`),
        g0: () => row('g(r₀)', x => `${N(x.g0, x.g0 < 0.1 ? 4 : 2)} N/kg`),
        gr2: () => row('g · r₀²', x => `${N(x.g0 * x.r0 * x.r0, 2)} N/kg · R²`),
        v0: () => row('v₀', x => `${N(x.v0, 1)} km/s`),
        Tm: () => row(T_(STR.period), x => x.Tm == null ? '–' : fmtDur(x.Tm, T_)),
        planet: () => row(T_(STR.planet), x => T_(PLANETS[x.planet].name)),
        a: () => row('a', x => `${N(x.a, 3)} AU`),
        Ty: () => row('T', x => `${N(x.Tm, x.Tm < 1 ? 3 : 2)} a`),
        ka: () => row('T² / a³', x => `${N(x.Tm * x.Tm / (x.a * x.a * x.a), 3)} a²/AU³`)
      };
      st.cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    function tick() {
      const now = performance.now();
      const dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0;
      lastT = now;
      if (st.phase !== 'fly') return;
      advance(dt * SPEEDS[st.mode][st.speed]);
      compute();
      draw();
      fireBtn.textContent = T_(st.phase === 'fly' ? STR.stop : st.mode === 'cannon' ? STR.fire : STR.start);
      if ((now - lastNotify > 300 || st.phase !== 'fly') && api) { lastNotify = now; api.changed(); }
    }

    const api_ = {
      get state() { return st; },
      PLANETS, RS, GME, RE,
      mount(stage, controls, a) { api = a; build(stage, controls); reset(); update(true); if (!timer) timer = setInterval(tick, 30); },
      apply(cfg) {
        const re = ['mode', 'r0', 'v0', 'planet'].some(k => k in cfg && cfg[k] !== st[k]) || cfg.reset;
        Object.assign(st, cfg);
        delete st.reset;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (re || (st.locked.includes('fire') && st.phase === 'fly')) reset();
        update(true);
      },
      fire() {
        if (locked('fire')) return;
        if (st.phase === 'fly') { st.phase = 'done'; update(); return; }
        reset(); st.phase = 'fly'; lastT = performance.now(); update();
      },
      /** testing aid: fire (if needed) and run `t` model time units (s or years) at once */
      runFor(t) { if (st.phase !== 'fly') { reset(); st.phase = 'fly'; } advance(t); update(); },
      record() {
        if (locked('record')) return;
        if (st.mode === 'kepler') {
          if (st.Tm == null) { note.style.display = ''; return; }
          const rec = { planet: st.planet, a: PLANETS[st.planet].a, Tm: Math.round(st.Tm * 1000) / 1000 };
          st.records = st.records.filter(x => x.planet !== rec.planet).concat(rec).slice(-8);
        } else {
          const rec = { r0: st.r0, g0: st.res.g0, v0: st.v0, Tm: st.Tm };
          st.records = st.records.filter(x => !(x.r0 === rec.r0 && x.v0 === rec.v0)).concat(rec).slice(-10);
        }
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
