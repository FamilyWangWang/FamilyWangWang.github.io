/* Mechanik – rotierende Bezugssysteme: Corioliskraft und Foucault-Pendel (ES module). Not to scale.
   mode 'cor': disc of radius R = 1 m turning with ω = −1 … 1 rad/s (ω > 0: anticlockwise seen from above). A ball rolls
       without friction from the centre straight towards a flag on the rim (aimed at t = 0) with v = 0.5 … 2 m/s.
       Flight time T = R/v; while it flies, the disc (and the flag) turns by ωT, so seen on the disc the ball misses the
       flag by the angle ωR/v (arc R·ωR/v), to the right for ω > 0, to the left for ω < 0. Coriolis acceleration 2vω.
       t = fraction of the flight time; view 'rot' shows the path as seen on the turning disc.
   mode 'fouc': Foucault pendulum at latitude φ = 0 … 90°. The swing plane turns (seen from above) clockwise on the
       northern hemisphere by Ω·sin φ, Ω = 360° per sidereal day (23.93 h) = 15.04°/h; full turn after 23.93 h / sin φ.
       t = 0 … 48 h.
   apply(cfg) keys: mode, w, v, t, view, lat, h, hide, reset, locked
   seen: 'cf:<ω>:<v>' · 'dev:right' / 'dev:left' (t = 1, ω ≠ 0) · 'rv' (rotating view at t = 1) ·
         'lat:<φ>' · 'turn:<φ>:<h>'. Registers window.Sims.rotframe3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180, SID = 23.93, OM = 360 / SID;
const STR = {
  w: L3('Winkelgeschwindigkeit ω der Scheibe (1/s, + = gegen den Uhrzeigersinn)', '圆盘的角速度 ω（1/s，+ = 逆时针）', 'Angular velocity ω of the disc (1/s, + = anticlockwise)'),
  v: L3('Geschwindigkeit der Kugel v (m/s)', '小球的速度 v（m/s）', 'Speed of the ball v (m/s)'),
  t: L3('Zeit (Anteil der Flugzeit)', '时间（占飞行时间的比例）', 'Time (fraction of the flight time)'),
  view: L3('Sicht eines mitfahrenden Beobachters', '随圆盘转动的观察者的视角', 'View of an observer riding on the disc'),
  lat: L3('geographische Breite φ (Grad)', '地理纬度 φ（度）', 'Latitude φ (degrees)'), h: L3('Zeit seit dem Start (Stunden)', '开始后的时间（小时）', 'Time since the start (hours)'),
  roC: L3('Flugzeit {T} s · Ablenkung am Rand {a}° = {s} m {d} · Coriolisbeschleunigung 2vω = {c} m/s²', '飞行时间 {T} s · 到达边缘时的偏离 {a}° = {s} m，{d} · 科里奥利加速度 2vω = {c} m/s²', 'Flight time {T} s · deviation at the rim {a}° = {s} m {d} · Coriolis acceleration 2vω = {c} m/s²'),
  right: L3('nach rechts', '向右', 'to the right'), left: L3('nach links', '向左', 'to the left'), none: L3('keine', '无', 'none'),
  roF: L3('Drehung der Schwingungsebene: {r}°/h · volle Drehung in {P} · nach {h} h: {a}°', '摆动平面的转动：{r}°/小时 · 转一整圈需 {P} · {h} 小时后：{a}°', 'Turning of the swing plane: {r}°/h · full turn in {P} · after {h} h: {a}°'),
  never: L3('nie', '永不', 'never'), hours: L3('{x} h', '{x} 小时', '{x} h'),
  flag: L3('Ziel', '目标', 'target'), post: L3('Baum', '树', 'tree'), N: L3('N', '北', 'N'), E: L3('O', '东', 'E'), S: L3('S', '南', 'S'), W: L3('W', '西', 'W'),
  tC: L3('Bahn der Kugel von oben ({v})', '从上方看小球的轨迹（{v}）', 'Path of the ball from above ({v})'), vIn: L3('von außen gesehen', '从外面看', 'seen from outside'), vRot: L3('auf der Scheibe gesehen', '在圆盘上看', 'seen on the disc'),
  tF: L3('Schwingungsrichtung von oben, alle 2 Stunden', '从上方看摆动方向，每 2 小时一条', 'Swing direction from above, every 2 hours'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · nicht maßstäblich', '拖动：旋转视角 · 滚轮：缩放 · 未按比例', 'Drag: rotate · scroll: zoom · not to scale'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
export const flightT = v => 1 / v;
export const devDeg = (w, v) => w / v / R;              // ω·R/v in degrees (R = 1 m)
export const foucRate = lat => OM * Math.sin(lat * R);   // °/h, clockwise seen from above (north)
export const foucPeriod = lat => Math.abs(Math.sin(lat * R)) < 1e-9 ? Infinity : SID / Math.sin(lat * R);
const r1 = x => Math.round(x * 100) / 100;

function makeFlat(init) {
  const st = Object.assign({ mode: 'cor', w: 0.5, v: 1, t: 1, view: false, lat: 50, h: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    ctl.w = Controls.slider({ label: () => T(STR.w), min: -1, max: 1, step: 0.1, value: st.w, format: v => N(v, 1), onChange: guard('w', v => { st.w = r1(Math.round(v * 10) / 10); }) });
    ctl.v = Controls.slider({ label: () => T(STR.v), min: 0.5, max: 2, step: 0.25, value: st.v, format: v => N(v, 2), onChange: guard('v', v => { st.v = Math.round(v * 4) / 4; }) });
    ctl.t = Controls.slider({ label: () => T(STR.t), min: 0, max: 1, step: 0.05, value: st.t, format: v => N(v * 100, 0) + ' %', onChange: guard('t', v => { st.t = r1(Math.round(v * 20) / 20); }) });
    ctl.view = Controls.toggle({ label: () => T(STR.view), value: st.view, onChange: guard('view', v => { st.view = v; }) });
    ctl.lat = Controls.slider({ label: () => T(STR.lat), min: 0, max: 90, step: 1, value: st.lat, format: v => N(v, 0) + '°', onChange: guard('lat', v => { st.lat = Math.round(v); }) });
    ctl.h = Controls.slider({ label: () => T(STR.h), min: 0, max: 48, step: 1, value: st.h, format: v => N(v, 0), onChange: guard('h', v => { st.h = Math.round(v); }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { cor: ['w', 'v', 't', 'view'], fouc: ['lat', 'h'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'cor') {
      const a = devDeg(st.w, st.v), d = st.w > 0 ? STR.right : st.w < 0 ? STR.left : STR.none;
      see(`cf:${st.w}:${st.v}`); if (st.t === 1 && st.w !== 0) see('dev:' + (st.w > 0 ? 'right' : 'left')); if (st.t === 1 && st.view) see('rv');
      ro = T(STR.roC).replace('{T}', N(flightT(st.v), 2)).replace('{a}', N(Math.abs(a), 1)).replace('{s}', N(Math.abs(a) * R, 2)).replace('{d}', T(d)).replace('{c}', N(2 * st.v * Math.abs(st.w), 2));
    } else {
      see('lat:' + st.lat); see(`turn:${st.lat}:${st.h}`);
      const P = foucPeriod(st.lat);
      ro = T(STR.roF).replace('{r}', N(foucRate(st.lat), 2)).replace('{P}', P === Infinity ? T(STR.never) : T(STR.hours).replace('{x}', N(P, 1))).replace('{h}', st.h).replace('{a}', N(foucRate(st.lat) * st.h, 0));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const cx = 170, cy = 92, K = 62;
    if (M === 'cor') {
      s.txt(170, 13, T(STR.tC).replace('{v}', T(st.view ? STR.vRot : STR.vIn)), 9.5, 'middle', 'var(--muted)', 600);
      const ang = st.view ? 0 : st.w * st.t / st.v;   // disc angle (rad)
      s.el('circle', { cx, cy, r: K, style: 'fill:#efe6d0;stroke:#8a6a4a;stroke-width:1.5' });
      for (let k = 0; k < 8; k++) { const a = ang + k * Math.PI / 4; s.el('line', { x1: cx, y1: cy, x2: cx + K * Math.cos(a), y2: cy - K * Math.sin(a), style: 'stroke:#c9b68e;stroke-width:0.8' }); }
      s.el('circle', { cx: cx + K * Math.cos(ang), cy: cy - K * Math.sin(ang), r: 4, style: 'fill:#2e8a4e' });
      if (st.hide) return;
      let d = ''; for (let i = 0; i <= 60; i++) { const tt = st.t * i / 60, r = tt * K, a = st.view ? -st.w * tt / st.v : 0; d += (i ? 'L' : 'M') + (cx + r * Math.cos(a)).toFixed(1) + ',' + (cy - r * Math.sin(a)).toFixed(1); }
      s.el('path', { d, style: 'fill:none;stroke:#c0392b;stroke-width:1.8' });
      const a = st.view ? -st.w * st.t / st.v : 0; s.el('circle', { cx: cx + st.t * K * Math.cos(a), cy: cy - st.t * K * Math.sin(a), r: 3.5, style: 'fill:#c0392b' });
    } else {
      s.txt(170, 13, T(STR.tF), 9.5, 'middle', 'var(--muted)', 600);
      s.el('circle', { cx, cy, r: K, style: 'fill:#efe6d0;stroke:#8a6a4a;stroke-width:1.5' });
      [['N', 0, -1], ['E', 1, 0], ['S', 0, 1], ['W', -1, 0]].forEach(([k, x, y]) => s.txt(cx + x * (K + 9), cy + y * (K + 9) + 3, T(STR[k]), 9, 'middle', 'var(--muted)', 700));
      if (st.hide) return;
      for (let hh = 0; hh <= st.h; hh += 2) { const a = foucRate(st.lat) * hh * R, x = Math.sin(a), y = -Math.cos(a); s.el('line', { x1: cx - K * 0.92 * x, y1: cy - K * 0.92 * y, x2: cx + K * 0.92 * x, y2: cy + K * 0.92 * y, style: `stroke:#2f6fae;stroke-width:1;opacity:${0.25 + 0.5 * hh / Math.max(1, st.h)}` }); }
      const a = foucRate(st.lat) * st.h * R, x = Math.sin(a), y = -Math.cos(a);
      s.el('line', { x1: cx - K * x, y1: cy - K * y, x2: cx + K * x, y2: cy + K * y, style: 'stroke:#c0392b;stroke-width:2.2' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'w', 'v', 't', 'view', 'lat', 'h'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { cor: [V(0.9, 1.9, 1.9), V(0, 0.1, 0)], fouc: [V(0.45, 1.85, 2.75), V(-0.2, 0.5, 0.05)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.cor[0], target: CAM.cor[1], fov: 34, minDistance: 0.4, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { cor: new THREE.Group(), fouc: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  /* cor */
  const RS = 0.8, disc = new THREE.Group(); G.cor.add(disc);
  for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(new THREE.CylinderGeometry(RS, RS, 0.04, 16, 1, false, k * Math.PI / 4, Math.PI / 4), new THREE.MeshStandardMaterial({ color: k % 2 ? 0xd9c49a : 0xb8945e, roughness: 0.7 })); m.position.y = 0.02; disc.add(m); }
  const flag = new THREE.Group(); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 8), new THREE.MeshStandardMaterial({ color: 0x555555 })); pole.position.y = 0.15;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.06), new THREE.MeshStandardMaterial({ color: 0x2e8a4e, side: THREE.DoubleSide })); cloth.position.set(0.05, 0.23, 0); flag.add(pole, cloth); flag.position.set(RS, 0, 0); disc.add(flag);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 14), new THREE.MeshStandardMaterial({ color: 0xc0392b })); G.cor.add(ball);
  const trail = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xc0392b })); G.cor.add(trail);
  const tree = new THREE.Group(); const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.2, 8), new THREE.MeshStandardMaterial({ color: 0x7a5230 })); trunk.position.y = 0.1;
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0x3e7d3a })); crown.position.y = 0.3; tree.add(trunk, crown); G.cor.add(tree);
  const lFlag = bench.label(V(0, 0, 0), { offset: V(0, 0.32, 0) }), lTree = bench.label(V(0, 0, 0), { offset: V(0, 0.46, 0) });
  /* fouc */
  const FR = 0.7, floor = new THREE.Mesh(new THREE.CylinderGeometry(FR, FR, 0.03, 64), new THREE.MeshStandardMaterial({ color: 0xefe6d0 })); floor.position.y = 0.015; G.fouc.add(floor);
  const TOP = 1.5, string = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x333333 })); G.fouc.add(string);
  const bob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 24, 16), new THREE.MeshStandardMaterial({ color: 0xb08d3a, metalness: 0.6, roughness: 0.3 })); G.fouc.add(bob);
  const hook = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 0.2), new THREE.MeshStandardMaterial({ color: 0x555b66 })); hook.position.y = TOP; G.fouc.add(hook);
  const fans = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2f6fae, transparent: true, opacity: 0.55 })); G.fouc.add(fans);
  const cur = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xc0392b })); G.fouc.add(cur);
  const compass = [['N', V(0, 0.04, -FR - 0.08)], ['E', V(FR + 0.08, 0.04, 0)], ['S', V(0, 0.04, FR + 0.08)], ['W', V(-FR - 0.08, 0.04, 0)]].map(([k, p]) => ({ k, l: bench.label(p, { offset: V(0, 0, 0), fixed: true }) }));
  const globe = new THREE.Group(); globe.position.set(-1.15, 0.5, -0.55); G.fouc.add(globe);
  globe.add(new THREE.Mesh(new THREE.SphereGeometry(0.24, 32, 20), new THREE.MeshStandardMaterial({ color: 0x3a78c8, roughness: 0.6 })));
  const eq = new THREE.Mesh(new THREE.TorusGeometry(0.242, 0.004, 6, 64), new THREE.MeshBasicMaterial({ color: 0xffffff })); eq.rotation.x = Math.PI / 2; globe.add(eq);
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.62, 6), new THREE.MeshBasicMaterial({ color: 0x333333 })); globe.add(axis);
  const spot = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), new THREE.MeshBasicMaterial({ color: 0xc0392b })); globe.add(spot);
  let mode0 = '', k0 = '', tt = 0;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    lFlag.show(M === 'cor'); lTree.show(M === 'cor'); compass.forEach(c => c.l.show(M === 'fouc'));
    const key = JSON.stringify([M, st.w, st.v, st.t, st.view, st.lat, st.h, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'cor') {
      const T0 = st.t / st.v, discA = st.view ? 0 : st.w * T0, frameA = st.view ? -st.w * T0 : 0;
      disc.rotation.y = discA;
      const posAt = tau => { const r = st.v * tau * RS, a = st.view ? -st.w * tau : 0; return V(r * Math.cos(a), 0.075, -r * Math.sin(a)); };
      ball.position.copy(posAt(T0)); ball.visible = !st.hide;
      const p = []; for (let i = 0; i <= 80; i++) p.push(posAt(T0 * i / 80)); trail.geometry.setFromPoints(p); trail.visible = !st.hide;
      const tp = V(1.15 * Math.cos(frameA + 0.5), 0, -1.15 * Math.sin(frameA + 0.5)); tree.position.copy(tp);
      lFlag.retarget(V(RS * Math.cos(discA), 0, -RS * Math.sin(discA))); lFlag.text = T(STR.flag); lTree.retarget(tp); lTree.text = T(STR.post);
    } else {
      compass.forEach(c => { c.l.text = T(STR[c.k]); });
      const pts = []; for (let hh = 0; hh <= st.h && !st.hide; hh += 2) { const a = foucRate(st.lat) * hh * R, d = V(Math.sin(a), 0, -Math.cos(a)).multiplyScalar(FR * 0.92); pts.push(d.clone().setY(0.032), d.clone().negate().setY(0.032)); }
      fans.geometry.setFromPoints(pts.length ? pts : [V(0, 0, 0), V(0, 0, 0)]);
      const a = foucRate(st.lat) * st.h * R, d = V(Math.sin(a), 0, -Math.cos(a)).multiplyScalar(FR); cur.geometry.setFromPoints([d.clone().setY(0.034), d.clone().negate().setY(0.034)]); cur.visible = !st.hide;
      const la = st.lat * R; spot.position.set(0.245 * Math.cos(la), 0.245 * Math.sin(la), 0.0); globe.rotation.y = 0.9;
    }
  }
  bench.onFrame(dt => {
    const st = flat.state; if (st.mode !== 'fouc' || !G.fouc.visible) return; tt += Math.min(dt || 0.016, 0.05);
    const a = foucRate(st.lat) * st.h * R, dir = V(Math.sin(a), 0, -Math.cos(a)), sw = 0.5 * Math.sin(2 * Math.PI * tt / 3);
    const bp = dir.multiplyScalar(sw); bp.y = 0.12 + 0.06 * sw * sw; bob.position.copy(bp); string.geometry.setFromPoints([V(0, TOP, 0), bp]);
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.rotframe3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
