/* Alltagsphysik 5 (Kl. 7–10): Fallschirm, Wechselschaltung, Spannungsteiler, Sonnenkollektor.
   mode 'fall': mass m (60/80/100 kg), canopy area A (0–60 m², step 5); cw·A = 0.4 + 1.3·A; v_end = √(2mg / (ρ cwA)), ρ = 1.2 kg/m³.
   mode 'wechsel': two-way switches s1 (downstairs) and s2 (upstairs), each 'l' or 'r'; lamp on iff s1 = s2.
   mode 'poti': slide potentiometer 10 kΩ at 12 V, position x (0–100 %, step 10); last 'ohne' or 'lampe' (10 kΩ across the lower part).
   mode 'kollektor': collector area A (1–6 m²), time t (0–8 h); 800 W/m², efficiency 50 %, 200 L water from 15 °C: T = 15 + 0.5·800·A·3600·t / (200·4190).
   apply(cfg) keys: mode, m, A, s1, s2, x, last, ka, t, hide, reset, locked
   seen: 'fa:<m>:<A>' · 'we:<s1>:<s2>' · 'po:<last>:<x>' · 'ko:<ka>:<t>'
   Registers window.Sims.alltag5_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export const vEnd = (m, A) => Math.sqrt(2 * m * 9.81 / (1.2 * (0.4 + 1.3 * A)));
export function uOut(x, last) { const lo = x / 100 * 10, up = 10 - lo; if (last === 'ohne') return 12 * x / 100; const p = lo * 10 / (lo + 10); return 12 * p / (p + up); }
export const tempK = (A, t) => 15 + 0.5 * 800 * A * 3600 * t / (200 * 4190);
const STR = {
  m: L3('Masse mit Ausrüstung', '连装备的质量', 'Mass with equipment'), A: L3('Fläche des Fallschirms', '降落伞面积', 'Canopy area'),
  s1: L3('Schalter unten', '楼下开关', 'Switch downstairs'), s2: L3('Schalter oben', '楼上开关', 'Switch upstairs'),
  s1O: { l: L3('unten: links', '下：左', 'down: left'), r: L3('unten: rechts', '下：右', 'down: right') }, s2O: { l: L3('oben: links', '上：左', 'up: left'), r: L3('oben: rechts', '上：右', 'up: right') },
  x: L3('Schieberstellung', '滑片位置', 'Slider position'), last: L3('Am Ausgang', '输出端', 'At the output'), lastO: { ohne: L3('nichts angeschlossen', '不接负载', 'nothing connected'), lampe: L3('Lampe (10 kΩ)', '灯（10 kΩ）', 'lamp (10 kΩ)') },
  ka: L3('Kollektorfläche', '集热器面积', 'Collector area'), t: L3('Sonnenstunden', '日照时间', 'Hours of sunshine'),
  roF: L3('Endgeschwindigkeit {v} m/s ({k} km/h) · Luftwiderstand = Gewichtskraft = {F} N', '终极速度 {v} m/s（{k} km/h）· 空气阻力 = 重力 = {F} N', 'terminal speed {v} m/s ({k} km/h) · air resistance = weight = {F} N'),
  roW: L3('Lampe {z}', '灯 {z}', 'lamp {z}'), an: L3('an', '亮', 'on'), aus: L3('aus', '灭', 'off'),
  roP: L3('Ausgangsspannung {u} V von 12 V', '输出电压 {u} V（总电压 12 V）', 'output voltage {u} V of 12 V'),
  roK: L3('Wassertemperatur {T} °C · aufgenommene Wärme {Q} MJ', '水温 {T} °C · 吸收热量 {Q} MJ', 'water temperature {T} °C · heat absorbed {Q} MJ'),
  tF: L3('Endgeschwindigkeit und Schirmfläche', '终极速度与伞面积', 'Terminal speed and canopy area'), tW: L3('Schaltplan der Wechselschaltung', '双控电路图', 'Circuit of the two-way switching'),
  tP: L3('Spannungsteiler', '分压器', 'Voltage divider'), tK: L3('Temperatur im Speicher', '水箱温度', 'Temperature in the tank'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'fall', m: 80, A: 0, s1: 'l', s2: 'r', x: 50, last: 'ohne', ka: 2, t: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.m = sg('m', [60, 80, 100], o => N(o, 0) + ' kg'); ctl.A = sl('A', 0, 60, 5, v => N(v, 0) + ' m²');
    ctl.s1 = sg('s1', ['l', 'r'], o => T(STR.s1O[o])); ctl.s2 = sg('s2', ['l', 'r'], o => T(STR.s2O[o]));
    ctl.last = sg('last', ['ohne', 'lampe'], o => T(STR.lastO[o])); ctl.x = sl('x', 0, 100, 10, v => N(v, 0) + ' %');
    ctl.ka = sl('ka', 1, 6, 1, v => N(v, 0) + ' m²'); ctl.t = sl('t', 0, 8, 1, v => N(v, 0) + ' h');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ fall: ['m', 'A'], wechsel: ['s1', 's2'], poti: ['last', 'x'], kollektor: ['ka', 't'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'fall') { see(`fa:${st.m}:${st.A}`); const v = vEnd(st.m, st.A); ro = T(STR.roF).replace('{v}', N(v, 2)).replace('{k}', N(Math.round(v * 3.6), 0)).replace('{F}', N(Math.round(st.m * 9.81), 0)); }
    else if (Mo === 'wechsel') { see(`we:${st.s1}:${st.s2}`); ro = T(STR.roW).replace('{z}', T(st.s1 === st.s2 ? STR.an : STR.aus)); }
    else if (Mo === 'poti') { see(`po:${st.last}:${st.x}`); ro = T(STR.roP).replace('{u}', N(uOut(st.x, st.last), 2)); }
    else { see(`ko:${st.ka}:${st.t}`); ro = T(STR.roK).replace('{T}', f1(tempK(st.ka, st.t))).replace('{Q}', f1(0.5 * 800 * st.ka * 3600 * st.t / 1e6)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ fall: 'tF', wechsel: 'tW', poti: 'tP', kollektor: 'tK' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (xs, ys, xl, yl) => { line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)'); xs.forEach(([v, x]) => tx(x, 155, v, 7)); ys.forEach(([v, y]) => tx(36, y + 3, v, 7, 'end')); tx(310, 165, xl, 7, 'end'); tx(44, 24, yl, 7, 'start'); };
    if (Mo === 'fall') {
      const X = A => 40 + A / 60 * 270, Y = v => 145 - Math.min(v, 30) / 30 * 115;
      axes([0, 20, 40, 60].map(a => [N(a, 0), X(a)]), [0, 10, 20, 30].map(v => [N(v, 0), Y(v)]), 'A (m²)', 'v (m/s)');
      line(40, Y(6), 310, Y(6), 'stroke:#2a9d5a;stroke-dasharray:3 2'); tx(306, Y(6) - 3, '6 m/s', 7, 'end', '#2a9d5a', 600);
      if (st.hide) { tx(X(st.A), 70, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let A = 0; A <= 60; A += 1) d += (A ? 'L' : 'M') + X(A) + ',' + Y(vEnd(st.m, A));
      s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' }); s.el('circle', { cx: X(st.A), cy: Y(vEnd(st.m, st.A)), r: 4, style: 'fill:#d0632c' }); if (vEnd(st.m, st.A) > 30) tx(X(st.A) + 7, Y(30) + 3, '↑ ' + N(vEnd(st.m, st.A), 1) + ' m/s', 7, 'start', '#d0632c', 600);
    } else if (Mo === 'wechsel') {
      const on = st.s1 === st.s2, c = on ? '#d0632c' : 'var(--text)';
      line(40, 60, 40, 79, 'stroke:var(--text)'); line(40, 101, 40, 120, 'stroke:var(--text)'); s.el('circle', { cx: 40, cy: 90, r: 11, style: 'fill:none;stroke:var(--text)' }); tx(40, 94, '~', 12, 'middle', 'var(--text)', 700); tx(26, 92, '230 V', 7, 'end');
      line(40, 60, 100, 60, `stroke:${c}`); line(40, 120, 300, 120, `stroke:${c}`);
      const sw = (x, pos, name) => { s.el('circle', { cx: x, cy: 60, r: 2.5, style: 'fill:var(--text)' }); s.el('circle', { cx: x + 30, cy: 45, r: 2.5, style: 'fill:var(--text)' }); s.el('circle', { cx: x + 30, cy: 75, r: 2.5, style: 'fill:var(--text)' }); line(x, 60, x + 30, pos === 'l' ? 45 : 75, `stroke:${c};stroke-width:2`); tx(x + 15, 95, name, 7.5, 'middle', 'var(--text)', 600); };
      sw(100, st.s1, T(L3('unten', '楼下', 'downstairs'))); line(130, 45, 200, 45, 'stroke:var(--muted)'); line(130, 75, 200, 75, 'stroke:var(--muted)');
      s.el('circle', { cx: 230, cy: 60, r: 2.5, style: 'fill:var(--text)' }); s.el('circle', { cx: 200, cy: 45, r: 2.5, style: 'fill:var(--text)' }); s.el('circle', { cx: 200, cy: 75, r: 2.5, style: 'fill:var(--text)' }); line(230, 60, 200, st.s2 === 'l' ? 45 : 75, `stroke:${c};stroke-width:2`); tx(215, 95, T(L3('oben', '楼上', 'upstairs')), 7.5, 'middle', 'var(--text)', 600);
      line(230, 60, 300, 60, `stroke:${c}`); s.el('circle', { cx: 300, cy: 90, r: 11, style: `fill:${on && !st.hide ? '#f4d03f' : 'none'};stroke:var(--text)` }); line(300, 60, 300, 79, `stroke:${c}`); line(300, 101, 300, 120, `stroke:${c}`);
      line(292, 82, 308, 98, 'stroke:var(--text)'); line(308, 82, 292, 98, 'stroke:var(--text)');
    } else if (Mo === 'poti') {
      const X = x => 40 + x / 100 * 270, Y = u => 145 - u / 12 * 115;
      axes([0, 50, 100].map(x => [N(x, 0) + ' %', X(x)]), [0, 6, 12].map(u => [N(u, 0) + ' V', Y(u)]), '', 'U (V)');
      if (st.hide) { tx(X(st.x), 70, '?', 16, 'middle', 'var(--text)', 700); return; }
      ['ohne', 'lampe'].forEach(l => { let d = ''; for (let x = 0; x <= 100; x += 2) d += (x ? 'L' : 'M') + X(x) + ',' + Y(uOut(x, l)); s.el('path', { d, style: `fill:none;stroke:${l === 'ohne' ? '#2f6fae' : '#d0632c'};stroke-width:${l === st.last ? 2 : 1};opacity:${l === st.last ? 1 : 0.35}` }); });
      s.el('circle', { cx: X(st.x), cy: Y(uOut(st.x, st.last)), r: 4, style: 'fill:var(--text)' });
    } else {
      const X = t => 40 + t / 8 * 270, Y = T0 => 145 - (T0 - 10) / 90 * 115;
      axes([0, 2, 4, 6, 8].map(t => [N(t, 0) + ' h', X(t)]), [20, 50, 80].map(v => [N(v, 0) + ' °C', Y(v)]), '', 'T');
      if (st.hide) { tx(X(st.t), 70, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(tempK(st.ka, 0)), X(8), Y(tempK(st.ka, 8)), 'stroke:#2f6fae;stroke-width:1.8');
      s.el('circle', { cx: X(st.t), cy: Y(tempK(st.ka, st.t)), r: 4, style: 'fill:#d0632c' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'm', 'A', 's1', 's2', 'x', 'last', 'ka', 't'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { fall: [V3(0.05, 0.2, 0.55), V3(0, 0.16, 0)], wechsel: [V3(0.3, 0.3, 0.45), V3(0, 0.1, 0)], poti: [V3(0.05, 0.3, 0.38), V3(0, 0.03, 0)], kollektor: [V3(0.3, 0.25, 0.45), V3(0, 0.08, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.fall[0], target: CAM.fall[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const wire = (pts, color = 0x333333) => dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color })));
  const arrow = (from, dir, len, color) => { const a = new THREE.ArrowHelper(dir.clone().normalize(), from, len, color, Math.min(0.02, len * 0.3), 0.012); dyn.add(a); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.m, st.A, st.s1, st.s2, st.x, st.last, st.ka, st.t, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'fall') {
      const y0 = 0.1, sc = 0.85 + (st.m - 80) / 200;
      add(new THREE.BoxGeometry(0.5, 0.002, 0.3), mat(0x7aa05a, { roughness: 1 }), 0, -0.02, 0);
      add(new THREE.CylinderGeometry(0.012 * sc, 0.01 * sc, 0.045 * sc, 12), mat(0xd0632c), 0, y0, 0); add(new THREE.SphereGeometry(0.01, 12, 10), mat(0xe8b89a), 0, y0 + 0.032 * sc, 0);
      [-1, 1].forEach(sg => { const l = add(new THREE.CylinderGeometry(0.004, 0.004, 0.04, 8), mat(0x2f3f5a), sg * 0.006, y0 - 0.04 * sc, 0); void l; });
      if (st.A > 0) { const r = 0.02 + Math.sqrt(st.A) * 0.016, ch = add(new THREE.SphereGeometry(r, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.4), mat(0xe8c040, { side: THREE.DoubleSide }), 0, y0 + 0.11, 0); void ch;
        [0, 1, 2, 3, 4, 5].forEach(i => { const a = i / 6 * Math.PI * 2, rr = r * Math.sin(Math.PI / 2.4); wire([V3(0, y0 + 0.02, 0), V3(rr * Math.cos(a), y0 + 0.11 + r * Math.cos(Math.PI / 2.4), rr * Math.sin(a))], 0x555555); }); }
      const W = 0.07; arrow(V3(0.05, y0, 0), V3(0, -1, 0), W, 0x2f6fae); label(0, V3(0.08, y0 - W, 0), T(L3('Gewichtskraft', '重力', 'weight')));
      if (!st.hide) { arrow(V3(-0.05, y0, 0), V3(0, 1, 0), W, 0xd0632c); label(1, V3(-0.09, y0 + W, 0), T(L3('Luftwiderstand', '空气阻力', 'air resistance'))); label(2, V3(0, y0 + 0.2, 0), N(vEnd(st.m, st.A), 1) + ' m/s'); }
    } else if (Mo === 'wechsel') {
      const on = st.s1 === st.s2;
      for (let i = 0; i < 8; i++) add(new THREE.BoxGeometry(0.06, 0.025, 0.12), mat(0xcfc6b4), -0.15 + i * 0.04, 0.0125 + i * 0.025, 0);
      add(new THREE.BoxGeometry(0.42, 0.3, 0.004), mat(0xeeeae2), 0, 0.15, -0.07);
      const sw = (x, y, pos, n) => { add(new THREE.BoxGeometry(0.03, 0.03, 0.006), mat(0xffffff), x, y, -0.066); const k = add(new THREE.BoxGeometry(0.012, 0.018, 0.006), mat(0x999999), x, y, -0.062); k.rotation.z = pos === 'l' ? 0.3 : -0.3; label(n, V3(x, y + 0.025, -0.06), n ? T(L3('oben', '楼上', 'upstairs')) : T(L3('unten', '楼下', 'downstairs'))); };
      sw(-0.17, 0.05, st.s1, 0); sw(0.17, 0.25, st.s2, 1);
      add(new THREE.SphereGeometry(0.018, 16, 12), new THREE.MeshStandardMaterial({ color: on && !st.hide ? 0xfff2a0 : 0xdddddd, emissive: on && !st.hide ? 0xffd040 : 0x000000, emissiveIntensity: 0.8 }), 0, 0.27, -0.04);
      wire([V3(-0.17, 0.05, -0.065), V3(-0.17, 0.27, -0.066), V3(-0.01, 0.27, -0.066)], 0x8a5a2a); wire([V3(-0.165, 0.055, -0.066), V3(0.165, 0.255, -0.066)], 0x8a8a8a); wire([V3(-0.175, 0.045, -0.066), V3(0.175, 0.245, -0.066)], 0x8a8a8a);
      if (on && !st.hide) { const pl = new THREE.PointLight(0xffe08a, 0.6, 0.6); pl.position.set(0, 0.25, 0); dyn.add(pl); }
    } else if (Mo === 'poti') {
      const L = 0.24, x0 = -0.12, sx = x0 + (st.x / 100) * L;
      add(new THREE.BoxGeometry(L, 0.012, 0.03), mat(0x3a3a3a), 0, 0.006, 0); add(new THREE.BoxGeometry(L * 0.96, 0.004, 0.012), mat(0x8a6a3a), 0, 0.013, 0);
      add(new THREE.BoxGeometry(0.012, 0.022, 0.036), mat(0xd0632c), sx, 0.02, 0);
      add(new THREE.BoxGeometry(0.06, 0.03, 0.035), mat(0x2f6fae), -0.17, 0.015, 0.08); label(0, V3(-0.17, 0.04, 0.08), '12 V');
      wire([V3(-0.17, 0.03, 0.08), V3(-0.17, 0.006, 0), V3(x0, 0.006, 0)], 0xd03030); wire([V3(-0.14, 0.03, 0.08), V3(0.15, 0.006, 0.08), V3(0.15, 0.006, 0), V3(-x0, 0.006, 0)], 0x303030);
      add(new THREE.BoxGeometry(0.05, 0.03, 0.035), mat(0xe8e2d4), 0.03, 0.015, 0.1);
      wire([V3(sx, 0.03, 0), V3(sx, 0.03, 0.06), V3(0.015, 0.03, 0.1)], 0xd0632c); wire([V3(x0, 0.006, 0.005), V3(x0, 0.006, 0.12), V3(0.045, 0.015, 0.12)], 0x303030);
      if (!st.hide) label(1, V3(0.03, 0.04, 0.1), N(uOut(st.x, st.last), 2) + ' V');
      if (st.last === 'lampe') { const u = uOut(st.x, 'lampe') / 12; add(new THREE.SphereGeometry(0.014, 14, 10), new THREE.MeshStandardMaterial({ color: 0xfff2a0, emissive: 0xffc030, emissiveIntensity: st.hide ? 0 : u }), 0.12, 0.03, 0.1); wire([V3(0.055, 0.015, 0.1), V3(0.11, 0.02, 0.1)], 0x303030); }
    } else {
      const panW = 0.06 + st.ka * 0.02, Tn = tempK(st.ka, st.t);
      add(new THREE.BoxGeometry(0.3, 0.1, 0.18), mat(0xe8dcc8), 0, 0.05, 0);
      const roof = add(new THREE.BoxGeometry(0.34, 0.006, 0.14), mat(0xa0522d), 0, 0.13, 0.04); roof.rotation.x = 0.6;
      const pan = add(new THREE.BoxGeometry(panW, 0.004, 0.09), mat(0x1f3550, { metalness: 0.3, roughness: 0.3 }), -0.04, 0.138, 0.045); pan.rotation.x = 0.6;
      const tc = new THREE.Color().setHSL(0.62 - Math.min(1, (Tn - 15) / 70) * 0.62, 0.7, 0.5);
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.08, 20), mat(tc.getHex()), 0.1, 0.04, -0.02 + 0.0);
      add(new THREE.SphereGeometry(0.025, 18, 12), new THREE.MeshBasicMaterial({ color: 0xffd040 }), -0.18, 0.3, 0.1);
      label(0, V3(-0.04, 0.17, 0.06), N(st.ka, 0) + ' m²'); if (!st.hide) label(1, V3(0.1, 0.1, -0.02), f1(Tn) + ' °C');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag5_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
