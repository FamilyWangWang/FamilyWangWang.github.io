/* Alltagsphysik 7 (Kl. 7–10): Elfmeter, Bungee-Sprung, Standby-Verbrauch, Duschen oder Baden.
   mode 'elf': ball speed v (50–140 km/h, step 10) over 11 m; ziel 'ecke' (keeper needs 0.6 s) or 'nah' (0.35 s); t = 11 m / v.
   mode 'bungee': mass m (60/80/100 kg), rope stiffness k (100–400 N/m, step 50), rope 20 m, bridge 45 m above the water;
                  stretch x from m g (20 + x) = ½ k x².
   mode 'standby': standby power p (1–20 W), leiste 'ohne' (24 h/day) or 'mit' (8 h/day); 0.35 €/kWh.
   mode 'dusche': kopf 'normal' (12 L/min) or 'spar' (6 L/min), time t (1–30 min); bath 150 L; water 10 → 40 °C.
   apply(cfg) keys: mode, v, ziel, m, k, p, leiste, kopf, t, hide, reset, locked
   seen: 'el:<ziel>:<v>' · 'bu:<m>:<k>' · 'sb:<leiste>:<p>' · 'du:<kopf>:<t>'
   Registers window.Sims.alltag7_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const NEED = { ecke: 0.6, nah: 0.35 };
export const flug = v => 11 / (v / 3.6);
export function bungee(m, k) { const mg = m * 9.81, x = (mg + Math.sqrt(mg * mg + 2 * k * mg * 20)) / k; return { x, tief: 20 + x, rest: 45 - 20 - x }; }
export const standbyKWh = (p, leiste) => p * (leiste === 'mit' ? 8 : 24) * 365 / 1000;
const RATE = { normal: 12, spar: 6 };
export const duschL = (kopf, t) => RATE[kopf] * t;
const kWhPerL = 4190 * 30 / 3.6e6;
const STR = {
  v: L3('Schussgeschwindigkeit', '射门速度', 'Shot speed'), ziel: L3('Der Ball fliegt', '球飞向', 'The ball flies'), zielO: { ecke: L3('in die Ecke', '球门角', 'into the corner'), nah: L3('nah am Torwart vorbei', '守门员身边', 'close to the keeper') },
  m: L3('Masse der springenden Person', '跳跃者的质量', 'Mass of the jumper'), k: L3('Federhärte des Seils', '绳子的劲度系数', 'Stiffness of the rope'),
  p: L3('Standby-Leistung', '待机功率', 'Standby power'), leiste: L3('Steckdosenleiste', '插线板', 'Power strip'), leisteO: { ohne: L3('immer an (24 h)', '一直开着（24 h）', 'always on (24 h)'), mit: L3('nachts aus (8 h an)', '夜里关掉（开 8 h）', 'off at night (8 h on)') },
  kopf: L3('Duschkopf', '淋浴头', 'Shower head'), kopfO: { normal: L3('normal (12 L/min)', '普通（12 L/min）', 'normal (12 L/min)'), spar: L3('Sparduschkopf (6 L/min)', '节水型（6 L/min）', 'water-saving (6 L/min)') }, t: L3('Duschzeit', '淋浴时间', 'Shower time'),
  roE: L3('Flugzeit {t} s · Torwart braucht {n} s · {z}', '飞行时间 {t} s · 守门员需要 {n} s · {z}', 'flight time {t} s · keeper needs {n} s · {z}'), tor: L3('Tor!', '进球！', 'goal!'), geh: L3('der Torwart kommt hin', '守门员来得及', 'the keeper gets there'),
  roB: L3('Seildehnung {x} m · tiefster Punkt {d} m unter der Brücke · {r}', '绳子伸长 {x} m · 最低点在桥下 {d} m · {r}', 'rope stretch {x} m · lowest point {d} m below the bridge · {r}'),
  rest: L3('noch {w} m über dem Wasser', '离水面还有 {w} m', 'still {w} m above the water'), nass: L3('die Person würde ins Wasser tauchen', '人会扎进水里', 'the person would plunge into the water'),
  roS: L3('Standby-Energie pro Jahr: {e} kWh · Kosten: {c} € (0,35 €/kWh)', '每年待机耗电：{e} kWh · 费用：{c} €（0.35 €/kWh）', 'standby energy per year: {e} kWh · cost: €{c} (€0.35/kWh)'),
  roD: L3('Duschen: {v} L, {e} kWh · Vollbad: 150 L, {b} kWh', '淋浴：{v} L，{e} kWh · 盆浴：150 L，{b} kWh', 'shower: {v} L, {e} kWh · full bath: 150 L, {b} kWh'),
  tE: L3('Flugzeit des Balls', '球的飞行时间', 'Flight time of the ball'), tB: L3('Tiefster Punkt (Brücke 45 m hoch)', '最低点（桥高 45 m）', 'Lowest point (bridge 45 m high)'), tS: L3('Kosten im Jahr', '每年的费用', 'Cost per year'), tD: L3('Wasser: Dusche und Badewanne', '水量：淋浴与盆浴', 'Water: shower and bathtub'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const cost = (p, l) => standbyKWh(p, l) * 0.35;

function makeFlat(init) {
  const st = Object.assign({ mode: 'elf', v: 100, ziel: 'ecke', m: 80, k: 100, p: 1, leiste: 'ohne', kopf: 'normal', t: 5, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.ziel = sg('ziel', ['ecke', 'nah'], o => T(STR.zielO[o])); ctl.v = sl('v', 50, 140, 10, v => N(v, 0) + ' km/h');
    ctl.m = sg('m', [60, 80, 100], o => N(o, 0) + ' kg'); ctl.k = sl('k', 100, 400, 50, v => N(v, 0) + ' N/m');
    ctl.leiste = sg('leiste', ['ohne', 'mit'], o => T(STR.leisteO[o])); ctl.p = sl('p', 1, 20, 1, v => N(v, 0) + ' W');
    ctl.kopf = sg('kopf', ['normal', 'spar'], o => T(STR.kopfO[o])); ctl.t = sl('t', 1, 30, 1, v => N(v, 0) + ' min');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ elf: ['ziel', 'v'], bungee: ['m', 'k'], standby: ['leiste', 'p'], dusche: ['kopf', 't'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'elf') { see(`el:${st.ziel}:${st.v}`); const t = flug(st.v); ro = T(STR.roE).replace('{t}', N(t, 2)).replace('{n}', N(NEED[st.ziel], 2)).replace('{z}', T(t >= NEED[st.ziel] ? STR.geh : STR.tor)); }
    else if (Mo === 'bungee') { see(`bu:${st.m}:${st.k}`); const b = bungee(st.m, st.k); ro = T(STR.roB).replace('{x}', N(b.x, 2)).replace('{d}', N(b.tief, 2)).replace('{r}', b.rest >= 0 ? T(STR.rest).replace('{w}', N(b.rest, 2)) : T(STR.nass)); }
    else if (Mo === 'standby') { see(`sb:${st.leiste}:${st.p}`); ro = T(STR.roS).replace('{e}', N(standbyKWh(st.p, st.leiste), 1)).replace('{c}', N(cost(st.p, st.leiste), 2)); }
    else { see(`du:${st.kopf}:${st.t}`); const v = duschL(st.kopf, st.t); ro = T(STR.roD).replace('{v}', N(v, 0)).replace('{e}', N(v * kWhPerL, 2)).replace('{b}', N(150 * kWhPerL, 2)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = (xs, ys, xl, yl) => { line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)'); xs.forEach(([v, x]) => tx(x, 155, v, 7)); ys.forEach(([v, y]) => tx(36, y + 3, v, 7, 'end')); tx(310, 165, xl, 7, 'end'); tx(44, 24, yl, 7, 'start'); };
    tx(170, 13, T(STR[{ elf: 'tE', bungee: 'tB', standby: 'tS', dusche: 'tD' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'elf') {
      const X = v => 40 + (v - 50) / 90 * 270, Y = t => 145 - t / 0.9 * 115;
      axes([50, 80, 110, 140].map(v => [N(v, 0), X(v)]), [0, 0.3, 0.6, 0.9].map(t => [N(t, 1), Y(t)]), 'km/h', 's');
      line(40, Y(NEED[st.ziel]), 310, Y(NEED[st.ziel]), 'stroke:#2a9d5a;stroke-dasharray:3 2');
      if (st.hide) { tx(X(st.v), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let v = 50; v <= 140; v += 2) d += (v > 50 ? 'L' : 'M') + X(v) + ',' + Y(flug(v)); s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.6' });
      s.el('circle', { cx: X(st.v), cy: Y(flug(st.v)), r: 3.5, style: 'fill:#d0632c' });
    } else if (Mo === 'bungee') {
      const Y = d => 25 + d / 50 * 125;
      s.el('rect', { x: 60, y: 20, width: 220, height: 5, style: 'fill:var(--text)' }); s.el('rect', { x: 40, y: Y(45), width: 260, height: 150 - Y(45), style: 'fill:#4aa3d8;fill-opacity:0.5' });
      [0, 20, 40].forEach(d => tx(34, Y(d) + 3, N(d, 0) + ' m', 7, 'end')); line(170, Y(0), 170, Y(20), 'stroke:#8a5a2a;stroke-width:2');
      if (st.hide) { tx(200, 100, '?', 16, 'middle', 'var(--text)', 700); return; }
      const b = bungee(st.m, st.k); line(170, Y(20), 170, Y(Math.min(50, b.tief)), 'stroke:#d0632c;stroke-width:2;stroke-dasharray:4 2'); s.el('circle', { cx: 170, cy: Y(Math.min(50, b.tief)), r: 4, style: 'fill:#2f6fae' });
      tx(180, Y(20) + 3, T(L3('Seil ungedehnt', '绳子原长', 'rope unstretched')), 7, 'start'); tx(180, Y(Math.min(50, b.tief)) + 3, N(b.tief, 1) + ' m', 8, 'start', 'var(--text)', 700);
    } else if (Mo === 'standby') {
      const X = p => 40 + p / 20 * 270, Y = c => 145 - c / 70 * 115;
      axes([0, 5, 10, 15, 20].map(p => [N(p, 0), X(p)]), [0, 20, 40, 60].map(c => [N(c, 0), Y(c)]), 'W', '€');
      if (st.hide) { tx(X(st.p), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      ['ohne', 'mit'].forEach(l => s.el('line', { x1: X(0), y1: Y(0), x2: X(20), y2: Y(cost(20, l)), style: `stroke:${l === 'ohne' ? '#d0632c' : '#2a9d5a'};stroke-width:${l === st.leiste ? 2 : 1};opacity:${l === st.leiste ? 1 : 0.35}` }));
      s.el('circle', { cx: X(st.p), cy: Y(cost(st.p, st.leiste)), r: 3.5, style: 'fill:var(--text)' });
    } else {
      const Y = v => 145 - v / 360 * 115;
      [[90, 150, '#9fb8c8', T(L3('Badewanne', '浴缸', 'bathtub'))], [220, st.hide ? 0 : duschL(st.kopf, st.t), '#4aa3d8', T(L3('Dusche', '淋浴', 'shower'))]].forEach(([x, v, c, lab]) => { s.el('rect', { x: x - 30, y: Y(v), width: 60, height: 145 - Y(v), style: `fill:${c}` }); tx(x, 158, lab, 8, 'middle', 'var(--text)', 600); if (v) tx(x, Y(v) - 4, N(v, 0) + ' L', 8, 'middle', 'var(--text)', 700); });
      line(40, Y(150), 300, Y(150), 'stroke:var(--muted);stroke-dasharray:3 2');
      if (st.hide) tx(220, 100, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'v', 'ziel', 'm', 'k', 'p', 'leiste', 'kopf', 't'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { elf: [V3(0.3, 0.16, 0.32), V3(0, 0.03, 0)], bungee: [V3(0.32, 0.18, 0.36), V3(0, 0.12, 0)], standby: [V3(0.05, 0.18, 0.32), V3(0, 0.04, 0)], dusche: [V3(0.25, 0.22, 0.36), V3(0, 0.06, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.elf[0], target: CAM.elf[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const lineP = (pts, color, dashed = false) => { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.008, gapSize: 0.005 }) : new THREE.LineBasicMaterial({ color })); if (dashed) l.computeLineDistances(); dyn.add(l); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.v, st.ziel, st.m, st.k, st.p, st.leiste, st.kopf, st.t, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'elf') {
      const s = 0.02, gw = 7.32 * s, gh = 2.44 * s, white = mat(0xffffff);
      add(new THREE.BoxGeometry(0.36, 0.002, 0.34), mat(0x4c8a3c, { roughness: 1 }), 0, -0.001, 0);
      add(new THREE.BoxGeometry(0.003, gh, 0.003), white, -gw / 2, gh / 2, -0.1); add(new THREE.BoxGeometry(0.003, gh, 0.003), white, gw / 2, gh / 2, -0.1); add(new THREE.BoxGeometry(gw, 0.003, 0.003), white, 0, gh, -0.1);
      const bz = -0.1 + 11 * s; add(new THREE.SphereGeometry(0.004, 12, 10), mat(0xf4f4f4), 0, 0.004, bz);
      const kx = st.ziel === 'ecke' ? 0 : 0.012; add(new THREE.BoxGeometry(0.012, 0.036, 0.006), mat(0x2f6fae), kx, 0.02, -0.098); add(new THREE.SphereGeometry(0.0055, 10, 8), mat(0xe8b89a), kx, 0.043, -0.098);
      const tgt = st.ziel === 'ecke' ? V3(-gw / 2 + 0.008, gh - 0.008, -0.1) : V3(0.03, 0.012, -0.1);
      lineP([V3(0, 0.004, bz), tgt], 0xd0632c, true);
      if (!st.hide) { label(0, V3(0, 0.02, bz), N(flug(st.v), 2) + ' s'); label(1, V3(0, gh + 0.012, -0.1), T(flug(st.v) >= NEED[st.ziel] ? STR.geh : STR.tor)); }
    } else if (Mo === 'bungee') {
      const s = 0.0045, top = 45 * s, b = bungee(st.m, st.k);
      add(new THREE.BoxGeometry(0.3, 0.008, 0.05), mat(0x8a8f96), 0, top, 0); add(new THREE.BoxGeometry(0.012, top, 0.04), mat(0x8a8f96), -0.14, top / 2, 0); add(new THREE.BoxGeometry(0.012, top, 0.04), mat(0x8a8f96), 0.14, top / 2, 0);
      add(new THREE.BoxGeometry(0.4, 0.004, 0.2), mat(0x3a7fb0, { transparent: true, opacity: 0.8 }), 0, 0, 0);
      const yl = top - Math.min(48, (st.hide ? 20 : b.tief)) * s;
      lineP([V3(0, top, 0), V3(0, yl + 0.012, 0)], 0x2a2a2a);
      add(new THREE.CylinderGeometry(0.005, 0.004, 0.016, 10), mat(0xd0632c), 0, yl + 0.004, 0); add(new THREE.SphereGeometry(0.0045, 10, 8), mat(0xe8b89a), 0, yl - 0.008, 0);
      if (!st.hide) { label(0, V3(0.02, yl, 0), N(b.tief, 1) + ' m'); label(1, V3(-0.12, 0.012, 0.06), b.rest >= 0 ? T(STR.rest).replace('{w}', N(b.rest, 1)) : T(STR.nass)); }
    } else if (Mo === 'standby') {
      add(new THREE.BoxGeometry(0.2, 0.12, 0.012), mat(0x1c1c1e), 0, 0.075, -0.03); add(new THREE.BoxGeometry(0.03, 0.015, 0.03), mat(0x2a2a2c), 0, 0.008, -0.03);
      add(new THREE.SphereGeometry(0.003, 10, 8), new THREE.MeshStandardMaterial({ color: 0xff3020, emissive: 0xff2010, emissiveIntensity: st.leiste === 'mit' ? 0.4 : 1 }), 0.09, 0.02, -0.023);
      add(new THREE.BoxGeometry(0.12, 0.012, 0.03), mat(0xf0f0f0), 0, 0.006, 0.07); add(new THREE.BoxGeometry(0.012, 0.008, 0.012), mat(st.leiste === 'mit' ? 0x2a9d5a : 0xd0632c), 0.05, 0.014, 0.07);
      if (!st.hide) { const c = cost(st.p, st.leiste), h = c / 70 * 0.15; add(new THREE.CylinderGeometry(0.012, 0.012, Math.max(0.002, h), 18), mat(0xd8b040, { metalness: 0.6, roughness: 0.3 }), 0.15, Math.max(0.002, h) / 2, 0.03); label(0, V3(0.15, h + 0.01, 0.03), N(c, 2) + ' €'); }
      label(1, V3(0, 0.15, -0.03), N(st.p, 0) + ' W');
    } else {
      const s = 0.0006;
      add(new THREE.BoxGeometry(0.2, 0.06, 0.09), mat(0xf4f4f4, { transparent: true, opacity: 0.35 }), -0.06, 0.03, 0);
      add(new THREE.BoxGeometry(0.19, 150 * s / 1.5 * 0.6, 0.08), mat(0x6ab4e0, { transparent: true, opacity: 0.8 }), -0.06, 150 * s / 1.5 * 0.3, 0);
      label(0, V3(-0.06, 0.07, 0), '150 L');
      const v = st.hide ? 0 : duschL(st.kopf, st.t), hh = v * s / 1.5 * 0.6;
      add(new THREE.BoxGeometry(0.08, 0.06, 0.08), mat(0xf4f4f4, { transparent: true, opacity: 0.25 }), 0.12, 0.03, 0);
      if (v) { add(new THREE.BoxGeometry(0.075, hh, 0.075), mat(0x4aa3d8, { transparent: true, opacity: 0.8 }), 0.12, hh / 2, 0); label(1, V3(0.12, hh + 0.012, 0), N(v, 0) + ' L'); }
      add(new THREE.CylinderGeometry(0.002, 0.002, 0.14, 8), mat(0xaaaaaa, { metalness: 0.7 }), 0.155, 0.07, -0.035); add(new THREE.CylinderGeometry(0.012, 0.008, 0.006, 16), mat(st.kopf === 'spar' ? 0x2a9d5a : 0xaaaaaa, { metalness: 0.6 }), 0.14, 0.14, -0.035);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag7_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
