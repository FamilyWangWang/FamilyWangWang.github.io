/* Alltag 9 (Kl. 7–10): Gitarrensaite, Hebel im Körper, Wasserturm, Kühlschrank.
   mode 'saite': open A string 65 cm at 110 Hz; fretted length L 30–65 cm step 0.5; f = 110 · 65 / L.
   mode 'arm': forearm lever, load at 32 cm from the elbow; load m 1–10 kg, biceps attachment d 3–6 cm; F = m · 9.81 · 32 / d.
   mode 'turm': water tower level h 20–50 m, floor k 0–10 (3 m per floor); p = (h − 3k) · 0.0981 bar.
   mode 'kuehl': drinks m 0.5–6 kg cooled 25 → 5 °C (Q = m · 4.19 · 20 kJ); efficiency eps 2/3/4; W = Q / eps; back releases Q + W.
   apply(cfg) keys: mode, L, m, d, h, k, mk, eps, hide, reset, locked
   seen: 'sa:<L>' · 'ar:<m>:<d>' · 'tu:<h>:<k>' · 'ku:<eps>:<mk>'
   Registers window.Sims.alltag9_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const fSaite = L => 110 * 65 / L;
export const fMuskel = (m, d) => m * 9.81 * 32 / d;
export const pBar = (h, k) => (h - 3 * k) * 0.0981;
export const qKuehl = mk => mk * 4.19 * 20;
const STR = {
  L: L3('Schwingende Saitenlänge', '振动弦长', 'Vibrating string length'),
  m: L3('Last in der Hand', '手中的负载', 'Load in the hand'), d: L3('Ansatz des Bizeps am Unterarm', '肱二头肌在前臂上的附着点', 'Biceps attachment on the forearm'),
  h: L3('Wasserspiegel im Turm', '水塔水位', 'Water level in the tower'), k: L3('Stockwerk', '楼层', 'Floor'),
  mk: L3('Getränke', '饮料', 'Drinks'), eps: L3('Leistungszahl des Kühlschranks', '冰箱的性能系数', 'Coefficient of performance of the fridge'),
  roS: L3('f = 110 Hz · 65 cm : {L} cm = {f} Hz', 'f = 110 Hz · 65 cm ÷ {L} cm = {f} Hz', 'f = 110 Hz · 65 cm ÷ {L} cm = {f} Hz'),
  roA: L3('Gewicht der Last {g} N · Muskelkraft {f} N ({x}-fach)', '负载重力 {g} N · 肌肉力 {f} N（{x} 倍）', 'weight of the load {g} N · muscle force {f} N ({x} times)'),
  roT: L3('Höhe des Wasserhahns {z} m · Druck {p} bar', '水龙头高度 {z} m · 压强 {p} bar', 'height of the tap {z} m · pressure {p} bar'), kein: L3('kein Wasser – der Hahn liegt höher als der Wasserspiegel', '没有水——水龙头高于水位', 'no water – the tap is higher than the water level'),
  roK: L3('entzogene Wärme {q} kJ · Strom {w} kJ = {kwh} kWh · hinten abgegeben {b} kJ', '吸收的热量 {q} kJ · 用电 {w} kJ = {kwh} kWh · 背面放出 {b} kJ', 'heat removed {q} kJ · electricity {w} kJ = {kwh} kWh · released at the back {b} kJ'),
  tS: L3('Die Gitarrensaite', '吉他弦', 'The guitar string'), tA: L3('Der Unterarm als Hebel', '前臂是杠杆', 'The forearm as a lever'), tT: L3('Wasserturm und Wasserdruck', '水塔与水压', 'Water tower and water pressure'), tK: L3('Energiebilanz des Kühlschranks', '冰箱的能量平衡', 'Energy balance of the fridge'),
  innen: L3('innen', '内部', 'inside'), hinten: L3('hinten', '背面', 'back'), strom: L3('Strom', '电能', 'electricity'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'saite', L: 65, m: 1, d: 4, h: 20, k: 0, mk: 0.5, eps: 2, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = +v; }) });
    ctl.L = sl('L', 30, 65, 0.5, v => N(v, 1) + ' cm');
    ctl.m = sl('m', 1, 10, 0.5, v => N(v, 1) + ' kg'); ctl.d = sl('d', 3, 6, 0.5, v => N(v, 1) + ' cm');
    ctl.h = sl('h', 20, 50, 1, v => N(v, 0) + ' m'); ctl.k = sl('k', 0, 10, 1, v => N(v, 0));
    ctl.mk = sl('mk', 0.5, 6, 0.5, v => N(v, 1) + ' kg'); ctl.eps = sg('eps', [2, 3, 4], o => 'ε = ' + N(o, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ saite: ['L'], arm: ['m', 'd'], turm: ['h', 'k'], kuehl: ['mk', 'eps'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'saite') { see(`sa:${st.L}`); ro = T(STR.roS).replace('{L}', N(st.L, 1)).replace('{f}', N(fSaite(st.L), 1)); }
    else if (Mo === 'arm') { see(`ar:${st.m}:${st.d}`); ro = T(STR.roA).replace('{g}', N(st.m * 9.81, 1)).replace('{f}', N(fMuskel(st.m, st.d), 1)).replace('{x}', N(32 / st.d, 1)); }
    else if (Mo === 'turm') { see(`tu:${st.h}:${st.k}`); const p = pBar(st.h, st.k); ro = p > 0 ? T(STR.roT).replace('{z}', N(3 * st.k, 0)).replace('{p}', N(p, 2)) : T(STR.kein); }
    else { see(`ku:${st.eps}:${st.mk}`); const q = qKuehl(st.mk), w = q / st.eps; ro = T(STR.roK).replace('{q}', N(q, 1)).replace('{w}', N(w, 1)).replace('{kwh}', N(w / 3600, 3)).replace('{b}', N(q + w, 1)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = (xs, ys, xl, yl) => { line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)'); xs.forEach(([v, x]) => tx(x, 155, v, 7)); ys.forEach(([v, y]) => tx(36, y + 3, v, 7, 'end')); tx(310, 165, xl, 7, 'end'); tx(44, 24, yl, 7, 'start'); };
    const mark = (X, Y) => s.el('circle', { cx: X, cy: Y, r: 3.5, style: 'fill:var(--text)' });
    tx(170, 13, T(STR[{ saite: 'tS', arm: 'tA', turm: 'tT', kuehl: 'tK' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'saite') {
      const X = L => 40 + (L - 30) / 35 * 270, Y = f => 145 - (f - 100) / 150 * 115;
      axes([30, 40, 50, 60, 65].map(L => [N(L, 0), X(L)]), [100, 150, 200, 250].map(f => [N(f, 0), Y(f)]), 'cm', 'Hz');
      [165, 220].forEach(f => { line(40, Y(f), 310, Y(f), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(306, Y(f) - 3, N(f, 0) + ' Hz', 7, 'end', '#d0632c', 600); });
      if (st.hide) { tx(X(st.L), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let L = 30; L <= 65; L += 0.5) d += (L === 30 ? 'M' : 'L') + X(L) + ',' + Y(fSaite(L)); s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' });
      mark(X(st.L), Y(fSaite(st.L)));
    } else if (Mo === 'arm') {
      const X = m => 40 + m / 10 * 270, Y = F => 145 - F / 1000 * 115;
      axes([0, 2, 4, 6, 8, 10].map(m => [N(m, 0), X(m)]), [0, 250, 500, 750, 1000].map(F => [N(F, 0), Y(F)]), 'kg', 'N');
      if (st.hide) { tx(X(st.m), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(0), X(Math.min(10, 1000 / fMuskel(1, st.d))), Y(Math.min(1000, fMuskel(10, st.d))), 'stroke:#d0632c;stroke-width:1.8');
      line(X(0), Y(0), X(10), Y(98.1), 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 2');
      mark(X(st.m), Y(Math.min(1000, fMuskel(st.m, st.d))));
    } else if (Mo === 'turm') {
      const Y = z => 145 - z / 50 * 115;
      s.el('rect', { x: 50, y: Y(st.h), width: 30, height: 4, style: 'fill:#4aa3d8' }); line(65, Y(st.h - 5), 65, 145, 'stroke:var(--muted);stroke-width:4');
      line(80, Y(st.h) + 2, 300, Y(st.h) + 2, 'stroke:#4aa3d8;stroke-dasharray:3 2');
      line(65, 145, 200, 145, 'stroke:#4aa3d8;stroke-width:2'); s.el('rect', { x: 200, y: Y(33), width: 50, height: 145 - Y(33), style: 'fill:none;stroke:var(--muted)' });
      for (let k = 0; k <= 10; k++) line(200, Y(3 * k), 250, Y(3 * k), 'stroke:var(--muted);stroke-width:0.5');
      s.el('circle', { cx: 255, cy: Y(3 * st.k), r: 3, style: 'fill:#d0632c' });
      [0, 10, 20, 30, 40, 50].forEach(z => tx(36, Y(z) + 3, N(z, 0) + ' m', 7, 'end'));
      if (!st.hide) { const p = pBar(st.h, st.k); tx(262, Y(3 * st.k) + 3, p > 0 ? N(p, 2) + ' bar' : '0', 7.5, 'start', 'var(--text)', 600); }
      else tx(280, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else {
      const q = qKuehl(st.mk), w = q / st.eps, Y = v => 145 - v / 900 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); [0, 300, 600, 900].forEach(v => tx(36, Y(v) + 3, N(v, 0), 7, 'end')); tx(44, 24, 'kJ', 7, 'start');
      const bars = [[T(STR.innen), q, '#4aa3d8', 90], [T(STR.strom), w, '#e8c040', 170], [T(STR.hinten), q + w, '#d0632c', 250]];
      bars.forEach(([lab, v, c, x]) => { s.el('rect', { x: x - 22, y: st.hide ? 140 : Y(v), width: 44, height: st.hide ? 5 : 145 - Y(v), style: `fill:${c}` }); tx(x, 158, lab, 7.5, 'middle', 'var(--text)', 600); if (!st.hide) tx(x, Y(v) - 4, N(v, 0) + ' kJ', 7.5, 'middle', 'var(--text)', 600); });
      if (st.hide) tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'L', 'm', 'd', 'h', 'k', 'mk', 'eps'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { saite: [V3(0.0, 0.22, 0.42), V3(0, 0.02, 0)], arm: [V3(0.05, 0.14, 0.4), V3(0.08, 0.05, 0)], turm: [V3(0.3, 0.22, 0.5), V3(0.05, 0.1, 0)], kuehl: [V3(0.22, 0.16, 0.34), V3(0, 0.08, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.saite[0], target: CAM.saite[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const rod = (a, b, r, m) => { const d = b.clone().sub(a), o = add(new THREE.CylinderGeometry(r, r, d.length(), 12), m); o.position.copy(a.clone().add(b).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.L, st.m, st.d, st.h, st.k, st.mk, st.eps, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'saite') {
      const s = 0.005; /* 0.5 cm per mm */ const x0 = -0.17, x1 = x0 + 65 * s;
      add(new THREE.BoxGeometry(65 * s + 0.04, 0.008, 0.035), mat(0x6a4426), x0 + 32.5 * s, 0, 0);
      for (let i = 1; i <= 12; i++) { const L = 65 / Math.pow(2, i / 12); add(new THREE.BoxGeometry(0.0015, 0.004, 0.035), mat(0xd0d0d0, { metalness: 0.8 }), x1 - L * s, 0.006, 0); }
      rod(V3(x0, 0.009, 0), V3(x1, 0.009, 0), 0.0008, mat(0xd8d0b0, { metalness: 0.8 }));
      const xf = x1 - st.L * s; add(new THREE.SphereGeometry(0.006, 14, 10), mat(0xe8b89a), xf, 0.014, 0.004);
      const amp = 0.004; const pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push(V3(xf + u * (x1 - xf), 0.009 + amp * Math.sin(Math.PI * u), 0)); }
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0009, 6), mat(0x2f6fae, { transparent: true, opacity: 0.6 }));
      label(0, V3((xf + x1) / 2, 0.03, 0), N(st.L, 1) + ' cm');
      if (!st.hide) label(1, V3((xf + x1) / 2, 0.05, 0), N(fSaite(st.L), 1) + ' Hz');
    } else if (Mo === 'arm') {
      const sc = 0.006, elbow = V3(0, 0.05, 0), hand = V3(32 * sc, 0.05, 0), ins = V3(st.d * sc, 0.05, 0), sh = V3(0.0, 0.05 + 0.18, 0);
      const skin = mat(0xe8b89a), bone = mat(0xf0ead8);
      rod(elbow, hand, 0.012, skin); rod(elbow, sh, 0.014, skin);
      add(new THREE.SphereGeometry(0.016, 16, 12), bone, elbow.x, elbow.y, elbow.z);
      rod(ins.clone().add(V3(0, 0.012, 0)), sh.clone().add(V3(0.015, -0.03, 0.0)), 0.007, mat(0xc04040));
      const g = Math.cbrt(st.m) * 0.012; add(new THREE.SphereGeometry(g, 18, 12), mat(0x30343a, { metalness: 0.6 }), hand.x, hand.y - 0.012 - g, 0);
      label(0, V3(hand.x, hand.y - 0.02 - 2 * g, 0), N(st.m, 1) + ' kg');
      label(1, V3(ins.x, 0.035, 0.02), N(st.d, 1) + ' cm');
      if (!st.hide) label(2, V3(0.02, 0.17, 0), N(fMuskel(st.m, st.d), 0) + ' N');
    } else if (Mo === 'turm') {
      const sc = 0.005;
      rod(V3(-0.1, 0, 0), V3(-0.1, (st.h - 4) * sc, 0), 0.008, mat(0xa8a49c));
      add(new THREE.CylinderGeometry(0.035, 0.03, 0.03, 24), mat(0xd8d4cc), -0.1, (st.h - 2) * sc, 0);
      add(new THREE.CylinderGeometry(0.033, 0.033, 0.004, 24), mat(0x4aa3d8, { transparent: true, opacity: 0.8 }), -0.1, st.h * sc - 0.002, 0);
      add(new THREE.BoxGeometry(0.08, 33 * sc, 0.06), mat(0xe8e0d0, { transparent: true, opacity: 0.45 }), 0.12, 33 * sc / 2, 0);
      for (let k = 0; k <= 10; k++) add(new THREE.BoxGeometry(0.082, 0.001, 0.062), mat(0x9a9488), 0.12, 3 * k * sc, 0);
      rod(V3(-0.1, 0.002, 0.02), V3(0.12, 0.002, 0.02), 0.002, mat(0x4aa3d8)); rod(V3(0.09, 0.002, 0.02), V3(0.09, 3 * st.k * sc + 0.006, 0.02), 0.002, mat(0x4aa3d8));
      add(new THREE.SphereGeometry(0.005, 12, 8), mat(0xd0632c), 0.09, 3 * st.k * sc + 0.006, 0.02);
      add(new THREE.PlaneGeometry(0.4, 0.002), new THREE.MeshBasicMaterial({ color: 0x4aa3d8, transparent: true, opacity: 0.6 }), 0.05, st.h * sc, 0.032);
      label(0, V3(-0.1, st.h * sc + 0.02, 0), N(st.h, 0) + ' m');
      if (!st.hide) { const p = pBar(st.h, st.k); label(1, V3(0.09, 3 * st.k * sc + 0.02, 0.03), p > 0 ? N(p, 2) + ' bar' : '0 bar'); }
    } else {
      add(new THREE.BoxGeometry(0.1, 0.16, 0.08), mat(0xf4f4f4), 0, 0.08, 0);
      const door = add(new THREE.BoxGeometry(0.1, 0.16, 0.006), mat(0xe8e8ea), 0.05, 0.08, 0.06); door.rotation.y = -1.2; door.position.set(0.075, 0.08, 0.075);
      add(new THREE.BoxGeometry(0.09, 0.15, 0.002), mat(0x9fd0e8, { transparent: true, opacity: 0.35 }), 0, 0.08, 0.04);
      const nb = Math.round(st.mk / 0.5); for (let i = 0; i < nb; i++) add(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 14), mat([0x3f9a3c, 0xd0632c, 0x2f6fae][i % 3], { transparent: true, opacity: 0.85 }), -0.035 + (i % 4) * 0.022, 0.025 + Math.floor(i / 4) * 0.05, 0.015);
      for (let i = 0; i < 6; i++) add(new THREE.CylinderGeometry(0.002, 0.002, 0.12, 8), mat(0x30343a, { metalness: 0.6 }), -0.04 + i * 0.016, 0.08, -0.045);
      label(0, V3(0, 0.18, 0), 'ε = ' + N(st.eps, 0));
      if (!st.hide) label(1, V3(0, 0.12, -0.06), N(qKuehl(st.mk) * (1 + 1 / st.eps), 0) + ' kJ');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag9_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
