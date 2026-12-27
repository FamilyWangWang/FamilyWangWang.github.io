/* Mechanik – Raumfahrt: Satellitenbahnen, Hohmann-Transfer, Swing-by, Lagrange-Punkte (ES module). Not to scale.
   mode 'sat': circular orbit around the Earth (GM = 398 600 km³/s², R = 6371 km, sidereal day 23.934 h).
       alt 'iss' (h = 400 km), 'gps' (h = 20 200 km), 'geo' (r from T = 23.934 h, h ≈ 35 790 km); inclination inc 0 … 90°;
       t = 0 … 24 h. Satellite starts at t = 0 over (0° N, 0° E) moving north-east (ascending node at 0° E).
       Ground track: lat = asin(sin i · sin u), lon = atan2(cos i · sin u, cos u) − ω_E t, u = 2π t / T.
   mode 'hoh': Hohmann transfer from the Earth (1 AU, 365.25 d) to Mars (1.524 AU, 687 d) or Venus (0.723 AU, 224.7 d);
       transfer time = half the period of the ellipse with a = (1 + r)/2 (Kepler III). phi = angle of the target planet ahead
       of the Earth at launch (−90 … 90°); t = fraction of the flight time. Hit when |phi − phi_opt| ≤ 2° (Mars 44.3°,
       Venus −54.0°). Speeds: v = 29.78 km/s · √(2/r − 1/a) (vis-viva, r in AU).
   mode 'swing': gravity assist at Jupiter (GM/R = 1772 km²/s², moving with U = 13.1 km/s along +x). The probe comes from
       below with v∞ = 10 km/s relative to the planet; closest distance rp = 1 … 20 Jupiter radii; side 'behind' (passes
       behind the planet, turned towards its motion: gain) or 'front' (loss). Deflection δ = 2·asin(1/e), e = 1 + rp·v∞²/μ.
       view 'planet' (planet frame: equal speeds in and out) or 'sun' (Sun frame: v = U + v_rel).
   mode 'lag': circular restricted three-body problem in the rotating frame (unit distance, ω = 1), mass ratio μ:
       sys 'em' (Earth–Moon, μ = 0.01215) or 'demo' (μ = 0.1). Effective potential U = −(x² + y²)/2 − (1−μ)/r₁ − μ/r₂ as a
       surface; L1 … L5. pt selects a point; nudge: probe set 0.005 off the point at rest, integrated (RK4) for 25 time units
       (≈ 4 revolutions). Stable when it stays within 0.15 (L4/L5 for μ less than 0.0385, i.e. mass ratio below 1/25).
   apply(cfg) keys: mode, alt, inc, t, tgt, phi, side, rp, view, sys, pt, nudge, hide, reset, locked
   seen: sat 'o:<alt>:<inc>' · 'trk:<alt>:<inc>:<t>' · 'geo' (geo, inc 0) · 'fig8' (geo, inc ≥ 15, t = 24)
         hoh 'arr:<tgt>:<phi>' (t = 1) · 'hit:<tgt>' · swing 'sw:<side>:<rp>:<view>' · lag 'pt:<sys>:<pt>' ·
         'nd:<sys>:<pt>:stable|unstable'. Registers window.Sims.space3d(init). */
import { THREE, createBench, makeCanvasTexture, glowTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180, TAU = 2 * Math.PI;
const STR = {
  alt: L3('Bahn', '轨道', 'Orbit'), altO: { iss: L3('ISS (400 km)', 'ISS（400 km）', 'ISS (400 km)'), gps: L3('GPS (20 200 km)', 'GPS（20 200 km）', 'GPS (20 200 km)'), geo: L3('geostationär', '地球静止轨道', 'geostationary') },
  inc: L3('Bahnneigung gegen den Äquator (Grad)', '轨道倾角（相对赤道，度）', 'Inclination to the equator (degrees)'), t: L3('Zeit seit dem Start (Stunden)', '出发后的时间（小时）', 'Time since the start (hours)'),
  tgt: L3('Ziel', '目标', 'Target'), tgtO: { mars: L3('Mars', '火星', 'Mars'), venus: L3('Venus', '金星', 'Venus') },
  phi: L3('Vorsprung des Zielplaneten beim Start (Grad)', '出发时目标行星领先的角度（度）', 'Lead of the target planet at launch (degrees)'), f: L3('Flugzeit (Anteil)', '飞行时间（比例）', 'Flight time (fraction)'),
  side: L3('Vorbeiflug', '飞越方式', 'Fly-by'), sideO: { behind: L3('hinter dem Planeten', '从行星后方经过', 'behind the planet'), front: L3('vor dem Planeten', '从行星前方经过', 'in front of the planet') },
  rp: L3('kleinster Abstand (Jupiterradien)', '最近距离（木星半径）', 'Closest distance (Jupiter radii)'),
  view: L3('Bezugssystem', '参考系', 'Frame of reference'), viewO: { planet: L3('Planet', '行星', 'planet'), sun: L3('Sonne', '太阳', 'Sun') },
  sys: L3('System', '系统', 'System'), sysO: { em: L3('Erde–Mond', '地球–月球', 'Earth–Moon'), demo: L3('schwerer Begleiter (μ = 0,1)', '较重的伴星（μ = 0.1）', 'heavy companion (μ = 0.1)') },
  pt: L3('Punkt', '点', 'Point'), nudge: L3('Sonde leicht verschieben und loslassen', '把探测器稍微移开再放手', 'Shift the probe slightly and let go'),
  roSat: L3('Bahnradius {r} km · Geschwindigkeit {v} km/s · Umlaufzeit {T} · {n} Umläufe pro Tag', '轨道半径 {r} km · 速度 {v} km/s · 周期 {T} · 每天 {n} 圈', 'Orbit radius {r} km · speed {v} km/s · period {T} · {n} orbits per day'),
  min: L3('{x} min', '{x} 分钟', '{x} min'), h: L3('{x} h', '{x} 小时', '{x} h'),
  roHoh: L3('Flugdauer {d} Tage · Start: {v1} km/s statt {vE} km/s (Δv = {dv1}) · Ankunft: {v2} km/s, {tg} fliegt mit {vT} km/s (Δv = {dv2})', '飞行时间 {d} 天 · 出发：{v1} km/s 而不是 {vE} km/s（Δv = {dv1}）· 到达：{v2} km/s，{tg}的速度为 {vT} km/s（Δv = {dv2}）', 'Flight time {d} days · launch: {v1} km/s instead of {vE} km/s (Δv = {dv1}) · arrival: {v2} km/s, {tg} moves at {vT} km/s (Δv = {dv2})'),
  hit: L3(' · Treffer!', ' · 命中！', ' · Hit!'), miss: L3(' · verfehlt: {tg} ist {a}° {w}', ' · 未命中：{tg}{w} {a}°', ' · missed: {tg} is {a}° {w}'), ahead: L3('voraus', '在前方', 'ahead'), behindW: L3('zurück', '在后方', 'behind'),
  roSw: L3('Ablenkung {d}° · relativ zum Planeten: {vi} km/s → {vo} km/s · relativ zur Sonne: {si} km/s → {so} km/s ({g})', '偏转 {d}° · 相对行星：{vi} km/s → {vo} km/s · 相对太阳：{si} km/s → {so} km/s（{g}）', 'Deflection {d}° · relative to the planet: {vi} km/s → {vo} km/s · relative to the Sun: {si} km/s → {so} km/s ({g})'),
  gain: L3('{x} km/s schneller', '快了 {x} km/s', '{x} km/s faster'), loss: L3('{x} km/s langsamer', '慢了 {x} km/s', '{x} km/s slower'),
  roLagEm: L3('{p}: {d} km vom Mond entfernt{s}', '{p}：距月球 {d} km{s}', '{p}: {d} km from the Moon{s}'), roLagEm3: L3('{p}: auf der Mondbahn, dem Mond genau gegenüber{s}', '{p}：在月球轨道上，与月球正好相对{s}', '{p}: on the Moon’s orbit, exactly opposite the Moon{s}'),
  roLagEm45: L3('{p}: auf der Mondbahn, 60° {w} dem Mond{s}', '{p}：在月球轨道上，{w}月球 60°{s}', '{p}: on the Moon’s orbit, 60° {w} the Moon{s}'), before: L3('vor', '领先', 'ahead of'), after: L3('hinter', '落后', 'behind'),
  roLagD: L3('{p} · Lage im mitrotierenden System: x = {x}, y = {y}{s}', '{p} · 在随转参考系中的位置：x = {x}，y = {y}{s}', '{p} · position in the rotating frame: x = {x}, y = {y}{s}'),
  stable: L3(' · die Sonde bleibt in der Nähe (stabil)', ' · 探测器留在附近（稳定）', ' · the probe stays nearby (stable)'), unstable: L3(' · die Sonde entfernt sich (instabil)', ' · 探测器远离（不稳定）', ' · the probe drifts away (unstable)'),
  earth: L3('Erde', '地球', 'Earth'), sun: L3('Sonne', '太阳', 'Sun'), mars: L3('Mars', '火星', 'Mars'), venus: L3('Venus', '金星', 'Venus'), probe: L3('Sonde', '探测器', 'probe'), sat: L3('Satellit', '卫星', 'satellite'),
  jup: L3('Jupiter', '木星', 'Jupiter'), moon: L3('Mond', '月球', 'Moon'), big: L3('Hauptkörper', '主天体', 'main body'), small: L3('Begleiter', '伴星', 'companion'),
  tSat: L3('Bodenspur (Punkt unter dem Satelliten)', '星下点轨迹（卫星正下方的点）', 'Ground track (point below the satellite)'), tHoh: L3('Geschwindigkeiten um die Sonne (km/s)', '绕太阳的速度（km/s）', 'Speeds around the Sun (km/s)'),
  tSw: L3('Geschwindigkeiten relativ zur Sonne: v = U + v_rel', '相对太阳的速度：v = U + v_rel', 'Velocities relative to the Sun: v = U + v_rel'), tLag: L3('Draufsicht im mitrotierenden System', '随转参考系中的俯视图', 'Top view in the rotating frame'),
  bE: L3('Erde', '地球', 'Earth'), bS: L3('Start', '出发', 'launch'), bA: L3('Ankunft', '到达', 'arrival'), bT: L3('Ziel', '目标', 'target'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · nicht maßstäblich', '拖动：旋转视角 · 滚轮：缩放 · 未按比例', 'Drag: rotate · scroll: zoom · not to scale'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
const GM = 398600, RE = 6371, SID = 23.934, WE = 360 / SID;
export const satR = alt => alt === 'iss' ? RE + 400 : alt === 'gps' ? RE + 20200 : Math.cbrt(GM * (SID * 3600) ** 2 / (4 * Math.PI ** 2));
export const satV = r => Math.sqrt(GM / r);
export const satT = r => TAU * Math.sqrt(r ** 3 / GM) / 3600;   // hours
export function subPoint(alt, inc, t) {   // lat, lon (degrees, lon in −180 … 180)
  const u = TAU * t / satT(satR(alt)), i = inc * R;
  const lat = Math.asin(Math.sin(i) * Math.sin(u)) / R; let lon = Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) / R - WE * t;
  lon = ((lon + 180) % 360 + 360) % 360 - 180; return [lat, lon];
}
const PL = { mars: { r: 1.524, P: 686.98 }, venus: { r: 0.7233, P: 224.70 } }, VE = 29.78, YR = 365.25;
export const hohA = tgt => (1 + PL[tgt].r) / 2;
export const hohDays = tgt => 0.5 * hohA(tgt) ** 1.5 * YR;
export const phiOpt = tgt => 180 - 360 * hohDays(tgt) / PL[tgt].P;
const visViva = (r, a) => VE * Math.sqrt(2 / r - 1 / a);
function hohPos(tgt, f) {   // craft (r, angle in rad) at fraction f of the flight
  const a = hohA(tgt), rt = PL[tgt].r, e = Math.abs(rt - 1) / (rt + 1), out = rt > 1;
  const M = out ? Math.PI * f : Math.PI + Math.PI * f; let E = M; for (let k = 0; k < 30; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2)), r = a * (1 - e * Math.cos(E));
  return [r, out ? nu : nu - Math.PI];
}
const MU_J = 1772, UJ = 13.1, VINF = 10;
export function swing(side, rp) {
  const e = 1 + rp * VINF ** 2 / MU_J, d = 2 * Math.asin(1 / e), sg = side === 'behind' ? 1 : -1;
  const vo = [sg * VINF * Math.sin(d), VINF * Math.cos(d)], si = Math.hypot(UJ, VINF), so = Math.hypot(UJ + vo[0], vo[1]);
  return { e, d, vo, si, so };
}
function swingPath(side, rp, view) {   // points in Jupiter radii, planet frame or Sun frame (planet at origin at periapsis time)
  const { e } = swing(side, rp), a = MU_J / VINF ** 2, b = a * Math.sqrt(e * e - 1), sg = side === 'behind' ? -1 : 1;
  const ninf = Math.acos(-1 / e), vin = [Math.sin(ninf), e - 1 / e], rot = Math.PI / 2 - Math.atan2(vin[1], vin[0]);
  const c = Math.cos(rot), s = Math.sin(rot), tsc = Math.sqrt(a ** 3 / MU_J), Fm = Math.acosh((25 / a + 1) / e);
  const pts = [];
  for (let k = 0; k <= 160; k++) { const F = -Fm + 2 * Fm * k / 160, x = a * (e - Math.cosh(F)), y = b * Math.sinh(F), t = tsc * (e * Math.sinh(F) - F);
    let X = c * x - s * y, Y = s * x + c * y; X *= sg; if (view === 'sun') X += UJ * t; pts.push([X, Y, t]); }
  return pts;
}
export const LSYS = { em: 0.01215, demo: 0.1 };
function dOm(x, y, mu) { const r1 = Math.hypot(x + mu, y) ** 3, r2 = Math.hypot(x - 1 + mu, y) ** 3; return [x - (1 - mu) * (x + mu) / r1 - mu * (x - 1 + mu) / r2, y - (1 - mu) * y / r1 - mu * y / r2]; }
export function lagPts(mu) {
  const bis = (a, b) => { let fa = dOm(a, 0, mu)[0]; for (let k = 0; k < 80; k++) { const m = (a + b) / 2, fm = dOm(m, 0, mu)[0]; if (Math.sign(fm) === Math.sign(fa)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
  return { L1: [bis(-mu + 1e-3, 1 - mu - 1e-5), 0], L2: [bis(1 - mu + 1e-5, 2), 0], L3: [bis(-2, -mu - 1e-3), 0], L4: [0.5 - mu, Math.sqrt(3) / 2], L5: [0.5 - mu, -Math.sqrt(3) / 2] };
}
export function lagRun(mu, pt) {
  const P = lagPts(mu)[pt]; let s = [P[0] + 0.005, P[1], 0, 0]; const out = [[s[0], s[1]]], h = 0.01; let maxd = 0;
  const f = s => { const g = dOm(s[0], s[1], mu); return [s[2], s[3], g[0] + 2 * s[3], g[1] - 2 * s[2]]; };
  for (let k = 0; k < 2500; k++) {
    const k1 = f(s), k2 = f(s.map((v, i) => v + h / 2 * k1[i])), k3 = f(s.map((v, i) => v + h / 2 * k2[i])), k4 = f(s.map((v, i) => v + h * k3[i]));
    s = s.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    if (k % 4 === 3) out.push([s[0], s[1]]); maxd = Math.max(maxd, Math.hypot(s[0] - P[0], s[1] - P[1]));
    if (Math.hypot(s[0], s[1]) > 1.7 || Math.hypot(s[0] + mu, s[1]) < 0.03 || Math.hypot(s[0] - 1 + mu, s[1]) < 0.01) break;
  }
  return { path: out, stable: maxd < 0.15 };
}
const Ueff = (x, y, mu) => -(x * x + y * y) / 2 - (1 - mu) / Math.max(Math.hypot(x + mu, y), 1e-3) - mu / Math.max(Math.hypot(x - 1 + mu, y), 1e-3);
const lagH = (x, y, mu) => Math.max(0, Math.min(0.62, (Ueff(x, y, mu) + 2.2) / 0.75 * 0.62));

function makeFlat(init) {
  const st = Object.assign({ mode: 'sat', alt: 'iss', inc: 0, t: 0, tgt: 'mars', phi: 0, f: 0, side: 'behind', rp: 5, view: 'sun', sys: 'em', pt: 'L1', nudge: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab, num) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = num ? +v : v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(v / step) * step; st[k] = Math.round(st[k] * 1000) / 1000; }) });
    ctl.alt = seg('alt', ['iss', 'gps', 'geo'], v => T(STR.altO[v])); ctl.inc = sl('inc', 0, 90, 1, v => N(v, 0) + '°'); ctl.t = sl('t', 0, 24, 0.25, v => N(v, 2));
    ctl.tgt = seg('tgt', ['mars', 'venus'], v => T(STR.tgtO[v])); ctl.phi = sl('phi', -90, 90, 1, v => N(v, 0) + '°'); ctl.f = sl('f', 0, 1, 0.05, v => N(v * 100, 0) + ' %');
    ctl.side = seg('side', ['behind', 'front'], v => T(STR.sideO[v])); ctl.rp = sl('rp', 1, 20, 1, v => N(v, 0)); ctl.view = seg('view', ['planet', 'sun'], v => T(STR.viewO[v]));
    ctl.sys = seg('sys', ['em', 'demo'], v => T(STR.sysO[v])); ctl.pt = seg('pt', ['L1', 'L2', 'L3', 'L4', 'L5'], v => v); ctl.nudge = Controls.toggle({ label: () => T(STR.nudge), value: st.nudge, onChange: guard('nudge', v => { st.nudge = !!v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { sat: ['alt', 'inc', 't'], hoh: ['tgt', 'phi', 'f'], swing: ['side', 'rp', 'view'], lag: ['sys', 'pt', 'nudge'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'sat') {
      see(`o:${st.alt}:${st.inc}`); see(`trk:${st.alt}:${st.inc}:${st.t}`); if (st.alt === 'geo' && st.inc === 0) see('geo'); if (st.alt === 'geo' && st.inc >= 15 && st.t === 24) see('fig8');
      const r = satR(st.alt), P = satT(r);
      ro = T(STR.roSat).replace('{r}', N(Math.round(r / 10) * 10, 0)).replace('{v}', N(satV(r), 2)).replace('{T}', P < 2 ? T(STR.min).replace('{x}', N(P * 60, 1)) : T(STR.h).replace('{x}', N(P, 2))).replace('{n}', N(24 / P, P < 2 ? 1 : 2));
    } else if (M === 'hoh') {
      const a = hohA(st.tgt), rt = PL[st.tgt].r, v1 = visViva(1, a), v2 = visViva(rt, a), vT = VE / Math.sqrt(rt), diff = st.phi - phiOpt(st.tgt);
      if (st.f === 1) { see(`arr:${st.tgt}:${st.phi}`); if (Math.abs(diff) <= 2) see('hit:' + st.tgt); }
      const sgn = x => (x >= 0 ? '+' : '−') + N(Math.abs(x), 2) + ' km/s';
      ro = T(STR.roHoh).replace('{d}', N(hohDays(st.tgt), 0)).replace('{v1}', N(v1, 1)).replace('{vE}', N(VE, 1)).replace('{dv1}', sgn(v1 - VE)).replace('{v2}', N(v2, 1)).replace('{tg}', T(STR[st.tgt])).replace('{vT}', N(vT, 1)).replace('{dv2}', sgn(vT - v2));
      if (st.f === 1) ro += Math.abs(diff) <= 2 ? T(STR.hit) : T(STR.miss).replace('{tg}', T(STR[st.tgt])).replace('{a}', N(Math.abs(diff), 0)).replace('{w}', T(diff > 0 ? STR.ahead : STR.behindW));
    } else if (M === 'swing') {
      see(`sw:${st.side}:${st.rp}:${st.view}`);
      const s = swing(st.side, st.rp), g = s.so - s.si;
      ro = T(STR.roSw).replace('{d}', N(s.d / R, 0)).replace('{vi}', N(VINF, 1)).replace('{vo}', N(VINF, 1)).replace('{si}', N(s.si, 1)).replace('{so}', N(s.so, 1)).replace('{g}', T(g >= 0 ? STR.gain : STR.loss).replace('{x}', N(Math.abs(g), 1)));
    } else {
      const mu = LSYS[st.sys], P = lagPts(mu)[st.pt]; see(`pt:${st.sys}:${st.pt}`);
      let sfx = ''; if (st.nudge) { const r = lagRun(mu, st.pt); see(`nd:${st.sys}:${st.pt}:${r.stable ? 'stable' : 'unstable'}`); sfx = T(r.stable ? STR.stable : STR.unstable); }
      if (st.sys === 'em') {
        if (st.pt === 'L1' || st.pt === 'L2') ro = T(STR.roLagEm).replace('{p}', st.pt).replace('{d}', N(Math.round(Math.abs(P[0] - 1 + mu) * 384400 / 100) * 100, 0)).replace('{s}', sfx);
        else if (st.pt === 'L3') ro = T(STR.roLagEm3).replace('{p}', st.pt).replace('{s}', sfx);
        else ro = T(STR.roLagEm45).replace('{p}', st.pt).replace('{w}', T(st.pt === 'L4' ? STR.before : STR.after)).replace('{s}', sfx);
      } else ro = T(STR.roLagD).replace('{p}', st.pt).replace('{x}', N(P[0], 2)).replace('{y}', N(P[1], 2)).replace('{s}', sfx);
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const arrow = (x1, y1, x2, y2, col, w = 2) => { line(x1, y1, x2, y2, `stroke:${col};stroke-width:${w}`); const a = Math.atan2(y2 - y1, x2 - x1), L = 7; s.el('polygon', { points: [[x2, y2], [x2 - L * Math.cos(a - 0.4), y2 - L * Math.sin(a - 0.4)], [x2 - L * Math.cos(a + 0.4), y2 - L * Math.sin(a + 0.4)]].map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), style: `fill:${col}` }); };
    if (M === 'sat') {
      s.txt(170, 13, T(STR.tSat), 9.5, 'middle', 'var(--muted)', 600);
      const x0 = 30, y0 = 22, W = 280, H = 140, X = lon => x0 + (lon + 180) / 360 * W, Y = lat => y0 + (90 - lat) / 180 * H;
      s.el('rect', { x: x0, y: y0, width: W, height: H, style: 'fill:#dfeaf4;stroke:var(--muted)' });
      for (let lo = -150; lo <= 150; lo += 30) line(X(lo), y0, X(lo), y0 + H, `stroke:#b9c9d8;stroke-width:${lo === 0 ? 1.2 : 0.6}`);
      for (let la = -60; la <= 60; la += 30) line(x0, Y(la), x0 + W, Y(la), `stroke:#b9c9d8;stroke-width:${la === 0 ? 1.2 : 0.6}`);
      [[-180, '180°'], [-90, '90° W'], [0, '0°'], [90, '90° O'], [180, '180°']].forEach(([lo, t]) => s.txt(X(lo), y0 + H + 9, I18N.lang === 'de' ? t : t.replace(' O', ' E'), 7.5, 'middle', 'var(--muted)', 500));
      [[60, '60° N'], [0, '0°'], [-60, '60° S']].forEach(([la, t]) => s.txt(x0 - 3, Y(la) + 3, t, 7.5, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      const P = satT(satR(st.alt)), dt = Math.min(P / 120, 0.05); let d = '', prev = null;
      for (let tt = 0; tt <= st.t + 1e-9; tt += dt) { const [la, lo] = subPoint(st.alt, st.inc, tt); d += (prev == null || Math.abs(lo - prev) > 180 ? 'M' : 'L') + X(lo).toFixed(1) + ',' + Y(la).toFixed(1); prev = lo; }
      if (d) s.el('path', { d, style: 'fill:none;stroke:#c0392b;stroke-width:1.5' });
      const [la, lo] = subPoint(st.alt, st.inc, st.t); s.el('circle', { cx: X(lo), cy: Y(la), r: 3.5, style: 'fill:#c0392b;stroke:#fff' });
    } else if (M === 'hoh') {
      s.txt(170, 13, T(STR.tHoh), 9.5, 'middle', 'var(--muted)', 600);
      const a = hohA(st.tgt), rt = PL[st.tgt].r, vals = [[STR.bE, VE, '#2f6fae'], [STR.bS, visViva(1, a), '#c0392b'], [STR.bA, visViva(rt, a), '#c0392b'], [STR.bT, VE / Math.sqrt(rt), '#b5651d']];
      const Y = v => 150 - v * 3.3; line(40, 150, 320, 150, 'stroke:var(--muted)');
      [0, 10, 20, 30, 40].forEach(v => { s.txt(35, Y(v) + 3, String(v), 8, 'end', 'var(--muted)', 500); line(40, Y(v), 320, Y(v), 'stroke:var(--muted);stroke-opacity:0.25'); });
      vals.forEach(([lab, v, col], i) => { const x = 60 + i * 66; if (!st.hide || i === 0 || i === 3) s.el('rect', { x, y: Y(v), width: 40, height: 150 - Y(v), style: `fill:${col};opacity:0.85` }); s.txt(x + 20, 162, T(lab), 8.5, 'middle', 'var(--text)', 600); if (!st.hide) s.txt(x + 20, Y(v) - 3, N(v, 1), 8.5, 'middle', 'var(--text)', 700); });
    } else if (M === 'swing') {
      s.txt(170, 13, T(STR.tSw), 9.5, 'middle', 'var(--muted)', 600);
      const K = 4.2, ox = 60, oy = 120, sw = swing(st.side, st.rp);
      arrow(ox, oy, ox + UJ * K, oy, '#b5651d'); s.txt(ox + UJ * K + 5, oy + 13, 'U', 10, 'start', '#b5651d', 700);
      const ex = ox + UJ * K, ey = oy;
      arrow(ox, oy, ex, ey - VINF * K, '#2f6fae', 1.6); s.txt(ox + 10, oy - VINF * K * 0.55, T(STR.bS), 8.5, 'start', '#2f6fae', 700);
      if (!st.hide) { arrow(ex, ey, ex, ey - VINF * K, '#2f6fae', 1); arrow(ex, ey, ex + sw.vo[0] * K, ey - sw.vo[1] * K, '#c0392b', 1); arrow(ox, oy, ex + sw.vo[0] * K, ey - sw.vo[1] * K, '#c0392b', 2); s.txt(ex + sw.vo[0] * K + (sw.vo[0] < 0 ? -4 : 4), ey - sw.vo[1] * K + (sw.vo[1] < 0 ? 10 : -4), T(STR.bA), 8.5, sw.vo[0] < 0 ? 'end' : 'start', '#c0392b', 700);
        s.el('circle', { cx: ex, cy: ey, r: VINF * K, style: 'fill:none;stroke:var(--muted);stroke-dasharray:2 3' }); }
    } else {
      s.txt(170, 13, T(STR.tLag), 9.5, 'middle', 'var(--muted)', 600);
      const mu = LSYS[st.sys], K = 46, cx = 170, cy = 92, X = x => cx + x * K, Y = y => cy - y * K, P = lagPts(mu);
      s.el('circle', { cx: X(0), cy: Y(0), r: K, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 3' });
      s.el('circle', { cx: X(-mu), cy: Y(0), r: 6, style: 'fill:#2f6fae' }); s.el('circle', { cx: X(1 - mu), cy: Y(0), r: 3.5, style: 'fill:#9aa0a8' });
      Object.entries(P).forEach(([k, p]) => { s.el('circle', { cx: X(p[0]), cy: Y(p[1]), r: k === st.pt ? 3.6 : 2.4, style: `fill:${k === st.pt ? '#c0392b' : 'var(--text)'}` }); s.txt(X(p[0]) + (p[0] > 1 ? 5 : -5), Y(p[1]) + (p[1] > 0.1 ? -5 : p[1] < -0.1 ? 11 : -5), k, 8.5, p[0] > 1 ? 'start' : 'end', 'var(--text)', 700); });
      if (st.nudge && !st.hide) { const r = lagRun(mu, st.pt); s.el('path', { d: r.path.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(''), style: 'fill:none;stroke:#c0392b;stroke-width:1' }); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'alt', 'inc', 't', 'tgt', 'phi', 'f', 'side', 'rp', 'view', 'sys', 'pt', 'nudge'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function earthTex() {
  return makeCanvasTexture(1024, 512, (c, w, h) => {
    c.fillStyle = '#1f5fae'; c.fillRect(0, 0, w, h);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) { const x = rnd() * w, y = h * (0.15 + rnd() * 0.7), r = 18 + rnd() * 60; c.fillStyle = rnd() > 0.35 ? '#4f8f45' : '#b59a62'; c.beginPath();
      for (let k = 0; k <= 16; k++) { const a = k / 16 * TAU, rr = r * (0.6 + rnd() * 0.5); c.lineTo(x + Math.cos(a) * rr * 1.4, y + Math.sin(a) * rr); } c.fill(); }
    c.fillStyle = '#eef3f8'; c.fillRect(0, 0, w, h * 0.06); c.fillRect(0, h * 0.94, w, h * 0.06);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1; for (let k = 1; k < 12; k++) { c.beginPath(); c.moveTo(k * w / 12, 0); c.lineTo(k * w / 12, h); c.stroke(); } for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(0, k * h / 6); c.lineTo(w, k * h / 6); c.stroke(); }
    c.strokeStyle = '#ffffff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2); c.stroke();
    c.strokeStyle = '#ffcf3a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(w / 2, 0); c.lineTo(w / 2, h); c.stroke();
  });
}
const SE = 0.42;   // scene radius of the Earth in 'sat'
const CAM = { sat: [V(2.0, 1.4, 3.6), V(0, 0, 0)], hoh: [V(0, 6.6, 3.4), V(0, -0.4, 0.35)], swing: [V(0, 2.6, 2.3), V(0, 0, 0.1)], lag: [V(0.2, 3.4, 3.7), V(0.1, 0.05, 0.15)] };
const SATD = { iss: 0.7, gps: 1.55, geo: 2.25 };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.sat[0], target: CAM.sat[1], fov: 34, minDistance: 0.6, maxDistance: 20, designAspect: 1.6, background: 0x05070d, maxPolar: Math.PI });
  const { scene, camera, controls } = bench; bench.table.visible = false; scene.fog = null;
  const sp = []; let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 1200; i++) { const u = rnd() * 2 - 1, a = rnd() * TAU, r = 40; sp.push(Math.sqrt(1 - u * u) * Math.cos(a) * r, u * r, Math.sqrt(1 - u * u) * Math.sin(a) * r); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.08 })));
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const G = { sat: new THREE.Group(), hoh: new THREE.Group(), swing: new THREE.Group(), lag: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  const lineOf = (col, op = 1) => new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const setPts = (ln, pts) => { ln.geometry.dispose(); ln.geometry = new THREE.BufferGeometry().setFromPoints(pts); };
  const ball = (r, col, emis) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), new THREE.MeshStandardMaterial({ color: col, emissive: emis || 0x000000, emissiveIntensity: emis ? 0.9 : 0, roughness: 0.6 }));
  const glow = (col, s) => { const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); g.scale.set(s, s, 1); return g; };
  /* sat */
  const earth = new THREE.Group(); G.sat.add(earth);
  earth.add(new THREE.Mesh(new THREE.SphereGeometry(SE, 48, 32), new THREE.MeshStandardMaterial({ map: earthTex(), roughness: 0.8 })));
  const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, SE * 2.7, 6), new THREE.MeshBasicMaterial({ color: 0xbfc6d0 })); G.sat.add(axis);
  const track = lineOf(0xff5a3c); earth.add(track);
  const orbit = lineOf(0x9fd3ff, 0.7); G.sat.add(orbit);
  const satM = new THREE.Group(); satM.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.5 })));
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.004, 0.05), new THREE.MeshStandardMaterial({ color: 0x2b4f9e, metalness: 0.3 })); satM.add(panel); G.sat.add(satM);
  const nadir = lineOf(0xffffff, 0.35); G.sat.add(nadir);
  const sun1 = new THREE.DirectionalLight(0xffffff, 1.6); sun1.position.set(4, 2, 3); scene.add(sun1);
  const lSat = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) }), lEarth = bench.label(V(0, SE + 0.05, 0), { offset: V(0, 0.06, 0) });
  /* hoh */
  const AU = 1.25, sunB = ball(0.14, 0xffc640, 0xffa000); G.hoh.add(sunB); const sunG = glow(0xffb030, 0.9); G.hoh.add(sunG);
  const ring = (r, col, op) => { const pts = []; for (let k = 0; k <= 128; k++) pts.push(V(r * Math.cos(k / 128 * TAU), 0, -r * Math.sin(k / 128 * TAU))); const l = lineOf(col, op); setPts(l, pts); return l; };
  const ringE = ring(AU, 0x4f8fdf, 0.6); G.hoh.add(ringE); const ringT = lineOf(0xd07a3a, 0.6); G.hoh.add(ringT);
  const transfer = lineOf(0xff5a3c, 0.9); G.hoh.add(transfer); const flown = lineOf(0xffffff); G.hoh.add(flown);
  const eB = ball(0.06, 0x3a78c8), tB = ball(0.05, 0xc1440e), crB = ball(0.025, 0xffffff, 0xffffff); G.hoh.add(eB, tB, crB);
  const eStart = ball(0.03, 0x3a78c8); eStart.material.transparent = true; eStart.material.opacity = 0.35; const tStart = ball(0.025, 0xc1440e); tStart.material.transparent = true; tStart.material.opacity = 0.35; G.hoh.add(eStart, tStart);
  const lH = ['sun', 'earth', 'tgt', 'probe'].map((k, i) => bench.label(V(0, 0, 0), { offset: V(0, i === 3 ? -0.13 : 0.1, 0) }));
  /* swing */
  const SS = 0.035, jup = new THREE.Group(); G.swing.add(jup);
  jup.add(new THREE.Mesh(new THREE.SphereGeometry(SS, 24, 16), new THREE.MeshStandardMaterial({ map: makeCanvasTexture(256, 128, (c, w, h) => { ['#d9b48a', '#b9865a', '#e8d2b0', '#a8734a', '#e3c79f', '#c49468', '#efe0c4'].forEach((col, i, A) => { c.fillStyle = col; c.fillRect(0, i * h / A.length, w, h / A.length + 1); }); }), roughness: 0.7 })));
  jup.add(glow(0xffd9a0, 0.22));
  const jTrack = lineOf(0xd9b48a, 0.5); G.swing.add(jTrack); const jGhost = [0, 1].map(() => { const m = ball(SS, 0xd9b48a); m.material.transparent = true; m.material.opacity = 0.3; G.swing.add(m); return m; });
  const path = lineOf(0xffffff); G.swing.add(path);
  const arrIn = new THREE.ArrowHelper(V(0, 0, -1), V(0, 0, 0), 0.3, 0x4f8fdf, 0.08, 0.05), arrOut = new THREE.ArrowHelper(V(0, 0, -1), V(0, 0, 0), 0.3, 0xff5a3c, 0.08, 0.05), arrU = new THREE.ArrowHelper(V(1, 0, 0), V(0, 0, 0), 0.3, 0xd9b48a, 0.06, 0.04);
  G.swing.add(arrIn, arrOut, arrU);
  const lJ = bench.label(V(0, 0, 0), { offset: V(0, 0.1, 0) }), lP = bench.label(V(0, 0, 0), { offset: V(0, 0.08, 0) });
  /* lag */
  const LS = 1.0, NG = 110, lagGeo = new THREE.PlaneGeometry(3.4 * LS, 3.4 * LS, NG, NG); lagGeo.rotateX(-Math.PI / 2);
  lagGeo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(lagGeo.attributes.position.count * 3), 3));
  const surf = new THREE.Mesh(lagGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, side: THREE.DoubleSide, transparent: true, opacity: 0.92 })); G.lag.add(surf);
  const bigB = ball(0.09, 0x3a78c8), smB = ball(0.045, 0xbfc3c9); G.lag.add(bigB, smB);
  const lMark = ['L1', 'L2', 'L3', 'L4', 'L5'].map(k => { const m = ball(0.025, 0xffffff); G.lag.add(m); return { k, m, l: bench.label(V(0, 0, 0), { offset: V(0, 0.08, 0) }) }; });
  const lBig = bench.label(V(0, 0, 0), { offset: V(0, 0.14, 0) }), lSm = bench.label(V(0, 0, 0), { offset: V(0, 0.1, 0) });
  const lagPath = lineOf(0xff3a2a); G.lag.add(lagPath);
  const LP = (x, y, mu, dh = 0) => V(x * LS, lagH(x, y, mu) + dh, -y * LS);
  let mode0 = '', k0 = '', alt0 = '', mu0 = null;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; alt0 = ''; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    if (M === 'sat' && st.alt !== alt0) { alt0 = st.alt; camera.position.copy(CAM.sat[0].clone().multiplyScalar(SATD[st.alt])); controls.target.set(0, 0, 0); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    lSat.show(M === 'sat'); lEarth.show(M === 'sat'); lH.forEach(l => l.show(M === 'hoh')); lJ.show(M === 'swing'); lP.show(M === 'swing'); lMark.forEach(o => o.l.show(M === 'lag')); lBig.show(M === 'lag'); lSm.show(M === 'lag');
    const key = JSON.stringify([M, st.alt, st.inc, st.t, st.tgt, st.phi, st.f, st.side, st.rp, st.view, st.sys, st.pt, st.nudge, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'sat') {
      const r = satR(st.alt) / RE * SE, i = st.inc * R, P = satT(satR(st.alt));
      const pos = u => V(r * Math.cos(u), r * Math.sin(i) * Math.sin(u), -r * Math.cos(i) * Math.sin(u));
      const op = []; for (let k = 0; k <= 128; k++) op.push(pos(k / 128 * TAU)); setPts(orbit, op);
      earth.rotation.y = WE * st.t * R;
      const sp = pos(TAU * st.t / P); satM.position.copy(sp); satM.lookAt(0, 0, 0); setPts(nadir, [sp, sp.clone().setLength(SE)]); lSat.retarget(sp); lSat.text = T(STR.sat); lEarth.text = T(STR.earth);
      const tp = []; if (!st.hide) { const dt = Math.min(P / 120, 0.05); for (let tt = 0; tt <= st.t + 1e-9; tt += dt) { const [la, lo] = subPoint(st.alt, st.inc, tt); tp.push(V(Math.cos(la * R) * Math.cos(lo * R), Math.sin(la * R), -Math.cos(la * R) * Math.sin(lo * R)).multiplyScalar(SE * 1.006)); } }
      // ground track points are in Earth-fixed coordinates; a jump across the date line is fine on the sphere
      setPts(track, tp.length > 1 ? tp : [V(0, 0, 0), V(0, 0, 0)]);
    } else if (M === 'hoh') {
      const tgt = st.tgt, rt = PL[tgt].r, days = hohDays(tgt), at = (r, a) => V(r * AU * Math.cos(a), 0, -r * AU * Math.sin(a));
      ringT.geometry.dispose(); ringT.geometry = ring(rt, 0, 1).geometry; tB.material.color.set(tgt === 'mars' ? 0xc1440e : 0xe8c98a); tStart.material.color.copy(tB.material.color);
      const tp = []; for (let k = 0; k <= 80; k++) { const [r, a] = hohPos(tgt, k / 80); tp.push(at(r, a)); } setPts(transfer, tp);
      const fp = []; for (let k = 0; k <= 40; k++) { const [r, a] = hohPos(tgt, st.f * k / 40); fp.push(at(r, a).add(V(0, 0.004, 0))); } setPts(flown, fp);
      const aE = TAU * st.f * days / YR, aT = st.phi * R + TAU * st.f * days / PL[tgt].P, [rc, ac] = hohPos(tgt, st.f);
      eB.position.copy(at(1, aE)); tB.position.copy(at(rt, aT)); crB.position.copy(at(rc, ac)); eStart.position.copy(at(1, 0)); tStart.position.copy(at(rt, st.phi * R));
      [[V(0, 0, 0), STR.sun], [eB.position, STR.earth], [tB.position, STR[tgt]], [crB.position, STR.probe]].forEach(([p, s], k) => { lH[k].retarget(p.clone()); lH[k].text = T(s); });
      lH[3].show(st.f > 0.04 && st.f < 0.96); crB.visible = true;
    } else if (M === 'swing') {
      const pts = swingPath(st.side, st.rp, st.view), sc = p => V(p[0] * SS, 0, -p[1] * SS);
      setPts(path, pts.map(sc)); const t0 = pts[0][2], t1 = pts[pts.length - 1][2];
      jTrack.visible = st.view === 'sun'; jGhost.forEach(g => { g.visible = st.view === 'sun'; });
      if (st.view === 'sun') { setPts(jTrack, [V(UJ * t0 * SS, 0, 0), V(UJ * t1 * SS, 0, 0)]); jGhost[0].position.set(UJ * t0 * SS, 0, 0); jGhost[1].position.set(UJ * t1 * SS, 0, 0); }
      const sw = swing(st.side, st.rp), vin = st.view === 'sun' ? [UJ, VINF] : [0, VINF], vout = st.view === 'sun' ? [UJ + sw.vo[0], sw.vo[1]] : sw.vo, k = 0.022;
      const p0 = sc(pts[0]), p1 = sc(pts[pts.length - 1]);
      arrIn.position.copy(p0); arrIn.setDirection(V(vin[0], 0, -vin[1]).normalize()); arrIn.setLength(Math.hypot(...vin) * k, 0.07, 0.045);
      arrOut.position.copy(p1); arrOut.setDirection(V(vout[0], 0, -vout[1]).normalize()); arrOut.setLength(Math.hypot(...vout) * k, 0.07, 0.045); arrOut.visible = !st.hide;
      arrU.visible = st.view === 'sun'; arrU.position.set(0, 0, 0.12); arrU.setLength(UJ * k, 0.06, 0.04);
      lJ.retarget(V(0, 0, 0)); lJ.text = T(STR.jup); lP.retarget(p0); lP.text = T(STR.probe);
    } else {
      const mu = LSYS[st.sys];
      if (mu !== mu0) { mu0 = mu; const pa = lagGeo.attributes.position, ca = lagGeo.attributes.color, c = new THREE.Color();
        for (let k = 0; k < pa.count; k++) { const x = pa.getX(k) / LS, y = -pa.getZ(k) / LS, h = lagH(x, y, mu); pa.setY(k, h); c.setHSL(0.66 - 0.62 * h / 0.62, 0.55, 0.32 + 0.3 * h / 0.62); ca.setXYZ(k, c.r, c.g, c.b); }
        pa.needsUpdate = true; ca.needsUpdate = true; lagGeo.computeVertexNormals(); }
      bigB.position.copy(V(-mu * LS, 0.09, 0)); smB.position.copy(V((1 - mu) * LS, 0.05, 0));
      const P = lagPts(mu); lMark.forEach(o => { const p = P[o.k]; o.m.position.copy(LP(p[0], p[1], mu, 0.02)); o.m.material.color.set(o.k === st.pt ? 0xff3a2a : 0xffffff); o.l.retarget(o.m.position.clone()); o.l.text = o.k; });
      lBig.retarget(bigB.position.clone()); lBig.text = T(st.sys === 'em' ? STR.earth : STR.big); lSm.retarget(smB.position.clone()); lSm.text = T(st.sys === 'em' ? STR.moon : STR.small);
      lagPath.visible = st.nudge && !st.hide; if (lagPath.visible) setPts(lagPath, lagRun(mu, st.pt).path.map(p => LP(p[0], p[1], mu, 0.012)));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.space3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
