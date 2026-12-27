/* Spiegel im Alltag und das Wasserrad (Kl. 7–10).
   mode 'peri': periscope with tube length h (cm); upper mirror tilted t1 (°), lower mirror t2 (°) against the horizontal
       (both lean the same way). Light from the target travels horizontally into the top; it reaches the eye only if both are 45°.
   mode 'winkel': two vertical mirrors meeting at the angle b (°); a candle stands on the bisector. Number of images 360°/b − 1.
   mode 'woelb': traffic mirror 40 cm wide, viewed from 3 m; R = 0 means a flat mirror, otherwise a convex mirror of radius R (m).
       Field of view: 2·atan(0,2/3) + 4·asin(0,2/R)  (flat 7,6°, R = 2 m 30,6°, R = 1 m 53,7°, R = 0,5 m 102,4°).
   mode 'rad': overshot water wheel: flow Q (L/s), fall height H (m), efficiency 70 %: P = 0,7 · 1000 kg/m³ · Q · 9,81 · H.
   apply(cfg) keys: mode, h, t1, t2, b, R, Q, H, hide, reset, locked
   seen: 'p:<t1>:<t2>:<h>:<0|1>' · 'w:<b>' · 'k:<R>' · 'r:<Q>:<H>'
   Registers window.Sims.spiegel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180, rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const f1 = x => { const r = rd(x, 1); return N(r, Number.isInteger(r) ? 0 : 1); };
export const fov = R => (2 * Math.atan(0.2 / 3) + (R > 0 ? 4 * Math.asin(0.2 / R) : 0)) / RAD;
export const wheelP = (Q, H) => 0.7 * 1000 * Q / 1000 * 9.81 * H;
const CARS = [-50, -35, -20, -8, 8, 20, 35, 50];
/* periscope ray in the x-y plane (cm); returns points and whether the eye is reached */
export function periRay(h, t1, t2) {
  const yU = h, yL = 0, refl = (d, t) => { const n = [Math.sin(t * RAD), Math.cos(t * RAD)], k = d[0] * n[0] + d[1] * n[1]; return [d[0] - 2 * k * n[0], d[1] - 2 * k * n[1]]; };
  const pts = [[-30, yU], [0, yU]]; let d = refl([1, 0], t1);
  const m = [Math.cos(t2 * RAD), -Math.sin(t2 * RAD)], den = d[0] * m[1] - d[1] * m[0];
  const s = den === 0 ? Infinity : ((0 - 0) * m[1] - (yL - yU) * m[0]) / den, P = [d[0] * s, yU + d[1] * s], u = Math.hypot(P[0], P[1] - yL);
  if (!(s > 0) || u > 4.2 || Math.abs(P[0]) > 3) { const sw = d[0] === 0 ? Infinity : (Math.sign(d[0]) * 3) / d[0], sb = d[1] < 0 ? (yU - yL + 3) / -d[1] : Infinity, e = Math.min(sw, sb, 40);
    pts.push([d[0] * e, yU + d[1] * e]); return { pts, hit: false }; }
  pts.push(P); d = refl(d, t2); const e = (20 - P[0]) / Math.max(1e-6, d[0]), end = [P[0] + d[0] * Math.min(e, 40), P[1] + d[1] * Math.min(e, 40)];
  pts.push(end); return { pts, hit: d[0] > 0.99 && Math.abs(end[1] - yL) < 2 };
}
const STR = {
  h: L3('Länge des Periskops', '潜望镜长度', 'Length of the periscope'), t1: L3('Neigung oberer Spiegel', '上方镜子的倾角', 'Tilt of the upper mirror'), t2: L3('Neigung unterer Spiegel', '下方镜子的倾角', 'Tilt of the lower mirror'),
  b: L3('Winkel zwischen den Spiegeln', '两镜之间的夹角', 'Angle between the mirrors'), R: L3('Spiegel', '镜子', 'Mirror'),
  RO: { 0: L3('eben', '平面镜', 'flat'), 2: L3('gewölbt, R = 2 m', '凸面，R = 2 m', 'convex, R = 2 m'), 1: L3('gewölbt, R = 1 m', '凸面，R = 1 m', 'convex, R = 1 m'), 0.5: L3('gewölbt, R = 0,5 m', '凸面，R = 0.5 m', 'convex, R = 0.5 m') },
  Q: L3('Wasserstrom', '水流量', 'Water flow'), H: L3('Fallhöhe', '落差', 'Fall height'),
  roP1: L3('Oben {a}°, unten {b}° · Das Licht erreicht das Auge: Man sieht über die Mauer.', '上 {a}°，下 {b}° · 光到达眼睛：可以看到墙外。', 'Top {a}°, bottom {b}° · the light reaches the eye: you can see over the wall.'),
  roP0: L3('Oben {a}°, unten {b}° · Das Licht trifft die Rohrwand oder verfehlt das Auge.', '上 {a}°，下 {b}° · 光射到管壁上或没有到达眼睛。', 'Top {a}°, bottom {b}° · the light hits the tube wall or misses the eye.'),
  roW: L3('β = {b}° · 360° : {b}° = {k} · Man sieht {n} Spiegelbilder.', 'β = {b}° · 360° ÷ {b}° = {k} · 能看到 {n} 个像。', 'β = {b}° · 360° ÷ {b}° = {k} · you see {n} images.'),
  roK: L3('{m} · Sichtfeld etwa {f}° · sichtbare Autos: {c} von 8', '{m} · 视野约 {f}° · 能看到的汽车：8 辆中的 {c} 辆', '{m} · field of view about {f}° · cars visible: {c} of 8'),
  roR: L3('Q = {q} L/s, H = {h} m · P = 0,7 · {m} kg/s · 9,81 N/kg · {h} m ≈ {p} kW · pro Tag {e} kWh', 'Q = {q} L/s，H = {h} m · P = 0.7 · {m} kg/s · 9.81 N/kg · {h} m ≈ {p} kW · 每天 {e} kWh', 'Q = {q} L/s, H = {h} m · P = 0.7 · {m} kg/s · 9.81 N/kg · {h} m ≈ {p} kW · per day {e} kWh'),
  tP: L3('Lichtweg im Periskop', '潜望镜中的光路', 'Light path in the periscope'), tW: L3('Spiegelbilder von oben', '从上方看到的像', 'Images seen from above'),
  tK: L3('Sichtfeld des Verkehrsspiegels', '交通反光镜的视野', 'Field of view of the traffic mirror'), tR: L3('Leistung des Wasserrads', '水车的功率', 'Power of the water wheel'),
  auge: L3('Auge', '眼睛', 'Eye'), ziel: L3('Ziel', '目标', 'Target'), mauer: L3('Mauer', '墙', 'Wall'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'peri', h: 40, t1: 45, t2: 45, b: 90, R: 0, Q: 200, H: 3, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.h = sl('h', 20, 60, 10, v => N(v, 0) + ' cm'); ctl.t1 = sl('t1', 30, 60, 5, v => N(v, 0) + '°'); ctl.t2 = sl('t2', 30, 60, 5, v => N(v, 0) + '°');
    ctl.b = Controls.segmented({ label: () => T(STR.b), value: st.b, options: [180, 90, 60, 45, 36, 30].map(o => ({ value: o, label: () => N(o, 0) + '°' })), onChange: guard('b', v => { st.b = +v; }) });
    ctl.R = Controls.segmented({ label: () => T(STR.R), value: st.R, options: [0, 2, 1, 0.5].map(o => ({ value: o, label: () => T(STR.RO[o]) })), onChange: guard('R', v => { st.R = +v; }) });
    ctl.Q = sl('Q', 50, 400, 50, v => N(v, 0) + ' L/s'); ctl.H = sl('H', 1, 6, 0.5, v => f1(v) + ' m');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ peri: ['h', 't1', 't2'], winkel: ['b'], woelb: ['R'], rad: ['Q', 'H'] })[st.mode];
  const carsIn = R => CARS.filter(a => Math.abs(a) <= fov(R) / 2).length;
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'peri') { const r = periRay(st.h, st.t1, st.t2); see(`p:${st.t1}:${st.t2}:${st.h}:${r.hit ? 1 : 0}`); ro = T(r.hit ? STR.roP1 : STR.roP0).replace('{a}', N(st.t1, 0)).replace('{b}', N(st.t2, 0)); }
    else if (Mo === 'winkel') { see(`w:${st.b}`); ro = T(STR.roW).replace(/\{b\}/g, N(st.b, 0)).replace('{k}', N(360 / st.b, 0)).replace('{n}', N(360 / st.b - 1, 0)); }
    else if (Mo === 'woelb') { see(`k:${st.R}`); ro = T(STR.roK).replace('{m}', T(STR.RO[st.R])).replace('{f}', N(Math.round(fov(st.R)), 0)).replace('{c}', N(carsIn(st.R), 0)); }
    else { see(`r:${st.Q}:${st.H}`); const P = wheelP(st.Q, st.H) / 1000; ro = T(STR.roR).replace('{q}', N(st.Q, 0)).replace(/\{h\}/g, f1(st.H)).replace('{m}', N(st.Q, 0)).replace('{p}', N(rd(P, 2), 2)).replace('{e}', N(Math.round(P * 24), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ peri: 'tP', winkel: 'tW', woelb: 'tK', rad: 'tR' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'peri') {
      const u = 2, X = x => 190 + x * u, Y = y => 150 - y * u, r = periRay(st.h, st.t1, st.t2);
      s.el('rect', { x: X(-3), y: Y(st.h + 4), width: 6 * u, height: (st.h + 8) * u, style: 'fill:none;stroke:var(--muted)' });
      s.el('rect', { x: X(-14), y: Y(st.h - 8), width: 8 * u, height: (st.h - 8) * u, style: 'fill:#b08a6a;opacity:0.5' }); tx(X(-10), Y(4), T(STR.mauer), 7);
      [[st.h, st.t1], [0, st.t2]].forEach(([y, t]) => { const c = 4.2 * Math.cos(t * RAD), sn = 4.2 * Math.sin(t * RAD); line(X(-c), Y(y + sn), X(c), Y(y - sn), 'stroke:#2f6fae;stroke-width:3'); });
      if (!st.hide) s.el('polyline', { points: r.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' '), style: `fill:none;stroke:${r.hit ? '#e0a020' : '#d0632c'};stroke-width:1.5` });
      tx(X(24), Y(0) + 3, T(STR.auge), 7.5, 'start', 'var(--text)', 600); tx(X(-30), Y(st.h) - 5, T(STR.ziel), 7.5, 'start', 'var(--text)', 600);
    } else if (Mo === 'winkel') {
      const cx = 170, cy = 92, Rr = 60, b = st.b;
      line(cx, cy, cx + Rr * 1.1, cy, 'stroke:#2f6fae;stroke-width:3'); line(cx, cy, cx + Rr * 1.1 * Math.cos(b * RAD), cy - Rr * 1.1 * Math.sin(b * RAD), 'stroke:#2f6fae;stroke-width:3');
      const k = 360 / b; for (let i = 0; i < k; i++) { const a = (b / 2 + i * b) * RAD, real = i === 0;
        if (real || !st.hide) s.el('circle', { cx: cx + 40 * Math.cos(a), cy: cy - 40 * Math.sin(a), r: 5, style: `fill:#e0a020;opacity:${real ? 1 : 0.4}` }); }
      tx(170, 162, st.hide ? '?' : N(k - 1, 0) + ' + 1 = ' + N(k, 0), 9, 'middle', 'var(--text)', 700);
    } else if (Mo === 'woelb') {
      const cx = 170, cy = 150, Rr = 120;
      CARS.forEach(a => { const vis = Math.abs(a) <= fov(st.R) / 2, x = cx + Rr * Math.sin(a * RAD), y = cy - Rr * Math.cos(a * RAD);
        s.el('rect', { x: x - 6, y: y - 4, width: 12, height: 8, style: `fill:${vis && !st.hide ? '#2f6fae' : 'var(--muted)'};opacity:${vis && !st.hide ? 1 : 0.4}` }); });
      if (!st.hide) { const f = fov(st.R) / 2 * RAD; s.el('path', { d: `M${cx} ${cy} L${cx + Rr * 1.05 * Math.sin(-f)} ${cy - Rr * 1.05 * Math.cos(f)} A ${Rr * 1.05} ${Rr * 1.05} 0 0 1 ${cx + Rr * 1.05 * Math.sin(f)} ${cy - Rr * 1.05 * Math.cos(f)} Z`, style: 'fill:#e0a020;opacity:0.25' });
        tx(cx, cy - 12, N(Math.round(fov(st.R)), 0) + '°', 9, 'middle', 'var(--text)', 700); }
      s.el('circle', { cx, cy, r: 4, style: 'fill:#d0632c' });
    } else {
      const x0 = 50, y0 = 140, W = 270, H = 110, Pm = wheelP(400, 6) / 1000, X = q => x0 + q / 400 * W, Y = p => y0 - p / Pm * H;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)');
      [0, 100, 200, 300, 400].forEach(q => tx(X(q), y0 + 11, N(q, 0) + ' L/s', 7)); [0, 5, 10, 15].forEach(p => tx(x0 - 4, Y(p) + 3, N(p, 0) + ' kW', 7, 'end'));
      if (!st.hide) s.el('polyline', { points: [0, 400].map(q => X(q) + ',' + Y(wheelP(q, st.H) / 1000)).join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      if (!st.hide) { const p = wheelP(st.Q, st.H) / 1000; s.el('circle', { cx: X(st.Q), cy: Y(p), r: 4, style: 'fill:#d0632c' }); tx(X(st.Q), Y(p) - 7, N(rd(p, 2), 2) + ' kW', 8, 'middle', 'var(--text)', 700); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'h', 't1', 't2', 'b', 'R', 'Q', 'H'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { peri: [V3(0.15, 0.2, 0.75), V3(0.02, 0.14, 0)], winkel: [V3(0.2, 0.35, -0.38), V3(0, 0.02, -0.04)], woelb: [V3(0, 0.55, 0.55), V3(0, 0, 0.12)], rad: [V3(0.45, 0.3, 0.6), V3(0, 0.15, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.peri[0], target: CAM.peri[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const mirrorM = () => mat(0xcfe3f0, { metalness: 0.9, roughness: 0.08, side: THREE.DoubleSide });
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const seg = (a, b, r, m) => { const d = b.clone().sub(a), L = d.length(); if (L < 1e-6) return; const o = add(new THREE.CylinderGeometry(r, r, L, 8), m); o.position.copy(a.clone().add(b).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  const candle = (x, z, op) => { const g = new THREE.Group(); g.position.set(x, 0, z); dyn.add(g); const tr = op < 1 ? { transparent: true, opacity: op, depthWrite: false } : {};
    add(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 16), mat(0xf3ead8, tr), 0, 0.02, 0, g); add(new THREE.SphereGeometry(0.006, 12, 8), mat(0xffb030, Object.assign({ emissive: 0xff8800, emissiveIntensity: 0.8 }, tr)), 0, 0.046, 0, g).scale.y = 1.6; };
  let mode0 = '', k0 = '', wheel = null;
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.h, st.t1, st.t2, st.b, st.R, st.Q, st.H, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); wheel = null;
    if (Mo === 'peri') {
      const u = 0.005, y0 = 0.06, P = (x, y) => V3(x * u, y0 + y * u, 0), r = periRay(st.h, st.t1, st.t2);
      const tube = mat(0x3a5a40, { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
      add(new THREE.BoxGeometry(6 * u, (st.h + 8) * u, 6 * u), tube, 0, y0 + st.h / 2 * u, 0);
      add(new THREE.BoxGeometry(8 * u, (st.h - 8) * u, 0.12), mat(0xb08a6a, { roughness: 0.9 }), -10 * u, (st.h - 8) / 2 * u, 0);
      [[st.h, st.t1], [0, st.t2]].forEach(([y, t]) => { const m = add(new THREE.BoxGeometry(8.4 * u, 0.002, 5.6 * u), mirrorM(), 0, y0 + y * u, 0); m.rotation.z = -t * RAD; });
      if (!st.hide) { const m = mat(r.hit ? 0xffc030 : 0xff5a2a, { emissive: r.hit ? 0xffa000 : 0xff3000, emissiveIntensity: 0.6 }); for (let i = 0; i < r.pts.length - 1; i++) seg(P(...r.pts[i]), P(...r.pts[i + 1]), 0.0012, m); }
      add(new THREE.SphereGeometry(0.008, 16, 12), mat(0xffffff), 22 * u, y0, 0); add(new THREE.SphereGeometry(0.004, 12, 8), mat(0x223344), 20.5 * u, y0, 0);
      add(new THREE.ConeGeometry(0.015, 0.04, 16), mat(0xd0632c), -32 * u, y0 + st.h * u - 0.02, 0);
      label(0, V3(24 * u, y0 + 0.012, 0), T(STR.auge)); label(1, V3(-32 * u, y0 + st.h * u + 0.01, 0), T(STR.ziel));
      label(2, V3(0.02, y0 + st.h * u, 0.02), N(st.t1, 0) + '°'); label(3, V3(0.02, y0, 0.02), N(st.t2, 0) + '°');
    } else if (Mo === 'winkel') {
      const b = st.b * RAD, L = 0.2, Hm = 0.08;
      [0, b].forEach(a => { const m = add(new THREE.BoxGeometry(L, Hm, 0.002), mirrorM(), L / 2 * Math.cos(a), Hm / 2, -L / 2 * Math.sin(a)); m.rotation.y = a; });
      const k = 360 / st.b; for (let i = 0; i < k; i++) { const a = (st.b / 2 + i * st.b) * RAD; if (i === 0 || !st.hide) candle(0.1 * Math.cos(a), -0.1 * Math.sin(a), i === 0 ? 1 : 0.3); }
      label(0, V3(0, Hm + 0.02, 0), N(st.b, 0) + '°'); if (!st.hide) label(1, V3(0, 0.005, 0.16), N(k - 1, 0) + ' ×');
    } else if (Mo === 'woelb') {
      const Rr = 0.3, f = fov(st.R) / 2 * RAD;
      add(new THREE.CylinderGeometry(0.003, 0.003, 0.12, 8), mat(0x888888), 0, 0.06, 0);
      if (st.R > 0) { const th = Math.asin(Math.min(0.95, 0.2 / st.R)), r = 0.02 / Math.sin(th); const cap = add(new THREE.SphereGeometry(r, 32, 12, 0, Math.PI * 2, 0, th), mirrorM(), 0, 0.12, -r * Math.cos(th)); cap.rotation.x = Math.PI / 2; }
      else add(new THREE.CircleGeometry(0.02, 32), mirrorM(), 0, 0.12, 0);
      add(new THREE.TorusGeometry(0.021, 0.002, 8, 32), mat(0xd0632c), 0, 0.12, 0);
      if (!st.hide) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.absarc(0, 0, Rr * 1.05, Math.PI / 2 - f, Math.PI / 2 + f, false); sh.lineTo(0, 0);
        const sec = add(new THREE.ShapeGeometry(sh, 32), mat(0xe0a020, { transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide }), 0, 0.002, 0); sec.rotation.x = Math.PI / 2; }
      CARS.forEach(a => { const vis = Math.abs(a) <= fov(st.R) / 2 && !st.hide, x = Rr * Math.sin(a * RAD), z = Rr * Math.cos(a * RAD), c = add(new THREE.BoxGeometry(0.035, 0.018, 0.018), mat(vis ? 0x2f6fae : 0x8a8f96, vis ? {} : { transparent: true, opacity: 0.5 }), x, 0.012, z); c.rotation.y = a * RAD + Math.PI / 2; });
      if (!st.hide) label(0, V3(0, 0.15, 0), N(Math.round(fov(st.R)), 0) + '°');
    } else {
      const s = 0.05, R = st.H / 2 * s, cy = 0.02 + R;
      wheel = new THREE.Group(); wheel.position.set(0, cy, 0); dyn.add(wheel);
      const wood = mat(0x8a5a32, { roughness: 0.85 });
      [-0.03, 0.03].forEach(z => add(new THREE.TorusGeometry(R, 0.004, 8, 48), wood, 0, 0, z, wheel));
      const nb = 16; for (let i = 0; i < nb; i++) { const a = i / nb * 2 * Math.PI; const bk = add(new THREE.BoxGeometry(0.004, R * 0.25, 0.06), wood, R * 0.9 * Math.cos(a), R * 0.9 * Math.sin(a), 0, wheel); bk.rotation.z = a;
        const sp = add(new THREE.BoxGeometry(R, 0.003, 0.003), wood, R / 2 * Math.cos(a), R / 2 * Math.sin(a), 0.03, wheel); sp.rotation.z = a; }
      add(new THREE.CylinderGeometry(0.006, 0.006, 0.1, 12), mat(0x555555), 0, cy, 0).rotation.x = Math.PI / 2;
      const ch = add(new THREE.BoxGeometry(0.2, 0.006, 0.07), wood, -0.1 - 0.0, 0.02 + 2 * R + 0.012, 0);
      const w = Math.min(0.06, 0.012 + st.Q / 400 * 0.05); add(new THREE.BoxGeometry(0.2, 0.006, w), mat(0x4aa0d8, { transparent: true, opacity: 0.7 }), -0.1, 0.02 + 2 * R + 0.018, 0);
      add(new THREE.BoxGeometry(0.01, R * 1.2, w * 0.8), mat(0x4aa0d8, { transparent: true, opacity: 0.6 }), R * 0.55, 0.02 + 2 * R - R * 0.6, 0);
      add(new THREE.BoxGeometry(0.5, 0.01, 0.12), mat(0x4aa0d8, { transparent: true, opacity: 0.55 }), 0.05, 0.005, 0);
      seg(V3(-0.2, 0.02, 0.06), V3(-0.2, 0.02 + 2 * R + 0.015, 0.06), 0.0015, mat(0xd0632c)); label(0, V3(-0.22, 0.02 + R, 0.06), 'H = ' + f1(st.H) + ' m');
      if (!st.hide) label(1, V3(0, 0.05 + 2 * R + 0.03, 0), N(rd(wheelP(st.Q, st.H) / 1000, 2), 2) + ' kW');
      wheel.userData.w = st.Q / 200 * 0.8 / Math.max(0.5, st.H) * 3;
    }
  }
  bench.onFrame(dt => { if (wheel) wheel.rotation.z -= dt * wheel.userData.w; });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.spiegel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
