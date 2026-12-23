/* Chemie im Alltag 1 (Kl. 8–10): Photosynthese-Bilanz, Stickstoff im Dünger, Bronze-Dichte, CO₂ im Klassenzimmer.
   mode 'photo': glucose mass g (0–1800 g, step 180); 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂ (M: 44, 18, 180, 32).
   mode 'duenger': stoff 'harnstoff' CO(NH₂)₂ (M 60), 'ammonnitrat' NH₄NO₃ (M 80), 'ammonsulfat' (NH₄)₂SO₄ (M 132); 2 N each;
                   mass m (0.5–6 kg, step 0.5).
   mode 'bronze': tin mass fraction w (0–30 %, step 5); ρ = 1 / (w/7.29 + (1 − w)/8.96) g/cm³ (volumes add).
   mode 'raum': classroom 200 m³, n people (5–30), t (0–90 min, step 5); each exhales 18 L CO₂ per hour; c = 400 + 1.5·n·t ppm.
   apply(cfg) keys: mode, g, stoff, m, w, n, t, hide, reset, locked
   seen: 'ph:<g>' · 'du:<stoff>:<m>' · 'br:<w>' · 'co:<n>:<t>'
   Registers window.Sims.chemalltag1_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const MM = { harnstoff: 60, ammonnitrat: 80, ammonsulfat: 132 };
export const wN = s => 28 / MM[s];
export const rhoBronze = w => 1 / (w / 100 / 7.29 + (1 - w / 100) / 8.96);
export const ppm = (n, t) => 400 + 1.5 * n * t;
const STR = {
  g: L3('Gebildeter Traubenzucker', '生成的葡萄糖', 'Glucose formed'),
  stoff: L3('Dünger', '肥料', 'Fertiliser'), stoffO: { harnstoff: L3('Harnstoff', '尿素', 'urea'), ammonnitrat: L3('Ammoniumnitrat', '硝酸铵', 'ammonium nitrate'), ammonsulfat: L3('Ammoniumsulfat', '硫酸铵', 'ammonium sulphate') },
  m: L3('Masse des Düngers', '肥料质量', 'Mass of fertiliser'),
  w: L3('Massenanteil Zinn', '锡的质量分数', 'Mass fraction of tin'),
  n: L3('Personen im Raum', '房间里的人数', 'People in the room'), t: L3('Zeit seit dem Lüften', '通风后的时间', 'Time since airing'),
  roP: L3('{g} g Traubenzucker ({n} mol) · verbraucht: {c} g CO₂ und {w} g Wasser · freigesetzt: {o} g O₂', '{g} g 葡萄糖（{n} mol）· 消耗：{c} g CO₂ 和 {w} g 水 · 释放：{o} g O₂', '{g} g of glucose ({n} mol) · used: {c} g of CO₂ and {w} g of water · released: {o} g of O₂'),
  roD: L3('Stickstoffanteil {p} % · {m} kg Dünger enthalten {k} kg Stickstoff', '含氮量 {p} % · {m} kg 肥料含氮 {k} kg', 'nitrogen share {p} % · {m} kg of fertiliser contain {k} kg of nitrogen'),
  roB: L3('Dichte {r} g/cm³ · 1 dm³ wiegt {k} kg', '密度 {r} g/cm³ · 1 dm³ 重 {k} kg', 'density {r} g/cm³ · 1 dm³ weighs {k} kg'),
  roR: L3('CO₂-Gehalt {c} ppm · {z}', 'CO₂ 含量 {c} ppm · {z}', 'CO₂ content {c} ppm · {z}'), gut: L3('Luft in Ordnung', '空气良好', 'air is fine'), luften: L3('Lüften!', '该通风了！', 'time to air the room!'),
  tP: L3('Massenbilanz der Photosynthese', '光合作用的质量平衡', 'Mass balance of photosynthesis'), tD: L3('Stickstoffanteil der Dünger', '各种肥料的含氮量', 'Nitrogen share of the fertilisers'), tB: L3('Dichte der Bronze', '青铜的密度', 'Density of bronze'), tR: L3('CO₂ im Klassenzimmer', '教室里的 CO₂', 'CO₂ in the classroom'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'photo', g: 0, stoff: 'harnstoff', m: 0.5, w: 0, n: 25, t: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.g = sl('g', 0, 1800, 180, v => N(v, 0) + ' g');
    ctl.stoff = sg('stoff', ['harnstoff', 'ammonnitrat', 'ammonsulfat'], o => T(STR.stoffO[o])); ctl.m = sl('m', 0.5, 6, 0.5, v => N(v, 1) + ' kg');
    ctl.w = sl('w', 0, 30, 5, v => N(v, 0) + ' %');
    ctl.n = sl('n', 5, 30, 1, v => N(v, 0)); ctl.t = sl('t', 0, 90, 5, v => N(v, 0) + ' min');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ photo: ['g'], duenger: ['stoff', 'm'], bronze: ['w'], raum: ['n', 't'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'photo') { see(`ph:${st.g}`); const n = st.g / 180; ro = T(STR.roP).replace('{g}', N(st.g, 0)).replace('{n}', N(n, 0)).replace('{c}', N(264 * n, 0)).replace('{w}', N(108 * n, 0)).replace('{o}', N(192 * n, 0)); }
    else if (Mo === 'duenger') { see(`du:${st.stoff}:${st.m}`); ro = T(STR.roD).replace('{p}', N(wN(st.stoff) * 100, 1)).replace('{m}', N(st.m, 1)).replace('{k}', N(wN(st.stoff) * st.m, 2)); }
    else if (Mo === 'bronze') { see(`br:${st.w}`); const r = rhoBronze(st.w); ro = T(STR.roB).replace('{r}', N(r, 2)).replace('{k}', N(r, 2)); }
    else { see(`co:${st.n}:${st.t}`); const c = ppm(st.n, st.t); ro = T(STR.roR).replace('{c}', N(Math.round(c), 0)).replace('{z}', T(c <= 1000 ? STR.gut : STR.luften)); }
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
    tx(170, 13, T(STR[{ photo: 'tP', duenger: 'tD', bronze: 'tB', raum: 'tR' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'photo') {
      const n = st.g / 180, Y = v => 145 - v / 2700 * 115, bars = [['CO₂', 264 * n, '#8a8f96', 60], ['H₂O', 108 * n, '#4aa3d8', 110], ['C₆H₁₂O₆', 180 * n, '#e8c040', 230], ['O₂', 192 * n, '#d0632c', 280]];
      line(40, 145, 310, 145, 'stroke:var(--muted)'); tx(170, 90, '→', 18, 'middle', 'var(--text)', 700);
      bars.forEach(([lab, v, c, x]) => { s.el('rect', { x: x - 18, y: st.hide ? 140 : Y(v), width: 36, height: st.hide ? 5 : 145 - Y(v), style: `fill:${c}` }); tx(x, 158, lab, 8, 'middle', 'var(--text)', 600); if (!st.hide && v) tx(x, Y(v) - 4, N(v, 0) + ' g', 7.5, 'middle', 'var(--text)', 600); });
      if (st.hide) tx(170, 70, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'duenger') {
      const keys = ['harnstoff', 'ammonnitrat', 'ammonsulfat'], Y = w => 145 - w / 50 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); [0, 25, 50].forEach(w => tx(36, Y(w) + 3, N(w, 0) + ' %', 7, 'end'));
      keys.forEach((k, i) => { const x = 80 + i * 90, w = wN(k) * 100; s.el('rect', { x: x - 22, y: st.hide ? 140 : Y(w), width: 44, height: st.hide ? 5 : 145 - Y(w), style: `fill:${k === st.stoff ? '#2f6fae' : '#9fb8c8'}` }); tx(x, 158, T(STR.stoffO[k]), 7.5, 'middle', 'var(--text)', 600); if (!st.hide) tx(x, Y(w) - 4, N(w, 1) + ' %', 7.5, 'middle', 'var(--text)', 600); });
      if (st.hide) tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'bronze') {
      const X = w => 40 + w / 30 * 270, Y = r => 145 - (r - 8.3) / 0.7 * 115;
      axes([0, 10, 20, 30].map(w => [N(w, 0) + ' %', X(w)]), [8.4, 8.6, 8.8, 9.0].map(r => [N(r, 1), Y(r)]), '', 'g/cm³');
      if (st.hide) { tx(X(st.w), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      let d = ''; for (let w = 0; w <= 30; w += 0.5) d += (w ? 'L' : 'M') + X(w) + ',' + Y(rhoBronze(w)); s.el('path', { d, style: 'fill:none;stroke:#b07a3a;stroke-width:1.8' });
      s.el('circle', { cx: X(st.w), cy: Y(rhoBronze(st.w)), r: 3.5, style: 'fill:var(--text)' });
    } else {
      const X = t => 40 + t / 90 * 270, Y = c => 145 - (c - 400) / 4000 * 115;
      axes([0, 30, 60, 90].map(t => [N(t, 0), X(t)]), [400, 1000, 2000, 4000].map(c => [N(c, 0), Y(c)]), 'min', 'ppm');
      line(40, Y(1000), 310, Y(1000), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(306, Y(1000) - 3, '1000 ppm', 7, 'end', '#d0632c', 600);
      if (st.hide) { tx(X(st.t), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(ppm(st.n, 0)), X(90), Y(Math.min(4400, ppm(st.n, 90))), 'stroke:#2f6fae;stroke-width:1.8'); s.el('circle', { cx: X(st.t), cy: Y(ppm(st.n, st.t)), r: 3.5, style: 'fill:var(--text)' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'g', 'stoff', 'm', 'w', 'n', 't'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { photo: [V3(0.05, 0.2, 0.36), V3(0, 0.06, 0)], duenger: [V3(0.2, 0.2, 0.34), V3(0, 0.04, 0)], bronze: [V3(0.2, 0.16, 0.3), V3(0, 0.05, 0)], raum: [V3(0.32, 0.26, 0.4), V3(0, 0.05, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.photo[0], target: CAM.photo[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 5 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const C = mat(0x333333), O = mat(0xd03030), H = mat(0xf0f0f0), Nm = mat(0x3050d0), S = mat(0xe8c040);
  const ball = (m, r, x, y, z) => add(new THREE.SphereGeometry(r, 14, 10), m, x, y, z);
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.g, st.stoff, st.m, st.w, st.n, st.t, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'photo') {
      const leaf = new THREE.Shape(); leaf.moveTo(0, -0.08); leaf.quadraticCurveTo(0.07, 0, 0, 0.08); leaf.quadraticCurveTo(-0.07, 0, 0, -0.08);
      const lg = new THREE.ShapeGeometry(leaf); lg.rotateX(-Math.PI / 2.4); add(lg, mat(0x3f9a3c, { side: THREE.DoubleSide }), 0, 0.05, 0);
      add(new THREE.SphereGeometry(0.016, 18, 12), new THREE.MeshBasicMaterial({ color: 0xffd040 }), 0.14, 0.17, -0.05);
      const n = st.g / 180;
      for (let i = 0; i < Math.min(n, 10); i++) { const x = -0.18 + (i % 5) * 0.022, y = 0.03 + Math.floor(i / 5) * 0.03; ball(C, 0.005, x, y, 0.05); ball(O, 0.0045, x - 0.008, y, 0.05); ball(O, 0.0045, x + 0.008, y, 0.05); }
      label(0, V3(-0.14, 0.09, 0.05), 'CO₂ + H₂O');
      if (!st.hide) { for (let i = 0; i < Math.min(n, 10); i++) { const x = 0.1 + (i % 5) * 0.022, y = 0.03 + Math.floor(i / 5) * 0.03; ball(O, 0.005, x - 0.005, y, 0.05); ball(O, 0.005, x + 0.005, y, 0.05); } label(1, V3(0.14, 0.09, 0.05), N(192 * n, 0) + ' g O₂'); }
      label(2, V3(0, 0.11, 0), N(st.g, 0) + ' g C₆H₁₂O₆');
    } else if (Mo === 'duenger') {
      const h = 0.03 + st.m * 0.012; add(new THREE.CylinderGeometry(0.05, 0.055, h, 24), mat(0xe8e2d4), -0.08, h / 2, 0);
      const nh = st.hide ? 0 : h * wN(st.stoff); if (nh) add(new THREE.CylinderGeometry(0.052, 0.056, nh, 24), mat(0x3050d0, { transparent: true, opacity: 0.75 }), -0.08, nh / 2, 0);
      label(0, V3(-0.08, h + 0.012, 0), N(st.m, 1) + ' kg'); if (!st.hide) label(1, V3(-0.08, nh / 2, 0.06), N(wN(st.stoff) * st.m, 2) + ' kg N');
      const g = new THREE.Group(); g.position.set(0.09, 0.05, 0); dyn.add(g);
      const at = (m, r, x, y, z) => add(new THREE.SphereGeometry(r, 14, 10), m, x, y, z, g);
      if (st.stoff === 'harnstoff') { at(C, 0.012, 0, 0, 0); at(O, 0.011, 0, 0.02, 0); at(Nm, 0.011, -0.018, -0.01, 0); at(Nm, 0.011, 0.018, -0.01, 0); [[-0.03, -0.004], [-0.02, -0.028], [0.03, -0.004], [0.02, -0.028]].forEach(([x, y]) => at(H, 0.006, x, y, 0)); }
      else if (st.stoff === 'ammonnitrat') { at(Nm, 0.011, -0.025, 0, 0); [[-0.04, 0.01], [-0.01, 0.01], [-0.025, -0.017], [-0.025, 0.008]].forEach(([x, y], i) => at(H, 0.006, x, y, i === 3 ? 0.014 : 0)); at(Nm, 0.011, 0.025, 0, 0); [[0.025, 0.02], [0.008, -0.01], [0.042, -0.01]].forEach(([x, y]) => at(O, 0.01, x, y, 0)); }
      else { at(S, 0.013, 0, 0, 0); [[0, 0.022, 0], [0, -0.022, 0], [0.022, 0, 0], [-0.022, 0, 0]].forEach(([x, y, z]) => at(O, 0.01, x, y, z)); [-0.05, 0.05].forEach(x => { at(Nm, 0.011, x, 0, 0.01); [[0.012, 0.01, 0.012], [-0.012, 0.01, 0.012], [0, -0.014, 0.012], [0, 0.002, 0.024]].forEach(([dx, dy, z]) => at(H, 0.006, x + dx, dy, z)); }); }
      label(2, V3(0.09, 0.09, 0), T(STR.stoffO[st.stoff]));
    } else if (Mo === 'bronze') {
      const r = rhoBronze(st.w), col = new THREE.Color(0xc0703a).lerp(new THREE.Color(0xb8b0a0), st.w / 40);
      add(new THREE.CylinderGeometry(0.018, 0.06, 0.09, 32, 1, true), mat(col.getHex(), { metalness: 0.8, roughness: 0.3, side: THREE.DoubleSide }), -0.06, 0.055, 0); add(new THREE.SphereGeometry(0.018, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(col.getHex(), { metalness: 0.8, roughness: 0.3 }), -0.06, 0.1, 0);
      add(new THREE.BoxGeometry(0.05, 0.05, 0.05), mat(col.getHex(), { metalness: 0.8, roughness: 0.3 }), 0.08, 0.025, 0);
      label(0, V3(0.08, 0.06, 0), '1 dm³'); if (!st.hide) label(1, V3(0.08, 0.08, 0), N(r, 2) + ' kg');
      label(2, V3(-0.06, 0.13, 0), N(100 - st.w, 0) + ' % Cu · ' + N(st.w, 0) + ' % Sn');
    } else {
      const c = st.hide ? 400 : ppm(st.n, st.t);
      add(new THREE.BoxGeometry(0.34, 0.002, 0.22), mat(0xb89a74, { roughness: 0.9 }), 0, -0.001, 0);
      add(new THREE.BoxGeometry(0.34, 0.12, 0.003), mat(0xeeeae2), 0, 0.06, -0.11); add(new THREE.BoxGeometry(0.08, 0.05, 0.002), mat(0x9fc8e8, { transparent: true, opacity: 0.6 }), 0.1, 0.07, -0.108);
      for (let i = 0; i < st.n; i++) { const x = -0.14 + (i % 6) * 0.05, z = -0.06 + Math.floor(i / 6) * 0.04; add(new THREE.CylinderGeometry(0.006, 0.006, 0.02, 10), mat(0x2f6fae), x, 0.01, z); add(new THREE.SphereGeometry(0.0055, 10, 8), mat(0xe8b89a), x, 0.025, z); }
      const k = Math.min(1, (c - 400) / 1600), fog = add(new THREE.BoxGeometry(0.34, 0.12, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x9fd8a0).lerp(new THREE.Color(0xd06040), k), transparent: true, opacity: 0.08 + 0.18 * k, depthWrite: false }), 0, 0.06, 0); void fog;
      if (!st.hide) label(0, V3(0, 0.13, 0), N(Math.round(c), 0) + ' ppm');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chemalltag1_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
