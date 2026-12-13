/* Chemie im Alltag 3 (Kl. 7–8): Heizkurve, Meerwasser trennen, Metalle verbrennen, unedle Metalle in Säure.
   mode 'kurve': stoff 'wasser' (from −20 °C: ice 5 K/min 0–4 min, melting 4–8, liquid 10 K/min 8–18, boiling from 18)
                 or 'stearin' (from 19 °C: 10 K/min to 69 °C at 5 min, melting 5–10, liquid 10 K/min); t 0–30 min.
   mode 'meer': seawater V 0.5–5 L (35 g salt per L), evaporated share p 0–100 %; salt crystallises above 360 g/L.
   mode 'oxid': metall mg/fe/cu/au, mass m 1–10 g; oxide factor MgO 40/24, Fe₃O₄ 232/168, CuO 79.5/63.5, gold none.
   mode 'saeure': metall mg/zn/fe/cu, mass g 0.5–5 g; H₂ volume = g/M · 24 L (M: Mg 24, Zn 65, Fe 56); Cu none.
   apply(cfg) keys: mode, stoff, t, V, p, metall, m, sm, g, hide, reset, locked
   seen: 'ku:<stoff>:<t>' · 'me:<V>:<p>' · 'ox:<metall>:<m>' · 'sa:<sm>:<g>'
   Registers window.Sims.chemalltag3_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/* phase: 0 solid, 1 solid+liquid, 2 liquid, 3 liquid+gas */
export function curve(stoff, t) {
  if (stoff === 'wasser') {
    if (t < 4) return { T: -20 + 5 * t, ph: 0 };
    if (t < 8) return { T: 0, ph: 1 };
    if (t < 18) return { T: 10 * (t - 8), ph: 2 };
    return { T: 100, ph: 3 };
  }
  if (t < 5) return { T: 19 + 10 * t, ph: 0 };
  if (t < 10) return { T: 69, ph: 1 };
  return { T: 69 + 10 * (t - 10), ph: 2 };
}
export function meer(V, p) {
  const salt = 35 * V, water = (1 - p / 100) * V, cap = 360 * water;
  return { dest: p / 100 * V, salt, cryst: Math.max(0, salt - cap), conc: water > 0 ? Math.min(360, salt / water) : null };
}
const OXF = { mg: 40 / 24, fe: 232 / 168, cu: 79.5 / 63.5, au: 0 };
const MM = { mg: 24, zn: 65, fe: 56, cu: 0 };
export const h2L = (sm, g) => MM[sm] ? g / MM[sm] * 24 : 0;
const STR = {
  stoff: L3('Probe', '样品', 'Sample'), stoffO: { wasser: L3('Wasser (Eis)', '水（冰）', 'water (ice)'), stearin: L3('Stearinsäure', '硬脂酸', 'stearic acid') },
  t: L3('Heizdauer', '加热时间', 'Heating time'),
  V: L3('Meerwasser', '海水', 'Seawater'), p: L3('Verdampfter Anteil', '蒸发掉的比例', 'Share evaporated'),
  metall: L3('Metall', '金属', 'Metal'), metallO: { mg: L3('Magnesium', '镁', 'magnesium'), fe: L3('Eisenwolle', '钢丝绒', 'iron wool'), cu: L3('Kupfer', '铜', 'copper'), au: L3('Gold', '金', 'gold') },
  m: L3('Masse des Metalls', '金属质量', 'Mass of metal'),
  sm: L3('Metall', '金属', 'Metal'), smO: { mg: L3('Magnesium', '镁', 'magnesium'), zn: L3('Zink', '锌', 'zinc'), fe: L3('Eisen', '铁', 'iron'), cu: L3('Kupfer', '铜', 'copper') },
  g: L3('Masse des Metalls', '金属质量', 'Mass of metal'),
  ph: [L3('fest', '固态', 'solid'), L3('fest + flüssig (schmilzt)', '固态 + 液态（正在熔化）', 'solid + liquid (melting)'), L3('flüssig', '液态', 'liquid'), L3('flüssig + gasförmig (siedet)', '液态 + 气态（正在沸腾）', 'liquid + gas (boiling)')],
  roK: L3('nach {t} min: {T} °C · {ph}', '{t} min 后：{T} °C · {ph}', 'after {t} min: {T} °C · {ph}'),
  roM: L3('Destillat (Süßwasser): {d} L · Salz insgesamt {s} g · {c}', '馏出液（淡水）：{d} L · 盐共 {s} g · {c}', 'distillate (fresh water): {d} L · salt in total {s} g · {c}'),
  noKr: L3('noch keine Salzkristalle ({k} g/L gelöst)', '还没有盐晶体（溶解 {k} g/L）', 'no salt crystals yet ({k} g/L dissolved)'), kr: L3('{k} g Salz auskristallisiert', '{k} g 盐结晶析出', '{k} g of salt crystallised'),
  roO: L3('{m} g {me} → {o} g Oxid (+{d} g Sauerstoff aus der Luft)', '{m} g {me} → {o} g 氧化物（+{d} g 来自空气的氧）', '{m} g of {me} → {o} g of oxide (+{d} g of oxygen from the air)'),
  roAu: L3('{m} g Gold: keine Reaktion – Gold bleibt blank', '{m} g 金：不反应——金仍然光亮', '{m} g of gold: no reaction – gold stays shiny'),
  roS: L3('{g} g {me} in Salzsäure → {v} L Wasserstoff', '{g} g {me} 放入盐酸 → {v} L 氢气', '{g} g of {me} in hydrochloric acid → {v} L of hydrogen'),
  roCu: L3('{g} g Kupfer in Salzsäure: keine Gasentwicklung', '{g} g 铜放入盐酸：没有气体产生', '{g} g of copper in hydrochloric acid: no gas forms'),
  tK: L3('Heizkurve', '加热曲线', 'Heating curve'), tM: L3('Meerwasser verdampfen und kondensieren', '海水的蒸发与冷凝', 'Evaporating and condensing seawater'), tO: L3('Metalle an der Luft erhitzen', '在空气中加热金属', 'Heating metals in air'), tS: L3('Metalle in Salzsäure', '金属放入盐酸', 'Metals in hydrochloric acid'),
  dest: L3('Destillat', '馏出液', 'Distillate'), prod: L3('Produkt', '产物', 'Product'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'kurve', stoff: 'wasser', t: 0, V: 1, p: 0, metall: 'mg', m: 1, sm: 'zn', g: 0.5, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.stoff = sg('stoff', ['wasser', 'stearin'], o => T(STR.stoffO[o])); ctl.t = sl('t', 0, 30, 1, v => N(v, 0) + ' min');
    ctl.V = sl('V', 0.5, 5, 0.25, v => N(v, 2) + ' L'); ctl.p = sl('p', 0, 100, 5, v => N(v, 0) + ' %');
    ctl.metall = sg('metall', ['mg', 'fe', 'cu', 'au'], o => T(STR.metallO[o])); ctl.m = sl('m', 1, 10, 1, v => N(v, 0) + ' g');
    ctl.sm = sg('sm', ['mg', 'zn', 'fe', 'cu'], o => T(STR.smO[o])); ctl.g = sl('g', 0.5, 5, 0.5, v => N(v, 1) + ' g');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ kurve: ['stoff', 't'], meer: ['V', 'p'], oxid: ['metall', 'm'], saeure: ['sm', 'g'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'kurve') { see(`ku:${st.stoff}:${st.t}`); const c = curve(st.stoff, st.t); ro = T(STR.roK).replace('{t}', N(st.t, 0)).replace('{T}', N(c.T, 0)).replace('{ph}', T(STR.ph[c.ph])); }
    else if (Mo === 'meer') { see(`me:${st.V}:${st.p}`); const r = meer(st.V, st.p); ro = T(STR.roM).replace('{d}', N(r.dest, 2)).replace('{s}', N(r.salt, 1)).replace('{c}', r.cryst > 0 ? T(STR.kr).replace('{k}', N(r.cryst, 1)) : T(STR.noKr).replace('{k}', N(r.conc, 0))); }
    else if (Mo === 'oxid') { see(`ox:${st.metall}:${st.m}`); const f = OXF[st.metall]; ro = f ? T(STR.roO).replace('{m}', N(st.m, 0)).replace('{me}', T(STR.metallO[st.metall])).replace('{o}', N(st.m * f, 2)).replace('{d}', N(st.m * (f - 1), 2)) : T(STR.roAu).replace('{m}', N(st.m, 0)); }
    else { see(`sa:${st.sm}:${st.g}`); ro = MM[st.sm] ? T(STR.roS).replace('{g}', N(st.g, 1)).replace('{me}', T(STR.smO[st.sm])).replace('{v}', N(h2L(st.sm, st.g), 2)) : T(STR.roCu).replace('{g}', N(st.g, 1)); }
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
    const mark = (X, Y) => s.el('circle', { cx: X, cy: Y, r: 3.5, style: 'fill:var(--text)' });
    tx(170, 13, T(STR[{ kurve: 'tK', meer: 'tM', oxid: 'tO', saeure: 'tS' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'kurve') {
      const lo = st.stoff === 'wasser' ? -20 : 0, hi = st.stoff === 'wasser' ? 120 : 280;
      const X = t => 40 + t / 30 * 270, Y = v => 145 - (v - lo) / (hi - lo) * 115;
      const ticks = st.stoff === 'wasser' ? [-20, 0, 50, 100] : [0, 69, 150, 250];
      axes([0, 10, 20, 30].map(t => [N(t, 0), X(t)]), ticks.map(v => [N(v, 0), Y(v)]), 'min', '°C');
      if (st.hide) { tx(X(st.t), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let t = 0; t <= 30; t += 0.25) d += (t ? 'L' : 'M') + X(t) + ',' + Y(curve(st.stoff, t).T); s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' });
      const c = curve(st.stoff, st.t); mark(X(st.t), Y(c.T));
    } else if (Mo === 'meer') {
      const r = meer(st.V, st.p);
      s.el('rect', { x: 60, y: 40, width: 80, height: 100, style: 'fill:none;stroke:var(--muted)' });
      const wl = (1 - st.p / 100) * st.V / 5 * 100; s.el('rect', { x: 60, y: 140 - wl, width: 80, height: wl, style: 'fill:#4aa3d8;opacity:0.6' });
      if (!st.hide && r.cryst > 0) s.el('rect', { x: 60, y: 136, width: 80, height: 4, style: 'fill:#f0f0f0;stroke:#999' });
      s.el('rect', { x: 200, y: 40, width: 80, height: 100, style: 'fill:none;stroke:var(--muted)' });
      const dl = r.dest / 5 * 100; s.el('rect', { x: 200, y: 140 - dl, width: 80, height: dl, style: 'fill:#9fd8f0;opacity:0.7' });
      line(140, 60, 200, 60, 'stroke:var(--muted);stroke-dasharray:3 2'); tx(170, 55, 'H₂O ↑ → ↓', 7.5);
      tx(100, 155, T(STR.V), 7.5, 'middle', 'var(--text)', 600); tx(240, 155, T(STR.dest), 7.5, 'middle', 'var(--text)', 600);
      if (st.hide) tx(100, 100, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'oxid') {
      const keys = ['mg', 'fe', 'cu', 'au'], Y = v => 145 - v / 18 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); [0, 5, 10, 15].forEach(v => tx(36, Y(v) + 3, N(v, 0) + ' g', 7, 'end'));
      keys.forEach((k, i) => { const x = 75 + i * 70, o = OXF[k] ? st.m * OXF[k] : st.m; s.el('rect', { x: x - 26, y: Y(st.m), width: 24, height: 145 - Y(st.m), style: 'fill:#b0b4ba' }); s.el('rect', { x: x + 2, y: st.hide ? 140 : Y(o), width: 24, height: st.hide ? 5 : 145 - Y(o), style: `fill:${k === st.metall ? '#d0632c' : '#e8b8a0'}` }); tx(x, 158, T(STR.metallO[k]), 7, 'middle', 'var(--text)', 600); });
      s.el('rect', { x: 200, y: 24, width: 7, height: 7, style: 'fill:#b0b4ba' }); tx(210, 30, T(STR.metall), 7, 'start'); s.el('rect', { x: 250, y: 24, width: 7, height: 7, style: 'fill:#d0632c' }); tx(260, 30, T(STR.prod), 7, 'start');
      if (st.hide) tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else {
      const keys = ['mg', 'zn', 'fe', 'cu'], Y = v => 145 - v / 5 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); [0, 1, 2, 3, 4, 5].forEach(v => tx(36, Y(v) + 3, N(v, 0) + ' L', 7, 'end'));
      keys.forEach((k, i) => { const x = 85 + i * 65, v = h2L(k, st.g); s.el('rect', { x: x - 20, y: st.hide ? 140 : Y(v), width: 40, height: st.hide ? 5 : Math.max(0.5, 145 - Y(v)), style: `fill:${k === st.sm ? '#2f6fae' : '#9fb8c8'}` }); tx(x, 158, T(STR.smO[k]), 7.5, 'middle', 'var(--text)', 600); if (!st.hide) tx(x, Y(v) - 4, N(v, 2) + ' L', 7.5, 'middle', 'var(--text)', 600); });
      line(40, Y(1), 310, Y(1), 'stroke:#d0632c;stroke-dasharray:3 2');
      if (st.hide) tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'stoff', 't', 'V', 'p', 'metall', 'm', 'sm', 'g'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { kurve: [V3(0.18, 0.16, 0.3), V3(0, 0.06, 0)], meer: [V3(0.12, 0.2, 0.42), V3(0, 0.07, 0)], oxid: [V3(0.16, 0.16, 0.28), V3(0, 0.05, 0)], saeure: [V3(0.2, 0.18, 0.34), V3(0, 0.06, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.kurve[0], target: CAM.kurve[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => mat(0xd8eef8, { transparent: true, opacity: 0.25, side: THREE.DoubleSide });
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  const burner = (x, z, on) => { add(new THREE.CylinderGeometry(0.012, 0.016, 0.04, 16), mat(0x444a52, { metalness: 0.6 }), x, 0.02, z); if (on) add(new THREE.ConeGeometry(0.008, 0.03, 12), new THREE.MeshBasicMaterial({ color: 0x4a7aff, transparent: true, opacity: 0.7 }), x, 0.055, z); };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.stoff, st.t, st.V, st.p, st.metall, st.m, st.sm, st.g, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'kurve') {
      burner(0, 0, true);
      add(new THREE.CylinderGeometry(0.035, 0.035, 0.07, 28, 1, true), glass(), 0, 0.11, 0);
      const c = curve(st.stoff, st.t), sol = st.stoff === 'wasser' ? 0xe8f4ff : 0xf4f0e0, liq = st.stoff === 'wasser' ? 0x4aa3d8 : 0xe8dca0;
      const fs = c.ph === 0 ? 1 : c.ph === 1 ? 1 - (st.t - (st.stoff === 'wasser' ? 4 : 5)) / 4 : 0;
      add(new THREE.CylinderGeometry(0.033, 0.033, 0.04, 28), mat(liq, { transparent: true, opacity: 0.7 }), 0, 0.097, 0);
      if (fs > 0) for (let i = 0; i < Math.round(fs * 6); i++) add(new THREE.BoxGeometry(0.014, 0.014, 0.014), mat(sol, { transparent: true, opacity: 0.85 }), -0.02 + (i % 3) * 0.02, 0.1 + Math.floor(i / 3) * 0.016, (i % 2) * 0.01 - 0.005);
      if (c.ph === 3) for (let i = 0; i < 10; i++) add(new THREE.SphereGeometry(0.003, 8, 6), mat(0xffffff, { transparent: true, opacity: 0.6 }), Math.sin(i * 2.3) * 0.025, 0.08 + (i % 5) * 0.008, Math.cos(i * 1.7) * 0.02);
      add(new THREE.CylinderGeometry(0.002, 0.002, 0.11, 8), mat(0xc03030), 0.015, 0.14, 0.01);
      if (!st.hide) label(0, V3(0.05, 0.13, 0.01), N(c.T, 0) + ' °C');
      label(1, V3(0, 0.03, 0.05), N(st.t, 0) + ' min');
    } else if (Mo === 'meer') {
      const r = meer(st.V, st.p);
      burner(-0.1, 0, true);
      add(new THREE.SphereGeometry(0.04, 24, 16), glass(), -0.1, 0.1, 0);
      const wl = (1 - st.p / 100); if (wl > 0) add(new THREE.SphereGeometry(0.038, 24, 16, 0, Math.PI * 2, Math.PI * (1 - 0.5 * wl), Math.PI * 0.5 * wl), mat(0x4aa3d8, { transparent: true, opacity: 0.6, side: THREE.DoubleSide }), -0.1, 0.1, 0);
      if (!st.hide && r.cryst > 0) add(new THREE.CylinderGeometry(0.02, 0.02, 0.004, 16), mat(0xf4f4f4), -0.1, 0.064, 0);
      const tube = add(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 10), mat(0x9fd0e8, { transparent: true, opacity: 0.5 }), 0, 0.14, 0); tube.rotation.z = Math.PI / 2.6;
      add(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 14), mat(0xb8d8f0, { transparent: true, opacity: 0.35 }), 0.005, 0.14, 0).rotation.z = Math.PI / 2.6;
      add(new THREE.CylinderGeometry(0.025, 0.025, 0.06, 20, 1, true), glass(), 0.1, 0.03, 0);
      const dl = Math.min(1, r.dest / 5); if (dl > 0) add(new THREE.CylinderGeometry(0.023, 0.023, 0.058 * dl, 20), mat(0x9fd8f0, { transparent: true, opacity: 0.7 }), 0.1, 0.001 + 0.029 * dl, 0);
      label(0, V3(-0.1, 0.15, 0), N(st.V, 2) + ' L');
      if (!st.hide) label(1, V3(0.1, 0.07, 0), N(r.dest, 2) + ' L');
    } else if (Mo === 'oxid') {
      burner(0, 0, true);
      const col = { mg: 0xd8dce0, fe: 0x707478, cu: 0xc8743a, au: 0xe8c040 }[st.metall], ox = { mg: 0xf8f8f8, fe: 0x2a2a2e, cu: 0x1a1a1a, au: 0xe8c040 }[st.metall];
      const n = st.m; for (let i = 0; i < n; i++) add(new THREE.BoxGeometry(0.008, 0.003, 0.04), mat(st.hide ? col : ox, { metalness: st.hide || st.metall === 'au' ? 0.7 : 0.1, roughness: 0.5 }), -0.03 + i * 0.007, 0.08, 0);
      add(new THREE.BoxGeometry(0.09, 0.002, 0.05), mat(0x888c90, { metalness: 0.7 }), 0, 0.076, 0);
      label(0, V3(0, 0.1, 0), N(st.m, 0) + ' g ' + T(STR.metallO[st.metall]));
      if (!st.hide && OXF[st.metall]) label(1, V3(0, 0.12, 0), N(st.m * OXF[st.metall], 2) + ' g');
    } else {
      add(new THREE.CylinderGeometry(0.03, 0.03, 0.09, 24, 1, true), glass(), 0, 0.045, 0);
      add(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 24), mat(0xd8f0d0, { transparent: true, opacity: 0.45 }), 0, 0.026, 0);
      const col = { mg: 0xd8dce0, zn: 0xa8b0b8, fe: 0x707478, cu: 0xc8743a }[st.sm];
      add(new THREE.BoxGeometry(0.02, 0.006, 0.02), mat(col, { metalness: 0.7, roughness: 0.4 }), 0, 0.006, 0);
      const v = h2L(st.sm, st.g);
      if (!st.hide && v > 0) { for (let i = 0; i < Math.min(30, Math.round(v * 12)); i++) add(new THREE.SphereGeometry(0.0025, 8, 6), mat(0xffffff, { transparent: true, opacity: 0.7 }), Math.sin(i * 2.1) * 0.015, 0.012 + (i % 10) * 0.004, Math.cos(i * 1.3) * 0.015); const r = 0.015 + 0.03 * Math.cbrt(v / 2.5); add(new THREE.SphereGeometry(r, 20, 14), mat(0xff7a5a, { transparent: true, opacity: 0.6 }), 0, 0.1 + r, 0); label(1, V3(0, 0.11 + 2 * r, 0), N(v, 2) + ' L H₂'); }
      label(0, V3(0.05, 0.02, 0), N(st.g, 1) + ' g ' + T(STR.smO[st.sm]));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chemalltag3_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
