/* Chemie im Alltag 2 (Kl. 8–10): CO₂ aus dem Tank, LiOH-Filter in der Raumkapsel, Handwärmer, Calcium im Mineralwasser.
   mode 'tank': fuel 'benzin' (as octane C₈H₁₈, 114 g/mol, 0.75 kg/L) / 'diesel' (as cetane C₁₆H₃₄, 226 g/mol, 0.83 kg/L); L 5–60 step 5.
   mode 'lioh': 2 LiOH + CO₂ → Li₂CO₃ + H₂O (48 g bind 44 g); crew n 1–6, LiOH mass m 2–20 kg; 1 kg CO₂ per person and day.
   mode 'hand': 4 Fe + 3 O₂ → 2 Fe₂O₃, 412 kJ per mol Fe; iron mass m 5–40 g; heat output 5 W.
   mode 'wasser': sorte a/b/c with 40/150/550 mg Ca²⁺ per litre; V 0.5–5 L step 0.5.
   apply(cfg) keys: mode, fuel, L, n, m, fe, sorte, V, hide, reset, locked
   seen: 'ta:<fuel>:<L>' · 'li:<n>:<m>' · 'ha:<fe>' · 'mw:<sorte>:<V>'
   Registers window.Sims.chemalltag2_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const FUEL = { benzin: { rho: 0.75, f: 352 / 114 }, diesel: { rho: 0.83, f: 704 / 226 } };
export const co2PerL = fu => FUEL[fu].rho * FUEL[fu].f;
export const liDays = (n, m) => m * 44 / 48 / n;
export const handKJ = g => g / 55.85 * 412;
const CA = { a: 40, b: 150, c: 550 };
const STR = {
  fuel: L3('Kraftstoff', '燃料', 'Fuel'), fuelO: { benzin: L3('Benzin', '汽油', 'petrol'), diesel: L3('Diesel', '柴油', 'diesel') },
  L: L3('Getankte Menge', '加油量', 'Amount filled'),
  n: L3('Besatzung', '乘员人数', 'Crew'), m: L3('Lithiumhydroxid an Bord', '舱内氢氧化锂', 'Lithium hydroxide on board'),
  fe: L3('Eisenpulver im Handwärmer', '暖手包中的铁粉', 'Iron powder in the hand warmer'),
  sorte: L3('Mineralwasser', '矿泉水', 'Mineral water'), sorteO: { a: L3('Sorte A', 'A 款', 'Brand A'), b: L3('Sorte B', 'B 款', 'Brand B'), c: L3('Sorte C', 'C 款', 'Brand C') },
  V: L3('Getrunkene Menge', '饮用量', 'Amount drunk'),
  roT: L3('{L} L = {k} kg Kraftstoff → {c} kg CO₂ · Reichweite bei 6 L/100 km: {s} km', '{L} L = {k} kg 燃料 → {c} kg CO₂ · 按 6 L/100 km 可行驶 {s} km', '{L} L = {k} kg of fuel → {c} kg of CO₂ · range at 6 L/100 km: {s} km'),
  roL: L3('{m} kg LiOH binden {c} kg CO₂ · reicht für {d} Tage', '{m} kg LiOH 可吸收 {c} kg CO₂ · 够用 {d} 天', '{m} kg of LiOH bind {c} kg of CO₂ · lasts {d} days'),
  roH: L3('{g} g Eisen ({n} mol) → {q} kJ Wärme · bei 5 W: {h} h · gebundener Sauerstoff: {o} g', '{g} g 铁（{n} mol）→ {q} kJ 热量 · 按 5 W：{h} h · 结合的氧：{o} g', '{g} g of iron ({n} mol) → {q} kJ of heat · at 5 W: {h} h · oxygen bound: {o} g'),
  roW: L3('{c} mg Calcium pro Liter · {V} L enthalten {g} mg Calcium = {p} % von 1000 mg', '每升含钙 {c} mg · {V} L 含钙 {g} mg = 1000 mg 的 {p} %', '{c} mg of calcium per litre · {V} L contain {g} mg of calcium = {p} % of 1000 mg'),
  tT: L3('CO₂ aus dem Tank', '油箱里的燃料产生的 CO₂', 'CO₂ from the tank'), tL: L3('CO₂-Filter in der Raumkapsel', '太空舱里的 CO₂ 过滤器', 'CO₂ filter in the space capsule'), tH: L3('Wärme aus Eisenpulver', '铁粉放出的热量', 'Heat from iron powder'), tW: L3('Calcium im Mineralwasser', '矿泉水中的钙', 'Calcium in mineral water'),
  tage: L3('Tage', '天', 'days'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'tank', fuel: 'benzin', L: 20, n: 3, m: 5, fe: 5, sorte: 'a', V: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.fuel = sg('fuel', ['benzin', 'diesel'], o => T(STR.fuelO[o])); ctl.L = sl('L', 5, 60, 5, v => N(v, 0) + ' L');
    ctl.n = sl('n', 1, 6, 1, v => N(v, 0)); ctl.m = sl('m', 2, 20, 1, v => N(v, 0) + ' kg');
    ctl.fe = sl('fe', 5, 40, 5, v => N(v, 0) + ' g');
    ctl.sorte = sg('sorte', ['a', 'b', 'c'], o => T(STR.sorteO[o])); ctl.V = sl('V', 0.5, 5, 0.5, v => N(v, 1) + ' L');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ tank: ['fuel', 'L'], lioh: ['n', 'm'], hand: ['fe'], wasser: ['sorte', 'V'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'tank') { see(`ta:${st.fuel}:${st.L}`); ro = T(STR.roT).replace('{L}', N(st.L, 0)).replace('{k}', N(st.L * FUEL[st.fuel].rho, 2)).replace('{c}', N(st.L * co2PerL(st.fuel), 1)).replace('{s}', N(st.L / 6 * 100, 0)); }
    else if (Mo === 'lioh') { see(`li:${st.n}:${st.m}`); ro = T(STR.roL).replace('{m}', N(st.m, 0)).replace('{c}', N(st.m * 44 / 48, 2)).replace('{d}', N(liDays(st.n, st.m), 2)); }
    else if (Mo === 'hand') { see(`ha:${st.fe}`); const q = handKJ(st.fe); ro = T(STR.roH).replace('{g}', N(st.fe, 0)).replace('{n}', N(st.fe / 55.85, 3)).replace('{q}', N(q, 1)).replace('{h}', N(q * 1000 / 5 / 3600, 2)).replace('{o}', N(st.fe / 55.85 * 0.75 * 32, 1)); }
    else { see(`mw:${st.sorte}:${st.V}`); const g = CA[st.sorte] * st.V; ro = T(STR.roW).replace('{c}', N(CA[st.sorte], 0)).replace('{V}', N(st.V, 1)).replace('{g}', N(g, 0)).replace('{p}', N(g / 10, 1)); }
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
    tx(170, 13, T(STR[{ tank: 'tT', lioh: 'tL', hand: 'tH', wasser: 'tW' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const mark = (X, Y) => s.el('circle', { cx: X, cy: Y, r: 3.5, style: 'fill:var(--text)' });
    if (Mo === 'tank') {
      const X = l => 40 + l / 60 * 270, Y = c => 145 - c / 160 * 115;
      axes([0, 20, 40, 60].map(l => [N(l, 0), X(l)]), [0, 50, 100, 150].map(c => [N(c, 0), Y(c)]), 'L', 'kg CO₂');
      line(40, Y(100), 310, Y(100), 'stroke:#d0632c;stroke-dasharray:3 2');
      if (st.hide) { tx(X(st.L), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      ['benzin', 'diesel'].forEach(fu => line(X(0), Y(0), X(60), Y(60 * co2PerL(fu)), `stroke:${fu === 'benzin' ? '#2f6fae' : '#8a6a2c'};stroke-width:${fu === st.fuel ? 2.2 : 1};opacity:${fu === st.fuel ? 1 : 0.45}`));
      tx(X(60) - 2, Y(60 * co2PerL('diesel')) - 4, T(STR.fuelO.diesel), 7, 'end', '#8a6a2c', 600); tx(X(60) - 2, Y(60 * co2PerL('benzin')) + 10, T(STR.fuelO.benzin), 7, 'end', '#2f6fae', 600);
      mark(X(st.L), Y(st.L * co2PerL(st.fuel)));
    } else if (Mo === 'lioh') {
      const X = m => 40 + m / 20 * 270, Y = d => 145 - d / 10 * 115;
      axes([0, 5, 10, 15, 20].map(m => [N(m, 0), X(m)]), [0, 2, 4, 6, 8, 10].map(d => [N(d, 0), Y(d)]), 'kg LiOH', T(STR.tage));
      if (st.hide) { tx(X(st.m), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      const mEnd = Math.min(20, 10 * 48 * st.n / 44); line(X(0), Y(0), X(mEnd), Y(liDays(st.n, mEnd)), 'stroke:#2f6fae;stroke-width:1.8');
      mark(X(st.m), Y(Math.min(10, liDays(st.n, st.m))));
    } else if (Mo === 'hand') {
      const X = g => 40 + g / 40 * 270, Y = q => 145 - q / 300 * 115;
      axes([0, 10, 20, 30, 40].map(g => [N(g, 0), X(g)]), [0, 100, 200, 300].map(q => [N(q, 0), Y(q)]), 'g Fe', 'kJ');
      line(40, Y(144), 310, Y(144), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(306, Y(144) - 3, '8 h · 5 W', 7, 'end', '#d0632c', 600);
      if (st.hide) { tx(X(st.fe), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(0), X(40), Y(handKJ(40)), 'stroke:#b04a2a;stroke-width:1.8'); mark(X(st.fe), Y(handKJ(st.fe)));
    } else {
      const keys = ['a', 'b', 'c'], Y = g => 145 - g / 1500 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); [0, 500, 1000, 1500].forEach(g => tx(36, Y(g) + 3, N(g, 0), 7, 'end')); tx(44, 24, 'mg Ca²⁺', 7, 'start');
      line(40, Y(1000), 310, Y(1000), 'stroke:#d0632c;stroke-dasharray:3 2');
      keys.forEach((k, i) => { const x = 85 + i * 85, g = CA[k] * st.V; s.el('rect', { x: x - 22, y: st.hide ? 140 : Y(g), width: 44, height: st.hide ? 5 : 145 - Y(g), style: `fill:${k === st.sorte ? '#2f6fae' : '#9fb8c8'}` }); tx(x, 158, T(STR.sorteO[k]) + ' · ' + N(CA[k], 0) + ' mg/L', 7, 'middle', 'var(--text)', 600); if (!st.hide) tx(x, Y(g) - 4, N(g, 0) + ' mg', 7.5, 'middle', 'var(--text)', 600); });
      if (st.hide) tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'fuel', 'L', 'n', 'm', 'fe', 'sorte', 'V'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { tank: [V3(0.26, 0.18, 0.34), V3(0, 0.05, 0)], lioh: [V3(0.24, 0.2, 0.34), V3(0, 0.05, 0)], hand: [V3(0.16, 0.16, 0.26), V3(0, 0.03, 0)], wasser: [V3(0.2, 0.18, 0.32), V3(0, 0.06, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.tank[0], target: CAM.tank[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.fuel, st.L, st.n, st.m, st.fe, st.sorte, st.V, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'tank') {
      add(new THREE.BoxGeometry(0.12, 0.08, 0.06), mat(0xb8c4d0, { transparent: true, opacity: 0.25, depthWrite: false }), -0.08, 0.04, 0);
      const f = st.L / 60; add(new THREE.BoxGeometry(0.114, 0.074 * f, 0.054), mat(st.fuel === 'benzin' ? 0xe8c040 : 0xb08a3c, { transparent: true, opacity: 0.85 }), -0.08, 0.003 + 0.037 * f, 0.001);
      label(0, V3(-0.08, 0.09, 0), N(st.L, 0) + ' L ' + T(STR.fuelO[st.fuel]));
      if (!st.hide) { const c = st.L * co2PerL(st.fuel), r = 0.02 + 0.05 * Math.cbrt(c / 155); add(new THREE.SphereGeometry(r, 24, 16), mat(0x9aa0a8, { transparent: true, opacity: 0.45 }), 0.09, r, 0); label(1, V3(0.09, 2 * r + 0.005, 0), N(c, 1) + ' kg CO₂'); }
    } else if (Mo === 'lioh') {
      const cap = new THREE.CylinderGeometry(0.03, 0.09, 0.1, 32, 1, true); add(cap, mat(0xd8d8d0, { side: THREE.DoubleSide, transparent: true, opacity: 0.35 }), 0, 0.05, 0);
      for (let i = 0; i < st.n; i++) { const a = i / st.n * Math.PI * 2, x = Math.cos(a) * 0.045, z = Math.sin(a) * 0.045; add(new THREE.CylinderGeometry(0.007, 0.007, 0.022, 10), mat(0xf0f0f0), x, 0.015, z); add(new THREE.SphereGeometry(0.008, 12, 8), mat(0xd09a50), x, 0.032, z); }
      for (let i = 0; i < st.m; i++) add(new THREE.BoxGeometry(0.012, 0.012, 0.012), mat(0xe8e8f0), 0.12 + (i % 4) * 0.015, 0.006 + Math.floor(i / 4) * 0.014, -0.02);
      label(0, V3(0.14, 0.09, -0.02), N(st.m, 0) + ' kg LiOH');
      if (!st.hide) label(1, V3(0, 0.11, 0), N(liDays(st.n, st.m), 2) + ' ' + T(STR.tage));
    } else if (Mo === 'hand') {
      const k = st.hide ? 0 : Math.min(1, handKJ(st.fe) / 300);
      const pad = add(new THREE.BoxGeometry(0.08, 0.012, 0.06), mat(new THREE.Color(0xd8cdb8).lerp(new THREE.Color(0xe05a30), k).getHex(), { roughness: 0.9 }), 0, 0.006, 0);
      void pad;
      const g = Math.round(st.fe / 2.5); for (let i = 0; i < g; i++) add(new THREE.SphereGeometry(0.0025, 6, 4), mat(0x555555), -0.03 + (i * 0.0137) % 0.06, 0.014, -0.02 + ((i * 7) % 16) * 0.0025);
      label(0, V3(0, 0.02, 0), N(st.fe, 0) + ' g Fe');
      if (!st.hide) label(1, V3(0, 0.045, 0), N(handKJ(st.fe), 1) + ' kJ');
    } else {
      const fill = Math.min(1, st.V / 5), bottles = Math.ceil(st.V);
      for (let i = 0; i < 5; i++) { const x = -0.12 + i * 0.06, b = add(new THREE.CylinderGeometry(0.018, 0.018, 0.09, 20), mat(0x9fd0e8, { transparent: true, opacity: i < bottles ? 0.55 : 0.15 }), x, 0.045, 0); void b; if (i < bottles) { const part = Math.min(1, st.V - i); add(new THREE.CylinderGeometry(0.016, 0.016, 0.086 * part, 20), mat(0x4aa3d8, { transparent: true, opacity: 0.7 }), x, 0.002 + 0.043 * part, 0); } }
      void fill;
      label(0, V3(0, 0.11, 0), T(STR.sorteO[st.sorte]) + ' · ' + N(CA[st.sorte], 0) + ' mg/L · ' + N(st.V, 1) + ' L');
      if (!st.hide) label(1, V3(0, 0.13, 0), N(CA[st.sorte] * st.V, 0) + ' mg Ca²⁺');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chemalltag2_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
