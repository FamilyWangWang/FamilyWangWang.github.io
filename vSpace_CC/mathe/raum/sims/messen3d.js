/* Messen und Berechnen (Kl. 7–10) – proportional/antiproportional, Pythagoras-Wassermodell, Höhenmessung mit dem Tangens, Kegelmantel.
   mode 'prop': aquarium, depth 10 cm. art 'prop': base 20 cm × 10 cm, water V litres (0.5 … 4) → h = 1000 V / 200 cm.
       art 'anti': V = 2 L fixed, base area A (100 … 400 cm², width A/10) → h = 2000 / A cm.
   mode 'pyth': triangle with sides a, b (cm) and angle γ between them; square trays (1 cm deep) on all three sides.
       pour: water from the trays on a and b is poured into the tray on c; fill = (a² + b²) / c², c² = a² + b² − 2ab cos γ.
   mode 'tan': tower 45 m high, measuring device on the ground at distance d (m), sight angle α (°): the sight line reaches
       d · tan α at the tower; hit when |d · tan α − 45| ≤ 1 m.
   mode 'kegel': sector with radius s (cm) and angle φ (°), rolled (roll) into a cone: r = s φ / 360, h = √(s² − r²),
       lateral area M = π r s.
   apply(cfg) keys: mode, art, V, A, a, b, g, pour, d, al, s, phi, roll, hide, reset, locked
   seen: 'pr:<V>' · 'an:<A>' · 'py:<a>:<b>:<g>:<0|1>' · 'ta:<d>:<al>' and 'hit:<d>' · 'ke:<s>:<phi>:<0|1>'
   Registers window.Sims.messen3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180, H_T = 45;
export const csq = (a, b, g) => a * a + b * b - 2 * a * b * Math.cos(g * RAD);
export const hit = (d, al) => Math.abs(d * Math.tan(al * RAD) - H_T) <= 1;
const r1 = x => Math.round(x * 10) / 10, f1 = x => N(r1(x), Number.isInteger(r1(x)) ? 0 : 1);
const STR = {
  art: L3('Versuch', '实验', 'Experiment'), artO: { prop: L3('Wasser nachfüllen', '加水', 'Add water'), anti: L3('Gefäß wechseln', '换容器', 'Change container') },
  V: L3('Wassermenge', '水量', 'Amount of water'), A: L3('Grundfläche', '底面积', 'Base area'),
  a: L3('Seite a', '边 a', 'Side a'), b: L3('Seite b', '边 b', 'Side b'), g: L3('Winkel γ zwischen a und b', 'a 与 b 的夹角 γ', 'Angle γ between a and b'), pour: L3('Wasser in das große Quadrat gießen', '把水倒进大正方形', 'Pour water into the large square'),
  d: L3('Entfernung zum Turm', '到塔的距离', 'Distance to the tower'), al: L3('Höhenwinkel α', '仰角 α', 'Angle of elevation α'),
  s: L3('Radius s des Kreisausschnitts', '扇形半径 s', 'Radius s of the sector'), phi: L3('Mittelpunktswinkel φ', '圆心角 φ', 'Central angle φ'), roll: L3('zum Kegel rollen', '卷成圆锥', 'Roll into a cone'),
  roP: L3('{V} L Wasser auf {A} cm² Grundfläche: Höhe {h} cm', '{V} L 水，底面积 {A} cm²：高度 {h} cm', '{V} L of water on a base of {A} cm²: height {h} cm'),
  roY: L3('a² = {a2} cm², b² = {b2} cm², c² = {c2} cm² (c = {c} cm) · a² + b² = {s} cm²', 'a² = {a2} cm²，b² = {b2} cm²，c² = {c2} cm²（c = {c} cm）· a² + b² = {s} cm²', 'a² = {a2} cm², b² = {b2} cm², c² = {c2} cm² (c = {c} cm) · a² + b² = {s} cm²'),
  voll: L3(' · Das große Quadrat ist genau voll.', ' · 大正方形正好装满。', ' · The large square is exactly full.'), ueber: L3(' · Es läuft über.', ' · 水溢出了。', ' · It overflows.'), nicht: L3(' · Es wird nicht voll ({p} %).', ' · 没有装满（{p} %）。', ' · It does not fill up ({p} %).'),
  roT: L3('d = {d} m, α = {a}°: Die Visierlinie erreicht den Turm in {h} m Höhe.', 'd = {d} m，α = {a}°：视线在 {h} m 高处到达塔。', 'd = {d} m, α = {a}°: the sight line reaches the tower at a height of {h} m.'),
  spitze: L3(' Sie trifft die Turmspitze.', ' 它对准了塔尖。', ' It hits the top of the tower.'), unter: L3(' Sie geht unter der Spitze vorbei.', ' 它从塔尖下方经过。', ' It passes below the top.'), ueberT: L3(' Sie geht über die Spitze hinweg.', ' 它从塔尖上方经过。', ' It passes above the top.'),
  roK: L3('s = {s} cm, φ = {p}°: Kegel mit r = {r} cm, h = {h} cm · Mantelfläche M = π · r · s = {M} cm²', 's = {s} cm，φ = {p}°：圆锥 r = {r} cm，h = {h} cm · 侧面积 M = π · r · s = {M} cm²', 's = {s} cm, φ = {p}°: cone with r = {r} cm, h = {h} cm · lateral area M = π · r · s = {M} cm²'),
  tP: L3('Wasserhöhe und Wassermenge', '水位与水量', 'Water height and amount of water'), tA: L3('Wasserhöhe und Grundfläche (2 L)', '水位与底面积（2 L）', 'Water height and base area (2 L)'),
  tY: L3('Flächen der drei Quadrate', '三个正方形的面积', 'Areas of the three squares'), tT: L3('Seitenansicht', '侧视图', 'Side view'), tK: L3('Kreisausschnitt und Kegel', '扇形与圆锥', 'Sector and cone'),
  turm: L3('Turm 45 m', '塔 45 m', 'Tower 45 m'), hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'prop', art: 'prop', V: 1, A: 200, a: 3, b: 4, g: 90, pour: false, d: 50, al: 30, s: 20, phi: 180, roll: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.art = Controls.segmented({ label: () => T(STR.art), value: st.art, options: ['prop', 'anti'].map(o => ({ value: o, label: () => T(STR.artO[o]) })), onChange: guard('art', v => { st.art = v; }) });
    ctl.V = sl('V', 0.5, 4, 0.5, v => N(v, 1) + ' L'); ctl.A = sl('A', 100, 400, 50, v => N(v, 0) + ' cm²');
    ctl.a = sl('a', 2, 8, 1, v => N(v, 0) + ' cm'); ctl.b = sl('b', 2, 8, 1, v => N(v, 0) + ' cm'); ctl.g = sl('g', 60, 120, 10, v => N(v, 0) + '°'); ctl.pour = tg('pour');
    ctl.d = sl('d', 20, 100, 5, v => N(v, 0) + ' m'); ctl.al = sl('al', 10, 70, 1, v => N(v, 0) + '°');
    ctl.s = sl('s', 10, 30, 1, v => N(v, 0) + ' cm'); ctl.phi = sl('phi', 30, 330, 10, v => N(v, 0) + '°'); ctl.roll = tg('roll');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ prop: ['art', st.art === 'prop' ? 'V' : 'A'], pyth: ['a', 'b', 'g', 'pour'], tan: ['d', 'al'], kegel: ['s', 'phi', 'roll'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'prop') { const Vv = st.art === 'prop' ? st.V : 2, A = st.art === 'prop' ? 200 : st.A; see(st.art === 'prop' ? `pr:${st.V}` : `an:${st.A}`);
      ro = T(STR.roP).replace('{V}', N(Vv, 1)).replace('{A}', N(A, 0)).replace('{h}', f1(1000 * Vv / A)); }
    else if (M === 'pyth') { see(`py:${st.a}:${st.b}:${st.g}:${st.pour ? 1 : 0}`); const c2 = csq(st.a, st.b, st.g), s2 = st.a * st.a + st.b * st.b, fr = s2 / c2;
      ro = T(STR.roY).replace('{a2}', N(st.a * st.a, 0)).replace('{b2}', N(st.b * st.b, 0)).replace('{c2}', f1(c2)).replace('{c}', f1(Math.sqrt(c2))).replace('{s}', N(s2, 0));
      if (st.pour) ro += Math.abs(fr - 1) < 0.005 ? T(STR.voll) : fr > 1 ? T(STR.ueber) : T(STR.nicht).replace('{p}', N(Math.round(fr * 100), 0)); }
    else if (M === 'tan') { see(`ta:${st.d}:${st.al}`); const h = st.d * Math.tan(st.al * RAD); if (hit(st.d, st.al)) see(`hit:${st.d}`);
      ro = T(STR.roT).replace('{d}', N(st.d, 0)).replace('{a}', N(st.al, 0)).replace('{h}', f1(h)) + T(hit(st.d, st.al) ? STR.spitze : h < H_T ? STR.unter : STR.ueberT); }
    else { see(`ke:${st.s}:${st.phi}:${st.roll ? 1 : 0}`); const r = st.s * st.phi / 360, h = Math.sqrt(st.s * st.s - r * r);
      ro = T(STR.roK).replace('{s}', N(st.s, 0)).replace('{p}', N(st.phi, 0)).replace('{r}', f1(r)).replace('{h}', f1(h)).replace('{M}', N(Math.round(Math.PI * r * st.s), 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = (xl, yl) => { line(50, 145, 310, 145, 'stroke:var(--muted)'); line(50, 145, 50, 25, 'stroke:var(--muted)'); tx(310, 139, xl, 7.5, 'end'); tx(46, 22, yl, 7.5, 'start'); };
    if (M === 'prop') {
      tx(170, 13, T(st.art === 'prop' ? STR.tP : STR.tA), 9.5, 'middle', 'var(--muted)', 600);
      if (st.art === 'prop') { const X = v => 50 + v / 4 * 250, Y = h => 145 - h * 5.5; axes('V in L', 'h in cm');
        for (const v of [1, 2, 3, 4]) tx(X(v), 156, N(v, 0), 7); for (const h of [5, 10, 15, 20]) tx(46, Y(h) + 3, N(h, 0), 7, 'end');
        if (!st.hide) { line(X(0), Y(0), X(4), Y(20), 'stroke:#2f6fae;stroke-width:1.6'); s.el('circle', { cx: X(st.V), cy: Y(5 * st.V), r: 4, style: 'fill:#d0632c' }); } }
      else { const X = a => 50 + (a - 0) / 400 * 250, Y = h => 145 - h * 5.5; axes('A in cm²', 'h in cm');
        for (const a of [100, 200, 300, 400]) tx(X(a), 156, N(a, 0), 7); for (const h of [5, 10, 15, 20]) tx(46, Y(h) + 3, N(h, 0), 7, 'end');
        if (!st.hide) { const pts = []; for (let a = 100; a <= 400; a += 10) pts.push(`${X(a)},${Y(2000 / a)}`); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:1.6' }); s.el('circle', { cx: X(st.A), cy: Y(2000 / st.A), r: 4, style: 'fill:#d0632c' }); }
        else tx(180, 90, '?', 16, 'middle', 'var(--text)', 700); }
    } else if (M === 'pyth') {
      tx(170, 13, T(STR.tY), 9.5, 'middle', 'var(--muted)', 600); const c2 = csq(st.a, st.b, st.g), k = 1.2;
      [[st.a * st.a, 'a²', '#2f8f5b'], [st.b * st.b, 'b²', '#2f6fae'], [c2, 'c²', '#d0632c']].forEach(([v, l, c], i) => { const y = 40 + i * 38;
        tx(40, y + 14, l, 9, 'end', 'var(--text)', 700); s.el('rect', { x: 46, y, width: v * k * 1.6 / 1.6, height: 22, style: `fill:${c};opacity:0.85` }); tx(50 + v * k, y + 15, f1(v) + ' cm²', 7.5, 'start', 'var(--text)', 600); });
      if (!st.hide) { const s2 = st.a * st.a + st.b * st.b; s.el('rect', { x: 46, y: 152, width: st.a * st.a * k, height: 6, style: 'fill:#2f8f5b' }); s.el('rect', { x: 46 + st.a * st.a * k, y: 152, width: st.b * st.b * k, height: 6, style: 'fill:#2f6fae' }); tx(50 + s2 * k, 159, 'a² + b²', 7, 'start'); }
    } else if (M === 'tan') {
      tx(170, 13, T(STR.tT), 9.5, 'middle', 'var(--muted)', 600); const X0 = 30, sc = 2.4, xT = X0 + st.d * sc, G = 150;
      line(10, G, 330, G, 'stroke:var(--muted)'); s.el('rect', { x: xT, y: G - H_T * sc * 0.95, width: 8, height: H_T * sc * 0.95, style: 'fill:#9a8a74' });
      const yS = h => G - h * sc * 0.95; const h = st.d * Math.tan(st.al * RAD);
      if (!st.hide) { const hc = Math.min(h, 62); line(X0, G, X0 + (hc / Math.tan(st.al * RAD)) * sc, yS(hc), 'stroke:#d0632c;stroke-width:1.5'); }
      s.el('path', { d: `M${X0 + 22} ${G} A22 22 0 0 0 ${X0 + 22 * Math.cos(st.al * RAD)} ${G - 22 * Math.sin(st.al * RAD)}`, style: 'fill:none;stroke:var(--text)' });
      tx(X0 + 26, G - 6, 'α', 8, 'start', 'var(--text)', 700); tx((X0 + xT) / 2, G + 12, 'd = ' + N(st.d, 0) + ' m', 7.5); tx(xT + 12, yS(H_T) + 8, '45 m', 7.5, 'start');
    } else {
      tx(170, 13, T(STR.tK), 9.5, 'middle', 'var(--muted)', 600); const k = Math.min(3.2, 66 / st.s), R = st.s * k, cx = 90, cy = 90;
      const a1 = -Math.PI / 2 - st.phi * RAD / 2, a2 = -Math.PI / 2 + st.phi * RAD / 2;
      s.el('circle', { cx, cy, r: R, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 3' });
      s.el('path', { d: `M${cx} ${cy} L${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} A${R} ${R} 0 ${st.phi > 180 ? 1 : 0} 1 ${cx + R * Math.cos(a2)} ${cy + R * Math.sin(a2)} Z`, style: 'fill:#e0b23a;opacity:0.85;stroke:#8a6a10' });
      tx(cx, cy + R + 10, 'φ = ' + N(st.phi, 0) + '°', 7.5);
      if (!st.hide) { const r = st.s * st.phi / 360, h = Math.sqrt(st.s * st.s - r * r), bx = 250, by = 145;
        s.el('path', { d: `M${bx - r * k} ${by} L${bx} ${by - h * k} L${bx + r * k} ${by} Z`, style: 'fill:#e0b23a;opacity:0.85;stroke:#8a6a10' });
        tx(bx, by + 11, 'r = ' + f1(r) + ' cm', 7.5); tx(bx + 6, by - h * k / 2, 'h', 8, 'start', 'var(--text)', 700); }
      else tx(250, 100, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'art', 'V', 'A', 'a', 'b', 'g', 'pour', 'd', 'al', 's', 'phi', 'roll'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { prop: [V(0.25, 0.45, 0.75), V(0, 0.13, 0)], pyth: [V(0, 0.62, 0.42), V(0, 0, -0.02)], tan: [V(0.45, 0.35, 1.25), V(0.45, 0.22, 0)], kegel: [V(0, 0.42, 0.5), V(0, 0.08, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.prop[0], target: CAM.prop[1], fov: 38, minDistance: 0.3, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const water = () => mat(0x4f97d6, { transparent: true, opacity: 0.72 });
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 6 }, () => bench.label(V(0, 0, 0), { offset: V(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const edges = (mesh, color = 0x34404c) => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color })); mesh.add(e); return mesh; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.art, st.V, st.A, st.a, st.b, st.g, st.pour, st.d, st.al, st.s, st.phi, st.roll, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'prop') {
      const u = 0.01, A = st.art === 'prop' ? 200 : st.A, Vv = st.art === 'prop' ? st.V : 2, w = A / 10, h = 1000 * Vv / A;
      edges(add(new THREE.BoxGeometry(w * u, 0.3, 10 * u), glass(), 0, 0.15 + 0.002, 0));
      add(new THREE.BoxGeometry(w * u, 0.004, 10 * u), mat(0x6a7480), 0, 0.002, 0);
      if (!st.hide) add(new THREE.BoxGeometry(w * u - 0.003, h * u, 10 * u - 0.003), water(), 0, 0.004 + h * u / 2, 0);
      label(0, V(w * u / 2 + 0.02, st.hide ? 0.15 : 0.004 + h * u, 0.05), st.hide ? 'h = ?' : 'h = ' + f1(h) + ' cm');
      label(1, V(0, 0.01, 10 * u / 2 + 0.02), N(w, 0) + ' cm × 10 cm');
    } else if (M === 'pyth') {
      const u = 0.2 / Math.max(st.a, st.b, Math.sqrt(csq(st.a, st.b, st.g))), g = st.g * RAD, Cp = V(0, 0, 0), Bp = V(st.a * u, 0, 0), Ap = V(st.b * u * Math.cos(g), 0, -st.b * u * Math.sin(g));
      const cen = Cp.clone().add(Bp).add(Ap).multiplyScalar(1 / 3), off = V(-cen.x, 0, -cen.z + 0.02);
      const g0 = new THREE.Group(); g0.position.copy(off); dyn.add(g0);
      const tri = new THREE.Shape([new THREE.Vector2(Cp.x, -Cp.z), new THREE.Vector2(Bp.x, -Bp.z), new THREE.Vector2(Ap.x, -Ap.z)]);
      const tm = add(new THREE.ShapeGeometry(tri), mat(0xf0e6cc, { side: THREE.DoubleSide }), 0, 0.012, 0, g0); tm.rotation.x = -Math.PI / 2;
      const c2 = csq(st.a, st.b, st.g), fr = (st.a * st.a + st.b * st.b) / c2, D = 0.03;
      const tray = (P, Q, R3, fill, col, key, li) => {
        const d = Q.clone().sub(P), L = d.length(), n = V(-d.z, 0, d.x).normalize(); if (n.dot(R3.clone().sub(P)) > 0) n.negate();
        const c = P.clone().add(Q).multiplyScalar(0.5).add(n.clone().multiplyScalar(L / 2)), rot = -Math.atan2(d.z, d.x);
        const box = edges(add(new THREE.BoxGeometry(L, D, L), glass(), c.x, D / 2, c.z, g0)); box.rotation.y = rot;
        const fl = add(new THREE.BoxGeometry(L, 0.003, L), mat(col, { transparent: true, opacity: 0.35 }), c.x, 0.0015, c.z, g0); fl.rotation.y = rot;
        if (fill > 0.001) { const wv = add(new THREE.BoxGeometry(L - 0.003, D * Math.min(fill, 1), L - 0.003), water(), c.x, 0.003 + D * Math.min(fill, 1) / 2, c.z, g0); wv.rotation.y = rot; }
        label(li, c.clone().add(off).add(V(0, D + 0.01, 0)), key);
      };
      const full = st.hide ? (st.pour ? 0 : 1) : 1;
      tray(Cp, Bp, Ap, st.pour ? 0 : 1, 0x2f8f5b, 'a²', 0); tray(Cp, Ap, Bp, st.pour ? 0 : 1, 0x2f6fae, 'b²', 1);
      tray(Bp, Ap, Cp, st.pour && !st.hide ? fr : 0, 0xd0632c, st.pour && !st.hide && fr > 1.005 ? 'c² · ' + T(STR.ueber).replace(' · ', '') : 'c²', 2);
      void full;
    } else if (M === 'tan') {
      const u = 0.01, H = H_T * u, xT = st.d * u;
      add(new THREE.BoxGeometry(1.4, 0.004, 0.5), mat(0x7fa35a), 0.45, 0.002, 0);
      add(new THREE.BoxGeometry(0.06, H - 0.08, 0.06), mat(0xb8a68a), xT, (H - 0.08) / 2, 0); const roof = add(new THREE.ConeGeometry(0.05, 0.08, 4), mat(0x8a3b2a), xT, H - 0.04, 0); roof.rotation.y = Math.PI / 4;
      add(new THREE.CylinderGeometry(0.004, 0.004, 0.006, 8), mat(0x333333), 0, 0.003, 0); add(new THREE.BoxGeometry(0.02, 0.006, 0.006), mat(0x333333), 0, 0.006, 0).rotation.z = st.al * RAD;
      if (!st.hide) { const h0 = st.d * Math.tan(st.al * RAD), f = Math.min(1, 75 / h0), h = h0 * f * u;
        const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0.004, 0), V(xT * f, 0.004 + h, 0)]), new THREE.LineBasicMaterial({ color: 0xd0632c })); dyn.add(ln);
        if (h <= 0.6) label(1, V(xT + 0.12, 0.004 + h, 0.04), f1(st.d * Math.tan(st.al * RAD)) + ' m'); }
      label(0, V(xT - 0.08, H + 0.1, 0), T(STR.turm)); label(2, V(xT / 2, 0.01, 0.06), 'd = ' + N(st.d, 0) + ' m'); label(3, V(-0.04, 0.05, 0), 'α = ' + N(st.al, 0) + '°');
    } else {
      const u = 0.01, R = st.s * u, ph = st.phi * RAD, r = R * st.phi / 360, h = Math.sqrt(R * R - r * r);
      const m = mat(0xe0b23a, { side: THREE.DoubleSide, roughness: 0.7 });
      if (!st.roll || st.hide) { const sec = add(new THREE.CircleGeometry(R, 64, Math.PI / 2 - ph / 2, ph), m, 0, 0.004, 0); sec.rotation.x = -Math.PI / 2;
        const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 97 }, (_, i) => V(R * Math.cos(i / 96 * 2 * Math.PI), 0.003, R * Math.sin(i / 96 * 2 * Math.PI)))), new THREE.LineDashedMaterial({ color: 0x777777, dashSize: 0.01, gapSize: 0.008 })); ring.computeLineDistances(); dyn.add(ring);
        label(0, V(0, 0.01, -R * 0.5), 's = ' + N(st.s, 0) + ' cm'); label(1, V(0, 0.01, R * 0.2), 'φ = ' + N(st.phi, 0) + '°'); }
      else { add(new THREE.ConeGeometry(r, h, 64, 1, true), m, 0, h / 2, 0);
        label(0, V(r * 0.7, h * 0.55, r * 0.7), 's = ' + N(st.s, 0) + ' cm'); label(1, V(0, 0.01, r + 0.02), 'r = ' + f1(st.s * st.phi / 360) + ' cm'); label(2, V(0, h + 0.02, 0), 'h = ' + f1(Math.sqrt(st.s * st.s - (st.s * st.phi / 360) ** 2)) + ' cm'); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.messen3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
