/* Reaktionen – Stoßtheorie, heterogene Katalyse, Autokatalyse, kinetische und thermodynamische Kontrolle (ES module).
   mode 'stoss': model collision of an atom C with a molecule A–B (C + A–B → C–A + B). Collision energy E = 0 … 100 kJ/mol
       (step 10), direction phi = 0 … 180° (step 15) measured from the A end of the molecule axis. Model rule: reaction
       if E ≥ Eₐ = 50 kJ/mol and phi ≤ 30°. 3D: the collision is replayed in a loop.
   mode 'kat': CO oxidation on platinum (Langmuir–Hinshelwood): stage 0 … 4 (gas, adsorption, O₂ splits, CO + O react,
       CO₂ leaves). Conversion of CO in the model: X(T) = 1/(1 + e^(−(T − T₅₀)/20 K)), T₅₀ = 250 °C (fresh) or 330 °C (lead
       poisoning: Pb atoms block most active sites). T = 100 … 400 °C (step 25).
   mode 'auto': permanganate + oxalic acid, catalysed by its own product Mn²⁺. Model dx/dt = k(1 − x)(ε + x), k = 0.04 /s,
       ε = 0.01 (no Mn²⁺ added; traces), 0.05 (a little) or 0.2 (a lot of Mn²⁺ added). Closed form:
       x(t) = (e^(k(1+ε)t) − 1)·ε / (1 + ε·e^(k(1+ε)t)). t = 0 … 300 s (step 10).
   mode 'kontrolle': HBr + 1,3-butadiene → 1,2-product (Eₐ 40 kJ/mol) or 1,4-product (Eₐ 42.2 kJ/mol, 4.5 kJ/mol more
       stable); both products 55 kJ/mol below the intermediate's level relative to the 1,2-product. A = 10¹³ /s. First the
       fast forward step sets the ratio k₁ : k₂; then B ⇌ C via the intermediate relaxes to equilibrium (two-state).
       T = −80 … 40 °C (step 20), t = 0 … 10 h (step 0.5).
   apply(cfg) keys: mode, E, phi, stufe, T, gift, mn, t, Tk, th, hide, reset, locked
   seen: 'k:<phi>:<E>' · 'h:<stufe>:<T>:<gift 0/1>' · 'a:<mn>:<t>' · 'x:<Tk>:<th>'
   Registers window.Sims.stoss3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const sg = (x, d) => (x < -0.5 * Math.pow(10, -d) ? '−' : '') + N(Math.abs(x), d);
const STR = {
  E: L3('Stoßenergie (kJ/mol)', '碰撞能量（kJ/mol）', 'Collision energy (kJ/mol)'), phi: L3('Stoßrichtung zur Molekülachse (Grad)', '碰撞方向与分子轴的夹角（度）', 'Direction of the collision to the molecular axis (degrees)'),
  stufe: L3('Schritt des Mechanismus', '机理的步骤', 'Step of the mechanism'), T: L3('Temperatur (°C)', '温度（°C）', 'Temperature (°C)'), gift: L3('Katalysator mit Blei vergiftet', '催化剂被铅毒化', 'Catalyst poisoned with lead'),
  mn: L3('Mn²⁺ zu Beginn zugesetzt', '开始时加入的 Mn²⁺', 'Mn²⁺ added at the start'), mnO: { n: L3('keins', '不加', 'none'), w: L3('wenig', '少量', 'a little'), v: L3('viel', '大量', 'a lot') },
  t: L3('Zeit (s)', '时间（s）', 'Time (s)'), Tk: L3('Temperatur (°C)', '温度（°C）', 'Temperature (°C)'), th: L3('Reaktionszeit (h)', '反应时间（h）', 'Reaction time (h)'),
  roK: L3('Stoßenergie {E} kJ/mol ({e} Eₐ = 50 kJ/mol) · Richtung {p}° ({o}) → {r}', '碰撞能量 {E} kJ/mol（{e} Eₐ = 50 kJ/mol）· 方向 {p}°（{o}）→ {r}', 'collision energy {E} kJ/mol ({e} Eₐ = 50 kJ/mol) · direction {p}° ({o}) → {r}'),
  ge: L3('mindestens', '不低于', 'at least'), lt: L3('unter', '低于', 'below'), oOk: L3('trifft das A-Ende', '击中 A 端', 'hits the A end'), oNo: L3('trifft nicht das A-Ende', '没有击中 A 端', 'misses the A end'),
  rY: L3('wirksamer Stoß: C–A + B entstehen', '有效碰撞：生成 C–A + B', 'effective collision: C–A + B form'), rE: L3('kein Umsatz – zu wenig Energie', '没有反应——能量不够', 'no reaction – too little energy'), rO: L3('kein Umsatz – falsche Orientierung', '没有反应——取向不对', 'no reaction – wrong orientation'),
  st: [L3('CO und O₂ in der Gasphase', '气相中的 CO 和 O₂', 'CO and O₂ in the gas phase'), L3('beide werden am Platin adsorbiert', '两者都被吸附在铂表面', 'both are adsorbed on the platinum'), L3('O₂ spaltet sich in zwei O-Atome', 'O₂ 分裂成两个 O 原子', 'O₂ splits into two O atoms'), L3('CO und O reagieren auf der Oberfläche', 'CO 和 O 在表面反应', 'CO and O react on the surface'), L3('CO₂ löst sich ab (Desorption), der Platz wird frei', 'CO₂ 脱离（脱附），位点空出', 'CO₂ leaves (desorption), the site becomes free')],
  roH: L3('Schritt {s}: {d} · bei {T} °C werden {x} % des CO umgesetzt{g}', '步骤 {s}：{d} · {T} °C 时 {x} % 的 CO 被转化{g}', 'step {s}: {d} · at {T} °C, {x} % of the CO is converted{g}'),
  gH: L3(' (Blei blockiert die meisten aktiven Zentren)', '（铅堵塞了大部分活性位点）', ' (lead blocks most active sites)'),
  roA: L3('nach {t} s: {x} % des Permanganats umgesetzt · Geschwindigkeit {r} % pro Sekunde', '{t} s 后：{x} % 的高锰酸根已反应 · 速率每秒 {r} %', 'after {t} s: {x} % of the permanganate converted · rate {r} % per second'),
  roX: L3('{T} °C, nach {t} h: 1,2-Produkt {b} % · 1,4-Produkt {c} %', '{T} °C，{t} h 后：1,2-产物 {b} % · 1,4-产物 {c} %', '{T} °C, after {t} h: 1,2-product {b} % · 1,4-product {c} %'),
  tK: L3('Wirksamer Stoß?', '有效碰撞？', 'Effective collision?'), tH: L3('Umsatz am Katalysator', '催化剂上的转化率', 'Conversion on the catalyst'), tA: L3('Umsatz und Geschwindigkeit', '转化率与速率', 'Conversion and rate'), tX: L3('Energieprofil', '能量图', 'Energy profile'),
  ok: L3('Bereich der Reaktion', '发生反应的区域', 'region of reaction'), conv: L3('Umsatz', '转化率', 'conversion'), rate: L3('Geschwindigkeit', '速率', 'rate'),
  p12: L3('1,2-Produkt', '1,2-产物', '1,2-product'), p14: L3('1,4-Produkt', '1,4-产物', '1,4-product'), start: L3('Zwischenstufe', '中间体', 'intermediate'),
  pt: L3('Platin', '铂', 'platinum'), pb: L3('Blei', '铅', 'lead'), lila: L3('violett', '紫色', 'violet'), blass: L3('blassviolett', '淡紫色', 'pale violet'), farblos: L3('farblos', '无色', 'colourless'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const reacts = (E, phi) => E >= 50 && phi <= 30;
export const conv = (T, g) => 1 / (1 + Math.exp(-(T - (g ? 330 : 250)) / 20));
const EPS = { n: 0.01, w: 0.05, v: 0.2 }, KA = 0.04;
export function auto(mn, t) { const e = EPS[mn], q = Math.exp(KA * (1 + e) * t); return (q - 1) * e / (1 + e * q); }
export const autoRate = (mn, t) => { const x = auto(mn, t); return KA * (1 - x) * (EPS[mn] + x); };
export function ratio12(Tc, th) {
  const Rg = 8.314, A = 1e13, Tk = Tc + 273.15, E1 = 40000, E2 = 42200, X = 55000, dG = 4500;
  const k1 = A * Math.exp(-E1 / (Rg * Tk)), k2 = A * Math.exp(-E2 / (Rg * Tk)), kBA = A * Math.exp(-(E1 + X) / (Rg * Tk)), kCA = A * Math.exp(-(E2 + X + dG) / (Rg * Tk));
  const f1 = k1 / (k1 + k2), kf = kBA * (1 - f1), kb = kCA * f1, Beq = kb / (kf + kb);
  return Beq + (f1 - Beq) * Math.exp(-(kf + kb) * th * 3600);
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'stoss', E: 60, phi: 0, stufe: 0, T: 250, gift: false, mn: 'n', t: 0, Tk: -80, th: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.E = sl('E', 0, 100, 10, v => N(v, 0)); ctl.phi = sl('phi', 0, 180, 15, v => N(v, 0) + '°');
    ctl.stufe = sl('stufe', 0, 4, 1, v => N(v, 0)); ctl.T = sl('T', 100, 400, 25, v => N(v, 0) + ' °C'); ctl.gift = Controls.toggle({ label: () => T(STR.gift), value: st.gift, onChange: guard('gift', v => { st.gift = !!v; }) });
    ctl.mn = Controls.segmented({ label: () => T(STR.mn), value: st.mn, options: ['n', 'w', 'v'].map(v => ({ value: v, label: () => T(STR.mnO[v]) })), onChange: guard('mn', v => { st.mn = v; }) });
    ctl.t = sl('t', 0, 300, 10, v => N(v, 0) + ' s'); ctl.Tk = sl('Tk', -80, 40, 20, v => sg(v, 0) + ' °C'); ctl.th = sl('th', 0, 10, 0.5, v => N(v, 1) + ' h');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ stoss: ['E', 'phi'], kat: ['stufe', 'T', 'gift'], auto: ['mn', 't'], kontrolle: ['Tk', 'th'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'stoss') { see(`k:${st.phi}:${st.E}`); const ok = reacts(st.E, st.phi);
      ro = T(STR.roK).replace('{E}', N(st.E, 0)).replace('{e}', T(st.E >= 50 ? STR.ge : STR.lt)).replace('{p}', N(st.phi, 0)).replace('{o}', T(st.phi <= 30 ? STR.oOk : STR.oNo)).replace('{r}', T(ok ? STR.rY : st.E < 50 ? STR.rE : STR.rO)); }
    else if (M === 'kat') { see(`h:${st.stufe}:${st.T}:${st.gift ? 1 : 0}`);
      ro = T(STR.roH).replace('{s}', N(st.stufe, 0)).replace('{d}', T(STR.st[st.stufe])).replace('{T}', N(st.T, 0)).replace('{x}', N(conv(st.T, st.gift) * 100, 0)).replace('{g}', st.gift ? T(STR.gH) : ''); }
    else if (M === 'auto') { see(`a:${st.mn}:${st.t}`);
      ro = T(STR.roA).replace('{t}', N(st.t, 0)).replace('{x}', N(auto(st.mn, st.t) * 100, 0)).replace('{r}', N(autoRate(st.mn, st.t) * 100, 2)); }
    else { see(`x:${st.Tk}:${st.th}`); const b = Math.round(ratio12(st.Tk, st.th) * 100);
      ro = T(STR.roX).replace('{T}', sg(st.Tk, 0)).replace('{t}', N(st.th, 1)).replace('{b}', N(b, 0)).replace('{c}', N(100 - b, 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => { if (pts.length > 1) s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style }); };
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const title = k => tx(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const rect = (x, y, w, h, style) => s.el('rect', { x, y, width: w, height: h, style });
    if (M === 'stoss') {
      title('tK'); const X = phi => 50 + phi * 1.4, Y = E => 150 - E * 1.2; line(50, 150, 302, 150, 'stroke:var(--muted);stroke-width:0.6'); line(50, 150, 50, 28, 'stroke:var(--muted);stroke-width:0.6');
      rect(X(0), Y(100), X(30) - X(0), Y(50) - Y(100), 'fill:#2f8f5b;fill-opacity:0.25'); tx(X(30) + 4, Y(75), T(STR.ok), 7.5, 'start', '#2f8f5b', 600);
      [0, 30, 90, 180].forEach(p => tx(X(p), 160, N(p, 0) + '°', 7)); [0, 50, 100].forEach(e => tx(46, Y(e) + 3, N(e, 0), 7, 'end'));
      line(50, Y(50), 302, Y(50), 'stroke:#c0392b;stroke-width:0.7;stroke-dasharray:3 2'); tx(300, Y(50) - 3, 'Eₐ', 7.5, 'end', '#c0392b', 600);
      if (!st.hide) s.el('circle', { cx: X(st.phi), cy: Y(st.E), r: 4, style: 'fill:' + (reacts(st.E, st.phi) ? '#2f8f5b' : '#c0392b') });
    } else if (M === 'kat') {
      title('tH'); const X = T0 => 40 + (T0 - 100) * 0.9, Y = x => 150 - x * 120; line(40, 150, 310, 150, 'stroke:var(--muted);stroke-width:0.6'); line(40, 150, 40, 26, 'stroke:var(--muted);stroke-width:0.6');
      [100, 200, 300, 400].forEach(t => tx(X(t), 160, N(t, 0) + ' °C', 7)); [0, 50, 100].forEach(p => tx(36, Y(p / 100) + 3, N(p, 0) + ' %', 7, 'end'));
      line(40, Y(0.5), 310, Y(0.5), 'stroke:var(--muted);stroke-width:0.5;stroke-dasharray:2 2');
      if (!st.hide) { [false, true].forEach(g => { const a = []; for (let t = 100; t <= 400; t += 2) a.push([X(t), Y(conv(t, g))]); path(a, `stroke:${g ? '#7f8c8d' : '#d0632c'};stroke-width:${g === st.gift ? 2 : 1};${g === st.gift ? '' : 'stroke-dasharray:3 2'}`); });
        s.el('circle', { cx: X(st.T), cy: Y(conv(st.T, st.gift)), r: 3.5, style: 'fill:#c0392b' }); }
    } else if (M === 'auto') {
      title('tA'); const X = t => 40 + t * 0.9, Y = x => 150 - x * 120; line(40, 150, 310, 150, 'stroke:var(--muted);stroke-width:0.6'); line(40, 150, 40, 26, 'stroke:var(--muted);stroke-width:0.6');
      [0, 100, 200, 300].forEach(t => tx(X(t), 160, N(t, 0) + ' s', 7)); [0, 50, 100].forEach(p => tx(36, Y(p / 100) + 3, N(p, 0) + ' %', 7, 'end'));
      if (!st.hide) { const a = [], r = []; let rmax = 0; for (let t = 0; t <= 300; t += 2) rmax = Math.max(rmax, autoRate('v', t));
        for (let t = 0; t <= 300; t += 2) { a.push([X(t), Y(auto(st.mn, t))]); r.push([X(t), Y(autoRate(st.mn, t) / rmax * 0.9)]); }
        path(a, 'stroke:#8e44ad;stroke-width:2'); path(r, 'stroke:#2f8f5b;stroke-width:1.2;stroke-dasharray:4 2');
        tx(305, Y(auto(st.mn, 300)) - 4, T(STR.conv), 7.5, 'end', '#8e44ad', 600); tx(X(150), 40, T(STR.rate) + ' (– –)', 7.5, 'middle', '#2f8f5b', 600);
        line(X(st.t), 26, X(st.t), 150, 'stroke:var(--text);stroke-width:0.6'); s.el('circle', { cx: X(st.t), cy: Y(auto(st.mn, st.t)), r: 3.5, style: 'fill:#c0392b' }); }
    } else {
      title('tX'); const Y = E => 62 - E * 0.85, seg = (x1, x2, y, c) => line(x1, y, x2, y, `stroke:${c};stroke-width:2.4`);
      const hump = (x0, xt, x1, E0, Et, E1, c) => { const a = []; for (let u = 0; u <= 1.0001; u += 0.04) { const x = x0 + (xt - x0) * u; a.push([x, Y(E0 + (Et - E0) * (1 - Math.cos(Math.PI * u)) / 2)]); }
        for (let u = 0; u <= 1.0001; u += 0.04) { const x = xt + (x1 - xt) * u; a.push([x, Y(Et + (E1 - Et) * (1 - Math.cos(Math.PI * u)) / 2)]); } path(a, `stroke:${c};stroke-width:1.4`); };
      seg(150, 190, Y(0), 'var(--text)'); tx(170, Y(0) + 11, T(STR.start), 7.5);
      hump(150, 118, 78, 0, 40, -55, '#2f6fae'); hump(190, 222, 262, 0, 42.2, -59.5, '#d0632c');
      seg(40, 78, Y(-55), '#2f6fae'); seg(262, 300, Y(-59.5), '#d0632c'); tx(59, Y(-55) + 11, T(STR.p12), 7.5, 'middle', '#2f6fae', 600); tx(281, Y(-59.5) + 11, T(STR.p14), 7.5, 'middle', '#d0632c', 600);
      tx(118, Y(40) - 4, 'Eₐ ' + N(40, 0), 7, 'middle', '#2f6fae'); tx(222, Y(42.2) - 4, 'Eₐ ' + N(42.2, 1), 7, 'middle', '#d0632c');
      if (!st.hide) { const b = ratio12(st.Tk, st.th); rect(60, 150, 220 * b, 9, 'fill:#2f6fae'); rect(60 + 220 * b, 150, 220 * (1 - b), 9, 'fill:#d0632c'); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'E', 'phi', 'stufe', 'T', 'gift', 'mn', 't', 'Tk', 'th'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { stoss: [V(0, 0.85, 1.25), V(0, 0.35, 0)], kat: [V(0.5, 0.75, 1.0), V(0, 0.2, 0)], auto: [V(0, 0.6, 1.1), V(0, 0.25, 0)], kontrolle: [V(0, 0.65, 1.1), V(0, 0.3, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.stoss[0], target: CAM.stoss[1], fov: 38, minDistance: 0.5, maxDistance: 8, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.45 }, o));
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const ball = (p, r, color, parent = dyn) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat(color)); m.position.copy(p); parent.add(m); return m; };
  const stick = (a, b, r, color, parent = dyn) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), mat(color)); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); parent.add(m); return m; };
  let mode0 = '', k0 = '', anim = null, clock = 0;
  bench.onFrame(dt => { clock += dt || 0.016; if (anim) anim(clock); });
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.E, st.phi, st.stufe, st.T, st.gift, st.mn, st.t, st.Tk, st.th, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); anim = null;
    if (M === 'stoss') {
      const Y0 = 0.35, c0 = V(0, Y0, 0), dA = 0.09, rA = 0.055, rB = 0.065, rC = 0.05, ph = st.phi * R, dir = V(Math.cos(ph), 0, -Math.sin(ph));
      const grp = new THREE.Group(); dyn.add(grp);
      const A = ball(V(dA, Y0, 0), rA, 0x2f6fae, grp), B = ball(V(-dA, Y0, 0), rB, 0x7f8c8d, grp), bond = stick(V(-dA, Y0, 0), V(dA, Y0, 0), 0.015, 0xbbbbbb, grp), C = ball(c0.clone().add(dir.clone().multiplyScalar(0.7)), rC, 0xd0632c, grp);
      label(0, V(dA, Y0 + 0.08, 0), 'A'); label(1, V(-dA, Y0 + 0.09, 0), 'B'); label(2, c0.clone().add(dir.clone().multiplyScalar(0.7)).add(V(0, 0.07, 0)), 'C');
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.0, 0.5, 40, 1, -30 * R, 60 * R), new THREE.MeshBasicMaterial({ color: 0x2f8f5b, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(0, Y0 - 0.07, 0); dyn.add(ring);
      const touch = (x, r) => { const d = rC + 0.95 * r; return x * Math.cos(ph) + Math.sqrt(Math.max(0, d * d - (x * Math.sin(ph)) ** 2)); }; // where C touches the ball at x
      const hit = c0.clone().add(dir.clone().multiplyScalar(Math.max(touch(dA, rA), touch(-dA, rB))));
      const start = c0.clone().add(dir.clone().multiplyScalar(0.7)), ok = reacts(st.E, st.phi), sp = 0.4 + 0.012 * st.E;
      const flash = ball(c0.clone(), 0.11, 0xffe08a); flash.material.transparent = true; flash.material.opacity = 0; flash.material.emissive = new THREE.Color(0xffc040);
      const newBond = stick(hit, V(dA, Y0, 0), 0.015, 0xbbbbbb, grp), nb0 = newBond.position.clone(); newBond.visible = false; // C–A bond after a reactive collision
      if (st.hide) { C.position.copy(start); return; }
      anim = tt => { const L = start.distanceTo(hit), T1 = L / sp, cyc = T1 * 2 + 0.8, u = tt % cyc; newBond.visible = ok && u >= T1;
        if (u < T1) { C.position.copy(start.clone().lerp(hit, u / T1)); A.position.set(dA, Y0, 0); B.position.set(-dA, Y0, 0); bond.visible = true; flash.material.opacity = 0; }
        else { const v = Math.min(1, (u - T1) / T1);
          if (ok) { const go = dir.clone().multiplyScalar(0.35 * v); C.position.copy(hit.clone().add(go)); A.position.copy(V(dA, Y0, 0).add(go)); newBond.position.copy(nb0).add(go); B.position.copy(V(-dA, Y0, 0).add(dir.clone().multiplyScalar(-0.3 * v))); bond.visible = false; flash.material.opacity = Math.max(0, 0.6 * (1 - v * 3)); }
          else { C.position.copy(hit.clone().lerp(start, v)); A.position.set(dA, Y0, 0); B.position.set(-dA, Y0, 0); bond.visible = true; flash.material.opacity = 0; }  }
        lb[0].retarget(A.position.clone().add(V(0, 0.08, 0))); lb[1].retarget(B.position.clone().add(V(0, 0.09, 0))); lb[2].retarget(C.position.clone().add(V(0, 0.07, 0))); };
      anim(clock);
    } else if (M === 'kat') {
      const Y0 = 0.12, sp = 0.09, sites = [], base = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.08, 0.5), mat(0xd8d2c4)); base.position.y = 0.04; dyn.add(base);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const p = V(-0.36 + i * sp, Y0, -0.18 + j * sp); sites.push(p); }
      const blocked = new Set(st.gift ? [0, 2, 3, 5, 7, 8, 10, 12, 13, 15, 16, 18, 19, 22, 23, 27, 28, 32, 33, 35, 37, 38, 40, 42, 43, 44] : []);
      sites.forEach((p, i) => ball(p, 0.042, 0xc9cdd2).material.metalness = 0.7); label(0, V(0.42, Y0, 0.22), T(STR.pt));
      blocked.forEach(i => ball(sites[i].clone().add(V(0, 0.07, 0)), 0.05, 0x4a4e55)); if (st.gift) label(1, sites[0].clone().add(V(0, 0.13, 0)), T(STR.pb));
      const O = 0xd0312c, Cc = 0x333333, up = 0.075, s1 = sites[21], s2 = sites[26], s3 = sites[31], s4 = sites[36];
      const CO = (p, vert = true) => { const c = ball(p, 0.03, Cc), o = ball(p.clone().add(vert ? V(0, 0.055, 0) : V(0.055, 0, 0)), 0.032, O); stick(c.position, o.position, 0.01, 0xaaaaaa); };
      const st0 = st.stufe;
      if (st0 === 0) { CO(V(-0.12, 0.42, 0.05), false); const a = V(0.12, 0.45, -0.02), b = V(0.18, 0.45, -0.02); ball(a, 0.032, O); ball(b, 0.032, O); stick(a, b, 0.01, 0xaaaaaa); label(2, V(-0.1, 0.5, 0.05), 'CO'); label(3, V(0.15, 0.53, -0.02), 'O₂'); }
      if (st0 === 1) { CO(s1.clone().add(V(0, up, 0))); const a = s2.clone().add(V(0, up - 0.02, 0)), b = s3.clone().add(V(0, up - 0.02, 0)); ball(a, 0.032, O); ball(b, 0.032, O); stick(a, b, 0.01, 0xaaaaaa); label(2, s1.clone().add(V(0, 0.18, 0)), 'CO'); label(3, s2.clone().add(V(0.04, 0.14, 0)), 'O₂'); }
      if (st0 === 2) { CO(s1.clone().add(V(0, up, 0))); ball(s2.clone().add(V(0, up - 0.02, 0)), 0.032, O); ball(s4.clone().add(V(0, up - 0.02, 0)), 0.032, O); label(2, s1.clone().add(V(0, 0.18, 0)), 'CO'); label(3, s2.clone().add(V(0, 0.13, 0)), 'O'); }
      if (st0 === 3) { const c = s1.clone().lerp(s2, 0.5).add(V(0, up + 0.01, 0)); ball(c, 0.03, Cc); const o1 = c.clone().add(V(0, 0.05, 0)), o2 = s2.clone().add(V(0, up - 0.005, 0)); ball(o1, 0.032, O); ball(o2, 0.032, O); stick(c, o1, 0.01, 0xaaaaaa);
        const d = new THREE.Line(new THREE.BufferGeometry().setFromPoints([c, o2]), new THREE.LineDashedMaterial({ color: 0xd0632c, dashSize: 0.01, gapSize: 0.008 })); d.computeLineDistances(); dyn.add(d); ball(s4.clone().add(V(0, up - 0.02, 0)), 0.032, O); label(2, c.clone().add(V(0, 0.12, 0)), 'O···C≡O'); }
      if (st0 === 4) { const c = V(s2.x, 0.42, s2.z), o1 = c.clone().add(V(-0.06, 0, 0)), o2 = c.clone().add(V(0.06, 0, 0)); ball(c, 0.03, Cc); ball(o1, 0.032, O); ball(o2, 0.032, O); stick(o1, o2, 0.01, 0xaaaaaa); ball(s4.clone().add(V(0, up - 0.02, 0)), 0.032, O); label(2, c.clone().add(V(0, 0.08, 0)), 'CO₂'); }
    } else if (M === 'auto') {
      const x = auto(st.mn, st.t), glass = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.42, 40, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); glass.position.y = 0.21; dyn.add(glass);
      const c = st.hide ? new THREE.Color(0.75, 0.6, 0.8) : new THREE.Color(0.38, 0.0, 0.45).lerp(new THREE.Color(0.93, 0.93, 0.95), x * x);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.152, 0.3, 40), new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: 0.9 - 0.55 * (st.hide ? 0.25 : x * x), roughness: 0.1 })); liq.position.y = 0.16; dyn.add(liq);
      label(0, V(0, 0.48, 0), st.hide ? '…' : T(x < 0.5 ? STR.lila : x < 0.95 ? STR.blass : STR.farblos) + ' · ' + N(st.t, 0) + ' s');
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.36, 8), mat(0xd0d0d0, { metalness: 0.6 })); bar.position.set(0.08, 0.28, 0); bar.rotation.z = 0.25; dyn.add(bar);
    } else {
      const b = ratio12(st.Tk, st.th), n = 100, nb = Math.round(b * n), flask = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 20, 0, Math.PI * 2, 0.35, Math.PI - 0.35), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); flask.position.y = 0.22; dyn.add(flask);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 20, 1, true), flask.material); neck.position.y = 0.48; dyn.add(neck);
      for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 0.155 * Math.sqrt((i + 0.5) / n), y = 0.12 + ((i * 7) % 10) * 0.017; const col = st.hide ? 0xaaaaaa : i < nb ? 0x2f6fae : 0xd0632c; ball(V(r * Math.cos(a), y, r * Math.sin(a)), 0.014, col); }
      label(0, V(0, 0.6, 0), sg(st.Tk, 0) + ' °C · ' + N(st.th, 1) + ' h');
      if (!st.hide) { label(1, V(-0.3, 0.2, 0), T(STR.p12) + ' ' + N(nb, 0) + ' %'); label(2, V(0.3, 0.2, 0), T(STR.p14) + ' ' + N(n - nb, 0) + ' %'); }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.stoss3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
