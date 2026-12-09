/* Reaktionen – Löslichkeitsprodukt / 溶度积 / solubility product (ES module).
   AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), K_L = c(Ag⁺)·c(Cl⁻) = 1.8·10⁻¹⁰ mol²/L² (25 °C); M(AgCl) = 143.3 g/mol.
   Mode 'dissolve': 1 L water, add AgCl in 1-mg portions and optionally 0.01 mol NaCl (common ion).
     Dissolved s from s·(s + n(NaCl)) = K_L when solid remains, else everything dissolves.
   Mode 'mix': equal volumes of AgNO₃ and NaCl solutions; the concentrations after mixing are chosen (10⁻⁶ … 10⁻⁴ mol/L).
     Precipitate only if Q = c(Ag⁺)·c(Cl⁻) > K_L; then x precipitates with (a − x)(b − x) = K_L.
   Schematic: log–log plot c(Cl⁻) vs c(Ag⁺) with the K_L line, current point.
   3D: beaker, ions as spheres (count on a log scale – stated in the hint), white AgCl sediment.
   apply(cfg) keys: mode, mg, nacl, eAg, eCl (exponents −6…−4), reset, locked (any of 'agcl', 'nacl', 'mix')
   seen: 'sat' (solid AgCl in pure water), 'nacl' (NaCl added to solution with solid), 'mix:yes' / 'mix:no', 'mix:<eAg>:<eCl>'
   Registers window.Sims.ksp3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  add: L3('+ 1 mg AgCl', '+ 1 mg AgCl', '+ 1 mg AgCl'), nacl: L3('+ 0,01 mol NaCl', '+ 0.01 mol NaCl', '+ 0.01 mol NaCl'),
  fresh: L3('Neu: 1 L Wasser', '重新：1 L 水', 'New: 1 L water'),
  cAg: L3('c(Ag⁺) nach dem Mischen', '混合后 c(Ag⁺)', 'c(Ag⁺) after mixing'), cCl: L3('c(Cl⁻) nach dem Mischen', '混合后 c(Cl⁻)', 'c(Cl⁻) after mixing'),
  roD: L3('AgCl zugegeben: {m} · gelöst: {d} · Bodenkörper: {s} · c(Ag⁺) = {a} · c(Cl⁻) = {c} mol/L', '加入 AgCl：{m} · 已溶解：{d} · 沉淀（固体）：{s} · c(Ag⁺) = {a} · c(Cl⁻) = {c} mol/L', 'AgCl added: {m} · dissolved: {d} · solid: {s} · c(Ag⁺) = {a} · c(Cl⁻) = {c} mol/L'),
  roM: L3('Q = c(Ag⁺) · c(Cl⁻) = {q} mol²/L² · K_L = 1,8 · 10⁻¹⁰ mol²/L² → {r}', 'Q = c(Ag⁺) · c(Cl⁻) = {q} mol²/L² · K_L = 1.8 · 10⁻¹⁰ mol²/L² → {r}', 'Q = c(Ag⁺) · c(Cl⁻) = {q} mol²/L² · K_L = 1.8 · 10⁻¹⁰ mol²/L² → {r}'),
  yes: L3('Niederschlag', '产生沉淀', 'precipitate'), no: L3('kein Niederschlag', '无沉淀', 'no precipitate'),
  plus: L3(' + 0,01 mol NaCl', ' + 0.01 mol NaCl', ' + 0.01 mol NaCl'),
  axX: L3('c(Ag⁺) in mol/L', 'c(Ag⁺) / (mol/L)', 'c(Ag⁺) in mol/L'), axY: L3('c(Cl⁻) in mol/L', 'c(Cl⁻) / (mol/L)', 'c(Cl⁻) in mol/L'),
  above: L3('Q > K_L: Fällung', 'Q > K_L：沉淀', 'Q > K_L: precipitation'), below: L3('Q < K_L: alles gelöst', 'Q < K_L：全部溶解', 'Q < K_L: all dissolved'),
  sed: L3('Bodenkörper AgCl', 'AgCl 沉淀（固体）', 'solid AgCl'),
  hint: L3('Ziehen: drehen · grau Ag⁺ · grün Cl⁻ · violett Na⁺ · Zahl der Ionen logarithmisch dargestellt', '拖动：旋转 · 灰色 Ag⁺ · 绿色 Cl⁻ · 紫色 Na⁺ · 离子数按对数比例表示', 'Drag: rotate · grey Ag⁺ · green Cl⁻ · violet Na⁺ · number of ions shown on a log scale'),
  schem: L3('Löslichkeitsprodukt', '溶度积', 'Solubility product')
};
export const KL = 1.8e-10, M = 143.3;
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export function sci(x, d = 2) {
  if (x <= 0) return '0';
  let e = Math.floor(Math.log10(x)), m = x / 10 ** e;
  if (+m.toFixed(d - 1) >= 10) { m /= 10; e += 1; }
  if (e >= -2 && e <= 2) return I18N.num(x, Math.max(0, d - 1 - e));
  return `${I18N.num(m, d - 1)} · 10${String(e).split('').map(c => SUP[c]).join('')}`;
}
export function solve(st) {
  if (st.mode === 'mix') {
    const a = 10 ** st.eAg, b = 10 ** st.eCl, q = a * b;
    if (q <= KL) return { a, b, q, solid: 0, ppt: false };
    const x = ((a + b) - Math.sqrt((a - b) ** 2 + 4 * KL)) / 2;
    return { a: a - x, b: b - x, q, solid: x, ppt: true };
  }
  const tot = st.mg / 1000 / M, n = st.nacl ? 0.01 : 0;
  const s = (-n + Math.sqrt(n * n + 4 * KL)) / 2;
  if (s >= tot) return { a: tot, b: tot + n, dis: tot, solid: 0 };
  return { a: s, b: s + n, dis: s, solid: tot - s };
}

// write "K_L" in SVG text as K with subscript L
function subK(t) {
  const parts = t.textContent.split('K_L'); if (parts.length < 2) return t;
  t.textContent = '';
  parts.forEach((p, i) => {
    if (i) { const k = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); k.textContent = 'K'; t.append(k);
      const l = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); l.textContent = 'L'; l.setAttribute('dy', '3'); l.setAttribute('font-size', '0.75em'); t.append(l);
      const r = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); r.setAttribute('dy', '-3'); r.textContent = p; t.append(r); }
    else t.append(document.createTextNode(p));
  });
  return t;
}
const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const kHtml = x => esc(x).replace(/K_L/g, 'K<sub>L</sub>');
function makeFlat(init) {
  const st = Object.assign({ mode: 'dissolve', mg: 0, nacl: false, eAg: -6, eCl: -6, seen: [], locked: [] }, init);
  let api = null, svg, readout, rowD, bAdd, bNa, bNew, sAg, sCl;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const optE = [-6, -5, -4].map(e => ({ value: e, label: () => sci(10 ** e) }));
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    bAdd = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!locked('agcl') && st.mg < 20) { st.mg += 1; update(); } } });
    bNa = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (!locked('nacl') && !st.nacl) { st.nacl = true; update(); } } });
    bNew = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (!locked('agcl')) { st.mg = 0; st.nacl = false; update(); } } });
    rowD = el('div', { class: 'lens-ctl' }, bAdd, bNa, bNew);
    sAg = Controls.segmented({ label: () => T(STR.cAg), value: st.eAg, options: optE, onChange: v => { if (locked('mix')) { sAg.set(st.eAg); return; } st.eAg = v; update(); } });
    sCl = Controls.segmented({ label: () => T(STR.cCl), value: st.eCl, options: optE, onChange: v => { if (locked('mix')) { sCl.set(st.eCl); return; } st.eCl = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(rowD, sAg.el, sCl.el, readout);
  }
  function draw(r) {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), X0 = 56, Y0 = 156, W = 210, H = 140, E0 = -9, E1 = -1;
    const px = e => X0 + W * (e - E0) / (E1 - E0), py = e => Y0 - H * (e - E0) / (E1 - E0);
    // regions: above the line Q > K_L
    const lk = Math.log10(KL), pts = [];
    for (let e = E0; e <= E1 + 1e-9; e += 0.25) { const f = lk - e; pts.push([px(e), py(Math.min(E1, Math.max(E0, f)))]); }
    s.el('path', { d: `M${px(E0)},${py(E1)} ` + pts.map(p => `L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ') + ` L${px(E1)},${py(E1)} Z`, style: 'fill:#d0632c;fill-opacity:0.10' });
    s.el('path', { d: 'M' + pts.filter(p => p[1] > py(E1) + 0.1 && p[1] < py(E0) - 0.1).map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L'), style: 'fill:none;stroke:#d0632c;stroke-width:2' });
    s.el('rect', { x: X0, y: Y0 - H, width: W, height: H, style: 'fill:none;stroke:var(--muted);stroke-width:1.2' });
    for (let e = E0; e <= E1; e += 2) {
      const lab = `10${String(e).split('').map(c => SUP[c]).join('')}`;
      s.el('line', { x1: px(e), y1: Y0, x2: px(e), y2: Y0 + 3, style: 'stroke:var(--muted)' }); s.txt(px(e), Y0 + 14, lab, 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0 - 3, y1: py(e), x2: X0, y2: py(e), style: 'stroke:var(--muted)' }); s.txt(X0 - 5, py(e) + 4, lab, 10, 'end', 'var(--muted)', 600);
    }
    s.txt(X0 + W, Y0 + 27, T(STR.axX), 10, 'end', 'var(--muted)', 600);
    s.txt(X0, Y0 - H - 6, T(STR.axY), 10, 'start', 'var(--muted)', 600);
    subK(s.txt(px(-2.2), py(-2.0), T(STR.above), 10, 'end', '#b4521f', 700));
    subK(s.txt(px(-8.8), py(-8.6), T(STR.below), 10, 'start', 'var(--muted)', 700));
    const show = st.mode === 'mix' || st.mg > 0;
    if (show) {
      const ex = Math.max(E0, Math.log10(r.a)), ey = Math.max(E0, Math.log10(r.b));
      if (st.mode === 'mix' && r.ppt) {
        const e1 = [px(st.eAg), py(st.eCl)];
        s.el('circle', { cx: e1[0], cy: e1[1], r: 4.5, style: 'fill:none;stroke:#d0632c;stroke-width:1.5;stroke-dasharray:2 2' });
        s.el('line', { x1: e1[0], y1: e1[1], x2: px(ex), y2: py(ey), style: 'stroke:#d0632c;stroke-width:1.2;stroke-dasharray:3 2' });
      }
      s.el('circle', { cx: px(ex), cy: py(ey), r: 5, style: 'fill:#2f6fae;stroke:#fff;stroke-width:1.5' });
    }
  }
  function update() {
    const r = solve(st);
    const dis = st.mode === 'dissolve';
    bAdd.textContent = T(STR.add); bNa.textContent = T(STR.nacl); bNew.textContent = T(STR.fresh);
    bNa.disabled = st.nacl; bAdd.disabled = st.mg >= 20;
    rowD.style.display = dis && !(locked('agcl') && locked('nacl')) ? '' : 'none';
    bNa.style.display = locked('nacl') ? 'none' : '';
    bAdd.style.display = bNew.style.display = locked('agcl') ? 'none' : '';
    sAg.set(st.eAg); sCl.set(st.eCl);
    sAg.el.style.display = sCl.el.style.display = !dis && !locked('mix') ? '' : 'none';
    if (dis) {
      if (r.solid > 0 && !st.nacl) see('sat');
      if (r.solid > 0 && st.nacl) see('nacl');
      const mgS = x => `${I18N.num(x * M * 1000, 2)} mg`;
      readout.textContent = T(STR.roD).replace('{m}', `${st.mg} mg` + (st.nacl ? T(STR.plus) : '')).replace('{d}', mgS(r.dis)).replace('{s}', mgS(r.solid))
        .replace('{a}', sci(r.a)).replace('{c}', sci(r.b));
    } else {
      see(r.ppt ? 'mix:yes' : 'mix:no'); see(`mix:${st.eAg}:${st.eCl}`);
      readout.innerHTML = kHtml(T(STR.roM).replace('{q}', sci(r.q)).replace('{r}', T(r.ppt ? STR.yes : STR.no)));
    }
    st.ppt = dis ? r.solid > 0 : r.ppt;
    draw(r);
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['mode', 'mg', 'nacl', 'eAg', 'eCl']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const R = 0.42, HB = 0.78, HW = 0.62;
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
export const nIons = c => c <= 0 ? 0 : Math.max(0, Math.min(24, Math.round(3 * (Math.log10(c) + 8))));
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0, 0.95, 2.1), target: V(0, 0.34, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.25, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  scene.add(new THREE.Mesh(new THREE.CylinderGeometry(R, R, HB, 48, 1, true), glass).translateY(HB / 2));
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(R, 48), glass); bottom.rotation.x = -Math.PI / 2; bottom.position.y = 0.004; scene.add(bottom);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(R - 0.008, R - 0.008, HW, 48), new THREE.MeshPhysicalMaterial({ color: 0xbfe0f5, transparent: true, opacity: 0.22, roughness: 0.1, depthWrite: false }));
  water.position.y = HW / 2 + 0.005; scene.add(water);
  // sediment: a heap of small white grains
  const sedG = new THREE.Group(); scene.add(sedG);
  const grainG = new THREE.IcosahedronGeometry(0.022, 0), grainM = new THREE.MeshStandardMaterial({ color: 0xf6f6f2, roughness: 0.8 });
  const grains = [];
  for (let k = 0; k < 160; k++) {
    const r = Math.sqrt(rnd()) * 0.2, a = rnd() * 6.283, g = new THREE.Mesh(grainG, grainM);
    g.position.set(Math.cos(a) * r, 0.02 + (0.2 - r) * 0.45 * rnd(), Math.sin(a) * r); g.rotation.set(rnd() * 3, rnd() * 3, 0); g.castShadow = true;
    sedG.add(g); grains.push([g, r]);
  }
  const sedLab = bench.label(V(0, 0.16, 0.22), { offset: V(0.3, 0.02, 0) });
  const ionG = new THREE.SphereGeometry(0.03, 16, 12);
  const mats = { Ag: new THREE.MeshStandardMaterial({ color: 0xb8bec6, metalness: 0.6, roughness: 0.3 }), Cl: new THREE.MeshStandardMaterial({ color: 0x3fb24a }), Na: new THREE.MeshStandardMaterial({ color: 0x8e5bd6 }) };
  const ions = { Ag: [], Cl: [], Na: [] };
  const spawn = (t, fromBottom) => {
    const m = new THREE.Mesh(ionG, mats[t]); scene.add(m);
    const a = rnd() * 6.283, r = Math.sqrt(rnd()) * (R - 0.07);
    const p = fromBottom ? V((rnd() - 0.5) * 0.2, 0.06, (rnd() - 0.5) * 0.2) : V(Math.cos(a) * r, 0.06 + rnd() * (HW - 0.12), Math.sin(a) * r);
    const o = { m, p, v: V(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize().multiplyScalar(0.06 + 0.06 * rnd()), sink: false };
    m.position.copy(p); ions[t].push(o);
  };
  const remove = (t, toBottom) => {
    const o = ions[t].shift(); if (!o) return;
    if (toBottom) { o.sink = true; sinking.push(o); } else scene.remove(o.m);
  };
  const sinking = [];
  let key = '';
  function sync() {
    const st = flat.state, r = solve(st);
    const k = [st.mode, st.mg, st.nacl, st.eAg, st.eCl, I18N.lang].join('|');
    if (k === key) return;
    const prev = key.split('|'), fresh = key === '' || prev[0] !== st.mode || (st.mode === 'dissolve' && st.mg === 0);
    const oneMore = !fresh && st.mode === 'dissolve' && +prev[1] === st.mg - 1 && String(st.nacl) === prev[2];
    key = k;
    if (fresh) for (const t in ions) { ions[t].forEach(o => scene.remove(o.m)); ions[t] = []; }
    const want = { Ag: nIons(r.a), Cl: nIons(r.b), Na: st.mode === 'dissolve' && st.nacl ? nIons(0.01) : 0 };
    for (const t in want) {
      while (ions[t].length < want[t]) spawn(t, oneMore);
      while (ions[t].length > want[t]) remove(t, !fresh && t !== 'Na');
    }
    // sediment size: dissolve mode in mg (≥ 0.05 visible), mix mode a thin layer
    const solidMg = r.solid * M * 1000;
    const nG = r.solid <= 0 ? 0 : st.mode === 'mix' ? 50 : Math.min(160, Math.round(25 + 22 * solidMg));
    grains.forEach(([g, rr], i) => { g.visible = i < nG; });
    sedLab.text = T(STR.sed); sedLab.show(nG > 0);
  }
  bench.onFrame(dt => {
    sync();
    for (const t in ions) for (const o of ions[t]) {
      o.p.addScaledVector(o.v, dt);
      const rh = Math.hypot(o.p.x, o.p.z), lim = R - 0.06;
      if (rh > lim) { o.p.x *= lim / rh; o.p.z *= lim / rh; const n = V(o.p.x, 0, o.p.z).normalize(); o.v.addScaledVector(n, -2 * o.v.dot(n)); }
      if (o.p.y < 0.06) { o.p.y = 0.06; o.v.y = Math.abs(o.v.y); }
      if (o.p.y > HW - 0.05) { o.p.y = HW - 0.05; o.v.y = -Math.abs(o.v.y); }
      o.m.position.copy(o.p);
    }
    for (let i = sinking.length - 1; i >= 0; i--) {
      const o = sinking[i]; o.p.lerp(V(0, 0.05, 0), Math.min(1, dt * 1.5)); o.m.position.copy(o.p); o.m.scale.multiplyScalar(1 - dt * 0.6);
      if (o.p.y < 0.07) { scene.remove(o.m); sinking.splice(i, 1); }
    }
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ksp3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
