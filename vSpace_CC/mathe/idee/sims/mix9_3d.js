/* Daten, Wurzel, Logarithmus (Kl. 8–10): Boxplot der Wurfweiten, Geburtstagsproblem, Sichtweite vom Turm, Papierfalten.
   mode 'box': throws (m) 18, 21, 22, 24, 25, 27, 28, 30, 31, 35 and Lea's throw w (10–60, step 2); quartiles of 11 sorted values = 3rd, 6th, 9th; outlier beyond 1.5 · IQR.
   mode 'geb': n people (2–60); P(at least two share a birthday) = 1 − Π (365 − i)/365.
   mode 'sicht': eye height h (0–500 m, step 10); sight distance d = √(2 R h), R = 6371 km.
   mode 'falt': paper 0.1 mm thick folded n times (0–56): thickness 0.1 mm · 2ⁿ.
   apply(cfg) keys: mode, w, n, h, f, hide, reset, locked
   seen: 'b:<w>' · 'gb:<n>' · 's:<h>' · 'p:<f>'
   Registers window.Sims.mix9_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from './wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export const THROWS = [18, 21, 22, 24, 25, 27, 28, 30, 31, 35];
export function five(w) { const s = [...THROWS, w].sort((a, b) => a - b), Q1 = s[2], M = s[5], Q3 = s[8], I = Q3 - Q1; return { s, min: s[0], Q1, M, Q3, max: s[10], I, hi: Q3 + 1.5 * I, lo: Q1 - 1.5 * I }; }
export const birthday = n => { let q = 1; for (let i = 0; i < n; i++) q *= (365 - i) / 365; return 1 - q; };
export const sightKm = h => Math.sqrt(2 * 6371 * h / 1000);
export const foldMm = f => 0.1 * 2 ** f;
export function fmtLen(mm) {
  if (mm < 1000) return f1(mm) + ' mm';
  if (mm < 1e6) return f1(mm / 1000) + ' m';
  return N(Math.round(mm / 1e6), 0) + ' km';
}
const STR = {
  w: L3('Leas Wurfweite', 'Lea 的投掷距离', 'Lea’s throw'), n: L3('Anzahl Personen', '人数', 'Number of people'),
  h: L3('Augenhöhe über dem Meer', '眼睛离海面的高度', 'Eye height above the sea'), f: L3('Anzahl Faltungen', '对折次数', 'Number of folds'),
  roB: L3('Min {a} · Q1 {b} · Median {c} · Q3 {d} · Max {e} (m) · Ausreißer über {o} m', '最小 {a} · Q1 {b} · 中位数 {c} · Q3 {d} · 最大 {e}（m）· 超过 {o} m 为离群值', 'min {a} · Q1 {b} · median {c} · Q3 {d} · max {e} (m) · outlier above {o} m'),
  roG: L3('{n} Personen · Wahrscheinlichkeit für einen gemeinsamen Geburtstag: {p} %', '{n} 人 · 至少两人同一天生日的概率：{p} %', '{n} people · probability of a shared birthday: {p} %'),
  roS: L3('Augenhöhe {h} m · Sichtweite bis zum Horizont {d} km', '眼睛高度 {h} m · 到地平线的视距 {d} km', 'eye height {h} m · distance to the horizon {d} km'),
  roF: L3('{f} Faltungen · {l} Lagen · Dicke {t}', '对折 {f} 次 · {l} 层 · 厚度 {t}', '{f} folds · {l} layers · thickness {t}'),
  tB: L3('Boxplot der Wurfweiten', '投掷距离的箱线图', 'Box plot of the throws'), tG: L3('Wahrscheinlichkeit eines gemeinsamen Geburtstags', '有人同一天生日的概率', 'Probability of a shared birthday'),
  tS: L3('Sichtweite d = √(2Rh)', '视距 d = √(2Rh)', 'Sight distance d = √(2Rh)'), tF: L3('Dicke nach n Faltungen (logarithmische Skala)', 'n 次对折后的厚度（对数刻度）', 'Thickness after n folds (logarithmic scale)'),
  lms: [[1000, L3('1 m', '1 m', '1 m')], [3.3e5, L3('Eiffelturm', '埃菲尔铁塔', 'Eiffel Tower')], [8.85e6, L3('Mount Everest', '珠穆朗玛峰', 'Mount Everest')], [4e8, L3('ISS', '国际空间站', 'ISS')], [3.844e11, L3('Mond', '月球', 'Moon')]],
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'box', w: 36, n: 10, h: 50, f: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.w = sl('w', 10, 60, 2, v => N(v, 0) + ' m'); ctl.n = sl('n', 2, 60, 1, v => N(v, 0)); ctl.h = sl('h', 0, 500, 10, v => N(v, 0) + ' m'); ctl.f = sl('f', 0, 56, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ box: ['w'], geb: ['n'], sicht: ['h'], falt: ['f'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'box') { see(`b:${st.w}`); const b = five(st.w); ro = T(STR.roB).replace('{a}', N(b.min, 0)).replace('{b}', N(b.Q1, 0)).replace('{c}', N(b.M, 0)).replace('{d}', N(b.Q3, 0)).replace('{e}', N(b.max, 0)).replace('{o}', f1(b.hi)); }
    else if (Mo === 'geb') { see(`gb:${st.n}`); ro = T(STR.roG).replace('{n}', N(st.n, 0)).replace('{p}', f1(birthday(st.n) * 100)); }
    else if (Mo === 'sicht') { see(`s:${st.h}`); ro = T(STR.roS).replace('{h}', N(st.h, 0)).replace('{d}', f1(sightKm(st.h))); }
    else { see(`p:${st.f}`); ro = T(STR.roF).replace('{f}', N(st.f, 0)).replace('{l}', st.f <= 40 ? N(2 ** st.f, 0) : '2' + String(st.f).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')).replace('{t}', fmtLen(foldMm(st.f))); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ box: 'tB', geb: 'tG', sicht: 'tS', falt: 'tF' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'box') {
      const X = m => 30 + (m - 10) * 5.6, b = five(st.w);
      line(X(10), 140, X(60), 140, 'stroke:var(--muted)'); for (let m = 10; m <= 60; m += 10) { line(X(m), 140, X(m), 144, 'stroke:var(--muted)'); tx(X(m), 153, N(m, 0) + ' m', 7); }
      THROWS.forEach(v => s.el('circle', { cx: X(v), cy: 120, r: 3, style: 'fill:#2f6fae' })); s.el('circle', { cx: X(st.w), cy: 110, r: 3.5, style: 'fill:#d0632c' }); tx(X(st.w), 103, 'Lea', 7, 'middle', '#d0632c', 700);
      if (st.hide) return;
      const y = 60, H = 22, whiHi = Math.max(...b.s.filter(v => v <= b.hi)), whiLo = Math.min(...b.s.filter(v => v >= b.lo));
      s.el('rect', { x: X(b.Q1), y: y - H / 2, width: X(b.Q3) - X(b.Q1), height: H, style: 'fill:#e8c040;fill-opacity:0.35;stroke:var(--text)' });
      line(X(b.M), y - H / 2, X(b.M), y + H / 2, 'stroke:var(--text);stroke-width:2');
      line(X(whiLo), y, X(b.Q1), y, 'stroke:var(--text)'); line(X(b.Q3), y, X(whiHi), y, 'stroke:var(--text)');
      line(X(whiLo), y - 6, X(whiLo), y + 6, 'stroke:var(--text)'); line(X(whiHi), y - 6, X(whiHi), y + 6, 'stroke:var(--text)');
      b.s.filter(v => v > b.hi || v < b.lo).forEach(v => tx(X(v), y + 3, '×', 11, 'middle', '#d0632c', 700));
      tx(X(b.Q1), y - 15, 'Q1', 7); tx(X(b.M), y - 15, T(L3('Median', '中位数', 'median')), 7, 'middle', 'var(--text)', 700); tx(X(b.Q3), y - 15, 'Q3', 7);
    } else if (Mo === 'geb') {
      const X = n => 40 + (n - 2) / 58 * 270, Y = p => 145 - p * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 30, 'stroke:var(--muted)');
      [0, 0.5, 1].forEach(p => { tx(36, Y(p) + 3, N(p * 100, 0) + ' %', 7, 'end'); line(40, Y(p), 310, Y(p), 'stroke:var(--muted);opacity:0.25'); });
      [10, 20, 30, 40, 50, 60].forEach(n => tx(X(n), 155, N(n, 0), 7));
      if (st.hide) { tx(X(st.n), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let n = 2; n <= 60; n++) d += (n === 2 ? 'M' : 'L') + X(n) + ',' + Y(birthday(n));
      s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' });
      s.el('circle', { cx: X(st.n), cy: Y(birthday(st.n)), r: 4, style: 'fill:#d0632c' });
    } else if (Mo === 'sicht') {
      const X = h => 40 + h / 500 * 270, Y = d => 145 - d / 80 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 30, 'stroke:var(--muted)');
      [0, 100, 200, 300, 400, 500].forEach(h => tx(X(h), 155, N(h, 0) + ' m', 7)); [0, 40, 80].forEach(d => tx(36, Y(d) + 3, N(d, 0) + ' km', 7, 'end'));
      if (st.hide) { tx(X(st.h), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let h = 0; h <= 500; h += 5) d += (h === 0 ? 'M' : 'L') + X(h) + ',' + Y(sightKm(h));
      s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' });
      s.el('circle', { cx: X(st.h), cy: Y(sightKm(st.h)), r: 4, style: 'fill:#d0632c' });
    } else {
      const X = f => 40 + f / 56 * 270, Y = mm => 145 - (Math.log10(mm) + 1) / 16 * 120;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)');
      [0, 10, 20, 30, 40, 50].forEach(f => tx(X(f), 155, N(f, 0), 7));
      STR.lms.forEach(([mm, l]) => { line(40, Y(mm), 310, Y(mm), 'stroke:var(--muted);opacity:0.3;stroke-dasharray:2 2'); tx(44, Y(mm) - 2, T(l), 6.5, 'start'); });
      if (st.hide) return;
      line(X(0), Y(foldMm(0)), X(56), Y(foldMm(56)), 'stroke:#2f6fae;stroke-width:1.8');
      s.el('circle', { cx: X(st.f), cy: Y(foldMm(st.f)), r: 4, style: 'fill:#d0632c' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'w', 'n', 'h', 'f'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { box: [V3(0, 0.3, 0.42), V3(0, 0, -0.02)], geb: [V3(0, 0.32, 0.42), V3(0, 0.03, 0)], sicht: [V3(0, 0.1, 0.42), V3(0, 0.02, 0)], falt: [V3(0.25, 0.2, 0.4), V3(0, 0.08, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.box[0], target: CAM.box[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const lineP = (pts, color) => dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color })));
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.w, st.n, st.h, st.f, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'box') {
      const X = m => -0.17 + (m - 10) * 0.0068;
      add(new THREE.BoxGeometry(0.38, 0.002, 0.16), mat(0x6aa05a, { roughness: 1 }), 0, 0.001, 0);
      for (let m = 10; m <= 60; m += 10) { add(new THREE.BoxGeometry(0.0015, 0.0025, 0.16), mat(0xffffff), X(m), 0.002, 0); label(m / 10 - 1, V3(X(m), 0.003, 0.085), N(m, 0) + ' m'); }
      THROWS.forEach((v, i) => { const z = -0.06 + (i % 5) * 0.025; add(new THREE.ConeGeometry(0.004, 0.016, 10), mat(0x2f6fae), X(v), 0.008, z); });
      add(new THREE.ConeGeometry(0.005, 0.02, 10), mat(0xd0632c), X(st.w), 0.01, 0.05);
      if (!st.hide) { const b = five(st.w), y = 0.05, z = -0.1, whiHi = Math.max(...b.s.filter(v => v <= b.hi)), whiLo = Math.min(...b.s.filter(v => v >= b.lo));
        add(new THREE.BoxGeometry(X(b.Q3) - X(b.Q1), 0.03, 0.012), mat(0xe8c040, { transparent: true, opacity: 0.7 }), (X(b.Q1) + X(b.Q3)) / 2, y, z);
        add(new THREE.BoxGeometry(0.002, 0.034, 0.014), mat(0x222222), X(b.M), y, z);
        lineP([V3(X(whiLo), y, z), V3(X(b.Q1), y, z)], 0x222222); lineP([V3(X(b.Q3), y, z), V3(X(whiHi), y, z)], 0x222222); }
    } else if (Mo === 'geb') {
      const n = st.n, cols = 10;
      add(new THREE.BoxGeometry(0.3, 0.002, 0.2), mat(0xb08a60, { roughness: 0.8 }), -0.03, 0.001, 0);
      for (let i = 0; i < n; i++) { const x = -0.16 + (i % cols) * 0.026, z = -0.075 + Math.floor(i / cols) * 0.03; add(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 10), mat([0x2f6fae, 0xd0632c, 0x2a9d5a, 0xa0522d, 0x7a4fa0][i % 5]), x, 0.011, z); add(new THREE.SphereGeometry(0.006, 10, 8), mat(0xe8b89a), x, 0.027, z); }
      const p = birthday(n), H = 0.16;
      add(new THREE.BoxGeometry(0.03, H, 0.03), mat(0xcfcac0, { transparent: true, opacity: 0.35 }), 0.15, H / 2, 0);
      if (!st.hide) { add(new THREE.BoxGeometry(0.028, Math.max(0.001, H * p), 0.028), mat(0xd0632c), 0.15, H * p / 2, 0); label(0, V3(0.15, H + 0.01, 0), f1(p * 100) + ' %'); }
      label(1, V3(-0.03, 0.05, -0.1), N(n, 0) + ' ' + T(L3('Personen', '人', 'people')));
    } else if (Mo === 'sicht') {
      const R = 0.9, k = 0.00012, hh = 0.004 + st.h * k, th = Math.acos(R / (R + hh)), C = V3(0, -R, 0);
      const pts = []; for (let i = -40; i <= 40; i++) { const a = i / 40 * 0.42; pts.push(V3(R * Math.sin(a), -R + R * Math.cos(a), 0)); }
      const shape = new THREE.Shape(); pts.forEach((p, i) => i ? shape.lineTo(p.x, p.y) : shape.moveTo(p.x, p.y)); shape.lineTo(pts[pts.length - 1].x, -0.08); shape.lineTo(pts[0].x, -0.08);
      add(new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false }), mat(0x3a7ca5, { roughness: 0.4 }), 0, 0, -0.03);
      const tx0 = -0.15, a0 = Math.asin(tx0 / R), base = V3(R * Math.sin(a0), -R + R * Math.cos(a0), 0.0), up = base.clone().sub(C).normalize();
      const top = base.clone().addScaledVector(up, hh);
      const tw = add(new THREE.CylinderGeometry(0.006, 0.009, hh, 12), mat(0xe8e2d4), 0, 0, 0.0); tw.position.copy(base).addScaledVector(up, hh / 2); tw.quaternion.setFromUnitVectors(V3(0, 1, 0), up);
      add(new THREE.SphereGeometry(0.005, 10, 8), mat(0xd0632c), top.x, top.y, top.z + 0.005);
      label(0, top.clone().add(V3(0, 0.01, 0)), 'h = ' + N(st.h, 0) + ' m');
      if (!st.hide) { const aH = a0 + th, Hp = V3(R * Math.sin(aH), -R + R * Math.cos(aH), 0.031); lineP([top.clone().setZ(0.031), Hp], 0xd0632c); add(new THREE.SphereGeometry(0.004, 10, 8), mat(0xd0632c), Hp.x, Hp.y, Hp.z); label(1, Hp.clone().add(V3(0.02, 0.01, 0)), 'd = ' + f1(sightKm(st.h)) + ' km'); }
    } else {
      const f = st.f, layers = Math.min(2 ** f, 64), mm = foldMm(f), Hs = Math.min(0.12, 0.002 * layers);
      for (let i = 0; i < layers; i++) add(new THREE.BoxGeometry(0.1 / Math.max(1, Math.sqrt(Math.min(2 ** f, 64)) / 2), Hs / layers * 0.9, 0.07 / Math.max(1, Math.sqrt(Math.min(2 ** f, 64)) / 2)), mat(i % 2 ? 0xf4f1e8 : 0xe4dfd2), -0.1, (i + 0.5) * Hs / layers, 0);
      const Y = v => 0.01 + (Math.log10(v) + 1) / 16 * 0.2;
      add(new THREE.BoxGeometry(0.004, 0.2, 0.004), mat(0x777b80), 0.06, 0.11, 0);
      STR.lms.forEach(([v, l], i) => { add(new THREE.BoxGeometry(0.02, 0.0015, 0.004), mat(0x555a60), 0.07, Y(v), 0); label(i, V3(0.12, Y(v), 0), T(l)); });
      if (!st.hide) { add(new THREE.SphereGeometry(0.007, 12, 10), mat(0xd0632c), 0.06, Y(mm), 0.006); label(5, V3(-0.03, Y(mm), 0.006), fmtLen(mm)); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mix9_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
