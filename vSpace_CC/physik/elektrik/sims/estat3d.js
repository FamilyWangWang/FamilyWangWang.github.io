/* Elektrik – Elektrostatik: Satz von Gauß, Faradayscher Käfig, Spitzenwirkung/Blitzableiter, Influenz (ES module).
   mode 'gauss': point charge Q1 (−3 … 3 nC) at the centre, Q2 (−3 … 3 nC) at distance x2 (0.3 … 1.5 m, steps 0.2) on the
       x axis; closed surface surf 'sphere' (radius r) or 'cube' (half edge r), r = 0.2 … 1.2 m (steps 0.2), so a charge
       is never on the surface. Flux Φ = Q_enclosed/ε₀ (1 nC → 112.9 V·m). For an outside charge the flux entering
       (= leaving) is q·Ω/(4πε₀), Ω the solid angle of the surface seen from the charge (sphere: 2π(1 − √(1 − r²/d²)),
       cube: sum of the solid angles of the faces turned towards the charge). Surface coloured by E·n.
   mode 'cage': uniform field E0 (0 … 20 kV/m, pointing down from the + plate to the − plate). obj 'none' / 'metal'
       (hollow metal sphere a = 0.35 m, can carry Qs = 0 … 300 nC) / 'mesh' (wire cage, treated as a closed conductor) /
       'plastic' (εr = 4: inside E = 3/(εr+2)·E0 = E0/2). Probe on the vertical axis at pz = −0.7 … 0.7 m from the centre.
   mode 'tip': scene 'balls' – two metal spheres far apart, joined by a wire, at potential V (0 … 200 kV); R1 = 10 cm,
       R2 = 0.5 … 10 cm. Surface field E = V/R, charge Q = 4πε₀·R·V. Air breaks down above 3 MV/m (corona).
       scene 'rod' – a grounded mast (height h = 0 … 20 m, tip radius 1 cm) under a thundercloud; field over flat ground
       E0 (0 … 20 kV/m, upwards). Tip field from a line-charge model of the mast with its mirror image (40 segments,
       collocation on the mast surface), evaluated 1 cm above the tip; corona above 3 MV/m.
   mode 'ind': setup 'split' – two touching metal spheres A (left) and B, a positively charged glass rod (rod on/off)
       near A; sep separates them. Separating while the rod is near leaves A negative and B positive (qA = −1), otherwise
       both stay neutral. setup 'plane' – charge q (1 … 5 nC) at height hp (0.1 … 0.5 m) over a grounded metal plate;
       mirror charge −q at −hp (img shows it), induced σ(ρ) = −q·hp/(2π(ρ² + hp²)^1.5), force F = k·q²/(2hp)².
   apply(cfg) keys: mode, surf, r, Q1, Q2, x2, obj, E0, Qs, pz, scene, V, R2, h, setup, rod, sep, qA, q, hp, img, hide, reset, locked
   seen: 'g:<surf>:<r>:<Q1>:<Q2>:<x2>' · 'c:<obj>:<E0>:<Qs>:<pz>' · 'b:<V>:<R2>:co|ok' · 'r:<h>:<E0>:co|ok' ·
         's:<rod 0|1>:<sep 0|1>:<qA>' · 'p:<q>:<hp>:<img 0|1>'. Registers window.Sims.estat3d(init). */
import { THREE, createBench, glowTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = 2 * Math.PI;
const STR = {
  surf: L3('Hüllfläche', '闭合面', 'Closed surface'), surfO: { sphere: L3('Kugel', '球面', 'sphere'), cube: L3('Würfel', '立方体', 'cube') },
  r: L3('Größe r der Hülle (m; Würfel: halbe Kantenlänge)', '闭合面大小 r（m；立方体：半棱长）', 'Size r of the surface (m; cube: half the edge length)'),
  Q1: L3('Ladung Q₁ im Mittelpunkt (nC)', '中心电荷 Q₁（nC）', 'Charge Q₁ at the centre (nC)'), Q2: L3('Ladung Q₂ (nC)', '电荷 Q₂（nC）', 'Charge Q₂ (nC)'),
  x2: L3('Abstand von Q₂ zum Mittelpunkt (m)', 'Q₂ 到中心的距离（m）', 'Distance of Q₂ from the centre (m)'),
  obj: L3('Gegenstand im Feld', '电场中的物体', 'Object in the field'), objO: { none: L3('keiner', '无', 'none'), metal: L3('Metallhohlkugel', '空心金属球', 'hollow metal sphere'), mesh: L3('Drahtkäfig', '金属丝笼', 'wire cage'), plastic: L3('Kunststoffkugel', '塑料球', 'plastic sphere') },
  E0: L3('Feldstärke E₀ (kV/m)', '场强 E₀（kV/m）', 'Field strength E₀ (kV/m)'), Qs: L3('Ladung auf der Metallkugel (nC)', '金属球上的电荷（nC）', 'Charge on the metal sphere (nC)'),
  pz: L3('Sonde: Höhe über dem Kugelmittelpunkt (m)', '探针：相对球心的高度（m）', 'Probe: height above the centre of the sphere (m)'),
  scene: L3('Versuch', '实验', 'Experiment'), sceneO: { balls: L3('zwei Kugeln', '两个球', 'two spheres'), rod: L3('Blitzableiter', '避雷针', 'lightning rod') },
  V: L3('Spannung der Kugeln gegen Erde (kV)', '球对地电压（kV）', 'Voltage of the spheres to earth (kV)'), R2: L3('Radius der kleinen Kugel (cm)', '小球半径（cm）', 'Radius of the small sphere (cm)'),
  h: L3('Höhe des Mastes (m)', '金属杆高度（m）', 'Height of the mast (m)'),
  setup: L3('Versuch', '实验', 'Experiment'), setupO: { split: L3('zwei Kugeln trennen', '分开两个球', 'separating two spheres'), plane: L3('Ladung über Metallplatte', '金属板上方的电荷', 'charge above a metal plate') },
  rod: L3('geladener Glasstab in der Nähe', '附近有带电玻璃棒', 'charged glass rod nearby'), sep: L3('Kugeln getrennt', '两球分开', 'spheres separated'),
  q: L3('Ladung q (nC)', '电荷 q（nC）', 'Charge q (nC)'), hp: L3('Höhe über der Platte (m)', '离板高度（m）', 'Height above the plate (m)'), img: L3('Spiegelladung zeigen', '显示镜像电荷', 'Show the mirror charge'),
  roG: L3('eingeschlossene Ladung {q} nC · Fluss durch die Hülle Φ = Q/ε₀ = {f} V·m', '包围的电荷 {q} nC · 通过闭合面的通量 Φ = Q/ε₀ = {f} V·m', 'enclosed charge {q} nC · flux through the surface Φ = Q/ε₀ = {f} V·m'),
  roGout: L3(' · Q₂ liegt außen: {a} V·m treten hinein und genauso viel wieder heraus', ' · Q₂ 在外面：{a} V·m 穿入，同样多又穿出', ' · Q₂ is outside: {a} V·m pass in and just as much passes out again'),
  roC: L3('Feldstärke an der Sonde |E| = {E} kV/m{w}', '探针处场强 |E| = {E} kV/m{w}', 'Field strength at the probe |E| = {E} kV/m{w}'), inside: L3(' (im Inneren)', '（在内部）', ' (inside)'),
  roB: L3('große Kugel (10 cm): E = {E1} MV/m, Q = {Q1} nC · kleine Kugel ({R} cm): E = {E2} MV/m, Q = {Q2} nC{c}', '大球（10 cm）：E = {E1} MV/m，Q = {Q1} nC · 小球（{R} cm）：E = {E2} MV/m，Q = {Q2} nC{c}', 'large sphere (10 cm): E = {E1} MV/m, Q = {Q1} nC · small sphere ({R} cm): E = {E2} MV/m, Q = {Q2} nC{c}'),
  corona: L3(' · an der kleinen Kugel wird die Luft leitend: Glimmentladung', ' · 小球处空气开始导电：电晕放电', ' · at the small sphere the air becomes conducting: corona discharge'),
  corona1: L3(' · an beiden Kugeln wird die Luft leitend: Glimmentladung', ' · 两个球处空气都开始导电：电晕放电', ' · at both spheres the air becomes conducting: corona discharge'),
  roR: L3('Feld über dem Boden {E0} kV/m · an der Spitze des {h}-m-Mastes {Et} MV/m ({f}-fach){c}', '地面上方场强 {E0} kV/m · {h} m 高金属杆尖端处 {Et} MV/m（{f} 倍）{c}', 'field above the ground {E0} kV/m · at the tip of the {h} m mast {Et} MV/m ({f} times){c}'),
  roR0: L3('kein Mast: überall {E0} kV/m', '没有金属杆：处处都是 {E0} kV/m', 'no mast: {E0} kV/m everywhere'),
  elmo: L3(' · die Luft an der Spitze leuchtet (Elmsfeuer)', ' · 尖端处空气发光（圣艾尔摩之火）', ' · the air at the tip glows (St Elmo’s fire)'),
  roS: L3('Kugel A: {a} · Kugel B: {b}', '球 A：{a} · 球 B：{b}', 'Sphere A: {a} · sphere B: {b}'),
  neu: L3('neutral', '中性', 'neutral'), negC: L3('negativ geladen', '带负电', 'negatively charged'), posC: L3('positiv geladen', '带正电', 'positively charged'),
  polA: L3('neutral, links negativ / rechts positiv', '整体中性，左负右正', 'neutral, negative on the left / positive on the right'),
  roP: L3('Kraft zur Platte F = {F} nN · Influenzladung auf der Platte insgesamt −{q} nC', '指向金属板的力 F = {F} nN · 板上感应电荷总量 −{q} nC', 'Force towards the plate F = {F} nN · induced charge on the plate in total −{q} nC'),
  tG: L3('Fluss Φ durch eine Kugel vom Radius r', '通过半径为 r 的球面的通量 Φ', 'Flux Φ through a sphere of radius r'), tGc: L3('Fluss Φ durch einen Würfel der halben Kantenlänge r', '通过半棱长为 r 的立方体的通量 Φ', 'Flux Φ through a cube of half edge length r'),
  tC: L3('|E| längs der senkrechten Achse durch die Kugel', '沿穿过球心的竖直轴的 |E|', '|E| along the vertical axis through the sphere'),
  tB: L3('Feldstärke an der Oberfläche E = U/R', '表面场强 E = U/R', 'Field strength at the surface E = U/R'), tR: L3('Feldstärke an der Spitze in Abhängigkeit von der Masthöhe', '尖端场强随杆高的变化', 'Field strength at the tip versus the height of the mast'),
  tS: L3('Ladung der Kugeln', '两球的电荷', 'Charge of the spheres'), tP: L3('Flächenladungsdichte σ auf der Platte', '板上的面电荷密度 σ', 'Surface charge density σ on the plate'),
  bd: L3('Durchschlag 3 MV/m', '击穿 3 MV/m', 'breakdown 3 MV/m'), probe: L3('Sonde', '探针', 'probe'), mirror: L3('Spiegelladung', '镜像电荷', 'mirror charge'), plate: L3('geerdete Platte', '接地金属板', 'earthed plate'),
  glass: L3('Glasstab +', '玻璃棒 +', 'glass rod +'), cloud: L3('Gewitterwolke', '雷雨云', 'thundercloud'), mast: L3('Mast', '金属杆', 'mast'), dist: L3('Abstand ρ', '距离 ρ', 'distance ρ'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
const K = 8.988e9, EPS = 8.854e-12, NC = 1e-9;
export const fluxOf = q => q * NC / EPS;   // V·m
export const inside = (surf, r, x) => Math.abs(x) < r;   // charge on the x axis
const triOmega = (a, b, c) => { const la = a.length(), lb = b.length(), lc = c.length(); const num = a.dot(b.clone().cross(c)), den = la * lb * lc + a.dot(b) * lc + a.dot(c) * lb + b.dot(c) * la; return 2 * Math.atan2(num, den); };
export function omega(surf, r, d) {   // solid angle of the closed surface seen from (d, 0, 0), d > r
  if (surf === 'sphere') return TAU * (1 - Math.sqrt(1 - r * r / (d * d)));
  const P = V(d, 0, 0); let s = 0;
  const faces = [[V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)], [V(-1, 0, 0), V(0, 1, 0), V(0, 0, 1)], [V(0, 1, 0), V(1, 0, 0), V(0, 0, 1)], [V(0, -1, 0), V(1, 0, 0), V(0, 0, 1)], [V(0, 0, 1), V(1, 0, 0), V(0, 1, 0)], [V(0, 0, -1), V(1, 0, 0), V(0, 1, 0)]];
  faces.forEach(([n, u, w]) => { const c = n.clone().multiplyScalar(r); if (n.dot(P.clone().sub(c)) <= 0) return; const cs = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => c.clone().add(u.clone().multiplyScalar(i * r)).add(w.clone().multiplyScalar(j * r)).sub(P)); s += Math.abs(triOmega(cs[0], cs[1], cs[2])) + Math.abs(triOmega(cs[0], cs[2], cs[3])); });
  return s;
}
export const EPSR = 4, A_S = 0.35;
export function cageE(obj, E0, Qs, p) {   // p relative to the sphere centre (m); E0 in kV/m; returns V/m vector
  const E0v = V(0, -E0 * 1000, 0); if (obj === 'none') return E0v; const r = p.length();
  if (r < A_S) return obj === 'plastic' ? E0v.multiplyScalar(3 / (EPSR + 2)) : V(0, 0, 0);
  const f = obj === 'plastic' ? (EPSR - 1) / (EPSR + 2) : 1, rh = p.clone().divideScalar(r);
  const dip = rh.clone().multiplyScalar(3 * E0v.dot(rh)).sub(E0v).multiplyScalar(f * A_S ** 3 / r ** 3);
  const E = E0v.add(dip); if (obj !== 'plastic' && Qs) E.add(rh.multiplyScalar(K * Qs * NC / (r * r))); return E;
}
export const ballE = (Vk, Rcm) => Vk * 1000 / (Rcm / 100) / 1e6;   // MV/m
export const ballQ = (Vk, Rcm) => (Rcm / 100) * Vk * 1000 / K / NC;   // nC
const BD = 3;   // MV/m
/* mast: line-charge model */
const solve = (A, b) => { const n = b.length; A = A.map(r => r.slice()); b = b.slice(); for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]]; for (let j = i + 1; j < n; j++) { const f = A[j][i] / A[i][i]; for (let k = i; k < n; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; } } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let k = i + 1; k < n; k++) s -= A[i][k] * x[k]; x[i] = s / A[i][i]; } return x; };
const segP = (rho, z, z1, z2) => { rho = Math.max(rho, 1e-9); return Math.asinh((z2 - z) / rho) - Math.asinh((z1 - z) / rho); };
const RT = 0.01, mastCache = {};
function mast(h) {   // unit field E0 = 1 V/m upwards; returns {phi(rho,z), tip}
  if (mastCache[h]) return mastCache[h];
  const NS = 40, zs = []; for (let i = 0; i <= NS; i++) zs.push(h * (1 - (1 - i / NS) ** 2));
  const A = [], b = []; for (let j = 0; j < NS; j++) { const zc = (zs[j] + zs[j + 1]) / 2, row = []; for (let i = 0; i < NS; i++) row.push(K * (segP(RT, zc, zs[i], zs[i + 1]) - segP(RT, zc, -zs[i + 1], -zs[i]))); A.push(row); b.push(zc); }
  const lam = solve(A, b);
  const phi = (rho, z) => { let p = -z; for (let i = 0; i < NS; i++) p += K * lam[i] * (segP(rho, z, zs[i], zs[i + 1]) - segP(rho, z, -zs[i + 1], -zs[i])); return p; };
  const d = 1e-4, zt = h + RT, tip = -(phi(0, zt + d) - phi(0, zt - d)) / (2 * d);
  return (mastCache[h] = { phi, tip });
}
export const tipFactor = h => h > 0 ? mast(h).tip : 1;
export const tipE = (h, E0) => E0 * tipFactor(h) / 1000;   // MV/m (E0 in kV/m)
export const sigmaPlane = (q, hp, rho) => -q * hp / (TAU * (rho * rho + hp * hp) ** 1.5);   // nC/m²
export const planeF = (q, hp) => K * (q * NC) ** 2 / (2 * hp) ** 2 * 1e9;   // nN
const fib = n => { const out = []; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n, rr = Math.sqrt(1 - y * y), a = i * 2.399963; out.push(V(rr * Math.cos(a), y, rr * Math.sin(a))); } return out; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'gauss', surf: 'sphere', r: 0.6, Q1: 2, Q2: 0, x2: 1.1, obj: 'none', E0: 10, Qs: 0, pz: 0, scene: 'balls', V: 100, R2: 2, h: 10, setup: 'split', rod: false, sep: false, qA: 0, q: 2, hp: 0.3, img: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round((min + Math.round((v - min) / step) * step) * 1000) / 1000; }) });
    const tg = (k, fn) => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; if (fn) fn(); }) });
    ctl.surf = seg('surf', ['sphere', 'cube'], v => T(STR.surfO[v])); ctl.r = sl('r', 0.2, 1.2, 0.2, v => N(v, 1)); ctl.Q1 = sl('Q1', -3, 3, 1, v => N(v, 0)); ctl.Q2 = sl('Q2', -3, 3, 1, v => N(v, 0)); ctl.x2 = sl('x2', 0.3, 1.5, 0.2, v => N(v, 1));
    ctl.obj = seg('obj', ['none', 'metal', 'mesh', 'plastic'], v => T(STR.objO[v])); ctl.E0 = sl('E0', 0, 20, 5, v => N(v, 0)); ctl.Qs = sl('Qs', 0, 300, 50, v => N(v, 0)); ctl.pz = sl('pz', -0.7, 0.7, 0.1, v => N(v, 1));
    ctl.scene = seg('scene', ['balls', 'rod'], v => T(STR.sceneO[v])); ctl.V = sl('V', 0, 200, 10, v => N(v, 0)); ctl.R2 = sl('R2', 0.5, 10, 0.5, v => N(v, 1)); ctl.h = sl('h', 0, 20, 5, v => N(v, 0));
    ctl.setup = seg('setup', ['split', 'plane'], v => T(STR.setupO[v])); ctl.rod = tg('rod'); ctl.sep = tg('sep', () => { st.qA = st.sep && st.rod ? -1 : 0; });
    ctl.q = sl('q', 1, 5, 1, v => N(v, 0)); ctl.hp = sl('hp', 0.1, 0.5, 0.05, v => N(v, 2)); ctl.img = tg('img');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ gauss: ['surf', 'r', 'Q1', 'Q2', 'x2'], cage: st.obj === 'metal' ? ['obj', 'E0', 'Qs', 'pz'] : ['obj', 'E0', 'pz'], tip: st.scene === 'balls' ? ['scene', 'V', 'R2'] : ['scene', 'E0', 'h'], ind: st.setup === 'split' ? ['setup', 'rod', 'sep'] : ['setup', 'q', 'hp', 'img'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'gauss') {
      see(`g:${st.surf}:${st.r}:${st.Q1}:${st.Q2}:${st.x2}`);
      const in2 = inside(st.surf, st.r, st.x2), Qe = st.Q1 + (in2 ? st.Q2 : 0);
      ro = T(STR.roG).replace('{q}', N(Qe, 0)).replace('{f}', N(fluxOf(Qe), 0));
      if (!in2 && st.Q2) ro += T(STR.roGout).replace('{a}', N(Math.abs(st.Q2) * NC / EPS * omega(st.surf, st.r, st.x2) / (2 * TAU), 0));
    } else if (M === 'cage') {
      const Qs = st.obj === 'metal' ? st.Qs : 0; see(`c:${st.obj}:${st.E0}:${Qs}:${st.pz}`);
      const E = cageE(st.obj, st.E0, Qs, V(0, st.pz, 0)).length() / 1000;
      ro = T(STR.roC).replace('{E}', N(E, 1)).replace('{w}', st.obj !== 'none' && Math.abs(st.pz) < A_S ? T(STR.inside) : '');
    } else if (M === 'tip' && st.scene === 'balls') {
      const E1 = ballE(st.V, 10), E2 = ballE(st.V, st.R2), co = E2 > BD; see(`b:${st.V}:${st.R2}:${co ? 'co' : 'ok'}`);
      ro = T(STR.roB).replace('{E1}', N(E1, 2)).replace('{E2}', N(E2, 2)).replace('{Q1}', N(ballQ(st.V, 10), 0)).replace('{Q2}', N(ballQ(st.V, st.R2), 0)).replace('{R}', N(st.R2, 1)).replace('{c}', E1 > BD ? T(STR.corona1) : co ? T(STR.corona) : '');
    } else if (M === 'tip') {
      const Et = tipE(st.h, st.E0), co = st.h > 0 && Et > BD; see(`r:${st.h}:${st.E0}:${co ? 'co' : 'ok'}`);
      ro = st.h === 0 ? T(STR.roR0).replace('{E0}', N(st.E0, 0)) : T(STR.roR).replace('{E0}', N(st.E0, 0)).replace('{h}', N(st.h, 0)).replace('{Et}', N(Et, 2)).replace('{f}', N(tipFactor(st.h), 0)).replace('{c}', co ? T(STR.elmo) : '');
    } else if (st.setup === 'split') {
      see(`s:${st.rod ? 1 : 0}:${st.sep ? 1 : 0}:${st.qA}`);
      const a = st.qA < 0 ? T(STR.negC) : T(STR.neu), b = st.qA < 0 ? T(STR.posC) : T(STR.neu);
      ro = st.sep ? T(STR.roS).replace('{a}', a).replace('{b}', b) : 'A + B: ' + T(st.rod ? STR.polA : STR.neu);
    } else {
      see(`p:${st.q}:${st.hp}:${st.img ? 1 : 0}`);
      ro = T(STR.roP).replace('{F}', N(planeF(st.q, st.hp), 0)).replace('{q}', N(st.q, 0));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const path = (pts, style) => s.el('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(''), style });
    const axes = (x0, y0, x1, y1, xl, yl) => { line(x0, y1, x1, y1, 'stroke:var(--muted)'); line(x0, y0, x0, y1, 'stroke:var(--muted)'); s.txt(x1, y1 + 13, xl, 8.5, 'end', 'var(--muted)', 600); s.txt(x0 + 4, y0 + 4, yl, 8.5, 'start', 'var(--muted)', 600); };
    if (M === 'gauss') {
      s.txt(170, 13, T(st.surf === 'cube' ? STR.tGc : STR.tG), 9.5, 'middle', 'var(--muted)', 600);
      const Fm = fluxOf(6), X = r => 40 + r / 1.2 * 280, Y = f => 90 - f / Fm * 62;
      axes(40, 22, 320, 158, 'r (m)', 'Φ (V·m)'); line(40, 90, 320, 90, 'stroke:var(--muted);stroke-opacity:0.6');
      [0.4, 0.8].forEach(r => s.txt(X(r), 162, N(r, 1), 7.5, 'middle', 'var(--muted)', 500)); [-600, 0, 600].forEach(f => s.txt(36, Y(f) + 3, String(f), 7.5, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      const f = r => fluxOf(st.Q1 + (inside(st.surf, r, st.x2) ? st.Q2 : 0)), pts = []; for (let r = 0.01; r <= 1.2; r += 0.005) pts.push([X(r), Y(f(r))]);
      path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.6'); s.el('circle', { cx: X(st.r), cy: Y(f(st.r)), r: 3.5, style: 'fill:#c0392b' });
      line(X(st.x2), 22, X(st.x2), 158, 'stroke:#2f6fae;stroke-dasharray:3 3'); s.txt(X(st.x2) + 3, 30, 'Q₂', 8, 'start', '#2f6fae', 700);
    } else if (M === 'cage') {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600);
      const X = y => 40 + (y + 0.8) / 1.6 * 280, Em = 3 * 20 + 25, Y = e => 152 - e / Em * 125;
      axes(40, 22, 320, 152, 'y (m)', '|E| (kV/m)'); [-0.6, -0.3, 0, 0.3, 0.6].forEach(y => s.txt(X(y), 162, N(y, 1), 7.5, 'middle', 'var(--muted)', 500)); [0, 20, 40, 60, 80].forEach(e => s.txt(36, Y(e) + 3, String(e), 7.5, 'end', 'var(--muted)', 500));
      if (st.obj !== 'none') [-A_S, A_S].forEach(y => line(X(y), 22, X(y), 152, 'stroke:var(--muted);stroke-dasharray:3 3'));
      if (st.hide) return;
      const Qs = st.obj === 'metal' ? st.Qs : 0, pts = []; for (let y = -0.8; y <= 0.8001; y += 0.005) { if (Math.abs(Math.abs(y) - A_S) < 0.003) continue; pts.push([X(y), Y(cageE(st.obj, st.E0, Qs, V(0, y, 0)).length() / 1000)]); }
      const segs = []; let cur = []; pts.forEach((p, i) => { if (i && Math.abs(p[1] - pts[i - 1][1]) > 20) { segs.push(cur); cur = []; } cur.push(p); }); segs.push(cur); segs.forEach(sg => sg.length > 1 && path(sg, 'fill:none;stroke:#c0392b;stroke-width:1.6'));
      s.el('circle', { cx: X(st.pz), cy: Y(cageE(st.obj, st.E0, Qs, V(0, st.pz, 0)).length() / 1000), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'tip' && st.scene === 'balls') {
      s.txt(170, 13, T(STR.tB), 9.5, 'middle', 'var(--muted)', 600);
      const X = R => 40 + R / 10 * 280, Em = 10, Y = e => 152 - Math.min(e, Em) / Em * 125;
      axes(40, 22, 320, 152, 'R (cm)', 'E (MV/m)'); [2, 4, 6, 8].forEach(R => s.txt(X(R), 162, String(R), 7.5, 'middle', 'var(--muted)', 500)); [0, 5, 10].forEach(e => s.txt(36, Y(e) + 3, String(e), 7.5, 'end', 'var(--muted)', 500));
      line(40, Y(BD), 320, Y(BD), 'stroke:#e08a1e;stroke-dasharray:4 3'); s.txt(318, Y(BD) - 4, T(STR.bd), 8, 'end', '#e08a1e', 700);
      if (st.hide) return;
      if (st.V > 0) { const pts = []; for (let R = 0.3; R <= 10; R += 0.05) pts.push([X(R), Y(ballE(st.V, R))]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.5'); }
      (st.R2 === 10 ? [[10, '1 = 2']] : [[10, '1'], [st.R2, '2']]).forEach(([R, n]) => { s.el('circle', { cx: X(R), cy: Y(ballE(st.V, R)), r: 3.5, style: 'fill:#c0392b' }); s.txt(X(R) + 6, Math.max(38, Y(ballE(st.V, R)) - 5), n, 8, 'start', '#c0392b', 700); });
    } else if (M === 'tip') {
      s.txt(170, 13, T(STR.tR), 9.5, 'middle', 'var(--muted)', 600);
      const X = h => 40 + h / 20 * 280, Em = 10, Y = e => 152 - Math.min(e, Em) / Em * 125;
      axes(40, 22, 320, 152, 'h (m)', 'E (MV/m)'); [5, 10, 15].forEach(h => s.txt(X(h), 162, String(h), 7.5, 'middle', 'var(--muted)', 500)); [0, 5, 10].forEach(e => s.txt(36, Y(e) + 3, String(e), 7.5, 'end', 'var(--muted)', 500));
      line(40, Y(BD), 320, Y(BD), 'stroke:#e08a1e;stroke-dasharray:4 3'); s.txt(318, Y(BD) - 4, T(STR.bd), 8, 'end', '#e08a1e', 700);
      if (st.hide) return;
      const pts = [[X(0), Y(st.E0 / 1000)]]; for (let h = 1; h <= 20; h++) pts.push([X(h), Y(tipE(h, st.E0))]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.5');
      s.el('circle', { cx: X(st.h), cy: Y(st.h ? tipE(st.h, st.E0) : st.E0 / 1000), r: 3.5, style: 'fill:#c0392b' });
    } else if (st.setup === 'split') {
      s.txt(170, 13, T(STR.tS), 9.5, 'middle', 'var(--muted)', 600); line(40, 90, 300, 90, 'stroke:var(--muted)');
      [['A', st.sep ? st.qA : 0, 120], ['B', st.sep ? -st.qA : 0, 220]].forEach(([n, qv, x]) => { s.txt(x, 160, n, 10, 'middle', 'var(--text)', 700); if (st.hide) return; if (qv) s.el('rect', { x: x - 22, y: qv > 0 ? 40 : 90, width: 44, height: 50, style: `fill:${qv > 0 ? '#c0392b' : '#2f6fae'}` }); else s.txt(x, 86, '0', 10, 'middle', 'var(--muted)', 700); });
      s.txt(30, 50, '+', 12, 'middle', '#c0392b', 700); s.txt(30, 140, '−', 12, 'middle', '#2f6fae', 700);
    } else {
      s.txt(170, 13, T(STR.tP), 9.5, 'middle', 'var(--muted)', 600);
      const X = r => 40 + r / 1 * 280, sm = 5 / (TAU * 0.01), Y = sg => 28 - sg / sm * 120;
      axes(40, 22, 320, 152, T(STR.dist) + ' (m)', ''); line(40, 28, 320, 28, 'stroke:var(--muted)'); s.txt(44, 40, 'σ', 9, 'start', 'var(--muted)', 600);
      [0.25, 0.5, 0.75].forEach(r => s.txt(X(r), 162, N(r, 2), 7.5, 'middle', 'var(--muted)', 500));
      if (st.hide) return;
      const pts = []; for (let r = 0; r <= 1; r += 0.005) pts.push([X(r), Y(sigmaPlane(st.q, st.hp, r))]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.6');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'surf', 'r', 'Q1', 'Q2', 'x2', 'obj', 'E0', 'Qs', 'pz', 'scene', 'V', 'R2', 'h', 'setup', 'rod', 'sep', 'qA', 'q', 'hp', 'img'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('sep' in cfg && !('qA' in cfg)) st.qA = 0;
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const GC = V(0, 1.35, 0), CC0 = V(0, 0.95, 0), PLY = 1.1, PS = 2;
const CAM = { gauss: [V(2.3, 2.2, 3.7), V(0.45, 1.25, 0)], cage: [V(1.3, 1.75, 4.4), V(0, 0.92, 0)], balls: [V(0.3, 1.0, 2.4), V(0, 0.65, 0)], rod: [V(1.6, 2.4, 7.2), V(0, 1.9, 0)], split: [V(0.2, 1.1, 2.4), V(0.1, 0.6, 0)], plane: [V(1.3, 1.55, 3.6), V(0, 1.05, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.gauss[0], target: CAM.gauss[1], fov: 34, minDistance: 0.5, maxDistance: 14, designAspect: 1.6, maxPolar: Math.PI });
  const { scene, camera, controls } = bench;
  const G3 = { gauss: new THREE.Group(), cage: new THREE.Group(), balls: new THREE.Group(), rod: new THREE.Group(), split: new THREE.Group(), plane: new THREE.Group() }; Object.values(G3).forEach(g => scene.add(g));
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55 }, o));
  const segLines = (col, op = 1) => new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const setSegs = (ln, pts) => { ln.geometry.dispose(); ln.geometry = new THREE.BufferGeometry().setFromPoints(pts.length > 1 ? pts : [V(0, 0, 0), V(0, 0, 0)]); };
  const polyToSegs = (poly, out) => { for (let i = 0; i < poly.length - 1; i++) out.push(poly[i], poly[i + 1]); };
  const chargeBall = (rad) => new THREE.Mesh(new THREE.SphereGeometry(rad, 20, 14), mat(0xc0392b, { emissive: 0x000000 }));
  const setCharge = (m, q) => { m.visible = q !== 0; m.material.color.set(q > 0 ? 0xc0392b : 0x2f6fae); };
  const glow = () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xb9c8ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); return s; };
  const dotPool = (grp, n, rad) => { const geo = new THREE.SphereGeometry(rad, 8, 6), mP = mat(0xc0392b), mN = mat(0x2f6fae); const arr = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, mP); m.visible = false; grp.add(m); arr.push(m); } return { arr, mP, mN, set(list) { arr.forEach((m, i) => { const d = list[i]; m.visible = !!d; if (d) { m.position.copy(d.p); m.material = d.s > 0 ? mP : mN; } }); } }; };
  /* gauss */
  const q1M = chargeBall(0.045), q2M = chargeBall(0.045); q1M.position.copy(GC); G3.gauss.add(q1M, q2M);
  const surfMat = new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6 });
  const surfM = new THREE.Mesh(new THREE.SphereGeometry(0.6, 48, 32), surfMat); surfM.position.copy(GC); G3.gauss.add(surfM);
  const surfW = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x555555, transparent: true, opacity: 0.25 })); surfW.position.copy(GC); G3.gauss.add(surfW);
  const gLines = segLines(0xd9a21e, 0.85); G3.gauss.add(gLines);
  const lQ1 = bench.label(GC.clone(), { offset: V(0, 0.12, 0) }), lQ2 = bench.label(GC.clone(), { offset: V(0, 0.12, 0) });
  /* cage */
  const plateG = new THREE.BoxGeometry(1.9, 0.03, 1.9), pT = new THREE.Mesh(plateG, mat(0xc0392b, { transparent: true, opacity: 0.55 })), pB = new THREE.Mesh(plateG, mat(0x2f6fae, { transparent: true, opacity: 0.55 }));
  pT.position.set(0, CC0.y + 0.85, 0); pB.position.set(0, CC0.y - 0.85, 0); G3.cage.add(pT, pB);
  const shellM = new THREE.Mesh(new THREE.SphereGeometry(A_S, 48, 32), mat(0xb0b5bd, { metalness: 0.7, roughness: 0.3, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide })); shellM.position.copy(CC0); G3.cage.add(shellM);
  const meshM = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(A_S, 16, 10)), new THREE.LineBasicMaterial({ color: 0x6b7078 })); meshM.position.copy(CC0); G3.cage.add(meshM);
  const plastM = new THREE.Mesh(new THREE.SphereGeometry(A_S, 48, 32), mat(0xf0e6c8, { transparent: true, opacity: 0.45, depthWrite: false })); plastM.position.copy(CC0); G3.cage.add(plastM);
  const cLines = segLines(0xd9a21e, 0.9); G3.cage.add(cLines);
  const cDots = dotPool(G3.cage, 260, 0.012); const cFib = fib(260); const cHash = cFib.map((_, i) => ((i * 0.618034) % 1));
  const probe = new THREE.Mesh(new THREE.SphereGeometry(0.025, 14, 10), mat(0x2e8a4e, { emissive: 0x2e8a4e, emissiveIntensity: 0.4 })); G3.cage.add(probe);
  const probeStick = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.9, 6), mat(0x2e8a4e)); probeStick.rotation.z = Math.PI / 2; G3.cage.add(probeStick);
  const lProbe = bench.label(CC0.clone(), { offset: V(0.0, 0, 0) }), lPT = bench.label(V(0.95, CC0.y + 0.85, 0.95), { offset: V(0.06, 0.04, 0) }), lPB = bench.label(V(0.95, CC0.y - 0.85, 0.95), { offset: V(0.06, 0.04, 0) });
  /* balls */
  const BY = 0.75, BX1 = -0.55, BX2 = 0.55, BS = 2;   // 1 unit = 50 cm → R (cm) · 0.02
  const b1 = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), mat(0xc9ccd2, { metalness: 0.8, roughness: 0.25 })), b2 = b1.clone(); G3.balls.add(b1, b2);
  b1.scale.setScalar(10 * 0.02 * BS / 2); b1.position.set(BX1, BY, 0);
  [BX1, BX2].forEach(x => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, BY - 0.02, 10), mat(0xe8e0c8)); s.position.set(x, (BY - 0.02) / 2, 0); G3.balls.add(s); const f = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.02, 24), mat(0x555b66)); f.position.set(x, 0.01, 0); G3.balls.add(f); });
  const wire = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x8a5a2b })); G3.balls.add(wire);
  const bLines = segLines(0xd9a21e, 0.85); G3.balls.add(bLines); const bDots = dotPool(G3.balls, 160, 0.009);
  const corona2 = glow(); G3.balls.add(corona2); const corona1 = glow(); G3.balls.add(corona1);
  const lB1 = bench.label(V(BX1, BY, 0), { offset: V(0, -0.3, 0) }), lB2 = bench.label(V(BX2, BY, 0), { offset: V(0, -0.3, 0) });
  /* rod: 1 unit = 10 m */
  const RS = 0.1, ground = new THREE.Mesh(new THREE.CircleGeometry(6, 48), mat(0x6f8f4e, { roughness: 0.9 })); ground.rotation.x = -Math.PI / 2; ground.position.y = 0.005; G3.rod.add(ground);
  const cloudM = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.8, 0.5, 40), mat(0x4a4f5a, { transparent: true, opacity: 0.85, roughness: 1 })); cloudM.position.y = 4.4; G3.rod.add(cloudM);
  const mastM = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.04, 1, 10), mat(0x8a8f99, { metalness: 0.7, roughness: 0.3 })); G3.rod.add(mastM);
  const house = new THREE.Group(); { const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 0.6), mat(0xe8dcc8)); b.position.y = 0.25; const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.5, 0.35, 4, 1), mat(0xa0442c)); r.rotation.y = Math.PI / 4; r.scale.set(1.15, 1, 0.85); r.position.y = 0.675; house.add(b, r); } house.position.set(-1.9, 0, -0.9); G3.rod.add(house);
  const rLines = segLines(0x9aa3ad, 0.7), rLinesHit = segLines(0xe08a1e, 0.95); G3.rod.add(rLines, rLinesHit);
  const elmo = glow(); elmo.scale.setScalar(0.35); G3.rod.add(elmo);
  const lCloud = bench.label(V(0, 4.15, 2.2), { offset: V(0, 0, 0) }), lMast = bench.label(V(0, 1, 0), { offset: V(0.25, 0.1, 0) });
  /* split */
  const SR = 0.16, SY = 0.62, sA = new THREE.Mesh(new THREE.SphereGeometry(SR, 36, 24), mat(0xc9ccd2, { metalness: 0.8, roughness: 0.25 })), sB = sA.clone(); G3.split.add(sA, sB);
  const stA = new THREE.Group(), stB = new THREE.Group(); [stA, stB].forEach(g => { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, SY - SR, 10), mat(0xe8e0c8)); s.position.y = (SY - SR) / 2; const f = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.02, 24), mat(0x555b66)); f.position.y = 0.01; g.add(s, f); G3.split.add(g); });
  const glassRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.7, 16), mat(0xd8eef2, { transparent: true, opacity: 0.7, roughness: 0.1 })); glassRod.rotation.z = Math.PI / 2; G3.split.add(glassRod);
  const rodDots = dotPool(G3.split, 12, 0.011), sDots = dotPool(G3.split, 40, 0.014);
  const lA = bench.label(V(0, SY, 0), { offset: V(0, -0.24, 0) }), lB = bench.label(V(0, SY, 0), { offset: V(0, -0.24, 0) }), lRod = bench.label(V(0, SY, 0), { offset: V(0, 0.1, 0) });
  /* plane */
  const plateP = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.02, 64), mat(0xb0b5bd, { metalness: 0.7, roughness: 0.35, transparent: true, depthWrite: false })); plateP.position.y = PLY - 0.011; G3.plane.add(plateP);
  const sigCan = document.createElement('canvas'); sigCan.width = sigCan.height = 128; const sigMap = new THREE.CanvasTexture(sigCan); sigMap.colorSpace = THREE.SRGBColorSpace;
  const sigTex = new THREE.Mesh(new THREE.CircleGeometry(1.0, 64), new THREE.MeshBasicMaterial({ map: sigMap, transparent: true, opacity: 0.95, depthWrite: false })); sigTex.rotation.x = -Math.PI / 2; sigTex.position.y = PLY + 0.002; G3.plane.add(sigTex);
  const legP = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, PLY - 0.02, 10), mat(0x555b66)); legP.position.set(0.85, (PLY - 0.02) / 2, -0.3); G3.plane.add(legP);
  const qP = chargeBall(0.04), qI = chargeBall(0.04); qI.material = mat(0x2f6fae, { transparent: true, opacity: 0.8 }); G3.plane.add(qP, qI);
  const pLines = segLines(0xd9a21e, 0.9), pLinesI = segLines(0xd9a21e, 0.55); G3.plane.add(pLines, pLinesI);
  const lq = bench.label(V(0, PLY, 0), { offset: V(0, 0.1, 0) }), lImg = bench.label(V(0, PLY, 0), { offset: V(0, -0.1, 0) }), lPlate = bench.label(V(0.95, PLY, 0.3), { offset: V(0.1, 0.03, 0) });
  const ALL_L = [lQ1, lQ2, lProbe, lPT, lPB, lB1, lB2, lCloud, lMast, lA, lB, lRod, lq, lImg, lPlate];

  /* field-line tracer: E(p) → vector; returns polyline */
  const trace = (start, Ef, sign, ds, maxN, stop) => { const pts = [start.clone()]; let p = start.clone(); for (let i = 0; i < maxN; i++) { const e1 = Ef(p); if (e1.lengthSq() === 0) break; const mid = p.clone().addScaledVector(e1.normalize(), sign * ds / 2), e2 = Ef(mid); if (e2.lengthSq() === 0) break; p = p.clone().addScaledVector(e2.normalize(), sign * ds); pts.push(p); if (stop(p)) break; } return pts; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M0 = st.mode, M = M0 === 'tip' ? st.scene : M0 === 'ind' ? st.setup : M0;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G3).forEach(k => { G3[k].visible = k === M; });
    if (bench.table) bench.table.visible = M !== 'rod';
    const key = JSON.stringify([M, st.surf, st.r, st.Q1, st.Q2, st.x2, st.obj, st.E0, st.Qs, st.pz, st.V, st.R2, st.h, st.rod, st.sep, st.qA, st.q, st.hp, st.img, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    ALL_L.forEach(l => l.show(false));
    if (M === 'gauss') {
      const Q = [{ q: st.Q1, p: GC.clone() }, { q: st.Q2, p: GC.clone().add(V(st.x2, 0, 0)) }].filter(c => c.q !== 0);
      setCharge(q1M, st.Q1); setCharge(q2M, st.Q2); q2M.position.copy(GC).add(V(st.x2, 0, 0));
      const Ef = p => { const e = V(0, 0, 0); Q.forEach(c => { const d = p.clone().sub(c.p), r2 = Math.max(d.lengthSq(), 1e-6); e.addScaledVector(d, c.q / (r2 * Math.sqrt(r2))); }); return e; };
      const geo = st.surf === 'sphere' ? new THREE.SphereGeometry(st.r, 48, 32) : new THREE.BoxGeometry(2 * st.r, 2 * st.r, 2 * st.r, 16, 16, 16);
      const pos = geo.attributes.position, nor = geo.attributes.normal, col = new Float32Array(pos.count * 3), Eref = 1.2 / (st.r * st.r);
      for (let i = 0; i < pos.count; i++) { const p = V(pos.getX(i), pos.getY(i), pos.getZ(i)), n = V(nor.getX(i), nor.getY(i), nor.getZ(i)); const en = st.hide ? 0 : Ef(p.add(GC)).dot(n), s = Math.tanh(en / Eref), a = Math.abs(s), c = s > 0 ? [0.95 - 0.15 * a, 0.95 - 0.85 * a, 0.95 - 0.87 * a] : [0.95 - 0.88 * a, 0.95 - 0.7 * a, 0.95 - 0.25 * a]; col.set(c, i * 3); }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); surfM.geometry.dispose(); surfM.geometry = geo;
      surfW.geometry.dispose(); surfW.geometry = st.surf === 'sphere' ? new THREE.WireframeGeometry(new THREE.SphereGeometry(st.r, 16, 10)) : new THREE.EdgesGeometry(new THREE.BoxGeometry(2 * st.r, 2 * st.r, 2 * st.r));
      const segs = [], hasPos = Q.some(c => c.q > 0);
      Q.forEach((c, ci) => { const n = 6 * Math.abs(c.q); fib(n).forEach(dir => { const sg = Math.sign(c.q), start = c.p.clone().addScaledVector(dir, 0.06); let hit = false; const pl = trace(start, Ef, sg, 0.03, 260, p => { if (p.distanceTo(GC) > 2.4 || p.y < 0.03) return true; return Q.some((o, oi) => oi !== ci && p.distanceTo(o.p) < 0.05 && (hit = true)); }); if (sg < 0 && hasPos && hit) return; polyToSegs(pl, segs); }); });
      setSegs(gLines, segs);
      lQ1.retarget(GC.clone()); lQ1.text = 'Q₁'; lQ1.show(st.Q1 !== 0); lQ2.retarget(q2M.position.clone()); lQ2.text = 'Q₂'; lQ2.show(st.Q2 !== 0);
    } else if (M === 'cage') {
      const Qs = st.obj === 'metal' ? st.Qs : 0, Ef = p => cageE(st.obj, st.E0, Qs, p.clone().sub(CC0));
      shellM.visible = st.obj === 'metal'; meshM.visible = st.obj === 'mesh'; plastM.visible = st.obj === 'plastic';
      const segs = [], cond = st.obj === 'metal' || st.obj === 'mesh', top = CC0.y + 0.84, bot = CC0.y - 0.84, land = [];
      if (st.E0 > 0 || Qs) {
        if (st.E0 > 0) for (let rr = 0.1; rr < 0.9; rr += 0.15) for (let ph = 0, nph = Math.round(rr * 16); ph < nph; ph++) { const a = ph * TAU / nph + rr * 3, s0 = V(rr * Math.cos(a), top, rr * Math.sin(a)); const pl = trace(s0, Ef, 1, 0.02, 300, p => p.y < bot || Math.abs(p.x) > 0.95 || Math.abs(p.z) > 0.95 || (cond && p.distanceTo(CC0) < A_S + 0.004)); polyToSegs(pl, segs); const e = pl[pl.length - 1]; if (cond && e.distanceTo(CC0) < A_S + 0.03) land.push(e.clone().sub(CC0)); }
        if (cond && Qs === 0) land.forEach(l => { const s0 = CC0.clone().add(V(l.x, -l.y, l.z).setLength(A_S + 0.006)); polyToSegs(trace(s0, Ef, 1, 0.02, 300, p => p.y < bot || Math.abs(p.x) > 0.95 || Math.abs(p.z) > 0.95), segs); });
        if (cond && Qs > 0) fib(Math.round(Qs / 25)).forEach(d => { const s0 = CC0.clone().addScaledVector(d, A_S + 0.006); if (Ef(s0).dot(d) <= 0) return; polyToSegs(trace(s0, Ef, 1, 0.02, 300, p => p.y < bot || p.y > top || Math.abs(p.x) > 0.95 || Math.abs(p.z) > 0.95), segs); });
      }
      setSegs(cLines, st.hide ? [] : segs);
      const list = []; if (cond && !st.hide) { const sref = 3 * 20 + K * 300 * NC / (A_S * A_S) / 1000; cFib.forEach((d, i) => { const sg = -3 * st.E0 * d.y + (st.obj === 'metal' ? K * Qs * NC / (A_S * A_S) / 1000 : 0); if (Math.abs(sg) / sref * 1.6 > cHash[i]) list.push({ p: CC0.clone().addScaledVector(d, A_S + 0.008), s: sg }); }); }
      cDots.set(list);
      probe.position.set(0, CC0.y + st.pz, 0.0); probeStick.position.set(0.45, CC0.y + st.pz, 0);
      lProbe.retarget(probe.position.clone()); lProbe.text = st.hide ? T(STR.probe) : N(cageE(st.obj, st.E0, Qs, V(0, st.pz, 0)).length() / 1000, 1) + ' kV/m'; lProbe.show(true);
      lPT.text = '+'; lPB.text = '−'; lPT.show(true); lPB.show(true);
    } else if (M === 'balls') {
      const r2 = st.R2 * 0.02 * BS / 2, r1 = 10 * 0.02 * BS / 2; b2.scale.setScalar(r2); b2.position.set(BX2, BY, 0);
      const wp = []; for (let i = 0; i <= 30; i++) { const u = i / 30, x = BX1 + r1 + (BX2 - r2 - BX1 - r1) * u; wp.push(V(x, BY + 0.12 * Math.sin(Math.PI * u) - 0.0, 0)); } wire.geometry.dispose(); wire.geometry = new THREE.BufferGeometry().setFromPoints(wp);
      const segs = [], dots = [], show = !st.hide && st.V > 0;
      if (show) [[BX1, r1, 10], [BX2, r2, st.R2]].forEach(([x, rr, Rcm]) => { const n = Math.max(2, Math.round(ballQ(st.V, Rcm) / 2224 * 48)), c = V(x, BY, 0); fib(n).forEach(d => { const p0 = c.clone().addScaledVector(d, rr), p1 = c.clone().addScaledVector(d, rr + 0.32); if (p1.y < 0.02) return; segs.push(p0, p1); }); fib(Math.min(n, 80)).forEach(d => dots.push({ p: c.clone().addScaledVector(d, rr + 0.004), s: 1 })); });
      setSegs(bLines, segs); bDots.set(dots.slice(0, 160));
      corona2.visible = show && ballE(st.V, st.R2) > BD; corona2.position.copy(b2.position); corona2.scale.setScalar(r2 * 7 + 0.06);
      corona1.visible = show && ballE(st.V, 10) > BD; corona1.position.copy(b1.position); corona1.scale.setScalar(r1 * 5);
      lB1.retarget(b1.position.clone()); lB1.text = '10 cm'; lB2.retarget(b2.position.clone()); lB2.text = N(st.R2, 1) + ' cm'; lB1.show(true); lB2.show(true);
    } else if (M === 'rod') {
      const H = st.h; mastM.visible = H > 0; mastM.scale.y = Math.max(H, 0.01) * RS; mastM.position.y = H * RS / 2;
      const segs = [], hits = [];
      if (!st.hide && st.E0 > 0) {
        const m = H > 0 ? mast(H) : null, phi = (rho, z) => m ? m.phi(rho, z) : -z;
        const E2 = (x, z) => { const rho = Math.abs(x), d = 1e-3 * Math.max(1, Math.hypot(rho, z - H) * 2); const er = -(phi(rho + d, z) - phi(Math.max(rho - d, 0), z)) / (rho + d - Math.max(rho - d, 0)), ez = -(phi(rho, z + d) - phi(rho, z - d)) / (2 * d); return [Math.sign(x || 1) * er, ez]; };
        for (let x0 = 1.5; x0 <= 33; x0 += 3) {
          let x = x0, z = 40; const pl = [[x, z]]; let hit = false;
          for (let i = 0; i < 700; i++) { const dist = Math.hypot(Math.abs(x), z - H), ds = Math.min(0.5, Math.max(0.02, 0.08 * dist)); const [ex, ez] = E2(x, z), n = Math.hypot(ex, ez) || 1; x -= ex / n * ds; z -= ez / n * ds; pl.push([x, z]); if (z <= 0) { z = 0; pl[pl.length - 1][1] = 0; break; } if (H > 0 && Math.abs(x) < 0.25 && z < H + 0.05) { hit = true; break; } }
          for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.15, poly = pl.map(([px, pz]) => V(px * RS * Math.cos(a), pz * RS, px * RS * Math.sin(a))); polyToSegs(poly, hit ? hits : segs); }
        }
      }
      setSegs(rLines, segs); setSegs(rLinesHit, hits);
      elmo.visible = !st.hide && H > 0 && tipE(H, st.E0) > BD; elmo.position.set(0, H * RS + 0.03, 0);
      lCloud.text = T(STR.cloud); lCloud.show(true); lMast.retarget(V(0, H * RS, 0)); lMast.text = T(STR.mast); lMast.show(H > 0);
    } else if (M === 'split') {
      const xA = 0, xB = st.sep ? 0.62 : 2 * SR, rodX = -0.62; sA.position.set(xA, SY, 0); sB.position.set(xB, SY, 0); stA.position.x = xA; stB.position.x = xB;
      glassRod.visible = st.rod; glassRod.position.set(rodX - 0.2, SY, 0);
      rodDots.set(st.rod ? Array.from({ length: 12 }, (_, i) => ({ p: V(rodX - 0.5 + i * 0.05, SY + 0.03 * ((i % 2) ? 1 : -1), 0.026), s: 1 })) : []);
      const dots = [], ring = (c, side, n, s) => { for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 0.42; dots.push({ p: c.clone().add(V(side * Math.cos(a) * (SR + 0.01), Math.sin(a) * (SR + 0.01), 0.02 + 0.03 * (i % 2))), s }); } };
      if (!st.hide) {
        if (!st.sep && st.rod) { ring(sA.position, -1, 6, -1); ring(sB.position, 1, 6, 1); }
        else if (st.sep && st.qA < 0 && st.rod) { ring(sA.position, -1, 6, -1); fib(10).forEach(d => { if (Math.abs(d.z) < 0.9) dots.push({ p: sB.position.clone().addScaledVector(d, SR + 0.01), s: 1 }); }); }
        else if (st.sep && st.qA < 0) [[sA.position, -1], [sB.position, 1]].forEach(([c, s]) => fib(10).forEach(d => { if (Math.abs(d.z) < 0.9) dots.push({ p: c.clone().addScaledVector(d, SR + 0.01), s }); }));
      }
      sDots.set(dots);
      lA.retarget(sA.position.clone()); lA.text = 'A'; lB.retarget(sB.position.clone()); lB.text = 'B'; lA.show(true); lB.show(true); lRod.retarget(V(rodX - 0.2, SY, 0)); lRod.text = T(STR.glass); lRod.show(st.rod);
    } else {
      const yq = PLY + st.hp * PS, yi = PLY - st.hp * PS; qP.position.set(0, yq, 0); qI.position.set(0, yi, 0); qI.visible = st.img && !st.hide;
      const pq = V(0, yq, 0), pi = V(0, yi, 0), Ef = p => { const a = p.clone().sub(pq), b = p.clone().sub(pi); return a.multiplyScalar(1 / a.length() ** 3).addScaledVector(b, -1 / b.length() ** 3); };
      const segs = [], segsI = [];
      if (!st.hide) fib(4 * st.q + 8).forEach(d => { const pl = trace(pq.clone().addScaledVector(d, 0.05), Ef, 1, 0.02, 400, p => p.y <= PLY || p.distanceTo(pq) > 2.6); const e = pl[pl.length - 1]; if (e.y < PLY) e.y = PLY; polyToSegs(pl, segs); if (st.img) polyToSegs(pl.map(p => V(p.x, 2 * PLY - p.y, p.z)), segsI); });
      setSegs(pLines, segs); setSegs(pLinesI, segsI);
      const cx = sigCan.getContext('2d'), img = cx.createImageData(128, 128), smax = sigmaPlane(st.q, st.hp, 0);
      for (let j = 0; j < 128; j++) for (let i = 0; i < 128; i++) { const u = (i + 0.5) / 64 - 1, v = (j + 0.5) / 64 - 1, rho = Math.hypot(u, v) / PS, sv = st.hide ? 0 : Math.min(1, (sigmaPlane(st.q, st.hp, rho) / smax) ** 0.6), k = (j * 128 + i) * 4; img.data[k] = 190 - 165 * sv; img.data[k + 1] = 196 - 126 * sv; img.data[k + 2] = 204 - 40 * sv; img.data[k + 3] = 255; }
      cx.putImageData(img, 0, 0); sigMap.needsUpdate = true; plateP.material.opacity = sigTex.material.opacity = st.img && !st.hide ? 0.45 : 0.95;
      lq.retarget(pq.clone()); lq.text = '+q'; lq.show(true); lImg.retarget(pi.clone()); lImg.text = T(STR.mirror) + ' −q'; lImg.show(st.img && !st.hide); lPlate.text = T(STR.plate); lPlate.show(true);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.estat3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
