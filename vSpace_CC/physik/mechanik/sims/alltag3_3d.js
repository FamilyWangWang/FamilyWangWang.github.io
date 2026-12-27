/* Alltagsphysik 3 (Kl. 7–10): Eiswürfel, Luftdruck in der Höhe, Flaschentaucher, Waage im Fahrstuhl.
   mode 'eis': 300 g drink at 25 °C, n cubes of 20 g; art 'eis' (ice at 0 °C, melting heat 334 J/g) or 'wasser' (water at 0 °C); c = 4,19 J/(g·K).
       Mixing temperature T = (300 · c · 25 − n · 20 · L) / (c · (300 + 20 n)) for ice (if < 0: T = 0 °C, ice left), T = 300 · 25 / (300 + 20 n) for water.
   mode 'hoehe': altitude h (m); p = 1013 hPa · e^(−h / 8400); a crisp packet holding 1 L of air when sealed at 'tal' (0 m) or 'berg' (3000 m): V = p_seal / p.
   mode 'taucher': Cartesian diver: glass 1,5 cm³, mass 5,0 g, air bubble V0 (cm³) at 1 bar; squeezing raises the pressure by dp (bar):
       V_air = V0 / (1 + dp); it floats while 1,5 + V_air > 5,0.
   mode 'lift': person 50 kg on bathroom scales in a lift with acceleration a (m/s², upwards positive): reading = 50 · (9,81 + a) / 9,81 kg.
   apply(cfg) keys: mode, n, art, h, seal, dp, V0, a, hide, reset, locked
   seen: 'e:<art>:<n>' · 'h:<h>:<seal>' · 't:<V0>:<dp>' · 'l:<a>'
   Registers window.Sims.alltag3_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d, f1 = x => { const r = rd(x, 1); return N(r, Number.isInteger(r) ? 0 : 1); };
const C = 4.19, LF = 334;
export function mixT(art, n) {
  if (art === 'wasser') return { T: 300 * 25 / (300 + 20 * n), ice: 0 };
  const T0 = (300 * C * 25 - n * 20 * LF) / (C * (300 + 20 * n));
  return T0 >= 0 ? { T: T0, ice: 0 } : { T: 0, ice: n * 20 - 300 * C * 25 / LF };
}
export const press = h => 1013 * Math.exp(-h / 8400);
export const bagV = (h, seal) => press(seal === 'berg' ? 3000 : 0) / press(h);
export const diverAir = (V0, dp) => V0 / (1 + dp), floats = (V0, dp) => 1.5 + diverAir(V0, dp) > 5.0;
export const liftKg = a => 50 * (9.81 + a) / 9.81;
const STR = {
  n: L3('Anzahl Würfel (je 20 g)', '冰块数（每块 20 g）', 'Number of cubes (20 g each)'), art: L3('Würfel aus', '冰块是', 'Cubes made of'), artO: { eis: L3('Eis, 0 °C', '冰，0 °C', 'ice, 0 °C'), wasser: L3('Wasser, 0 °C', '水，0 °C', 'water, 0 °C') },
  h: L3('Höhe über dem Meer', '海拔高度', 'Height above sea level'), seal: L3('Tüte verschlossen', '袋子封口地点', 'Packet sealed'), sealO: { tal: L3('im Tal (0 m)', '在山谷（0 m）', 'in the valley (0 m)'), berg: L3('auf dem Berg (3000 m)', '在山上（3000 m）', 'on the mountain (3000 m)') },
  dp: L3('Flasche drücken: Überdruck', '捏瓶子：增加的压强', 'Squeeze the bottle: extra pressure'), V0: L3('Luftblase im Taucher', '浮沉子中的气泡', 'Air bubble in the diver'),
  a: L3('Beschleunigung des Fahrstuhls (aufwärts +)', '电梯的加速度（向上为 +）', 'Acceleration of the lift (upwards +)'),
  roE: L3('Mischtemperatur {T} °C', '混合温度 {T} °C', 'Mixing temperature {T} °C'), roEi: L3(' · {m} g Eis schwimmen noch', ' · 还有 {m} g 冰未化', ' · {m} g of ice still floating'),
  roH: L3('p ≈ {p} hPa · Luft in der Tüte: {v} L', 'p ≈ {p} hPa · 袋中空气：{v} L', 'p ≈ {p} hPa · air in the packet: {v} L'), praell: L3(' · Die Tüte ist prall gespannt.', ' · 袋子鼓得紧绷绷的。', ' · The packet is puffed up tight.'), knautsch: L3(' · Die Tüte ist zusammengedrückt.', ' · 袋子被压瘪了。', ' · The packet is squashed.'),
  roT: L3('Luftblase {v} cm³ · ganz untergetaucht: Auftrieb wie {b} g Wasser, Taucher 5,0 g · {s}', '气泡 {v} cm³ · 完全浸没时浮力相当于 {b} g 水，浮沉子 5.0 g · {s}', 'Air bubble {v} cm³ · fully submerged: buoyancy like {b} g of water, diver 5.0 g · {s}'),
  steigt: L3('Er schwimmt oben.', '它浮在上面。', 'It floats at the top.'), sinkt: L3('Er sinkt.', '它下沉。', 'It sinks.'),
  roL: L3('a = {a} m/s² · Die Waage zeigt {k} kg.', 'a = {a} m/s² · 秤的读数为 {k} kg。', 'a = {a} m/s² · the scales show {k} kg.'),
  tE: L3('Endtemperatur des Getränks', '饮料的最终温度', 'Final temperature of the drink'), tH: L3('Luftdruck und Höhe', '气压与高度', 'Air pressure and height'), tT: L3('Gewicht und Auftrieb des Tauchers', '浮沉子的重量与浮力', 'Weight and buoyancy of the diver'), tL: L3('Anzeige der Waage', '秤的读数', 'Reading of the scales'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'eis', n: 0, art: 'eis', h: 0, seal: 'tal', dp: 0, V0: 4, a: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.n = sl('n', 0, 8, 1, v => N(v, 0)); ctl.art = sg('art', ['eis', 'wasser'], o => T(STR.artO[o]));
    ctl.h = sl('h', 0, 3000, 250, v => N(v, 0) + ' m'); ctl.seal = sg('seal', ['tal', 'berg'], o => T(STR.sealO[o]));
    ctl.dp = sl('dp', 0, 0.3, 0.05, v => N(v, 2) + ' bar'); ctl.V0 = sg('V0', [3.8, 4, 4.5], o => f1(o) + ' cm³');
    ctl.a = sl('a', -3, 3, 0.5, v => f1(v) + ' m/s²');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ eis: ['n', 'art'], hoehe: ['h', 'seal'], taucher: ['dp', 'V0'], lift: ['a'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'eis') { see(`e:${st.art}:${st.n}`); const r = mixT(st.art, st.n); ro = T(STR.roE).replace('{T}', f1(r.T)) + (r.ice > 0 ? T(STR.roEi).replace('{m}', N(Math.round(r.ice), 0)) : ''); }
    else if (Mo === 'hoehe') { see(`h:${st.h}:${st.seal}`); const v = bagV(st.h, st.seal); ro = T(STR.roH).replace('{p}', N(Math.round(press(st.h)), 0)).replace('{v}', N(rd(v, 2), 2)) + (v >= 1.25 ? T(STR.praell) : v <= 0.8 ? T(STR.knautsch) : ''); }
    else if (Mo === 'taucher') { see(`t:${st.V0}:${st.dp}`); const v = diverAir(st.V0, st.dp); ro = T(STR.roT).replace('{v}', N(rd(v, 2), 2)).replace('{b}', N(rd(1.5 + v, 2), 2)).replace('{s}', T(floats(st.V0, st.dp) ? STR.steigt : STR.sinkt)); }
    else { see(`l:${st.a}`); ro = T(STR.roL).replace('{a}', f1(st.a)).replace('{k}', f1(liftKg(st.a))); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ eis: 'tE', hoehe: 'tH', taucher: 'tT', lift: 'tL' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const x0 = 50, y0 = 145, W = 260, H = 110, axes = () => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    const dot = (x, y, lab) => { s.el('circle', { cx: x, cy: y, r: 4, style: 'fill:#d0632c' }); tx(x + 6, y - 6, lab, 8, 'start', 'var(--text)', 700); };
    if (Mo === 'eis') {
      axes(); const X = n => x0 + n / 8 * W, Y = t => y0 - t / 25 * H;
      for (let n = 0; n <= 8; n += 2) tx(X(n), y0 + 11, N(n, 0), 7); [0, 5, 10, 15, 20, 25].forEach(t => tx(x0 - 4, Y(t) + 3, N(t, 0) + ' °C', 7, 'end'));
      line(x0, Y(5), x0 + W, Y(5), 'stroke:#e0a020;stroke-dasharray:4 3');
      if (!st.hide) { ['wasser', 'eis'].forEach(a => { const pts = []; for (let n = 0; n <= 8; n++) pts.push(X(n) + ',' + Y(mixT(a, n).T)); s.el('polyline', { points: pts.join(' '), style: `fill:none;stroke:${a === 'eis' ? '#2f6fae' : 'var(--muted)'};stroke-width:${a === st.art ? 2.2 : 1};opacity:${a === st.art ? 1 : 0.6}` }); });
        dot(X(st.n), Y(mixT(st.art, st.n).T), f1(mixT(st.art, st.n).T) + ' °C'); }
      else tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'hoehe') {
      axes(); const X = h => x0 + h / 3000 * W, Y = p => y0 - (p - 600) / 450 * H;
      [0, 1000, 2000, 3000].forEach(h => tx(X(h), y0 + 11, N(h, 0) + ' m', 7)); [700, 800, 900, 1000].forEach(p => tx(x0 - 4, Y(p) + 3, N(p, 0), 7, 'end')); tx(x0 - 4, y0 - H - 4, 'hPa', 7, 'end');
      if (!st.hide) { const pts = []; for (let h = 0; h <= 3000; h += 100) pts.push(X(h) + ',' + Y(press(h))); s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' }); dot(X(st.h), Y(press(st.h)), N(Math.round(press(st.h)), 0) + ' hPa'); }
      else tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'taucher') {
      const X = g => x0 + g / 7 * W, v = diverAir(st.V0, st.dp), b = 1.5 + v;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); for (let g = 0; g <= 7; g++) tx(X(g), y0 + 11, N(g, 0) + ' g', 7);
      s.el('rect', { x: x0, y: 60, width: X(5) - x0, height: 18, style: 'fill:#8a8f96' }); tx(x0 + 4, 73, T(L3('Gewicht 5,0 g', '重量 5.0 g', 'weight 5.0 g')), 8, 'start', '#fff', 600);
      if (!st.hide) { s.el('rect', { x: x0, y: 90, width: X(b) - x0, height: 18, style: 'fill:#2f6fae' }); tx(x0 + 4, 103, T(L3('Auftrieb', '浮力', 'buoyancy')) + ' ' + N(rd(b, 2), 2) + ' g', 8, 'start', '#fff', 600); }
      line(X(5), 50, X(5), 120, 'stroke:#d0632c;stroke-dasharray:4 3');
    } else {
      const X = a => x0 + (a + 3) / 6 * W, Y = k => y0 - (k - 30) / 40 * H; axes();
      [-3, -1.5, 0, 1.5, 3].forEach(a => tx(X(a), y0 + 11, f1(a), 7)); [30, 40, 50, 60, 70].forEach(k => tx(x0 - 4, Y(k) + 3, N(k, 0) + ' kg', 7, 'end'));
      line(x0, Y(50), x0 + W, Y(50), 'stroke:var(--muted);stroke-dasharray:4 3');
      if (!st.hide) { s.el('polyline', { points: `${X(-3)},${Y(liftKg(-3))} ${X(3)},${Y(liftKg(3))}`, style: 'fill:none;stroke:#2f6fae;stroke-width:2' }); dot(X(st.a), Y(liftKg(st.a)), f1(liftKg(st.a)) + ' kg'); }
      else tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'n', 'art', 'h', 'seal', 'dp', 'V0', 'a'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { eis: [V3(0.15, 0.25, 0.42), V3(0, 0.08, 0)], hoehe: [V3(0.25, 0.25, 0.5), V3(0, 0.08, 0)], taucher: [V3(0.15, 0.22, 0.5), V3(0, 0.13, 0)], lift: [V3(0.5, 0.45, 0.9), V3(0, 0.3, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.eis[0], target: CAM.eis[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.n, st.art, st.h, st.seal, st.dp, st.V0, st.a, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'eis') {
      const R = 0.04, Hg = 0.14, r = mixT(st.art, st.n), lvl = 0.09 + st.n * 0.003;
      add(new THREE.CylinderGeometry(R, R * 0.85, Hg, 40, 1, true), glass(), 0, Hg / 2, 0); add(new THREE.CylinderGeometry(R * 0.85, R * 0.85, 0.004, 40), glass(), 0, 0.002, 0);
      add(new THREE.CylinderGeometry(R * 0.97, R * 0.84, lvl, 40), mat(0x7a3b1a, { transparent: true, opacity: 0.75, depthWrite: false }), 0, lvl / 2 + 0.002, 0);
      const showIce = st.art === 'eis' && (st.hide ? st.n : (r.ice > 0 ? Math.ceil(r.ice / 20) : 0));
      for (let i = 0; i < showIce; i++) { const a = i * 2.4; add(new THREE.BoxGeometry(0.018, 0.018, 0.018), mat(0xe8f6ff, { transparent: true, opacity: 0.75, roughness: 0.1 }), Math.cos(a) * 0.02, lvl - 0.004 + (i % 2) * 0.006, Math.sin(a) * 0.02).rotation.set(a, a * 0.7, 0); }
      label(0, V3(R + 0.03, lvl, 0), st.hide ? '? °C' : f1(r.T) + ' °C'); label(1, V3(-R - 0.04, 0.03, 0), N(st.n, 0) + ' × 20 g');
    } else if (Mo === 'hoehe') {
      const v = st.hide ? 1 : bagV(st.h, st.seal), s = Math.cbrt(v);
      add(new THREE.ConeGeometry(0.3, 0.25, 4), mat(0x7d8a6a, { roughness: 0.95 }), -0.35, 0.125, -0.4);
      add(new THREE.ConeGeometry(0.06, 0.05, 4), mat(0xffffff, { roughness: 0.9 }), -0.35, 0.225, -0.4);
      const bag = add(new THREE.SphereGeometry(0.05, 32, 16), mat(0xd0632c, { metalness: 0.5, roughness: 0.35 }), 0, 0.07, 0);
      bag.scale.set(0.9 * s, 1.15 * s * (v < 0.85 ? 0.8 : 1), 0.35 * s * (v >= 1.25 ? 1.35 : v < 0.85 ? 0.6 : 1));
      add(new THREE.BoxGeometry(0.09, 0.008, 0.02), mat(0xb04a20), 0, 0.07 + 0.058 * s, 0);
      label(0, V3(0.09, 0.07, 0), N(st.h, 0) + ' m'); if (!st.hide) label(1, V3(0, 0.15 + 0.03 * s, 0), N(Math.round(press(st.h)), 0) + ' hPa');
    } else if (Mo === 'taucher') {
      const sq = 1 - st.dp * 0.25, R = 0.04 * sq, Hb = 0.24;
      add(new THREE.CylinderGeometry(R, R, Hb, 40, 1, true), glass(), 0, Hb / 2, 0); add(new THREE.CylinderGeometry(0.012, R, 0.03, 30, 1, true), glass(), 0, Hb + 0.015, 0);
      add(new THREE.CylinderGeometry(R * 0.96, R * 0.96, Hb * 0.97, 40), mat(0x6fb6e6, { transparent: true, opacity: 0.3, depthWrite: false }), 0, Hb * 0.485, 0);
      const fl = st.hide ? true : floats(st.V0, st.dp), y = fl ? Hb - 0.035 : 0.03, v = st.hide ? st.V0 : diverAir(st.V0, st.dp);
      const g = new THREE.Group(); g.position.set(0, y, 0); dyn.add(g);
      add(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 20, 1, true), glass(), 0, 0, 0, g); add(new THREE.SphereGeometry(0.008, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), glass(), 0, 0.025, 0, g);
      const ah = 0.05 * v / 6; add(new THREE.CylinderGeometry(0.0075, 0.0075, ah, 20), mat(0xffffff, { transparent: true, opacity: 0.85 }), 0, 0.025 - ah / 2, 0, g);
      add(new THREE.SphereGeometry(0.008, 12, 8), mat(0xd0632c), 0, -0.028, 0, g);
      if (st.dp > 0) [-1, 1].forEach(sd => add(new THREE.BoxGeometry(0.02, 0.06, 0.03), mat(0xe8b89a, { roughness: 0.8 }), sd * (R + 0.012), Hb * 0.55, 0));
      label(0, V3(R + 0.04, Hb * 0.8, 0), '+' + N(st.dp, 2) + ' bar'); if (!st.hide) label(1, V3(0.03, y, 0.02), N(rd(v, 2), 2) + ' cm³');
    } else {
      const cab = new THREE.Group(); cab.position.set(0, 0.15 + Math.max(-0.08, Math.min(0.08, st.a * 0.02)), 0); dyn.add(cab);
      add(new THREE.BoxGeometry(0.4, 0.5, 0.35), mat(0xc0c5cc, { transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }), 0, 0.25, 0, cab);
      add(new THREE.BoxGeometry(0.4, 0.01, 0.35), mat(0x777b80), 0, 0, 0, cab);
      add(new THREE.BoxGeometry(0.1, 0.015, 0.1), mat(0xf2f2f2), 0, 0.012, 0, cab);
      add(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 16), mat(0x2f6fae), 0, 0.1, 0, cab); add(new THREE.SphereGeometry(0.03, 16, 12), mat(0xe8b89a), 0, 0.21, 0, cab);
      [-0.15, 0.15].forEach(x => add(new THREE.CylinderGeometry(0.002, 0.002, 0.5, 6), mat(0x555555), x, 0.75, 0, cab));
      if (st.a !== 0) { const ar = new THREE.ArrowHelper(V3(0, Math.sign(st.a), 0), V3(0.26, 0.25, 0), Math.abs(st.a) * 0.04, 0xd0632c, 0.03, 0.02); cab.add(ar); }
      if (!st.hide) label(0, V3(0.08, 0.04, 0.05), f1(liftKg(st.a)) + ' kg', cab); label(1, V3(0.3, 0.45, 0), 'a = ' + f1(st.a) + ' m/s²');
      if (!st.hide) lb[0].retarget(V3(0.08, cab.position.y + 0.04, 0.05));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag3_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
