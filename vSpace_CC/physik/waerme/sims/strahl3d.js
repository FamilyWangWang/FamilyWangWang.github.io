/* Wärmelehre – Planck/Wien, Feuerspritze, Wärmedämmung, Strahlungsbilanz der Erde (ES module).
   mode 'planck': black body at T = 1000 … 10000 K (step 100). B_λ = 2hc²/λ⁵ / (e^(hc/λkT) − 1). Wien λmax = 2.898e6 nm·K / T,
       Stefan–Boltzmann M = σT⁴. 3D: glowing sphere in its (approximate) colour plus a visible-spectrum bar with a λmax marker.
   mode 'feuer': fire syringe, air at 20 °C compressed by r = V1/V2 = 1 … 20 (step 1). Adiabatic (γ = 1.4):
       T2 = T1·r^0.4, p2 = p1·r^1.4; iso: T2 = T1, p2 = p1·r. Model tinder ignites at 300 °C (r ≥ 6 adiabatically).
   mode 'wand': wall of 24 cm brick (λ = 0.5 W/(m·K)) or 20 cm concrete (λ = 2.1) plus d = 0 … 20 cm insulation
       (λ = 0.035), Rsi = 0.13, Rse = 0.04 m²K/W; 20 °C inside, −5 °C outside. U = 1/ΣR, q = U·ΔT. Brick: thinnest d with
       U ≤ 0.28 W/(m²K) is 12 cm (10 cm: 0.285).
   mode 'erde': S = 1361 W/m², albedo a = 0 … 0.6 (step 0.05), one-layer atmosphere with infrared absorptivity
       eps = 0 … 1 (step 0.02). Te = (S(1 − a)/(4σ))^¼, Ts = Te·(2/(2 − eps))^¼. a = 0.3: Te = −18.5 °C; eps = 0.78: Ts ≈ 15 °C.
   apply(cfg) keys: mode, T, r, iso, wall, d, a, eps, hide, reset, locked
   seen: 'p:<T>' · 'f:<r>:<iso 0/1>' · 'w:<wall>:<d>' · 'e:<a>:<eps>'
   Registers window.Sims.strahl3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  T: L3('Temperatur des Körpers (K)', '物体温度（K）', 'Temperature of the body (K)'),
  r: L3('Verdichtung V₁ / V₂', '压缩比 V₁ / V₂', 'Compression V₁ / V₂'),
  iso: L3('langsam verdichten (isotherm)', '缓慢压缩（等温）', 'compress slowly (isothermal)'),
  wall: L3('Wand', '墙体', 'Wall'), wallO: { ziegel: L3('24 cm Ziegel', '24 cm 砖墙', '24 cm brick'), beton: L3('20 cm Beton', '20 cm 混凝土', '20 cm concrete') },
  d: L3('Dicke der Dämmschicht (cm)', '保温层厚度（cm）', 'Thickness of the insulation (cm)'),
  a: L3('Albedo (zurückgestrahlter Anteil)', '反照率（反射比例）', 'Albedo (fraction reflected)'),
  eps: L3('Infrarot-Absorption der Atmosphäre', '大气的红外吸收率', 'Infrared absorption of the atmosphere'),
  roP: L3('T = {T} K · λ_max = 2,898 · 10⁶ nm·K / T = {l} nm ({z}) · abgestrahlt σT⁴ = {M} MW/m²', 'T = {T} K · λ_max = 2.898 · 10⁶ nm·K / T = {l} nm（{z}）· 辐射 σT⁴ = {M} MW/m²', 'T = {T} K · λ_max = 2.898 · 10⁶ nm·K / T = {l} nm ({z}) · radiated σT⁴ = {M} MW/m²'),
  zUV: L3('Ultraviolett', '紫外', 'ultraviolet'), zVis: L3('sichtbar', '可见光', 'visible'), zIR: L3('Infrarot', '红外', 'infrared'),
  roF: L3('{k}: V₁/V₂ = {r} · Temperatur {t} °C · Druck {p} bar · {z}', '{k}：V₁/V₂ = {r} · 温度 {t} °C · 压强 {p} bar · {z}', '{k}: V₁/V₂ = {r} · temperature {t} °C · pressure {p} bar · {z}'),
  kAd: L3('schnell (adiabatisch)', '快速（绝热）', 'fast (adiabatic)'), kIso: L3('langsam (isotherm)', '缓慢（等温）', 'slow (isothermal)'),
  zOn: L3('der Zunder entzündet sich', '火绒被点燃', 'the tinder ignites'), zOff: L3('der Zunder bleibt kalt genug', '火绒温度不够，未点燃', 'the tinder stays cool enough'),
  roW: L3('{w} + {d} cm Dämmung: U = {U} W/(m²·K) · Wärmestrom {q} W/m² · Innenoberfläche {s} °C', '{w} + {d} cm 保温层：U = {U} W/(m²·K) · 热流 {q} W/m² · 内表面 {s} °C', '{w} + {d} cm insulation: U = {U} W/(m²·K) · heat flow {q} W/m² · inner surface {s} °C'),
  roE: L3('Albedo {a} · aufgenommen {in} W/m² · ohne Atmosphäre {te} °C · Absorption {e}: Bodentemperatur {ts} °C', '反照率 {a} · 吸收 {in} W/m² · 无大气时 {te} °C · 吸收率 {e}：地表温度 {ts} °C', 'Albedo {a} · absorbed {in} W/m² · without atmosphere {te} °C · absorption {e}: surface temperature {ts} °C'),
  tP: L3('Spektrum des schwarzen Körpers', '黑体辐射光谱', 'Black-body spectrum'), tF: L3('p-V-Diagramm', 'p-V 图', 'p-V diagram'), tW: L3('Temperaturverlauf durch die Wand', '墙体内的温度分布', 'Temperature through the wall'), tE: L3('Bodentemperatur je nach Absorption', '地表温度随吸收率的变化', 'Surface temperature by absorption'),
  sun: L3('Sonne 5800 K', '太阳 5800 K', 'Sun 5800 K'), vis: L3('sichtbar', '可见光', 'visible'), adi: L3('adiabatisch', '绝热', 'adiabatic'), isoT: L3('isotherm', '等温', 'isothermal'),
  inside: L3('innen 20 °C', '室内 20 °C', 'inside 20 °C'), outside: L3('außen −5 °C', '室外 −5 °C', 'outside −5 °C'), ins: L3('Dämmung', '保温层', 'insulation'), tinder: L3('Zunder', '火绒', 'tinder'),
  body: L3('Glühender Körper', '炽热物体', 'Glowing body'), atm: L3('Atmosphäre', '大气层', 'atmosphere'), sunL: L3('Sonnenlicht 1361 W/m²', '太阳光 1361 W/m²', 'sunlight 1361 W/m²'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
const H = 6.62607e-34, C0 = 2.99792e8, KB = 1.380649e-23, SIG = 5.670374e-8;
export const planck = (lnm, T) => { const l = lnm * 1e-9; return 2 * H * C0 * C0 / l ** 5 / (Math.exp(H * C0 / (l * KB * T)) - 1); };
export const wien = T => 2.898e6 / T;
export function bbColor(T) { const t = T / 100; let r, g, b;
  r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332); g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755); b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  const c = v => Math.max(0, Math.min(255, v)) / 255; return [c(r), c(g), c(b)]; }
export const fire = (r, iso) => iso ? [293.15, r] : [293.15 * Math.pow(r, 0.4), Math.pow(r, 1.4)];
export const WALL = { ziegel: [0.24, 0.5], beton: [0.20, 2.1] };
export function uval(wall, d) { const [t, l] = WALL[wall]; return 1 / (0.13 + t / l + d / 100 / 0.035 + 0.04); }
export const teff = a => Math.pow(1361 * (1 - a) / (4 * SIG), 0.25);
export const tsurf = (a, e) => teff(a) * Math.pow(2 / (2 - e), 0.25);
const sgn = x => (x < -0.05 ? '−' : '') + N(Math.abs(x), 1);

function makeFlat(init) {
  const st = Object.assign({ mode: 'planck', T: 3000, r: 1, iso: false, wall: 'ziegel', d: 0, a: 0.3, eps: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.T = sl('T', 1000, 10000, 100, v => N(v, 0) + ' K');
    ctl.r = sl('r', 1, 20, 1, v => N(v, 0)); ctl.iso = Controls.toggle({ label: () => T(STR.iso), value: st.iso, onChange: guard('iso', v => { st.iso = !!v; }) });
    ctl.wall = seg('wall', ['ziegel', 'beton']); ctl.d = sl('d', 0, 20, 2, v => N(v, 0) + ' cm');
    ctl.a = sl('a', 0, 0.6, 0.05, v => N(v, 2)); ctl.eps = sl('eps', 0, 1, 0.02, v => N(v, 2));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ planck: ['T'], feuer: ['r', 'iso'], wand: ['wall', 'd'], erde: ['a', 'eps'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (M === 'planck') { see(`p:${st.T}`); const l = wien(st.T);
      ro = T(STR.roP).replace('{T}', N(st.T, 0)).replace('{l}', N(l, 0)).replace('{z}', T(l < 380 ? STR.zUV : l <= 780 ? STR.zVis : STR.zIR)).replace('{M}', N(SIG * st.T ** 4 / 1e6, st.T < 3000 ? 2 : 1)); }
    else if (M === 'feuer') { see(`f:${st.r}:${st.iso ? 1 : 0}`); const [t2, p2] = fire(st.r, st.iso);
      ro = T(STR.roF).replace('{k}', T(st.iso ? STR.kIso : STR.kAd)).replace('{r}', N(st.r, 0)).replace('{t}', N(t2 - 273.15, 0)).replace('{p}', N(p2, 1)).replace('{z}', T(t2 - 273.15 >= 300 ? STR.zOn : STR.zOff)); }
    else if (M === 'wand') { see(`w:${st.wall}:${st.d}`); const U = uval(st.wall, st.d);
      ro = T(STR.roW).replace('{w}', T(STR.wallO[st.wall])).replace('{d}', N(st.d, 0)).replace('{U}', N(U, 3)).replace('{q}', N(U * 25, 1)).replace('{s}', N(20 - U * 25 * 0.13, 1)); }
    else { see(`e:${st.a}:${st.eps}`); const te = teff(st.a), ts = tsurf(st.a, st.eps);
      ro = T(STR.roE).replace('{a}', N(st.a, 2)).replace('{in}', N(1361 * (1 - st.a) / 4, 0)).replace('{te}', sgn(te - 273.15)).replace('{e}', N(st.eps, 2)).replace('{ts}', sgn(ts - 273.15)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L'), style: 'fill:none;' + style });
    const title = k => s.txt(170, 13, T(STR[k]), 9.5, 'middle', 'var(--muted)', 600);
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = () => { line(45, 148, 320, 148, 'stroke:var(--muted)'); line(45, 24, 45, 148, 'stroke:var(--muted)'); };
    if (M === 'planck') {
      title('tP'); const X = l => 45 + l / 3000 * 275; axes();
      s.el('rect', { x: X(380), y: 24, width: X(780) - X(380), height: 124, style: 'fill:#f1c40f;fill-opacity:0.12' }); tx((X(380) + X(780)) / 2, 144, T(STR.vis), 7.5);
      [0, 500, 1000, 1500, 2000, 2500, 3000].forEach(l => tx(X(l), 158, N(l, 0), 7)); tx(320, 168, 'λ (nm)', 7.5, 'end');
      if (st.hide) return;
      const mx = Math.max(planck(wien(st.T), st.T), planck(wien(5800), 5800)), Y = b => 148 - b / mx * 112;
      const cur = [], sun = []; for (let l = 50; l <= 3000; l += 10) { cur.push([X(l), Y(planck(l, st.T))]); sun.push([X(l), Y(planck(l, 5800))]); }
      path(sun, 'stroke:#e08a3c;stroke-width:1;stroke-dasharray:3 2'); tx(X(wien(5800)) + 4, Y(planck(wien(5800), 5800)) - 4, T(STR.sun), 7, 'start', '#e08a3c', 600);
      path(cur, 'stroke:#c0392b;stroke-width:2'); const lm = wien(st.T); if (lm <= 3000) line(X(lm), 148, X(lm), Y(planck(lm, st.T)), 'stroke:#c0392b;stroke-dasharray:2 2');
    } else if (M === 'feuer') {
      title('tF'); const X = v => 45 + v * 270, pmax = 70, Y = p => 148 - Math.min(p, pmax) / pmax * 116; axes();
      [0, 0.25, 0.5, 0.75, 1].forEach(v => tx(X(v), 158, N(v, 2), 7)); [0, 20, 40, 60].forEach(p => tx(41, Y(p) + 3, N(p, 0), 7, 'end')); tx(320, 168, 'V / V₁', 7.5, 'end'); tx(49, 30, 'p (bar)', 7.5, 'start');
      const ad = [], is = []; for (let v = 1; v >= 0.049; v -= 0.005) { ad.push([X(v), Y(Math.pow(1 / v, 1.4))]); is.push([X(v), Y(1 / v)]); }
      path(is, 'stroke:#2f6fae;stroke-width:1.2'); path(ad, 'stroke:#c0392b;stroke-width:1.2'); tx(X(0.12), Y(1 / 0.12) - 4, T(STR.isoT), 7.5, 'start', '#2f6fae', 600); tx(X(0.16), Y(Math.pow(1 / 0.16, 1.4)) - 4, T(STR.adi), 7.5, 'start', '#c0392b', 600);
      if (st.hide) return; s.el('circle', { cx: X(1 / st.r), cy: Y(fire(st.r, st.iso)[1]), r: 3.5, style: 'fill:var(--text)' });
    } else if (M === 'wand') {
      title('tW'); const [t1, l1] = WALL[st.wall], d2 = st.d / 100, U = uval(st.wall, st.d), q = U * 25, tot = t1 + 0.2, X = x => 70 + x / tot * 220, Y = t => 148 - (t + 6) / 27 * 116;
      line(45, 148, 320, 148, 'stroke:var(--muted)'); [-5, 0, 10, 20].forEach(t => { tx(41, Y(t) + 3, N(t, 0) + ' °C', 7, 'end'); line(45, Y(t), 320, Y(t), 'stroke:var(--muted);stroke-width:0.3'); });
      s.el('rect', { x: X(0), y: 24, width: X(t1) - X(0), height: 124, style: 'fill:#b5562f;fill-opacity:0.25' }); if (d2 > 0) s.el('rect', { x: X(t1), y: 24, width: X(t1 + d2) - X(t1), height: 124, style: 'fill:#f1c40f;fill-opacity:0.3' });
      tx(52, 160, T(STR.inside), 7, 'start'); tx(318, 160, T(STR.outside), 7, 'end');
      if (st.hide) return;
      const ts = 20 - q * 0.13, t2 = ts - q * t1 / l1, t3 = t2 - q * d2 / 0.035;
      path([[45, Y(20)], [X(0), Y(ts)], [X(t1), Y(t2)], [X(t1 + d2), Y(t3)], [320, Y(-5)]], 'stroke:#c0392b;stroke-width:2');
    } else {
      title('tE'); const X = e => 45 + e * 270, Y = t => 148 - (t + 40) / 80 * 116; axes();
      [0, 0.25, 0.5, 0.75, 1].forEach(e => tx(X(e), 158, N(e, 2), 7)); [-40, -20, 0, 20, 40].forEach(t => tx(41, Y(t) + 3, N(t, 0) + ' °C', 7, 'end'));
      line(45, Y(0), 320, Y(0), 'stroke:var(--muted);stroke-width:0.4'); line(45, Y(15), 320, Y(15), 'stroke:#2f8f5b;stroke-dasharray:3 2;stroke-width:0.8'); tx(318, Y(15) - 3, '15 °C', 7, 'end', '#2f8f5b', 600);
      if (st.hide) return;
      const a = []; for (let e = 0; e <= 1.0001; e += 0.02) a.push([X(e), Y(tsurf(st.a, e) - 273.15)]); path(a, 'stroke:#c0392b;stroke-width:2');
      s.el('circle', { cx: X(st.eps), cy: Y(tsurf(st.a, st.eps) - 273.15), r: 3.5, style: 'fill:var(--text)' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'T', 'r', 'iso', 'wall', 'd', 'a', 'eps'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { planck: [V(0, 1.0, 2.4), V(0, 0.6, 0)], feuer: [V(0.6, 1.0, 1.9), V(0, 0.55, 0)], wand: [V(-0.7, 1.15, 2.1), V(-0.05, 0.5, 0)], erde: [V(0.4, 1.3, 2.7), V(0, 0.8, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.planck[0], target: CAM.planck[1], fov: 38, minDistance: 0.6, maxDistance: 10, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); if (c.material && c.material.map) c.material.map.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xe8f2f8, transparent: true, opacity: 0.22, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false });
  const lb = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const arrow = (from, dir, len, color, r = 0.012) => { const g = new THREE.Group(), m = mat(color); const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len * 0.8, 10), m); sh.position.y = len * 0.4; g.add(sh);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(r * 2.6, len * 0.2, 12), m); tip.position.y = len * 0.9; g.add(tip); g.position.copy(from); g.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); dyn.add(g); };
  const specTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 8; const x = c.getContext('2d');
    for (let i = 0; i < 256; i++) { const h = 270 * (1 - i / 255); x.fillStyle = `hsl(${h},90%,55%)`; x.fillRect(i, 0, 1, 8); } return c; })();
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.T, st.r, st.iso, st.wall, st.d, st.a, st.eps, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false));
    if (M === 'planck') {
      const [r, g, b] = st.hide ? [0.5, 0.5, 0.5] : bbColor(st.T), col = new THREE.Color(r, g, b), bright = st.hide ? 0.2 : Math.min(0.45, (st.T - 800) / 6000);
      const f = st.hide ? 1 : Math.min(1, 0.4 + (st.T - 1000) / 4000), sp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 40, 24), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: (() => { const h = {}; col.getHSL(h); return new THREE.Color().setHSL(h.h, Math.min(1, h.s * 1.6), h.l * 0.85).multiplyScalar(f); })(), emissiveIntensity: 1, roughness: 0.6 })); sp.position.set(0, 0.85, 0); dyn.add(sp); void bright;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.25), mat(0x15181c, { roughness: 0.9 })); back.position.set(0, 0.64, -0.45); dyn.add(back);
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.57, 10), mat(0x555a60, { metalness: 0.5 })); stand.position.set(0, 0.285, 0); dyn.add(stand);
      label(0, V(0, 1.2, 0), T(STR.body));
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.08), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(specTex) })); bar.position.set(0, 0.2, 0.45); dyn.add(bar);
      const lm = wien(st.T); if (!st.hide) { const x = Math.max(-0.66, Math.min(0.66, (lm - 580) / 400 * 1.2)), mk = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.07, 12), mat(0xffffff)); mk.rotation.x = Math.PI; mk.position.set(x, 0.28, 0.45); dyn.add(mk);
        label(1, V(x, 0.32, 0.45), 'λ_max ' + N(lm, 0) + ' nm' + (lm < 380 ? ' ◀' : lm > 780 ? ' ▶' : '')); }
      label(2, V(-0.72, 0.17, 0.45), '380 nm'); label(3, V(0.72, 0.17, 0.45), '780 nm');
    } else if (M === 'feuer') {
      const L0 = 0.8, Lc = L0 / st.r, cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.9, 32, 1, true), glass()); cyl.position.set(0, 0.47, 0); dyn.add(cyl);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 32), mat(0x555a60)); base.position.y = 0.015; dyn.add(base);
      const pY = 0.03 + Lc, pis = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.098, 0.04, 32), mat(0x7f8c8d, { metalness: 0.4 })); pis.position.y = pY + 0.02; dyn.add(pis);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.95, 10), mat(0x7f8c8d, { metalness: 0.4 })); rod.position.y = pY + 0.5; dyn.add(rod);
      const [t2] = fire(st.r, st.iso), hot = Math.min(1, (t2 - 293) / 500), on = !st.hide && t2 - 273.15 >= 300;
      const air = new THREE.Mesh(new THREE.CylinderGeometry(0.097, 0.097, Lc, 32), new THREE.MeshStandardMaterial({ color: st.hide ? 0xcfd6dc : new THREE.Color().setHSL(0.6 - 0.6 * hot, 0.7, 0.55), transparent: true, opacity: 0.35, depthWrite: false })); air.position.y = 0.03 + Lc / 2; dyn.add(air);
      const tin = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshStandardMaterial({ color: on ? 0xff7b00 : 0x6b5a45, emissive: on ? 0xff5500 : 0x000000, emissiveIntensity: on ? 1.2 : 0 })); tin.scale.set(1.6, 0.6, 1.6); tin.position.y = 0.045; dyn.add(tin);
      label(0, V(0.22, 0.06, 0), T(STR.tinder)); if (!st.hide) label(1, V(0.24, 0.03 + Lc / 2, 0), N(t2 - 273.15, 0) + ' °C');
    } else if (M === 'wand') {
      const [t1] = WALL[st.wall], d2 = st.d / 100, S = 1.4, W = 0.9, Hh = 0.9, U = uval(st.wall, st.d), q = U * 25;
      const wl = new THREE.Mesh(new THREE.BoxGeometry(t1 * S, Hh, W), mat(st.wall === 'ziegel' ? 0xb5562f : 0x9aa0a6)); wl.position.set(-t1 * S / 2, Hh / 2 + 0.02, 0); dyn.add(wl);
      if (d2 > 0) { const ins = new THREE.Mesh(new THREE.BoxGeometry(d2 * S, Hh, W), mat(0xf3e9b5)); ins.position.set(d2 * S / 2, Hh / 2 + 0.02, 0); dyn.add(ins); label(2, V(d2 * S / 2, Hh + 0.1, 0), T(STR.ins)); }
      label(0, V(-t1 * S - 0.35, 0.75, 0), T(STR.inside)); label(1, V(d2 * S + 0.35, 0.75, 0), T(STR.outside));
      const snow = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, W), mat(0xffffff)); snow.position.set(d2 * S + 0.3, 0.02, 0); dyn.add(snow);
      if (!st.hide) { const len = Math.min(0.55, 0.08 + q / 40 * 0.5); [-0.25, 0, 0.25].forEach(z => arrow(V(-t1 * S - 0.3, 0.45, z), V(1, 0, 0), len, 0xc0392b, 0.012 + q / 40 * 0.012)); }
    } else {
      const Y0 = 0.8, R = 0.35, a = st.a, ec = new THREE.Color().setRGB(0.25 + 0.7 * a, 0.45 + 0.5 * a, 0.75 + 0.2 * a);
      const e = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 24), mat(ec)); e.position.set(0.2, Y0, 0); dyn.add(e);
      const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.18, 40, 24), new THREE.MeshStandardMaterial({ color: 0x8fb8e8, transparent: true, opacity: 0.05 + 0.3 * st.eps, depthWrite: false })); atm.position.copy(e.position); dyn.add(atm);
      [-0.2, 0, 0.2].forEach(z => [-0.15, 0.15].forEach(y => arrow(V(-1.1, Y0 + y, z), V(1, 0, 0), 0.5, 0xf1c40f, 0.01)));
      label(0, V(-0.85, Y0 + 0.32, 0), T(STR.sunL)); label(1, V(0.2, Y0 + R * 1.18 + 0.08, 0), T(STR.atm));
      if (!st.hide) label(2, V(0.2, Y0 - R - 0.12, 0), sgn(tsurf(st.a, st.eps) - 273.15) + ' °C');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.strahl3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
