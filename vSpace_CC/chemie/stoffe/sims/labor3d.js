/* Chemie-Labor Kl. 7–10 – Diffusion im Teilchenmodell, Nachweisreaktionen, Massenkonzentration und Verdünnen, alkoholische Gärung.
   mode 'diff': particle model. 100 dye particles start in the left half, 100 water particles in the right half of a box;
       from t = 0 the particles random-walk (seeded, 30 sub-steps per time step), step length kalt 0.08 / warm 0.16.
       mix = share of dye particles in the right half ÷ 50 %.
   mode 'nachweis': samples A (CO₂), B (O₂), C (H₂) are gases, D (water), E (salt solution) liquids.
       Gas tests testG: glimm (glowing splint: O₂ relights), span (burning splint: H₂ pops, CO₂ puts it out, O₂ burns brighter),
       kalk (limewater: CO₂ milky). Liquid tests testL: cuso4 (white anhydrous copper sulfate turns blue with water – also in
       salt solution), agno3 (silver nitrate: white precipitate with chloride).
   mode 'konz': copper sulfate solution, m (g) dissolved, total volume V (mL): β = m / V (g/L), c = m / (159.6 g/mol · V).
   mode 'gaer': 1 L water with 100 g sugar, yeast on/off, temperature T (°C), time t (days). Model: rate factor
       exp(−((T − 32)/10)²) for T ≤ 45 °C, 0 above (yeast dies); fermented sugar 100 (1 − e^(−0.35 · r · t)) g.
       C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂: per 180 g sugar 92 g ethanol and 88 g CO₂ (≈ 1,8 g per litre at room conditions).
   apply(cfg) keys: mode, temp, t, probe, testG, testL, m, V, hefe, T, tag, hide, reset, locked
   seen: 'd:<temp>:<t>' · 'n:<probe>:<test>' · 'k:<m>:<V>' · 'g:<hefe 0|1>:<T>:<tag>'
   Registers window.Sims.labor3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
/* ---------- particle model ---------- */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const BX = 1, BY = 0.5, BZ = 0.35, NP = 100;
function simulate(step) {
  const R = rng(7), P = [];
  for (let i = 0; i < 2 * NP; i++) P.push([i < NP ? -R() * BX : R() * BX, R() * 2 * BY - BY, R() * 2 * BZ - BZ]);
  const out = [P.map(p => p.slice())];
  const refl = (v, m) => v > m ? 2 * m - v : v < -m ? -2 * m - v : v;
  for (let t = 1; t <= 20; t++) {
    for (let k = 0; k < 30; k++) for (const p of P) { let dx = R() - 0.5, dy = R() - 0.5, dz = R() - 0.5; const l = Math.hypot(dx, dy, dz) || 1;
      p[0] = refl(p[0] + dx / l * step, BX); p[1] = refl(p[1] + dy / l * step, BY); p[2] = refl(p[2] + dz / l * step, BZ); }
    out.push(P.map(p => p.slice()));
  }
  return out;
}
const SIMS = { kalt: simulate(0.08), warm: simulate(0.16) };
export const mix = (temp, t) => Math.round(Math.min(1, SIMS[temp][t].slice(0, NP).filter(p => p[0] > 0).length / NP / 0.5) * 100);
/* ---------- detection tests ---------- */
const GAS = { A: 'co2', B: 'o2', C: 'h2' }, LIQ = { D: 'wasser', E: 'salz' };
const RES = {
  glimm: { o2: 'auf', h2: 'aus', co2: 'aus' }, span: { o2: 'hell', h2: 'knall', co2: 'aus' }, kalk: { o2: 'klar', h2: 'klar', co2: 'trueb' },
  cuso4: { wasser: 'blau', salz: 'blau' }, agno3: { wasser: 'klar', salz: 'nieder' } };
export const result = (probe, test) => RES[test][GAS[probe] || LIQ[probe]];
/* ---------- concentration, fermentation ---------- */
export const beta = (m, V) => m / V * 1000;
export const rate = T => T > 45 ? 0 : Math.exp(-(((T - 32) / 10) ** 2));
export const sugar = (hefe, T, t) => hefe ? 100 * (1 - Math.exp(-0.35 * rate(T) * t)) : 0;
const STR = {
  temp: L3('Temperatur', '温度', 'Temperature'), tempO: { kalt: L3('kalt', '冷', 'cold'), warm: L3('warm', '热', 'warm') }, t: L3('Zeit (Schritte)', '时间（步）', 'Time (steps)'),
  probe: L3('Probe', '样品', 'Sample'), probeO: { A: L3('Gas A', '气体 A', 'Gas A'), B: L3('Gas B', '气体 B', 'Gas B'), C: L3('Gas C', '气体 C', 'Gas C'), D: L3('Flüssigkeit D', '液体 D', 'Liquid D'), E: L3('Flüssigkeit E', '液体 E', 'Liquid E') },
  testG: L3('Nachweis für Gase', '气体检验', 'Test for gases'), testL: L3('Nachweis für Flüssigkeiten', '液体检验', 'Test for liquids'),
  testO: { glimm: L3('Glimmspan', '带火星的木条', 'Glowing splint'), span: L3('brennender Span', '燃着的木条', 'Burning splint'), kalk: L3('Kalkwasser', '石灰水', 'Limewater'),
    cuso4: L3('weißes Kupfersulfat', '白色硫酸铜', 'White copper sulfate'), agno3: L3('Silbernitratlösung', '硝酸银溶液', 'Silver nitrate solution') },
  resO: { auf: L3('Der Span glüht auf und entflammt.', '木条复燃。', 'The splint glows brightly and bursts into flame.'), aus: L3('Der Span erlischt.', '木条熄灭。', 'The splint goes out.'),
    hell: L3('Der Span brennt heller weiter.', '木条燃烧得更旺。', 'The splint burns more brightly.'), knall: L3('Ein Knall oder Pfeifen ist zu hören.', '听到爆鸣声或尖啸声。', 'A pop or squeak is heard.'),
    klar: L3('Das Kalkwasser bleibt klar.', '石灰水保持澄清。', 'The limewater stays clear.'), trueb: L3('Das Kalkwasser wird milchig trüb.', '石灰水变浑浊。', 'The limewater turns milky.'),
    blau: L3('Das weiße Pulver färbt sich blau.', '白色粉末变蓝。', 'The white powder turns blue.'), nieder: L3('Ein weißer Niederschlag fällt aus.', '出现白色沉淀。', 'A white precipitate forms.') },
  klarL: L3('Die Lösung bleibt klar.', '溶液保持澄清。', 'The solution stays clear.'),
  m: L3('Kupfersulfat', '硫酸铜', 'Copper sulfate'), V: L3('Volumen der Lösung', '溶液体积', 'Volume of solution'),
  hefe: L3('Hefe zugeben', '加入酵母', 'Add yeast'), T: L3('Temperatur', '温度', 'Temperature'), tag: L3('Zeit', '时间', 'Time'),
  roD: L3('{T}, nach {t} Schritten: {p} % der Farbstoffteilchen sind in der rechten Hälfte – Durchmischung {m} %', '{T}，{t} 步后：{p} % 的染料粒子在右半边——混合程度 {m} %', '{T}, after {t} steps: {p} % of the dye particles are in the right half – mixing {m} %'),
  roN: L3('{p} + {t}: {r}', '{p} + {t}：{r}', '{p} + {t}: {r}'),
  roK: L3('{m} g in {V} mL: β = {m} g : {L} L = {b} g/L · c = {c} mol/L (M = 159,6 g/mol)', '{m} g 溶于 {V} mL：β = {m} g ÷ {L} L = {b} g/L · c = {c} mol/L（M = 159.6 g/mol）', '{m} g in {V} mL: β = {m} g ÷ {L} L = {b} g/L · c = {c} mol/L (M = 159.6 g/mol)'),
  roG: L3('{T} °C, {t} Tage: {z} g Zucker vergoren → {e} g Ethanol und {c} g CO₂ (etwa {v} L Gas)', '{T} °C，{t} 天：{z} g 糖已发酵 → {e} g 乙醇和 {c} g CO₂（约 {v} L 气体）', '{T} °C, {t} days: {z} g of sugar fermented → {e} g ethanol and {c} g CO₂ (about {v} L of gas)'),
  roG0: L3('Ohne Hefe: Die Zuckerlösung bleibt unverändert, es entsteht kein Gas.', '没有酵母：糖溶液保持不变，不产生气体。', 'Without yeast: the sugar solution stays unchanged, no gas forms.'),
  tD: L3('Durchmischung im Lauf der Zeit', '随时间的混合程度', 'Mixing over time'), tN: L3('Nachweisreaktionen', '检验反应', 'Detection tests'), tK: L3('Massenkonzentration β', '质量浓度 β', 'Mass concentration β'), tG: L3('Vergorener Zucker (von 100 g)', '已发酵的糖（共 100 g）', 'Fermented sugar (of 100 g)'),
  tage: L3('Tage', '天', 'days'), farbe: L3('Farbstoff', '染料', 'dye'), wasser: L3('Wasser', '水', 'water'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const isGas = p => p in GAS;

function makeFlat(init) {
  const st = Object.assign({ mode: 'diff', temp: 'kalt', t: 0, probe: 'A', testG: 'glimm', testL: 'cuso4', m: 10, V: 500, hefe: true, T: 20, tag: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.temp = sg('temp', ['kalt', 'warm'], o => T(STR.tempO[o])); ctl.t = sl('t', 0, 20, 1, v => N(v, 0));
    ctl.probe = sg('probe', ['A', 'B', 'C', 'D', 'E'], o => T(STR.probeO[o]));
    ctl.testG = sg('testG', ['glimm', 'span', 'kalk'], o => T(STR.testO[o])); ctl.testL = sg('testL', ['cuso4', 'agno3'], o => T(STR.testO[o]));
    ctl.m = sl('m', 5, 50, 5, v => N(v, 0) + ' g'); ctl.V = sl('V', 250, 1000, 50, v => N(v, 0) + ' mL');
    ctl.hefe = Controls.toggle({ label: () => T(STR.hefe), value: st.hefe, onChange: guard('hefe', v => { st.hefe = !!v; }) });
    ctl.T = sl('T', 5, 60, 5, v => N(v, 0) + ' °C'); ctl.tag = sl('tag', 0, 7, 1, v => N(v, 0) + ' ' + T(STR.tage));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ diff: ['temp', 't'], nachweis: ['probe', isGas(st.probe) ? 'testG' : 'testL'], konz: ['m', 'V'], gaer: ['hefe', 'T', 'tag'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'diff') { see(`d:${st.temp}:${st.t}`); const mx = mix(st.temp, st.t);
      ro = T(STR.roD).replace('{T}', T(STR.tempO[st.temp])).replace('{t}', N(st.t, 0)).replace('{p}', N(Math.round(mx / 2), 0)).replace('{m}', N(mx, 0)); }
    else if (M === 'nachweis') { const tst = isGas(st.probe) ? st.testG : st.testL; see(`n:${st.probe}:${tst}`); const r = result(st.probe, tst);
      ro = T(STR.roN).replace('{p}', T(STR.probeO[st.probe])).replace('{t}', T(STR.testO[tst])).replace('{r}', tst === 'agno3' && r === 'klar' ? T(STR.klarL) : T(STR.resO[r])); }
    else if (M === 'konz') { see(`k:${st.m}:${st.V}`); const b = beta(st.m, st.V), c = st.m / 159.6 / (st.V / 1000);
      ro = T(STR.roK).replace(/\{m\}/g, N(st.m, 0)).replace('{V}', N(st.V, 0)).replace('{L}', N(st.V / 1000, st.V % 100 ? 2 : 1)).replace('{b}', N(Math.round(b), 0)).replace('{c}', N(Math.round(c * 1000) / 1000, 3)); }
    else { see(`g:${st.hefe ? 1 : 0}:${st.T}:${st.tag}`); const z = sugar(st.hefe, st.T, st.tag);
      ro = !st.hefe ? T(STR.roG0) : T(STR.roG).replace('{T}', N(st.T, 0)).replace('{t}', N(st.tag, 0)).replace('{z}', N(Math.round(z), 0)).replace('{e}', N(Math.round(z * 92 / 180), 0)).replace('{c}', N(Math.round(z * 88 / 180), 0)).replace('{v}', N(Math.round(z * 88 / 180 / 1.8 * 10) / 10, 1)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ diff: 'tD', nachweis: 'tN', konz: 'tK', gaer: 'tG' }[M]]), 9.5, 'middle', 'var(--muted)', 600);
    const axes = (X, Y, xt, yt, xl) => { line(50, 145, 312, 145, 'stroke:var(--muted)'); line(50, 145, 50, 28, 'stroke:var(--muted)');
      xt.forEach(v => tx(X(v), 156, N(v, 0), 7)); yt.forEach(v => { tx(46, Y(v) + 3, N(v, 0), 7, 'end'); line(48, Y(v), 52, Y(v), 'stroke:var(--muted)'); }); tx(312, 139, xl, 7.5, 'end'); };
    if (M === 'diff') {
      const X = t => 50 + t * 12.5, Y = m => 145 - m * 1.1; axes(X, Y, [0, 5, 10, 15, 20], [50, 100], 't'); tx(46, 24, '%', 7.5, 'start');
      if (st.hide) { tx(180, 90, '?', 16, 'middle', 'var(--text)', 700); return; }
      ['kalt', 'warm'].forEach(tp => { const pts = []; for (let t = 0; t <= st.t; t++) pts.push(`${X(t)},${Y(mix(tp, t))}`);
        if (tp === st.temp || st.seen.some(x => x.startsWith(`d:${tp}:`))) s.el('polyline', { points: pts.join(' '), style: `fill:none;stroke:${tp === 'kalt' ? '#2f6fae' : '#d0632c'};stroke-width:${tp === st.temp ? 2 : 1}` }); });
      s.el('circle', { cx: X(st.t), cy: Y(mix(st.temp, st.t)), r: 3.5, style: `fill:${st.temp === 'kalt' ? '#2f6fae' : '#d0632c'}` });
    } else if (M === 'nachweis') {
      const rows = [['A', 'B', 'C'], ['glimm', 'span', 'kalk']], cols = [['D', 'E'], ['cuso4', 'agno3']];
      const sym = r => ({ auf: '↑', aus: '✕', hell: '↑', knall: '!', klar: '○', trueb: '●', blau: '■', nieder: '●' })[r];
      rows[1].forEach((t, j) => tx(120 + j * 60, 34, T(STR.testO[t]), 6.5, 'middle', 'var(--text)', 600));
      rows[0].forEach((p, i) => { const y = 52 + i * 18; tx(80, y, T(STR.probeO[p]), 7, 'end', 'var(--text)', 600);
        rows[1].forEach((t, j) => { const sn = st.seen.includes(`n:${p}:${t}`); tx(120 + j * 60, y, sn && !st.hide ? sym(result(p, t)) : '·', 9, 'middle', 'var(--text)', 700); }); });
      cols[1].forEach((t, j) => tx(140 + j * 90, 116, T(STR.testO[t]), 6.5, 'middle', 'var(--text)', 600));
      cols[0].forEach((p, i) => { const y = 134 + i * 18; tx(80, y, T(STR.probeO[p]), 7, 'end', 'var(--text)', 600);
        cols[1].forEach((t, j) => { const sn = st.seen.includes(`n:${p}:${t}`); tx(140 + j * 90, y, sn && !st.hide ? sym(result(p, t)) : '·', 9, 'middle', 'var(--text)', 700); }); });
    } else if (M === 'konz') {
      const X = V => 50 + V / 1000 * 250, Y = b => 145 - b / 200 * 110; axes(X, Y, [250, 500, 750, 1000], [50, 100, 150, 200], 'V in mL'); tx(46, 24, 'β in g/L', 7.5, 'start');
      if (st.hide) { tx(180, 90, '?', 16, 'middle', 'var(--text)', 700); return; }
      const pts = []; for (let V = 250; V <= 1000; V += 10) pts.push(`${X(V)},${Y(beta(st.m, V))}`);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:1.6' }); s.el('circle', { cx: X(st.V), cy: Y(beta(st.m, st.V)), r: 4, style: 'fill:#d0632c' });
      tx(X(st.V) + 6, Y(beta(st.m, st.V)) - 6, `m = ${N(st.m, 0)} g`, 7, 'start', 'var(--text)', 600);
    } else {
      const X = t => 50 + t * 36, Y = z => 145 - z * 1.1; axes(X, Y, [0, 1, 2, 3, 4, 5, 6, 7], [50, 100], T(STR.tage)); tx(46, 24, 'g', 7.5, 'start');
      if (st.hide) { tx(180, 90, '?', 16, 'middle', 'var(--text)', 700); return; }
      const pts = []; for (let t = 0; t <= 7; t += 0.1) pts.push(`${X(t)},${Y(sugar(st.hefe, st.T, t))}`);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f8f5b;stroke-width:1.8' }); s.el('circle', { cx: X(st.tag), cy: Y(sugar(st.hefe, st.T, st.tag)), r: 4, style: 'fill:#d0632c' });
      tx(310, 40, `${N(st.T, 0)} °C`, 8, 'end', 'var(--text)', 600);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'temp', 't', 'probe', 'testG', 'testL', 'm', 'V', 'hefe', 'T', 'tag'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { diff: [V3(0, 0.45, 0.85), V3(0, 0.16, 0)], nachweis: [V3(0, 0.38, 0.95), V3(0, 0.15, 0)], konz: [V3(0, 0.35, 0.65), V3(0, 0.1, 0)], gaer: [V3(0.1, 0.4, 0.75), V3(0, 0.15, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.diff[0], target: CAM.diff[1], fov: 38, minDistance: 0.3, maxDistance: 4, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const tube = (x, liquid, h, col) => { add(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 24, 1, true), glass(), x, 0.15, 0); add(new THREE.SphereGeometry(0.03, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass(), x, 0.04, 0);
    if (liquid) { add(new THREE.CylinderGeometry(0.028, 0.028, h, 24), mat(col, { transparent: true, opacity: 0.75 }), x, 0.04 + h / 2, 0); add(new THREE.SphereGeometry(0.028, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat(col, { transparent: true, opacity: 0.75 }), x, 0.04, 0); } };
  let mode0 = '', k0 = '', flame = null, tFr = 0;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const kk = JSON.stringify([M, st.temp, st.t, st.probe, st.testG, st.testL, st.m, st.V, st.hefe, st.T, st.tag, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); flame = null;
    if (M === 'diff') {
      const s = 0.3, y0 = 0.17;
      const box = add(new THREE.BoxGeometry(2 * BX * s, 2 * BY * s, 2 * BZ * s), glass(), 0, y0, 0); box.add(new THREE.LineSegments(new THREE.EdgesGeometry(box.geometry), new THREE.LineBasicMaterial({ color: 0x5a6670 })));
      if (st.t === 0) add(new THREE.BoxGeometry(0.004, 2 * BY * s, 2 * BZ * s), mat(0x8a96a8, { transparent: true, opacity: 0.6 }), 0, y0, 0);
      const P = SIMS[st.temp][st.hide ? 0 : st.t], gs = new THREE.SphereGeometry(0.009, 10, 8), mD = mat(0x8e3fb8), mW = mat(0x6fb6e8, { transparent: true, opacity: 0.55 });
      P.forEach((p, i) => add(gs, i < NP ? mD : mW, p[0] * s, y0 + p[1] * s, p[2] * s));
      label(0, V3(-0.15, y0 + BY * s + 0.02, 0), T(STR.farbe)); label(1, V3(0.15, y0 + BY * s + 0.02, 0), T(STR.wasser));
    } else if (M === 'nachweis') {
      const gas = isGas(st.probe), tst = gas ? st.testG : st.testL, r = result(st.probe, tst);
      if (gas) {
        tube(-0.08, false); add(new THREE.CylinderGeometry(0.033, 0.033, 0.02, 20), mat(0xb08060), -0.08, 0.27, 0);
        label(0, V3(-0.08, 0.3, 0), T(STR.probeO[st.probe]));
        if (tst === 'kalk') { tube(0.08, true, 0.1, st.hide ? 0xdde8ee : r === 'trueb' ? 0xf2f2f0 : 0xdde8ee);
          const pipe = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V3(-0.08, 0.28, 0), V3(-0.08, 0.32, 0), V3(0.08, 0.32, 0), V3(0.08, 0.08, 0)]), new THREE.LineBasicMaterial({ color: 0x777777 })); dyn.add(pipe);
          if (!st.hide && r === 'trueb') add(new THREE.CylinderGeometry(0.027, 0.027, 0.098, 24), mat(0xffffff, { roughness: 0.9 }), 0.08, 0.09, 0); }
        else { const sp = add(new THREE.CylinderGeometry(0.003, 0.003, 0.16, 8), mat(0xc8a46a), -0.02, 0.24, 0); sp.rotation.z = 0.6;
          const tipCol = st.hide ? 0x6b3a1a : (r === 'auf' || r === 'hell') ? 0xffa020 : r === 'knall' ? 0xffe060 : 0x3a2a20;
          flame = add(new THREE.SphereGeometry(tst === 'span' && !st.hide && r !== 'aus' ? 0.02 : 0.008, 12, 8), new THREE.MeshBasicMaterial({ color: tipCol, transparent: true, opacity: 0.9 }), -0.065, 0.3, 0);
          if (!st.hide && r === 'knall') label(1, V3(-0.04, 0.34, 0), '!'); }
      } else {
        tube(-0.06, true, 0.1, 0xdbe9f5); label(0, V3(-0.06, 0.3, 0), T(STR.probeO[st.probe]));
        if (st.testL === 'cuso4') { add(new THREE.CylinderGeometry(0.06, 0.05, 0.012, 32), mat(0xffffff), 0.1, 0.006, 0);
          add(new THREE.CylinderGeometry(0.04, 0.04, 0.006, 24), mat(st.hide ? 0xf4f4f4 : 0x2f7fd8), 0.1, 0.014, 0); }
        else if (!st.hide && r === 'nieder') add(new THREE.CylinderGeometry(0.027, 0.027, 0.03, 24), mat(0xffffff, { roughness: 0.95 }), -0.06, 0.055, 0);
      }
    } else if (M === 'konz') {
      const r = 0.09, H = 0.22, hl = st.V / 1000 * 0.19, b = beta(st.m, st.V), c = new THREE.Color(0x86c4f4).lerp(new THREE.Color(0x1560cc), Math.sqrt(Math.min(1, b / 200)));
      add(new THREE.CylinderGeometry(r, r, H, 40, 1, true), glass(), 0, H / 2, 0); add(new THREE.CylinderGeometry(r, r, 0.004, 40), glass(), 0, 0.002, 0);
      add(new THREE.CylinderGeometry(r * 0.97, r * 0.97, hl, 40), mat(st.hide ? 0x9fc3e8 : c, { transparent: true, opacity: 0.8 }), 0, 0.004 + hl / 2, 0);
      for (let k = 1; k <= 4; k++) add(new THREE.BoxGeometry(0.02, 0.002, 0.002), mat(0x333333), 0, 0.004 + k * 0.0475, r + 0.001);
      label(0, V3(0, 0.004 + hl + 0.02, r * 0.6), N(st.V, 0) + ' mL'); label(1, V3(r + 0.06, 0.06, 0), N(st.m, 0) + ' g');
    } else {
      const z = st.hide ? 0 : sugar(st.hefe, st.T, st.tag), vol = z * 88 / 180 / 1.8, br = 0.02 + Math.min(0.1, 0.012 * Math.cbrt(vol * 40));
      add(new THREE.SphereGeometry(0.1, 32, 24), glass(), 0, 0.1, 0); add(new THREE.CylinderGeometry(0.025, 0.025, 0.1, 20, 1, true), glass(), 0, 0.23, 0);
      add(new THREE.SphereGeometry(0.095, 32, 24, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), mat(st.hefe ? 0xe8d9a8 : 0xeef4fa, { transparent: true, opacity: 0.7 }), 0, 0.1, 0);
      add(new THREE.SphereGeometry(br, 24, 16), mat(0xd04040, { roughness: 0.4 }), 0, 0.28 + br * 0.9, 0);
      if (st.hefe && !st.hide && z > 1) for (let k = 0; k < 10; k++) add(new THREE.SphereGeometry(0.006, 8, 6), mat(0xffffff, { transparent: true, opacity: 0.7 }), 0.05 * Math.cos(k * 2.4), 0.05 + (k * 0.013) % 0.09, 0.05 * Math.sin(k * 2.4));
      label(0, V3(0.15, 0.1, 0), N(st.T, 0) + ' °C'); if (!st.hide && st.hefe) label(1, V3(0, 0.3 + 2 * br, 0), 'CO₂ ≈ ' + N(Math.round(vol * 10) / 10, 1) + ' L');
    }
  }
  bench.onFrame(dt => { tFr += dt; if (flame) flame.scale.setScalar(1 + 0.15 * Math.sin(tFr * 12)); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.labor3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
