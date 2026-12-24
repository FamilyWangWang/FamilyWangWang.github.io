/* Messen & Rechnen 4 (Kl. 7–10): zwei Kerzen (Gleichungssystem), Weg um ein Beet (quadratische Gleichung),
   Drehsymmetrie von Körpern, Würfeltürme (Terme aufstellen).
   mode 'kerzen': candle A 24 cm, burns 3 cm/h; candle B hB cm (16/18/20), burns 1 cm/h; time t (h, 0–8 step 0,5).
   mode 'beet': flower bed 6 m × 4 m with a path of width x all round; path area = (6+2x)(4+2x) − 24.
   mode 'dreh': body (quader 2-fold, dreiprisma 3, quadpyr 4, sechsprisma 6) turned about its vertical axis by angle (0–360, step 15).
   mode 'turm': n cubes as a tower ('turm': 4n+1 visible faces) or a row ('reihe': 3n+2); the faces on the table are not counted.
   apply(cfg) keys: mode, t, hB, x, body, ang, form, n, hide, reset, locked
   seen: 'k:<hB>:<t>' · 'b:<x>' · 'd:<body>:<ang>:<hit>' · 't:<form>:<n>'
   Registers window.Sims.mess4_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const f2 = x => { const r = Math.round(x * 100) / 100; return N(r, Number.isInteger(r) ? 0 : (Number.isInteger(r * 10) ? 1 : 2)); };
export const hA = t => 24 - 3 * t, hBt = (hB, t) => hB - t;
export const pathA = x => (6 + 2 * x) * (4 + 2 * x) - 24;
export const ORD = { quader: 2, dreiprisma: 3, quadpyr: 4, sechsprisma: 6 };
export const hit = (body, ang) => ang % 360 === 0 ? 1 : (ang % (360 / ORD[body]) === 0 ? 1 : 0);
export const faces = (form, n) => form === 'turm' ? 4 * n + 1 : 3 * n + 2;
const STR = {
  t: L3('Zeit seit dem Anzünden', '点燃后的时间', 'Time since lighting'), hB: L3('Kerze B anfangs', '蜡烛 B 起初高度', 'Candle B at the start'),
  x: L3('Breite des Wegs', '小路宽度', 'Width of the path'),
  body: L3('Körper', '立体', 'Solid'), bodyO: { quader: L3('Quader', '长方体', 'cuboid'), dreiprisma: L3('Dreiecksprisma', '三棱柱', 'triangular prism'), quadpyr: L3('quadr. Pyramide', '正四棱锥', 'square pyramid'), sechsprisma: L3('Sechseckprisma', '六棱柱', 'hexagonal prism') },
  ang: L3('Drehwinkel', '旋转角', 'Angle of rotation'),
  form: L3('Anordnung', '摆法', 'Arrangement'), formO: { turm: L3('Turm', '塔', 'tower'), reihe: L3('Reihe', '一排', 'row') }, n: L3('Anzahl Würfel n', '立方体个数 n', 'Number of cubes n'),
  roK: L3('Kerze A: {a} cm · Kerze B: {b} cm', '蜡烛 A：{a} cm · 蜡烛 B：{b} cm', 'Candle A: {a} cm · candle B: {b} cm'), gleich: L3(' · Beide sind gleich hoch!', ' · 两支一样高！', ' · Both are the same height!'),
  roB: L3('Außenmaß {l} m × {w} m · Fläche des Wegs: {a} m²', '外围尺寸 {l} m × {w} m · 小路面积：{a} m²', 'Outer size {l} m × {w} m · area of the path: {a} m²'),
  roD: L3('Drehung um {a}° · {s}', '旋转 {a}° · {s}', 'Rotation by {a}° · {s}'), deckJa: L3('Der Körper ist mit sich selbst deckungsgleich.', '立体与自身重合。', 'The solid coincides with itself.'), deckNein: L3('nicht deckungsgleich', '不重合', 'does not coincide'),
  roT: L3('{n} Würfel · sichtbare Flächen: {f}', '{n} 个立方体 · 可见面：{f}', '{n} cubes · visible faces: {f}'),
  tK: L3('Höhe der Kerzen', '蜡烛的高度', 'Height of the candles'), tB: L3('Fläche des Wegs', '小路的面积', 'Area of the path'), tD: L3('Deckungsgleiche Lagen', '重合的位置', 'Positions that coincide'), tT: L3('Sichtbare Flächen', '可见面数', 'Visible faces'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'kerzen', t: 0, hB: 16, x: 0, body: 'dreiprisma', ang: 0, form: 'turm', n: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.t = sl('t', 0, 8, 0.5, v => f2(v) + ' h'); ctl.hB = sg('hB', [16, 18, 20], o => N(o, 0) + ' cm');
    ctl.x = sl('x', 0, 3, 0.25, v => f2(v) + ' m');
    ctl.body = sg('body', ['quader', 'dreiprisma', 'quadpyr', 'sechsprisma'], o => T(STR.bodyO[o])); ctl.ang = sl('ang', 0, 360, 15, v => N(v, 0) + '°');
    ctl.form = sg('form', ['turm', 'reihe'], o => T(STR.formO[o])); ctl.n = sl('n', 1, 10, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ kerzen: ['t', 'hB'], beet: ['x'], dreh: ['body', 'ang'], turm: ['form', 'n'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'kerzen') { see(`k:${st.hB}:${st.t}`); const a = hA(st.t), b = hBt(st.hB, st.t); ro = T(STR.roK).replace('{a}', f2(Math.max(0, a))).replace('{b}', f2(b)) + (a === b ? T(STR.gleich) : ''); }
    else if (Mo === 'beet') { see(`b:${st.x}`); ro = T(STR.roB).replace('{l}', f2(6 + 2 * st.x)).replace('{w}', f2(4 + 2 * st.x)).replace('{a}', f2(pathA(st.x))); }
    else if (Mo === 'dreh') { const h = hit(st.body, st.ang); see(`d:${st.body}:${st.ang}:${h}`); ro = T(STR.roD).replace('{a}', N(st.ang, 0)).replace('{s}', T(h ? STR.deckJa : STR.deckNein)); }
    else { see(`t:${st.form}:${st.n}`); ro = T(STR.roT).replace('{n}', N(st.n, 0)).replace('{f}', N(faces(st.form, st.n), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ kerzen: 'tK', beet: 'tB', dreh: 'tD', turm: 'tT' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const x0 = 50, y0 = 145, W = 260, H = 110, axes = () => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    const dot = (x, y, lab, c = '#d0632c') => { s.el('circle', { cx: x, cy: y, r: 4, style: 'fill:' + c }); if (lab) tx(x + 6, y - 6, lab, 8, 'start', 'var(--text)', 700); };
    const q = () => tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    if (Mo === 'kerzen') {
      axes(); const X = t => x0 + t / 8 * W, Y = h => y0 - h / 24 * H;
      for (let t = 0; t <= 8; t += 2) tx(X(t), y0 + 11, N(t, 0) + ' h', 7); [0, 6, 12, 18, 24].forEach(h => tx(x0 - 4, Y(h) + 3, N(h, 0) + ' cm', 7, 'end'));
      if (st.hide) { q(); return; }
      s.el('polyline', { points: `${X(0)},${Y(24)} ${X(8)},${Y(0)}`, style: 'fill:none;stroke:#d0632c;stroke-width:2' });
      s.el('polyline', { points: `${X(0)},${Y(st.hB)} ${X(8)},${Y(st.hB - 8)}`, style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      tx(X(0.3), Y(24) - 4, 'A', 8, 'start', '#d0632c', 700); tx(X(0.3), Y(st.hB) - 5, 'B', 8, 'start', '#2f6fae', 700);
      line(X(st.t), y0, X(st.t), y0 - H, 'stroke:var(--muted);stroke-dasharray:3 3');
      dot(X(st.t), Y(Math.max(0, hA(st.t))), '', '#d0632c'); dot(X(st.t), Y(hBt(st.hB, st.t)), '', '#2f6fae');
    } else if (Mo === 'beet') {
      axes(); const X = x => x0 + x / 3 * W, Y = a => y0 - a / 100 * H;
      [0, 1, 2, 3].forEach(x => tx(X(x), y0 + 11, N(x, 0) + ' m', 7)); [0, 25, 50, 75, 100].forEach(a => tx(x0 - 4, Y(a) + 3, N(a, 0) + ' m²', 7, 'end'));
      if (st.hide) { q(); return; }
      const pts = []; for (let x = 0; x <= 3.001; x += 0.1) pts.push(X(x) + ',' + Y(pathA(x))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      dot(X(st.x), Y(pathA(st.x)), f2(pathA(st.x)) + ' m²');
    } else if (Mo === 'dreh') {
      const cx = 170, cy = 90, R = 55; s.el('circle', { cx, cy, r: R, style: 'fill:none;stroke:var(--muted)' });
      // only positions already found are marked, so the diagram does not give the tasks away
      const k = ORD[st.body], found = a => st.seen.includes(`d:${st.body}:${a}:1`);
      const all = Array.from({ length: k - 1 }, (_, i) => (i + 1) * 360 / k).every(found);
      for (let a = 0; a < 360; a += 15) { const r = a * Math.PI / 180, on = hit(st.body, a) && (a === 0 || found(a)); s.el('circle', { cx: cx + R * Math.sin(r), cy: cy - R * Math.cos(r), r: on ? 4 : 1.6, style: 'fill:' + (on && !st.hide ? '#2a9d5a' : 'var(--muted)') }); if (on && !st.hide) tx(cx + (R + 13) * Math.sin(r), cy - (R + 13) * Math.cos(r) + 3, N(a, 0) + '°', 7, 'middle', 'var(--text)', 600); }
      const r = st.ang * Math.PI / 180; line(cx, cy, cx + R * Math.sin(r), cy - R * Math.cos(r), 'stroke:#d0632c;stroke-width:2');
      if (st.hide) tx(cx, cy + 4, '?', 14, 'middle', 'var(--text)', 700); else if (all) tx(cx, cy + 4, k + '×', 12, 'middle', 'var(--text)', 700);
    } else {
      axes(); const X = n => x0 + n / 10 * W, Y = f => y0 - f / 45 * H;
      [0, 2, 4, 6, 8, 10].forEach(n => tx(X(n), y0 + 11, N(n, 0), 7)); [0, 15, 30, 45].forEach(f => tx(x0 - 4, Y(f) + 3, N(f, 0), 7, 'end'));
      if (st.hide) { q(); return; }
      ['turm', 'reihe'].forEach(fm => { for (let n = 1; n <= 10; n++) s.el('circle', { cx: X(n), cy: Y(faces(fm, n)), r: fm === st.form ? 2.6 : 1.8, style: `fill:${fm === 'turm' ? '#d0632c' : '#2f6fae'};opacity:${fm === st.form ? 1 : 0.45}` }); });
      dot(X(st.n), Y(faces(st.form, st.n)), N(faces(st.form, st.n), 0), st.form === 'turm' ? '#d0632c' : '#2f6fae');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 't', 'hB', 'x', 'body', 'ang', 'form', 'n'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { kerzen: [V3(0.1, 0.2, 0.45), V3(0, 0.07, 0)], beet: [V3(0, 0.45, 0.45), V3(0, 0, 0)], dreh: [V3(0.12, 0.42, 0.42), V3(0, 0.05, 0)], turm: [V3(0.35, 0.3, 0.6), V3(0.12, 0.12, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.kerzen[0], target: CAM.kerzen[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const edges = (mesh, color = 0x1d2a3a) => { mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color }))); };
  const bodyGeo = b => {
    if (b === 'quader') return new THREE.BoxGeometry(0.14, 0.08, 0.07);
    if (b === 'quadpyr') { const g = new THREE.ConeGeometry(0.08, 0.11, 4); g.rotateY(Math.PI / 4); return g; }
    const k = b === 'dreiprisma' ? 3 : 6; return new THREE.CylinderGeometry(0.075, 0.075, 0.09, k);
  };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.t, st.hB, st.x, st.body, st.ang, st.form, st.n, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'kerzen') {
      const u = 0.006;
      [[-0.05, st.hide ? 24 : Math.max(0, hA(st.t)), 0xf2e3c2, 'A', 0.014], [0.05, st.hide ? st.hB : hBt(st.hB, st.t), 0xbcd6ee, 'B', 0.02]].forEach(([x, h, c, n, r], i) => {
        add(new THREE.CylinderGeometry(0.03, 0.03, 0.006, 24), mat(0x9a9fa6, { metalness: 0.5 }), x, 0.003, 0);
        if (h > 0) { add(new THREE.CylinderGeometry(r, r, h * u, 24), mat(c), x, 0.006 + h * u / 2, 0); add(new THREE.SphereGeometry(0.006, 12, 8), mat(0xffc040, { emissive: 0xff9020, emissiveIntensity: 1 }), x, 0.006 + h * u + 0.01, 0).scale.set(1, 1.8, 1); }
        label(i, V3(x, 0.006 + h * u + 0.03, 0), st.hide ? n : n + ': ' + f2(h) + ' cm');
      });
      if (!st.hide) label(2, V3(0, 0.2, 0), 't = ' + f2(st.t) + ' h');
    } else if (Mo === 'beet') {
      const s = 0.04, L = 6 + 2 * st.x, Wd = 4 + 2 * st.x;
      if (st.x > 0) add(new THREE.BoxGeometry(L * s, 0.004, Wd * s), mat(0xb8b2a6, { roughness: 0.95 }), 0, 0.002, 0);
      add(new THREE.BoxGeometry(6 * s, 0.01, 4 * s), mat(0x6b4a2b, { roughness: 1 }), 0, 0.005, 0);
      for (let i = 0; i < 12; i++) add(new THREE.SphereGeometry(0.008, 10, 8), mat([0xd0408a, 0xf2c230, 0xe05030][i % 3]), (i % 4 - 1.5) * 0.05, 0.016, (Math.floor(i / 4) - 1) * 0.045);
      label(0, V3(0, 0.02, 2 * s + 0.01), '6 m'); label(1, V3(3 * s + 0.01, 0.02, 0), '4 m');
      if (st.x > 0) label(2, V3(-3 * s - st.x * s / 2, 0.02, 0), 'x = ' + f2(st.x) + ' m');
    } else if (Mo === 'dreh') {
      const g = bodyGeo(st.body), y = st.body === 'quadpyr' ? 0.055 : (st.body === 'quader' ? 0.04 : 0.045);
      const ghost = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: 0x2a9d5a, transparent: true, opacity: 0.8 })); ghost.position.y = y; dyn.add(ghost);
      const grp = new THREE.Group(); grp.position.y = y; grp.rotation.y = -st.ang * Math.PI / 180; dyn.add(grp);
      const m = add(g, mat(0x6f9fd8, { transparent: true, opacity: 0.55, depthWrite: false }), 0, 0, 0, grp); edges(m);
      const p = new THREE.Vector3(); const pos = g.attributes.position; let best = -1e9;
      for (let i = 0; i < pos.count; i++) { const v = V3(pos.getX(i), pos.getY(i), pos.getZ(i)); const sc = v.x + v.y * 2 + v.z * 0.5; if (sc > best) { best = sc; p.copy(v); } }
      if (st.body === 'quadpyr') { let b2 = -1e9; for (let i = 0; i < pos.count; i++) { const v = V3(pos.getX(i), pos.getY(i), pos.getZ(i)); if (v.y < -0.05 && v.x + 0.3 * v.z > b2) { b2 = v.x + 0.3 * v.z; p.copy(v); } } }
      add(new THREE.SphereGeometry(0.008, 12, 8), mat(0xd0632c), p.x, p.y, p.z, grp);
      const ax = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(0, -0.01, 0), V3(0, 0.16, 0)]), new THREE.LineDashedMaterial({ color: 0x333333, dashSize: 0.01, gapSize: 0.006 })); ax.computeLineDistances(); dyn.add(ax);
      label(0, V3(0, 0.17, 0), N(st.ang, 0) + '°');
    } else {
      const a = 0.04, n = st.n;
      for (let i = 0; i < n; i++) { const m = add(new THREE.BoxGeometry(a * 0.995, a * 0.995, a * 0.995), mat(i % 2 ? 0xe0a040 : 0xd0632c), st.form === 'turm' ? 0 : i * a, st.form === 'turm' ? a / 2 + i * a : a / 2, 0); edges(m); }
      label(0, st.form === 'turm' ? V3(0, n * a + 0.01, 0) : V3((n - 1) * a / 2, a + 0.01, 0), 'n = ' + N(n, 0));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.mess4_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
