/* Alltagsphysik 4 (Kl. 7–10): Viertaktmotor, Heißleiter als Feuermelder, Federn kombinieren, Energie aus der Nahrung.
   mode 'motor': crank angle w (0–720°, step 30); strokes: 0–180 intake, 180–360 compression, 360–540 power (spark at 360), 540–720 exhaust.
       cylinder volume V = 50 + 250 · (1 − cos w) cm³ (50 … 550 cm³).
   mode 'ntc': NTC thermistor R(T) = 10 kΩ · e^(3500 · (1/(T+273,15) − 1/298,15)) in series with 1 kΩ at 9 V; alarm if I ≥ 2 mA.
   mode 'feder': springs with D = 20 N/m: 'einzeln' (20), 'reihe' (10), 'parallel' (40) N/m; force F (0,5–4 N, step 0,5); extension s = F/D.
   mode 'essen': person of mass mk (40/50/60 kg) climbs height h (0–1000 m, step 50); work W = m·g·h; muscles turn 25 % of food energy into lifting work:
       food energy E = W / 0,25; one chocolate bar = 1000 kJ.
   apply(cfg) keys: mode, w, T, art, F, h, mk, hide, reset, locked
   seen: 'm:<w>' · 'n:<T>:<alarm>' · 'f:<art>:<F>' · 'e:<mk>:<h>'
   Registers window.Sims.alltag4_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export const takt = w => Math.min(3, Math.floor((w % 720) / 180));
export const vol = w => 50 + 250 * (1 - Math.cos(w * RAD));
export const ntcR = t => 10 * Math.exp(3500 * (1 / (t + 273.15) - 1 / 298.15));
export const ntcI = t => 9 / (ntcR(t) + 1);
export const DF = { einzeln: 20, reihe: 10, parallel: 40 };
export const foodKJ = (mk, h) => mk * 9.81 * h / 0.25 / 1000;
const STR = {
  w: L3('Kurbelwinkel', '曲轴转角', 'Crank angle'), T: L3('Temperatur am Fühler', '传感器处的温度', 'Temperature at the sensor'),
  art: L3('Federn', '弹簧', 'Springs'), artO: { einzeln: L3('eine Feder', '一根弹簧', 'one spring'), reihe: L3('zwei hintereinander', '两根串联', 'two in a row'), parallel: L3('zwei nebeneinander', '两根并联', 'two side by side') },
  F: L3('Gewichtskraft', '重力', 'Weight force'), h: L3('Höhe der Treppe', '楼梯高度', 'Height of the stairs'), mk: L3('Masse der Person', '人的质量', 'Mass of the person'),
  TK: [L3('1. Takt: Ansaugen', '第 1 冲程：吸气', '1st stroke: intake'), L3('2. Takt: Verdichten', '第 2 冲程：压缩', '2nd stroke: compression'), L3('3. Takt: Arbeiten', '第 3 冲程：做功', '3rd stroke: power'), L3('4. Takt: Ausstoßen', '第 4 冲程：排气', '4th stroke: exhaust')],
  roM: L3('{t} · Einlassventil {e}, Auslassventil {a} · Volumen {v} cm³', '{t} · 进气门{e}，排气门{a} · 容积 {v} cm³', '{t} · inlet valve {e}, outlet valve {a} · volume {v} cm³'), auf: L3('offen', '开', 'open'), zu: L3('zu', '关', 'closed'), zund: L3(' · Zündung!', ' · 点火！', ' · Ignition!'),
  roN: L3('R = {r} kΩ · I = {i} mA · {s}', 'R = {r} kΩ · I = {i} mA · {s}', 'R = {r} kΩ · I = {i} mA · {s}'), alarm: L3('ALARM', '报警', 'ALARM'), ruhe: L3('kein Alarm', '不报警', 'no alarm'),
  roF: L3('D = {d} N/m · F = {f} N · Verlängerung s = {s} cm', 'D = {d} N/m · F = {f} N · 伸长量 s = {s} cm', 'D = {d} N/m · F = {f} N · extension s = {s} cm'),
  roE: L3('Hubarbeit {w} kJ · aus der Nahrung nötig: {e} kJ ≈ {r} Riegel', '提升功 {w} kJ · 需要的食物能量：{e} kJ ≈ {r} 根巧克力棒', 'Lifting work {w} kJ · needed from food: {e} kJ ≈ {r} bars'),
  tM: L3('Volumen im Zylinder', '气缸容积', 'Volume in the cylinder'), tN: L3('Widerstand des Heißleiters', '热敏电阻的阻值', 'Resistance of the thermistor'), tF: L3('Kraft und Verlängerung', '力与伸长量', 'Force and extension'), tE: L3('Energie aus der Nahrung', '来自食物的能量', 'Energy from food'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'motor', w: 0, T: 20, art: 'einzeln', F: 1, h: 0, mk: 50, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.w = sl('w', 0, 720, 30, v => N(v, 0) + '°'); ctl.T = sl('T', 0, 100, 10, v => N(v, 0) + ' °C');
    ctl.art = sg('art', ['einzeln', 'reihe', 'parallel'], o => T(STR.artO[o])); ctl.F = sl('F', 0.5, 4, 0.5, v => f1(v) + ' N');
    ctl.mk = sg('mk', [40, 50, 60], o => N(o, 0) + ' kg'); ctl.h = sl('h', 0, 1000, 50, v => N(v, 0) + ' m');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ motor: ['w'], ntc: ['T'], feder: ['art', 'F'], essen: ['mk', 'h'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'motor') { see(`m:${st.w}`); const k = takt(st.w); ro = T(STR.roM).replace('{t}', T(STR.TK[k])).replace('{e}', T(k === 0 ? STR.auf : STR.zu)).replace('{a}', T(k === 3 ? STR.auf : STR.zu)).replace('{v}', N(Math.round(vol(st.w)), 0)) + (st.w === 360 ? T(STR.zund) : ''); }
    else if (Mo === 'ntc') { const al = ntcI(st.T) >= 2 ? 1 : 0; see(`n:${st.T}:${al}`); ro = T(STR.roN).replace('{r}', f1(ntcR(st.T))).replace('{i}', N(Math.round(ntcI(st.T) * 100) / 100, 2)).replace('{s}', T(al ? STR.alarm : STR.ruhe)); }
    else if (Mo === 'feder') { see(`f:${st.art}:${st.F}`); ro = T(STR.roF).replace('{d}', N(DF[st.art], 0)).replace('{f}', f1(st.F)).replace('{s}', f1(st.F / DF[st.art] * 100)); }
    else { see(`e:${st.mk}:${st.h}`); const W = st.mk * 9.81 * st.h / 1000, E = foodKJ(st.mk, st.h); ro = T(STR.roE).replace('{w}', N(Math.round(W), 0)).replace('{e}', N(Math.round(E), 0)).replace('{r}', N(Math.round(E / 100) / 10, 1)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ motor: 'tM', ntc: 'tN', feder: 'tF', essen: 'tE' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const x0 = 50, y0 = 145, W = 260, H = 110, axes = () => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    const dot = (x, y, lab) => { s.el('circle', { cx: x, cy: y, r: 4, style: 'fill:#d0632c' }); if (lab) tx(x + 6, y - 6, lab, 8, 'start', 'var(--text)', 700); };
    const q = () => tx(170, 85, '?', 16, 'middle', 'var(--text)', 700);
    if (Mo === 'motor') {
      axes(); const X = w => x0 + w / 720 * W, Y = v => y0 - v / 600 * H;
      if (!st.hide) [0, 180, 360, 540, 720].forEach(w => tx(X(w), y0 + 11, N(w, 0) + '°', 7)); [0, 200, 400, 600].forEach(v => tx(x0 - 4, Y(v) + 3, N(v, 0), 7, 'end')); tx(x0 - 4, y0 - H - 4, 'cm³', 7, 'end');
      const cols = ['#2f6fae', '#8a8f96', '#d0632c', '#6b6b6b'];
      for (let k = 0; k < 4; k++) { s.el('rect', { x: X(k * 180), y: y0 - H, width: W / 4, height: H, style: `fill:${cols[k]};opacity:0.08` }); if (!st.hide) tx(X(k * 180 + 90), y0 - H + 10, N(k + 1, 0) + '.', 8, 'middle', cols[k], 700); }
      if (st.hide) { q(); return; }
      const pts = []; for (let w = 0; w <= 720; w += 10) pts.push(X(w) + ',' + Y(vol(w))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      dot(X(st.w), Y(vol(st.w)), N(Math.round(vol(st.w)), 0));
    } else if (Mo === 'ntc') {
      axes(); const X = t => x0 + t / 100 * W, Y = r => y0 - r / 35 * H;
      [0, 20, 40, 60, 80, 100].forEach(t => tx(X(t), y0 + 11, N(t, 0) + ' °C', 7)); [0, 10, 20, 30].forEach(r => tx(x0 - 4, Y(r) + 3, N(r, 0), 7, 'end')); tx(x0 - 4, y0 - H - 4, 'kΩ', 7, 'end');
      if (st.hide) { q(); return; }
      const pts = []; for (let t = 0; t <= 100; t += 2) pts.push(X(t) + ',' + Y(ntcR(t))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      dot(X(st.T), Y(ntcR(st.T)), f1(ntcR(st.T)) + ' kΩ');
    } else if (Mo === 'feder') {
      axes(); const X = f => x0 + f / 4 * W, Y = sc => y0 - sc / 40 * H;
      [0, 1, 2, 3, 4].forEach(f => tx(X(f), y0 + 11, N(f, 0) + ' N', 7)); [0, 10, 20, 30, 40].forEach(c => tx(x0 - 4, Y(c) + 3, N(c, 0) + ' cm', 7, 'end'));
      if (st.hide) { q(); return; }
      [['einzeln', '#8a8f96'], ['reihe', '#d0632c'], ['parallel', '#2f6fae']].forEach(([a, c]) => { const fm = Math.min(4, 0.4 * DF[a]); s.el('polyline', { points: `${X(0)},${Y(0)} ${X(fm)},${Y(fm / DF[a] * 100)}`, style: `fill:none;stroke:${c};stroke-width:${a === st.art ? 2.4 : 1};opacity:${a === st.art ? 1 : 0.5}` }); });
      dot(X(st.F), Y(st.F / DF[st.art] * 100), f1(st.F / DF[st.art] * 100) + ' cm');
    } else {
      axes(); const X = h => x0 + h / 1000 * W, Y = e => y0 - e / 2500 * H;
      [0, 250, 500, 750, 1000].forEach(h => tx(X(h), y0 + 11, N(h, 0) + ' m', 7)); [0, 1000, 2000].forEach(e => tx(x0 - 4, Y(e) + 3, N(e, 0), 7, 'end')); tx(x0 - 4, y0 - H - 4, 'kJ', 7, 'end');
      line(x0, Y(1000), x0 + W, Y(1000), 'stroke:#a0522d;stroke-dasharray:4 3'); tx(x0 + W, Y(1000) - 4, T(L3('1 Riegel', '1 根巧克力棒', '1 bar')), 7, 'end', '#a0522d', 600);
      if (st.hide) { q(); return; }
      s.el('polyline', { points: `${X(0)},${Y(0)} ${X(1000)},${Y(foodKJ(st.mk, 1000))}`, style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      dot(X(st.h), Y(foodKJ(st.mk, st.h)), N(Math.round(foodKJ(st.mk, st.h)), 0) + ' kJ');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'w', 'T', 'art', 'F', 'h', 'mk'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { motor: [V3(0.25, 0.25, 0.45), V3(0, 0.13, 0)], ntc: [V3(0.15, 0.3, 0.4), V3(0, 0.03, 0)], feder: [V3(0.2, 0.3, 0.62), V3(0, 0.22, 0)], essen: [V3(0.5, 0.35, 0.55), V3(0, 0.13, -0.1)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.motor[0], target: CAM.motor[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.015, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const rod = (p, q, r, color) => { const d = q.clone().sub(p), L = d.length(); if (L < 1e-6) return; const m = add(new THREE.CylinderGeometry(r, r, L, 10), mat(color, { metalness: 0.4 })); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  const spring = (top, len, r, color) => { const pts = []; const turns = 12; for (let i = 0; i <= turns * 24; i++) { const t = i / (turns * 24), a = t * turns * Math.PI * 2; pts.push(V3(top.x + r * Math.cos(a), top.y - t * len, top.z + r * Math.sin(a))); } add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 24, 0.0012, 6), mat(color, { metalness: 0.6, roughness: 0.3 })); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.w, st.T, st.art, st.F, st.h, st.mk, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'motor') {
      const r = 0.03, l = 0.08, th = st.w * RAD, crank = V3(0, 0.05, 0), pin = V3(r * Math.sin(th), 0.05 + r * Math.cos(th), 0);
      const py = 0.05 + r * Math.cos(th) + Math.sqrt(l * l - r * r * Math.sin(th) ** 2), Rc = 0.032, top = 0.05 + r + l + 0.03;
      add(new THREE.CylinderGeometry(Rc + 0.004, Rc + 0.004, top - 0.09, 32, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xc0c5cc, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }), 0, 0.09 + (top - 0.09) / 2, 0);
      add(new THREE.CylinderGeometry(Rc + 0.006, Rc + 0.006, 0.008, 32), mat(0x777b80, { metalness: 0.5 }), 0, top + 0.004, 0);
      const k = takt(st.w), gas = [0x9cc9ea, 0xc8d6e0, 0xffa040, 0x777777][k];
      if (!st.hide) add(new THREE.CylinderGeometry(Rc, Rc, top - py - 0.012, 32), mat(gas, { transparent: true, opacity: 0.5, depthWrite: false }), 0, (top + py + 0.012) / 2, 0);
      add(new THREE.CylinderGeometry(Rc, Rc, 0.024, 32), mat(0xb0b4ba, { metalness: 0.6, roughness: 0.3 }), 0, py, 0);
      rod(pin, V3(0, py, 0), 0.004, 0x666a70); add(new THREE.CylinderGeometry(r + 0.006, r + 0.006, 0.01, 24), mat(0x555a60, { metalness: 0.5 }), 0, 0.05, 0.012).rotation.x = Math.PI / 2; rod(crank.clone().add(V3(0, 0, 0.018)), pin.clone().add(V3(0, 0, 0.018)), 0.004, 0x444444);
      [[-0.016, k === 0], [0.016, k === 3]].forEach(([x, open]) => { const vy = top - (open && !st.hide ? 0.012 : 0.002); rod(V3(x, vy, 0), V3(x, vy + 0.04, 0), 0.0018, 0x333333); add(new THREE.CylinderGeometry(0.008, 0.008, 0.003, 16), mat(0x333333), x, vy, 0); });
      add(new THREE.CylinderGeometry(0.003, 0.003, 0.02, 8), mat(0xdddddd), 0, top + 0.012, 0);
      if (st.w % 720 === 360 && !st.hide) add(new THREE.SphereGeometry(0.008, 12, 8), mat(0xfff0a0, { emissive: 0xffd040, emissiveIntensity: 1 }), 0, top - 0.006, 0);
      label(0, V3(-0.05, top + 0.03, 0), T(L3('Einlass', '进气', 'inlet'))); label(1, V3(0.05, top + 0.03, 0), T(L3('Auslass', '排气', 'outlet')));
      if (!st.hide) label(2, V3(0.06, py, 0), T(STR.TK[k]));
    } else if (Mo === 'ntc') {
      add(new THREE.BoxGeometry(0.05, 0.03, 0.025), mat(0x2f6fae), -0.09, 0.015, 0); label(0, V3(-0.09, 0.035, 0), '9 V');
      const R = st.hide ? 12 : ntcR(st.T), al = !st.hide && ntcI(st.T) >= 2;
      add(new THREE.SphereGeometry(0.008, 16, 12), mat(0x222222), 0.02, 0.02, 0.04); label(1, V3(0.02, 0.035, 0.04), T(L3('Heißleiter', '热敏电阻', 'thermistor')) + ' · ' + N(st.T, 0) + ' °C');
      const hot = Math.min(1, st.T / 100); add(new THREE.ConeGeometry(0.018, 0.04 * (0.3 + hot), 16), mat(0xff7a20, { emissive: 0xff5010, emissiveIntensity: 0.6 * hot, transparent: true, opacity: 0.5 + 0.4 * hot }), 0.02, 0.0, 0.04).position.y = 0.02 * (0.3 + hot) - 0.005;
      add(new THREE.BoxGeometry(0.03, 0.01, 0.01), mat(0xc8a060), 0.08, 0.01, 0); label(2, V3(0.08, 0.025, 0), '1 kΩ');
      const bell = add(new THREE.CylinderGeometry(0.02, 0.025, 0.02, 24), mat(al ? 0xe03030 : 0x888888, { emissive: al ? 0xff2020 : 0x000000, emissiveIntensity: al ? 0.8 : 0 }), 0.03, 0.01, -0.05);
      label(3, V3(0.03, 0.035, -0.05), st.hide ? '?' : T(al ? STR.alarm : STR.ruhe));
      [[V3(-0.065, 0.02, 0), V3(0.02, 0.02, 0.04)], [V3(0.02, 0.02, 0.04), V3(0.065, 0.01, 0)], [V3(0.095, 0.01, 0), V3(0.03, 0.01, -0.05)], [V3(0.03, 0.01, -0.05), V3(-0.09, 0.02, -0.0125)]].forEach(([p, q]) => rod(p, q, 0.0012, 0xb87333));
    } else if (Mo === 'feder') {
      const D = DF[st.art], s = st.hide ? 0.1 : st.F / D, sc = 0.5, L0 = 0.04, topY = 0.36;
      add(new THREE.BoxGeometry(0.16, 0.01, 0.04), mat(0x8a6a4a), 0, topY + 0.005, 0);
      add(new THREE.CylinderGeometry(0.005, 0.005, topY, 12), mat(0x777b80, { metalness: 0.5 }), -0.075, topY / 2, 0); add(new THREE.BoxGeometry(0.06, 0.008, 0.06), mat(0x555a60), -0.075, 0.004, 0);
      const mass = (y) => { add(new THREE.CylinderGeometry(0.018, 0.018, 0.012 + st.F * 0.006, 20), mat(0x7a7f86, { metalness: 0.6 }), 0, y - (0.012 + st.F * 0.006) / 2, 0); };
      if (st.art === 'einzeln') { const len = L0 + s * sc; spring(V3(0, topY, 0), len, 0.008, 0xb0b4ba); mass(topY - len); label(0, V3(0.04, topY - len, 0), st.hide ? '' : f1(s * 100) + ' cm'); }
      else if (st.art === 'reihe') { const len = L0 + s / 2 * sc; spring(V3(0, topY, 0), len, 0.008, 0xd0632c); add(new THREE.SphereGeometry(0.004, 10, 8), mat(0x333333), 0, topY - len, 0); spring(V3(0, topY - len, 0), len, 0.008, 0xd0632c); mass(topY - 2 * len); label(0, V3(0.04, topY - 2 * len, 0), st.hide ? '' : f1(s * 100) + ' cm'); }
      else { const len = L0 + s * sc; spring(V3(-0.015, topY, 0), len, 0.007, 0x2f6fae); spring(V3(0.015, topY, 0), len, 0.007, 0x2f6fae); rod(V3(-0.02, topY - len, 0), V3(0.02, topY - len, 0), 0.002, 0x333333); mass(topY - len); label(0, V3(0.045, topY - len, 0), st.hide ? '' : f1(s * 100) + ' cm'); }
      label(1, V3(-0.07, topY + 0.02, 0), 'F = ' + f1(st.F) + ' N');
    } else {
      const H = 0.3, steps = 20, frac = st.h / 1000, hs = H / steps, ds = 0.012, k = Math.round(frac * steps);
      for (let i = 0; i < steps; i++) add(new THREE.BoxGeometry(0.1, (i + 1) * hs, ds), mat(i < k ? 0xd9b38c : 0xcfcac0), 0, (i + 1) * hs / 2, -i * ds);
      const y = k * hs, z = -(k - 1) * ds; add(new THREE.CylinderGeometry(0.008, 0.008, 0.03, 12), mat(0x2f6fae), 0, y + 0.015, Math.min(0.012, z)); add(new THREE.SphereGeometry(0.008, 12, 10), mat(0xe8b89a), 0, y + 0.037, Math.min(0.012, z));
      add(new THREE.BoxGeometry(0.06, 0.01, 0.025), mat(0x5a3a1a), 0.15, 0.005, 0.05); label(0, V3(0.15, 0.02, 0.05), T(L3('Riegel: 1000 kJ', '巧克力棒：1000 kJ', 'bar: 1000 kJ')));
      label(1, V3(-0.08, y + 0.02, Math.min(0.012, z)), N(st.h, 0) + ' m');
      if (!st.hide) label(2, V3(0.06, y + 0.06, Math.min(0.012, z)), N(Math.round(foodKJ(st.mk, st.h)), 0) + ' kJ');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag4_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
