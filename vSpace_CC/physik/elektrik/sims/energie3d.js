/* Energieversorgung (Kl. 9–10) – Solarzelle, Windkraftanlage, Akku, Pumpspeicherkraftwerk.
   mode 'solar': irradiance E (W/m²), angle w (°) between sunlight and the panel normal, area A (m²), efficiency 20 %:
       P = 0.2 · E · A · cos w.
   mode 'wind': wind speed v (m/s), rotor diameter d (m), air density 1.2 kg/m³, power coefficient 0.4 (no rated-power cap):
       P = 0.5 · 1.2 · π (d/2)² · v³ · 0.4.
   mode 'akku': voltage U (V), capacity Q (Ah), consumer power P (W): energy W = U · Q (Wh), running time t = W / P (h).
   mode 'pump': head h (m), water volume V (million m³), g = 9.81 N/kg: E = V · 10⁹ kg · 9.81 · h J, in MWh; about 75 % comes back.
   apply(cfg) keys: mode, E, w, A, v, d, U, Q, P, h, V, hide, reset, locked
   seen: 's:<E>:<w>:<A>' · 'w:<v>:<d>' · 'k:<U>:<Q>:<P>' · 'p:<h>:<V>'
   Registers window.Sims.energie3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const solarP = (E, w, A) => 0.2 * E * A * Math.cos(w * Math.PI / 180);
export const windP = (v, d) => 0.5 * 1.2 * Math.PI * (d / 2) ** 2 * v ** 3 * 0.4;
export const akkuW = (U, Q) => U * Q;
export const pumpE = (h, V) => V * 1e9 * 9.81 * h / 3.6e9;
const fmtW = p => p >= 1e6 ? N(Math.round(p / 1e4) / 100, 2) + ' MW' : p >= 1000 ? N(Math.round(p / 1000), 0) + ' kW' : N(Math.round(p), 0) + ' W';
const fmtH = h => h >= 1 ? N(Math.round(h * 10) / 10, Number.isInteger(Math.round(h * 10) / 10) ? 0 : 1) + ' h' : N(Math.round(h * 60), 0) + ' min';
const STR = {
  E: L3('Bestrahlungsstärke', '辐照度', 'Irradiance'), w: L3('Einfallswinkel (zur Senkrechten auf der Platte)', '入射角（与板面法线的夹角）', 'Angle of incidence (to the panel normal)'), A: L3('Fläche', '面积', 'Area'),
  v: L3('Windgeschwindigkeit', '风速', 'Wind speed'), d: L3('Rotordurchmesser', '风轮直径', 'Rotor diameter'),
  U: L3('Spannung', '电压', 'Voltage'), Q: L3('Kapazität', '容量', 'Capacity'), P: L3('Verbraucher', '用电器', 'Consumer'),
  PO: { 2: L3('Handy 2 W', '手机 2 W', 'phone 2 W'), 10: L3('Tablet 10 W', '平板 10 W', 'tablet 10 W'), 60: L3('Laptop 60 W', '笔记本 60 W', 'laptop 60 W'), 250: L3('E-Bike-Motor 250 W', '电动自行车电机 250 W', 'e-bike motor 250 W') },
  h: L3('Fallhöhe', '落差', 'Head'), V: L3('Wasservolumen', '水的体积', 'Water volume'),
  roS: L3('P = 20 % · {E} W/m² · {A} m² · cos {w}° = {P}', 'P = 20 % · {E} W/m² · {A} m² · cos {w}° = {P}', 'P = 20 % · {E} W/m² · {A} m² · cos {w}° = {P}'),
  roW: L3('Wind {v} m/s, Rotor {d} m: Rotorfläche {F} m², Leistung etwa {P}', '风速 {v} m/s，风轮 {d} m：扫掠面积 {F} m²，功率约 {P}', 'Wind {v} m/s, rotor {d} m: swept area {F} m², power about {P}'),
  roK: L3('Energie W = {U} V · {Q} Ah = {W} Wh · Laufzeit bei {P} W: {t}', '能量 W = {U} V · {Q} Ah = {W} Wh · 用 {P} W 时可用 {t}', 'Energy W = {U} V · {Q} Ah = {W} Wh · running time at {P} W: {t}'),
  roP: L3('E = m · g · h = {V} Mio. t · 9,81 N/kg · {h} m ≈ {E} MWh gespeichert · zurück (75 %): {R} MWh', 'E = m · g · h = {V} 百万吨 · 9.81 N/kg · {h} m ≈ {E} MWh 储存 · 回收（75 %）：{R} MWh', 'E = m · g · h = {V} million t · 9.81 N/kg · {h} m ≈ {E} MWh stored · returned (75 %): {R} MWh'),
  tS: L3('Leistung und Einfallswinkel', '功率与入射角', 'Power and angle of incidence'), tW: L3('Leistung und Windgeschwindigkeit', '功率与风速', 'Power and wind speed'),
  tK: L3('Gespeicherte Energie', '储存的能量', 'Stored energy'), tP: L3('Gespeichert und zurückgewonnen', '储存与回收', 'Stored and returned'),
  gesp: L3('gespeichert', '储存', 'stored'), zur: L3('zurück', '回收', 'returned'), oben: L3('Oberbecken', '上水库', 'Upper reservoir'), unten: L3('Unterbecken', '下水库', 'Lower reservoir'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'solar', E: 1000, w: 0, A: 2, v: 6, d: 80, U: 3.7, Q: 4, P: 2, h: 300, V: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.E = sl('E', 200, 1000, 100, v => N(v, 0) + ' W/m²'); ctl.w = sl('w', 0, 75, 15, v => N(v, 0) + '°'); ctl.A = sl('A', 1, 10, 1, v => N(v, 0) + ' m²');
    ctl.v = sl('v', 2, 14, 2, v => N(v, 0) + ' m/s'); ctl.d = sl('d', 20, 120, 20, v => N(v, 0) + ' m');
    ctl.U = sg('U', [3.7, 12, 36], o => N(o, o === 3.7 ? 1 : 0) + ' V'); ctl.Q = sl('Q', 1, 20, 1, v => N(v, 0) + ' Ah'); ctl.P = sg('P', [2, 10, 60, 250], o => T(STR.PO[o]));
    ctl.h = sl('h', 100, 600, 50, v => N(v, 0) + ' m'); ctl.V = sl('V', 0.5, 5, 0.5, v => N(v, 1) + T(L3(' Mio. m³', ' 百万 m³', ' million m³')));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ solar: ['E', 'w', 'A'], wind: ['v', 'd'], akku: ['U', 'Q', 'P'], pump: ['h', 'V'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'solar') { see(`s:${st.E}:${st.w}:${st.A}`); ro = T(STR.roS).replace('{E}', N(st.E, 0)).replace('{A}', N(st.A, 0)).replace('{w}', N(st.w, 0)).replace('{P}', fmtW(solarP(st.E, st.w, st.A))); }
    else if (Mo === 'wind') { see(`w:${st.v}:${st.d}`); ro = T(STR.roW).replace('{v}', N(st.v, 0)).replace('{d}', N(st.d, 0)).replace('{F}', N(Math.round(Math.PI * st.d * st.d / 4), 0)).replace('{P}', fmtW(windP(st.v, st.d))); }
    else if (Mo === 'akku') { see(`k:${st.U}:${st.Q}:${st.P}`); const W = akkuW(st.U, st.Q);
      ro = T(STR.roK).replace('{U}', N(st.U, st.U === 3.7 ? 1 : 0)).replace('{Q}', N(st.Q, 0)).replace('{W}', N(Math.round(W * 10) / 10, Number.isInteger(Math.round(W * 10) / 10) ? 0 : 1)).replace('{P}', N(st.P, 0)).replace('{t}', fmtH(W / st.P)); }
    else { see(`p:${st.h}:${st.V}`); const E = pumpE(st.h, st.V);
      ro = T(STR.roP).replace('{V}', N(st.V, 1)).replace('{h}', N(st.h, 0)).replace('{E}', N(Math.round(E), 0)).replace('{R}', N(Math.round(E * 0.75), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ solar: 'tS', wind: 'tW', akku: 'tK', pump: 'tP' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (x0, y0, w, h) => { line(x0, y0, x0 + w, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - h, 'stroke:var(--muted)'); };
    const curve = (f, x0, y0, w, h, n = 60) => { let d = ''; for (let i = 0; i <= n; i++) { const u = i / n; d += (i ? 'L' : 'M') + (x0 + u * w).toFixed(1) + ' ' + (y0 - f(u) * h).toFixed(1); } s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:2' }); };
    if (Mo === 'solar') {
      const x0 = 50, y0 = 145, W = 260, H = 110; axes(x0, y0, W, H); [0, 30, 60, 90].forEach(a => tx(x0 + a / 90 * W, 156, N(a, 0) + '°', 7));
      tx(x0 - 4, y0 - H + 3, '100 %', 7, 'end');
      if (!st.hide) curve(u => Math.cos(u * Math.PI / 2), x0, y0, W, H);
      if (st.hide) { tx(x0 + st.w / 90 * W, y0 - 40, '?', 16, 'middle', 'var(--text)', 700); return; }
      const c = Math.cos(st.w * Math.PI / 180); s.el('circle', { cx: x0 + st.w / 90 * W, cy: y0 - c * H, r: 4, style: 'fill:#d0632c' }); tx(x0 + st.w / 90 * W + 6, y0 - c * H - 6, N(Math.round(c * 100), 0) + ' %', 8, 'start', 'var(--text)', 700);
    } else if (Mo === 'wind') {
      const x0 = 50, y0 = 145, W = 260, H = 110, Pm = windP(14, st.d); axes(x0, y0, W, H); [0, 4, 8, 12].forEach(v => tx(x0 + v / 14 * W, 156, N(v, 0) + ' m/s', 7));
      tx(x0 - 4, y0 - H + 3, fmtW(Pm), 7, 'end');
      if (!st.hide) curve(u => u ** 3, x0, y0, W, H);
      if (st.hide) { tx(x0 + st.v / 14 * W, y0 - 50, '?', 16, 'middle', 'var(--text)', 700); return; }
      const f = (st.v / 14) ** 3; s.el('circle', { cx: x0 + st.v / 14 * W, cy: y0 - f * H, r: 4, style: 'fill:#d0632c' }); tx(x0 + st.v / 14 * W - 6, y0 - f * H - 6, fmtW(windP(st.v, st.d)), 8, 'end', 'var(--text)', 700);
    } else if (Mo === 'akku') {
      const Wm = 720, W = akkuW(st.U, st.Q), x0 = 40, wB = 260; s.el('rect', { x: x0, y: 70, width: wB, height: 26, style: 'fill:none;stroke:var(--muted)' });
      [0, 180, 360, 540, 720].forEach(v => tx(x0 + v / Wm * wB, 110, N(v, 0) + ' Wh', 7));
      if (st.hide) { tx(170, 88, '?', 16, 'middle', 'var(--text)', 700); return; }
      s.el('rect', { x: x0, y: 70, width: Math.max(1.5, W / Wm * wB), height: 26, style: 'fill:#3f9a5a' }); tx(x0 + Math.max(1.5, W / Wm * wB) + 4, 62, N(Math.round(W * 10) / 10, Number.isInteger(Math.round(W * 10) / 10) ? 0 : 1) + ' Wh', 8, 'start', 'var(--text)', 700);
      tx(170, 140, fmtH(W / st.P) + ' · ' + T(STR.PO[st.P]), 9, 'middle', 'var(--text)', 600);
    } else {
      const Em = pumpE(600, 5), E = pumpE(st.h, st.V), x0 = 60, wB = 250;
      [0, 2000, 4000, 6000, 8000].forEach(v => tx(x0 + v / Em * wB, 150, N(v, 0), 7)); tx(x0 + wB, 160, 'MWh', 7, 'end');
      tx(x0 - 4, 72, T(STR.gesp), 7.5, 'end'); tx(x0 - 4, 112, T(STR.zur), 7.5, 'end');
      if (st.hide) { tx(170, 92, '?', 16, 'middle', 'var(--text)', 700); return; }
      s.el('rect', { x: x0, y: 60, width: E / Em * wB, height: 18, style: 'fill:#2f6fae' }); s.el('rect', { x: x0, y: 100, width: 0.75 * E / Em * wB, height: 18, style: 'fill:#3f9a5a' });
      tx(x0 + E / Em * wB + 4, 73, N(Math.round(E), 0), 8, 'start', 'var(--text)', 700); tx(x0 + 0.75 * E / Em * wB + 4, 113, N(Math.round(0.75 * E), 0), 8, 'start', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'E', 'w', 'A', 'v', 'd', 'U', 'Q', 'P', 'h', 'V'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { solar: [V3(0.12, 0.42, 0.62), V3(-0.08, 0.24, 0.08)], wind: [V3(0.5, 0.45, 1.3), V3(0, 0.35, 0)], akku: [V3(0.16, 0.22, 0.45), V3(0.1, 0.07, 0)], pump: [V3(0.6, 0.6, 1.3), V3(0.1, 0.22, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.solar[0], target: CAM.solar[1], fov: 38, minDistance: 0.3, maxDistance: 6, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineOf = (pts, color, op = 1) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: op < 1, opacity: op })); dyn.add(l); return l; };
  let mode0 = '', k0 = '', rotor = null, spin = 0, drops = null;
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.E, st.w, st.A, st.v, st.d, st.U, st.Q, st.P, st.h, st.V, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); rotor = null; drops = null; dyn.rotation.y = Mo === 'solar' ? 0.9 : 0;
    const rl = (i, pos, txt) => label(i, Mo === 'solar' ? pos.clone().applyAxisAngle(V3(0, 1, 0), 0.9) : pos, txt);
    if (Mo === 'solar') {
      // sunlight comes in from the upper left at 50° elevation; the panel normal is tilted away from the rays by w
      const el0 = 50 * Math.PI / 180, ray = V3(Math.cos(el0), -Math.sin(el0), 0).normalize();
      const nAng = el0 - st.w * Math.PI / 180, nrm = V3(-Math.cos(nAng), Math.sin(nAng), 0);
      const s = Math.sqrt(st.A) * 0.07, pnl = new THREE.Group(); pnl.position.set(0, 0.15, 0); dyn.add(pnl);
      pnl.quaternion.setFromUnitVectors(V3(0, 1, 0), nrm);
      add(new THREE.BoxGeometry(s, 0.006, s), mat(0x1d3f7a, { roughness: 0.25, metalness: 0.3 }), 0, 0, 0, pnl);
      const g = []; for (let k = 0; k <= 4; k++) { const u = -s / 2 + k * s / 4; g.push(V3(u, 0.0035, -s / 2), V3(u, 0.0035, s / 2), V3(-s / 2, 0.0035, u), V3(s / 2, 0.0035, u)); }
      pnl.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(g), new THREE.LineBasicMaterial({ color: 0x9fb8e0 })));
      add(new THREE.CylinderGeometry(0.006, 0.006, 0.15, 8), mat(0x777777), 0, 0.075, 0);
      add(new THREE.SphereGeometry(0.05, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd23a }), -ray.x * 0.45, 0.15 - ray.y * 0.45, 0);
      const op = st.E / 1000;
      for (const dz of [-0.06, 0, 0.06]) for (const dx of [-0.05, 0.05]) { const p0 = V3(dx * Math.sin(el0), 0.15 + dx * Math.cos(el0), dz); lineOf([p0.clone().addScaledVector(ray, -0.4), p0], 0xffc040, 0.25 + 0.6 * op); }
      lineOf([V3(0, 0.15, 0), V3(0, 0.15, 0).addScaledVector(nrm, 0.16)], 0x888888, 0.9);
      if (!st.hide) rl(0, V3(0, 0.15, 0).addScaledVector(nrm, 0.18), 'P = ' + fmtW(solarP(st.E, st.w, st.A)));
      rl(1, V3(0, 0.15, 0).addScaledVector(nrm, 0.06).add(V3(-0.06, -0.05, 0)), N(st.w, 0) + '°');
    } else if (Mo === 'wind') {
      const R = st.d / 120 * 0.3, H = 0.38;
      add(new THREE.CylinderGeometry(0.008, 0.016, H, 16), mat(0xe8e8e8), 0, H / 2, 0); add(new THREE.BoxGeometry(0.05, 0.025, 0.025), mat(0xdddddd), 0, H + 0.01, 0);
      rotor = new THREE.Group(); rotor.position.set(0, H + 0.01, 0.02); dyn.add(rotor);
      add(new THREE.SphereGeometry(0.014, 16, 12), mat(0xffffff), 0, 0, 0, rotor);
      for (let k = 0; k < 3; k++) { const b = add(new THREE.BoxGeometry(0.012, R, 0.004), mat(0xf4f4f4), 0, 0, 0, rotor); b.geometry.translate(0, R / 2, 0); b.rotation.z = k * 2 * Math.PI / 3; }
      const ring = []; for (let k = 0; k <= 64; k++) { const a = k / 64 * 2 * Math.PI; ring.push(V3(R * Math.cos(a), H + 0.01 + R * Math.sin(a), 0.02)); } lineOf(ring, 0x2f6fae, 0.5);
      add(new THREE.CylinderGeometry(0.4, 0.4, 0.004, 48), mat(0x7fa25a, { roughness: 0.9 }), 0, 0.002, 0);
      drops = new THREE.Group(); dyn.add(drops);
      for (let k = 0; k < 14; k++) { const y = 0.15 + (k % 7) * 0.07, x = (k * 0.37) % 1 - 0.5; const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(0, 0, 0), V3(0, 0, 0.08)]), new THREE.LineBasicMaterial({ color: 0x6a9fd0, transparent: true, opacity: 0.6 })); l.position.set(x * 0.4, y, 0.5 - (k * 0.13) % 1); drops.add(l); }
      if (!st.hide) label(0, V3(0, H + R + 0.05, 0.02), fmtW(windP(st.v, st.d)));
      label(1, V3(0.25, 0.12, 0.3), N(st.v, 0) + ' m/s'); label(2, V3(R + 0.03, H + 0.01, 0.02), 'd = ' + N(st.d, 0) + ' m');
    } else if (Mo === 'akku') {
      const W = akkuW(st.U, st.Q), Hb = 0.03 + 0.17 * Math.sqrt(W / 720), wb = { 3.7: 0.05, 12: 0.09, 36: 0.12 }[st.U];
      add(new THREE.BoxGeometry(wb, Hb, 0.06), mat(0x2b2f36, { transparent: true, opacity: 0.35, depthWrite: false }), 0, Hb / 2, 0);
      if (!st.hide) add(new THREE.BoxGeometry(wb * 0.9, Hb * 0.96, 0.054), mat(0x3f9a5a, { emissive: 0x0d2a14 }), 0, Hb / 2, 0);
      add(new THREE.BoxGeometry(0.02, 0.01, 0.02), mat(0xb0b0b0, { metalness: 0.8 }), wb * 0.25, Hb + 0.005, 0);
      const dev = { 2: [0.035, 0.07, 0.006], 10: [0.09, 0.065, 0.006], 60: [0.13, 0.008, 0.09], 250: [0.06, 0.06, 0.06] }[st.P];
      const dv = add(new THREE.BoxGeometry(...dev), mat(st.P === 250 ? 0x555b63 : 0x1b1d22, { metalness: 0.3 }), 0.2, dev[1] / 2, 0);
      if (st.P === 250) { dv.geometry.dispose(); dv.geometry = new THREE.CylinderGeometry(0.04, 0.04, 0.05, 24); dv.rotation.x = Math.PI / 2; dv.position.y = 0.04; }
      lineOf([V3(wb * 0.25, Hb + 0.01, 0), V3(wb * 0.25, Hb + 0.05, 0), V3(0.2, Hb + 0.05, 0), V3(0.2, Math.max(dev[1], 0.06) + 0.01, 0)], 0xd0632c);
      label(0, V3(0, Hb + 0.07, 0), N(st.U, st.U === 3.7 ? 1 : 0) + ' V · ' + N(st.Q, 0) + ' Ah'); if (!st.hide) label(1, V3(0, Hb / 2, 0.05), N(Math.round(W * 10) / 10, Number.isInteger(Math.round(W * 10) / 10) ? 0 : 1) + ' Wh');
      label(2, V3(0.2, 0.12, 0), T(STR.PO[st.P]));
    } else {
      const yT = 0.05 + st.h / 600 * 0.4, side = 0.12 + Math.sqrt(st.V / 5) * 0.12;
      add(new THREE.BoxGeometry(0.5, 0.04, 0.4), mat(0x7a8a5a, { roughness: 0.95 }), 0.35, 0.02, 0);
      const hill = add(new THREE.CylinderGeometry(0.12, 0.3, yT, 6), mat(0x8a9a6a, { roughness: 0.95 }), -0.15, yT / 2, 0); void hill;
      add(new THREE.BoxGeometry(side, 0.03, side), mat(0x2f6fae, { transparent: true, opacity: 0.85 }), -0.15, yT + 0.015, 0);
      add(new THREE.BoxGeometry(0.28, 0.02, 0.28), mat(0x2f6fae, { transparent: true, opacity: 0.7 }), 0.4, 0.045, 0);
      const pipe = new THREE.CatmullRomCurve3([V3(-0.1, yT, 0.06), V3(0.05, yT * 0.5, 0.08), V3(0.2, 0.06, 0.06), V3(0.28, 0.05, 0.06)]);
      add(new THREE.TubeGeometry(pipe, 32, 0.008, 8, false), mat(0x666b72, { metalness: 0.6 }));
      add(new THREE.BoxGeometry(0.06, 0.05, 0.06), mat(0xd0632c), 0.22, 0.065, 0.06);
      lineOf([V3(-0.4, 0.045, -0.15), V3(-0.4, yT + 0.03, -0.15)], 0x444444); label(0, V3(-0.42, (yT + 0.045) / 2, -0.15), 'h = ' + N(st.h, 0) + ' m');
      label(1, V3(-0.15, yT + 0.06, 0), T(STR.oben)); label(2, V3(0.4, 0.08, 0), T(STR.unten));
      if (!st.hide) label(3, V3(0.22, 0.12, 0.06), N(Math.round(pumpE(st.h, st.V)), 0) + ' MWh');
    }
  }
  bench.onFrame(dt => {
    const st = flat.state;
    if (rotor) { spin += dt * st.v * 0.25; rotor.rotation.z = -spin; }
    if (drops) drops.children.forEach(l => { l.position.z -= dt * st.v * 0.03; if (l.position.z < -0.5) l.position.z += 1; });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.energie3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
