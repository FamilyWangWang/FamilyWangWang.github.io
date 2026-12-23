/* Reaktionen – Ammoniaksynthese (Haber-Bosch) / 合成氨 / ammonia synthesis (ES module).
   N₂ + 3 H₂ ⇌ 2 NH₃, ΔH = −92 kJ/mol. Equilibrium mole fraction of NH₃ (feed N₂ : H₂ = 1 : 3) from the classic table of
   Larson & Dodge (pressures in atm; shown here as bar – 1 atm = 1.013 bar, the difference is far below the rounding).
   Rate (qualitative): the iron catalyst only works fast enough from about 400 °C on; without a catalyst nitrogen
   practically does not react at these temperatures.
   3D: compressor → reactor (glows with T) → cooler → flask with liquid ammonia; unreacted gas goes back (recycle).
   Gas dots move along the loop; the liquid level rises with yield × speed (visual only) and starts at zero for every new setting.
   apply(cfg) keys: p (bar: 10, 30, 50, 100, 300, 600), T (°C: 200…600), cat (bool), hideY (true | 'row' = only the current temperature row), reset,
   locked (any of 'p', 'T', 'cat')   seen: 'pt:<p>:<T>:<cat 0|1>'; state.yield = equilibrium NH₃ share in % at the current p, T
   Registers window.Sims.haber3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T_ = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  p: L3('Druck', '压强', 'Pressure'), T: L3('Temperatur', '温度', 'Temperature'), cat: L3('Eisen-Katalysator', '铁催化剂', 'Iron catalyst'),
  ro: L3('{p} · {T} · NH₃ im Gleichgewicht: {y} · Geschwindigkeit: {v}', '{p} · {T} · 平衡时 NH₃ 含量：{y} · 速率：{v}', '{p} · {T} · NH₃ at equilibrium: {y} · rate: {v}'),
  v0: L3('praktisch keine Reaktion', '几乎不反应', 'practically no reaction'), v1: L3('sehr langsam', '非常慢', 'very slow'),
  v2: L3('mittel', '中等', 'moderate'), v3: L3('schnell', '快', 'fast'), v4: L3('sehr schnell', '非常快', 'very fast'),
  title: L3('NH₃-Anteil im Gleichgewicht (%)', '平衡时 NH₃ 的含量（%）', 'NH₃ share at equilibrium (%)'),
  pAx: L3('p in bar', 'p / bar', 'p in bar'),
  comp: L3('Verdichter', '压缩机', 'compressor'), reac: L3('Reaktor', '反应器', 'reactor'), cool: L3('Kühler', '冷却器', 'cooler'),
  nh3: L3('flüssiges NH₃', '液氨', 'liquid NH₃'), feed: L3('N₂ + 3 H₂', 'N₂ + 3 H₂', 'N₂ + 3 H₂'), back: L3('Rückführung', '循环', 'recycling'),
  hint: L3('Ziehen: drehen · blaue Punkte: N₂/H₂ · weiße Punkte: NH₃', '拖动：旋转 · 蓝点：N₂/H₂ · 白点：NH₃', 'Drag: rotate · blue dots: N₂/H₂ · white dots: NH₃'),
  schem: L3('Gleichgewichtslage', '平衡位置', 'Position of equilibrium')
};
export const PS = [10, 30, 50, 100, 300, 600], TS = [200, 300, 400, 500, 600];
export const Y = { // mol-% NH₃ at equilibrium
  200: [50.7, 67.6, 74.4, 81.5, 89.9, 95.4],
  300: [14.7, 30.3, 39.4, 52.0, 71.0, 84.2],
  400: [3.9, 10.2, 15.3, 25.1, 47.0, 65.2],
  500: [1.2, 3.5, 5.6, 10.6, 26.4, 42.2],
  600: [0.5, 1.4, 2.3, 4.5, 13.8, 23.1]
};
export const speed = (T, cat) => !cat ? 0 : ({ 200: 0, 300: 1, 400: 2, 500: 3, 600: 4 })[T];
export const yieldOf = (p, T) => Y[T][PS.indexOf(p)];

function makeFlat(init) {
  const st = Object.assign({ p: 100, T: 400, cat: true, hideY: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.p = Controls.slider({ label: () => T_(STR.p), min: 0, max: PS.length - 1, step: 1, value: PS.indexOf(st.p), format: v => `${PS[Math.round(v)]} bar`,
      onChange: v => { if (locked('p')) { ctl.p.set(PS.indexOf(st.p)); return; } st.p = PS[Math.round(v)]; update(); } });
    ctl.T = Controls.slider({ label: () => T_(STR.T), min: 200, max: 600, step: 100, value: st.T, format: v => `${v} °C`,
      onChange: v => { if (locked('T')) { ctl.T.set(st.T); return; } st.T = v; update(); } });
    ctl.cat = Controls.toggle({ label: () => T_(STR.cat), value: st.cat, onChange: v => { if (locked('cat')) { ctl.cat.set(st.cat); return; } st.cat = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.p.el, ctl.T.el, ctl.cat.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    s.txt(150, 16, T_(STR.title), 12, 'middle', 'var(--muted)', 700);
    const X0 = 62, Y0 = 34, CW = 39, RH = 25;
    PS.forEach((p, j) => s.txt(X0 + CW * j + CW / 2, Y0 + 8, String(p), 11, 'middle', 'var(--muted)', 700));
    s.txt(X0 - 6, Y0 + 8, T_(STR.pAx), 10, 'end', 'var(--muted)', 600);
    TS.forEach((T, i) => {
      const y = Y0 + 16 + RH * i;
      s.txt(X0 - 6, y + 16, `${T} °C`, 11, 'end', 'var(--muted)', 700);
      PS.forEach((p, j) => {
        const v = Y[T][j], on = p === st.p && T === st.T, x = X0 + CW * j;
        s.el('rect', { x: x + 1, y: y + 1, width: CW - 2, height: RH - 2, rx: 3, style: `fill:#2f6fae;fill-opacity:${(st.hideY === true || (st.hideY === 'row' && T !== st.T) ? 0.06 : 0.08 + 0.6 * v / 100).toFixed(2)};${on ? 'stroke:#d0632c;stroke-width:2.5' : ''}` });
        const hid = st.hideY === true || (st.hideY === 'row' && T !== st.T);
        s.txt(x + CW / 2, y + 16, hid ? '?' : I18N.num(v, v < 10 ? 1 : 0), 11, 'middle', v > 60 && !hid ? '#fff' : 'var(--text)', on ? 800 : 600);
      });
    });
  }
  function update() {
    ctl.p.set(PS.indexOf(st.p)); ctl.T.set(st.T); ctl.cat.set(st.cat);
    ctl.p.el.style.display = locked('p') ? 'none' : ''; ctl.T.el.style.display = locked('T') ? 'none' : ''; ctl.cat.el.style.display = locked('cat') ? 'none' : '';
    see(`pt:${st.p}:${st.T}:${st.cat ? 1 : 0}`);
    const y = yieldOf(st.p, st.T); st.yield = y;
    readout.textContent = T_(STR.ro).replace('{p}', `${st.p} bar`).replace('{T}', `${st.T} °C`)
      .replace('{y}', st.hideY === true ? '?' : `${I18N.num(y, y < 10 ? 1 : 0)} %`).replace('{v}', T_(STR['v' + speed(st.T, st.cat)]));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['p', 'T', 'cat', 'hideY']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0.1, 1.35, 2.5), target: V(0, 0.42, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa3ab, metalness: 0.55, roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x3b434b, metalness: 0.3, roughness: 0.5 });
  const pipeM = new THREE.MeshStandardMaterial({ color: 0xb7bec5, metalness: 0.5, roughness: 0.35 });
  const mesh = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; scene.add(o); return o; };
  // compressor (left), reactor (middle), cooler (right), flask (front right)
  mesh(new THREE.BoxGeometry(0.32, 0.24, 0.3), dark, -0.82, 0.12, 0);
  mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.34, 24), steel, -0.82, 0.24, 0).rotation.z = Math.PI / 2;
  const reacM = new THREE.MeshStandardMaterial({ color: 0x8d969e, metalness: 0.5, roughness: 0.4, emissive: 0x000000 });
  const reactor = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.86, 32), reacM, -0.12, 0.45, 0);
  mesh(new THREE.SphereGeometry(0.16, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), reacM, -0.12, 0.88, 0);
  const coolerM = new THREE.MeshStandardMaterial({ color: 0x5b8fc7, metalness: 0.3, roughness: 0.4 });
  mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.5, 24), coolerM, 0.55, 0.45, 0);
  for (let k = 0; k < 5; k++) mesh(new THREE.TorusGeometry(0.125, 0.012, 8, 28), steel, 0.55, 0.26 + k * 0.095, 0).rotation.x = Math.PI / 2;
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false });
  mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.3, 28, 1, true), glass, 0.55, 0.15, 0.42);
  const liqM = new THREE.MeshStandardMaterial({ color: 0xdfeefa, transparent: true, opacity: 0.85, roughness: 0.1 });
  const liquid = mesh(new THREE.CylinderGeometry(0.1, 0.1, 1, 28), liqM, 0.55, 0.01, 0.42);
  // gas route: feed → compressor → reactor (top in, bottom out) → cooler → back to the compressor
  const route = [V(-1.15, 0.24, 0), V(-0.66, 0.24, 0), V(-0.4, 0.24, 0), V(-0.4, 0.98, 0), V(-0.12, 0.98, 0), V(-0.12, 0.05, 0),
    V(-0.12, 0.05, 0.25), V(0.3, 0.05, 0.25), V(0.3, 0.72, 0.25), V(0.55, 0.72, 0.25), V(0.55, 0.72, 0), V(0.55, 0.2, 0)];
  const back = [V(0.55, 0.2, 0), V(0.55, 0.2, -0.3), V(-0.82, 0.2, -0.3), V(-0.82, 0.24, -0.15)];
  const tube = (pts, r = 0.022) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], d = b.clone().sub(a), L = d.length(); if (L < 1e-3) continue; const m = mesh(new THREE.CylinderGeometry(r, r, L, 12), pipeM, 0, 0, 0); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); } };
  tube(route.slice(1, 5)); tube(route.slice(6, 11)); tube([V(-0.12, 0.05, 0), V(-0.12, 0.05, 0.25)]); tube(back); tube([V(0.55, 0.2, 0), V(0.55, 0.2, 0.3), V(0.55, 0.32, 0.42)], 0.014);
  tube([V(-1.2, 0.24, 0), V(-0.98, 0.24, 0)]);
  // labels
  const lab = (t, p) => { const l = bench.label(p, { offset: V(0, 0, 0) }); l.text = T_(t); return [l, t]; };
  const labs = [lab(STR.comp, V(-0.82, 0.42, 0)), lab(STR.reac, V(-0.12, 1.12, 0)), lab(STR.cool, V(0.55, 0.86, 0)), lab(STR.nh3, V(0.55, 0.42, 0.5)), lab(STR.feed, V(-1.15, 0.38, 0)), lab(STR.back, V(0.2, 0.27, -0.3))];
  // moving dots
  const dotG = new THREE.SphereGeometry(0.034, 12, 8), gM = new THREE.MeshStandardMaterial({ color: 0x3f6fd6 }), aM = new THREE.MeshStandardMaterial({ color: 0xf4f4f0 });
  const segLen = pts => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1])); return L; };
  const at = (pts, L, s) => { let i = 1; while (i < L.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return pts[i - 1].clone().lerp(pts[i], Math.min(1, Math.max(0, f))); };
  const LR = segLen(route), LB = segLen(back);
  const dots = []; for (let k = 0; k < 36; k++) { const m = new THREE.Mesh(dotG, gM); scene.add(m); dots.push({ m, s: k / 36 * LR[LR.length - 1], back: false }); }
  let level = 0, key = '', cond = '';
  function sync() {
    const st = flat.state, k = [st.T, st.p, st.cat, I18N.lang].join('|');
    if (k === key) return; key = k;
    const c = [st.T, st.p, st.cat].join('|'); if (c !== cond) { cond = c; level = 0; } // new conditions: start with an empty flask
    const h = (st.T - 200) / 400; reacM.emissive.setRGB(0.35 * h, 0.08 * h, 0);
    labs.forEach(([l, t]) => { l.text = T_(t); l.show(true); });
  }
  bench.onFrame(dt => {
    const st = flat.state, sp = speed(st.T, st.cat), y = yieldOf(st.p, st.T) / 100;
    sync();
    const flow = 0.25;
    const conv = sp === 0 ? 0 : y * Math.min(1, sp / 2); // share of dots that leave the reactor as NH3
    dots.forEach((d, i) => {
      // a fixed share of the dots (golden-ratio hash) leaves the reactor as NH3; they drop into the flask,
      // the rest goes back to the compressor
      const isNH3 = !d.back && d.s > LR[4] + 0.25 && ((i * 0.618) % 1) < conv;
      d.s += flow * dt;
      const Ltot = d.back ? LB[LB.length - 1] : LR[LR.length - 1];
      if (d.s >= Ltot) { d.s -= Ltot; d.back = !d.back && !isNH3; }
      d.m.material = isNH3 ? aM : gM;
      d.m.position.copy(d.back ? at(back, LB, d.s) : at(route, LR, d.s));
    });
    level = Math.min(0.26, level + dt * 0.004 * sp * y * 3);
    liquid.scale.y = Math.max(0.002, level); liquid.position.y = 0.01 + level / 2;
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.haber3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
