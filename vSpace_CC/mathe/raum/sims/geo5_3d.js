/* Geometrie 5 (Kl. 7–10): Dreiecksungleichung mit Stäben, Thaleskreis, Kosinussatz über einen See, Seilspanner (Knotenschnur).
   mode 'stab': sticks a, b, c (cm, integers); triangle iff |a−b| < c < a+b; equality = flat ('2'), else none ('0').
   mode 'thales': diameter AB = 2 (r = 1); P at polar angle phi (10–170°) and distance lage 'innen' (0,7) / 'auf' (1) / 'aussen' (1,4); angle APB.
   mode 'see': CA = 400 m, CB = 300 m, angle gamma at C (30–150°); AB = √(a² + b² − 2ab·cos γ).
   mode 'seil': knotted rope with n equal parts (12/24/30); sides a, b knot gaps, c = n − a − b; right angle iff a² + b² = c².
   apply(cfg) keys: mode, a, b, c, phi, lage, gam, n, sa, sb, hide, reset, locked
   seen: 'st:<a>:<b>:<c>:<k>' (k 1 triangle, 2 flat, 0 none) · 'th:<lage>:<phi>' · 'se:<gam>' · 'sl:<n>:<sa>:<sb>:<k>' (k 1 right, 0 not right, 2 no triangle)
   Registers window.Sims.geo5_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
export const triKind = (a, b, c) => (c < a + b && c > Math.abs(a - b)) ? 1 : ((c === a + b || c === Math.abs(a - b)) ? 2 : 0);
const LR = { innen: 0.7, auf: 1, aussen: 1.4 };
export function thalesAng(lage, phi) {
  const r = LR[lage], P = [r * Math.cos(phi * RAD), r * Math.sin(phi * RAD)], u = [-1 - P[0], -P[1]], v = [1 - P[0], -P[1]];
  return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / RAD;
}
export const lakeC = g => Math.sqrt(400 * 400 + 300 * 300 - 2 * 400 * 300 * Math.cos(g * RAD));
export function rope(n, a, b) { const c = n - a - b, k = triKind(a, b, c); return { c, k: k !== 1 ? 2 : (a * a + b * b === c * c ? 1 : 0), ang: k === 1 ? Math.acos((a * a + b * b - c * c) / (2 * a * b)) / RAD : null }; }
const STR = {
  a: L3('Stab a', '木棍 a', 'Stick a'), b: L3('Stab b', '木棍 b', 'Stick b'), c: L3('Stab c', '木棍 c', 'Stick c'),
  phi: L3('Lage von P auf dem Bogen', 'P 在弧上的位置', 'Position of P along the arc'), lage: L3('Abstand von P zum Mittelpunkt', 'P 到圆心的距离', 'Distance of P from the centre'),
  lageO: { innen: L3('innerhalb', '圆内', 'inside'), auf: L3('auf dem Kreis', '圆上', 'on the circle'), aussen: L3('außerhalb', '圆外', 'outside') },
  gam: L3('Winkel γ bei C', 'C 处的角 γ', 'Angle γ at C'),
  n: L3('Knotenschnur: gleiche Teile', '绳结：等分段数', 'Knotted rope: equal parts'), sa: L3('Seite a (Teile)', '边 a（段）', 'Side a (parts)'), sb: L3('Seite b (Teile)', '边 b（段）', 'Side b (parts)'),
  roSt: L3('a = {a} cm, b = {b} cm, c = {c} cm · {s}', 'a = {a} cm，b = {b} cm，c = {c} cm · {s}', 'a = {a} cm, b = {b} cm, c = {c} cm · {s}'),
  k1: L3('Es entsteht ein Dreieck.', '能围成三角形。', 'A triangle is formed.'), k2: L3('Die Stäbe liegen flach aufeinander – kein echtes Dreieck.', '木棍平摊成一条线——不是真正的三角形。', 'The sticks lie flat on one line – not a real triangle.'), k0: L3('Die Enden treffen sich nicht.', '两端接不上。', 'The ends do not meet.'),
  roTh: L3('Winkel bei P: {w}°', 'P 处的角：{w}°', 'Angle at P: {w}°'),
  roSe: L3('γ = {g}° · Entfernung AB ≈ {c} m', 'γ = {g}° · 距离 AB ≈ {c} m', 'γ = {g}° · distance AB ≈ {c} m'),
  roSl: L3('a = {a}, b = {b}, c = {c} · a² + b² = {s}, c² = {q} · Winkel zwischen a und b: {w}', 'a = {a}，b = {b}，c = {c} · a² + b² = {s}，c² = {q} · a 与 b 的夹角：{w}', 'a = {a}, b = {b}, c = {c} · a² + b² = {s}, c² = {q} · angle between a and b: {w}'),
  roSlX: L3('a = {a}, b = {b}, c = {c} · Damit lässt sich kein Dreieck spannen.', 'a = {a}，b = {b}，c = {c} · 这样拉不成三角形。', 'a = {a}, b = {b}, c = {c} · No triangle can be stretched with these.'),
  tSt: L3('Welche Längen c passen?', '哪些长度 c 可以？', 'Which lengths c fit?'), tTh: L3('Winkel bei P', 'P 处的角', 'Angle at P'), tSe: L3('Entfernung AB und Winkel γ', '距离 AB 与角 γ', 'Distance AB and angle γ'), tSl: L3('Pythagoras-Probe', '勾股定理检验', 'Pythagoras check'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'stab', a: 3, b: 5, c: 4, phi: 60, lage: 'auf', gam: 60, n: 12, sa: 2, sb: 4, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.a = sl('a', 1, 8, 1, v => N(v, 0) + ' cm'); ctl.b = sl('b', 1, 8, 1, v => N(v, 0) + ' cm'); ctl.c = sl('c', 1, 12, 1, v => N(v, 0) + ' cm');
    ctl.lage = sg('lage', ['innen', 'auf', 'aussen'], o => T(STR.lageO[o])); ctl.phi = sl('phi', 10, 170, 10, v => N(v, 0) + '°');
    ctl.gam = sl('gam', 30, 150, 10, v => N(v, 0) + '°');
    ctl.n = sg('n', [12, 24, 30], o => N(o, 0)); ctl.sa = sl('sa', 1, 14, 1, v => N(v, 0)); ctl.sb = sl('sb', 1, 14, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ stab: ['a', 'b', 'c'], thales: ['lage', 'phi'], see: ['gam'], seil: ['n', 'sa', 'sb'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'stab') { const k = triKind(st.a, st.b, st.c); see(`st:${st.a}:${st.b}:${st.c}:${k}`); ro = T(STR.roSt).replace('{a}', N(st.a, 0)).replace('{b}', N(st.b, 0)).replace('{c}', N(st.c, 0)).replace('{s}', T(STR['k' + k])); }
    else if (Mo === 'thales') { see(`th:${st.lage}:${st.phi}`); ro = T(STR.roTh).replace('{w}', N(Math.round(thalesAng(st.lage, st.phi)), 0)); }
    else if (Mo === 'see') { see(`se:${st.gam}`); ro = T(STR.roSe).replace('{g}', N(st.gam, 0)).replace('{c}', N(Math.round(lakeC(st.gam)), 0)); }
    else { const r = rope(st.n, st.sa, st.sb); see(`sl:${st.n}:${st.sa}:${st.sb}:${r.k}`);
      ro = r.k === 2 ? T(STR.roSlX).replace('{a}', N(st.sa, 0)).replace('{b}', N(st.sb, 0)).replace('{c}', N(r.c, 0))
        : T(STR.roSl).replace('{a}', N(st.sa, 0)).replace('{b}', N(st.sb, 0)).replace('{c}', N(r.c, 0)).replace('{s}', N(st.sa * st.sa + st.sb * st.sb, 0)).replace('{q}', N(r.c * r.c, 0)).replace('{w}', N(Math.round(r.ang * 10) / 10, Number.isInteger(Math.round(r.ang * 10) / 10) ? 0 : 1) + '°'); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ stab: 'tSt', thales: 'tTh', see: 'tSe', seil: 'tSl' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const q = () => tx(170, 85, '?', 16, 'middle', 'var(--text)', 700);
    const x0 = 50, y0 = 145, W = 260, H = 110;
    if (Mo === 'stab') {
      const X = c => 30 + c / 12 * 280, yy = 95; line(30, yy, 310, yy, 'stroke:var(--muted)');
      for (let c = 0; c <= 12; c++) { line(X(c), yy - 3, X(c), yy + 3, 'stroke:var(--muted)'); tx(X(c), yy + 14, N(c, 0), 7); }
      if (st.hide) { q(); return; }
      const lo = Math.abs(st.a - st.b), hi = st.a + st.b;
      s.el('rect', { x: X(lo), y: yy - 8, width: Math.max(0, X(Math.min(hi, 12)) - X(lo)), height: 16, style: 'fill:#2a9d5a;opacity:0.25' });
      [lo, hi].forEach(v => { if (v <= 12) s.el('circle', { cx: X(v), cy: yy, r: 4, style: 'fill:var(--bg,#fff);stroke:#2a9d5a;stroke-width:1.5' }); });
      tx(X((lo + Math.min(hi, 12)) / 2), yy - 14, N(lo, 0) + ' < c < ' + N(hi, 0), 8, 'middle', '#2a9d5a', 700);
      s.el('circle', { cx: X(st.c), cy: yy, r: 4, style: 'fill:#d0632c' }); tx(X(st.c), yy + 28, 'c = ' + N(st.c, 0), 8, 'middle', 'var(--text)', 700);
    } else if (Mo === 'thales') {
      const X = p => x0 + (p - 10) / 160 * W, Y = w => y0 - (w - 20) / 150 * H;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)');
      [10, 50, 90, 130, 170].forEach(p => tx(X(p), y0 + 11, N(p, 0) + '°', 7)); [30, 60, 90, 120, 150].forEach(w => tx(x0 - 4, Y(w) + 3, N(w, 0) + '°', 7, 'end'));
      if (st.hide) { q(); return; }
      ['innen', 'auf', 'aussen'].forEach(l => { const pts = []; for (let p = 10; p <= 170; p += 5) pts.push(X(p) + ',' + Y(thalesAng(l, p))); s.el('polyline', { points: pts.join(' '), style: `fill:none;stroke:${{ innen: '#2f6fae', auf: '#2a9d5a', aussen: '#a0522d' }[l]};stroke-width:${l === st.lage ? 2.2 : 1};opacity:${l === st.lage ? 1 : 0.5}` }); });
      const w = thalesAng(st.lage, st.phi); s.el('circle', { cx: X(st.phi), cy: Y(w), r: 4, style: 'fill:#d0632c' }); tx(X(st.phi) + 6, Y(w) - 6, N(Math.round(w), 0) + '°', 8, 'start', 'var(--text)', 700);
    } else if (Mo === 'see') {
      const X = g => x0 + (g - 30) / 120 * W, Y = c => y0 - (c - 150) / 550 * H;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)');
      [30, 60, 90, 120, 150].forEach(g => tx(X(g), y0 + 11, N(g, 0) + '°', 7)); [200, 300, 400, 500, 600, 700].forEach(c => tx(x0 - 4, Y(c) + 3, N(c, 0) + ' m', 7, 'end'));
      if (st.hide) { q(); return; }
      const pts = []; for (let g = 30; g <= 150; g += 2) pts.push(X(g) + ',' + Y(lakeC(g))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      s.el('circle', { cx: X(st.gam), cy: Y(lakeC(st.gam)), r: 4, style: 'fill:#d0632c' }); tx(X(st.gam) + 6, Y(lakeC(st.gam)) - 6, N(Math.round(lakeC(st.gam)), 0) + ' m', 8, 'start', 'var(--text)', 700);
    } else {
      if (st.hide) { q(); return; }
      const r = rope(st.n, st.sa, st.sb), sq = (v, x, c, lab) => { const z = Math.min(9, 90 / Math.max(st.sa, st.sb, Math.max(r.c, 1))) * v; s.el('rect', { x, y: 140 - z, width: z, height: z, style: `fill:${c};opacity:0.5;stroke:${c}` }); tx(x + z / 2, 152, lab, 8, 'middle', 'var(--text)', 600); return z; };
      if (r.k === 2) { tx(170, 85, T(L3('kein Dreieck', '不是三角形', 'no triangle')), 10, 'middle', 'var(--text)', 700); return; }
      const z1 = sq(st.sa, 30, '#d0632c', 'a² = ' + N(st.sa * st.sa, 0)); const z2 = sq(st.sb, 40 + z1, '#2f6fae', 'b² = ' + N(st.sb * st.sb, 0));
      tx(52 + z1 + z2, 120, r.k === 1 ? '=' : '≠', 16, 'middle', r.k === 1 ? '#2a9d5a' : 'var(--text)', 700);
      sq(r.c, 64 + z1 + z2, '#2a9d5a', 'c² = ' + N(r.c * r.c, 0));
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'a', 'b', 'c', 'phi', 'lage', 'gam', 'n', 'sa', 'sb'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { stab: [V3(0.05, 0.45, 0.35), V3(0.02, 0, 0.03)], thales: [V3(0, 0.42, 0.32), V3(0, 0, 0.04)], see: [V3(0, 0.55, 0.32), V3(0, 0, -0.03)], seil: [V3(0.05, 0.45, 0.35), V3(0.02, 0, 0.03)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.stab[0], target: CAM.stab[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.015, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const rod = (p, q, r, color) => { const d = q.clone().sub(p), L = d.length(); if (L < 1e-6) return; const m = add(new THREE.CylinderGeometry(r, r, L, 10), mat(color)); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  const ball = (p, r, color) => add(new THREE.SphereGeometry(r, 14, 10), mat(color), p.x, p.y, p.z);
  // table plane: x right, z towards the viewer; 2D point (u, v) → (u, h, −v)
  const P = (u, v, h = 0.004) => V3(u, h, -v);
  let mode0 = '', k0 = '';
  function triPts(a, b, c, s) { // base c from A to B, C above
    const A = [-c * s / 2, 0], B = [c * s / 2, 0], x = (c * c + b * b - a * a) / (2 * c), y = Math.sqrt(Math.max(0, b * b - x * x));
    return [A, B, [A[0] + x * s, y * s]];
  }
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.a, st.b, st.c, st.phi, st.lage, st.gam, st.n, st.sa, st.sb, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    const CA = 0xd0632c, CB = 0x2f6fae, CC = 0x2a9d5a;
    if (Mo === 'stab') {
      const s = 0.033, k = triKind(st.a, st.b, st.c);
      if (st.hide) { [[st.a, CA], [st.b, CB], [st.c, CC]].forEach(([L, c], i) => { rod(P(-L * s / 2, 0.03 - i * 0.03, 0.006), P(L * s / 2, 0.03 - i * 0.03, 0.006), 0.004, c); label(i, P(L * s / 2 + 0.015, 0.03 - i * 0.03), ['a', 'b', 'c'][i] + ' = ' + N(L, 0) + ' cm'); }); }
      else if (k === 1 || k === 2) {
        const [A, B, C] = k === 1 ? triPts(st.a, st.b, st.c, s) : [[-st.c * s / 2, 0], [st.c * s / 2, 0], [-st.c * s / 2 + (st.c === st.a - st.b ? -st.b : st.b) * s, 0]];
        rod(P(...A, 0.006), P(...B, 0.006), 0.004, CC); rod(P(...A, 0.012), P(...C, 0.012), 0.004, CB); rod(P(...B, 0.018), P(...C, 0.018), 0.004, CA);
        label(0, P((A[0] + B[0]) / 2, -0.012), 'c'); label(1, P((A[0] + C[0]) / 2 - 0.01, (A[1] + C[1]) / 2 + 0.01), 'b'); label(2, P((B[0] + C[0]) / 2 + 0.01, (B[1] + C[1]) / 2 + 0.01), 'a');
      } else {
        const A = [-st.c * s / 2, 0], B = [st.c * s / 2, 0];
        rod(P(...A, 0.006), P(...B, 0.006), 0.004, CC);
        if (st.c > st.a + st.b) { rod(P(A[0], 0.004, 0.012), P(A[0] + st.b * s * 0.97, 0.025, 0.012), 0.004, CB); rod(P(B[0], 0.004, 0.018), P(B[0] - st.a * s * 0.97, 0.025, 0.018), 0.004, CA); }
        else { const big = st.a > st.b; const L1 = big ? st.a : st.b, L2 = big ? st.b : st.a, from = big ? B : A, other = big ? A : B, dir = big ? -1 : 1;
          rod(P(from[0], 0.004, 0.012), P(from[0] + dir * L1 * s * 0.97, 0.02, 0.012), 0.004, big ? CA : CB); rod(P(other[0], 0.004, 0.018), P(other[0] - dir * L2 * s * 0.6, 0.03, 0.018), 0.004, big ? CB : CA); }
        label(0, P(0, -0.012), 'c');
      }
    } else if (Mo === 'thales') {
      const R = 0.12, ring = []; for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2; ring.push(P(R * Math.cos(t), R * Math.sin(t), 0.002)); }
      dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ring), new THREE.LineBasicMaterial({ color: 0x555555 })));
      const A = P(-R, 0), B = P(R, 0), r = LR[st.lage] * R, Pp = P(r * Math.cos(st.phi * RAD), r * Math.sin(st.phi * RAD));
      rod(A, B, 0.0025, 0x333333); if (!st.hide) { rod(A, Pp, 0.0025, CB); rod(B, Pp, 0.0025, CA); }
      [A, B].forEach(p => ball(p, 0.006, 0x333333)); ball(Pp, 0.007, 0xd0632c); ball(P(0, 0), 0.004, 0x333333);
      label(0, A.clone().add(V3(-0.012, 0, 0)), 'A'); label(1, B.clone().add(V3(0.012, 0, 0)), 'B'); label(2, Pp.clone().add(V3(0, 0, -0.012)), st.hide ? 'P' : 'P: ' + N(Math.round(thalesAng(st.lage, st.phi)), 0) + '°');
    } else if (Mo === 'see') {
      const s = 0.00065, g = st.gam * RAD, a = 300, b = 400;
      const Cp = P(0, -0.1), Ap = P(-b * s * Math.sin(g / 2), -0.1 + b * s * Math.cos(g / 2)), Bp = P(a * s * Math.sin(g / 2), -0.1 + a * s * Math.cos(g / 2));
      const lake = add(new THREE.CylinderGeometry(0.07, 0.07, 0.003, 40), mat(0x4f8fc7, { roughness: 0.2 }), (Ap.x + Bp.x) / 2, 0.0015, (Ap.z + Bp.z) / 2); lake.scale.set(Math.max(0.6, Ap.distanceTo(Bp) / 0.16), 1, 0.55);
      [[Ap, CB], [Bp, CA], [Cp, 0x333333]].forEach(([p, c]) => { rod(p, p.clone().add(V3(0, 0.05, 0)), 0.003, c); ball(p.clone().add(V3(0, 0.05, 0)), 0.006, c); });
      rod(Cp.clone().add(V3(0, 0.003, 0)), Ap.clone().add(V3(0, 0.003, 0)), 0.0018, CB); rod(Cp.clone().add(V3(0, 0.003, 0)), Bp.clone().add(V3(0, 0.003, 0)), 0.0018, CA);
      if (!st.hide) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([Ap.clone().add(V3(0, 0.01, 0)), Bp.clone().add(V3(0, 0.01, 0))]), new THREE.LineDashedMaterial({ color: 0x2a9d5a, dashSize: 0.01, gapSize: 0.006 })); l.computeLineDistances(); dyn.add(l); }
      label(0, Ap.clone().add(V3(0, 0.06, 0)), 'A'); label(1, Bp.clone().add(V3(0, 0.06, 0)), 'B'); label(2, Cp.clone().add(V3(0, 0.06, 0)), 'C · γ = ' + N(st.gam, 0) + '°');
      label(3, Cp.clone().lerp(Ap, 0.45).add(V3(-0.035, 0, 0)), '400 m'); label(4, Cp.clone().lerp(Bp, 0.45).add(V3(0.035, 0, 0)), '300 m');
      if (!st.hide) label(5, Ap.clone().lerp(Bp, 0.5).add(V3(0, 0.012, 0)), N(Math.round(lakeC(st.gam)), 0) + ' m');
    } else {
      const r = rope(st.n, st.sa, st.sb), s = 0.3 / Math.max(12, st.sa + st.sb + Math.max(r.c, 0)) * 1.6;
      let segs;
      if (r.k !== 2 && !st.hide) { const C0 = [-st.sa * s / 2, -0.05], A0 = [C0[0] + st.sa * s, C0[1]], ang = r.ang * RAD, B0 = [C0[0] + st.sb * s * Math.cos(ang), C0[1] + st.sb * s * Math.sin(ang)];
        segs = [[C0, A0, st.sa, CA], [C0, B0, st.sb, CB], [A0, B0, r.c, CC]];
        label(0, P(C0[0] - 0.012, C0[1] - 0.012), N(Math.round(r.ang), 0) + '°'); }
      else { const L = 0.36, u = L / st.n, x0 = -L / 2; segs = [[[x0, 0], [x0 + st.sa * u, 0], st.sa, CA], [[x0 + st.sa * u, 0], [x0 + (st.sa + st.sb) * u, 0], st.sb, CB]];
        if (r.c > 0) segs.push([[x0 + (st.sa + st.sb) * u, 0], [x0 + L, 0], r.c, CC]); }
      segs.forEach(([p, q, nseg, c]) => { if (nseg <= 0) return; const p3 = P(...p), q3 = P(...q); rod(p3, q3, 0.0018, c); for (let j = 0; j <= nseg; j++) ball(p3.clone().lerp(q3, j / nseg), 0.0035, 0x6b4a2b); });
      label(1, P((segs[0][0][0] + segs[0][1][0]) / 2, segs[0][0][1] - 0.015), 'a = ' + N(st.sa, 0));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo5_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
