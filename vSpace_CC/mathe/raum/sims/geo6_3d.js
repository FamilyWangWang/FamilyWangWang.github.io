/* Geometrie & Zählen 6 (Kl. 7–10): Winkel an Parallelen (Gleise), Mittelsenkrechte (Spielplatz), Händeschütteln, Gitterwege.
   mode 'para': two parallel rails crossed by a road at angle al (20–160°, step 10); paired angle typ 'stufen' (corresponding, = al), 'wechsel' (alternate, = al), 'neben' (adjacent, = 180 − al).
   mode 'mitte': houses A(−4|−2), B(4|−2), C(2|4) (units of 10 m); playground P(px|py) on the grid −4 … 4; circumcentre (0|0), r = √20.
   mode 'hand': n people (2–10), every pair shakes hands once: n(n−1)/2.
   mode 'gitter': city grid; target gm blocks east, gn blocks north (0–5); shortest routes = C(gm+gn, gm).
   apply(cfg) keys: mode, al, typ, px, py, hilfe, n, gm, gn, hide, reset, locked
   seen: 'pa:<al>:<typ>' · 'mi:<px>:<py>' · 'h:<n>' · 'g:<gm>:<gn>'
   Registers window.Sims.geo6_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export const pairAng = (al, typ) => typ === 'neben' ? 180 - al : al;
const HOUSES = { A: [-4, -2], B: [4, -2], C: [2, 4] };
export const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) * 10;
export const hands = n => n * (n - 1) / 2;
export function binom(a, b) { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); }
const STR = {
  al: L3('Winkel α zwischen Straße und Gleis', '道路与铁轨的夹角 α', 'Angle α between road and track'), typ: L3('zweiter Winkel', '第二个角', 'Second angle'),
  typO: { stufen: L3('Stufenwinkel', '同位角', 'corresponding'), wechsel: L3('Wechselwinkel', '内错角', 'alternate'), neben: L3('Nebenwinkel', '邻补角', 'adjacent') },
  px: L3('Spielplatz: Ost–West', '游乐场：东西', 'Playground: east–west'), py: L3('Spielplatz: Süd–Nord', '游乐场：南北', 'Playground: south–north'), hilfe: L3('Mittelsenkrechten zeigen', '显示垂直平分线', 'Show perpendicular bisectors'),
  n: L3('Anzahl Personen', '人数', 'Number of people'), gm: L3('Ziel: Blöcke nach Osten', '目标：向东街区数', 'Target: blocks east'), gn: L3('Ziel: Blöcke nach Norden', '目标：向北街区数', 'Target: blocks north'),
  roPa: L3('α = {a}° · {t} = {b}°', 'α = {a}° · {t} = {b}°', 'α = {a}° · {t} angle = {b}°'),
  roMi: L3('Abstände: zu A {a} m, zu B {b} m, zu C {c} m', '距离：到 A {a} m，到 B {b} m，到 C {c} m', 'Distances: to A {a} m, to B {b} m, to C {c} m'),
  roH: L3('{n} Personen · {h} Handschläge', '{n} 人 · 握手 {h} 次', '{n} people · {h} handshakes'),
  roG1: L3('Ziel {m} nach Osten, {k} nach Norden · 1 kürzester Weg', '目标：向东 {m}，向北 {k} · 1 条最短路线', 'Target {m} east, {k} north · 1 shortest route'),
  roG: L3('Ziel {m} nach Osten, {k} nach Norden · {w} kürzeste Wege', '目标：向东 {m}，向北 {k} · {w} 条最短路线', 'Target {m} east, {k} north · {w} shortest routes'),
  tPa: L3('Winkel an der Kreuzung', '交叉口处的角', 'Angles at the crossing'), tMi: L3('Lageplan', '位置图', 'Site plan'), tH: L3('Handschläge', '握手次数', 'Handshakes'), tG: L3('Anzahl der Wege an jeder Kreuzung', '每个路口的路线数', 'Number of routes at each crossing'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'para', al: 60, typ: 'stufen', px: 2, py: 2, hilfe: false, n: 3, gm: 1, gn: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.al = sl('al', 20, 160, 10, v => N(v, 0) + '°'); ctl.typ = sg('typ', ['stufen', 'wechsel', 'neben'], o => T(STR.typO[o]));
    ctl.px = sl('px', -4, 4, 1, v => N(v * 10, 0) + ' m'); ctl.py = sl('py', -4, 4, 1, v => N(v * 10, 0) + ' m');
    ctl.hilfe = Controls.toggle({ label: () => T(STR.hilfe), value: st.hilfe, onChange: guard('hilfe', v => { st.hilfe = !!v; }) });
    ctl.n = sl('n', 2, 10, 1, v => N(v, 0)); ctl.gm = sl('gm', 0, 5, 1, v => N(v, 0)); ctl.gn = sl('gn', 0, 5, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ para: ['al', 'typ'], mitte: ['px', 'py', 'hilfe'], hand: ['n'], gitter: ['gm', 'gn'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'para') { see(`pa:${st.al}:${st.typ}`); ro = T(STR.roPa).replace('{a}', N(st.al, 0)).replace('{t}', T(STR.typO[st.typ])).replace('{b}', N(pairAng(st.al, st.typ), 0)); }
    else if (Mo === 'mitte') { see(`mi:${st.px}:${st.py}`); const P = [st.px, st.py]; ro = T(STR.roMi).replace('{a}', f1(dist(P, HOUSES.A))).replace('{b}', f1(dist(P, HOUSES.B))).replace('{c}', f1(dist(P, HOUSES.C))); }
    else if (Mo === 'hand') { see(`h:${st.n}`); ro = T(STR.roH).replace('{n}', N(st.n, 0)).replace('{h}', N(hands(st.n), 0)); }
    else { see(`g:${st.gm}:${st.gn}`); ro = T(st.gm && st.gn ? STR.roG : STR.roG1).replace('{m}', N(st.gm, 0)).replace('{k}', N(st.gn, 0)).replace('{w}', N(binom(st.gm + st.gn, st.gm), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ para: 'tPa', mitte: 'tMi', hand: 'tH', gitter: 'tG' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const arc = (cx, cy, r, a0, a1, c) => { const p = a => [cx + r * Math.cos(a * RAD), cy - r * Math.sin(a * RAD)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); s.el('path', { d: `M${cx},${cy} L${x0},${y0} A${r},${r} 0 0 0 ${x1},${y1} Z`, style: `fill:${c};opacity:0.35;stroke:${c}` }); };
    if (Mo === 'para') {
      const y1 = 60, y2 = 120, al = st.al, dx = 1 / Math.tan(al * RAD);
      line(30, y1, 310, y1, 'stroke:var(--text);stroke-width:2'); line(30, y2, 310, y2, 'stroke:var(--text);stroke-width:2');
      const cx = 170, X = y => cx + (90 - y) * dx; line(X(25), 25, X(155), 155, 'stroke:#8a8f96;stroke-width:3');
      const P1 = [X(y1), y1], P2 = [X(y2), y2];
      arc(P1[0], P1[1], 16, 0, al, '#d0632c'); tx(P1[0] + 22, P1[1] - 6, 'α', 9, 'start', '#d0632c', 700);
      if (!st.hide) {
        const t = st.typ, c = '#2f6fae';
        if (t === 'stufen') arc(P2[0], P2[1], 16, 0, al, c); else if (t === 'wechsel') arc(P2[0], P2[1], 16, 180, 180 + al, c); else arc(P1[0], P1[1], 16, al, 180, c);
        tx(310, 160, T(STR.typO[t]) + ': ' + N(pairAng(al, t), 0) + '°', 8, 'end', c, 700);
      }
    } else if (Mo === 'mitte') {
      const X = u => 170 + u * 15, Y = v => 90 - v * 15;
      for (let u = -4; u <= 4; u++) for (let v = -4; v <= 4; v++) s.el('circle', { cx: X(u), cy: Y(v), r: 0.9, style: 'fill:var(--muted)' });
      if (st.hilfe && !st.hide) { [[0, 5], [4.5, 1.5], [-3.5, 3.5]].forEach(([dx, dy]) => line(X(-dx), Y(-dy), X(dx), Y(dy), 'stroke:#2a9d5a;stroke-dasharray:3 2')); s.el('circle', { cx: X(0), cy: Y(0), r: Math.sqrt(20) * 15, style: 'fill:none;stroke:#2a9d5a;opacity:0.6' }); }
      Object.entries(HOUSES).forEach(([k, [u, v]]) => { s.el('rect', { x: X(u) - 5, y: Y(v) - 5, width: 10, height: 10, style: 'fill:#a0522d' }); tx(X(u) + 9, Y(v) + 3, k, 8, 'start', 'var(--text)', 700); });
      s.el('circle', { cx: X(st.px), cy: Y(st.py), r: 5, style: 'fill:#2f6fae' }); tx(X(st.px) - 8, Y(st.py) + 3, 'P', 8, 'end', '#2f6fae', 700);
      if (!st.hide) Object.values(HOUSES).forEach(([u, v]) => line(X(st.px), Y(st.py), X(u), Y(v), 'stroke:#2f6fae;opacity:0.5'));
    } else if (Mo === 'hand') {
      const x0 = 50, y0 = 145, W = 260, H = 110, X = n => x0 + (n - 1) / 10 * W, Y = h => y0 - h / 50 * H;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)');
      for (let n = 2; n <= 10; n += 2) tx(X(n), y0 + 11, N(n, 0), 7); [0, 25, 50].forEach(h => tx(x0 - 4, Y(h) + 3, N(h, 0), 7, 'end'));
      if (st.hide) { tx(170, 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      for (let n = 2; n <= 10; n++) s.el('rect', { x: X(n) - 8, y: Y(hands(n)), width: 16, height: y0 - Y(hands(n)), style: `fill:${n === st.n ? '#d0632c' : '#2f6fae'};opacity:${n === st.n ? 1 : 0.45}` });
      tx(X(st.n), Y(hands(st.n)) - 4, N(hands(st.n), 0), 8, 'middle', 'var(--text)', 700);
    } else {
      const X = i => 110 + i * 24, Y = j => 150 - j * 24;
      for (let i = 0; i <= 5; i++) { line(X(i), Y(0), X(i), Y(5), 'stroke:var(--muted);opacity:0.4'); line(X(0), Y(i), X(5), Y(i), 'stroke:var(--muted);opacity:0.4'); }
      for (let i = 0; i <= 5; i++) for (let j = 0; j <= 5; j++) { const tgt = i === st.gm && j === st.gn; if (st.hide && tgt) { s.el('circle', { cx: X(i), cy: Y(j), r: 8, style: 'fill:var(--bg);stroke:#d0632c' }); tx(X(i), Y(j) + 3.5, '?', 10, 'middle', '#d0632c', 700); continue; } if (i > st.gm || j > st.gn || (st.hide && (i > 1 || j > 1))) continue; s.el('circle', { cx: X(i), cy: Y(j), r: 8, style: 'fill:var(--bg);stroke:' + (tgt ? '#d0632c' : 'var(--line)') }); tx(X(i), Y(j) + 3.5, N(binom(i + j, i), 0), tgt ? 10 : 9, 'middle', tgt ? '#d0632c' : 'var(--text)', tgt ? 700 : 600); }
      tx(60, Y(0) + 3, 'Start', 8, 'middle', 'var(--text)', 600);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'al', 'typ', 'px', 'py', 'hilfe', 'n', 'gm', 'gn'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { para: [V3(0.05, 0.5, 0.35), V3(0, 0, 0)], mitte: [V3(0, 0.55, 0.4), V3(0, 0, 0)], hand: [V3(0, 0.35, 0.45), V3(0, 0.03, 0)], gitter: [V3(0.05, 0.5, 0.45), V3(0, 0, -0.02)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.para[0], target: CAM.para[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const bar = (p, q, w, h, color) => { const d = q.clone().sub(p), L = d.length(); const m = add(new THREE.BoxGeometry(L, h, w), mat(color)); m.position.copy(p).add(q).multiplyScalar(0.5); m.rotation.y = -Math.atan2(d.z, d.x); return m; };
  const sector = (c, r, a0, a1, color) => { const g = new THREE.CircleGeometry(r, 24, a0 * RAD, (a1 - a0) * RAD); g.rotateX(-Math.PI / 2); const m = add(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6, side: THREE.DoubleSide })); m.position.set(c.x, 0.006, c.z); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.al, st.typ, st.px, st.py, st.hilfe, st.n, st.gm, st.gn, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'para') {
      const zA = -0.05, zB = 0.05, L = 0.36;
      [zA, zB].forEach(z => { [-0.008, 0.008].forEach(o => bar(V3(-L / 2, 0.004, z + o), V3(L / 2, 0.004, z + o), 0.003, 0.004, 0x6b6b6b)); for (let x = -L / 2; x <= L / 2; x += 0.02) add(new THREE.BoxGeometry(0.006, 0.002, 0.026), mat(0x7a5a3a), x, 0.001, z); });
      const al = st.al, dir = V3(Math.cos(al * RAD), 0, -Math.sin(al * RAD)), C = V3(0, 0, 0), k = 0.16 / Math.max(0.35, Math.sin(al * RAD));
      bar(C.clone().addScaledVector(dir, -k), C.clone().addScaledVector(dir, k), 0.03, 0.002, 0x9a9fa6);
      const P1 = V3(-Math.cos(al * RAD) / Math.sin(al * RAD) * zA, 0, zA), P2 = V3(-Math.cos(al * RAD) / Math.sin(al * RAD) * zB, 0, zB);
      sector(P1, 0.025, 0, al, 0xd0632c); label(0, P1.clone().add(V3(0.035, 0, -0.012)), 'α = ' + N(al, 0) + '°');
      if (!st.hide) { const t = st.typ; if (t === 'stufen') sector(P2, 0.025, 0, al, 0x2f6fae); else if (t === 'wechsel') sector(P2, 0.025, 180, 180 + al, 0x2f6fae); else sector(P1, 0.025, al, 180, 0x2f6fae);
        const Q = t === 'stufen' ? P2.clone().add(V3(0.035, 0, -0.012)) : t === 'wechsel' ? P2.clone().add(V3(-0.04, 0, 0.015)) : P1.clone().add(V3(-0.03, 0, -0.02)); label(1, Q, N(pairAng(al, t), 0) + '°'); }
    } else if (Mo === 'mitte') {
      const s = 0.03, P = (u, v, h = 0) => V3(u * s, h, -v * s);
      add(new THREE.BoxGeometry(0.3, 0.002, 0.3), mat(0x8fb07a, { roughness: 1 }), 0, 0.001, 0);
      Object.entries(HOUSES).forEach(([k, [u, v]], i) => { add(new THREE.BoxGeometry(0.03, 0.025, 0.03), mat(0xe8dcc8), u * s, 0.0145, -v * s); const r = add(new THREE.ConeGeometry(0.026, 0.018, 4), mat(0xa0522d), u * s, 0.036, -v * s); r.rotation.y = Math.PI / 4; label(i, P(u, v, 0.05), k); });
      const pp = P(st.px, st.py); add(new THREE.CylinderGeometry(0.016, 0.016, 0.004, 24), mat(0xe8c040), pp.x, 0.004, pp.z); add(new THREE.CylinderGeometry(0.002, 0.002, 0.03, 8), mat(0xd0632c), pp.x, 0.017, pp.z); label(3, pp.clone().add(V3(0, 0.035, 0)), 'P');
      if (!st.hide) Object.values(HOUSES).forEach(([u, v]) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([pp.clone().add(V3(0, 0.006, 0)), P(u, v, 0.006)]), new THREE.LineBasicMaterial({ color: 0x2f6fae })); dyn.add(l); });
      if (st.hilfe && !st.hide) { const ring = []; for (let i = 0; i <= 64; i++) { const t = i / 64 * Math.PI * 2; ring.push(V3(Math.sqrt(20) * s * Math.cos(t), 0.004, Math.sqrt(20) * s * Math.sin(t))); } dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(ring), new THREE.LineBasicMaterial({ color: 0x2a9d5a })));
        [[HOUSES.A, HOUSES.B], [HOUSES.B, HOUSES.C], [HOUSES.A, HOUSES.C]].forEach(([a, b]) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [b[1] - a[1], -(b[0] - a[0])], n = Math.hypot(...d); const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([P(m[0] - d[0] / n * 6, m[1] - d[1] / n * 6, 0.005), P(m[0] + d[0] / n * 6, m[1] + d[1] / n * 6, 0.005)]), new THREE.LineDashedMaterial({ color: 0x2a9d5a, dashSize: 0.01, gapSize: 0.006 })); l.computeLineDistances(); dyn.add(l); }); }
    } else if (Mo === 'hand') {
      const R = 0.11, n = st.n, pos = [];
      add(new THREE.CylinderGeometry(R * 0.6, R * 0.6, 0.004, 40), mat(0xb08a60), 0, 0.002, 0);
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, p = V3(R * Math.cos(a), 0, R * Math.sin(a)); pos.push(p); add(new THREE.CylinderGeometry(0.009, 0.009, 0.03, 12), mat([0x2f6fae, 0xd0632c, 0x2a9d5a, 0xa0522d, 0x7a4fa0][i % 5]), p.x, 0.015, p.z); add(new THREE.SphereGeometry(0.009, 12, 10), mat(0xe8b89a), p.x, 0.038, p.z); }
      if (!st.hide) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([pos[i].clone().add(V3(0, 0.022, 0)), pos[j].clone().add(V3(0, 0.022, 0))]), new THREE.LineBasicMaterial({ color: 0xd0632c, transparent: true, opacity: 0.6 })));
      label(0, V3(0, 0.07, 0), N(n, 0) + ' ' + T(L3('Personen', '人', 'people')));
    } else {
      const s = 0.05, O = V3(-0.125, 0, 0.125), P = (i, j, h = 0) => V3(O.x + i * s, h, O.z - j * s);
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) add(new THREE.BoxGeometry(s * 0.7, 0.012 + ((i * 7 + j * 3) % 4) * 0.006, s * 0.7), mat(0xd9d2c3), O.x + (i + 0.5) * s, 0.008, O.z - (j + 0.5) * s);
      for (let i = 0; i <= 5; i++) { bar(P(i, 0, 0.001), P(i, 5, 0.001), 0.008, 0.001, 0x9a9fa6); bar(P(0, i, 0.001), P(5, i, 0.001), 0.008, 0.001, 0x9a9fa6); }
      add(new THREE.SphereGeometry(0.008, 12, 10), mat(0x2f6fae), O.x, 0.008, O.z); label(0, P(0, 0, 0.02), 'Start');
      const tg = P(st.gm, st.gn); add(new THREE.CylinderGeometry(0.008, 0.008, 0.02, 12), mat(0xd0632c), tg.x, 0.01, tg.z); label(1, tg.clone().add(V3(0, 0.03, 0)), st.hide ? T(L3('Ziel', '目标', 'target')) : N(binom(st.gm + st.gn, st.gm), 0) + ' ' + T(L3('Wege', '条路线', 'routes')));
      if (!st.hide) { const pts = [P(0, 0, 0.004)]; for (let i = 1; i <= st.gm; i++) pts.push(P(i, 0, 0.004)); for (let j = 1; j <= st.gn; j++) pts.push(P(st.gm, j, 0.004)); for (let k = 1; k < pts.length; k++) bar(pts[k - 1], pts[k], 0.006, 0.003, 0xd0632c); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo6_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
