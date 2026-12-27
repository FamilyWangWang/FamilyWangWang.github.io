/* Alltagsphysik 8 (Kl. 7–10): Funksignal zum Mars, Elektroauto laden, Stabhochsprung, Xylophon.
   mode 'funk': Earth–Mars distance d (75–400 million km, step 25); signal at 300 000 km/s; t = d / c.
   mode 'laden': 60 kWh battery from 20 % to target z (30–100 %, step 10); lader 'steckdose' 2.3 kW, 'wallbox' 11 kW, 'schnell' 150 kW;
                 no losses; 15 kWh per 100 km.
   mode 'stab': run-up speed v (3–10 m/s, step 0.5), ort 'erde' (9.81) or 'mond' (1.62); h = 1.0 m + v² / (2 g).
   mode 'xylo': bar length L (15–40 cm, step 0.5); f = 440 Hz · (30 / L)².
   apply(cfg) keys: mode, d, lader, z, v, ort, L, hide, reset, locked
   seen: 'fu:<d>' · 'la:<lader>:<z>' · 'st:<ort>:<v>' · 'xy:<L>'
   Registers window.Sims.alltag8_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export const funkMin = d => d * 1e6 / 3e5 / 60;
const PW = { steckdose: 2.3, wallbox: 11, schnell: 150 };
export const ladeKWh = z => 0.6 * (z - 20);
export const ladeH = (lader, z) => ladeKWh(z) / PW[lader];
const G = { erde: 9.81, mond: 1.62 };
export const stabH = (ort, v) => 1 + v * v / (2 * G[ort]);
export const xyloF = L => 440 * (30 / L) ** 2;
const hm = h => { const t = Math.round(h * 60), H = Math.floor(t / 60), M = t % 60; return (H ? H + ' h ' : '') + M + ' min'; };
const STR = {
  d: L3('Entfernung Erde–Mars', '地球到火星的距离', 'Earth–Mars distance'),
  lader: L3('Ladestation', '充电设备', 'Charger'), laderO: { steckdose: L3('Steckdose 2,3 kW', '家用插座 2.3 kW', 'socket 2.3 kW'), wallbox: L3('Wallbox 11 kW', '壁挂充电桩 11 kW', 'wallbox 11 kW'), schnell: L3('Schnelllader 150 kW', '快充 150 kW', 'fast charger 150 kW') },
  z: L3('Laden bis', '充到', 'Charge up to'),
  v: L3('Anlaufgeschwindigkeit', '助跑速度', 'Run-up speed'), ort: L3('Ort', '地点', 'Place'), ortO: { erde: L3('Erde', '地球', 'Earth'), mond: L3('Mond', '月球', 'Moon') },
  L: L3('Länge des Klangstabs', '音条长度', 'Length of the bar'),
  roF: L3('Funksignal zum Mars: {t} min · hin und zurück: {r} min · zum Vergleich: Mond 1,3 s, Sonne 8,3 min', '到火星的无线电信号：{t} min · 往返：{r} min · 对比：月球 1.3 s，太阳 8.3 min', 'radio signal to Mars: {t} min · there and back: {r} min · for comparison: Moon 1.3 s, Sun 8.3 min'),
  roL: L3('nachgeladen {e} kWh (≈ {k} km Reichweite) · Ladezeit {t}', '充入 {e} kWh（≈ 续航 {k} km）· 充电时间 {t}', 'charged {e} kWh (≈ {k} km of range) · charging time {t}'),
  roS: L3('Schwerpunkt steigt um {g} m · erreichbare Höhe ≈ {h} m', '重心升高 {g} m · 可达高度 ≈ {h} m', 'centre of mass rises by {g} m · reachable height ≈ {h} m'),
  roX: L3('Ton: {f} Hz', '音高：{f} Hz', 'note: {f} Hz'),
  tF: L3('Signallaufzeit und Entfernung', '信号传播时间与距离', 'Signal time and distance'), tL: L3('Ladezeit (Akku 60 kWh, Start 20 %)', '充电时间（电池 60 kWh，起始 20 %）', 'Charging time (60 kWh battery, start 20 %)'), tS: L3('Höhe und Anlaufgeschwindigkeit', '高度与助跑速度', 'Height and run-up speed'), tX: L3('Tonhöhe und Stablänge', '音高与音条长度', 'Pitch and bar length'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'funk', d: 100, lader: 'wallbox', z: 30, v: 6, ort: 'erde', L: 30, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.d = sl('d', 75, 400, 25, v => N(v, 0) + ' Mio. km');
    ctl.lader = sg('lader', ['steckdose', 'wallbox', 'schnell'], o => T(STR.laderO[o])); ctl.z = sl('z', 30, 100, 10, v => N(v, 0) + ' %');
    ctl.ort = sg('ort', ['erde', 'mond'], o => T(STR.ortO[o])); ctl.v = sl('v', 3, 10, 0.5, v => N(v, 1) + ' m/s');
    ctl.L = sl('L', 15, 40, 0.5, v => N(v, 1) + ' cm');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ funk: ['d'], laden: ['lader', 'z'], stab: ['ort', 'v'], xylo: ['L'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'funk') { see(`fu:${st.d}`); ro = T(STR.roF).replace('{t}', N(funkMin(st.d), 2)).replace('{r}', N(2 * funkMin(st.d), 2)); }
    else if (Mo === 'laden') { see(`la:${st.lader}:${st.z}`); const e = ladeKWh(st.z); ro = T(STR.roL).replace('{e}', N(e, 0)).replace('{k}', N(Math.round(e / 0.15), 0)).replace('{t}', hm(ladeH(st.lader, st.z))); }
    else if (Mo === 'stab') { see(`st:${st.ort}:${st.v}`); ro = T(STR.roS).replace('{g}', N(stabH(st.ort, st.v) - 1, 2)).replace('{h}', N(stabH(st.ort, st.v), 2)); }
    else { see(`xy:${st.L}`); ro = T(STR.roX).replace('{f}', N(Math.round(xyloF(st.L)), 0)); }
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
    const curve = (f, x0, x1, X, Y, c) => { let d = ''; for (let i = 0; i <= 100; i++) { const x = x0 + (x1 - x0) * i / 100; d += (i ? 'L' : 'M') + X(x) + ',' + Y(f(x)); } s.el('path', { d, style: `fill:none;stroke:${c};stroke-width:1.6` }); };
    tx(170, 13, T(STR[{ funk: 'tF', laden: 'tL', stab: 'tS', xylo: 'tX' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'funk') {
      const X = d => 40 + (d - 50) / 350 * 270, Y = t => 145 - t / 25 * 115;
      axes([50, 150, 250, 400].map(d => [N(d, 0), X(d)]), [0, 10, 20].map(t => [N(t, 0), Y(t)]), 'Mio. km', 'min');
      if (st.hide) { tx(X(st.d), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      curve(funkMin, 50, 400, X, Y, '#2f6fae'); s.el('circle', { cx: X(st.d), cy: Y(funkMin(st.d)), r: 3.5, style: 'fill:#d0632c' });
    } else if (Mo === 'laden') {
      const X = z => 40 + (z - 20) / 80 * 270, top = st.lader === 'steckdose' ? 22 : 12, Y = h => 145 - Math.min(h, top) / top * 115;
      axes([20, 40, 60, 80, 100].map(z => [N(z, 0) + ' %', X(z)]), (top > 12 ? [0, 5, 10, 15, 20] : [0, 4, 8, 12]).map(h => [N(h, 0), Y(h)]), '', 'h');
      if (st.hide) { tx(X(st.z), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      Object.keys(PW).forEach(l => { let d = ''; for (let z = 20; z <= 100; z += 1) d += (z > 20 ? 'L' : 'M') + X(z) + ',' + Y(ladeH(l, z)); s.el('path', { d, style: `fill:none;stroke:${{ steckdose: '#d0632c', wallbox: '#2f6fae', schnell: '#2a9d5a' }[l]};stroke-width:${l === st.lader ? 2 : 1};opacity:${l === st.lader ? 1 : 0.35}` }); });
      s.el('circle', { cx: X(st.z), cy: Y(ladeH(st.lader, st.z)), r: 3.5, style: 'fill:var(--text)' });
    } else if (Mo === 'stab') {
      const X = v => 40 + (v - 3) / 7 * 270, top = st.ort === 'mond' ? 35 : 14, Y = h => 145 - Math.min(h, top) / top * 115;
      axes([3, 5, 7, 9].map(v => [N(v, 0), X(v)]), (top > 14 ? [0, 10, 20, 30] : [0, 5, 10]).map(h => [N(h, 0), Y(h)]), 'm/s', 'm');
      line(40, Y(5), 310, Y(5), 'stroke:#2a9d5a;stroke-dasharray:3 2'); tx(306, Y(5) - 3, '5 m', 7, 'end', '#2a9d5a', 600);
      if (st.hide) { tx(X(st.v), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      curve(v => stabH(st.ort, v), 3, 10, X, Y, '#2f6fae'); s.el('circle', { cx: X(st.v), cy: Y(stabH(st.ort, st.v)), r: 3.5, style: 'fill:#d0632c' });
    } else {
      const X = L => 40 + (L - 15) / 25 * 270, Y = f => 145 - Math.min(f, 2000) / 2000 * 115;
      axes([15, 20, 30, 40].map(L => [N(L, 0), X(L)]), [0, 880, 1760].map(f => [N(f, 0), Y(f)]), 'cm', 'Hz');
      if (st.hide) { tx(X(st.L), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      curve(xyloF, 15, 40, X, Y, '#2f6fae'); s.el('circle', { cx: X(st.L), cy: Y(xyloF(st.L)), r: 3.5, style: 'fill:#d0632c' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'd', 'lader', 'z', 'v', 'ort', 'L'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { funk: [V3(0, 0.38, 0.32), V3(0, 0, 0)], laden: [V3(0.25, 0.16, 0.3), V3(0, 0.04, 0)], stab: [V3(0.32, 0.16, 0.4), V3(0, 0.1, 0)], xylo: [V3(0.05, 0.25, 0.3), V3(0, 0.02, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.funk[0], target: CAM.funk[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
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
    const kk = JSON.stringify([Mo, st.d, st.lader, st.z, st.v, st.ort, st.L, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'funk') {
      const s = 0.0006, rE = 150 * s, rM = 228 * s;
      add(new THREE.SphereGeometry(0.014, 24, 16), new THREE.MeshBasicMaterial({ color: 0xffd040 }), 0, 0, 0);
      const ring = r => { const p = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2; p.push(V3(r * Math.cos(a), 0, r * Math.sin(a))); } lineP(p, 0x666666, true); }; ring(rE); ring(rM);
      // place Mars so that |E − M| = d (cosine rule)
      const d = st.d * s, c = Math.max(-1, Math.min(1, (rE * rE + rM * rM - d * d) / (2 * rE * rM))), a = Math.acos(c);
      const E = V3(rE, 0, 0), M = V3(rM * Math.cos(a), 0, -rM * Math.sin(a));
      add(new THREE.SphereGeometry(0.006, 16, 12), mat(0x2f6fae), E.x, E.y, E.z); add(new THREE.SphereGeometry(0.005, 16, 12), mat(0xc0583a), M.x, M.y, M.z);
      lineP([E, M], 0x2a9d5a, true); label(0, E.clone().add(V3(0.01, 0.01, 0)), T(L3('Erde', '地球', 'Earth'))); label(1, M.clone().add(V3(0, 0.01, 0)), T(L3('Mars', '火星', 'Mars')));
      if (!st.hide) label(2, E.clone().add(M).multiplyScalar(0.5).add(V3(0, 0.012, 0)), N(funkMin(st.d), 1) + ' min');
    } else if (Mo === 'laden') {
      add(new THREE.BoxGeometry(0.2, 0.045, 0.09), mat(0x2f6fae, { metalness: 0.3 }), -0.03, 0.035, 0); add(new THREE.BoxGeometry(0.12, 0.035, 0.085), mat(0x9fc0dc, { transparent: true, opacity: 0.7 }), -0.04, 0.072, 0);
      [-0.09, 0.03].forEach(x => [-0.045, 0.045].forEach(z => add(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 16), mat(0x222222), x, 0.016, z).rotation.x = Math.PI / 2));
      const bw = 0.12, lvl = st.hide ? 0.2 : st.z / 100; add(new THREE.BoxGeometry(bw, 0.006, 0.05), mat(0x333333, { transparent: true, opacity: 0.4 }), -0.03, 0.06, 0.09); add(new THREE.BoxGeometry(bw * lvl, 0.007, 0.048), mat(0x2a9d5a), -0.03 - bw / 2 + bw * lvl / 2, 0.06, 0.09);
      const hpost = st.lader === 'schnell' ? 0.12 : st.lader === 'wallbox' ? 0.05 : 0.02; add(new THREE.BoxGeometry(0.03, hpost, 0.03), mat(st.lader === 'schnell' ? 0x2a9d5a : 0xdddddd), 0.14, hpost / 2 + (st.lader === 'steckdose' ? 0.03 : 0), -0.02);
      lineP([V3(0.14, (st.lader === 'steckdose' ? 0.03 : 0) + hpost / 2, -0.005), V3(0.1, 0.02, 0.02), V3(0.07, 0.04, 0.04)], 0x111111);
      if (!st.hide) { label(0, V3(-0.03, 0.075, 0.09), N(st.z, 0) + ' %'); label(1, V3(0.14, hpost + 0.04, -0.02), hm(ladeH(st.lader, st.z))); }
    } else if (Mo === 'stab') {
      const s = 0.012, h = st.hide ? 1 : Math.min(14, stabH(st.ort, st.v));
      add(new THREE.BoxGeometry(0.4, 0.002, 0.14), mat(st.ort === 'mond' ? 0xb8b4ac : 0xc0583a, { roughness: 1 }), 0, -0.001, 0);
      [-1, 1].forEach(k => add(new THREE.CylinderGeometry(0.002, 0.002, 6 * s, 8), mat(0xdddddd), 0.06, 3 * s, k * 0.04));
      add(new THREE.CylinderGeometry(0.0012, 0.0012, 0.08, 8), mat(0xe8c040), 0.06, 5 * s, 0).rotation.x = Math.PI / 2; label(0, V3(0.06, 5 * s + 0.004, 0.04), '5 m');
      add(new THREE.SphereGeometry(0.006, 12, 10), mat(0xd0632c), 0.06, h * s, 0); lineP([V3(-0.15, 0.01, 0), V3(0.0, 0.0, 0), V3(0.06, h * s, 0)], 0x2f6fae, true);
      lineP([V3(0.0, 0.0, 0), V3(0.05, 4.4 * s, 0)], 0x555555);
      if (!st.hide) label(1, V3(0.08, h * s, 0), N(h, 2) + ' m');
    } else {
      const s = 0.004;
      add(new THREE.BoxGeometry(0.26, 0.012, 0.18), mat(0x6a4a2a), 0, 0.006, 0);
      [40, 35, 30, 25, 21, 18, 15].forEach((L, i) => add(new THREE.BoxGeometry(0.022, 0.008, L * s), mat(0xb08a5a), -0.11 + i * 0.03, 0.017, 0));
      add(new THREE.BoxGeometry(0.026, 0.01, st.L * s), mat(0xd0632c), 0.11, 0.019, 0);
      add(new THREE.CylinderGeometry(0.0015, 0.0015, 0.08, 8), mat(0x6a4a2a), 0.08, 0.05, 0.05).rotation.z = 0.9; add(new THREE.SphereGeometry(0.006, 12, 10), mat(0xd04040), 0.11, 0.03, 0.05);
      label(0, V3(0.11, 0.03, -st.L * s / 2), N(st.L, 1) + ' cm'); if (!st.hide) label(1, V3(0.11, 0.05, 0), N(Math.round(xyloF(st.L)), 0) + ' Hz');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alltag8_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
