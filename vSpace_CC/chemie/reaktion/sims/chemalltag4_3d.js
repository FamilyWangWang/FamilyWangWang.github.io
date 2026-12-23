/* Chemie im Alltag 4 (Kl. 8–10): Kohlenstoffkreislauf, Salzformeln, Zitronenbatterie, Erdöl.
   mode 'kreis': emissions E 0–15 GtC/a, years t 0–30; about half stays in the air; 1 ppm ≈ 2.13 GtC; c = 420 + E·0.5/2.13·t.
   mode 'salz': cation kat na/mg/al/ca (+1/+2/+3/+2), anion an cl/o/so4/no3 (−1/−2/−2/−1), counts n1, n2 1–3.
   mode 'zitrone': electrode pair paar zncu 0.9 V / mgcu 1.6 V / fecu 0.6 V / cucu 0 V (measured, rounded); n cells in series 1–6.
   mode 'erdoel': crude M 50–200 t; 20 % petrol by distillation, 38 % residue; cracking share c 0–100 % turns 70 % of it into petrol.
   apply(cfg) keys: mode, E, t, kat, an, n1, n2, paar, nz, M, c, hide, reset, locked
   seen: 'kr:<E>:<t>' · 'sz:<kat>:<an>:<n1>:<n2>' · 'zi:<paar>:<nz>' · 'eo:<M>:<c>'
   Registers window.Sims.chemalltag4_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const ppmRate = E => E * 0.5 / 2.13;
const KAT = { na: { z: 1, f: 'Na', s: 'Na⁺', de: 'Natrium', zh: '钠', en: 'sodium', c: 0xb8a0e0 }, mg: { z: 2, f: 'Mg', s: 'Mg²⁺', de: 'Magnesium', zh: '镁', en: 'magnesium', c: 0x9ad870 }, al: { z: 3, f: 'Al', s: 'Al³⁺', de: 'Aluminium', zh: '铝', en: 'aluminium', c: 0xc0c4d0 }, ca: { z: 2, f: 'Ca', s: 'Ca²⁺', de: 'Calcium', zh: '钙', en: 'calcium', c: 0xe8d890 } };
const AN = { cl: { z: 1, f: 'Cl', poly: false, s: 'Cl⁻', de: 'chlorid', zh: '氯化', en: 'chloride', c: 0x60c060 }, o: { z: 2, f: 'O', poly: false, s: 'O²⁻', de: 'oxid', zh: '氧化', en: 'oxide', c: 0xd04040 }, so4: { z: 2, f: 'SO₄', poly: true, s: 'SO₄²⁻', de: 'sulfat', zh: '硫酸', en: 'sulfate', c: 0xe8c040 }, no3: { z: 1, f: 'NO₃', poly: true, s: 'NO₃⁻', de: 'nitrat', zh: '硝酸', en: 'nitrate', c: 0x4a70d0 } };
const SUB = n => n === 1 ? '' : '₀₁₂₃₄₅₆₇₈₉'[n];
export function formel(kat, an, n1, n2) { const A = AN[an]; return KAT[kat].f + SUB(n1) + (A.poly && n2 > 1 ? '(' + A.f + ')' + SUB(n2) : A.f + SUB(n2)); }
const PAAR = { zncu: 0.9, mgcu: 1.6, fecu: 0.6, cucu: 0 };
export const benzin = (M, c) => 0.2 * M + 0.38 * M * c / 100 * 0.7;
const STR = {
  E: L3('CO₂-Ausstoß (als Kohlenstoff)', 'CO₂ 排放（按碳计）', 'CO₂ emissions (as carbon)'), t: L3('Jahre ab heute', '从今天起的年数', 'Years from today'),
  kat: L3('Kation', '阳离子', 'Cation'), an: L3('Anion', '阴离子', 'Anion'), n1: L3('Anzahl Kationen', '阳离子个数', 'Number of cations'), n2: L3('Anzahl Anionen', '阴离子个数', 'Number of anions'),
  paar: L3('Elektroden', '电极', 'Electrodes'), paarO: { zncu: 'Zn | Cu', mgcu: 'Mg | Cu', fecu: 'Fe | Cu', cucu: 'Cu | Cu' }, nz: L3('Zitronen in Reihe', '串联的柠檬数', 'Lemons in series'),
  M: L3('Rohöl', '原油', 'Crude oil'), c: L3('Anteil des Rückstands, der gecrackt wird', '裂化的渣油比例', 'Share of the residue that is cracked'),
  roK: L3('Anstieg {r} ppm pro Jahr · nach {t} Jahren: {c} ppm CO₂', '每年上升 {r} ppm · {t} 年后：{c} ppm CO₂', 'rise {r} ppm per year · after {t} years: {c} ppm CO₂'),
  roS: L3('Ladung: {p} + ({m}) = {q} · {z}', '电荷：{p} + ({m}) = {q} · {z}', 'charge: {p} + ({m}) = {q} · {z}'), neutral: L3('neutral: {f} ({n})', '电中性：{f}（{n}）', 'neutral: {f} ({n})'), nicht: L3('nicht neutral – so gibt es das Salz nicht', '不呈电中性——这种盐不存在', 'not neutral – this salt does not exist'),
  roZ: L3('Spannung {u} V · {l}', '电压 {u} V · {l}', 'voltage {u} V · {l}'), ledAn: L3('die rote LED (2 V) leuchtet schwach', '红色 LED（2 V）微微发光', 'the red LED (2 V) glows faintly'), ledAus: L3('zu wenig für die LED (2 V)', '不足以点亮 LED（2 V）', 'not enough for the LED (2 V)'),
  roE: L3('Benzin {b} t (davon {k} t aus dem Cracken) · Rückstand übrig {r} t', '汽油 {b} t（其中裂化得到 {k} t）· 剩余渣油 {r} t', 'petrol {b} t (of which {k} t from cracking) · residue left {r} t'),
  tK: L3('CO₂ in der Luft', '空气中的 CO₂', 'CO₂ in the air'), tS: L3('Ionen zu einem Salz kombinieren', '把离子组合成盐', 'Combining ions into a salt'), tZ: L3('Zitronenbatterie', '柠檬电池', 'Lemon battery'), tE: L3('Erdöl: Destillation und Cracken', '石油：蒸馏与裂化', 'Crude oil: distillation and cracking'),
  benz: L3('Benzin', '汽油', 'petrol'), rest: L3('Rückstand', '渣油', 'residue'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const nm = (kat, an) => { const l = I18N.lang || 'de'; const K = KAT[kat], A = AN[an]; return l === 'zh' ? A.zh + K.zh : l === 'en' ? K.en + ' ' + A.en : K.de + A.de; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'kreis', E: 10, t: 0, kat: 'na', an: 'cl', n1: 1, n2: 1, paar: 'zncu', nz: 1, M: 100, c: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.E = sl('E', 0, 15, 0.5, v => N(v, 1) + ' Gt'); ctl.t = sl('t', 0, 30, 1, v => N(v, 0));
    ctl.kat = sg('kat', ['na', 'mg', 'al', 'ca'], o => KAT[o].s); ctl.an = sg('an', ['cl', 'o', 'so4', 'no3'], o => AN[o].s);
    ctl.n1 = sl('n1', 1, 3, 1, v => N(v, 0)); ctl.n2 = sl('n2', 1, 3, 1, v => N(v, 0));
    ctl.paar = sg('paar', ['zncu', 'mgcu', 'fecu', 'cucu'], o => STR.paarO[o]); ctl.nz = sl('nz', 1, 6, 1, v => N(v, 0));
    ctl.M = sl('M', 50, 200, 10, v => N(v, 0) + ' t'); ctl.c = sl('c', 0, 100, 10, v => N(v, 0) + ' %');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ kreis: ['E', 't'], salz: ['kat', 'an', 'n1', 'n2'], zitrone: ['paar', 'nz'], erdoel: ['M', 'c'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'kreis') { see(`kr:${st.E}:${st.t}`); ro = T(STR.roK).replace('{r}', N(ppmRate(st.E), 2)).replace('{t}', N(st.t, 0)).replace('{c}', N(420 + ppmRate(st.E) * st.t, 1)); }
    else if (Mo === 'salz') { see(`sz:${st.kat}:${st.an}:${st.n1}:${st.n2}`); const p = st.n1 * KAT[st.kat].z, q = st.n2 * AN[st.an].z; ro = T(STR.roS).replace('{p}', '+' + N(p, 0)).replace('{m}', '−' + N(q, 0)).replace('{q}', p === q ? '0' : (p > q ? '+' : '−') + N(Math.abs(p - q), 0)).replace('{z}', p === q ? T(STR.neutral).replace('{f}', formel(st.kat, st.an, st.n1, st.n2)).replace('{n}', nm(st.kat, st.an)) : T(STR.nicht)); }
    else if (Mo === 'zitrone') { see(`zi:${st.paar}:${st.nz}`); const u = PAAR[st.paar] * st.nz; ro = T(STR.roZ).replace('{u}', N(u, 1)).replace('{l}', T(u >= 2 ? STR.ledAn : STR.ledAus)); }
    else { see(`eo:${st.M}:${st.c}`); const k = 0.38 * st.M * st.c / 100 * 0.7; ro = T(STR.roE).replace('{b}', N(benzin(st.M, st.c), 2)).replace('{k}', N(k, 2)).replace('{r}', N(0.38 * st.M * (1 - st.c / 100), 1)); }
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
    tx(170, 13, T(STR[{ kreis: 'tK', salz: 'tS', zitrone: 'tZ', erdoel: 'tE' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'kreis') {
      const X = t => 40 + t / 30 * 270, Y = c => 145 - (c - 400) / 120 * 115;
      axes([0, 10, 20, 30].map(t => [N(t, 0), X(t)]), [400, 420, 450, 480, 520].map(c => [N(c, 0), Y(c)]), T(STR.t), 'ppm');
      line(40, Y(450), 310, Y(450), 'stroke:#d0632c;stroke-dasharray:3 2');
      if (st.hide) { tx(X(st.t), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(420), X(30), Y(Math.min(520, 420 + ppmRate(st.E) * 30)), 'stroke:#2f6fae;stroke-width:1.8'); mark(X(st.t), Y(420 + ppmRate(st.E) * st.t));
    } else if (Mo === 'salz') {
      const K = KAT[st.kat], A = AN[st.an], hex = c => '#' + c.toString(16).padStart(6, '0');
      for (let i = 0; i < st.n1; i++) { s.el('circle', { cx: 80, cy: 50 + i * 35, r: 13, style: `fill:${hex(K.c)}` }); tx(80, 53 + i * 35, K.s, 8, 'middle', '#111', 700); }
      for (let i = 0; i < st.n2; i++) { s.el('circle', { cx: 160, cy: 50 + i * 35, r: 15, style: `fill:${hex(A.c)}` }); tx(160, 53 + i * 35, A.s, 7.5, 'middle', '#111', 700); }
      const p = st.n1 * K.z, q = st.n2 * A.z;
      if (st.hide) { tx(238, 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      s.el('rect', { x: 215, y: 45, width: 16, height: p * 12, style: 'fill:#d0632c' }); s.el('rect', { x: 245, y: 45, width: 16, height: q * 12, style: 'fill:#2f6fae' });
      tx(223, 40, '+' + N(p, 0), 8, 'middle', 'var(--text)', 600); tx(253, 40, '−' + N(q, 0), 8, 'middle', 'var(--text)', 600);
      if (!st.hide) tx(290, 80, p === q ? '✓' : '✗', 18, 'middle', p === q ? '#3f9a3c' : '#d0632c', 700);
    } else if (Mo === 'zitrone') {
      const X = n => 40 + n / 6 * 270, Y = u => 145 - u / 10 * 115;
      axes([0, 1, 2, 3, 4, 5, 6].map(n => [N(n, 0), X(n)]), [0, 2, 4, 6, 8, 10].map(u => [N(u, 0), Y(u)]), T(STR.nz), 'V');
      line(40, Y(2), 310, Y(2), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(306, Y(2) - 3, 'LED 2 V', 7, 'end', '#d0632c', 600);
      if (st.hide) { tx(X(st.nz), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(0), X(6), Y(6 * PAAR[st.paar]), 'stroke:#2f6fae;stroke-width:1.8'); mark(X(st.nz), Y(PAAR[st.paar] * st.nz));
    } else {
      const b = benzin(st.M, st.c), r = 0.38 * st.M * (1 - st.c / 100), Y = v => 145 - v / 120 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); [0, 40, 80, 120].forEach(v => tx(36, Y(v) + 3, N(v, 0) + ' t', 7, 'end'));
      [[T(STR.benz), b, '#e8c040', 110], [T(STR.rest), r, '#4a3a2a', 230]].forEach(([lab, v, c, x]) => { s.el('rect', { x: x - 25, y: st.hide ? 140 : Y(v), width: 50, height: st.hide ? 5 : 145 - Y(v), style: `fill:${c}` }); tx(x, 158, lab, 7.5, 'middle', 'var(--text)', 600); if (!st.hide) tx(x, Y(v) - 4, N(v, 1) + ' t', 7.5, 'middle', 'var(--text)', 600); });
      line(40, Y(40), 310, Y(40), 'stroke:#d0632c;stroke-dasharray:3 2');
      if (st.hide) tx(170, 80, '?', 16, 'middle', 'var(--text)', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'E', 't', 'kat', 'an', 'n1', 'n2', 'paar', 'nz', 'M', 'c'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { kreis: [V3(0.2, 0.18, 0.36), V3(0, 0.05, 0)], salz: [V3(0.12, 0.14, 0.26), V3(0, 0.04, 0)], zitrone: [V3(0.1, 0.18, 0.34), V3(0, 0.03, 0)], erdoel: [V3(0.24, 0.2, 0.36), V3(0, 0.1, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.kreis[0], target: CAM.kreis[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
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
    const kk = JSON.stringify([Mo, st.E, st.t, st.kat, st.an, st.n1, st.n2, st.paar, st.nz, st.M, st.c, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'kreis') {
      add(new THREE.SphereGeometry(0.06, 32, 20), mat(0x3a7ab8), 0, 0.06, 0);
      for (let i = 0; i < 5; i++) { const a = i * 1.3; add(new THREE.SphereGeometry(0.02, 12, 8), mat(0x3f9a3c), Math.cos(a) * 0.05, 0.06 + Math.sin(a * 1.7) * 0.03, Math.sin(a) * 0.05); }
      const c = st.hide ? 420 : 420 + ppmRate(st.E) * st.t;
      add(new THREE.SphereGeometry(0.075, 32, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x9fd0f0).lerp(new THREE.Color(0xd08040), Math.min(1, (c - 420) / 100)), transparent: true, opacity: 0.18, depthWrite: false }), 0, 0.06, 0);
      add(new THREE.BoxGeometry(0.02, 0.03, 0.02), mat(0x606468), 0.1, 0.015, 0); add(new THREE.SphereGeometry(0.008 + 0.002 * st.E, 12, 8), mat(0x8a8f96, { transparent: true, opacity: 0.6 }), 0.1, 0.045, 0);
      label(0, V3(0.1, 0.07, 0), N(st.E, 1) + ' Gt C');
      if (!st.hide) label(1, V3(0, 0.15, 0), N(c, 1) + ' ppm');
    } else if (Mo === 'salz') {
      const K = KAT[st.kat], A = AN[st.an];
      for (let i = 0; i < st.n1; i++) add(new THREE.SphereGeometry(0.012, 18, 12), mat(K.c), -0.04, 0.02 + i * 0.03, 0);
      for (let i = 0; i < st.n2; i++) add(new THREE.SphereGeometry(0.017, 18, 12), mat(A.c), 0.03, 0.02 + i * 0.035, 0);
      label(0, V3(-0.05, 0.125, 0), N(st.n1, 0) + ' × ' + K.s); label(1, V3(0.04, 0.125, 0), N(st.n2, 0) + ' × ' + A.s);
      if (!st.hide && st.n1 * K.z === st.n2 * A.z) label(2, V3(0.1, 0.05, 0), formel(st.kat, st.an, st.n1, st.n2));
    } else if (Mo === 'zitrone') {
      for (let i = 0; i < st.nz; i++) { const x = -0.12 + i * 0.05; const l = add(new THREE.SphereGeometry(0.02, 20, 14), mat(0xf0d030)); l.scale.set(1.3, 1, 1); l.position.set(x, 0.02, 0); const e1 = PAAR[st.paar] === 0 && st.paar === 'cucu' ? 0xc8743a : { zncu: 0xa8b0b8, mgcu: 0xd8dce0, fecu: 0x707478 }[st.paar]; add(new THREE.BoxGeometry(0.003, 0.03, 0.012), mat(e1, { metalness: 0.7 }), x - 0.01, 0.045, 0); add(new THREE.BoxGeometry(0.003, 0.03, 0.012), mat(0xc8743a, { metalness: 0.7 }), x + 0.01, 0.045, 0); }
      const u = PAAR[st.paar] * st.nz;
      add(new THREE.SphereGeometry(0.008, 14, 10), new THREE.MeshStandardMaterial({ color: 0xd04040, emissive: 0xff2020, emissiveIntensity: !st.hide && u >= 2 ? 1 : 0, transparent: true, opacity: 0.9 }), 0.12, 0.05, 0);
      label(0, V3(-0.12 + (st.nz - 1) * 0.025, 0.08, 0), N(st.nz, 0) + ' × ' + STR.paarO[st.paar]);
      if (!st.hide) label(1, V3(0.12, 0.07, 0), N(u, 1) + ' V');
    } else {
      add(new THREE.CylinderGeometry(0.025, 0.03, 0.2, 24), mat(0xb0b4ba, { metalness: 0.6 }), 0, 0.1, 0);
      [0.04, 0.08, 0.12, 0.16].forEach(y => add(new THREE.CylinderGeometry(0.004, 0.004, 0.04, 10), mat(0x808488, { metalness: 0.6 }), 0.045, y, 0).rotation.z = Math.PI / 2);
      const b = benzin(st.M, st.c), hB = b / 120 * 0.1; if (!st.hide) add(new THREE.CylinderGeometry(0.02, 0.02, hB, 20), mat(0xe8c040, { transparent: true, opacity: 0.85 }), 0.1, hB / 2, 0);
      add(new THREE.CylinderGeometry(0.021, 0.021, 0.1, 20, 1, true), mat(0xd8d8d8, { transparent: true, opacity: 0.25, side: THREE.DoubleSide }), 0.1, 0.05, 0);
      label(0, V3(0, 0.22, 0), N(st.M, 0) + ' t'); if (!st.hide) label(1, V3(0.1, hB + 0.01, 0), N(b, 1) + ' t');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chemalltag4_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
