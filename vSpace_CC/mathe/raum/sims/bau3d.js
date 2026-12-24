/* Bauen und Rechnen (Kl. 7–10) – Wurzeln am Würfel, Steigung in Prozent, zusammengesetzte Körper, Sinus und Kosinus an der Leiter.
   mode 'wurzel': art 'quadrat' (square of side a, A = a²) or 'wuerfel' (cube of edge a, V = a³); a in cm, 1 … 10, step 0.1.
   mode 'steig': ramp with horizontal run x (m) and height h (m): gradient h / x in %, angle atan(h / x).
   mode 'verbund': form 'haus' (cuboid 8 × 6 × 5 m + gable roof of height p over width 6, length 8),
       'silo' (cylinder r 2 m, h 8 m + cone of height p), 'turm' (cube 4 m + pyramid of height p),
       'loch' (cuboid 10 × 10 × 4 cm minus a cylindrical hole of radius p, depth 4 cm). zer: pull the parts apart.
   mode 'trig': ladder of length c (m) against a wall at angle α (°) to the ground: h = c · sin α, x = c · cos α.
   apply(cfg) keys: mode, art, a, x, h, form, p, zer, c, al, hide, reset, locked
   seen: 'w:<art>:<a>' · 's:<x>:<h>' · 'v:<form>:<p>' · 't:<c>:<al>'
   Registers window.Sims.bau3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
const fx = (x, d = 1) => { const r = rd(x, d); return N(r, Number.isInteger(r) ? 0 : (Number.isInteger(r * 10) ? 1 : d)); };
const eqV = a => Math.abs(Math.round(a ** 3 * 1000) % 100) ? '≈' : '=';   // V is shown with 1 decimal
export const parts = (form, p) => ({
  haus: [8 * 6 * 5, 0.5 * 6 * p * 8], silo: [Math.PI * 4 * 8, Math.PI * 4 * p / 3], turm: [64, 16 * p / 3], loch: [400, -Math.PI * p * p * 4]
})[form];
export const vol = (form, p) => parts(form, p).reduce((s, v) => s + v, 0);
const UNIT = { haus: 'm³', silo: 'm³', turm: 'm³', loch: 'cm³' };
const STR = {
  art: L3('Körper', '图形', 'Shape'), artO: { quadrat: L3('Quadrat', '正方形', 'Square'), wuerfel: L3('Würfel', '正方体', 'Cube') },
  a: L3('Seitenlänge a', '边长 a', 'Side length a'), x: L3('Waagrechte Strecke', '水平距离', 'Horizontal distance'), h: L3('Höhenunterschied', '高度差', 'Difference in height'),
  form: L3('Körper', '物体', 'Solid'), formO: { haus: L3('Haus', '房子', 'House'), silo: L3('Silo', '筒仓', 'Silo'), turm: L3('Turm', '塔', 'Tower'), loch: L3('Werkstück mit Loch', '带孔工件', 'Workpiece with hole') },
  p: { haus: L3('Dachhöhe', '屋顶高度', 'Roof height'), silo: L3('Höhe des Kegeldachs', '锥顶高度', 'Height of the cone roof'), turm: L3('Höhe der Pyramide', '棱锥高度', 'Height of the pyramid'), loch: L3('Radius des Lochs', '孔的半径', 'Radius of the hole') },
  zer: L3('in Teilkörper zerlegen', '拆成几部分', 'Split into parts'),
  c: L3('Leiterlänge', '梯子长度', 'Length of the ladder'), al: L3('Anstellwinkel α (zum Boden)', '倾角 α（与地面）', 'Angle α (to the ground)'),
  roQ: L3('Quadrat: a = {a} cm, A = a² = {A} cm² · also a = √{A}', '正方形：a = {a} cm，A = a² = {A} cm² · 所以 a = √{A}', 'Square: a = {a} cm, A = a² = {A} cm² · so a = √{A}'),
  roW: L3('Würfel: a = {a} cm, V = a³ {g} {V} cm³ · also a {g} ∛{V}', '正方体：a = {a} cm，V = a³ {g} {V} cm³ · 所以 a {g} ∛{V}', 'Cube: a = {a} cm, V = a³ {g} {V} cm³ · so a {g} ∛{V}'),
  roS: L3('Steigung = {h} m : {x} m = {m} % · Steigungswinkel {w}°', '坡度 = {h} m ÷ {x} m = {m} % · 坡角 {w}°', 'Gradient = {h} m ÷ {x} m = {m} % · angle {w}°'),
  roV: L3('{f}: {a} {s} {b} = {V} {u}', '{f}：{a} {s} {b} = {V} {u}', '{f}: {a} {s} {b} = {V} {u}'),
  roT: L3('Leiter {c} m, α = {a}°: Höhe h = {c} m · sin {a}° = {h} m · Abstand x = {c} m · cos {a}° = {x} m', '梯子 {c} m，α = {a}°：高度 h = {c} m · sin {a}° = {h} m · 距离 x = {c} m · cos {a}° = {x} m', 'Ladder {c} m, α = {a}°: height h = {c} m · sin {a}° = {h} m · distance x = {c} m · cos {a}° = {x} m'),
  tW: { quadrat: L3('A = a²: von a zu A und zurück', 'A = a²：由 a 到 A，再倒推', 'A = a²: from a to A and back'), wuerfel: L3('V = a³: von a zu V und zurück', 'V = a³：由 a 到 V，再倒推', 'V = a³: from a to V and back') },
  tS: L3('Steigungsdreieck', '坡度三角形', 'Gradient triangle'), tV: L3('Volumen aus Teilkörpern', '由几部分求体积', 'Volume from parts'), tT: L3('Rechtwinkliges Dreieck an der Wand', '墙边的直角三角形', 'Right triangle at the wall'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'wurzel', art: 'wuerfel', a: 3, x: 50, h: 5, form: 'haus', p: 3, zer: false, c: 6, al: 60, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); if (st.form === 'loch' && st.p > 4) { st.p = 4; ctl.p.set(4); } /* r = 5 would touch the side faces */ update(); };
    const sl = (k, min, max, step, fmt, lab) => Controls.slider({ label: lab || (() => T(STR[k])), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => T(STR[k + 'O'][o]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.art = sg('art', ['quadrat', 'wuerfel']); ctl.a = sl('a', 1, 10, 0.1, v => N(v, 1) + ' cm');
    ctl.x = sl('x', 10, 100, 10, v => N(v, 0) + ' m'); ctl.h = sl('h', 1, 20, 1, v => N(v, 0) + ' m');
    ctl.form = sg('form', ['haus', 'silo', 'turm', 'loch']); ctl.p = sl('p', 1, 5, 1, v => N(v, 0) + (st.form === 'loch' ? ' cm' : ' m'), () => T(STR.p[st.form]));
    ctl.zer = Controls.toggle({ label: () => T(STR.zer), value: st.zer, onChange: guard('zer', v => { st.zer = !!v; }) });
    ctl.c = sl('c', 2, 8, 0.5, v => N(v, 1) + ' m'); ctl.al = sl('al', 30, 85, 5, v => N(v, 0) + '°');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ wurzel: ['art', 'a'], steig: ['x', 'h'], verbund: ['form', 'p', 'zer'], trig: ['c', 'al'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'wurzel') { see(`w:${st.art}:${st.a}`); const a = N(st.a, Number.isInteger(st.a) ? 0 : 1);
      ro = st.art === 'quadrat' ? T(STR.roQ).replace('{a}', a).replace(/\{A\}/g, fx(st.a ** 2, 2)) : T(STR.roW).replace('{a}', a).replace(/\{V\}/g, fx(st.a ** 3, 1)).replace(/\{g\}/g, eqV(st.a)); }
    else if (Mo === 'steig') { see(`s:${st.x}:${st.h}`); ro = T(STR.roS).replace('{h}', N(st.h, 0)).replace('{x}', N(st.x, 0)).replace('{m}', fx(st.h / st.x * 100, 1)).replace('{w}', fx(Math.atan(st.h / st.x) / RAD, 1)); }
    else if (Mo === 'verbund') { see(`v:${st.form}:${st.p}`); const [a, b] = parts(st.form, st.p);
      ro = T(STR.roV).replace('{f}', T(STR.formO[st.form])).replace('{a}', fx(a, 1)).replace('{s}', b < 0 ? '−' : '+').replace('{b}', fx(Math.abs(b), 1)).replace('{V}', fx(vol(st.form, st.p), 1)).replace('{u}', UNIT[st.form]); }
    else { see(`t:${st.c}:${st.al}`); const c = N(st.c, Number.isInteger(st.c) ? 0 : 1);
      ro = T(STR.roT).replace(/\{c\}/g, c).replace(/\{a\}/g, N(st.al, 0)).replace('{h}', fx(st.c * Math.sin(st.al * RAD), 2)).replace('{x}', fx(st.c * Math.cos(st.al * RAD), 2)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = { wurzel: T(STR.tW[st.art]), steig: T(STR.tS), verbund: T(STR.tV), trig: T(STR.tT) }[Mo];
    tx(170, 13, title, 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'wurzel') {
      const k = st.art === 'quadrat' ? 2 : 3, Ym = 10 ** k, x0 = 50, y0 = 150, W = 250, H = 120;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)');
      [0, 2, 4, 6, 8, 10].forEach(a => tx(x0 + a / 10 * W, 160, N(a, 0), 7)); tx(x0 + W, 168, 'a (cm)', 7, 'end');
      [0, 0.5, 1].forEach(f => tx(x0 - 4, y0 - f * H + 3, N(f * Ym, 0), 7, 'end'));
      let d = ''; for (let i = 0; i <= 80; i++) { const a = 1 + i / 80 * 9; d += (i ? 'L' : 'M') + (x0 + a / 10 * W).toFixed(1) + ' ' + (y0 - a ** k / Ym * H).toFixed(1); }
      s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      if (st.hide) { tx(x0 + W / 2, y0 - H / 2, '?', 16, 'middle', 'var(--text)', 700); return; }
      const px = x0 + st.a / 10 * W, py = y0 - st.a ** k / Ym * H;
      line(x0, py, px, py, 'stroke:#d0632c;stroke-dasharray:3 3'); line(px, py, px, y0, 'stroke:#d0632c;stroke-dasharray:3 3'); s.el('circle', { cx: px, cy: py, r: 3.5, style: 'fill:#d0632c' });
    } else if (Mo === 'steig') {
      const x0 = 40, y0 = 140, sc = 2.6, X = st.x * sc, Hh = st.h * sc;
      line(x0, y0, x0 + 100 * sc, y0, 'stroke:var(--muted)');
      s.el('path', { d: `M${x0} ${y0} L${x0 + X} ${y0} L${x0 + X} ${y0 - Hh} Z`, style: 'fill:#2f6fae;fill-opacity:0.15;stroke:#2f6fae;stroke-width:2' });
      tx(x0 + X / 2, y0 + 11, 'x = ' + N(st.x, 0) + ' m', 7.5, 'middle', 'var(--text)', 600); tx(x0 + X + 4, y0 - Hh / 2 + 3, 'h = ' + N(st.h, 0) + ' m', 7.5, 'start', 'var(--text)', 600);
      if (st.hide) tx(x0 + X / 2, y0 - Hh / 2 - 12, '?', 14, 'middle', 'var(--text)', 700);
      else tx(x0 + X * 0.35, y0 - Hh * 0.35 - 8, fx(st.h / st.x * 100, 1) + ' %', 8.5, 'end', '#d0632c', 700);
    } else if (Mo === 'verbund') {
      const [a, b] = parts(st.form, st.p), tot = vol(st.form, st.p), mx = { haus: 400, silo: 130, turm: 100, loch: 400 }[st.form], x0 = 70, W = 240, u = UNIT[st.form];
      const bar = (y, v, col, lab) => { s.el('rect', { x: x0, y, width: Math.max(1, Math.abs(v) / mx * W), height: 18, style: `fill:${col}` }); tx(x0 - 4, y + 12, lab, 7.5, 'end'); tx(x0 + Math.abs(v) / mx * W + 4, y + 12, fx(Math.abs(v), 1) + ' ' + u, 7.5, 'start', 'var(--text)', 600); };
      const nm = { haus: ['Quader', 'Prisma'], silo: ['Zylinder', 'Kegel'], turm: ['Würfel', 'Pyramide'], loch: ['Quader', '− Zylinder'] }[st.form];
      const nmT = { Quader: L3('Quader', '长方体', 'cuboid'), Prisma: L3('Prisma', '棱柱', 'prism'), Zylinder: L3('Zylinder', '圆柱', 'cylinder'), Kegel: L3('Kegel', '圆锥', 'cone'), 'Würfel': L3('Würfel', '正方体', 'cube'), Pyramide: L3('Pyramide', '棱锥', 'pyramid'), '− Zylinder': L3('− Zylinder', '− 圆柱', '− cylinder') };
      bar(35, a, '#2f6fae', T(nmT[nm[0]])); bar(65, b, b < 0 ? '#d0632c' : '#3f9a5a', T(nmT[nm[1]]));
      line(x0, 95, x0 + W, 95, 'stroke:var(--muted)');
      if (st.hide) tx(x0 + 40, 118, '?', 14, 'middle', 'var(--text)', 700); else bar(105, tot, '#7a5aa8', '=');
    } else {
      const x0 = 70, y0 = 150, sc = 15, X = st.c * Math.cos(st.al * RAD) * sc, Hh = st.c * Math.sin(st.al * RAD) * sc, xw = x0 + 150;
      line(20, y0, 320, y0, 'stroke:var(--muted)'); line(xw, y0, xw, 25, 'stroke:var(--muted);stroke-width:3');
      s.el('path', { d: `M${xw - X} ${y0} L${xw} ${y0} L${xw} ${y0 - Hh} Z`, style: 'fill:#2f6fae;fill-opacity:0.12;stroke:#2f6fae;stroke-width:1.5' });
      line(xw - X, y0, xw, y0 - Hh, 'stroke:#8a5a2b;stroke-width:3');
      s.el('path', { d: `M${xw - 8} ${y0} L${xw - 8} ${y0 - 8} L${xw} ${y0 - 8}`, style: 'fill:none;stroke:var(--muted)' });
      tx(xw - X / 2 - 8, y0 - Hh / 2 - 4, 'c = ' + N(st.c, Number.isInteger(st.c) ? 0 : 1) + ' m', 7.5, 'end', 'var(--text)', 600); tx(xw - X + 16, y0 - 4, 'α', 8, 'start', 'var(--text)', 700);
      if (st.hide) { tx(xw + 12, y0 - Hh / 2, 'h = ?', 8, 'start', 'var(--text)', 700); tx(xw - X / 2, y0 + 11, 'x = ?', 8, 'middle', 'var(--text)', 700); }
      else { tx(xw + 6, y0 - Hh / 2, 'h = ' + fx(st.c * Math.sin(st.al * RAD), 2) + ' m', 7.5, 'start', 'var(--text)', 600); tx(xw - X / 2, y0 + 11, 'x = ' + fx(st.c * Math.cos(st.al * RAD), 2) + ' m', 7.5, 'middle', 'var(--text)', 600); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'art', 'a', 'x', 'h', 'form', 'p', 'zer', 'c', 'al'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { wurzel: [V3(0.45, 0.4, 0.6), V3(0.15, 0.1, 0.15)], steig: [V3(0.3, 0.3, 0.9), V3(0.3, 0.05, 0)], verbund: [V3(0.45, 0.45, 0.75), V3(0, 0.15, 0)], trig: [V3(-0.6, 0.32, 0.62), V3(-0.15, 0.2, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.wurzel[0], target: CAM.wurzel[1], fov: 38, minDistance: 0.3, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const segs = (pts, color, op = 1) => { const l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: op < 1, opacity: op })); dyn.add(l); return l; };
  const edges = (mesh, color = 0x1d2a3a) => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color })); mesh.add(e); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.art, st.a, st.x, st.h, st.form, st.p, st.zer, st.c, st.al, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'wurzel') {
      const u = 0.032, a = st.a * u, th = st.art === 'quadrat' ? 0.006 : a;
      const box = add(new THREE.BoxGeometry(a, th, a), mat(st.art === 'quadrat' ? 0x3f9a5a : 0x2f6fae, { transparent: true, opacity: 0.85 }), a / 2, th / 2, a / 2); edges(box);
      const g = [], n = Math.floor(st.a - 1e-9);
      for (let i = 1; i <= n; i++) { const q = i * u;
        g.push(V3(q, th + 0.0005, 0), V3(q, th + 0.0005, a), V3(0, th + 0.0005, q), V3(a, th + 0.0005, q));
        if (st.art === 'wuerfel') g.push(V3(q, 0, a + 0.0005), V3(q, th, a + 0.0005), V3(0, q, a + 0.0005), V3(a, q, a + 0.0005), V3(a + 0.0005, 0, q), V3(a + 0.0005, th, q), V3(a + 0.0005, q, 0), V3(a + 0.0005, q, a)); }
      if (!st.hide) { segs(g, 0xffffff, 0.55); label(0, V3(a / 2, 0, a + 0.02), 'a = ' + N(st.a, Number.isInteger(st.a) ? 0 : 1) + ' cm'); }
      else label(1, V3(a / 2, th + 0.03, a / 2), st.art === 'quadrat' ? 'A = ' + fx(st.a ** 2, 2) + ' cm²' : 'V ' + eqV(st.a) + ' ' + fx(st.a ** 3, 1) + ' cm³');
      if (!st.hide) label(1, V3(a / 2, th + 0.03, a / 2), st.art === 'quadrat' ? 'A = ' + fx(st.a ** 2, 2) + ' cm²' : 'V ' + eqV(st.a) + ' ' + fx(st.a ** 3, 1) + ' cm³');
    } else if (Mo === 'steig') {
      const u = 0.006, X = st.x * u, Hh = st.h * u, sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(X, 0); sh.lineTo(X, Hh); sh.lineTo(0, 0);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: false }); geo.translate(0, 0, -0.04);
      const ramp = add(geo, mat(0x9a8a70, { roughness: 0.9 })); edges(ramp);
      add(new THREE.BoxGeometry(0.7, 0.004, 0.3), mat(0x7fa25a, { roughness: 0.95 }), 0.3, -0.002, 0);
      const car = add(new THREE.BoxGeometry(0.03, 0.015, 0.025), mat(0xd0632c), X * 0.6, Hh * 0.6 + 0.009, 0); car.rotation.z = Math.atan(st.h / st.x);
      label(0, V3(X / 2, 0, 0.05), 'x = ' + N(st.x, 0) + ' m'); label(1, V3(X + 0.02, Hh / 2, 0.04), 'h = ' + N(st.h, 0) + ' m');
      if (!st.hide) label(2, V3(X * 0.45, Hh * 0.45 + 0.04, 0), fx(st.h / st.x * 100, 1) + ' %');
    } else if (Mo === 'verbund') {
      const F = st.form, p = st.p, gap = st.zer ? 0.08 : 0, c1 = mat(0x2f6fae, { transparent: true, opacity: 0.85 }), c2 = mat(0x3f9a5a, { transparent: true, opacity: 0.85 });
      if (F === 'haus') { const u = 0.03; const b = add(new THREE.BoxGeometry(8 * u, 5 * u, 6 * u), c1, 0, 2.5 * u, 0); edges(b);
        const sh = new THREE.Shape(); sh.moveTo(-3 * u, 0); sh.lineTo(3 * u, 0); sh.lineTo(0, p * u); sh.lineTo(-3 * u, 0);
        const g = new THREE.ExtrudeGeometry(sh, { depth: 8 * u, bevelEnabled: false }); g.translate(0, 0, -4 * u); const r = add(g, c2, 0, 5 * u + gap, 0); r.rotation.y = Math.PI / 2; edges(r);
        label(0, V3(4 * u + 0.02, 2.5 * u, 3 * u), '8 × 6 × 5 m'); label(1, V3(0, 5 * u + p * u + gap + 0.02, 0), 'h = ' + N(p, 0) + ' m'); }
      else if (F === 'silo') { const u = 0.022; const c = add(new THREE.CylinderGeometry(2 * u, 2 * u, 8 * u, 40), c1, 0, 4 * u, 0); edges(c, 0x16324f);
        const k = add(new THREE.ConeGeometry(2 * u, p * u, 40), c2, 0, 8 * u + p * u / 2 + gap, 0); void k;
        label(0, V3(2 * u + 0.03, 4 * u, 0), 'r = 2 m, h = 8 m'); label(1, V3(0, 8 * u + p * u + gap + 0.02, 0), 'h = ' + N(p, 0) + ' m'); }
      else if (F === 'turm') { const u = 0.04; const b = add(new THREE.BoxGeometry(4 * u, 4 * u, 4 * u), c1, 0, 2 * u, 0); edges(b);
        const py = add(new THREE.ConeGeometry(2 * Math.SQRT2 * u, p * u, 4), c2, 0, 4 * u + p * u / 2 + gap, 0); py.rotation.y = Math.PI / 4; edges(py);
        label(0, V3(2 * u + 0.03, 2 * u, 2 * u), 'a = 4 m'); label(1, V3(0, 4 * u + p * u + gap + 0.02, 0), 'h = ' + N(p, 0) + ' m'); }
      else { const u = 0.025, sh = new THREE.Shape(); sh.moveTo(-5 * u, -5 * u); sh.lineTo(5 * u, -5 * u); sh.lineTo(5 * u, 5 * u); sh.lineTo(-5 * u, 5 * u); sh.lineTo(-5 * u, -5 * u);
        const hole = new THREE.Path(); hole.absarc(0, 0, p * u, 0, 2 * Math.PI, true); sh.holes.push(hole);
        const g = new THREE.ExtrudeGeometry(sh, { depth: 4 * u, bevelEnabled: false, curveSegments: 40 }); const b = add(g, c1, 0, 0, 0); b.rotation.x = -Math.PI / 2; edges(b);
        if (st.zer) add(new THREE.CylinderGeometry(p * u, p * u, 4 * u, 40), mat(0xd0632c, { transparent: true, opacity: 0.85 }), 0, 2 * u + 0.13, 0);
        label(0, V3(5 * u + 0.03, 2 * u, 5 * u), '10 × 10 × 4 cm'); label(1, V3(0, 4 * u + (st.zer ? 0.2 : 0.02), 0), 'r = ' + N(p, 0) + ' cm'); }
      if (!st.hide) label(2, V3(-0.17, 0.02, 0.15), 'V = ' + fx(vol(F, p), 1) + ' ' + UNIT[F]);
    } else {
      const u = 0.062, c = st.c * u, al = st.al * RAD, X = c * Math.cos(al), Hh = c * Math.sin(al);
      add(new THREE.BoxGeometry(0.02, 0.52, 0.4), mat(0xc9b89a, { roughness: 0.9 }), 0.01, 0.26, 0);
      add(new THREE.BoxGeometry(0.6, 0.004, 0.4), mat(0x7f8a6a, { roughness: 0.95 }), -0.3, -0.002, 0);
      const lad = new THREE.Group(); lad.position.set(-X, 0, 0); lad.rotation.z = -(Math.PI / 2 - al); dyn.add(lad);
      for (const z of [-0.025, 0.025]) add(new THREE.BoxGeometry(0.008, c, 0.008), mat(0x8a5a2b), 0, c / 2, z, lad);
      for (let k = 1; k < st.c * 4; k++) add(new THREE.CylinderGeometry(0.003, 0.003, 0.05, 8), mat(0x8a5a2b), 0, k * u / 4, 0, lad).rotation.x = Math.PI / 2;
      segs([V3(0, 0, 0.06), V3(0, Hh, 0.06), V3(-X, 0, 0.06), V3(0, 0, 0.06)], 0x2f6fae, 0.8);
      label(0, V3(-X / 2 - 0.06, Hh / 2 + 0.03, 0.03), 'c = ' + N(st.c, Number.isInteger(st.c) ? 0 : 1) + ' m'); label(1, V3(-X - 0.04, 0.01, 0.06), 'α = ' + N(st.al, 0) + '°');
      if (!st.hide) { label(2, V3(0.03, Hh / 2, 0.06), 'h = ' + fx(st.c * Math.sin(al), 2) + ' m'); label(3, V3(-X / 2, -0.01, 0.1), 'x = ' + fx(st.c * Math.cos(al), 2) + ' m'); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.bau3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
