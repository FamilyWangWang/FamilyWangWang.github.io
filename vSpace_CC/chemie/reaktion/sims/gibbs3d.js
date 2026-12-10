/* Reaktionen – Gibbs-Energie / 吉布斯自由能 / Gibbs energy (ES module).
   ΔG = ΔH − T·ΔS with ΔH, ΔS taken as independent of temperature (standard values, 25 °C):
     kalk: CaCO₃(s) → CaO(s) + CO₂(g)            ΔH = +178 kJ/mol,  ΔS = +161 J/(mol·K) → ΔG = 0 at 1106 K
     nh3 : N₂(g) + 3 H₂(g) → 2 NH₃(g)             ΔH = −92 kJ/mol,   ΔS = −199 J/(mol·K) → 462 K
     eis : H₂O(s) → H₂O(l)                        ΔH = +6.01 kJ/mol, ΔS = +22.0 J/(mol·K) → 273 K
     salz: NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)        ΔH = +25.7 kJ/mol, ΔS = +108.7 J/(mol·K) → 236 K
   Temperature 100…1500 K in steps of 5 K. 3D: three columns ΔH, −T·ΔS and ΔG standing on (or hanging from) a zero plane.
   Schematic: ΔG(T) as a straight line, zero crossing, current T.
   apply(cfg) keys: rx, T, reset, locked (any of 'rx', 'T')
   seen: '<rx>:neg' / '<rx>:pos' (sign of ΔG at the current T). Registers window.Sims.gibbs3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T_ = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  rx: L3('Vorgang', '过程', 'Process'), T: L3('Temperatur', '温度', 'Temperature'),
  kalk: L3('Kalk brennen', '煅烧石灰石', 'Burning lime'), nh3: L3('Ammoniak-Synthese', '合成氨', 'Ammonia synthesis'),
  eis: L3('Eis schmilzt', '冰融化', 'Ice melts'), salz: L3('Salz löst sich', '盐溶解', 'Salt dissolves'),
  ro: L3('T = {t} K ({c} °C) · ΔG = ΔH − T·ΔS = {h} − {t} K · {s} kJ/(mol·K) = {g} kJ/mol → {r}', 'T = {t} K（{c} °C）· ΔG = ΔH − T·ΔS = {h} − {t} K · {s} kJ/(mol·K) = {g} kJ/mol → {r}', 'T = {t} K ({c} °C) · ΔG = ΔH − T·ΔS = {h} − {t} K · {s} kJ/(mol·K) = {g} kJ/mol → {r}'),
  neg: L3('läuft freiwillig ab (exergonisch)', '能自发进行（放能）', 'runs by itself (exergonic)'),
  pos: L3('läuft nicht freiwillig ab (endergonisch)', '不能自发进行（吸能）', 'does not run by itself (endergonic)'),
  zero: L3('Gleichgewicht (ΔG = 0)', '平衡（ΔG = 0）', 'equilibrium (ΔG = 0)'),
  axT: L3('T in K', 'T / K', 'T in K'), axG: L3('ΔG in kJ/mol', 'ΔG / (kJ/mol)', 'ΔG in kJ/mol'),
  free: L3('freiwillig', '自发', 'by itself'),
  hint: L3('Ziehen: drehen · orange: ΔH · blau: −T·ΔS · grün/rot: ΔG = Summe der beiden', '拖动：旋转 · 橙色：ΔH · 蓝色：−T·ΔS · 绿/红：ΔG = 两者之和', 'Drag: rotate · orange: ΔH · blue: −T·ΔS · green/red: ΔG = sum of the two'),
  schem: L3('ΔG und Temperatur', 'ΔG 与温度', 'ΔG and temperature')
};
export const RX = {
  kalk: { eq: 'CaCO₃(s) → CaO(s) + CO₂(g)', H: 178, S: 161 },
  nh3: { eq: 'N₂(g) + 3 H₂(g) → 2 NH₃(g)', H: -92, S: -199 },
  eis: { eq: 'H₂O(s) → H₂O(l)', H: 6.01, S: 22.0 },
  salz: { eq: 'NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)', H: 25.7, S: 108.7 }
};
export const dG = (rx, t) => RX[rx].H - t * RX[rx].S / 1000;
const TMIN = 100, TMAX = 1500;
const sg = (x, d = 1) => (x > 0 ? '+' : x < 0 ? '−' : '') + I18N.num(Math.abs(x), d);
const dec = rx => Math.abs(RX[rx].H) < 30 ? 2 : 0;

function makeFlat(init) {
  const st = Object.assign({ rx: 'eis', T: 250, seen: [], locked: [] }, init);
  let api = null, svg, readout, sRx, sT;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sRx = Controls.segmented({ label: () => T_(STR.rx), value: st.rx, options: ['eis', 'salz', 'kalk', 'nh3'].map(k => ({ value: k, label: () => T_(STR[k]) })),
      onChange: v => { if (locked('rx')) { sRx.set(st.rx); return; } st.rx = v; update(); } });
    sT = Controls.slider({ label: () => T_(STR.T), min: TMIN, max: TMAX, step: 5, value: st.T, format: v => `${Math.round(v)} K`,
      onChange: v => { if (locked('T')) return; st.T = Math.round(v); update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sRx.el, sT.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), r = RX[st.rx], X0 = 46, W = 240, Y0 = 18, H = 136;
    const g0 = dG(st.rx, TMIN), g1 = dG(st.rx, TMAX), lo = Math.min(g0, g1, 0), hi = Math.max(g0, g1, 0), pad = (hi - lo) * 0.08;
    const px = t => X0 + W * (t - TMIN) / (TMAX - TMIN), py = g => Y0 + H * (hi + pad - g) / (hi - lo + 2 * pad);
    // region ΔG < 0
    s.el('rect', { x: X0, y: py(0), width: W, height: Y0 + H - py(0), style: 'fill:#3fa35a;fill-opacity:0.10' });
    s.txt(X0 + W - 4, Math.min(Y0 + H - 4, py(0) + 13), T_(STR.free) + ' (ΔG < 0)', 9.5, 'end', '#2d7a42', 700);
    s.el('rect', { x: X0, y: Y0, width: W, height: H, style: 'fill:none;stroke:var(--muted);stroke-width:1.1' });
    s.el('line', { x1: X0, y1: py(0), x2: X0 + W, y2: py(0), style: 'stroke:var(--muted);stroke-width:1' });
    s.txt(X0 - 4, py(0) + 3, '0', 9, 'end', 'var(--muted)', 600);
    [hi, lo].forEach(g => { if (Math.abs(g) > 1e-9 && Math.abs(py(g) - py(0)) > 12) s.txt(X0 - 4, py(g) + 3, sg(g, Math.abs(g) < 10 ? 1 : 0), 9, 'end', 'var(--muted)', 600); });
    for (let t = 300; t <= TMAX; t += 300) { s.el('line', { x1: px(t), y1: Y0 + H, x2: px(t), y2: Y0 + H + 3, style: 'stroke:var(--muted)' }); s.txt(px(t), Y0 + H + 13, String(t), 9, 'middle', 'var(--muted)', 600); }
    s.txt(X0 + W, Y0 + H + 25, T_(STR.axT), 9.5, 'end', 'var(--muted)', 600);
    s.txt(4, 11, T_(STR.axG), 9.5, 'start', 'var(--muted)', 600);
    s.el('line', { x1: px(TMIN), y1: py(g0), x2: px(TMAX), y2: py(g1), style: 'stroke:#d0632c;stroke-width:2' });
    const tz = r.H * 1000 / r.S;
    if (tz > TMIN && tz < TMAX) {
      s.el('line', { x1: px(tz), y1: Y0, x2: px(tz), y2: Y0 + H, style: 'stroke:#d0632c;stroke-dasharray:3 3;stroke-opacity:0.7' });
      s.txt(px(tz) + (tz > 1100 ? -4 : 4), Y0 + 11, `${Math.round(tz)} K`, 9.5, tz > 1100 ? 'end' : 'start', '#b4521f', 700);
    }
    const g = dG(st.rx, st.T);
    s.el('circle', { cx: px(st.T), cy: py(g), r: 5, style: `fill:${g < 0 ? '#3fa35a' : '#c0392b'};stroke:#fff;stroke-width:1.5` });
  }
  function update() {
    const r = RX[st.rx], g = dG(st.rx, st.T), d = dec(st.rx);
    if (g < -1e-9) see(st.rx + ':neg'); else if (g > 1e-9) see(st.rx + ':pos');
    sRx.set(st.rx); sT.set(st.T);
    sRx.el.style.display = locked('rx') ? 'none' : '';
    sT.disable(locked('T'));
    const res = Math.abs(g) < 0.005 ? STR.zero : g < 0 ? STR.neg : STR.pos;
    readout.textContent = T_(STR.ro).replaceAll('{t}', st.T).replace('{c}', st.T - 273).replace('{h}', sg(r.H, d)).replace('{s}', '(' + sg(r.S / 1000, 4) + ')')
      .replace('{g}', sg(g, d || 1)).replace('{r}', T_(res));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('rx' in cfg) st.rx = cfg.rx;
      if ('T' in cfg) st.T = cfg.T;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0, 0.9, 2.2), target: V(0, 0.5, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const Y0 = 0.52, HMAX = 0.42;
  const zero = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.006, 0.42), new THREE.MeshStandardMaterial({ color: 0xe9edf2, transparent: true, opacity: 0.55, depthWrite: false }));
  zero.position.set(0, Y0, 0); scene.add(zero);
  const zl = bench.label(V(-0.66, Y0, 0), { offset: V(-0.04, 0, 0) }); zl.text = '0';
  [-0.6, 0.6].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, Y0, 8), new THREE.MeshStandardMaterial({ color: 0x8a8f96 })); p.position.set(x, Y0 / 2, -0.18); scene.add(p); });
  const cols = [0xe07a2a, 0x3f7fd0, 0x3fa35a].map(c => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1, 0.2), new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 }));
    m.castShadow = true; scene.add(m); return m;
  });
  const xs = [-0.38, 0, 0.38];
  const plus = bench.label(V(-0.19, Y0, 0.12), { offset: V(0, 0, 0) }), eq = bench.label(V(0.19, Y0, 0.12), { offset: V(0, 0, 0) });
  const labs = xs.map(x => bench.label(V(x, Y0, 0), { offset: V(0, 0.05, 0) })), tv = xs.map(() => V(0, 0, 0));
  labs.forEach((l, i) => l.retarget(tv[i]));
  const red = 0xc0392b, green = 0x3fa35a;
  bench.onFrame(() => {
    const st = flat.state, r = RX[st.rx], g = dG(st.rx, st.T), ts = -st.T * r.S / 1000;
    const scale = HMAX / Math.max(Math.abs(r.H), Math.abs(r.S) * TMAX / 1000, Math.abs(dG(st.rx, TMIN)), Math.abs(dG(st.rx, TMAX)));
    const d = dec(st.rx);
    [r.H, ts, g].forEach((v, i) => {
      const h = Math.max(0.002, Math.abs(v) * scale), m = cols[i];
      m.scale.y = h; m.position.set(xs[i], Y0 + (v >= 0 ? h / 2 : -h / 2), 0);
      tv[i].set(xs[i], Y0 + (v >= 0 ? h : 0), 0);
      labs[i].text = ['ΔH', '−T·ΔS', 'ΔG'][i] + ' = ' + sg(v, d || (i ? 1 : 0)); labs[i].show(true);
    });
    cols[2].material.color.setHex(g < 0 ? green : red);
    plus.text = '+'; eq.text = '='; plus.show(true); eq.show(true);
    zl.show(true);
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.gibbs3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
