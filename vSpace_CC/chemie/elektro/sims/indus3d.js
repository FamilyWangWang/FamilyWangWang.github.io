/* Elektrochemie – Bleiakku, Chlor-Alkali-Elektrolyse, Aluminium-Schmelzflusselektrolyse, Überspannung (ES module).
   mode 'lead': lead–acid cell, state of charge soc 0 … 100 % (step 10), act 'dis' (lamp) | 'chg' (charger).
       Acid density ρ = 1.10 + 0.18 · soc/100 g/cm³; open-circuit voltage U ≈ ρ + 0.84 V (rule of thumb) → 1.94 … 2.12 V; 6 cells.
       (−) Pb + SO₄²⁻ → PbSO₄ + 2 e⁻; (+) PbO₂ + 4 H⁺ + SO₄²⁻ + 2 e⁻ → PbSO₄ + 2 H₂O (discharge, reverse when charging).
   mode 'chlor': membrane cell, I = 10 A, t = 0 … 60 min (step 10); memb on/off. m = M·I·t/(z·F): Cl₂ (70.90, z 2),
       H₂ (2.016, z 2), NaOH (40.00, z 1). Without membrane Cl₂ + 2 OH⁻ → OCl⁻ + Cl⁻ + H₂O (bleach) – no free Cl₂ is collected.
   mode 'alu': Hall–Héroult cell, I = 300 kA, U = 4.2 V, current efficiency 95 %, t = 0 … 24 h (step 2); kryo on/off.
       Al: m = 0.95 · 26.98 · I·t/(3F); anode carbon (theoretical, C + 2 O²⁻ → CO₂ + 4 e⁻): m = 0.95 · 12.01 · I·t/(4F);
       energy W = U·I·t. Pure Al₂O₃ melts at 2050 °C, dissolved in cryolite the bath runs at about 960 °C.
   mode 'over': model potentials (25 °C, V), decomposition voltage U_z = E(anode) − E(cathode), solution resistance ignored.
       sit 'zn': ZnSO₄ 1 mol/L, pH 1. Cathode: Zn²⁺/Zn −0.76; H⁺/H₂ −0.06 (− 0.75 overpotential on zinc). Anode: O₂ +1.17 (+ 0.50).
       sit 'cl': NaCl 5 mol/L, pH 7. Anode: O₂ +0.82 (+ 1.00 on graphite); Cl₂ +1.32 (+ 0.10). Cathode: H₂ −0.41 (− 0.30 on steel).
       eta toggles the overpotentials. Without: zn → H₂/O₂ at 1.23 V; cl → H₂/O₂ at 1.23 V. With: zn → Zn/O₂ at 2.43 V; cl → H₂/Cl₂ at 2.13 V.
   apply(cfg) keys: mode, soc, act, memb, t, kryo, ta, sit, eta, U, hide, reset, locked
   seen: 'l:<soc>:<act>' · 'c:<memb01>:<t>' · 'a:<kryo01>:<ta>' · 'o:<sit>:<eta01>:<U>'
   Registers window.Sims.indus3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  soc: L3('Ladezustand (%)', '充电状态（%）', 'State of charge (%)'), act: L3('Angeschlossen', '连接', 'Connected'), actO: { dis: L3('Lampe (entladen)', '灯泡（放电）', 'lamp (discharge)'), chg: L3('Ladegerät (laden)', '充电器（充电）', 'charger (charge)') },
  memb: L3('Membran zwischen den Räumen', '两室之间的隔膜', 'Membrane between the compartments'), t: L3('Laufzeit bei 10 A (min)', '以 10 A 运行的时间（min）', 'Running time at 10 A (min)'),
  kryo: L3('Aluminiumoxid in Kryolith gelöst', '氧化铝溶于冰晶石', 'Alumina dissolved in cryolite'), ta: L3('Laufzeit der Zelle (h)', '电解槽运行时间（h）', 'Running time of the cell (h)'),
  sit: L3('Elektrolyse', '电解', 'Electrolysis'), sitO: { zn: L3('Zinksulfat (sauer)', '硫酸锌（酸性）', 'zinc sulfate (acidic)'), cl: L3('Kochsalzlösung', '食盐水', 'salt solution') },
  eta: L3('Überspannungen berücksichtigen', '考虑超电势', 'Take overpotentials into account'), U: L3('angelegte Spannung (V)', '外加电压（V）', 'Applied voltage (V)'),
  roL: L3('Säuredichte {r} g/cm³ · Zellspannung {u} V · Batterie aus 6 Zellen {b} V', '酸密度 {r} g/cm³ · 单格电压 {u} V · 6 格电池 {b} V', 'Acid density {r} g/cm³ · cell voltage {u} V · battery of 6 cells {b} V'),
  roC: L3('Nach {t} min: Chlor {c} g · Wasserstoff {h} g · Natronlauge (NaOH) {n} g', '{t} 分钟后：氯气 {c} g · 氢气 {h} g · 氢氧化钠 {n} g', 'After {t} min: chlorine {c} g · hydrogen {h} g · sodium hydroxide {n} g'),
  roC0: L3('Ohne Membran: Chlor reagiert mit der Natronlauge zu Natriumhypochlorit (Bleichlauge) – nach {t} min wird kein Chlor aufgefangen', '没有隔膜：氯气与氢氧化钠反应生成次氯酸钠（漂白液）——{t} 分钟后收集不到氯气', 'Without membrane: chlorine reacts with the sodium hydroxide to sodium hypochlorite (bleach) – after {t} min no chlorine is collected'),
  roCs: L3('Zelle bereit, noch kein Strom geflossen', '电解槽就绪，尚未通电', 'Cell ready, no current has flowed yet'),
  roA: L3('Schmelze bei {T} °C · nach {t} h: Aluminium {m} t · verbrauchte Anodenkohle {c} t · Energie {e} MWh', '熔体温度 {T} °C · {t} 小时后：铝 {m} t · 消耗阳极碳 {c} t · 电能 {e} MWh', 'Melt at {T} °C · after {t} h: aluminium {m} t · anode carbon used {c} t · energy {e} MWh'),
  roA0: L3('Reines Aluminiumoxid schmilzt erst bei 2050 °C – so heiß lässt sich keine Zelle betreiben', '纯氧化铝要到 2050 °C 才熔化——任何电解槽都无法在这么高的温度下运行', 'Pure alumina only melts at 2050 °C – no cell can be run that hot'),
  roO: L3('Zersetzungsspannung {z} V · {s}', '分解电压 {z} V · {s}', 'Decomposition voltage {z} V · {s}'), roOn: L3('angelegt {u} V: kein Umsatz', '外加 {u} V：没有反应', 'applied {u} V: no reaction'),
  roOy: L3('angelegt {u} V: Kathode (−) {k}, Anode (+) {a}', '外加 {u} V：阴极（−）{k}，阳极（+）{a}', 'applied {u} V: cathode (−) {k}, anode (+) {a}'),
  Zn: L3('Zink', '锌', 'zinc'), H2: L3('Wasserstoff', '氢气', 'hydrogen'), O2: L3('Sauerstoff', '氧气', 'oxygen'), Cl2: L3('Chlor', '氯气', 'chlorine'),
  tL: L3('Zellspannung und Ladezustand', '单格电压与充电状态', 'Cell voltage and state of charge'), tC: L3('Entstandene Stoffmengen', '生成的物质的量', 'Amounts formed'),
  tA: L3('Schmelztemperatur', '熔化温度', 'Melting temperature'), tO: L3('Abscheidungspotentiale (V)', '析出电势（V）', 'Deposition potentials (V)'),
  minus: L3('Minuspol', '负极', 'negative'), plus: L3('Pluspol', '正极', 'positive'), anode: L3('Anode (+)', '阳极（+）', 'anode (+)'), cathode: L3('Kathode (−)', '阴极（−）', 'cathode (−)'),
  mem: L3('Membran', '隔膜', 'membrane'), melt: L3('Schmelze', '熔体', 'melt'), al: L3('flüssiges Aluminium', '液态铝', 'liquid aluminium'), carb: L3('Kohleanoden', '碳阳极', 'carbon anodes'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- chemistry ---------- */
export const F = 96485;
export const lead = soc => { const r = 1.10 + 0.18 * soc / 100, u = r + 0.84; return { r, u, b: 6 * u }; };
export const chlor = t => { const Q = 10 * t * 60; return { c: 70.90 * Q / (2 * F), h: 2.016 * Q / (2 * F), n: 40.00 * Q / F }; };
export const alu = t => { const Q = 3e5 * t * 3600; return { m: 0.95 * 26.98 * Q / (3 * F) / 1e6, c: 0.95 * 12.01 * Q / (4 * F) / 1e6, e: 4.2 * Q / 3.6e9 }; };
export const OV = {
  zn: { cat: [['Zn', -0.76, 0], ['H2', -0.06, 0.75]], an: [['O2', 1.17, 0.50]] },
  cl: { cat: [['H2', -0.41, 0.30]], an: [['O2', 0.82, 1.00], ['Cl2', 1.32, 0.10]] }
};
export function over(sit, eta) {
  const S = OV[sit], cat = S.cat.map(([s, e, h]) => [s, e - (eta ? h : 0)]).sort((a, b) => b[1] - a[1])[0], an = S.an.map(([s, e, h]) => [s, e + (eta ? h : 0)]).sort((a, b) => a[1] - b[1])[0];
  return { cat, an, uz: Math.round((an[1] - cat[1]) * 100) / 100 };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'lead', soc: 100, act: 'dis', memb: true, t: 0, kryo: true, ta: 0, sit: 'zn', eta: false, U: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, d) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: v => N(v, d), onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.act = seg('act', ['dis', 'chg']); ctl.soc = sl('soc', 0, 100, 10, 0);
    ctl.memb = tg('memb'); ctl.t = sl('t', 0, 60, 10, 0);
    ctl.kryo = tg('kryo'); ctl.ta = sl('ta', 0, 24, 2, 0);
    ctl.sit = seg('sit', ['zn', 'cl']); ctl.eta = tg('eta'); ctl.U = sl('U', 0, 3, 0.1, 1);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ lead: ['act', 'soc'], chlor: ['memb', 't'], alu: ['kryo', 'ta'], over: ['sit', 'eta', 'U'] })[st.mode];
  const nn = (x, d) => N(x, d);
  function update() {
    const M = st.mode, VIS = visible();
    if (M === 'alu' && !st.kryo) st.ta = 0;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) && !(k === 'ta' && !st.kryo) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'lead') { see(`l:${st.soc}:${st.act}`); const L = lead(st.soc); ro = T(STR.roL).replace('{r}', nn(L.r, 2)).replace('{u}', nn(L.u, 2)).replace('{b}', nn(L.b, 1)); }
    else if (M === 'chlor') { see(`c:${st.memb ? 1 : 0}:${st.t}`); const C = chlor(st.t);
      ro = st.t === 0 ? T(STR.roCs) : st.memb ? T(STR.roC).replace('{t}', st.t).replace('{c}', nn(C.c, 1)).replace('{h}', nn(C.h, 2)).replace('{n}', nn(C.n, 1)) : T(STR.roC0).replace('{t}', st.t); }
    else if (M === 'alu') { see(`a:${st.kryo ? 1 : 0}:${st.ta}`); const A = alu(st.ta);
      ro = !st.kryo ? T(STR.roA0) : T(STR.roA).replace('{T}', '960').replace('{t}', st.ta).replace('{m}', nn(A.m, 2)).replace('{c}', nn(A.c, 2)).replace('{e}', nn(Math.round(A.e), 0)); }
    else { see(`o:${st.sit}:${st.eta ? 1 : 0}:${st.U}`); const o = over(st.sit, st.eta), on = st.U >= o.uz - 1e-9;
      ro = T(STR.roO).replace('{z}', nn(o.uz, 2)).replace('{s}', on ? T(STR.roOy).replace('{u}', nn(st.U, 1)).replace('{k}', T(STR[o.cat[0]])).replace('{a}', T(STR[o.an[0]])) : T(STR.roOn).replace('{u}', nn(st.U, 1))); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (xl, yl) => { line(50, 145, 320, 145, 'stroke:var(--muted)'); line(50, 24, 50, 145, 'stroke:var(--muted)'); if (xl) s.txt(320, 160, xl, 8.5, 'end', 'var(--muted)', 600); s.txt(54, 30, yl, 8.5, 'start', 'var(--muted)', 600); };
    if (M === 'lead') {
      title('tL'); const X = q => 50 + q / 100 * 260, Y = u => 145 - (u - 1.9) / 0.25 * 110; axes('', 'V');
      [0, 50, 100].forEach(q => s.txt(X(q), 156, q + ' %', 7.5, 'middle', 'var(--muted)', 500)); [1.95, 2.05].forEach(u => s.txt(46, Y(u) + 3, N(u, 2), 7.5, 'end', 'var(--muted)', 500));
      if (st.hide) return; line(X(0), Y(lead(0).u), X(100), Y(lead(100).u), 'stroke:#2f6fae;stroke-width:1.6'); s.el('circle', { cx: X(st.soc), cy: Y(lead(st.soc).u), r: 4, style: 'fill:#c0392b' });
    } else if (M === 'chlor') {
      title('tC'); const C = chlor(st.t), n = [C.c / 70.90, C.h / 2.016, st.memb ? C.n / 40.00 : C.c / 70.90], lab = ['Cl₂', 'H₂', st.memb ? 'NaOH' : 'NaOCl'], col = ['#9acd32', '#9fb8d8', '#8e44ad'], mx = chlor(60).n / 40;
      lab.forEach((l, i) => { const y = 34 + i * 36; s.txt(60, y + 13, l, 10, 'end', col[i], 700); const show = !st.hide && (st.memb || i > 0); const w = show ? n[i] / mx * 220 : 0;
        s.el('rect', { x: 66, y, width: Math.max(w, 0.5), height: 18, style: `fill:${col[i]};fill-opacity:0.8` }); if (show && st.t > 0) s.txt(72 + w, y + 13, nn(n[i], 3) + ' mol', 8.5, 'start', 'var(--text)', 600); });
    } else if (M === 'alu') {
      title('tA'); const Y = T0 => 145 - T0 / 2200 * 115; axes('', '°C'); [1000, 2000].forEach(v => s.txt(46, Y(v) + 3, String(v), 7.5, 'end', 'var(--muted)', 500));
      [['Al₂O₃', 2050, 110], [T(L3('Kryolith + Al₂O₃', '冰晶石 + Al₂O₃', 'cryolite + Al₂O₃')), 960, 230]].slice(0, st.hide ? 1 : 2).forEach(([l, v, x]) => { s.el('rect', { x: x - 30, y: Y(v), width: 60, height: 145 - Y(v), style: 'fill:#e08a3c;fill-opacity:0.6' }); s.txt(x, 158, l, 8, 'middle', 'var(--text)', 600); if (!st.hide) s.txt(x, Y(v) - 4, v + ' °C', 8.5, 'middle', 'var(--text)', 700); });
    } else {
      title('tO'); const S = OV[st.sit], Y = e => 92 - e * 34; line(60, 24, 60, 150, 'stroke:var(--muted)'); [-1, 0, 1, 2].forEach(e => { s.txt(56, Y(e) + 3, e < 0 ? '−' + Math.abs(e) : String(e), 7.5, 'end', 'var(--muted)', 500); line(58, Y(e), 62, Y(e), 'stroke:var(--muted)'); });
      s.txt(130, 160, T(STR.cathode), 8.5, 'middle', 'var(--muted)', 600); s.txt(250, 160, T(STR.anode), 8.5, 'middle', 'var(--muted)', 600);
      const row = (arr, x0, sign) => arr.forEach(([sp, e, h], i) => { const x = x0 + (i - (arr.length - 1) / 2) * 52, e2 = e + sign * (st.eta ? h : 0);
        line(x - 20, Y(e), x + 20, Y(e), 'stroke:var(--muted);stroke-width:1.2;stroke-dasharray:3 2'); if (st.eta && h) { line(x, Y(e), x, Y(e2), 'stroke:#c0392b;stroke-width:1.4'); }
        line(x - 20, Y(e2), x + 20, Y(e2), 'stroke:var(--text);stroke-width:2'); s.txt(x, Y(e2) + (sign < 0 ? 11 : -4), T(STR[sp]), 8, 'middle', 'var(--text)', 600); });
      row(S.cat, 130, -1); row(S.an, 250, 1);
      if (!st.hide) { const o = over(st.sit, st.eta); line(160, Y(o.cat[1]), 220, Y(o.an[1]), 'stroke:#2f6fae;stroke-width:1.4'); s.txt(190, (Y(o.cat[1]) + Y(o.an[1])) / 2 - 4, nn(o.uz, 2) + ' V', 8.5, 'middle', '#2f6fae', 700); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'soc', 'act', 'memb', 't', 'kryo', 'ta', 'sit', 'eta', 'U'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { lead: [V(1.3, 1.55, 3.0), V(0, 0.68, 0)], chlor: [V(0.9, 1.5, 2.6), V(0, 0.6, 0)], alu: [V(1.2, 1.6, 2.5), V(0, 0.55, 0)], over: [V(0.8, 1.4, 2.4), V(0, 0.6, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.lead[0], target: CAM.lead[1], fov: 34, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const box = (w, h, d, col, o) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(col, o));
  const glass = (w, h, d) => { const g = box(w, h, d, 0xcfe3f0, { transparent: true, opacity: 0.18, depthWrite: false, roughness: 0.1 }); return g; };
  const lb = [0, 1, 2, 3, 4].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '', bubbles = [], electrons = [], tt = 0, eDir = 1;
  const bubbleSet = (x, z, y0, y1, col, n = 14, w = 0.05) => { for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.012 + 0.008 * ((i * 37) % 5) / 5, 8, 6), mat(col, { transparent: true, opacity: 0.75 })); b.userData = { x: x + (((i * 53) % 11) / 11 - 0.5) * w, z: z + (((i * 29) % 7) / 7 - 0.5) * 0.12, y0, y1, ph: i / n }; dyn.add(b); bubbles.push(b); } };
  function wire(pts) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x333333 })); dyn.add(l); const c = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0); for (let i = 0; i < 8; i++) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf1c40f })); e.userData = { c, ph: i / 8 }; dyn.add(e); electrons.push(e); } }
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.soc, st.act, st.memb, st.t, st.kryo, st.ta, st.sit, st.eta, st.U, st.hide]); if (key === k0) return; k0 = key;
    clear(dyn); bubbles = []; electrons = []; lb.forEach(l => l.show(false)); eDir = 1;
    if (M === 'lead') {
      const L = lead(st.soc), dis = 1 - st.soc / 100;
      const tank = glass(1.0, 0.7, 0.6); tank.position.set(0, 0.4, 0); dyn.add(tank);
      const acid = box(0.98, 0.55, 0.58, 0xbfd9ef, { transparent: true, opacity: 0.18 + 0.25 * st.soc / 100, depthWrite: false }); acid.position.set(0, 0.33, 0); dyn.add(acid);
      [[-0.25, 0x6c7178], [0.25, 0x6b3a1f]].forEach(([x, c], i) => { const p = box(0.05, 0.55, 0.45, c); p.position.set(x, 0.35, 0); dyn.add(p);
        const sulf = box(0.05 + 0.04 * dis, 0.55 * dis + 0.001, 0.46, 0xf0f0f0, { transparent: true, opacity: 0.85 }); sulf.position.set(x, 0.075 + 0.55 * dis / 2, 0); sulf.visible = dis > 0.02; dyn.add(sulf);
        const term = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12), mat(c)); term.position.set(x, 0.81, 0); dyn.add(term);
        label(i, V(x * 1.25, 0.86, 0), i ? 'PbO₂ (+)' : 'Pb (−)'); });
      const dev = st.act === 'dis' ? new THREE.Mesh(new THREE.SphereGeometry(0.09, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff2b0, emissive: 0xffd040, emissiveIntensity: st.soc > 0 ? 0.9 : 0 })) : box(0.3, 0.16, 0.18, 0x2f3a4a);
      dev.position.set(0, 1.25, 0); dyn.add(dev); label(2, V(0, 1.5, 0), T(STR.actO[st.act]));
      eDir = st.act === 'dis' ? 1 : -1; wire([V(-0.25, 0.87, 0), V(-0.25, 1.25, 0), V(-0.1, 1.25, 0)]); wire([V(0.1, 1.25, 0), V(0.25, 1.25, 0), V(0.25, 0.87, 0)]);
      label(3, V(0.62, 0.45, 0.3), 'ρ = ' + N(L.r, 2) + ' g/cm³'); if (st.hide) lb[3].show(false);
    } else if (M === 'chlor') {
      const C = chlor(st.t), tank = glass(1.3, 0.65, 0.55); tank.position.set(0, 0.36, 0); dyn.add(tank);
      const left = box(0.63, 0.5, 0.53, st.memb ? 0xd8e8c0 : 0xe8e3a0, { transparent: true, opacity: 0.3, depthWrite: false }); left.position.set(-0.32, 0.3, 0); dyn.add(left);
      const right = box(0.63, 0.5, 0.53, st.memb ? 0xd0c4e8 : 0xe8e3a0, { transparent: true, opacity: 0.2 + (st.memb ? 0.3 * st.t / 60 : 0), depthWrite: false }); right.position.set(0.32, 0.3, 0); dyn.add(right);
      if (st.memb) { const m = box(0.012, 0.6, 0.54, 0x8e44ad, { transparent: true, opacity: 0.55 }); m.position.set(0, 0.34, 0); dyn.add(m); label(2, V(0, 0.75, 0.3), T(STR.mem)); }
      const an = box(0.04, 0.5, 0.36, 0x9aa3ad, { metalness: 0.6 }); an.position.set(-0.48, 0.4, 0); dyn.add(an); const ca = box(0.04, 0.5, 0.36, 0x7d8590, { metalness: 0.7 }); ca.position.set(0.48, 0.4, 0); dyn.add(ca);
      label(0, V(-0.48, 0.8, 0), T(STR.anode)); label(1, V(0.48, 0.8, 0), T(STR.cathode));
      if (st.t > 0 && !st.hide) { bubbleSet(-0.42, 0, 0.12, st.memb ? 0.62 : 0.5, 0x9acd32); bubbleSet(0.42, 0, 0.12, 0.62, 0xf4f8ff); }
      wire([V(-0.48, 0.65, 0), V(-0.48, 1.0, 0), V(-0.08, 1.0, 0)]); wire([V(0.08, 1.0, 0), V(0.48, 1.0, 0), V(0.48, 0.65, 0)]);
      const ps = box(0.16, 0.1, 0.12, 0x2f3a4a); ps.position.set(0, 1.0, 0); dyn.add(ps); eDir = st.t > 0 ? 1 : 0;
      label(3, V(-0.32, 0.12, 0.32), 'NaCl'); label(4, V(0.32, 0.12, 0.32), st.memb ? 'NaOH' : 'NaOCl'); if (st.hide) lb[4].show(false); void C;
    } else if (M === 'alu') {
      const A = alu(st.ta); [[1.5, 0.07, 0.8, 0, 0.035, 0], [1.5, 0.5, 0.07, 0, 0.25, -0.365], [0.07, 0.5, 0.8, -0.715, 0.25, 0], [0.07, 0.5, 0.8, 0.715, 0.25, 0]].forEach(([w, h, d, x, y, z]) => { const b = box(w, h, d, 0x4a4f57, { metalness: 0.5 }); b.position.set(x, y, z); dyn.add(b); });
      const lining = box(1.36, 0.06, 0.66, 0x1a1a1a); lining.position.set(0, 0.1, 0); dyn.add(lining);
      const pool = 0.02 + 0.08 * Math.min(1, A.m / 2.4); const al = box(1.34, pool, 0.64, 0xe4e8ee, { metalness: 0.35, roughness: 0.3, emissive: 0x303438 }); al.position.set(0, 0.13 + pool / 2, 0); al.visible = st.kryo; dyn.add(al);
      const meltH = 0.2; const melt = box(1.34, meltH, 0.64, st.kryo ? 0xff7a1a : 0xd8d0c0, { emissive: st.kryo ? 0xff4400 : 0x000000, emissiveIntensity: st.kryo ? 0.9 : 0, transparent: true, opacity: 0.92 }); melt.position.set(0, 0.13 + pool + meltH / 2, 0); dyn.add(melt);
      label(1, V(0.85, 0.3, 0.35), T(STR.melt)); if (st.kryo) label(2, V(-0.85, 0.16, 0.35), T(STR.al));
      const used = Math.min(0.12, 0.12 * A.c / 0.8); [-0.45, 0, 0.45].forEach(x => { const h = 0.32 - used, b = box(0.32, h, 0.4, 0x2b2b2b); b.position.set(x, 0.13 + pool + meltH - 0.06 + h / 2, 0); dyn.add(b);
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 10), mat(0xb87333, { metalness: 0.7 })); rod.position.set(x, 0.13 + pool + meltH - 0.06 + h + 0.25, 0); dyn.add(rod);
        if (st.kryo && st.ta > 0 && !st.hide) bubbleSet(x, 0.21, 0.13 + pool + 0.05, 0.13 + pool + meltH + 0.02, 0xbbbbbb, 6, 0.3); });
      label(0, V(0, 1.05, 0), T(STR.carb));
    } else {
      const o = over(st.sit, st.eta), on = st.U >= o.uz - 1e-9;
      const tank = glass(0.9, 0.6, 0.5); tank.position.set(0, 0.32, 0); dyn.add(tank);
      const sol = box(0.88, 0.45, 0.48, st.sit === 'zn' ? 0xdfe6ee : 0xe8eef2, { transparent: true, opacity: 0.25, depthWrite: false }); sol.position.set(0, 0.25, 0); dyn.add(sol);
      const catCol = st.sit === 'zn' ? 0xa8adb3 : 0x7d8590, anCol = st.sit === 'zn' ? 0x5d6066 : 0x222222;
      const cat = box(0.04, 0.45, 0.3, catCol, { metalness: 0.6 }); cat.position.set(-0.28, 0.35, 0); dyn.add(cat); const an = box(0.04, 0.45, 0.3, anCol); an.position.set(0.28, 0.35, 0); dyn.add(an);
      label(0, V(-0.28, 0.68, 0), T(STR.cathode)); label(1, V(0.28, 0.68, 0), T(STR.anode));
      if (on && !st.hide) {
        if (o.cat[0] === 'Zn') { const d = box(0.06, 0.38, 0.32, 0xb5bcc4, { metalness: 0.8, roughness: 0.35 }); d.position.set(-0.28, 0.25, 0); dyn.add(d); } else bubbleSet(-0.24, 0, 0.06, 0.46, 0xf4f8ff);
        bubbleSet(0.24, 0, 0.06, 0.46, o.an[0] === 'Cl2' ? 0x9acd32 : 0xf4f8ff);
      }
      wire([V(-0.28, 0.58, 0), V(-0.28, 0.95, 0), V(-0.08, 0.95, 0)]); wire([V(0.08, 0.95, 0), V(0.28, 0.95, 0), V(0.28, 0.58, 0)]);
      const ps = box(0.16, 0.1, 0.12, 0x2f3a4a); ps.position.set(0, 0.95, 0); dyn.add(ps); label(2, V(0, 1.06, 0), N(st.U, 1) + ' V'); eDir = on ? -1 : 0;
    }
  }
  bench.onFrame(dt => {
    tt += dt;
    bubbles.forEach(b => { const u = b.userData, f = (tt * 0.35 + u.ph) % 1; b.position.set(u.x + 0.01 * Math.sin(tt * 3 + u.ph * 9), u.y0 + (u.y1 - u.y0) * f, u.z); });
    electrons.forEach(e => { const u = e.userData; e.visible = eDir !== 0; if (!eDir) return; let f = (tt * 0.25 + u.ph) % 1; if (eDir < 0) f = 1 - f; e.position.copy(u.c.getPointAt(f)); });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.indus3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
