/* Zahlen 3D (Kl. 7–10): negative Zahlen am Aufzug, Prozent beim Saftmischen, Zehnerpotenzen und Volumeneinheiten, DIN-A-Format und √2.
   mode 'lift': building with floors −3 … 6; the lift starts at floor von and travels d floors (+ up, − down); target = von + d (if outside: no such floor).
   mode 'saft': drink of G ml (200/250/500) with p % juice (0–100, step 10): juice W = G · p / 100.
   mode 'pot': big cube with edge 10^k m, small cube with edge 10^t m (k, t from −3 … 0); number of small cubes = (10^(k−t))³ = 10^(3(k−t)).
   mode 'din': DIN formats An (n = 0 … 6): A0 = 1 m², long:short = √2; An fits 2^(m−n) times into Am? → here: format m fits 2^(m−n) times into format n.
   apply(cfg) keys: mode, von, d, G, p, k, t, n, m, hide, reset, locked
   seen: 'l:<von>:<d>' · 'p:<G>:<p>' · 'z:<k>:<t>' · 'd:<n>:<m>'
   Registers window.Sims.zahl3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from './wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sgn = x => (x > 0 ? '+' : '') + N(x, 0);
export const dinMM = n => { const L = 1000 * Math.pow(2, 0.25 - n / 2), S = 1000 * Math.pow(2, -0.25 - n / 2); return [Math.floor(S + 0.2), Math.floor(L + 0.2)]; };
const DIN = [[841, 1189], [594, 841], [420, 594], [297, 420], [210, 297], [148, 210], [105, 148]];
const UNIT = { '-3': 'mm', '-2': 'cm', '-1': 'dm', '0': 'm' };
const pow10 = e => e === 0 ? '1' : '10' + String(e).replace('-', '⁻').replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
const STR = {
  von: L3('Start-Stockwerk', '出发楼层', 'Starting floor'), d: L3('Fahrt (Stockwerke)', '移动（层）', 'Trip (floors)'),
  G: L3('Menge im Glas', '杯中总量', 'Amount in the glass'), p: L3('Saftanteil', '果汁比例', 'Juice share'),
  k: L3('großer Würfel: Kante', '大正方体：棱长', 'Big cube: edge'), t: L3('kleiner Würfel: Kante', '小正方体：棱长', 'Small cube: edge'),
  n: L3('großes Blatt', '大纸', 'Big sheet'), m: L3('kleines Blatt', '小纸', 'Small sheet'),
  roL: L3('Start {a} · Fahrt {d} → Ziel {z}', '出发 {a} · 移动 {d} → 到达 {z}', 'Start {a} · trip {d} → arrives at {z}'), roLx: L3('Start {a} · Fahrt {d} → Dieses Stockwerk gibt es nicht.', '出发 {a} · 移动 {d} → 没有这一层。', 'Start {a} · trip {d} → this floor does not exist.'),
  roP: L3('{p} % von {g} ml = {w} ml Saft, {r} ml Wasser', '{g} ml 的 {p}% = {w} ml 果汁，{r} ml 水', '{p} % of {g} ml = {w} ml juice, {r} ml water'),
  roZ: L3('In einen Würfel mit 1 {K} Kante passen {c} Würfel mit 1 {S} Kante: 1 {K}³ = {c} {S}³', '棱长 1 {K} 的正方体中可以放 {c} 个棱长 1 {S} 的正方体：1 {K}³ = {c} {S}³', '{c} cubes with 1 {S} edges fit into a cube with a 1 {K} edge: 1 {K}³ = {c} {S}³'), roZx: L3('Der kleine Würfel muss kleiner sein als der große.', '小正方体必须比大正方体小。', 'The small cube must be smaller than the big one.'),
  roD: L3('A{n}: {a} mm × {b} mm · A{m}: {c} mm × {e} mm · A{m} passt {f}-mal in A{n} · Seitenverhältnis {q}', 'A{n}：{a} mm × {b} mm · A{m}：{c} mm × {e} mm · A{m} 可放入 A{n} {f} 次 · 长宽比 {q}', 'A{n}: {a} mm × {b} mm · A{m}: {c} mm × {e} mm · A{m} fits {f} times into A{n} · aspect ratio {q}'), roDx: L3('Das kleine Blatt muss kleiner sein als das große.', '小纸必须比大纸小。', 'The small sheet must be smaller than the big one.'),
  tL: L3('Zahlengerade der Stockwerke', '楼层数轴', 'Number line of floors'), tP: L3('Saft und Wasser', '果汁与水', 'Juice and water'), tZ: L3('Anzahl kleiner Würfel', '小正方体个数', 'Number of small cubes'), tD: L3('Halbieren der Blätter', '纸张对折', 'Halving the sheets'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'lift', von: 0, d: 0, G: 250, p: 50, k: -1, t: -2, n: 0, m: 4, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.von = sl('von', -3, 6, 1, v => sgn(v)); ctl.d = sl('d', -9, 9, 1, v => sgn(v));
    ctl.G = sg('G', [200, 250, 500], o => N(o, 0) + ' ml'); ctl.p = sl('p', 0, 100, 10, v => N(v, 0) + ' %');
    ctl.k = sg('k', [-3, -2, -1, 0], o => '1 ' + UNIT[o]); ctl.t = sg('t', [-3, -2, -1, 0], o => '1 ' + UNIT[o] + '³');
    ctl.n = sg('n', [0, 1, 2, 3, 4, 5, 6], o => 'A' + o); ctl.m = sg('m', [0, 1, 2, 3, 4, 5, 6], o => 'A' + o);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ lift: ['von', 'd'], saft: ['G', 'p'], pot: ['k', 't'], din: ['n', 'm'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'lift') { see(`l:${st.von}:${st.d}`); const z = st.von + st.d; ro = (z < -3 || z > 6 ? T(STR.roLx) : T(STR.roL).replace('{z}', sgn(z))).replace('{a}', sgn(st.von)).replace('{d}', sgn(st.d)); }
    else if (Mo === 'saft') { see(`p:${st.G}:${st.p}`); const w = st.G * st.p / 100; ro = T(STR.roP).replace('{p}', N(st.p, 0)).replace('{g}', N(st.G, 0)).replace('{w}', N(w, 0)).replace('{r}', N(st.G - w, 0)); }
    else if (Mo === 'pot') { see(`z:${st.k}:${st.t}`); ro = st.t >= st.k ? T(STR.roZx) : T(STR.roZ).replace(/\{K\}/g, UNIT[st.k]).replace(/\{S\}/g, UNIT[st.t]).replace(/\{c\}/g, N(Math.pow(10, 3 * (st.k - st.t)), 0)); }
    else { see(`d:${st.n}:${st.m}`); const [a, b] = DIN[st.n], [c, e] = DIN[st.m]; ro = st.m <= st.n ? T(STR.roDx) : T(STR.roD).replace(/\{n\}/g, st.n).replace(/\{m\}/g, st.m).replace('{a}', N(a, 0)).replace('{b}', N(b, 0)).replace('{c}', N(c, 0)).replace('{e}', N(e, 0)).replace('{f}', N(Math.pow(2, st.m - st.n), 0)).replace('{q}', N(Math.round(e / c * 1000) / 1000, 3)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ lift: 'tL', saft: 'tP', pot: 'tZ', din: 'tD' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'lift') {
      const X = f => 30 + (f + 3) / 9 * 280, y = 95; line(20, y, 320, y, 'stroke:var(--muted)');
      for (let f = -3; f <= 6; f++) { line(X(f), y - 4, X(f), y + 4, 'stroke:var(--muted)'); tx(X(f), y + 16, sgn(f), 8, 'middle', f === 0 ? 'var(--text)' : 'var(--muted)', f === 0 ? 700 : 500); }
      s.el('circle', { cx: X(st.von), cy: y, r: 4, style: 'fill:#2f6fae' });
      if (st.hide) { tx(170, 50, '?', 16, 'middle', 'var(--text)', 700); return; }
      const z = st.von + st.d, zc = Math.max(-3.4, Math.min(6.4, z));
      if (st.d) { s.el('path', { d: `M${X(st.von)},${y - 8} Q${(X(st.von) + X(zc)) / 2},${y - 50} ${X(zc)},${y - 8}`, style: 'fill:none;stroke:#d0632c;stroke-width:2' }); tx((X(st.von) + X(zc)) / 2, y - 34, sgn(st.d), 9, 'middle', '#d0632c', 700); }
      if (z >= -3 && z <= 6) s.el('circle', { cx: X(z), cy: y, r: 4, style: 'fill:#d0632c' });
    } else if (Mo === 'saft') {
      const x0 = 60, W = 220, y = 80, w = st.p / 100 * W;
      s.el('rect', { x: x0, y, width: W, height: 24, style: 'fill:none;stroke:var(--muted)' });
      for (let i = 0; i <= 10; i++) { line(x0 + i * W / 10, y + 24, x0 + i * W / 10, y + 28, 'stroke:var(--muted)'); if (i % 2 === 0) tx(x0 + i * W / 10, y + 38, N(i * 10, 0) + ' %', 7); }
      if (st.hide) { tx(170, y + 16, '?', 14, 'middle', 'var(--text)', 700); return; }
      s.el('rect', { x: x0, y, width: w, height: 24, style: 'fill:#e8901a' }); s.el('rect', { x: x0 + w, y, width: W - w, height: 24, style: 'fill:#9cc9ea' });
      if (st.p > 0) tx(x0 + w / 2, y + 15, N(st.G * st.p / 100, 0) + ' ml', 8, 'middle', '#fff', 700);
      if (st.p < 100) tx(x0 + w + (W - w) / 2, y + 15, N(st.G - st.G * st.p / 100, 0) + ' ml', 8, 'middle', '#1d2a3a', 700);
      tx(170, y - 10, N(st.G, 0) + ' ml = 100 %', 8, 'middle', 'var(--text)', 600);
    } else if (Mo === 'pot') {
      const rows = [[-3, 'mm³'], [-2, 'cm³'], [-1, 'dm³ = 1 L'], [0, 'm³']];
      rows.forEach(([e, u], i) => { const y = 40 + i * 28; tx(60, y, '1 ' + u, 9, 'start', e === st.k || e === st.t ? 'var(--text)' : 'var(--muted)', e === st.k || e === st.t ? 700 : 500); if (i < 3) tx(150, y + 14, st.hide ? '' : '· 1000 = 10³ ↑', 8, 'start', '#2a9d5a', 600); });
      if (!st.hide && st.t < st.k) tx(250, 95, pow10(3 * (st.k - st.t)), 16, 'middle', '#d0632c', 700); else if (st.hide) tx(250, 95, '?', 16, 'middle', 'var(--text)', 700);
    } else {
      const sc = 0.12, x0 = 40, y0 = 150;
      for (let n = 0; n <= 6; n++) { const [a, b] = DIN[n], r = n % 2 === 0; const w = (r ? b : a) * sc, h = (r ? a : b) * sc; s.el('rect', { x: x0, y: y0 - h, width: w, height: h, style: `fill:${n === st.n ? 'rgba(47,111,174,.25)' : n === st.m ? 'rgba(208,99,44,.35)' : 'none'};stroke:var(--muted);stroke-width:0.8` }); if (n <= 4) tx(x0 + w - 8, y0 - h + 10, 'A' + n, 7, 'middle', 'var(--muted)', 600); }
      if (!st.hide) tx(280, 70, '√2 ≈ ' + N(1.414, 3), 9, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'von', 'd', 'G', 'p', 'k', 't', 'n', 'm'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { lift: [V3(0.45, 0.25, 0.65), V3(0, 0.12, 0)], saft: [V3(0.1, 0.18, 0.38), V3(0, 0.07, 0)], pot: [V3(0.3, 0.28, 0.45), V3(0, 0.07, 0)], din: [V3(0, 0.55, 0.3), V3(0, 0, -0.02)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.lift[0], target: CAM.lift[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 12 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.01, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const edges = (mesh, color = 0x1d2a3a) => { mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color }))); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.von, st.d, st.G, st.p, st.k, st.t, st.n, st.m, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'lift') {
      const h = 0.035, y0 = 3 * h; // floor f at height y0 + f·h; ground level (0) at table + 3 floors underground drawn below a ground slab
      add(new THREE.BoxGeometry(0.5, 0.004, 0.3), mat(0x7d8a6a, { roughness: 1 }), 0, y0 - 0.002, 0);
      for (let f = -3; f <= 6; f++) { const m = add(new THREE.BoxGeometry(0.16, h * 0.96, 0.12), mat(f < 0 ? 0x8a8f96 : 0xd9d2c3, { transparent: true, opacity: 0.35, depthWrite: false }), 0, y0 + f * h + h / 2, 0); edges(m, 0x666666); }
      const z = st.von + st.d, show = !st.hide && z >= -3 && z <= 6;
      label(0, V3(-0.12, y0 + h / 2, 0), '0'); if (st.von !== 0) label(1, V3(-0.12, y0 + st.von * h + h / 2, 0), sgn(st.von));
      if (show && z !== 0 && z !== st.von) label(2, V3(0.13, y0 + z * h + h / 2, 0.065), sgn(z));
      add(new THREE.BoxGeometry(0.03, h * 0.8, 0.03), mat(0x2f6fae), 0.04, y0 + st.von * h + h / 2, 0.065);
      if (show) add(new THREE.BoxGeometry(0.03, h * 0.8, 0.03), mat(0xd0632c, { transparent: true, opacity: 0.8 }), 0.04, y0 + z * h + h / 2, 0.065);
      if (st.d && !st.hide) { const ar = new THREE.ArrowHelper(V3(0, Math.sign(st.d), 0), V3(0.1, y0 + st.von * h + h / 2, 0.065), Math.abs(st.d) * h, 0xd0632c, 0.015, 0.01); dyn.add(ar); }
    } else if (Mo === 'saft') {
      const R = 0.035, Hmax = 0.13, hTot = st.G / 500 * 0.12, hJ = st.hide ? hTot / 2 : hTot * st.p / 100;
      add(new THREE.CylinderGeometry(R, R * 0.9, Hmax, 36, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }), 0, Hmax / 2, 0);
      if (st.hide) add(new THREE.CylinderGeometry(R * 0.96, R * 0.9, hTot, 36), mat(0xd8a860, { transparent: true, opacity: 0.8 }), 0, hTot / 2, 0);
      else { if (hJ > 0) add(new THREE.CylinderGeometry(R * 0.95, R * 0.9, hJ, 36), mat(0xe8901a, { transparent: true, opacity: 0.9 }), 0, hJ / 2, 0);
        if (hTot - hJ > 0) add(new THREE.CylinderGeometry(R * 0.96, R * 0.95, hTot - hJ, 36), mat(0x9cc9ea, { transparent: true, opacity: 0.6, depthWrite: false }), 0, hJ + (hTot - hJ) / 2, 0); }
      label(0, V3(R + 0.03, hTot, 0), N(st.G, 0) + ' ml'); if (!st.hide && st.p > 0) label(1, V3(-R - 0.035, hJ / 2, 0), N(st.p, 0) + ' %');
    } else if (Mo === 'pot') {
      const B = 0.12, ratio = Math.pow(10, st.k - st.t), small = st.t < st.k ? B / ratio : B;
      const big = add(new THREE.BoxGeometry(B, B, B), mat(0x6f9fd8, { transparent: true, opacity: 0.18, depthWrite: false }), 0, B / 2, 0); edges(big);
      if (st.t < st.k && !st.hide) {
        const g = new THREE.BoxGeometry(small, small, small), m = mat(0xd0632c);
        if (ratio === 10) { for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const c = add(g, m, -B / 2 + small * (i + 0.5), small / 2, -B / 2 + small * (j + 0.5)); edges(c, 0x8a3a1a); } for (let i = 0; i < 10; i++) { const c = add(g, m, -B / 2 + small / 2, small * (i + 1.5), -B / 2 + small / 2); edges(c, 0x8a3a1a); } }
        else { const c = add(new THREE.BoxGeometry(Math.max(small, 0.002), Math.max(small, 0.002), Math.max(small, 0.002)), m, -B / 2 + small / 2, small / 2, B / 2 - small / 2); }
      }
      label(0, V3(0, B + 0.01, 0), '1 ' + UNIT[st.k]); if (!st.hide && st.t < st.k) label(1, V3(-B / 2 - 0.03, 0.01, B / 2), '1 ' + UNIT[st.t]);
    } else {
      const sc = 0.00018;
      for (let n = 0; n <= 6; n++) { const [a, b] = DIN[n], r = n % 2 === 0, w = (r ? b : a) * sc, d = (r ? a : b) * sc, hi = n === st.n || n === st.m;
        const m = add(new THREE.BoxGeometry(w, 0.0015, d), mat(n === st.m && !st.hide ? 0xd0632c : n === st.n ? 0x6f9fd8 : 0xf4f1ea, { roughness: 0.9 }), -0.107 + w / 2, 0.001 + n * 0.0018, -0.075 + d / 2 - 0.0); edges(m, 0x888888);
        if (hi || n <= 3) label(n, V3(-0.107 + w - 0.012, 0.006 + n * 0.002, -0.075 + d - 0.01), 'A' + n); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.zahl3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
