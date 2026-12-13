/* Alltagsphysik (Kl. 7–10) – Wellrad, Knautschzone und Airbag, Heißluftballon, scheinbare Hebung im Wasser.
   mode 'wellrad': load F_L (N) on a rope wound on an axle of radius r (cm), crank radius R (cm): F = F_L · r / R (no friction).
   mode 'crash': person 75 kg stopped from v (km/h) over the distance s (cm): a = v² / (2 s), F = 75 kg · a, shown also as multiple of g (9,81).
   mode 'ballon': envelope volume V (m³), inside temperature T (°C), outside air 10 °C with 1,25 kg/m³:
       ρ_in = 1,25 · 283 / (T + 273); lift (mass that can be carried) = V (1,25 − ρ_in) kg.
   mode 'tiefe': pool of depth h (m), observer looks at angle θ (°) from the vertical; n = 1,33:
       sin θ = 1,33 sin β, apparent depth h' = h · tan β / tan θ (θ = 0: h / 1,33).
   apply(cfg) keys: mode, FL, R, r, v, s, V, T, h, th, hide, reset, locked
   seen: 'w:<FL>:<R>:<r>' · 'c:<v>:<s>' · 'b:<T>:<V>' · 't:<h>:<th>'
   Registers window.Sims.alltag2_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180, rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const f1 = x => { const r = rd(x, 1); return N(r, Number.isInteger(r) ? 0 : 1); };
export const crank = (FL, R, r) => FL * r / R;
export const crashA = (v, s) => (v / 3.6) ** 2 / (2 * s / 100);
export const lift = (T, V) => V * (1.25 - 1.25 * 283 / (T + 273));
export const appDepth = (h, th) => { if (th === 0) return h / 1.33; const b = Math.asin(Math.sin(th * RAD) / 1.33); return h * Math.tan(b) / Math.tan(th * RAD); };
const STR = {
  FL: L3('Last', '负载', 'Load'), R: L3('Kurbelradius R', '曲柄半径 R', 'Crank radius R'), r: L3('Wellenradius r', '轴半径 r', 'Axle radius r'),
  v: L3('Geschwindigkeit beim Aufprall', '撞击时的速度', 'Speed at impact'), s: L3('Bremsweg des Körpers', '身体的停止距离', 'Stopping distance of the body'),
  V: L3('Hüllenvolumen', '球囊体积', 'Envelope volume'), Tb: L3('Temperatur im Ballon', '球内温度', 'Temperature inside the balloon'),
  h: L3('Wassertiefe', '水深', 'Water depth'), th: L3('Blickwinkel zur Senkrechten', '视线与竖直方向的夹角', 'Viewing angle to the vertical'),
  roW: L3('F = {FL} N · {r} cm : {R} cm = {F} N · eine Kurbelumdrehung: Hand {sR} cm, Last hebt sich {sr} cm', 'F = {FL} N · {r} cm ÷ {R} cm = {F} N · 曲柄转一圈：手移动 {sR} cm，负载升高 {sr} cm', 'F = {FL} N · {r} cm ÷ {R} cm = {F} N · one crank turn: hand {sR} cm, load rises {sr} cm'),
  roC: L3('{v} km/h, Weg {s} cm: Verzögerung {a} m/s² ({g}-fache Fallbeschleunigung) · Kraft auf 75 kg: {F} kN', '{v} km/h，距离 {s} cm：减速度 {a} m/s²（重力加速度的 {g} 倍）· 作用在 75 kg 上的力：{F} kN', '{v} km/h, distance {s} cm: deceleration {a} m/s² ({g} times free-fall acceleration) · force on 75 kg: {F} kN'),
  roB: L3('Innen {T} °C: {ri} kg/m³, außen 1,25 kg/m³ · Tragfähigkeit {V} m³ · {d} kg/m³ = {L} kg', '内部 {T} °C：{ri} kg/m³，外部 1.25 kg/m³ · 载重能力 {V} m³ · {d} kg/m³ = {L} kg', 'Inside {T} °C: {ri} kg/m³, outside 1.25 kg/m³ · lift {V} m³ · {d} kg/m³ = {L} kg'),
  roT: L3('Wirkliche Tiefe {h} m, Blick unter {th}°: Der Boden scheint nur {a} m tief zu liegen.', '实际深度 {h} m，视角 {th}°：池底看起来只有 {a} m 深。', 'Real depth {h} m, looking at {th}°: the bottom appears to be only {a} m deep.'),
  tW: L3('Kraft an der Kurbel', '曲柄上的力', 'Force on the crank'), tC: L3('Kraft und Bremsweg (gleiche Geschwindigkeit)', '力与停止距离（速度相同）', 'Force and stopping distance (same speed)'),
  tB: L3('Tragfähigkeit und Innentemperatur', '载重能力与内部温度', 'Lift and inside temperature'), tT: L3('Lichtweg vom Beckenboden zum Auge (Seitenansicht)', '从池底到眼睛的光路（侧视图）', 'Light path from the pool floor to the eye (side view)'),
  ohne: L3('Aufprall ohne Gurt', '无安全带撞击', 'impact without belt'), gurt: L3('Gurt', '安全带', 'belt'), airbag: L3('Gurt und Airbag', '安全带和气囊', 'belt and airbag'),
  scheinbar: L3('scheinbarer Boden', '看起来的池底', 'apparent floor'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'wellrad', FL: 400, R: 20, r: 5, v: 50, s: 50, V: 2500, T: 60, h: 2, th: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt, lab) => Controls.slider({ label: () => T(STR[lab || k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.FL = sl('FL', 100, 500, 100, v => N(v, 0) + ' N'); ctl.R = sl('R', 10, 50, 10, v => N(v, 0) + ' cm');
    ctl.r = Controls.segmented({ label: () => T(STR.r), value: st.r, options: [5, 10].map(o => ({ value: o, label: () => N(o, 0) + ' cm' })), onChange: guard('r', v => { st.r = v; }) });
    ctl.v = sl('v', 10, 60, 10, v => N(v, 0) + ' km/h'); ctl.s = sl('s', 5, 100, 5, v => N(v, 0) + ' cm');
    ctl.V = sl('V', 1000, 4000, 500, v => N(v, 0) + ' m³'); ctl.T = sl('T', 20, 120, 10, v => N(v, 0) + ' °C', 'Tb');
    ctl.h = sl('h', 1, 4, 0.5, v => N(v, 1) + ' m'); ctl.th = sl('th', 0, 70, 10, v => N(v, 0) + '°');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ wellrad: ['FL', 'R', 'r'], crash: ['v', 's'], ballon: ['V', 'T'], tiefe: ['h', 'th'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'wellrad') { see(`w:${st.FL}:${st.R}:${st.r}`);
      ro = T(STR.roW).replace('{FL}', N(st.FL, 0)).replace('{r}', N(st.r, 0)).replace('{R}', N(st.R, 0)).replace('{F}', f1(crank(st.FL, st.R, st.r))).replace('{sR}', N(Math.round(2 * Math.PI * st.R), 0)).replace('{sr}', N(Math.round(2 * Math.PI * st.r), 0)); }
    else if (Mo === 'crash') { see(`c:${st.v}:${st.s}`); const a = crashA(st.v, st.s);
      ro = T(STR.roC).replace('{v}', N(st.v, 0)).replace('{s}', N(st.s, 0)).replace('{a}', N(Math.round(a), 0)).replace('{g}', N(Math.round(a / 9.81), 0)).replace('{F}', f1(75 * a / 1000)); }
    else if (Mo === 'ballon') { see(`b:${st.T}:${st.V}`); const ri = 1.25 * 283 / (st.T + 273);
      ro = T(STR.roB).replace('{T}', N(st.T, 0)).replace('{ri}', N(rd(ri, 2), 2)).replace('{V}', N(st.V, 0)).replace('{d}', N(rd(1.25 - ri, 3), 3)).replace('{L}', N(Math.round(lift(st.T, st.V)), 0)); }
    else { see(`t:${st.h}:${st.th}`); ro = T(STR.roT).replace('{h}', N(st.h, Number.isInteger(st.h) ? 0 : 1)).replace('{th}', N(st.th, 0)).replace('{a}', N(rd(appDepth(st.h, st.th), 2), 2)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ wellrad: 'tW', crash: 'tC', ballon: 'tB', tiefe: 'tT' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const x0 = 55, y0 = 145, W = 255, H = 110, axes = () => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    const path = (f, a, b, col = '#2f6fae') => { let d = ''; for (let i = 0; i <= 80; i++) { const u = a + (b - a) * i / 80; const p = f(u); d += (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + Math.max(y0 - H - 5, p[1]).toFixed(1); } s.el('path', { d, style: `fill:none;stroke:${col};stroke-width:2` }); };
    const dot = (x, y, t, anc = 'start') => { s.el('circle', { cx: x, cy: y, r: 3.5, style: 'fill:#d0632c' }); tx(x + (anc === 'start' ? 6 : -6), y - 6, t, 8, anc, 'var(--text)', 700); };
    const qm = () => tx(x0 + W / 2, y0 - H / 2, '?', 16, 'middle', 'var(--text)', 700);
    if (Mo === 'wellrad') {
      axes(); const Fm = st.FL * st.r / 10, Y = F => y0 - F / Fm * H; [10, 20, 30, 40, 50].forEach(R => tx(x0 + R / 50 * W, 156, N(R, 0) + ' cm', 7)); [0, Fm / 2, Fm].forEach(F => tx(x0 - 4, Y(F) + 3, N(F, 0) + ' N', 7, 'end'));
      if (st.hide) return qm();
      path(R => [x0 + R / 50 * W, Y(crank(st.FL, R, st.r))], 10, 50); dot(x0 + st.R / 50 * W, Y(crank(st.FL, st.R, st.r)), f1(crank(st.FL, st.R, st.r)) + ' N');
    } else if (Mo === 'crash') {
      axes(); const Fm = 75 * crashA(st.v, 5) / 1000, Y = F => y0 - F / Fm * H; [5, 25, 50, 75, 100].forEach(s2 => tx(x0 + s2 / 100 * W, 156, N(s2, 0) + ' cm', 7)); tx(x0 - 4, Y(Fm) + 3, f1(Fm) + ' kN', 7, 'end');
      [[5, 'ohne'], [20, 'gurt'], [50, 'airbag']].forEach(([s2, k]) => { line(x0 + s2 / 100 * W, y0, x0 + s2 / 100 * W, y0 - H, 'stroke:var(--muted);stroke-dasharray:2 3;opacity:0.6'); tx(x0 + s2 / 100 * W + 2, y0 - H + 8 + (k === 'gurt' ? 10 : k === 'airbag' ? 20 : 0), T(STR[k]), 6.5, 'start'); });
      if (st.hide) return qm();
      path(s2 => [x0 + s2 / 100 * W, Y(75 * crashA(st.v, s2) / 1000)], 5, 100); dot(x0 + st.s / 100 * W, Y(75 * crashA(st.v, st.s) / 1000), f1(75 * crashA(st.v, st.s) / 1000) + ' kN');
    } else if (Mo === 'ballon') {
      axes(); const Lm = lift(120, 4000), Y = L => y0 - L / Lm * H; [20, 60, 100, 120].forEach(t => tx(x0 + (t - 20) / 100 * W, 156, N(t, 0) + ' °C', 7)); [0, 500, 1000, 1500].forEach(L => tx(x0 - 4, Y(L) + 3, N(L, 0) + ' kg', 7, 'end'));
      line(x0, Y(550), x0 + W, Y(550), 'stroke:#d0632c;stroke-dasharray:4 3;opacity:0.7'); tx(x0 + W, Y(550) - 4, '550 kg', 7, 'end', '#d0632c');
      if (st.hide) return qm();
      path(t => [x0 + (t - 20) / 100 * W, Y(lift(t, st.V))], 20, 120); dot(x0 + (st.T - 20) / 100 * W, Y(lift(st.T, st.V)), N(Math.round(lift(st.T, st.V)), 0) + ' kg', st.T > 90 ? 'end' : 'start');
    } else {
      const xw = 60, yS = 55, sc = 22, yB = yS + st.h * sc, xb = 120, th = st.th * RAD, b = Math.asin(Math.sin(th) / 1.33);
      s.el('rect', { x: 20, y: yS, width: 300, height: st.h * sc, style: 'fill:#6fb0e0;opacity:0.3' }); line(20, yS, 320, yS, 'stroke:#2f6fae'); line(20, yB, 320, yB, 'stroke:var(--text);stroke-width:2');
      const xs = xb + st.h * sc * Math.tan(b), xe = xs + 70 * Math.tan(th) * (th ? 1 : 0), ye = yS - 70 / (th ? 1 : 1);
      line(xb, yB, xs, yS, 'stroke:#e0a020;stroke-width:1.8'); line(xs, yS, th ? xs + 40 * Math.sin(th) : xs, yS - 40 * Math.cos(th), 'stroke:#e0a020;stroke-width:1.8'); void xe; void ye;
      s.el('circle', { cx: xb, cy: yB - 3, r: 3, style: 'fill:#c8a030' }); tx(xw - 30, yB - 4, N(st.h, 1) + ' m', 7.5, 'start', 'var(--text)', 600);
      if (st.hide) { tx(250, yS + 18, '?', 14, 'middle', 'var(--text)', 700); return; }
      const ya = yS + appDepth(st.h, st.th) * sc; line(20, ya, 320, ya, 'stroke:#d0632c;stroke-dasharray:4 3'); tx(318, ya - 3, T(STR.scheinbar) + ' ' + N(rd(appDepth(st.h, st.th), 2), 2) + ' m', 7, 'end', '#d0632c', 600);
      line(xs, yS, xs - (ya - yS) * Math.tan(th), ya, 'stroke:#e0a020;stroke-dasharray:2 2;opacity:0.8');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'FL', 'R', 'r', 'v', 's', 'V', 'T', 'h', 'th'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { wellrad: [V3(0.3, 0.32, 0.62), V3(0, 0.2, 0)], crash: [V3(0.2, 0.35, 0.75), V3(0, 0.12, 0)], ballon: [V3(0.4, 0.4, 1.1), V3(0, 0.35, 0)], tiefe: [V3(0.1, 0.45, 0.8), V3(0, 0.1, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.wellrad[0], target: CAM.wellrad[1], fov: 38, minDistance: 0.25, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineOf = (pts, color, op = 1, dashed = false) => { const m = dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.01, gapSize: 0.008, transparent: true, opacity: op }) : new THREE.LineBasicMaterial({ color, transparent: op < 1, opacity: op }); const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), m); if (dashed) l.computeLineDistances(); dyn.add(l); return l; };
  let mode0 = '', k0 = '', axle = null, flame = null;
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.FL, st.R, st.r, st.v, st.s, st.V, st.T, st.h, st.th, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); axle = null; flame = null; dyn.position.y = 0;
    if (Mo === 'wellrad') {
      const y = 0.22, u = 0.0036, r = st.r * u, R = st.R * u;
      for (const z of [-0.08, 0.08]) add(new THREE.BoxGeometry(0.02, y + 0.02, 0.02), mat(0x8a5a2b), 0, (y + 0.02) / 2, z);
      axle = new THREE.Group(); axle.position.set(0, y, 0); dyn.add(axle);
      add(new THREE.CylinderGeometry(r, r, 0.15, 24), mat(0x9a7040), 0, 0, 0, axle).rotation.x = Math.PI / 2;
      add(new THREE.BoxGeometry(0.012, R, 0.008), mat(0x555b63, { metalness: 0.6 }), 0, R / 2, 0.1, axle);
      add(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 12), mat(0x222222), 0, R, 0.12, axle).rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.003, 0.003, 0.1, 8), mat(0x555555), 0, 0, 0.09, axle).rotation.x = Math.PI / 2;
      const bucket = 0.03 + st.FL / 500 * 0.03; lineOf([V3(r, y, 0), V3(r, 0.09 + bucket, 0)], 0x6b5a3a);
      add(new THREE.CylinderGeometry(bucket * 0.6, bucket * 0.5, bucket, 20), mat(0x6c7a86, { metalness: 0.5 }), r, 0.09 + bucket / 2, 0);
      label(0, V3(r + 0.05, 0.09 + bucket / 2, 0), N(st.FL, 0) + ' N'); label(1, V3(-0.07, y + R / 2, 0.12), 'R = ' + N(st.R, 0) + ' cm'); label(2, V3(-0.02, y - 0.05, -0.1), 'r = ' + N(st.r, 0) + ' cm');
      if (!st.hide) label(3, V3(0.08, y + R + 0.02, 0.14), 'F = ' + f1(crank(st.FL, st.R, st.r)) + ' N');
    } else if (Mo === 'crash') {
      const sw = st.s / 100 * 0.25;
      add(new THREE.BoxGeometry(0.5, 0.01, 0.25), mat(0x5a5f66, { roughness: 0.9 }), 0, 0.005, 0);
      const car = add(new THREE.BoxGeometry(0.3, 0.08, 0.16), mat(0x2f6fae, { transparent: true, opacity: 0.35, depthWrite: false }), 0, 0.06, 0); void car;
      add(new THREE.BoxGeometry(0.02, 0.1, 0.16), mat(0x777777), 0.16, 0.06, 0);
      const crump = add(new THREE.BoxGeometry(0.06, 0.07, 0.15), mat(0x2f6fae), 0.13, 0.055, 0); crump.scale.x = 0.6;
      add(new THREE.BoxGeometry(0.05, 0.04, 0.06), mat(0x3a3a3a), -0.04, 0.075, 0); add(new THREE.BoxGeometry(0.015, 0.07, 0.06), mat(0x3a3a3a), -0.065, 0.12, 0);
      const pers = new THREE.Group(); pers.position.set(-0.04, 0.095, 0); dyn.add(pers);
      add(new THREE.BoxGeometry(0.03, 0.06, 0.04), mat(0xd0632c), 0, 0.04, 0, pers); add(new THREE.SphereGeometry(0.018, 16, 12), mat(0xe8c2a0), 0, 0.085, 0, pers);
      if (st.s >= 20) lineOf([V3(-0.06, 0.16, 0.022), V3(0.02, 0.1, 0.022)], 0x222222);
      if (st.s >= 50) add(new THREE.SphereGeometry(0.03, 16, 12), mat(0xf2f2f2, { transparent: true, opacity: 0.85 }), 0.04, 0.17, 0);
      add(new THREE.BoxGeometry(sw, 0.006, 0.04), mat(0xe0b23a), -0.04 + sw / 2, 0.24, 0); label(0, V3(-0.04 + sw / 2, 0.26, 0), 's = ' + N(st.s, 0) + ' cm');
      label(1, V3(-0.18, 0.13, 0), N(st.v, 0) + ' km/h');
      if (!st.hide) label(2, V3(0.05, 0.3, 0), 'F ≈ ' + f1(75 * crashA(st.v, st.s) / 1000) + ' kN');
    } else if (Mo === 'ballon') {
      const rb = 0.1 * Math.cbrt(st.V / 2500), ok = lift(st.T, st.V) >= 550, y = st.hide ? 0.12 : ok ? 0.12 + Math.min(0.25, (lift(st.T, st.V) - 550) / 1500) : 0.12;
      add(new THREE.CylinderGeometry(0.5, 0.5, 0.004, 48), mat(0x7fa25a, { roughness: 0.95 }), 0, 0.002, 0);
      const env = add(new THREE.SphereGeometry(rb, 32, 20), mat(0xd0632c, { roughness: 0.6 }), 0, y + 0.08 + rb, 0); env.scale.y = 1.15;
      add(new THREE.ConeGeometry(rb * 0.55, rb * 0.7, 24, 1, true), mat(0xd0632c, { side: THREE.DoubleSide }), 0, y + 0.08 + rb * 0.05, 0).rotation.x = Math.PI;
      add(new THREE.BoxGeometry(0.04, 0.03, 0.04), mat(0x8a5a2b), 0, y + 0.015, 0);
      for (const [x, z] of [[-0.018, -0.018], [0.018, -0.018], [-0.018, 0.018], [0.018, 0.018]]) lineOf([V3(x, y + 0.03, z), V3(x * 2.4, y + 0.08, z * 2.4)], 0x444444);
      flame = add(new THREE.ConeGeometry(0.008, 0.03 * st.T / 120, 12), new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: 0.85 }), 0, y + 0.05, 0);
      const col = new THREE.Color(0x3060d0).lerp(new THREE.Color(0xd03030), (st.T - 20) / 100);
      for (let k = 0; k < 14; k++) { const a = k * 2.4, rr = rb * 0.6 * ((k * 0.37) % 1); add(new THREE.SphereGeometry(0.004, 8, 6), new THREE.MeshBasicMaterial({ color: col }), rr * Math.cos(a), y + 0.08 + rb * (0.4 + (k * 0.53) % 1.2), rr * Math.sin(a)); }
      label(0, V3(rb + 0.03, y + 0.08 + rb, 0), N(st.V, 0) + ' m³ · ' + N(st.T, 0) + ' °C'); label(1, V3(0.06, y + 0.015, 0), '550 kg');
      if (!st.hide) label(2, V3(0, y + 0.1 + 2.3 * rb, 0), N(Math.round(lift(st.T, st.V)), 0) + ' kg');
    } else {
      const u = 0.06, D = st.h * u, w = 0.6, th = st.th * RAD, b = Math.asin(Math.sin(th) / 1.33);
      dyn.position.y = D; const lab = (k, p, t) => label(k, p.clone().add(V3(0, D, 0)), t);
      add(new THREE.BoxGeometry(w, D, 0.25), mat(0x4aa0d8, { transparent: true, opacity: 0.35, depthWrite: false }), 0, -D / 2, 0);
      add(new THREE.BoxGeometry(w, 0.004, 0.25), mat(0x8fb7c8), 0, -D - 0.002, 0);
      for (const x of [-w / 2 - 0.01, w / 2 + 0.01]) add(new THREE.BoxGeometry(0.02, D + 0.02, 0.27), mat(0xdcd6c8), x, -D / 2 + 0.01, 0);
      const xb = -0.15; add(new THREE.CylinderGeometry(0.015, 0.015, 0.003, 24), mat(0xd4a630, { metalness: 0.8, roughness: 0.3 }), xb, -D + 0.002, 0);
      const xs = xb + D * Math.tan(b), eye = V3(xs + 0.18 * Math.sin(th), 0.18 * Math.cos(th), 0);
      lineOf([V3(xb, -D, 0), V3(xs, 0, 0), eye], 0xe0a020); add(new THREE.SphereGeometry(0.012, 16, 12), mat(0xffffff), eye.x, eye.y, eye.z);
      lab(0, V3(-w / 2 - 0.06, -D / 2, 0), N(st.h, Number.isInteger(st.h) ? 0 : 1) + ' m');
      if (!st.hide) { const da = appDepth(st.h, st.th) * u, xa = xs - da * Math.tan(th) - (th ? 0 : 0);
        lineOf([V3(xs, 0, 0), V3(th ? xa : xb, -da, 0)], 0xd0632c, 0.8, true); add(new THREE.CylinderGeometry(0.015, 0.015, 0.003, 24), mat(0xd4a630, { transparent: true, opacity: 0.45 }), th ? xa : xb, -da, 0);
        add(new THREE.BoxGeometry(w, 0.002, 0.25), mat(0xd0632c, { transparent: true, opacity: 0.18, depthWrite: false }), 0, -da, 0);
        lab(1, V3(w / 2 - 0.05, -da, 0.12), T(STR.scheinbar) + ' ' + N(rd(appDepth(st.h, st.th), 2), 2) + ' m'); }
    }
  }
  bench.onFrame(dt => { if (axle) axle.rotation.z += dt * 0.6; if (flame) flame.scale.y = 0.85 + 0.3 * Math.random(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag2_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
