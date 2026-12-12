/* Wärme im Alltag (Kl. 7–10) – Verdunstungskälte, Mischtemperatur, Siedetemperatur und Luftdruck, Wirkungsgrad.
   mode 'verdunst': room 20 °C, 50 % humidity. Left thermometer dry, right one wrapped in a cloth: fl trocken/wasser/alkohol,
       wind (fan) on/off. Typical readings after 5 min (measured values, rounded): water 16 °C still / 14 °C fan,
       alcohol (ethanol) 12 °C still / 8 °C fan, dry cloth 20 °C.
   mode 'misch': m1 g water at T1 + m2 g water at T2, no heat loss: Tm = (m1 T1 + m2 T2)/(m1 + m2).
   mode 'sieden': air pressure p (hPa) → boiling point of water from the Antoine equation (A 8.07131, B 1730.63, C 233.426,
       p in mmHg); 1013 hPa → 100 °C, 700 hPa → 90 °C, 330 hPa → 71 °C, 2000 hPa → 120 °C.
   mode 'wirkung': device g (gluehlampe 5 %, led 30 %, automotor 25 %, elektromotor 90 % useful), supplied energy E (J).
   apply(cfg) keys: mode, fl, wind, m1, T1, m2, T2, p, g, E, hide, reset, locked
   seen: 'v:<fl>:<0|1>' · 'mi:<m1>:<T1>:<m2>:<T2>' · 'p:<p>' and 'T:<rounded boiling point>' · 'w:<g>:<E>'
   Registers window.Sims.alltag3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TV = { trocken: [20, 20], wasser: [16, 14], alkohol: [12, 8] };
const ETA = { gluehlampe: 0.05, led: 0.3, automotor: 0.25, elektromotor: 0.9 };
export const tWet = (fl, wind) => TV[fl][wind ? 1 : 0];
export const tMix = (m1, T1, m2, T2) => (m1 * T1 + m2 * T2) / (m1 + m2);
export const tBoil = p => 1730.63 / (8.07131 - Math.log10(p * 0.750062)) - 233.426;
const STR = {
  fl: L3('Tuch am rechten Thermometer', '右边温度计上的布', 'Cloth on the right thermometer'), flO: { trocken: L3('trocken', '干的', 'dry'), wasser: L3('mit Wasser', '浸水', 'with water'), alkohol: L3('mit Alkohol', '浸酒精', 'with alcohol') },
  wind: L3('Ventilator an', '打开风扇', 'Fan on'),
  m1: L3('Masse links', '左边质量', 'Mass left'), T1: L3('Temperatur links', '左边温度', 'Temperature left'), m2: L3('Masse rechts', '右边质量', 'Mass right'), T2: L3('Temperatur rechts', '右边温度', 'Temperature right'),
  p: L3('Luftdruck', '气压', 'Air pressure'), g: L3('Gerät', '设备', 'Device'),
  gO: { gluehlampe: L3('Glühlampe', '白炽灯', 'Filament bulb'), led: L3('LED-Lampe', 'LED 灯', 'LED lamp'), automotor: L3('Automotor', '汽车发动机', 'Car engine'), elektromotor: L3('Elektromotor', '电动机', 'Electric motor') },
  nutz: { gluehlampe: L3('Licht', '光', 'light'), led: L3('Licht', '光', 'light'), automotor: L3('Bewegung', '运动', 'motion'), elektromotor: L3('Bewegung', '运动', 'motion') },
  E: L3('zugeführte Energie', '输入的能量', 'Energy supplied'),
  roV: L3('Raumluft 20 °C · trockenes Thermometer: 20 °C · rechtes Thermometer: {t} °C', '室温 20 °C · 干温度计：20 °C · 右边温度计：{t} °C', 'Room air 20 °C · dry thermometer: 20 °C · right thermometer: {t} °C'),
  roM: L3('Mischtemperatur: ({m1} g · {T1} °C + {m2} g · {T2} °C) : {m} g = {t} °C', '混合温度：({m1} g · {T1} °C + {m2} g · {T2} °C) ÷ {m} g = {t} °C', 'Mixing temperature: ({m1} g · {T1} °C + {m2} g · {T2} °C) ÷ {m} g = {t} °C'),
  roS: L3('Luftdruck {p} hPa: Wasser siedet bei {t} °C', '气压 {p} hPa：水在 {t} °C 沸腾', 'Air pressure {p} hPa: water boils at {t} °C'),
  roW: L3('{g}: zugeführt {E} J → {n} {u} {x} J, Wärme {w} J · Wirkungsgrad η = {u} : {E} J = {e} %', '{g}：输入 {E} J → {n} {u} {x} J，热 {w} J · 效率 η = {u} ÷ {E} J = {e} %', '{g}: supplied {E} J → {n} {u} {x} J, heat {w} J · efficiency η = {u} ÷ {E} J = {e} %'),
  nutzW: L3('nutzbar als', '有用的', 'useful as'),
  tV: L3('Temperaturen nach 5 Minuten', '5 分钟后的温度', 'Temperatures after 5 minutes'), tM: L3('Temperaturen auf der Skala', '温标上的温度', 'Temperatures on the scale'),
  tS: L3('Siedetemperatur von Wasser und Luftdruck', '水的沸点与气压', 'Boiling point of water and air pressure'), tW: L3('Energieflussdiagramm', '能流图', 'Energy flow diagram'),
  trockenT: L3('trocken', '干', 'dry'), rechtsT: L3('rechts', '右', 'right'), waerme: L3('Wärme', '热', 'heat'), zu: L3('zugeführt', '输入', 'supplied'),
  ever: L3('Everest', '珠峰', 'Everest'), zug: L3('Zugspitze', '楚格峰', 'Zugspitze'), meer: L3('Meereshöhe', '海平面', 'sea level'), topf: L3('Schnellkochtopf', '高压锅', 'pressure cooker'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const tcol = t => new THREE.Color().setHSL(0.62 - 0.62 * Math.min(1, Math.max(0, t / 100)), 0.75, 0.5);
const hcol = t => '#' + tcol(t).getHexString();

function makeFlat(init) {
  const st = Object.assign({ mode: 'verdunst', fl: 'wasser', wind: false, m1: 200, T1: 80, m2: 200, T2: 20, p: 1000, g: 'gluehlampe', E: 100, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.fl = sg('fl', ['trocken', 'wasser', 'alkohol'], o => T(STR.flO[o])); ctl.wind = Controls.toggle({ label: () => T(STR.wind), value: st.wind, onChange: guard('wind', v => { st.wind = !!v; }) });
    ctl.m1 = sl('m1', 50, 500, 50, v => N(v, 0) + ' g'); ctl.T1 = sl('T1', 0, 100, 5, v => N(v, 0) + ' °C'); ctl.m2 = sl('m2', 50, 500, 50, v => N(v, 0) + ' g'); ctl.T2 = sl('T2', 0, 100, 5, v => N(v, 0) + ' °C');
    ctl.p = sl('p', 300, 2000, 10, v => N(v, 0) + ' hPa');
    ctl.g = sg('g', ['gluehlampe', 'led', 'automotor', 'elektromotor'], o => T(STR.gO[o])); ctl.E = sl('E', 100, 1000, 100, v => N(v, 0) + ' J');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ verdunst: ['fl', 'wind'], misch: ['m1', 'T1', 'm2', 'T2'], sieden: ['p'], wirkung: ['g', 'E'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'verdunst') { see(`v:${st.fl}:${st.wind ? 1 : 0}`); ro = T(STR.roV).replace('{t}', N(tWet(st.fl, st.wind), 0)); }
    else if (M === 'misch') { see(`mi:${st.m1}:${st.T1}:${st.m2}:${st.T2}`); const t = tMix(st.m1, st.T1, st.m2, st.T2);
      ro = T(STR.roM).replace('{m1}', N(st.m1, 0)).replace('{T1}', N(st.T1, 0)).replace('{m2}', N(st.m2, 0)).replace('{T2}', N(st.T2, 0)).replace('{m}', N(st.m1 + st.m2, 0)).replace('{t}', N(Math.round(t * 10) / 10, Number.isInteger(Math.round(t * 10) / 10) ? 0 : 1)); }
    else if (M === 'sieden') { const t = tBoil(st.p); see(`p:${st.p}`); see(`T:${Math.round(t)}`); ro = T(STR.roS).replace('{p}', N(st.p, 0)).replace('{t}', N(Math.round(t), 0)); }
    else { see(`w:${st.g}:${st.E}`); const u = Math.round(ETA[st.g] * st.E);
      ro = T(STR.roW).replace('{g}', T(STR.gO[st.g])).replace(/\{E\}/g, N(st.E, 0)).replace('{n}', T(STR.nutzW)).replace(/\{u\}/, T(STR.nutz[st.g])).replace('{x}', N(u, 0)).replace('{w}', N(st.E - u, 0)).replace('{u}', N(u, 0) + ' J').replace('{e}', N(ETA[st.g] * 100, 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const rect = (x, y, w, h, style) => s.el('rect', { x, y, width: Math.max(0, w), height: Math.max(0, h), style });
    tx(170, 13, T(STR[{ verdunst: 'tV', misch: 'tM', sieden: 'tS', wirkung: 'tW' }[M]]), 9.5, 'middle', 'var(--muted)', 600);
    if (M === 'verdunst') {
      const Y = t => 150 - t * 5; line(60, 150, 280, 150, 'stroke:var(--muted)');
      [[0, 20, T(STR.trockenT)], [1, tWet(st.fl, st.wind), T(STR.rechtsT)]].forEach(([i, t, lab]) => { const x = 110 + i * 100;
        tx(x, 162, lab, 8); if (st.hide && i === 1) { tx(x, 120, '?', 16, 'middle', 'var(--text)', 700); return; }
        rect(x - 18, Y(t), 36, 150 - Y(t), `fill:${hcol(t)}`); tx(x, Y(t) - 4, N(t, 0) + ' °C', 8, 'middle', 'var(--text)', 600); });
    } else if (M === 'misch') {
      const X = t => 30 + t * 2.8; line(30, 90, 310, 90, 'stroke:var(--muted)');
      for (const t of [0, 25, 50, 75, 100]) { line(X(t), 86, X(t), 94, 'stroke:var(--muted)'); tx(X(t), 106, N(t, 0) + ' °C', 7); }
      s.el('circle', { cx: X(st.T1), cy: 90, r: 3 + st.m1 / 70, style: `fill:${hcol(st.T1)};opacity:0.85` }); s.el('circle', { cx: X(st.T2), cy: 90, r: 3 + st.m2 / 70, style: `fill:${hcol(st.T2)};opacity:0.85` });
      if (!st.hide) { const t = tMix(st.m1, st.T1, st.m2, st.T2); line(X(t), 66, X(t), 90, 'stroke:var(--text);stroke-width:1.5'); tx(X(t), 60, N(Math.round(t * 10) / 10, 1) + ' °C', 8.5, 'middle', 'var(--text)', 700); }
      else tx(170, 60, '?', 14, 'middle', 'var(--text)', 700);
      tx(170, 140, `${N(st.m1, 0)} g · ${N(st.T1, 0)} °C  +  ${N(st.m2, 0)} g · ${N(st.T2, 0)} °C`, 8, 'middle', 'var(--text)', 600);
    } else if (M === 'sieden') {
      const X = p => 40 + (p - 300) / 1700 * 270, Y = t => 150 - (t - 60) * 1.9; line(40, 150, 312, 150, 'stroke:var(--muted)'); line(40, 150, 40, 28, 'stroke:var(--muted)');
      for (const p of [500, 1000, 1500, 2000]) tx(X(p), 162, N(p, 0) + ' hPa', 7);
      for (const t of [70, 90, 110]) { tx(36, Y(t) + 3, N(t, 0) + ' °C', 7, 'end'); line(38, Y(t), 42, Y(t), 'stroke:var(--muted)'); }
      if (st.hide) { tx(176, 90, '?', 16, 'middle', 'var(--text)', 700); return; }
      const pts = []; for (let p = 300; p <= 2000; p += 25) pts.push(`${X(p)},${Y(tBoil(p))}`);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' });
      [[330, 'ever', 10], [700, 'zug', 10], [1013, 'meer', -6], [1800, 'topf', -6]].forEach(([p, k, dy]) => { s.el('circle', { cx: X(p), cy: Y(tBoil(p)), r: 2, style: 'fill:var(--muted)' }); tx(X(p) + (dy > 0 ? 4 : -4), Y(tBoil(p)) + dy, T(STR[k]), 6.5, dy > 0 ? 'start' : 'end'); });
      s.el('circle', { cx: X(st.p), cy: Y(tBoil(st.p)), r: 4, style: 'fill:#d0632c' });
    } else {
      const e = ETA[st.g], H = 70, y0 = 40, u = H * e;
      rect(20, y0, 120, H, 'fill:#8a96a8'); tx(26, y0 - 5, T(STR.zu) + ' ' + N(st.E, 0) + ' J', 7.5, 'start', 'var(--text)', 600);
      if (st.hide) { tx(220, y0 + 40, '?', 16, 'middle', 'var(--text)', 700); return; }
      s.el('path', { d: `M140 ${y0} L250 ${y0} L250 ${y0 + u} L140 ${y0 + u} Z`, style: 'fill:#e0b23a' });
      s.el('path', { d: `M140 ${y0 + u} L${140 + (H - u) * 0.6} ${y0 + u} Q${200} ${y0 + u} ${200} ${y0 + H + 10} L200 160 L${200 - (H - u)} 160 L${200 - (H - u)} ${y0 + H} L140 ${y0 + H} Z`, style: 'fill:#d0632c;opacity:0.85' });
      tx(254, y0 + Math.max(u / 2, 3) + 3, `${T(STR.nutz[st.g])} ${N(Math.round(e * st.E), 0)} J`, 7.5, 'start', 'var(--text)', 600);
      tx(206, 155, `${T(STR.waerme)} ${N(st.E - Math.round(e * st.E), 0)} J`, 7.5, 'start', 'var(--text)', 600);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'fl', 'wind', 'm1', 'T1', 'm2', 'T2', 'p', 'g', 'E'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { verdunst: [V(0, 0.55, 1.25), V(0, 0.3, 0)], misch: [V(0, 0.6, 1.1), V(0, 0.15, 0)], sieden: [V(0, 0.85, 0.75), V(0, 0.15, 0)], wirkung: [V(0.1, 0.7, 1.3), V(0.1, 0.2, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.verdunst[0], target: CAM.verdunst[1], fov: 38, minDistance: 0.4, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 6 }, () => bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let fan = null, bubbles = [], mode0 = '', k0 = '';
  function thermo(x, t, wet) {
    add(new THREE.BoxGeometry(0.09, 0.62, 0.012), mat(0xf4f1ea), x, 0.34, -0.012);
    add(new THREE.CylinderGeometry(0.012, 0.012, 0.52, 16), glass(), x, 0.38, 0.006);
    add(new THREE.SphereGeometry(0.02, 16, 12), mat(0xc0392b), x, 0.1, 0.006);
    const h = 0.04 + t / 40 * 0.44; add(new THREE.CylinderGeometry(0.005, 0.005, h, 10), mat(0xc0392b), x, 0.1 + h / 2, 0.006);
    for (let k = 0; k <= 4; k++) add(new THREE.BoxGeometry(0.025, 0.003, 0.002), mat(0x444444), x - 0.025, 0.14 + k * 0.11, 0.0);
    if (wet) add(new THREE.CylinderGeometry(0.032, 0.032, 0.1, 20), mat(wet === 'trocken' ? 0xf0ece0 : wet === 'wasser' ? 0xa9c8e0 : 0xc9d9c2, { roughness: 0.95 }), x, 0.12, 0.006);
  }
  function beaker(x, z, r, h, fill, t) {
    add(new THREE.CylinderGeometry(r, r, h, 32, 1, true), glass(), x, h / 2, z);
    add(new THREE.CylinderGeometry(r, r, 0.004, 32), glass(), x, 0.002, z);
    if (fill > 0) add(new THREE.CylinderGeometry(r * 0.96, r * 0.96, fill, 32), mat(tcol(t), { transparent: true, opacity: 0.75 }), x, 0.004 + fill / 2, z);
  }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.fl, st.wind, st.m1, st.T1, st.m2, st.T2, st.p, st.g, st.E, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); fan = null; bubbles = [];
    if (M === 'verdunst') {
      const tw = st.hide ? 20 : tWet(st.fl, st.wind);
      thermo(-0.15, 20, null); thermo(0.15, tw, st.fl);
      label(0, V(-0.15, 0.67, 0), st.hide ? '20 °C' : '20 °C'); label(1, V(0.15, 0.67, 0), st.hide ? '? °C' : N(tw, 0) + ' °C');
      const g = new THREE.Group(); g.position.set(0.55, 0.22, 0.05); g.rotation.y = -Math.PI / 2; dyn.add(g);
      add(new THREE.CylinderGeometry(0.012, 0.03, 0.22, 12), mat(0x555a60), 0, -0.11, 0, g);
      add(new THREE.TorusGeometry(0.12, 0.006, 8, 40), mat(0x555a60), 0, 0.02, 0, g);
      const rot = new THREE.Group(); rot.position.set(0, 0.02, 0); g.add(rot);
      for (let k = 0; k < 3; k++) { const b = add(new THREE.BoxGeometry(0.035, 0.1, 0.004), mat(0x6f9ccf), 0, 0, 0, rot); b.position.set(0.055 * Math.cos(k * 2.094), 0.055 * Math.sin(k * 2.094), 0); b.rotation.z = k * 2.094 + Math.PI / 2; b.rotation.y = 0.4; }
      fan = st.wind ? rot : null;
    } else if (M === 'misch') {
      const hf = m => m / 500 * 0.16, tm = tMix(st.m1, st.T1, st.m2, st.T2);
      beaker(-0.3, -0.1, 0.075, 0.2, hf(st.m1), st.T1); beaker(0.3, -0.1, 0.075, 0.2, hf(st.m2), st.T2);
      const F = (st.m1 + st.m2) / 1000 * 0.16 * (0.075 * 0.075) / (0.11 * 0.11) * 2;
      beaker(0, 0.12, 0.11, 0.2, F, st.hide ? 50 : tm);
      label(0, V(-0.3, 0.22, -0.1), `${N(st.m1, 0)} g · ${N(st.T1, 0)} °C`); label(1, V(0.3, 0.22, -0.1), `${N(st.m2, 0)} g · ${N(st.T2, 0)} °C`);
      label(2, V(0, 0.22, 0.12), st.hide ? '? °C' : N(Math.round(tm * 10) / 10, 1) + ' °C');
    } else if (M === 'sieden') {
      add(new THREE.BoxGeometry(0.5, 0.06, 0.4), mat(0xe8e8e8), 0, 0.03, 0); add(new THREE.CylinderGeometry(0.13, 0.13, 0.006, 40), mat(0xb03a20, { emissive: 0x501008, emissiveIntensity: 0.6 }), 0, 0.063, 0);
      add(new THREE.CylinderGeometry(0.14, 0.13, 0.18, 40, 1, true), mat(0xb8bcc2, { metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide }), 0, 0.156, 0);
      add(new THREE.CylinderGeometry(0.13, 0.13, 0.004, 40), mat(0xb8bcc2, { metalness: 0.7, roughness: 0.3 }), 0, 0.068, 0);
      add(new THREE.CylinderGeometry(0.133, 0.128, 0.13, 40), mat(0x5f9fd6, { transparent: true, opacity: 0.7 }), 0, 0.133, 0);
      for (let k = 0; k < 14; k++) { const b = add(new THREE.SphereGeometry(0.008 + (k % 3) * 0.003, 10, 8), mat(0xe8f4ff, { transparent: true, opacity: 0.8 }), 0.1 * Math.cos(k * 2.4) * (k % 4) / 3, 0.08 + (k * 0.037) % 0.11, 0.1 * Math.sin(k * 2.4) * (k % 4) / 3); bubbles.push(b); }
      label(0, V(0, 0.32, -0.1), 'p = ' + N(st.p, 0) + ' hPa'); label(1, V(-0.2, 0.2, 0.05), st.hide ? '? °C' : N(Math.round(tBoil(st.p)), 0) + ' °C');
    } else {
      const e = ETA[st.g], W = 0.24, u = W * e, x0 = -0.15;
      const dev = new THREE.Group(); dev.position.set(x0, 0, 0); dyn.add(dev);
      if (st.g === 'gluehlampe' || st.g === 'led') {
        add(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 20), mat(0x9a9a9a, { metalness: 0.6 }), 0, 0.04, 0, dev);
        add(new THREE.SphereGeometry(st.g === 'led' ? 0.05 : 0.06, 24, 16), mat(st.g === 'led' ? 0xf6f8ff : 0xffe7a0, { emissive: st.g === 'led' ? 0xdfe8ff : 0xffb040, emissiveIntensity: 0.8, transparent: true, opacity: 0.9 }), 0, 0.12, 0, dev);
      } else if (st.g === 'automotor') {
        add(new THREE.BoxGeometry(0.16, 0.1, 0.12), mat(0x4a4f57, { metalness: 0.5 }), 0, 0.07, 0, dev);
        for (let k = 0; k < 4; k++) add(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 12), mat(0x8a8f97), -0.06 + k * 0.04, 0.14, 0, dev);
      } else {
        const c = add(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 24), mat(0x2f6fae, { metalness: 0.4 }), 0, 0.07, 0, dev); c.rotation.z = Math.PI / 2;
        const ax = add(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 10), mat(0xcccccc, { metalness: 0.8 }), 0.1, 0.07, 0, dev); ax.rotation.z = Math.PI / 2;
      }
      const yb = 0.24;
      add(new THREE.BoxGeometry(0.3, 0.02, W), mat(0x8a96a8), x0 - 0.15, yb, 0);
      if (!st.hide) {
        add(new THREE.BoxGeometry(0.35, 0.02, u), mat(0xe0b23a), x0 + 0.175, yb, -W / 2 + u / 2);
        const lw = W - u; add(new THREE.BoxGeometry(0.15, 0.02, lw), mat(0xd0632c), x0 + 0.075, yb, W / 2 - lw / 2);
        const dn = add(new THREE.BoxGeometry(0.02, 0.2, lw), mat(0xd0632c), x0 + 0.16, yb - 0.09, W / 2 - lw / 2);
        label(1, V(x0 + 0.36, yb + 0.02, -W / 2 + u / 2), `${T(STR.nutz[st.g])} ${N(Math.round(e * st.E), 0)} J`);
        label(2, V(x0 + 0.2, yb - 0.17, W / 2 - lw / 2), `${T(STR.waerme)} ${N(st.E - Math.round(e * st.E), 0)} J`); dn.visible = true;
      }
      label(0, V(x0 - 0.28, yb + 0.02, 0), `${N(st.E, 0)} J`);
    }
  }
  bench.onFrame(dt => { if (fan) fan.rotation.z += dt * 12; bubbles.forEach((b, i) => { b.position.y += dt * (0.05 + (i % 3) * 0.02); if (b.position.y > 0.19) b.position.y = 0.08; }); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
