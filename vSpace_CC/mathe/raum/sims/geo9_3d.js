/* Geometrie & Zufall 9 (Kl. 7–9): Umfangswinkel am Tor, Inkreis (Pool im Dreiecksgarten), Schwerpunkt der Dreiecksplatte, Glücksrad.
   mode 'tor': unit circle, chord AB with central angle mw (40–160°, step 10); player P on the major ('gross') or minor ('klein') arc at position p (10–90 %);
               inscribed angle = mw/2 (major) or 180 − mw/2 (minor).
   mode 'inkreis': right-angled garden, legs 8 m (x) and 6 m (y); pool centre Q(qx|qy) on the 1-m grid; radius = least distance to the three sides; incircle (2|2), r = 2.
   mode 'schwer': plate A(0|0), B(6|0), C(cx|6), cx ∈ {0, 3, 6, 9}; needle at (nx|ny); centroid ((6 + cx)/3 | 2).
   mode 'rad': spinner sectors red a, blue b (0–360°, step 30), yellow 360 − a − b.
   apply(cfg) keys: mode, mw, bogen, p, qx, qy, hilfe, cx, nx, ny, a, b, hide, reset, locked
   seen: 'u:<mw>:<angle>:<bogen>:<p>' · 'ik:<qx>:<qy>' · 'sw:<cx>:<nx>:<ny>' · 'gr:<a>:<b>'
   Registers window.Sims.geo9_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export function torGeo(mw, bogen, p) {
  const h = mw / 2 * RAD, A = [-Math.sin(h), -Math.cos(h)], B = [Math.sin(h), -Math.cos(h)];
  const th = bogen === 'gross' ? (-90 + mw / 2 + (360 - mw) * p / 100) * RAD : (-90 - mw / 2 + mw * p / 100) * RAD;
  const P = [Math.cos(th), Math.sin(th)], u = [A[0] - P[0], A[1] - P[1]], v = [B[0] - P[0], B[1] - P[1]];
  const ang = Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / RAD;
  return { A, B, P, ang };
}
export function pool(qx, qy) { const d1 = qy, d2 = qx, d3 = (48 - 6 * qx - 8 * qy) / 10; const inside = d3 >= 0; return { d1, d2, d3, r: inside ? Math.min(d1, d2, d3) : 0, inside }; }
export const centroid = cx => [(6 + cx) / 3, 2];
const COL = { r: '#d0632c', b: '#2f6fae', g: '#e8c040' };
const STR = {
  mw: L3('Mittelpunktswinkel', '圆心角', 'Central angle'), bogen: L3('Spieler auf dem', '球员位于', 'Player on the'), bogenO: { gross: L3('großen Bogen', '优弧', 'major arc'), klein: L3('kleinen Bogen', '劣弧', 'minor arc') },
  p: L3('Position auf dem Bogen', '在弧上的位置', 'Position on the arc'),
  qx: L3('Pool: Abstand zur Westmauer', '水池：到西墙的距离', 'Pool: distance from west wall'), qy: L3('Pool: Abstand zur Südmauer', '水池：到南墙的距离', 'Pool: distance from south wall'), hilfe: L3('Winkelhalbierende zeigen', '显示角平分线', 'Show angle bisectors'),
  cx: L3('Lage der Spitze C', '顶点 C 的位置', 'Position of apex C'), nx: L3('Nadel: x', '针：x', 'Needle: x'), ny: L3('Nadel: y', '针：y', 'Needle: y'), sh: L3('Seitenhalbierende zeigen', '显示中线', 'Show medians'),
  a: L3('rotes Feld', '红色区域', 'red sector'), b: L3('blaues Feld', '蓝色区域', 'blue sector'),
  roT: L3('Mittelpunktswinkel {m}° · Winkel, unter dem der Spieler das Tor sieht: {u}°', '圆心角 {m}° · 球员看球门的视角：{u}°', 'central angle {m}° · angle at which the player sees the goal: {u}°'),
  roI: L3('Abstände: Westmauer {a} m, Südmauer {b} m, lange Mauer {c} m · größter Pool: r = {r} m', '距离：西墙 {a} m，南墙 {b} m，长墙 {c} m · 最大水池：r = {r} m', 'distances: west wall {a} m, south wall {b} m, long wall {c} m · largest pool: r = {r} m'),
  roIo: L3('Der Punkt liegt außerhalb des Gartens.', '该点在花园外面。', 'The point lies outside the garden.'),
  roS: L3('Nadel bei ({x} | {y}) · {z}', '针在 ({x} | {y}) · {z}', 'needle at ({x} | {y}) · {z}'),
  bal: L3('die Platte balanciert', '板保持平衡', 'the plate balances'), tilt: L3('die Platte kippt', '板会倾倒', 'the plate tips'),
  roR: L3('P(rot) = {r} · P(blau) = {b} · P(gelb) = {g}', 'P(红) = {r} · P(蓝) = {b} · P(黄) = {g}', 'P(red) = {r} · P(blue) = {b} · P(yellow) = {g}'),
  tT: L3('Tor, Kreis und Winkel', '球门、圆和角', 'Goal, circle and angle'), tI: L3('Dreiecksgarten von oben', '三角形花园俯视图', 'Triangular garden from above'), tS: L3('Dreiecksplatte von oben', '三角板俯视图', 'Triangular plate from above'), tR: L3('Das Glücksrad', '转盘', 'The spinner'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const frac = d => { const g = (x, y) => y ? g(y, x % y) : x, k = g(d, 360); return d === 0 ? '0' : d === 360 ? '1' : (d / k) + '/' + (360 / k); };

function makeFlat(init) {
  const st = Object.assign({ mode: 'tor', mw: 60, bogen: 'gross', p: 50, qx: 4, qy: 1, hilfe: false, cx: 3, nx: 1, ny: 1, sh: false, a: 120, b: 120, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.mw = sl('mw', 40, 160, 10, v => N(v, 0) + '°'); ctl.bogen = sg('bogen', ['gross', 'klein'], o => T(STR.bogenO[o])); ctl.p = sl('p', 10, 90, 10, v => N(v, 0) + ' %');
    ctl.qx = sl('qx', 0, 8, 1, v => N(v, 0) + ' m'); ctl.qy = sl('qy', 0, 6, 1, v => N(v, 0) + ' m'); ctl.hilfe = tg('hilfe');
    ctl.cx = sg('cx', [0, 3, 6, 9], o => 'C(' + N(o, 0) + ' | 6)'); ctl.nx = sl('nx', 0, 9, 1, v => N(v, 0)); ctl.ny = sl('ny', 0, 6, 1, v => N(v, 0)); ctl.sh = tg('sh');
    ctl.a = sl('a', 0, 360, 30, v => N(v, 0) + '°'); ctl.b = sl('b', 0, 360, 30, v => N(v, 0) + '°');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ tor: ['mw', 'bogen', 'p'], inkreis: ['qx', 'qy', 'hilfe'], schwer: ['cx', 'nx', 'ny', 'sh'], rad: ['a', 'b'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    if (Mo === 'rad' && st.a + st.b > 360) { st.b = 360 - st.a; }
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'tor') { const g = torGeo(st.mw, st.bogen, st.p), u = Math.round(g.ang); see(`u:${st.mw}:${u}:${st.bogen}:${st.p}`); ro = T(STR.roT).replace('{m}', N(st.mw, 0)).replace('{u}', N(u, 0)); }
    else if (Mo === 'inkreis') { see(`ik:${st.qx}:${st.qy}`); const q = pool(st.qx, st.qy); ro = q.inside ? T(STR.roI).replace('{a}', N(q.d2, 0)).replace('{b}', N(q.d1, 0)).replace('{c}', f1(q.d3)).replace('{r}', f1(q.r)) : T(STR.roIo); }
    else if (Mo === 'schwer') { see(`sw:${st.cx}:${st.nx}:${st.ny}`); const c = centroid(st.cx), ok = c[0] === st.nx && c[1] === st.ny; ro = T(STR.roS).replace('{x}', N(st.nx, 0)).replace('{y}', N(st.ny, 0)).replace('{z}', T(ok ? STR.bal : STR.tilt)); }
    else { see(`gr:${st.a}:${st.b}`); ro = T(STR.roR).replace('{r}', frac(st.a)).replace('{b}', frac(st.b)).replace('{g}', frac(360 - st.a - st.b)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const poly = (pts, style) => s.el('polygon', { points: pts.map(p => p.join(',')).join(' '), style });
    tx(170, 13, T(STR[{ tor: 'tT', inkreis: 'tI', schwer: 'tS', rad: 'tR' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'tor') {
      const R = 62, O = [170, 90], P = q => [O[0] + q[0] * R, O[1] - q[1] * R], g = torGeo(st.mw, st.bogen, st.p);
      s.el('circle', { cx: O[0], cy: O[1], r: R, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 2' });
      const [a, b, p] = [g.A, g.B, g.P].map(P);
      line(...a, ...b, 'stroke:var(--text);stroke-width:3'); tx(a[0] - 6, a[1] + 4, 'A', 8, 'end', 'var(--text)', 700); tx(b[0] + 6, b[1] + 4, 'B', 8, 'start', 'var(--text)', 700);
      s.el('circle', { cx: p[0], cy: p[1], r: 4, style: 'fill:#d0632c' }); tx(p[0], p[1] - 7, 'P', 8, 'middle', '#d0632c', 700);
      line(...p, ...a, 'stroke:#d0632c'); line(...p, ...b, 'stroke:#d0632c');
      if (!st.hide) { line(...O, ...a, 'stroke:#2f6fae'); line(...O, ...b, 'stroke:#2f6fae'); s.el('circle', { cx: O[0], cy: O[1], r: 2.5, style: 'fill:#2f6fae' }); tx(O[0] + 5, O[1] - 4, 'M', 8, 'start', '#2f6fae', 700); tx(320, 160, Math.round(g.ang) + '°', 11, 'end', '#d0632c', 700); }
    } else if (Mo === 'inkreis') {
      const sc = 17, O = [100, 150], P = (x, y) => [O[0] + x * sc, O[1] - y * sc];
      poly([P(0, 0), P(8, 0), P(0, 6)], 'fill:#8fb07a;fill-opacity:0.35;stroke:var(--text);stroke-width:2');
      for (let x = 0; x <= 8; x++) for (let y = 0; y <= 6; y++) s.el('circle', { cx: P(x, y)[0], cy: P(x, y)[1], r: 0.9, style: 'fill:var(--muted)' });
      if (st.hilfe && !st.hide) { [[[0, 0], [2, 2], 12 / 7], [[8, 0], [2, 2], 4 / 3], [[0, 6], [2, 2], 1.5]].forEach(([a, b, k]) => { const d = [b[0] - a[0], b[1] - a[1]]; line(...P(...a), ...P(a[0] + d[0] * k, a[1] + d[1] * k), 'stroke:#2a9d5a;stroke-dasharray:3 2'); }); }
      const q = pool(st.qx, st.qy);
      if (!st.hide && q.r > 0) s.el('circle', { cx: P(st.qx, st.qy)[0], cy: P(st.qx, st.qy)[1], r: q.r * sc, style: 'fill:#4aa3d8;fill-opacity:0.5;stroke:#2f6fae' });
      s.el('circle', { cx: P(st.qx, st.qy)[0], cy: P(st.qx, st.qy)[1], r: 2.5, style: 'fill:#2f6fae' });
    } else if (Mo === 'schwer') {
      const sc = 15, O = [100, 145], P = (x, y) => [O[0] + x * sc, O[1] - y * sc], C = [st.cx, 6];
      poly([P(0, 0), P(6, 0), P(...C)], 'fill:#c9a86a;fill-opacity:0.5;stroke:var(--text);stroke-width:1.5');
      for (let x = 0; x <= 9; x++) for (let y = 0; y <= 6; y++) s.el('circle', { cx: P(x, y)[0], cy: P(x, y)[1], r: 0.8, style: 'fill:var(--muted)' });
      if (st.sh && !st.hide) { const V = [[0, 0], [6, 0], C]; V.forEach((v, i) => { const o = [V[(i + 1) % 3], V[(i + 2) % 3]], m = [(o[0][0] + o[1][0]) / 2, (o[0][1] + o[1][1]) / 2]; line(...P(...v), ...P(...m), 'stroke:#2f6fae;stroke-dasharray:3 2'); s.el('circle', { cx: P(...m)[0], cy: P(...m)[1], r: 2, style: 'fill:#2f6fae' }); }); }
      s.el('circle', { cx: P(st.nx, st.ny)[0], cy: P(st.nx, st.ny)[1], r: 3.5, style: 'fill:#d0632c' });
      tx(P(0, 0)[0] - 6, P(0, 0)[1] + 3, 'A', 8, 'end', 'var(--text)', 700); tx(P(6, 0)[0] + 6, P(6, 0)[1] + 3, 'B', 8, 'start', 'var(--text)', 700); tx(P(...C)[0], P(...C)[1] - 5, 'C', 8, 'middle', 'var(--text)', 700);
    } else {
      const O = [130, 92], R = 62, sec = (a0, a1, c) => { if (a1 - a0 <= 0) return; if (a1 - a0 >= 360) { s.el('circle', { cx: O[0], cy: O[1], r: R, style: `fill:${c}` }); return; } const p = a => [O[0] + R * Math.sin(a * RAD), O[1] - R * Math.cos(a * RAD)]; s.el('path', { d: `M${O[0]},${O[1]} L${p(a0).join(',')} A${R},${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1).join(',')} Z`, style: `fill:${c};stroke:#fff;stroke-width:1` }); };
      if (st.hide) { s.el('circle', { cx: O[0], cy: O[1], r: R, style: 'fill:#cfcac0;stroke:var(--text)' }); tx(O[0], O[1] + 5, '?', 16, 'middle', 'var(--text)', 700); return; }
      sec(0, st.a, COL.r); sec(st.a, st.a + st.b, COL.b); sec(st.a + st.b, 360, COL.g);
      poly([[O[0] - 6, O[1] - R - 10], [O[0] + 6, O[1] - R - 10], [O[0], O[1] - R + 2]], 'fill:var(--text)');
      [[COL.r, st.a], [COL.b, st.b], [COL.g, 360 - st.a - st.b]].forEach(([c, d], i) => { s.el('rect', { x: 230, y: 55 + i * 22, width: 12, height: 12, style: `fill:${c}` }); tx(248, 65 + i * 22, N(d, 0) + '° → ' + frac(d), 9, 'start', 'var(--text)', 600); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'mw', 'bogen', 'p', 'qx', 'qy', 'hilfe', 'cx', 'nx', 'ny', 'sh', 'a', 'b'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { tor: [V3(0, 0.42, 0.38), V3(0, 0, 0)], inkreis: [V3(0.02, 0.45, 0.3), V3(0, 0, 0)], schwer: [V3(0.12, 0.25, 0.4), V3(0, 0.05, 0)], rad: [V3(0, 0.2, 0.45), V3(0, 0.1, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.tor[0], target: CAM.tor[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineP = (pts, color, dashed = false) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.01, gapSize: 0.006 }) : new THREE.LineBasicMaterial({ color })); if (dashed) l.computeLineDistances(); dyn.add(l); };
  const flatPoly = (pts, y, color, op = 0.8) => { const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2); return add(g, new THREE.MeshStandardMaterial({ color, transparent: op < 1, opacity: op, side: THREE.DoubleSide }), 0, y, 0); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.mw, st.bogen, st.p, st.qx, st.qy, st.hilfe, st.cx, st.nx, st.ny, st.sh, st.a, st.b, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'tor') {
      const R = 0.12, g = torGeo(st.mw, st.bogen, st.p), P = (q, y = 0.003) => V3(q[0] * R, y, -q[1] * R);
      add(new THREE.BoxGeometry(0.4, 0.002, 0.34), mat(0x5c9a4c, { roughness: 1 }), 0, 0.001, 0);
      const ring = []; for (let i = 0; i <= 72; i++) { const t = i / 72 * Math.PI * 2; ring.push(V3(R * Math.cos(t), 0.004, R * Math.sin(t))); } lineP(ring, 0xffffff, true);
      [g.A, g.B].forEach((q, i) => { const p = P(q); add(new THREE.CylinderGeometry(0.003, 0.003, 0.04, 8), mat(0xffffff), p.x, 0.02, p.z); label(i, P(q, 0.045), 'AB'[i]); });
      const pa = P(g.A, 0.04), pb = P(g.B, 0.04); const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, pa.distanceTo(pb), 8), mat(0xffffff)); bar.position.copy(pa).add(pb).multiplyScalar(0.5); bar.quaternion.setFromUnitVectors(V3(0, 1, 0), pb.clone().sub(pa).normalize()); dyn.add(bar);
      const pp = P(g.P); add(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 12), mat(0xd0632c), pp.x, 0.01, pp.z); add(new THREE.SphereGeometry(0.006, 12, 10), mat(0xe8b89a), pp.x, 0.026, pp.z); label(2, P(g.P, 0.04), st.hide ? 'P' : 'P: ' + Math.round(g.ang) + '°');
      lineP([P(g.P, 0.005), P(g.A, 0.005)], 0xd0632c); lineP([P(g.P, 0.005), P(g.B, 0.005)], 0xd0632c);
      if (!st.hide) { lineP([V3(0, 0.005, 0), P(g.A, 0.005)], 0x2f6fae); lineP([V3(0, 0.005, 0), P(g.B, 0.005)], 0x2f6fae); add(new THREE.SphereGeometry(0.004, 10, 8), mat(0x2f6fae), 0, 0.005, 0); }
    } else if (Mo === 'inkreis') {
      const s = 0.03, P = (x, y) => [(x - 3) * s, -(y - 2.2) * s], V = (x, y, h) => V3((x - 3) * s, h, -(y - 2.2) * s);
      flatPoly([P(0, 0), P(8, 0), P(0, 6)], 0.002, 0x7fb06a, 1);
      [[[0, 0], [8, 0]], [[8, 0], [0, 6]], [[0, 6], [0, 0]]].forEach(([a, b]) => { const pa = V(...a, 0.012), pb = V(...b, 0.012), w = new THREE.Mesh(new THREE.BoxGeometry(pa.distanceTo(pb), 0.02, 0.006), mat(0xb5a48a)); w.position.copy(pa).add(pb).multiplyScalar(0.5); w.rotation.y = -Math.atan2(pb.z - pa.z, pb.x - pa.x); dyn.add(w); });
      const q = pool(st.qx, st.qy), c = V(st.qx, st.qy, 0.004);
      if (!st.hide && q.r > 0) { add(new THREE.CylinderGeometry(q.r * s, q.r * s, 0.006, 40), mat(0x4aa3d8, { roughness: 0.2 }), c.x, 0.004, c.z); label(0, V(st.qx, st.qy, 0.02), 'r = ' + f1(q.r) + ' m'); }
      add(new THREE.CylinderGeometry(0.003, 0.003, 0.02, 8), mat(0x2f6fae), c.x, 0.012, c.z);
      if (st.hilfe && !st.hide) [[[0, 0], [2, 2], 12 / 7], [[8, 0], [2, 2], 4 / 3], [[0, 6], [2, 2], 1.5]].forEach(([a, b, k]) => { const d = [b[0] - a[0], b[1] - a[1]]; lineP([V(...a, 0.006), V(a[0] + d[0] * k, a[1] + d[1] * k, 0.006)], 0x2a9d5a, true); });
    } else if (Mo === 'schwer') {
      const s = 0.025, P = (x, y) => [(x - 4.5) * s, -(y - 3) * s], c = centroid(st.cx), ok = c[0] === st.nx && c[1] === st.ny, H = 0.06;
      add(new THREE.BoxGeometry(0.3, 0.002, 0.22), mat(0xb08a60, { roughness: 0.8 }), 0, 0.001, 0);
      const nd = P(st.nx, st.ny); add(new THREE.CylinderGeometry(0.0015, 0.0015, H, 8), mat(0x777b80, { metalness: 0.6 }), nd[0], H / 2, nd[1]);
      const grp = new THREE.Group(); grp.position.set(nd[0], H, nd[1]); dyn.add(grp);
      const pts = [[0, 0], [6, 0], [st.cx, 6]].map(([x, y]) => P(x, y)).map(([x, z]) => [x - nd[0], z - nd[1]]);
      const sh = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), geo = new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
      const plate = new THREE.Mesh(geo, mat(0xc9a86a)); grp.add(plate);
      if (!ok && !st.hide) { const off = [c[0] - st.nx, c[1] - st.ny], ax = V3(-off[1], 0, -off[0]).normalize(); grp.setRotationFromAxisAngle(ax, 0.35); }
      if (st.sh && !st.hide) { const V = [[0, 0], [6, 0], [st.cx, 6]]; V.forEach((v, i) => { const o = [V[(i + 1) % 3], V[(i + 2) % 3]], m = [(o[0][0] + o[1][0]) / 2, (o[0][1] + o[1][1]) / 2], a = P(...v), b = P(...m); const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(a[0] - nd[0], 0.005, a[1] - nd[1]), V3(b[0] - nd[0], 0.005, b[1] - nd[1])]), new THREE.LineBasicMaterial({ color: 0x2f6fae })); grp.add(l); }); }
      label(0, V3(P(0, 0)[0], 0.01, P(0, 0)[1]), 'A'); label(1, V3(P(6, 0)[0], 0.01, P(6, 0)[1]), 'B'); label(2, V3(P(st.cx, 6)[0], 0.01, P(st.cx, 6)[1]), 'C');
    } else {
      const R = 0.1, yC = 0.12, grp = new THREE.Group(); grp.position.set(0, yC, 0); dyn.add(grp);
      add(new THREE.BoxGeometry(0.012, yC, 0.012), mat(0x555a60), 0, yC / 2, -0.01);
      const secs = st.hide ? [[0, 360, 0xcfcac0]] : [[0, st.a, 0xd0632c], [st.a, st.a + st.b, 0x2f6fae], [st.a + st.b, 360, 0xe8c040]];
      secs.forEach(([a0, a1, c]) => { if (a1 - a0 <= 0) return; const g = new THREE.CircleGeometry(R, 48, Math.PI / 2 - a1 * RAD, (a1 - a0) * RAD); add(g, mat(c, { side: THREE.DoubleSide }), 0, 0, 0.002, grp); });
      add(new THREE.CylinderGeometry(0.008, 0.008, 0.01, 12), mat(0x333333), 0, 0, 0.006, grp).rotation.x = Math.PI / 2;
      const ptr = add(new THREE.ConeGeometry(0.008, 0.02, 3), mat(0x222222), 0, yC + R + 0.012, 0.004); ptr.rotation.z = Math.PI;
      if (!st.hide) label(0, V3(0, yC + R + 0.03, 0), 'P(' + T(L3('rot', '红', 'red')) + ') = ' + frac(st.a));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo9_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
