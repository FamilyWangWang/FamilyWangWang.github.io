/* Technik im Alltag (Kl. 7–10) – Lochkamera, Zahnräder am Fahrrad, Anhalteweg, Rückstoß.
   mode 'loch': arrow G = 10 cm at distance g (cm) in front of a pinhole (diameter loch 1/3/6 mm), screen at b (cm) behind:
       image B = G · b / g, upside down; blur ≈ loch · (g + b) / g.
   mode 'zahn': chainring z1 teeth, rear sprocket z2 teeth; one crank turn → z1/z2 wheel turns; wheel circumference 2.2 m.
   mode 'anhalt': speed v (km/h), reaction time tr (s), road trocken (a = 8 m/s²) / nass (a = 5 m/s²):
       reaction distance v·tr, braking distance v²/(2a), stopping distance = sum.
   mode 'rueck': skater (mass M, kg) on frictionless rollers throws a ball (mass m, kg) forwards at 10 m/s:
       recoil speed v' = m · 10 / M backwards (momentum conservation).
   apply(cfg) keys: mode, g, b, loch, z1, z2, v, tr, strasse, M, m, hide, reset, locked
   seen: 'l:<g>:<b>:<loch>' · 'z:<z1>:<z2>' · 'a:<v>:<tr>:<strasse>' · 'r:<M>:<m>'
   Registers window.Sims.technik3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const r1 = x => Math.round(x * 10) / 10, f1 = x => N(r1(x), Number.isInteger(r1(x)) ? 0 : 1);
export const imgB = (g, b) => 10 * b / g;
export const blur = (g, b, d) => d * (g + b) / g;
export const ratio = (z1, z2) => z1 / z2;
const DEC = { trocken: 8, nass: 5 };
export const reactD = (v, tr) => v / 3.6 * tr;
export const brakeD = (v, s) => (v / 3.6) ** 2 / (2 * DEC[s]);
export const recoil = (M, m) => m * 10 / M;
const STR = {
  g: L3('Abstand Gegenstand – Loch', '物体到小孔的距离', 'Distance object – hole'), b: L3('Abstand Loch – Schirm', '小孔到屏的距离', 'Distance hole – screen'), loch: L3('Lochdurchmesser', '小孔直径', 'Hole diameter'),
  z1: L3('Zähne vorn (Kettenblatt)', '前齿数（牙盘）', 'Teeth at the front (chainring)'), z2: L3('Zähne hinten (Ritzel)', '后齿数（飞轮）', 'Teeth at the back (sprocket)'),
  v: L3('Geschwindigkeit', '速度', 'Speed'), tr: L3('Reaktionszeit', '反应时间', 'Reaction time'), strasse: L3('Fahrbahn', '路面', 'Road'), strasseO: { trocken: L3('trocken', '干燥', 'dry'), nass: L3('nass', '潮湿', 'wet') },
  M: L3('Masse des Skaters', '滑板者的质量', 'Mass of the skater'), m: L3('Masse des Balls', '球的质量', 'Mass of the ball'),
  roL: L3('Bild auf dem Schirm: B = 10 cm · {b} cm : {g} cm = {B} cm, auf dem Kopf stehend · Unschärfe etwa {u} mm', '屏上的像：B = 10 cm · {b} cm ÷ {g} cm = {B} cm，倒立 · 模糊宽度约 {u} mm', 'Image on the screen: B = 10 cm · {b} cm ÷ {g} cm = {B} cm, upside down · blur about {u} mm'),
  roZ: L3('Übersetzung {z1} : {z2} = {i} · eine Kurbelumdrehung → {i} Radumdrehungen → {s} m Weg', '传动比 {z1} ÷ {z2} = {i} · 脚蹬转一圈 → 车轮转 {i} 圈 → 前进 {s} m', 'Gear ratio {z1} ÷ {z2} = {i} · one crank turn → {i} wheel turns → {s} m travelled'),
  roA: L3('{v} km/h, {tr} s, {st}: Reaktionsweg {r} m + Bremsweg {b} m = Anhalteweg {a} m', '{v} km/h，{tr} s，{st}：反应距离 {r} m + 制动距离 {b} m = 停车距离 {a} m', '{v} km/h, {tr} s, {st}: reaction distance {r} m + braking distance {b} m = stopping distance {a} m'),
  roR: L3('Ball {m} kg mit 10 m/s nach vorn → Skater ({M} kg) rollt mit {w} m/s nach hinten · {m} kg · 10 m/s = {M} kg · {w} m/s', '球 {m} kg 以 10 m/s 向前 → 滑板者（{M} kg）以 {w} m/s 向后滑 · {m} kg · 10 m/s = {M} kg · {w} m/s', 'Ball {m} kg forwards at 10 m/s → skater ({M} kg) rolls backwards at {w} m/s · {m} kg · 10 m/s = {M} kg · {w} m/s'),
  tL: L3('Strahlen durch das Loch (Seitenansicht)', '穿过小孔的光线（侧视图）', 'Rays through the hole (side view)'), tZ: L3('Radumdrehungen pro Kurbelumdrehung', '脚蹬每转一圈车轮转的圈数', 'Wheel turns per crank turn'),
  tA: L3('Anhalteweg', '停车距离', 'Stopping distance'), tR: L3('Rückstoß', '反冲', 'Recoil'),
  reak: L3('Reaktionsweg', '反应距离', 'Reaction distance'), brems: L3('Bremsweg', '制动距离', 'Braking distance'), schirm: L3('Schirm', '屏', 'Screen'), kerze: L3('Gegenstand', '物体', 'Object'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'loch', g: 30, b: 15, loch: 1, z1: 40, z2: 20, v: 50, tr: 1, strasse: 'trocken', M: 50, m: 2, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.g = sl('g', 10, 50, 5, v => N(v, 0) + ' cm'); ctl.b = sl('b', 5, 30, 5, v => N(v, 0) + ' cm'); ctl.loch = sg('loch', [1, 3, 6], o => N(o, 0) + ' mm');
    ctl.z1 = sl('z1', 20, 50, 2, v => N(v, 0)); ctl.z2 = sl('z2', 10, 34, 2, v => N(v, 0));
    ctl.v = sl('v', 30, 130, 10, v => N(v, 0) + ' km/h'); ctl.tr = sl('tr', 0.5, 2, 0.5, v => N(v, 1) + ' s'); ctl.strasse = sg('strasse', ['trocken', 'nass'], o => T(STR.strasseO[o]));
    ctl.M = sl('M', 30, 90, 10, v => N(v, 0) + ' kg'); ctl.m = sl('m', 1, 5, 1, v => N(v, 0) + ' kg');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ loch: ['g', 'b', 'loch'], zahn: ['z1', 'z2'], anhalt: ['v', 'tr', 'strasse'], rueck: ['M', 'm'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'loch') { see(`l:${st.g}:${st.b}:${st.loch}`); ro = T(STR.roL).replace('{b}', N(st.b, 0)).replace('{g}', N(st.g, 0)).replace('{B}', f1(imgB(st.g, st.b))).replace('{u}', f1(blur(st.g, st.b, st.loch))); }
    else if (Mo === 'zahn') { see(`z:${st.z1}:${st.z2}`); const i = Math.round(ratio(st.z1, st.z2) * 100) / 100;
      ro = T(STR.roZ).replace('{z1}', N(st.z1, 0)).replace('{z2}', N(st.z2, 0)).replace(/\{i\}/g, N(i, 2)).replace('{s}', f1(i * 2.2)); }
    else if (Mo === 'anhalt') { see(`a:${st.v}:${st.tr}:${st.strasse}`); const r = reactD(st.v, st.tr), b = brakeD(st.v, st.strasse);
      ro = T(STR.roA).replace('{v}', N(st.v, 0)).replace('{tr}', N(st.tr, 1)).replace('{st}', T(STR.strasseO[st.strasse])).replace('{r}', N(Math.round(r), 0)).replace('{b}', N(Math.round(b), 0)).replace('{a}', N(Math.round(r + b), 0)); }
    else { see(`r:${st.M}:${st.m}`); const w = recoil(st.M, st.m), ws = N(Math.round(w * 100) / 100, 2);
      ro = T(STR.roR).replace(/\{m\}/g, N(st.m, 0)).replace(/\{M\}/g, N(st.M, 0)).replace(/\{w\}/g, ws); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ loch: 'tL', zahn: 'tZ', anhalt: 'tA', rueck: 'tR' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'loch') {
      const k = 3.2, xO = 30, xH = xO + st.g * k, y0 = 95, G = 10 * k * 0.6, xS = xH + st.b * k;
      line(xO, y0, xO, y0 - G, 'stroke:#d0632c;stroke-width:2.5'); s.el('path', { d: `M${xO - 4} ${y0 - G + 5} L${xO} ${y0 - G} L${xO + 4} ${y0 - G + 5}`, style: 'fill:none;stroke:#d0632c;stroke-width:2' });
      line(xH, 30, xH, y0 - 2, 'stroke:var(--text);stroke-width:2'); line(xH, y0 + 2, xH, 160, 'stroke:var(--text);stroke-width:2');
      line(xS, 30, xS, 160, 'stroke:var(--muted);stroke-width:2'); tx(xS, 168, T(STR.schirm), 7);
      if (!st.hide) { const Bh = G * st.b / st.g; line(xO, y0 - G, xS, y0 + Bh, 'stroke:#e0b23a;stroke-width:1'); line(xO, y0, xS, y0, 'stroke:#e0b23a;stroke-width:1');
        line(xS, y0, xS, y0 + Bh, 'stroke:#d0632c;stroke-width:2.5'); }
      tx((xO + xH) / 2, y0 + 14, 'g = ' + N(st.g, 0) + ' cm', 7); tx((xH + xS) / 2, y0 - 6, 'b = ' + N(st.b, 0) + ' cm', 7);
    } else if (Mo === 'zahn') {
      const X = i => 50 + i * 80, Y0 = 145; line(50, Y0, 310, Y0, 'stroke:var(--muted)'); [0, 1, 2, 3].forEach(i => tx(X(i), 156, N(i, 0), 7));
      if (st.hide) { tx(170, 90, '?', 16, 'middle', 'var(--text)', 700); return; }
      const i = ratio(st.z1, st.z2); s.el('rect', { x: 50, y: 90, width: Math.min(i, 3.25) * 80, height: 22, style: 'fill:#2f6fae;opacity:0.85' }); tx(54 + Math.min(i, 3.25) * 80, 105, N(Math.round(i * 100) / 100, 2), 8, 'start', 'var(--text)', 700);
      line(X(1), 80, X(1), 120, 'stroke:var(--muted);stroke-dasharray:3 3');
    } else if (Mo === 'anhalt') {
      const dMax = Math.max(120, Math.ceil((reactD(st.v, st.tr) + brakeD(st.v, st.strasse)) / 60) * 60), sc = 300 / dMax, x0 = 20, y = 90; line(10, y + 16, 330, y + 16, 'stroke:var(--muted)');
      [0, 1, 2, 3, 4, 5, 6].map(i => i * dMax / 6).forEach(d => { line(x0 + d * sc, y + 14, x0 + d * sc, y + 18, 'stroke:var(--muted)'); tx(x0 + d * sc, y + 28, N(d, 0) + ' m', 6.5); });
      if (st.hide) { tx(170, 70, '?', 16, 'middle', 'var(--text)', 700); return; }
      const r = reactD(st.v, st.tr), b = brakeD(st.v, st.strasse), wR = Math.min(r * sc, 300), wB = Math.max(0, Math.min((r + b) * sc, 300) - wR);
      s.el('rect', { x: x0, y, width: wR, height: 12, style: 'fill:#e0b23a' }); s.el('rect', { x: x0 + wR, y, width: wB, height: 12, style: 'fill:#d0632c' });
      tx(x0, y - 8, T(STR.reak) + ' ' + N(Math.round(r), 0) + ' m', 7, 'start', 'var(--text)', 600); tx(x0 + wR + wB, y - 22, T(STR.brems) + ' ' + N(Math.round(b), 0) + ' m', 7, 'end', 'var(--text)', 600);
    } else {
      const w = recoil(st.M, st.m), y = 95; line(20, y + 20, 320, y + 20, 'stroke:var(--muted)');
      s.el('rect', { x: 150, y: y - 30, width: 18, height: 46, style: 'fill:#2f6fae' }); s.el('circle', { cx: 200, cy: y - 10, r: 4 + st.m * 1.2, style: 'fill:#d0632c' });
      line(210, y - 10, 300, y - 10, 'stroke:#d0632c;stroke-width:2'); tx(300, y - 16, '10 m/s', 7.5, 'end', 'var(--text)', 600);
      if (!st.hide) { const L = w * 70; line(150, y + 8, 150 - L, y + 8, 'stroke:#2f6fae;stroke-width:2'); tx(146 - L, y + 4, N(Math.round(w * 100) / 100, 2) + ' m/s', 7.5, 'end', 'var(--text)', 600); }
      else tx(110, y + 10, '?', 14, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'g', 'b', 'loch', 'z1', 'z2', 'v', 'tr', 'strasse', 'M', 'm'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { loch: [V3(-0.02, 0.4, 0.68), V3(-0.06, 0.1, 0)], zahn: [V3(0.1, 0.35, 0.9), V3(0.1, 0.2, 0)], anhalt: [V3(0.55, 0.55, 1.0), V3(0.5, 0, 0)], rueck: [V3(0, 0.6, 1.4), V3(0, 0.35, 0)] };
function gearGeo(z, rp) {
  const sh = new THREE.Shape(), m = rp * 2 / z, ra = rp + m, rr = rp - 1.25 * m, n = z * 4;
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, ph = i % 4, r = ph === 1 || ph === 2 ? ra : rr; const v = [r * Math.cos(a), r * Math.sin(a)]; i === 0 ? sh.moveTo(...v) : sh.lineTo(...v); }
  const hole = new THREE.Path(); hole.absarc(0, 0, rp * 0.25, 0, Math.PI * 2, true); sh.holes.push(hole);
  return new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false });
}
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.loch[0], target: CAM.loch[1], fov: 38, minDistance: 0.3, maxDistance: 6, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineOf = (pts, color, op = 1) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: op < 1, opacity: op })); dyn.add(l); return l; };
  let mode0 = '', k0 = '', g1 = null, g2 = null, wheel = null, rat = 1;
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.g, st.b, st.loch, st.z1, st.z2, st.v, st.tr, st.strasse, st.M, st.m, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); g1 = g2 = wheel = null;
    if (Mo === 'loch') {
      const u = 0.01, y0 = 0.12, xH = 0, xO = -st.g * u, xS = st.b * u, G = 0.1;
      const box = add(new THREE.BoxGeometry(st.b * u, 0.24, 0.2), mat(0x3a3f46, { transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }), xS / 2, y0, 0);
      add(new THREE.BoxGeometry(0.004, 0.24, 0.2), mat(0x2a2d31, { transparent: true, opacity: 0.45, depthWrite: false }), xH, y0, 0); add(new THREE.TorusGeometry(0.006, 0.0015, 8, 20), mat(0xffffff), xH - 0.003, y0, 0).rotation.y = Math.PI / 2; void box;
      add(new THREE.BoxGeometry(0.003, 0.24, 0.2), mat(0xf4f1e6, { emissive: 0x222018 }), xS, y0, 0);
      add(new THREE.CylinderGeometry(0.008, 0.008, G, 12), mat(0xf2ecd8), xO, y0, 0); add(new THREE.ConeGeometry(0.008, 0.02, 12), new THREE.MeshBasicMaterial({ color: 0xffb030 }), xO, y0 + G / 2 + 0.01, 0);
      if (!st.hide) { const Bh = G * st.b / st.g, bl = blur(st.g, st.b, st.loch) / 1000;
        const img = add(new THREE.PlaneGeometry(0.012 + bl, Bh + bl), new THREE.MeshBasicMaterial({ color: 0xffc060, transparent: true, opacity: Math.max(0.35, 1 - bl * 40), side: THREE.DoubleSide }), xS - 0.003, y0, 0); img.rotation.y = -Math.PI / 2;
        add(new THREE.ConeGeometry(0.006 + bl / 2, 0.015, 12), new THREE.MeshBasicMaterial({ color: 0xffb030, transparent: true, opacity: Math.max(0.35, 1 - bl * 40) }), xS - 0.006, y0 - Bh / 2 - 0.006, 0).rotation.z = Math.PI;
        lineOf([V3(xO, y0 + G / 2, 0), V3(xS, y0 - Bh / 2, 0)], 0xffc060, 0.8); lineOf([V3(xO, y0 - G / 2, 0), V3(xS, y0 + Bh / 2, 0)], 0xffc060, 0.8);
        label(2, V3(xS + 0.02, y0 - Bh / 2, 0), 'B = ' + f1(imgB(st.g, st.b)) + ' cm'); }
      label(0, V3(xO, y0 + G / 2 + 0.04, 0), T(STR.kerze)); label(1, V3(xS, y0 + 0.14, 0), T(STR.schirm));
    } else if (Mo === 'zahn') {
      const rp1 = st.z1 * 0.0022, rp2 = st.z2 * 0.0022, x1 = 0, x2 = 0.32, y = 0.2;
      g1 = add(gearGeo(st.z1, rp1), mat(0x9aa0a8, { metalness: 0.7, roughness: 0.35 }), x1, y, 0); g2 = add(gearGeo(st.z2, rp2), mat(0xc2a050, { metalness: 0.7, roughness: 0.35 }), x2, y, 0);
      const ch = []; for (const [x, r, a0, a1] of [[x1, rp1, Math.PI / 2, 3 * Math.PI / 2], [x2, rp2, -Math.PI / 2, Math.PI / 2]]) for (let k = 0; k <= 24; k++) { const a = a0 + (a1 - a0) * k / 24; ch.push(V3(x + (r + 0.004) * Math.cos(a), y + (r + 0.004) * Math.sin(a), 0.004)); }
      ch.push(ch[0].clone()); lineOf(ch, 0x333333);
      const crank = add(new THREE.BoxGeometry(0.012, 0.1, 0.008), mat(0x444a52), 0, -0.05, 0.012); g1.add(crank); crank.position.set(0, -0.05, 0.012);
      wheel = new THREE.Group(); wheel.position.set(x2, y, -0.03); dyn.add(wheel);
      const tire = add(new THREE.TorusGeometry(0.17, 0.008, 10, 64), mat(0x222222), 0, 0, 0, wheel); void tire;
      for (let k = 0; k < 8; k++) { const sp = add(new THREE.CylinderGeometry(0.0015, 0.0015, 0.34, 6), mat(0xbbbbbb, { metalness: 0.8 }), 0, 0, 0, wheel); sp.rotation.z = k * Math.PI / 8; }
      add(new THREE.BoxGeometry(0.03, 0.01, 0.004), mat(0xd0632c), 0, 0.17, 0.006, wheel);
      rat = ratio(st.z1, st.z2);
      label(0, V3(x1, y + rp1 + 0.03, 0), N(st.z1, 0)); label(1, V3(x2, y + rp2 + 0.03, 0.02), N(st.z2, 0));
    } else if (Mo === 'anhalt') {
      const u = 0.012, r = reactD(st.v, st.tr), b = brakeD(st.v, st.strasse);
      add(new THREE.BoxGeometry(2.2, 0.004, 0.35), mat(st.strasse === 'nass' ? 0x3c444c : 0x5a5f66, { roughness: st.strasse === 'nass' ? 0.2 : 0.9 }), 0.9, 0.002, 0);
      for (let k = 0; k < 11; k++) add(new THREE.BoxGeometry(0.08, 0.005, 0.01), mat(0xf4f4f4), -0.1 + k * 0.2, 0.004, 0);
      const car = new THREE.Group(); car.position.set(-0.1, 0, 0.09); dyn.add(car);
      add(new THREE.BoxGeometry(0.16, 0.04, 0.08), mat(0x2f6fae), 0, 0.035, 0, car); add(new THREE.BoxGeometry(0.08, 0.03, 0.07), mat(0x9fc3e8), -0.01, 0.07, 0, car);
      for (const [x, z] of [[-0.05, -0.04], [0.05, -0.04], [-0.05, 0.04], [0.05, 0.04]]) add(new THREE.CylinderGeometry(0.015, 0.015, 0.012, 16), mat(0x222222), x, 0.015, z, car).rotation.x = Math.PI / 2;
      if (!st.hide) { const x0 = -0.02, xr = x0 + r * u, xb = x0 + (r + b) * u;
        add(new THREE.BoxGeometry(r * u, 0.006, 0.05), mat(0xe0b23a), x0 + r * u / 2, 0.006, -0.08); add(new THREE.BoxGeometry(b * u, 0.006, 0.05), mat(0xd0632c), xr + b * u / 2, 0.006, -0.08);
        add(new THREE.BoxGeometry(0.01, 0.12, 0.01), mat(0xd03030), xb, 0.06, -0.08);
        label(0, V3(x0 + r * u / 2, 0.02, -0.08), N(Math.round(r), 0) + ' m'); label(1, V3(xr + b * u / 2, 0.02, -0.08), N(Math.round(b), 0) + ' m'); label(2, V3(xb, 0.14, -0.08), N(Math.round(r + b), 0) + ' m'); }
      label(3, V3(-0.1, 0.12, 0.09), N(st.v, 0) + ' km/h');
    } else {
      const sk = new THREE.Group(); dyn.add(sk); const hs = 0.5 + st.M / 300;
      add(new THREE.BoxGeometry(0.32, 0.015, 0.1), mat(0x8a5a2b), 0, 0.04, 0, sk);
      for (const x of [-0.11, 0.11]) for (const z of [-0.04, 0.04]) add(new THREE.CylinderGeometry(0.018, 0.018, 0.015, 16), mat(0xe8e2d0), x, 0.018, z, sk).rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.05 * hs, 0.06 * hs, 0.3 * hs, 16), mat(0x2f6fae), 0, 0.05 + 0.15 * hs, 0, sk); add(new THREE.SphereGeometry(0.045, 20, 14), mat(0xe8c2a0), 0, 0.05 + 0.3 * hs + 0.045, 0, sk);
      const arm = add(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 10), mat(0x2f6fae), 0.09, 0.05 + 0.24 * hs, 0, sk); arm.rotation.z = Math.PI / 2;
      const rb = 0.025 + st.m * 0.008; add(new THREE.SphereGeometry(rb, 20, 14), mat(0xd0632c), 0.5, 0.05 + 0.24 * hs, 0);
      lineOf([V3(0.5 + rb + 0.01, 0.05 + 0.24 * hs, 0), V3(0.75, 0.05 + 0.24 * hs, 0)], 0xd0632c); label(0, V3(0.65, 0.08 + 0.24 * hs, 0), '10 m/s');
      if (!st.hide) { const w = recoil(st.M, st.m); lineOf([V3(-0.18, 0.08, 0), V3(-0.18 - w * 0.6, 0.08, 0)], 0x2f6fae); label(1, V3(-0.2 - w * 0.3, 0.12, 0), N(Math.round(w * 100) / 100, 2) + ' m/s'); }
      label(2, V3(0, 0.05 + 0.3 * hs + 0.13, 0), N(st.M, 0) + ' kg'); label(3, V3(0.5, 0.05 + 0.24 * hs - 0.06, 0), N(st.m, 0) + ' kg');
    }
  }
  bench.onFrame(dt => { if (g1 && !flat.state.hide) { const w = dt * 1.2; g1.rotation.z -= w; g2.rotation.z -= w * rat; wheel.rotation.z -= w * rat; } });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.technik3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
