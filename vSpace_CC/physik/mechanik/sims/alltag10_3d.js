/* Alltag 10 (Kl. 7–10): Treibhauseffekt, Resonanzkörper, Röntgenbild, Strohhalm und Luftdruck.
   mode 'treib': share a of heat radiation absorbed by the atmosphere 0–100 % (5); one-layer model T = 255 K · (2/(2 − a))^¼.
   mode 'reso': tuning fork f 440/512 Hz on a box with air column L 10–30 cm (1); best L = 340/(4f) m; loudness 10 + 90·R, ring time 60/(1 + 5R) s.
   mode 'roent': tissue thickness T 2–12 cm (1), bone b 0–4 cm (0.5); half-value thickness tissue 3 cm, bone 1 cm (model).
   mode 'saug': pressure drop dp 0–1010 hPa (10), height h 0.5–12 m (0.5); water rises to dp·100/9810 m.
   apply(cfg) keys: mode, a, f, L, T, b, dp, h, hide, reset, locked
   seen: 'tr:<a>' · 'rs:<f>:<L>' · 'ro:<T>:<b>' · 'sa:<dp>:<h>'
   Registers window.Sims.alltag10_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const tC = a => 255 * Math.pow(2 / (2 - a / 100), 0.25) - 273.15;
export const resR = (f, L) => { const L0 = 34000 / (4 * f); return 1 / (1 + (L - L0) * (L - L0)); };
export const durch = (T_, b) => [Math.pow(0.5, T_ / 3), Math.pow(0.5, (T_ - b) / 3 + b)];
export const hMax = dp => dp * 100 / 9810;
const STR = {
  a: L3('Von der Atmosphäre aufgenommene Wärmestrahlung', '大气吸收的热辐射比例', 'Share of heat radiation absorbed by the atmosphere'),
  f: L3('Stimmgabel', '音叉', 'Tuning fork'), L: L3('Länge der Luftsäule im Kasten', '箱内空气柱长度', 'Length of the air column in the box'),
  T: L3('Dicke des Körperteils', '身体部位的厚度', 'Thickness of the body part'), b: L3('Dicke des Knochens', '骨头的厚度', 'Thickness of the bone'),
  dp: L3('Unterdruck im Mund bzw. in der Pumpe', '嘴里或泵中的负压', 'Pressure drop in the mouth or pump'), h: L3('Höhe über dem Wasserspiegel', '高出水面的高度', 'Height above the water surface'),
  roT: L3('mittlere Temperatur am Boden {t} °C', '地面平均温度 {t} °C', 'mean ground temperature {t} °C'),
  roR: L3('Lautstärke {l} % · Nachklingen {z} s', '响度 {l} % · 余音 {z} s', 'loudness {l} % · ringing time {z} s'),
  roX: L3('durch Gewebe: {g} % · durch Knochen: {k} % · Kontrast {c} : 1', '穿过软组织：{g} % · 穿过骨头：{k} % · 对比度 {c} : 1', 'through tissue: {g} % · through bone: {k} % · contrast {c} : 1'),
  roS: L3('Das Wasser steigt bis {x} m · {r}', '水升到 {x} m · {r}', 'The water rises to {x} m · {r}'), ja: L3('es kommt oben an', '能到达顶端', 'it reaches the top'), nein: L3('es kommt oben nicht an', '到不了顶端', 'it does not reach the top'),
  tT: L3('Strahlungsbilanz der Erde (einfaches Modell)', '地球辐射平衡（简单模型）', 'Earth’s radiation balance (simple model)'), tR: L3('Resonanzkasten der Stimmgabel', '音叉的共鸣箱', 'Resonance box of the tuning fork'), tX: L3('Wie viel Röntgenstrahlung kommt durch?', '有多少 X 射线能穿过？', 'How much X-radiation gets through?'), tS: L3('Luftdruck drückt das Wasser hoch', '大气压把水压上去', 'Air pressure pushes the water up'),
  gew: L3('Gewebe', '软组织', 'tissue'), kno: L3('Knochen', '骨头', 'bone'), sonne: L3('Sonnenlicht', '阳光', 'sunlight'), waerm: L3('Wärmestrahlung', '热辐射', 'heat radiation'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'treib', a: 0, f: 440, L: 10, T: 8, b: 0, dp: 0, h: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = +v; }) });
    ctl.a = sl('a', 0, 100, 5, v => N(v, 0) + ' %');
    ctl.f = sg('f', [440, 512], o => N(o, 0) + ' Hz'); ctl.L = sl('L', 10, 30, 1, v => N(v, 0) + ' cm');
    ctl.T = sl('T', 2, 12, 1, v => N(v, 0) + ' cm'); ctl.b = sl('b', 0, 4, 0.5, v => N(v, 1) + ' cm');
    ctl.dp = sl('dp', 0, 1010, 10, v => N(v, 0) + ' hPa'); ctl.h = sl('h', 0.5, 12, 0.5, v => N(v, 1) + ' m');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ treib: ['a'], reso: ['f', 'L'], roent: ['T', 'b'], saug: ['dp', 'h'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'treib') { see(`tr:${st.a}`); ro = T(STR.roT).replace('{t}', N(tC(st.a), 1)); }
    else if (Mo === 'reso') { see(`rs:${st.f}:${st.L}`); const R = resR(st.f, st.L); ro = T(STR.roR).replace('{l}', N(10 + 90 * R, 0)).replace('{z}', N(60 / (1 + 5 * R), 0)); }
    else if (Mo === 'roent') { see(`ro:${st.T}:${st.b}`); const [g, k] = durch(st.T, st.b); ro = T(STR.roX).replace('{g}', N(g * 100, 1)).replace('{k}', N(k * 100, 1)).replace('{c}', N(g / k, 2)); }
    else { see(`sa:${st.dp}:${st.h}`); const x = hMax(st.dp); ro = T(STR.roS).replace('{x}', N(Math.min(x, st.h), 2)).replace('{r}', T(x >= st.h ? STR.ja : STR.nein)); }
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
    tx(170, 13, T(STR[{ treib: 'tT', reso: 'tR', roent: 'tX', saug: 'tS' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'treib') {
      const X = a => 40 + a / 100 * 270, Y = t => 145 - (t + 20) / 60 * 115;
      axes([0, 25, 50, 75, 100].map(a => [N(a, 0) + ' %', X(a)]), [-20, 0, 20, 40].map(t => [N(t, 0) + ' °C', Y(t)]), '', '');
      line(40, Y(0), 310, Y(0), 'stroke:var(--muted);stroke-dasharray:2 2'); line(40, Y(20), 310, Y(20), 'stroke:#d0632c;stroke-dasharray:3 2');
      if (st.hide) { tx(X(st.a), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let a = 0; a <= 100; a += 2) d += (a ? 'L' : 'M') + X(a) + ',' + Y(tC(a)); s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' }); mark(X(st.a), Y(tC(st.a)));
    } else if (Mo === 'reso') {
      const X = L => 40 + (L - 10) / 20 * 270, Y = l => 145 - l / 100 * 115;
      axes([10, 15, 20, 25, 30].map(L => [N(L, 0), X(L)]), [0, 50, 100].map(l => [N(l, 0) + ' %', Y(l)]), 'cm', '');
      if (st.hide) { tx(X(st.L), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let L = 10; L <= 30; L += 0.25) d += (L === 10 ? 'M' : 'L') + X(L) + ',' + Y(10 + 90 * resR(st.f, L)); s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' }); mark(X(st.L), Y(10 + 90 * resR(st.f, st.L)));
    } else if (Mo === 'roent') {
      const sc = 12, x0 = 60, y0 = 85; s.el('rect', { x: x0, y: y0 - st.T * sc / 2 * 0.8, width: 80, height: st.T * sc * 0.8, rx: 12, style: 'fill:#e8b89a' });
      if (st.b > 0) s.el('rect', { x: x0, y: y0 - st.b * sc / 2 * 0.8, width: 80, height: st.b * sc * 0.8, style: 'fill:#f0ead8;stroke:#c8c0a8' });
      tx(30, y0 + 3, 'X →', 9, 'middle', '#7a4ab8', 700);
      if (st.hide) { tx(250, 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      const [g, k] = durch(st.T, st.b), gr = v => { const c = Math.round(255 * (1 - Math.min(1, v * 4))); return `rgb(${c},${c},${c})`; };
      s.el('rect', { x: 200, y: 30, width: 90, height: 110, style: `fill:${gr(g)}` }); if (st.b > 0) s.el('rect', { x: 200, y: 85 - st.b * sc / 2 * 0.8, width: 90, height: st.b * sc * 0.8, style: `fill:${gr(k)}` });
      tx(245, 155, T(STR.gew) + ' ' + N(g * 100, 1) + ' % · ' + T(STR.kno) + ' ' + N(k * 100, 1) + ' %', 7, 'middle', 'var(--text)', 600);
    } else {
      const Y = z => 145 - z / 12 * 115;
      s.el('rect', { x: 60, y: 145, width: 120, height: 12, style: 'fill:#4aa3d8' });
      line(120, 145, 120, Y(st.h), 'stroke:var(--muted);stroke-width:8'); line(120, 145, 120, Y(st.h), 'stroke:#f4f4f4;stroke-width:5');
      if (!st.hide) line(120, 145, 120, Y(Math.min(st.h, hMax(st.dp))), 'stroke:#4aa3d8;stroke-width:5');
      if (!st.hide) { line(110, Y(10.33), 140, Y(10.33), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(144, Y(10.33) + 3, N(10.33, 2) + ' m', 7, 'start', '#d0632c', 600); }
      [0, 2, 4, 6, 8, 10, 12].forEach(z => tx(36, Y(z) + 3, N(z, 0) + ' m', 7, 'end'));
      tx(250, 80, st.hide ? '?' : N(Math.min(st.h, hMax(st.dp)), 2) + ' m', st.hide ? 16 : 10, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'f', 'L', 'T', 'b', 'dp', 'h'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { treib: [V3(0.0, 0.14, 0.4), V3(0, 0.06, 0)], reso: [V3(0.16, 0.14, 0.3), V3(0, 0.05, 0)], roent: [V3(0.18, 0.12, 0.3), V3(0, 0.05, 0)], saug: [V3(0.2, 0.16, 0.4), V3(0, 0.08, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.treib[0], target: CAM.treib[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const rod = (a, b, r, m) => { const d = b.clone().sub(a), o = add(new THREE.CylinderGeometry(r, r, d.length(), 10), m); o.position.copy(a.clone().add(b).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.a, st.f, st.L, st.T, st.b, st.dp, st.h, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'treib') {
      add(new THREE.BoxGeometry(0.3, 0.01, 0.1), mat(0x6a9a4a), 0, 0.005, 0);
      add(new THREE.BoxGeometry(0.3, 0.004, 0.1), new THREE.MeshBasicMaterial({ color: 0x8ab8e0, transparent: true, opacity: 0.1 + st.a / 100 * 0.5, depthWrite: false }), 0, 0.1, 0);
      rod(V3(-0.1, 0.16, 0), V3(-0.06, 0.01, 0), 0.002, mat(0xf0c030, { emissive: 0xf0c030, emissiveIntensity: 0.5 }));
      rod(V3(0.04, 0.01, 0), V3(0.06, 0.1, 0), 0.002, mat(0xd04040)); rod(V3(0.06, 0.1, 0), V3(0.08, 0.16, 0), 0.002, mat(0xd04040));
      if (st.a > 0) rod(V3(0.06, 0.1, 0), V3(0.1, 0.01, 0), 0.0015 * st.a / 100 + 0.0005, mat(0xd04040));
      label(0, V3(-0.1, 0.17, 0), T(STR.sonne)); label(1, V3(0.09, 0.17, 0), T(STR.waerm)); label(2, V3(-0.12, 0.1, 0), N(st.a, 0) + ' %');
      if (!st.hide) label(3, V3(0, 0.03, 0.05), N(tC(st.a), 1) + ' °C');
    } else if (Mo === 'reso') {
      const sc = 0.004, len = st.L * sc;
      const box = add(new THREE.BoxGeometry(len, 0.03, 0.04), mat(0xc89a60, { transparent: true, opacity: 0.85 }), 0, 0.015, 0); void box;
      add(new THREE.BoxGeometry(0.002, 0.028, 0.038), mat(0x3a2a1a), len / 2 + 0.001, 0.015, 0);
      rod(V3(-len / 4, 0.03, 0), V3(-len / 4, 0.05, 0), 0.0025, mat(0xc0c4c8, { metalness: 0.8 }));
      rod(V3(-len / 4 - 0.005, 0.05, 0), V3(-len / 4 - 0.005, 0.11, 0), 0.002, mat(0xc0c4c8, { metalness: 0.8 })); rod(V3(-len / 4 + 0.005, 0.05, 0), V3(-len / 4 + 0.005, 0.11, 0), 0.002, mat(0xc0c4c8, { metalness: 0.8 }));
      label(0, V3(-len / 4, 0.12, 0), N(st.f, 0) + ' Hz'); label(1, V3(0, 0.04, 0.03), N(st.L, 0) + ' cm');
      if (!st.hide) { const R = resR(st.f, st.L); for (let i = 1; i <= 3; i++) add(new THREE.TorusGeometry(0.01 * i, 0.0008, 6, 30, Math.PI), new THREE.MeshBasicMaterial({ color: 0x2f6fae, transparent: true, opacity: 0.15 + 0.8 * R }), len / 2 + 0.003, 0.015, 0).rotation.y = Math.PI / 2; label(2, V3(len / 2 + 0.04, 0.05, 0), N(10 + 90 * resR(st.f, st.L), 0) + ' %'); }
    } else if (Mo === 'roent') {
      const sc = 0.008, r = st.T * sc / 2;
      const arm = add(new THREE.CylinderGeometry(r, r, 0.12, 32), mat(0xe8b89a, { transparent: true, opacity: 0.45, depthWrite: false })); arm.rotation.z = Math.PI / 2; arm.position.set(0, 0.06, 0);
      if (st.b > 0) { const bo = add(new THREE.CylinderGeometry(st.b * sc / 2, st.b * sc / 2, 0.125, 24), mat(0xf0ead8)); bo.rotation.z = Math.PI / 2; bo.position.set(0, 0.06, 0); }
      add(new THREE.BoxGeometry(0.04, 0.03, 0.03), mat(0x606870, { metalness: 0.5 }), 0, 0.17, 0);
      const [g, k] = durch(st.T, st.b); const shade = v => new THREE.Color().setScalar(Math.max(0.05, 1 - Math.min(1, v * 4)));
      add(new THREE.BoxGeometry(0.14, 0.002, 0.08), new THREE.MeshBasicMaterial({ color: st.hide ? 0x808080 : shade(g) }), 0, 0.002, 0);
      if (st.b > 0 && !st.hide) add(new THREE.BoxGeometry(0.14, 0.003, st.b * sc), new THREE.MeshBasicMaterial({ color: shade(k) }), 0, 0.003, 0);
      label(0, V3(0.035, 0.165, 0), 'X'); label(1, V3(0.07, 0.06 + r, 0), N(st.T, 0) + ' cm'); if (st.b > 0) label(2, V3(-0.07, 0.06, 0), N(st.b, 1) + ' cm');
    } else {
      const sc = 0.012;
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 32), mat(0x4aa3d8, { transparent: true, opacity: 0.7 }), 0, 0.01, 0);
      add(new THREE.CylinderGeometry(0.004, 0.004, st.h * sc, 12, 1, true), mat(0xe8eef2, { transparent: true, opacity: 0.35, side: THREE.DoubleSide }), 0, 0.02 + st.h * sc / 2, 0);
      if (!st.hide) { const hw = Math.min(st.h, hMax(st.dp)) * sc; if (hw > 0) add(new THREE.CylinderGeometry(0.0035, 0.0035, hw, 12), mat(0x4aa3d8), 0, 0.02 + hw / 2, 0); }
      if (!st.hide) add(new THREE.PlaneGeometry(0.06, 0.0015), new THREE.MeshBasicMaterial({ color: 0xd0632c }), 0.03, 0.02 + 10.33 * sc, 0);
      label(0, V3(0, 0.02 + st.h * sc + 0.01, 0), N(st.h, 1) + ' m'); if (!st.hide) label(1, V3(0.06, 0.02 + 10.33 * sc, 0), N(10.33, 2) + ' m'); label(2, V3(-0.06, 0.04, 0), N(st.dp, 0) + ' hPa');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag10_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
