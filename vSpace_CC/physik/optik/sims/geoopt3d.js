/* Optik – Strahlenoptik in der Natur und Technik: Regenbogen, Glasfaser, Doppelbrechung, Luftspiegelung (ES module).
   mode 'rain': a ray of sunlight (travelling +x) hits a spherical water drop at height b (fraction of the radius, 0 … 1),
       is refracted, reflected ord = 1 (primary) or 2 (secondary) times inside and refracted out. n(red) = 1.331,
       n(violet) = 1.343. θ = angle between the direction in which the observer sees the drop and the antisolar point
       (θ = acos(−e_x), e = exit direction). Primary: θ has a maximum (red 42.4°, violet 40.7°); secondary: a minimum
       (red 50.4°, violet 53.5°). col 'red' | 'violet' | 'both'; bundle: 25 equally spaced rays.
   mode 'fiber': step-index fibre, core n1 = 1.50, cladding cl 'g148' (1.48), 'g146' (1.46) or 'air' (1.00); the ray
       enters from air at α (0 … 60°). Inside: sin β = sin α / n1; guided if cos β ≥ n2/n1 (total reflection). Acceptance
       angle: sin α_max = √(n1² − n2²) (air: every angle). Delay per km relative to the axial ray: n1·L/c·(1/cos β − 1).
       prof 'grin' (graded index, n2 = 1.48 at the edge): sinusoidal path, delay ≈ n1·L/c·Δ²/2·(sin α/NA)², Δ = (n1−n2)/n1.
   mode 'bire': calcite (n_o = 1.658, n_e = 1.486, walk-off 6.2°) of thickness d = 5 … 30 mm on a dot. Two images: o (above
       the dot) and e (shifted by s = d·tan 6.2° in the principal section, direction ψ = crystal rotation 0 … 330°).
       Polariser (pol) with axis φ: I_e = cos²(φ − ψ), I_o = sin²(φ − ψ) (e vibrates in the principal section).
   mode 'mirage': side view of a ray from an eye 1.6 m above flat ground (Earth curvature R = 6371 km included), direction
       a (arcminutes, −20 … 20, negative = downwards). Paraxial ray equation y'' = dn/dy + 1/R (height above the ground).
       cond 'hot' (road at about +15 K: n = n0 − 1.4·10⁻⁵·e^(−y/0.3 m)), 'road' (no gradient), 'cold' (sea with an inversion:
       dn/dy = −4.7·10⁻⁷ /m below 40 m) or 'sea' (no gradient). Object: car at 1000 m, 1.5 m high (road scenes) or ship at
       25 km, 20 m high (sea scenes). The ray ends on the ground, on the object or in the sky.
   apply(cfg) keys: mode, b, ord, col, bundle, cl, alpha, prof, d, psi, pol, phi, cond, a, hide, reset, locked
   seen: rain 'r:<ord>:<col>:<b>' · 'rb:<ord>:<col>' (|b − b*| ≤ 0.015) · 'bun:<ord>'; fiber 'f:<prof>:<cl>:<α>:guided|leak';
         bire 'b:<d>:<ψ>' · 'brot' (ψ ≠ 0) · 'bp:<(φ−ψ) mod 180>' (pol on); mirage 'm:<cond>:<a>:<hit>' · 'skyb:<cond>'
         (a less than 0, sky) · 'inv' (hot, car seen upside down: the hit point rises as a decreases) · 'ship:<cond>'. Registers window.Sims.geoopt3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const STR = {
  b: L3('Einfallshöhe b (Anteil des Tropfenradius)', '入射高度 b（占水滴半径的比例）', 'Height of incidence b (fraction of the drop radius)'),
  ord: L3('Reflexionen im Tropfen', '水滴内的反射次数', 'Reflections in the drop'), ordO: { 1: L3('1 (Hauptbogen)', '1（主虹）', '1 (primary bow)'), 2: L3('2 (Nebenbogen)', '2（副虹）', '2 (secondary bow)') },
  col: L3('Farbe', '颜色', 'Colour'), colO: { red: L3('rot', '红', 'red'), violet: L3('violett', '紫', 'violet'), both: L3('beide', '两者', 'both') },
  bundle: L3('viele parallele Strahlen', '许多平行光线', 'many parallel rays'),
  cl: L3('Mantel', '包层', 'Cladding'), clO: { g148: L3('Glas n = 1,48', '玻璃 n = 1.48', 'glass n = 1.48'), g146: L3('Glas n = 1,46', '玻璃 n = 1.46', 'glass n = 1.46'), air: L3('Luft', '空气', 'air') },
  alpha: L3('Einfallswinkel an der Stirnfläche (Grad)', '端面入射角（度）', 'Angle of incidence at the end face (degrees)'),
  prof: L3('Faser', '光纤', 'Fibre'), profO: { step: L3('Stufenindex', '阶跃折射率', 'step index'), grin: L3('Gradientenindex', '渐变折射率', 'graded index') },
  d: L3('Dicke des Kristalls (mm)', '晶体厚度（mm）', 'Thickness of the crystal (mm)'), psi: L3('Drehung des Kristalls (Grad)', '晶体转角（度）', 'Rotation of the crystal (degrees)'),
  pol: L3('Polarisationsfilter auflegen', '放上偏振片', 'Put on a polarising filter'), phi: L3('Durchlassrichtung des Filters (Grad)', '偏振片透振方向（度）', 'Transmission axis of the filter (degrees)'),
  cond: L3('Szene', '场景', 'Scene'), condO: { hot: L3('Straße, heißer Asphalt', '路面，炎热的沥青', 'road, hot asphalt'), road: L3('Straße, gleich warme Luft', '路面，空气温度均匀', 'road, uniform air'), cold: L3('Meer, kaltes Wasser', '海面，寒冷的海水', 'sea, cold water'), sea: L3('Meer, gleich warme Luft', '海面，空气温度均匀', 'sea, uniform air') },
  a: L3('Blickrichtung (Bogenminuten, negativ = nach unten)', '视线方向（角分，负值 = 向下）', 'Direction of view (arcminutes, negative = downwards)'),
  roRain: L3('Winkel zum Gegenpunkt der Sonne: {t}', '与反日点的夹角：{t}', 'Angle to the antisolar point: {t}'),
  roFib: L3('Akzeptanzwinkel {acc} · {g} · {dt}', '接收角 {acc} · {g} · {dt}', 'Acceptance angle {acc} · {g} · {dt}'),
  all: L3('jeder Winkel', '任意角度', 'any angle'), guided: L3('das Licht bleibt im Kern', '光留在纤芯中', 'the light stays in the core'), leak: L3('das Licht tritt in den Mantel aus und wird von der Schutzhülle geschluckt', '光进入包层，被保护层吸收', 'the light passes into the cladding and is absorbed by the protective coating'),
  dt: L3('Verspätung gegenüber dem Achsenstrahl: {x} ns pro km', '相对轴向光线的延迟：每 km {x} ns', 'Delay relative to the axial ray: {x} ns per km'),
  roBire: L3('Abstand der beiden Bilder {s} mm', '两个像相距 {s} mm', 'Distance between the two images {s} mm'), roPol: L3(' · Helligkeit: ordentliches Bild {o} %, außerordentliches Bild {e} %', ' · 亮度：寻常像 {o} %，非常像 {e} %', ' · brightness: ordinary image {o} %, extraordinary image {e} %'),
  roMir: L3('{w} · der Lichtweg endet {h}', '{w} · 光路终点：{h}', '{w} · the light path ends {h}'),
  down: L3('{x}′ unter der Waagerechten', '水平线下方 {x}′', '{x}′ below the horizontal'), up: L3('{x}′ über der Waagerechten', '水平线上方 {x}′', '{x}′ above the horizontal'), level: L3('waagerecht', '水平', 'horizontal'),
  hRoad: L3('auf der Straße, {x} m entfernt', '在 {x} m 远的路面上', 'on the road, {x} m away'), hSea: L3('auf dem Meer, {x} km entfernt', '在 {x} km 远的海面上', 'on the sea, {x} km away'),
  hSky: L3('am Himmel', '在天空', 'in the sky'), hCar: L3('am Auto ({x} m)', '在汽车上（{x} m）', 'at the car ({x} m)'), hShip: L3('am Schiff ({x} km)', '在船上（{x} km）', 'at the ship ({x} km)'),
  sun: L3('Sonnenlicht', '阳光', 'sunlight'), obs: L3('zum Beobachter', '射向观察者', 'to the observer'), drop: L3('Wassertropfen', '水滴', 'water drop'),
  core: L3('Kern n = 1,50', '纤芯 n = 1.50', 'core n = 1.50'), laser: L3('Laser', '激光器', 'laser'),
  oImg: L3('o', 'o', 'o'), eImg: L3('e', 'e', 'e'), crystal: L3('Kalkspat', '方解石', 'calcite'), filt: L3('Filter', '偏振片', 'filter'),
  eye: L3('Auge (1,6 m)', '眼睛（1.6 m）', 'eye (1.6 m)'), car: L3('Auto', '汽车', 'car'), ship: L3('Schiff', '船', 'ship'),
  tRain: L3('Winkel zum Gegenpunkt der Sonne in Abhängigkeit von b', '与反日点的夹角随 b 的变化', 'Angle to the antisolar point as a function of b'),
  tFib: L3('Ankunft der Lichtpulse nach 1 km', '1 km 后光脉冲到达', 'Arrival of the light pulses after 1 km'), axial: L3('Achsenstrahl', '轴向光线', 'axial ray'), thisRay: L3('dieser Strahl', '此光线', 'this ray'), lost: L3('verloren', '丢失', 'lost'),
  tBire: L3('Draufsicht: Bilder und Schwingungsrichtungen', '俯视：像与振动方向', 'Top view: images and directions of vibration'),
  tMir: L3('Was das Auge sieht (Blickrichtung in Bogenminuten)', '眼睛看到的景象（视线方向，角分）', 'What the eye sees (direction of view in arcminutes)'),
  sky: L3('Himmel', '天空', 'sky'), ground: L3('Boden', '地面', 'ground'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · nicht maßstäblich', '拖动：旋转视角 · 滚轮：缩放 · 未按比例', 'Drag: rotate · scroll: zoom · not to scale'),
  hintM: L3('Ziehen: drehen · Scrollen: zoomen · Höhen stark überhöht', '拖动：旋转视角 · 滚轮：缩放 · 高度大幅放大', 'Drag: rotate · scroll: zoom · heights strongly exaggerated'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
export const NW = { red: 1.331, violet: 1.343 };
function refract(d, n, eta) {   // d, n unit (n against d), eta = n1/n2; null on total reflection
  const c = -(d[0] * n[0] + d[1] * n[1]), k = 1 - eta * eta * (1 - c * c);
  if (k < 0) return null; const f = eta * c - Math.sqrt(k); return [eta * d[0] + f * n[0], eta * d[1] + f * n[1]];
}
export function dropRay(b, n, ord) {   // unit drop; returns { pts, exit, theta }
  let p = [-Math.sqrt(1 - b * b), b], d = [1, 0]; const pts = [[-3, b], p.slice()];
  d = refract(d, p, 1 / n);
  for (let k = 0; k <= ord; k++) {
    const t = -2 * (p[0] * d[0] + p[1] * d[1]); p = [p[0] + t * d[0], p[1] + t * d[1]]; pts.push(p.slice());
    if (k < ord) { const dn = d[0] * p[0] + d[1] * p[1]; d = [d[0] - 2 * dn * p[0], d[1] - 2 * dn * p[1]]; }
  }
  const e = refract(d, [-p[0], -p[1]], n); pts.push([p[0] + 3 * e[0], p[1] + 3 * e[1]]);
  return { pts, exit: e, theta: Math.acos(-e[0]) / R };
}
export function bowB(n, ord) {   // b of the extremum
  let best = 0, bv = ord === 1 ? -1 : 1e9;
  for (let b = 0.001; b < 1; b += 0.001) { const t = dropRay(b, n, ord).theta; if (ord === 1 ? t > bv : t < bv) { bv = t; best = b; } }
  return { b: best, theta: bv };
}
const N1 = 1.5, CLN = { g148: 1.48, g146: 1.46, air: 1.0 }, NSC = 5000;   // ns per km for n = 1.5
export const fibNA = cl => Math.sqrt(Math.max(0, N1 * N1 - CLN[cl] ** 2));
export function fiber(prof, cl, alpha) {
  const c2 = prof === 'grin' ? 'g148' : cl, NA = fibNA(c2), s = Math.sin(alpha * R), beta = Math.asin(s / N1);
  const acc = NA >= 1 ? 90 : Math.asin(NA) / R, guided = NA >= 1 || s <= NA + 1e-9;
  let dt; if (prof === 'grin') { const D = (N1 - 1.48) / N1; dt = NSC * D * D / 2 * (s / NA) ** 2; } else dt = NSC * (1 / Math.cos(beta) - 1);
  return { acc, guided, dt, beta, NA };
}
export const WALK = 6.2, bireS = d => d * Math.tan(WALK * R);
export function bireI(psi, phi) { const c = Math.cos((phi - psi) * R) ** 2; return { e: c, o: 1 - c }; }
const RE = 6371000, H0 = 1.6;
const CAR = { x: 1000, w: 4.5, h: 1.5, k: 'car' }, SHIP = { x: 25000, w: 60, h: 20, k: 'ship' };
export const MOBJ = { hot: CAR, road: CAR, cold: SHIP, sea: SHIP };
export const MXMAX = { hot: 1500, road: 1500, cold: 40000, sea: 40000 };
export const MIR = { A: 1.4e-5, H: 0.3, G: 4.7e-7, top: 40 };
const dndy = (cond, y) => cond === 'hot' ? MIR.A / MIR.H * Math.exp(-Math.max(y, 0) / MIR.H) : cond === 'cold' ? (y < MIR.top ? -MIR.G : 0) : 0;
export function mirRay(cond, a) {   // a in arcminutes; y measured from the local ground (curvature added as +1/RE)
  const o = MOBJ[cond], xm = MXMAX[cond], dx = cond === 'cold' ? 10 : 0.5; let x = 0, y = H0, s = a / 60 * R; const pts = [[0, H0]];
  let hit = 'sky', hx = xm, hy = 0, up = false, ymin = H0, k = 0;
  while (x < xm) {
    const acc = dndy(cond, y) + 1 / RE; s += acc * dx; y += s * dx; x += dx; k++; ymin = Math.min(ymin, y);
    if (k % (cond === 'cold' ? 20 : 8) === 0) pts.push([x, y]);
    if (x >= o.x && x <= o.x + o.w && y >= 0 && y <= o.h) { hit = o.k; hx = x; hy = y; up = ymin < y - 1e-9 && s > 0; break; }
    if (y <= 0) { hit = 'ground'; hx = x; y = 0; break; }
    if (y > 200) { break; }
  }
  pts.push([x, y]); return { pts, hit, hx, hy, up };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'rain', b: 0.5, ord: 1, col: 'red', bundle: false, cl: 'g148', alpha: 10, prof: 'step', d: 10, psi: 0, pol: false, phi: 0, cond: 'hot', a: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab, num) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = num ? +v : v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(v / step) * step; st[k] = Math.round(st[k] * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.ord = seg('ord', [1, 2], v => T(STR.ordO[v]), true); ctl.col = seg('col', ['red', 'violet', 'both'], v => T(STR.colO[v])); ctl.b = sl('b', 0, 0.99, 0.01, v => N(v, 2)); ctl.bundle = tg('bundle');
    ctl.prof = seg('prof', ['step', 'grin'], v => T(STR.profO[v])); ctl.cl = seg('cl', ['g148', 'g146', 'air'], v => T(STR.clO[v])); ctl.alpha = sl('alpha', 0, 60, 1, v => N(v, 0) + '°');
    ctl.d = sl('d', 5, 30, 5, v => N(v, 0)); ctl.psi = sl('psi', 0, 330, 30, v => N(v, 0) + '°'); ctl.pol = tg('pol'); ctl.phi = sl('phi', 0, 180, 15, v => N(v, 0) + '°');
    ctl.cond = seg('cond', ['hot', 'road', 'cold', 'sea'], v => T(STR.condO[v])); ctl.a = sl('a', -20, 20, 1, v => (v > 0 ? '+' : v < 0 ? '−' : '') + N(Math.abs(v), 0) + '′');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ rain: ['ord', 'col', 'b', 'bundle'], fiber: st.prof === 'grin' ? ['prof', 'alpha'] : ['prof', 'cl', 'alpha'], bire: st.pol ? ['d', 'psi', 'pol', 'phi'] : ['d', 'psi', 'pol'], mirage: ['cond', 'a'] })[st.mode];
  function update() {
    const M = st.mode, vis = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = vis.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'rain') {
      see(`r:${st.ord}:${st.col}:${st.b}`); if (st.bundle) see('bun:' + st.ord);
      if (st.col !== 'both' && Math.abs(st.b - bowB(NW[st.col], st.ord).b) <= 0.015) see(`rb:${st.ord}:${st.col}`);
      const cols = st.col === 'both' ? ['red', 'violet'] : [st.col];
      ro = T(STR.roRain).replace('{t}', cols.map(c => N(dropRay(st.b, NW[c], st.ord).theta, 1) + '° (' + T(STR.colO[c]) + ')').join(', '));
    } else if (M === 'fiber') {
      const f = fiber(st.prof, st.cl, st.alpha); see(`f:${st.prof}:${st.prof === 'grin' ? 'g148' : st.cl}:${st.alpha}:${f.guided ? 'guided' : 'leak'}`);
      ro = T(STR.roFib).replace('{acc}', f.acc >= 90 ? T(STR.all) : N(f.acc, 1) + '°').replace('{g}', T(f.guided ? STR.guided : STR.leak)).replace(' · {dt}', f.guided ? ' · ' + T(STR.dt).replace('{x}', N(f.dt, f.dt < 10 ? 2 : 0)) : '');
    } else if (M === 'bire') {
      see(`b:${st.d}:${st.psi}`); if (st.psi !== 0) see('brot');
      ro = T(STR.roBire).replace('{s}', N(bireS(st.d), 1));
      if (st.pol) { const rel = ((st.phi - st.psi) % 180 + 180) % 180; see('bp:' + rel); const I = bireI(st.psi, st.phi); ro += T(STR.roPol).replace('{o}', N(I.o * 100, 0)).replace('{e}', N(I.e * 100, 0)); }
    } else {
      const r = mirRay(st.cond, st.a); see(`m:${st.cond}:${st.a}:${r.hit}`);
      if (st.a < 0 && r.hit === 'sky') see('skyb:' + st.cond); if (r.hit === 'car' && st.cond === 'hot') { const r2 = mirRay(st.cond, st.a + 1); if (r2.hit === 'car' && r2.hy < r.hy) see('inv'); } if (r.hit === 'ship') see('ship:' + st.cond);
      const w = st.a === 0 ? T(STR.level) : T(st.a < 0 ? STR.down : STR.up).replace('{x}', N(Math.abs(st.a), 0));
      const km = st.cond === 'cold' || st.cond === 'sea';
      const h = r.hit === 'sky' ? T(STR.hSky) : r.hit === 'ground' ? T(km ? STR.hSea : STR.hRoad).replace('{x}', km ? N(r.hx / 1000, 1) : N(Math.round(r.hx / 10) * 10, 0)) : r.hit === 'car' ? T(STR.hCar).replace('{x}', N(MOBJ.hot.x, 0)) : T(STR.hShip).replace('{x}', N(MOBJ.cold.x / 1000, 0));
      ro = T(STR.roMir).replace('{w}', w).replace('{h}', h);
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    if (M === 'rain') {
      s.txt(170, 13, T(STR.tRain), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 46, y0 = 24, W = 270, H = 120, t0 = st.ord === 1 ? 0 : 40, t1 = st.ord === 1 ? 50 : 90, X = b => x0 + b * W, Y = t => y0 + H - (t - t0) / (t1 - t0) * H;
      line(x0, y0, x0, y0 + H, 'stroke:var(--muted)'); line(x0, y0 + H, x0 + W, y0 + H, 'stroke:var(--muted)');
      for (let t = t0; t <= t1; t += 10) { s.txt(x0 - 4, Y(t) + 3, N(t, 0) + '°', 7.5, 'end', 'var(--muted)', 500); line(x0, Y(t), x0 + W, Y(t), 'stroke:var(--muted);stroke-opacity:0.18'); }
      [0, 0.5, 1].forEach(b => s.txt(X(b), y0 + H + 10, N(b, 1), 7.5, 'middle', 'var(--muted)', 500)); s.txt(x0 + W, y0 + H + 20, 'b', 8, 'end', 'var(--muted)', 600);
      const cols = st.col === 'both' ? ['red', 'violet'] : [st.col], CC = { red: '#d03a2a', violet: '#7b3fe0' };
      if (!st.hide) cols.forEach(c => {
        let d = ''; for (let b = 0.01; b < 0.995; b += 0.01) { const t = dropRay(b, NW[c], st.ord).theta; if (t >= t0 && t <= t1) d += (d ? 'L' : 'M') + X(b).toFixed(1) + ',' + Y(t).toFixed(1); }
        s.el('path', { d, style: `fill:none;stroke:${CC[c]};stroke-width:1.6` });
        if (!st.hide) { const bw = bowB(NW[c], st.ord); line(x0, Y(bw.theta), x0 + W, Y(bw.theta), `stroke:${CC[c]};stroke-dasharray:3 3;stroke-width:0.8`); s.txt(x0 + 4, Y(bw.theta) + (c === 'red' ? (st.ord === 1 ? -3 : 9) : (st.ord === 1 ? 9 : -3)), N(bw.theta, 1) + '°', 8, 'start', CC[c], 700);
          const t = dropRay(st.b, NW[c], st.ord).theta; if (t >= t0 && t <= t1) s.el('circle', { cx: X(st.b), cy: Y(t), r: 3.4, style: `fill:${CC[c]};stroke:#fff` }); }
      });
    } else if (M === 'fiber') {
      s.txt(170, 13, T(STR.tFib), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 40, W = 270, y0 = 135, X = t => x0 + t / 80 * W;
      line(x0, y0, x0 + W, y0, 'stroke:var(--muted)');
      for (let t = 0; t <= 80; t += 20) { line(X(t), y0, X(t), y0 + 3, 'stroke:var(--muted)'); s.txt(X(t), y0 + 12, N(t, 0) + ' ns', 7.5, 'middle', 'var(--muted)', 500); }
      const pulse = (t, col, h) => { let d = ''; for (let k = -12; k <= 12; k++) { const tt = t + k * 0.5; d += (d ? 'L' : 'M') + X(tt).toFixed(1) + ',' + (y0 - h * Math.exp(-((k * 0.5) ** 2) / 4)).toFixed(1); } s.el('path', { d, style: `fill:${col};fill-opacity:0.25;stroke:${col};stroke-width:1.4` }); };
      pulse(0, '#7a8494', 70); s.txt(X(0) + 2, y0 - 76, T(STR.axial), 8, 'start', 'var(--muted)', 600);
      if (!st.hide) { const f = fiber(st.prof, st.cl, st.alpha);
        if (f.guided) { const tx = Math.min(f.dt, 78); pulse(tx, '#d03a2a', 60); s.txt(X(tx) + 6, y0 - 50, T(STR.thisRay) + (f.dt > 78 ? ' (' + N(f.dt, 0) + ' ns)' : ''), 8, 'start', '#d03a2a', 700); }
        else s.txt(X(40), y0 - 40, T(STR.thisRay) + ': ' + T(STR.lost), 9, 'middle', '#d03a2a', 700); }
    } else if (M === 'bire') {
      s.txt(170, 13, T(STR.tBire), 9.5, 'middle', 'var(--muted)', 600);
      const cx = 150, cy = 95, K = 14, sh = bireS(st.d), ps = st.psi * R, I = st.pol ? bireI(st.psi, st.phi) : { o: 1, e: 1 };
      s.el('rect', { x: cx - 62, y: cy - 42, width: 124, height: 84, style: 'fill:#eef6f8;stroke:#9fb7bf', transform: `rotate(${-st.psi} ${cx} ${cy})` });
      const ex = cx + sh * K * Math.cos(ps), ey = cy - sh * K * Math.sin(ps);
      if (!st.hide) {
        line(cx, cy, cx + 60 * Math.cos(ps), cy - 60 * Math.sin(ps), 'stroke:#9fb7bf;stroke-dasharray:3 3');
        s.el('circle', { cx, cy, r: 7, style: `fill:#1d2b3a;fill-opacity:${(0.08 + 0.92 * I.o).toFixed(2)}` });
        s.el('circle', { cx: ex, cy: ey, r: 7, style: `fill:#1d2b3a;fill-opacity:${(0.08 + 0.92 * I.e).toFixed(2)}` });
        const dbl = (x, y, a, col) => { const c = Math.cos(a) * 14, sn = Math.sin(a) * 14; line(x - c, y + sn, x + c, y - sn, `stroke:${col};stroke-width:2`); };
        dbl(cx, cy, ps + Math.PI / 2, '#2e86de'); dbl(ex, ey, ps, '#e67e22');
        s.txt(cx - 12, cy + 18, 'o', 9, 'middle', '#2e86de', 700); s.txt(ex + 10, ey + 18, 'e', 9, 'middle', '#e67e22', 700);
      }
      if (st.pol) { const pf = st.phi * R; line(285 - 30 * Math.cos(pf), 95 + 30 * Math.sin(pf), 285 + 30 * Math.cos(pf), 95 - 30 * Math.sin(pf), 'stroke:var(--text);stroke-width:2.2'); s.el('circle', { cx: 285, cy: 95, r: 32, style: 'fill:none;stroke:var(--muted)' }); s.txt(285, 142, T(STR.filt), 8, 'middle', 'var(--muted)', 600); }
    } else {
      s.txt(170, 13, T(STR.tMir), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 150, w = 46, y0 = 22, H = 132, Y = a => y0 + (20 - a) / 40 * H, CL = { sky: '#a9d3f2', ground: st.cond === 'cold' || st.cond === 'sea' ? '#2d6c9c' : '#6f6f72', car: '#c0392b', ship: '#3b3f47' };
      if (!st.hide) for (let a = 20; a > -20; a -= 0.25) { const r = mirRay(st.cond, a); s.el('rect', { x: x0, y: Y(a).toFixed(2), width: w, height: (H / 160 + 0.3).toFixed(2), style: `fill:${CL[r.hit]}` }); }
      s.el('rect', { x: x0, y: y0, width: w, height: H, style: 'fill:none;stroke:var(--muted)' });
      for (let a = -20; a <= 20; a += 10) { line(x0 - 3, Y(a), x0, Y(a), 'stroke:var(--muted)'); s.txt(x0 - 5, Y(a) + 3, (a > 0 ? '+' : a < 0 ? '−' : '') + N(Math.abs(a), 0) + '′', 7.5, 'end', 'var(--muted)', 500); }
      line(x0 - 8, Y(st.a), x0 + w + 8, Y(st.a), 'stroke:#e0a000;stroke-width:1.6'); s.el('polygon', { points: `${x0 + w + 8},${Y(st.a)} ${x0 + w + 15},${Y(st.a) - 4} ${x0 + w + 15},${Y(st.a) + 4}`, style: 'fill:#e0a000' });
      [['sky', 0], ['ground', 1], [MOBJ[st.cond].k, 2]].forEach(([k, i]) => { s.el('rect', { x: 232, y: 40 + i * 16, width: 10, height: 10, style: `fill:${CL[k]}` }); s.txt(247, 48 + i * 16, T(STR[k]), 8.5, 'start', 'var(--text)', 600); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'b', 'ord', 'col', 'bundle', 'cl', 'alpha', 'prof', 'd', 'psi', 'pol', 'phi', 'cond', 'a'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { rain: [V(0.25, 0.85, 2.9), V(0.05, 0.55, 0)], fiber: [V(0.15, 1.15, 3.5), V(0.12, 0.38, 0)], bire: [V(0.35, 1.25, 0.95), V(0.02, 0.3, 0)], mirage: [V(0.2, 0.9, 3.0), V(0, 0.42, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.rain[0], target: CAM.rain[1], fov: 34, minDistance: 0.5, maxDistance: 9, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const G = { rain: new THREE.Group(), fiber: new THREE.Group(), bire: new THREE.Group(), mirage: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const lineOf = (col, op = 1) => new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const segsOf = (col, op = 1) => new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const setPts = (ln, pts) => { ln.geometry.dispose(); ln.geometry = new THREE.BufferGeometry().setFromPoints(pts.length > 1 ? pts : [V(0, 0, 0), V(0, 0, 0)]); };
  const mat = (col, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: col, roughness: 0.5 }, o));
  const tube = (pts, r, col) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0), Math.max(8, pts.length * 2), r, 6, false), new THREE.MeshBasicMaterial({ color: col }));
  const lab = (off = 0.08) => bench.label(V(0, 0, 0), { offset: V(0, off, 0) });
  /* rain */
  const DC = V(0, 0.55, 0), RD = 0.42, DP = p => V(DC.x + p[0] * RD, DC.y + p[1] * RD, 0);
  const dropM = new THREE.Mesh(new THREE.SphereGeometry(RD, 48, 32), mat(0x9fd0ff, { transparent: true, opacity: 0.22, depthWrite: false, roughness: 0.1, metalness: 0.1 })); dropM.position.copy(DC); G.rain.add(dropM);
  const rainMain = new THREE.Group(), rainBun = segsOf(0xff5a3c, 0.55); G.rain.add(rainMain, rainBun);
  const lSun = lab(0.06), lObs = lab(0.06), lDrop = lab(0.06);
  /* fiber */
  const FY = 0.42, FX0 = -1.25, FX1 = 1.55, RC = 0.15, RCL = 0.23;
  const fibG = new THREE.Group(); fibG.position.set(0, FY, 0); G.fiber.add(fibG);
  const cyl = (r, col, op) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, FX1 - FX0, 40, 1, true), mat(col, { transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide })); m.rotation.z = Math.PI / 2; m.position.x = (FX0 + FX1) / 2; return m; };
  const coreM = cyl(RC, 0x7fd6ff, 0.22), cladM = cyl(RCL, 0xd8eef5, 0.14), jackM = cyl(RCL + 0.012, 0x2a2f38, 0.3); fibG.add(coreM, cladM, jackM);
  jackM.renderOrder = 2; jackM.material.side = THREE.BackSide;
  const laser = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.07), mat(0x30343c)); G.fiber.add(laser);
  const fibRay = new THREE.Group(); G.fiber.add(fibRay);
  const absorb = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff3a2a })); G.fiber.add(absorb);
  const lCore = lab(0.05), lLaser = lab(0.06);
  /* bire */
  const MM = 0.02, paper = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.0), mat(0xf4f1e8, { roughness: 0.9 })); paper.rotation.x = -Math.PI / 2; paper.position.y = 0.002; G.bire.add(paper);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.016, 24), new THREE.MeshBasicMaterial({ color: 0x111111 })); dot.rotation.x = -Math.PI / 2; dot.position.y = 0.004; G.bire.add(dot);
  const cryst = new THREE.Group(); G.bire.add(cryst);
  const crBox = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1, 0.6), mat(0xe9f6f7, { transparent: true, opacity: 0.28, roughness: 0.05, depthWrite: false })); cryst.add(crBox);
  const crEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.8, 1, 0.6)), new THREE.LineBasicMaterial({ color: 0x8fb3ba })); cryst.add(crEdge);
  const imgO = new THREE.Mesh(new THREE.CircleGeometry(0.016, 24), new THREE.MeshBasicMaterial({ color: 0x111111, transparent: true })), imgE = imgO.clone(); imgE.material = imgO.material.clone();
  [imgO, imgE].forEach(m => { m.rotation.x = -Math.PI / 2; G.bire.add(m); });
  const rayO = lineOf(0x2e86de), rayE = lineOf(0xe67e22); G.bire.add(rayO, rayE);
  const filt = new THREE.Group(); G.bire.add(filt);
  filt.add(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.008, 48), mat(0x555a60, { transparent: true, opacity: 0.35, depthWrite: false })));
  const fAxis = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.012, 0.012), new THREE.MeshBasicMaterial({ color: 0x222222 })); fAxis.position.y = 0.006; filt.add(fAxis);
  const lO = lab(0.03), lE = lab(0.03), lCr = lab(0.05);
  /* mirage */
  const MW = 3.0, MX0 = -1.5, mirG = new THREE.Group(); G.mirage.add(mirG);
  const gnd = new THREE.Mesh(new THREE.BoxGeometry(MW + 0.2, 0.02, 0.5), mat(0x6f6f72)); gnd.position.set(MX0 + MW / 2, 0.2, 0); mirG.add(gnd);
  const layer = new THREE.Mesh(new THREE.BoxGeometry(MW + 0.2, 0.1, 0.5), new THREE.MeshBasicMaterial({ color: 0xff9a3c, transparent: true, opacity: 0.18, depthWrite: false })); mirG.add(layer);
  const skyP = new THREE.Mesh(new THREE.PlaneGeometry(MW + 0.2, 1.5), new THREE.MeshBasicMaterial({ color: 0xbfe0f6 })); skyP.position.set(MX0 + MW / 2, 0.95, -0.26); mirG.add(skyP);
  const eyeM = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), mat(0xf0c8a0)); mirG.add(eyeM);
  const objM = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.22), mat(0xc0392b)); mirG.add(objM);
  const mirRayL = new THREE.Group(); mirG.add(mirRayL);
  const lEye = lab(0.05), lObj = lab(0.06);
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    [lSun, lObs, lDrop].forEach(l => l.show(M === 'rain')); [lCore, lLaser].forEach(l => l.show(M === 'fiber')); [lO, lE, lCr].forEach(l => l.show(M === 'bire')); [lEye, lObj].forEach(l => l.show(M === 'mirage'));
    const key = JSON.stringify([M, st.b, st.ord, st.col, st.bundle, st.cl, st.alpha, st.prof, st.d, st.psi, st.pol, st.phi, st.cond, st.a, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'rain') {
      rainMain.children.slice().forEach(c => { rainMain.remove(c); c.geometry.dispose(); });
      const cols = st.col === 'both' ? ['red', 'violet'] : [st.col], CC = { red: 0xff3a2a, violet: 0x8a3cff };
      cols.forEach((c, i) => { const r = dropRay(st.b, NW[c], st.ord), pts = (st.hide ? r.pts.slice(0, 2) : r.pts).map(DP); pts.forEach(p => { p.z = i * 0.003; }); rainMain.add(tube(pts, 0.006, st.hide ? 0xffd23a : CC[c])); });
      rainBun.visible = st.bundle && !st.hide;
      if (rainBun.visible) { const c = st.col === 'violet' ? 'violet' : 'red', sp = []; rainBun.material.color.set(CC[c]);
        for (let k = 1; k <= 25; k++) { const r = dropRay(k / 25.5, NW[c], st.ord), p = r.pts.map(DP); for (let j = 0; j < p.length - 1; j++) sp.push(p[j], p[j + 1]); }
        rainBun.geometry.dispose(); rainBun.geometry = new THREE.BufferGeometry().setFromPoints(sp); }
      lSun.retarget(DP([-2.6, st.b])); lSun.text = T(STR.sun); lDrop.retarget(DP([0, 1])); lDrop.text = T(STR.drop);
      const r0 = dropRay(st.b, NW[cols[0]], st.ord), pe = r0.pts[r0.pts.length - 1]; lObs.retarget(DP(pe)); lObs.text = T(STR.obs); lObs.show(!st.hide);
    } else if (M === 'fiber') {
      fibRay.children.slice().forEach(c => { fibRay.remove(c); c.geometry.dispose(); });
      const n2 = st.prof === 'grin' ? 1.48 : CLN[st.cl], f = fiber(st.prof, st.cl, st.alpha);
      cladM.visible = st.prof === 'grin' || st.cl !== 'air'; coreM.material.color.set(st.prof === 'grin' ? 0x5fc0ff : 0x7fd6ff);
      const a = st.alpha * R, L0 = 0.42, entry = V(FX0, FY, 0), start = V(FX0 - L0 * Math.cos(a), FY + L0 * Math.sin(a), 0);
      laser.position.copy(start.clone().add(V(-0.11 * Math.cos(a), 0.11 * Math.sin(a), 0))); laser.rotation.z = -a;
      const pts = [start, entry]; let absorbed = null;
      if (st.prof === 'step') {
        let x = FX0, y = 0, sl = -Math.tan(f.beta);
        while (x < FX1 && pts.length < 60) {
          const xn = sl === 0 ? FX1 : x + (sl < 0 ? (-RC - y) / sl : (RC - y) / sl);
          if (xn >= FX1) { pts.push(V(FX1, FY + y + sl * (FX1 - x), 0)); break; }
          y = sl < 0 ? -RC : RC; x = xn; pts.push(V(x, FY + y, 0));
          if (!f.guided) { const th2 = Math.asin(Math.min(1, N1 * Math.cos(f.beta) / n2)), dir = Math.sign(sl), dx = (RCL - RC) * Math.tan(th2); absorbed = V(x + dx, FY + dir * RCL, 0); pts.push(absorbed); break; }
          sl = -sl;
        }
      } else {
        const A = f.guided ? RC * Math.sin(a) / f.NA : 1, P = 1.1;
        for (let k = 0; k <= 140; k++) { const x = FX0 + k / 140 * (FX1 - FX0), y = -A * Math.sin(2 * Math.PI * (x - FX0) / P);
          if (!f.guided && Math.abs(y) >= RC) { const dy = Math.sign(y); absorbed = V(x + 0.05, FY + dy * RCL, 0); pts.push(V(x, FY + y, 0), absorbed); break; }
          pts.push(V(x, FY + y, 0)); }
      }
      if (st.hide) { pts.length = 2; absorbed = null; }
      fibRay.add(tube(pts, 0.006, 0xff3a2a)); absorb.visible = !!absorbed; if (absorbed) absorb.position.copy(absorbed);
      lCore.retarget(V(0.9, FY + RCL, 0)); lCore.text = T(STR.core); lLaser.retarget(laser.position.clone()); lLaser.text = T(STR.laser);
    } else if (M === 'bire') {
      const H = st.d * MM, ps = st.psi * R, sh = bireS(st.d) * MM * 2,   // shift drawn twice as large
        I = st.pol ? bireI(st.psi, st.phi) : { o: 1, e: 1 };
      crBox.scale.y = H; crEdge.scale.y = H; cryst.position.y = H / 2 + 0.003; cryst.rotation.y = ps;
      const eP = V(sh * Math.cos(ps), H + 0.004, -sh * Math.sin(ps));
      imgO.position.set(0, H + 0.004, 0); imgE.position.copy(eP); imgO.visible = imgE.visible = !st.hide;
      imgO.material.opacity = 0.08 + 0.92 * I.o; imgE.material.opacity = 0.08 + 0.92 * I.e;
      rayO.visible = rayE.visible = !st.hide; setPts(rayO, [V(0, 0.005, 0), V(0, H + 0.3, 0)]); setPts(rayE, [V(0, 0.005, 0), eP.clone(), eP.clone().add(V(0, 0.3, 0))]);
      filt.visible = st.pol; filt.position.y = H + 0.2; fAxis.rotation.y = st.phi * R;
      lO.retarget(V(-0.05 * Math.cos(ps), H, 0.05 * Math.sin(ps))); lO.text = T(STR.oImg); lE.retarget(eP.clone().add(V(0.05 * Math.cos(ps), 0, -0.05 * Math.sin(ps)))); lE.text = T(STR.eImg); lO.show(!st.hide); lE.show(!st.hide);
      lCr.retarget(V(0.4 * Math.cos(ps) + 0.3 * Math.sin(ps), H, -0.4 * Math.sin(ps) + 0.3 * Math.cos(ps))); lCr.text = T(STR.crystal);
    } else {
      const cond = st.cond, sea = cond === 'cold' || cond === 'sea', xm = MXMAX[cond], SX = MW / xm, SY = sea ? 0.022 : 0.16, GY = 0.21, P = (x, y) => V(MX0 + x * SX, GY + y * SY, 0);
      gnd.material.color.set(sea ? 0x2d6c9c : 0x6f6f72);
      layer.visible = cond === 'hot' || cond === 'cold'; layer.material.color.set(cond === 'hot' ? 0xff9a3c : 0x6fb6ff);
      const lh = cond === 'hot' ? 0.6 : MIR.top; layer.scale.y = Math.min(lh * SY, 1.2) / 0.1; layer.position.set(MX0 + MW / 2, GY + Math.min(lh * SY, 1.2) / 2, 0);
      eyeM.position.copy(P(0, H0)); const o = MOBJ[cond]; objM.scale.set(Math.max(o.w * SX, 0.03), o.h * SY, 1); objM.position.copy(P(o.x + o.w / 2, o.h / 2)); objM.material.color.set(o.k === 'car' ? 0xc0392b : 0x3b3f47);
      mirRayL.children.slice().forEach(c => { mirRayL.remove(c); c.geometry.dispose(); });
      const r = mirRay(cond, st.a), rp = st.hide ? r.pts.slice(0, 2) : r.pts; if (st.hide) rp[1] = [rp[0][0] + xm * 0.04, rp[0][1] + st.a / 60 * R * xm * 0.04]; mirRayL.add(tube(rp.map(p => P(p[0], p[1])), 0.007, 0xffc400));
      lEye.retarget(P(0, H0)); lEye.text = T(STR.eye); lObj.retarget(P(o.x + o.w / 2, o.h)); lObj.text = T(STR[o.k]);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geoopt3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
