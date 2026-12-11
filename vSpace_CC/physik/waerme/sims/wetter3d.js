/* Wärmelehre – Wetter: Föhn, Wolkenbildung, Hoch und Tief, globale Zirkulation (ES module).
   Moist air parcel (modes 'foehn' and 'cloud'): ground temperature T0 (10 … 30 °C), relative humidity rh (30 … 100 %).
       Magnus e_s(T) = 6.112·exp(17.62·T/(243.12 + T)) hPa, pressure p(z) = 1013.25·exp(−z/8400 m). The water-vapour mixing
       ratio w = 0.622·e/(p − e) is kept while the parcel is unsaturated; it cools dry-adiabatically by 1 K per 100 m.
       Once T reaches the dew point (cloud base) it cools by 0.6 K per 100 m (moist-adiabatic, taken as constant) and
       the excess water condenses. Descending air warms by 1 K per 100 m with the water content it kept.
   mode 'foehn': mountain of height H (1000 … 3000 m); the parcel moves along the path s (0 windward foot, 0.5 summit,
       1 lee foot). mode 'cloud': thermal rising vertically to height z (0 … 3000 m).
   mode 'press': f-plane at 50° latitude (f = ±1.117·10⁻⁴ s⁻¹; 'N'/'S'), pressure p = 1013 ∓ 20 hPa·exp(−r²/R²),
       R = 500 km, ρ = 1.2 kg/m³; centre 'low' / 'high'. 8 parcels start at rest 800 km from the centre; dv/dt =
       −∇p/ρ − f·k×v − k_f·v with k_f = 1.5·10⁻⁴ s⁻¹ (fric on, near the ground) or 0. rot off sets f = 0. t = 0 … 48 h.
   mode 'circ': zonal-mean surface winds. ITCZ latitude 4° + 8°·cos(2π(month − 8)/12) (Aug 12° N, Feb 4° S); cell
       borders at the ITCZ, ±30° (+ half the ITCZ shift) and ±60°. rot on: NE/SE trades, westerlies, polar easterlies;
       rot off: one cell per hemisphere, surface wind straight towards the equator. lat = −80 … 80°.
   apply(cfg) keys: mode, T0, rh, H, s, z, center, hemi, rot, fric, t, month, lat, hide, reset, locked
   seen: 'f:<T0>:<rh>:<H>:<s>' · 'c:<T0>:<rh>:<z>:cloud|clear' · 'p:<center>:<hemi>:<rot 0|1>:<fric 0|1>:<t>' ·
         'h:<rot 0|1>:<month>:<lat>'. Registers window.Sims.wetter3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const TAU = 2 * Math.PI, RAD = Math.PI / 180;
const STR = {
  T0: L3('Temperatur am Boden (°C)', '地面温度（°C）', 'Temperature at the ground (°C)'), rh: L3('relative Luftfeuchte am Boden (%)', '地面相对湿度（%）', 'Relative humidity at the ground (%)'),
  H: L3('Höhe des Gebirges (m)', '山的高度（m）', 'Height of the mountains (m)'), s: L3('Weg des Luftpakets', '气团的路径', 'Path of the air parcel'), z: L3('Höhe des Luftpakets (m)', '气团高度（m）', 'Height of the air parcel (m)'),
  center: L3('Druckgebiet', '气压系统', 'Pressure system'), centerO: { low: L3('Tief', '低压', 'low'), high: L3('Hoch', '高压', 'high') },
  hemi: L3('Halbkugel', '半球', 'Hemisphere'), hemiO: { N: L3('Nord', '北', 'north'), S: L3('Süd', '南', 'south') },
  rot: L3('Erde dreht sich', '地球自转', 'Earth rotates'), fric: L3('Reibung am Boden', '地面摩擦', 'Friction at the ground'), t: L3('Zeit (h)', '时间（h）', 'Time (h)'),
  month: L3('Monat', '月份', 'Month'), lat: L3('Breite des Beobachters (° Nord, − = Süd)', '观察者的纬度（° 北纬，− = 南纬）', 'Latitude of the observer (° north, − = south)'),
  roF: L3('Höhe {z} m · Temperatur {T} °C · relative Luftfeuchte {rh} %{w}', '高度 {z} m · 温度 {T} °C · 相对湿度 {rh}%{w}', 'Height {z} m · temperature {T} °C · relative humidity {rh} %{w}'),
  inCloud: L3(' · in der Wolke', ' · 在云中', ' · inside the cloud'), raining: L3(' · in der Wolke, es regnet ab', ' · 在云中，正在降雨', ' · inside the cloud, it is raining out'),
  roC: L3('Höhe {z} m · Luftpaket {T} °C · Taupunkt {Td} °C · relative Luftfeuchte {rh} %{w}', '高度 {z} m · 气团 {T} °C · 露点 {Td} °C · 相对湿度 {rh}%{w}', 'Height {z} m · parcel {T} °C · dew point {Td} °C · relative humidity {rh} %{w}'),
  cloudOn: L3(' · Wolke', ' · 成云', ' · cloud'),
  roP: L3('Nach {t} h: Die Luft strömt {dir}{io} · Windgeschwindigkeit {v} m/s', '{t} h 后：空气{dir}{io} · 风速 {v} m/s', 'After {t} h: the air flows {dir}{io} · wind speed {v} m/s'),
  ccw: L3('gegen den Uhrzeigersinn um das Zentrum', '绕中心逆时针流动', 'anticlockwise around the centre'), cw: L3('im Uhrzeigersinn um das Zentrum', '绕中心顺时针流动', 'clockwise around the centre'),
  straightIn: L3('geradewegs ins Zentrum', '径直流向中心', 'straight into the centre'), straightOut: L3('geradewegs nach außen', '径直向外流', 'straight outwards'),
  inw: L3(' und spiralt nach innen', '，并螺旋向内', ' and spirals inwards'), outw: L3(' und spiralt nach außen', '，并螺旋向外', ' and spirals outwards'), along: L3(' etwa längs der Isobaren', '，大致沿等压线', ' roughly along the isobars'),
  start: L3('Die Luft ruht noch. Sie beginnt in Richtung des tieferen Drucks zu strömen.', '空气还静止着。它开始流向气压较低处。', 'The air is still at rest. It begins to flow towards lower pressure.'),
  roH: L3('Bei {lat}: {wind}{wx}', '在 {lat}：{wind}{wx}', 'At {lat}: {wind}{wx}'),
  wNE: L3('Wind aus Nordost (Nordost-Passat)', '东北风（东北信风）', 'wind from the north-east (north-east trade wind)'), wSE: L3('Wind aus Südost (Südost-Passat)', '东南风（东南信风）', 'wind from the south-east (south-east trade wind)'),
  wSW: L3('Wind aus Südwest (Westwindzone)', '西南风（西风带）', 'wind from the south-west (westerlies)'), wNW: L3('Wind aus Nordwest (Westwindzone)', '西北风（西风带）', 'wind from the north-west (westerlies)'),
  wPN: L3('Wind aus Nordost (polarer Ostwind)', '东北风（极地东风）', 'wind from the north-east (polar easterlies)'), wPS: L3('Wind aus Südost (polarer Ostwind)', '东南风（极地东风）', 'wind from the south-east (polar easterlies)'),
  wN: L3('Wind aus Norden', '北风', 'wind from the north'), wS: L3('Wind aus Süden', '南风', 'wind from the south'),
  wCalm: L3('kaum Wind (Kalmen an der ITC)', '几乎无风（赤道无风带）', 'hardly any wind (doldrums at the ITCZ)'), wHorse: L3('kaum Wind (Rossbreiten, Hochdruckgürtel)', '几乎无风（副热带高压带）', 'hardly any wind (horse latitudes, high-pressure belt)'),
  wxRain: L3(' · aufsteigende Luft: viel Regen', ' · 上升气流：降雨多', ' · rising air: much rain'), wxDry: L3(' · absinkende Luft: trocken, Wüstengürtel', ' · 下沉气流：干燥，沙漠带', ' · sinking air: dry, desert belt'), wxFront: L3(' · Tiefdruckgebiete der Polarfront bringen Regen', ' · 极锋上的低压带来降雨', ' · lows along the polar front bring rain'),
  itcz: L3('ITC', '热带辐合带', 'ITCZ'), latN: L3('{a}° N', '北纬 {a}°', '{a}° N'), latS: L3('{a}° S', '南纬 {a}°', '{a}° S'),
  tF: L3('Temperatur des Luftpakets auf seinem Weg', '气团沿途的温度', 'Temperature of the air parcel along its path'), tC: L3('Temperatur und Taupunkt des aufsteigenden Luftpakets', '上升气团的温度和露点', 'Temperature and dew point of the rising air parcel'),
  tP: L3('Abstand der Luftpakete vom Zentrum', '气团到中心的距离', 'Distance of the air parcels from the centre'), tH: L3('Bodenwind (Nordkomponente) nach Breite', '地面风（向北分量）随纬度的变化', 'Surface wind (northward component) versus latitude'),
  wind: L3('Luv', '迎风坡', 'windward'), lee: L3('Lee', '背风坡', 'lee'), summit: L3('Gipfel', '山顶', 'summit'), base: L3('Wolkenuntergrenze', '云底', 'cloud base'), dew: L3('Taupunkt', '露点', 'dew point'), temp: L3('Temperatur', '温度', 'temperature'),
  north: L3('Nord', '北', 'North'), parcel: L3('Luftpaket', '气团', 'air parcel'), month12: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  monthZ: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'], monthE: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
const GD = 0.01, GM = 0.006;
export const es = T => 6.112 * Math.exp(17.62 * T / (243.12 + T));
const tdOf = e => { const l = Math.log(e / 6.112); return 243.12 * l / (17.62 - l); };
export const pz = z => 1013.25 * Math.exp(-z / 8400);
const mix = (e, p) => 0.622 * e / (p - e), eOf = (w, p) => w * p / (0.622 + w);
export function lcl(T0, rh) {   // cloud base height (m); Infinity if above 6000 m
  const w = mix(rh / 100 * es(T0), pz(0)); let a = 0, b = 6000; const f = z => (T0 - GD * z) - tdOf(eOf(w, pz(z)));
  if (f(0) <= 0) return 0; if (f(b) > 0) return Infinity;
  for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m; } return (a + b) / 2;
}
export function rise(T0, rh, z) {   // {T, Td, rh, cloud, w}
  const w0 = mix(rh / 100 * es(T0), pz(0)), zl = lcl(T0, rh);
  if (z < zl) { const T = T0 - GD * z, e = eOf(w0, pz(z)); return { T, Td: tdOf(e), rh: 100 * e / es(T), cloud: false, w: w0 }; }
  const T = T0 - GD * zl - GM * (z - zl), e = es(T); return { T, Td: T, rh: 100, cloud: true, w: mix(e, pz(z)) };
}
export const mtn = (H, x) => H * Math.cos(Math.PI * x / 2) ** 2;   // x = −1 … 1
export function foehn(T0, rh, H, s) {   // s 0 … 1
  const x = 2 * s - 1, z = mtn(H, x);
  if (s <= 0.5) { const r = rise(T0, rh, z); return Object.assign(r, { z, rain: r.cloud }); }
  const top = rise(T0, rh, H), T = top.T + GD * (H - z), e = eOf(top.w, pz(z)), rhv = Math.min(100, 100 * e / es(T));
  return { T, Td: tdOf(e), rh: rhv, cloud: rhv >= 99.95, z, rain: false };
}
/* pressure systems */
const OM = 7.292e-5, F50 = 2 * OM * Math.sin(50 * RAD), RHO = 1.2, DP = 2000, RR = 5e5, KF = 1.5e-4, R0 = 8e5, DT = 300;
const pCache = {};
export function tracks(center, hemi, rot, fric) {
  const key = [center, hemi, rot, fric].join(); if (pCache[key]) return pCache[key];
  const f = rot ? (hemi === 'N' ? F50 : -F50) : 0, sg = center === 'low' ? -1 : 1, kf = fric ? KF : 0;
  const acc = (x, y, u, v) => { const r2 = x * x + y * y, g = sg * DP * Math.exp(-r2 / (RR * RR)) * (-2 / (RR * RR)); return [-(g * x) / RHO + f * v - kf * u, -(g * y) / RHO - f * u - kf * v]; };
  const out = [];
  for (let k = 0; k < 8; k++) {
    const a = k * TAU / 8 + 0.2; let s = [R0 * Math.cos(a), R0 * Math.sin(a), 0, 0]; const tr = [s.slice()];
    const d = s => { const [ax, ay] = acc(s[0], s[1], s[2], s[3]); return [s[2], s[3], ax, ay]; };
    for (let n = 0; n < 48 * 3600 / DT; n++) {
      if (Math.hypot(s[0], s[1]) < 3e4 && !rot) { s[2] = s[3] = 0; tr.push(s.slice()); continue; }
      const k1 = d(s), k2 = d(s.map((v, i) => v + k1[i] * DT / 2)), k3 = d(s.map((v, i) => v + k2[i] * DT / 2)), k4 = d(s.map((v, i) => v + k3[i] * DT));
      s = s.map((v, i) => v + DT / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); tr.push(s.slice());
    }
    out.push(tr);
  }
  return (pCache[key] = out);
}
export function pressState(center, hemi, rot, fric, t) {
  const tr = tracks(center, hemi, rot, fric), n = Math.round(t * 3600 / DT); let L = 0, rr = 0, sp = 0;
  tr.forEach(s => { const [x, y, u, v] = s[n]; L += x * v - y * u; rr += Math.hypot(x, y); sp += Math.hypot(u, v); });
  return { L: L / 8, r: rr / 8 / 1000, v: sp / 8 };
}
/* global circulation */
export const itcz = m => 4 + 8 * Math.cos(TAU * (m - 8) / 12);
export function surfWind(rot, month, lat) {   // {u east, v north, zone}
  const I = itcz(month), bN = 30 + I / 2, bS = -30 + I / 2;
  if (!rot) { const v = lat > I ? -Math.sin(Math.PI * (lat - I) / (90 - I)) : Math.sin(Math.PI * (lat - I) / (-90 - I)); return { u: 0, v, zone: Math.abs(lat - I) < 3 ? 'calm' : lat > I ? 'N' : 'S' }; }
  const bump = (a, b) => Math.sin(Math.PI * (lat - a) / (b - a));
  if (Math.abs(lat - I) < 3) return { u: 0, v: 0, zone: 'calm' };
  if (Math.abs(lat - bN) < 3 || Math.abs(lat - bS) < 3) return { u: 0, v: 0, zone: 'horse' };
  if (lat > I && lat < bN) { const k = bump(I, bN); return { u: -k, v: -0.6 * k, zone: 'NE' }; }
  if (lat < I && lat > bS) { const k = bump(bS, I); return { u: -k, v: 0.6 * k, zone: 'SE' }; }
  if (lat >= bN && lat < 60) { const k = bump(bN, 60); return { u: k, v: 0.4 * k, zone: 'SW' }; }
  if (lat <= bS && lat > -60) { const k = bump(-60, bS); return { u: k, v: -0.4 * k, zone: 'NW' }; }
  if (lat >= 60) { const k = bump(60, 90); return { u: -0.6 * k, v: -0.4 * k, zone: 'PN' }; }
  const k = bump(-90, -60); return { u: -0.6 * k, v: 0.4 * k, zone: 'PS' };
}
export function weather(month, lat) { const I = itcz(month), bN = 30 + I / 2, bS = -30 + I / 2; if (Math.abs(lat - I) <= 6) return 'rain'; if (Math.abs(lat - bN) <= 6 || Math.abs(lat - bS) <= 6) return 'dry'; if (Math.abs(lat) >= 45 && Math.abs(lat) <= 65) return 'front'; return ''; }

const latName = a => T(a >= 0 ? STR.latN : STR.latS).replace('{a}', N(Math.abs(a), 0));
function makeFlat(init) {
  const st = Object.assign({ mode: 'foehn', T0: 20, rh: 70, H: 3000, s: 0, z: 0, center: 'low', hemi: 'N', rot: true, fric: false, t: 0, month: 3, lat: 20, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const monthName = m => (I18N.lang === 'zh' ? STR.monthZ : I18N.lang === 'en' ? STR.monthE : STR.month12)[m - 1];
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.T0 = sl('T0', 10, 30, 1, v => N(v, 0)); ctl.rh = sl('rh', 30, 100, 5, v => N(v, 0)); ctl.H = sl('H', 1000, 3000, 500, v => N(v, 0));
    ctl.s = sl('s', 0, 1, 0.05, v => v < 0.5 ? T(STR.wind) : v > 0.5 ? T(STR.lee) : T(STR.summit)); ctl.z = sl('z', 0, 3000, 100, v => N(v, 0));
    ctl.center = seg('center', ['low', 'high'], v => T(STR.centerO[v])); ctl.hemi = seg('hemi', ['N', 'S'], v => T(STR.hemiO[v])); ctl.rot = tg('rot'); ctl.fric = tg('fric'); ctl.t = sl('t', 0, 48, 2, v => N(v, 0));
    ctl.month = sl('month', 1, 12, 1, v => monthName(v)); ctl.lat = sl('lat', -80, 80, 5, v => N(v, 0) + '°');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ foehn: ['T0', 'rh', 'H', 's'], cloud: ['T0', 'rh', 'z'], press: ['center', 'hemi', 'rot', 'fric', 't'], circ: ['rot', 'month', 'lat'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'foehn') {
      see(`f:${st.T0}:${st.rh}:${st.H}:${st.s}`); const r = foehn(st.T0, st.rh, st.H, st.s);
      ro = T(STR.roF).replace('{z}', N(Math.round(r.z / 10) * 10, 0)).replace('{T}', N(r.T, 1)).replace('{rh}', N(Math.min(100, r.rh), 0)).replace('{w}', r.rain ? T(STR.raining) : r.cloud ? T(STR.inCloud) : '');
    } else if (M === 'cloud') {
      const r = rise(st.T0, st.rh, st.z); see(`c:${st.T0}:${st.rh}:${st.z}:${r.cloud ? 'cloud' : 'clear'}`);
      ro = T(STR.roC).replace('{z}', N(st.z, 0)).replace('{T}', N(r.T, 1)).replace('{Td}', N(r.Td, 1)).replace('{rh}', N(Math.min(100, r.rh), 0)).replace('{w}', r.cloud ? T(STR.cloudOn) : '');
    } else if (M === 'press') {
      see(`p:${st.center}:${st.hemi}:${st.rot ? 1 : 0}:${st.fric ? 1 : 0}:${st.t}`);
      if (st.t === 0) ro = T(STR.start);
      else { const p = pressState(st.center, st.hemi, st.rot, st.fric, st.t), dr = p.r - R0 / 1000; let dir, io = '';
        if (!st.rot) dir = T(st.center === 'low' ? STR.straightIn : STR.straightOut);
        else { dir = T(p.L > 0 ? STR.ccw : STR.cw); io = !st.fric ? T(STR.along) : dr < 0 ? T(STR.inw) : T(STR.outw); }
        ro = T(STR.roP).replace('{t}', N(st.t, 0)).replace('{dir}', dir).replace('{io}', io).replace('{v}', N(p.v, 0)); }
    } else {
      see(`h:${st.rot ? 1 : 0}:${st.month}:${st.lat}`); const w = surfWind(st.rot, st.month, st.lat), wx = weather(st.month, st.lat);
      const wn = { NE: STR.wNE, SE: STR.wSE, SW: STR.wSW, NW: STR.wNW, PN: STR.wPN, PS: STR.wPS, N: STR.wN, S: STR.wS, calm: STR.wCalm, horse: STR.wHorse }[w.zone];
      ro = T(STR.roH).replace('{lat}', latName(st.lat)).replace('{wind}', T(wn)).replace('{wx}', !st.rot ? '' : wx === 'rain' ? T(STR.wxRain) : wx === 'dry' ? T(STR.wxDry) : wx === 'front' ? T(STR.wxFront) : '');
      if (!st.rot && w.zone === 'calm') ro = T(STR.roH).replace('{lat}', latName(st.lat)).replace('{wind}', T(STR.wCalm)).replace('{wx}', '');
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
    if (M === 'foehn') {
      s.txt(170, 13, T(STR.tF), 9.5, 'middle', 'var(--muted)', 600);
      const X = u => 40 + u * 280, Y = Tc => 150 - (Tc + 10) / 50 * 125;
      const mp = []; for (let u = 0; u <= 1.0001; u += 0.01) mp.push([X(u), 150 - mtn(st.H, 2 * u - 1) / 3000 * 60]); mp.push([X(1), 150], [X(0), 150]); path(mp, 'fill:var(--muted);fill-opacity:0.15;stroke:none');
      line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 22, 40, 150, 'stroke:var(--muted)'); s.txt(44, 28, 'T (°C)', 8.5, 'start', 'var(--muted)', 600);
      [-10, 0, 10, 20, 30, 40].forEach(Tc => { s.txt(36, Y(Tc) + 3, String(Tc), 7.5, 'end', 'var(--muted)', 500); line(40, Y(Tc), 320, Y(Tc), 'stroke:var(--muted);stroke-opacity:0.15'); });
      s.txt(X(0), 162, T(STR.wind), 8, 'start', 'var(--muted)', 600); s.txt(X(0.5), 162, T(STR.summit), 8, 'middle', 'var(--muted)', 600); s.txt(X(1), 162, T(STR.lee), 8, 'end', 'var(--muted)', 600);
      line(40, Y(st.T0), 320, Y(st.T0), 'stroke:#2f6fae;stroke-dasharray:3 3');
      if (st.hide) return;
      const pts = []; for (let u = 0; u <= st.s + 1e-9; u += 0.005) pts.push([X(u), Y(foehn(st.T0, st.rh, st.H, u).T)]); if (pts.length > 1) path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.6');
      s.el('circle', { cx: X(st.s), cy: Y(foehn(st.T0, st.rh, st.H, st.s).T), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'cloud') {
      s.txt(170, 13, T(STR.tC), 9.5, 'middle', 'var(--muted)', 600);
      const X = Tc => 40 + (Tc + 15) / 50 * 280, Y = z => 150 - z / 3000 * 125;
      line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 22, 40, 150, 'stroke:var(--muted)'); s.txt(318, 162, 'T (°C)', 8.5, 'end', 'var(--muted)', 600); s.txt(44, 28, 'z (m)', 8.5, 'start', 'var(--muted)', 600);
      [-10, 0, 10, 20].forEach(Tc => s.txt(X(Tc), 162, String(Tc), 7.5, 'middle', 'var(--muted)', 500)); [1000, 2000, 3000].forEach(z => s.txt(36, Y(z) + 3, String(z), 7.5, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      const pT = [], pD = []; for (let z = 0; z <= 3000; z += 25) { const r = rise(st.T0, st.rh, z); pT.push([X(r.T), Y(z)]); pD.push([X(r.Td), Y(z)]); }
      path(pD, 'fill:none;stroke:#2e8a4e;stroke-width:1.4;stroke-dasharray:4 2'); path(pT, 'fill:none;stroke:#c0392b;stroke-width:1.6');
      const r0 = rise(st.T0, st.rh, 0); s.txt(X(r0.Td) - 3, Y(0) - 5, T(STR.dew), 8, 'end', '#2e8a4e', 700); s.txt(X(r0.T) + 3, Y(0) - 5, T(STR.temp), 8, 'start', '#c0392b', 700);
      const zl = lcl(st.T0, st.rh); if (zl <= 3000) { line(40, Y(zl), 320, Y(zl), 'stroke:var(--muted);stroke-dasharray:3 3'); s.txt(46, Y(zl) < 42 ? Y(zl) + 10 : Y(zl) - 3, T(STR.base), 8, 'start', 'var(--muted)', 600); }
      s.el('circle', { cx: X(rise(st.T0, st.rh, st.z).T), cy: Y(st.z), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'press') {
      s.txt(170, 13, T(STR.tP), 9.5, 'middle', 'var(--muted)', 600);
      const X = t => 40 + t / 48 * 280, Y = r => 150 - r / 1200 * 125;
      line(40, 150, 320, 150, 'stroke:var(--muted)'); line(40, 22, 40, 150, 'stroke:var(--muted)'); s.txt(318, 162, 't (h)', 8.5, 'end', 'var(--muted)', 600); s.txt(44, 28, 'r (km)', 8.5, 'start', 'var(--muted)', 600);
      [12, 24, 36].forEach(t => s.txt(X(t), 162, String(t), 7.5, 'middle', 'var(--muted)', 500)); [400, 800, 1200].forEach(r => s.txt(36, Y(r) + 3, String(r), 7.5, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      const tr = tracks(st.center, st.hemi, st.rot, st.fric), pts = []; for (let n = 0; n <= Math.round(st.t * 3600 / DT); n += 6) { let r = 0; tr.forEach(q => { r += Math.hypot(q[n][0], q[n][1]); }); pts.push([X(n * DT / 3600), Y(Math.min(1200, r / 8 / 1000))]); }
      if (pts.length > 1) path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.6'); s.el('circle', { cx: X(st.t), cy: Y(Math.min(1200, pressState(st.center, st.hemi, st.rot, st.fric, st.t).r)), r: 3.5, style: 'fill:#c0392b' });
    } else {
      s.txt(170, 13, T(STR.tH), 9.5, 'middle', 'var(--muted)', 600);
      const X = l => 170 + l / 90 * 145, Y = v => 88 - v * 50;
      line(25, 88, 315, 88, 'stroke:var(--muted)'); line(X(0), 22, X(0), 150, 'stroke:var(--muted);stroke-opacity:0.4');
      [-60, -30, 0, 30, 60].forEach(l => s.txt(X(l), 162, l + '°', 7.5, 'middle', 'var(--muted)', 500)); s.txt(30, 40, '↑ N', 8, 'start', 'var(--muted)', 600); s.txt(30, 142, '↓ S', 8, 'start', 'var(--muted)', 600);
      if (st.hide) return;
      const I = itcz(st.month); line(X(I), 22, X(I), 150, 'stroke:#2e8a4e;stroke-dasharray:3 3'); s.txt(X(I) + 3, 30, T(STR.itcz), 8, 'start', '#2e8a4e', 700);
      const pts = []; for (let l = -89; l <= 89; l += 0.5) pts.push([X(l), Y(surfWind(st.rot, st.month, l).v)]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.6');
      s.el('circle', { cx: X(st.lat), cy: Y(surfWind(st.rot, st.month, st.lat).v), r: 3.5, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'T0', 'rh', 'H', 's', 'z', 'center', 'hemi', 'rot', 'fric', 't', 'month', 'lat'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { foehn: [V(0.3, 1.45, 3.9), V(0, 0.45, 0)], cloud: [V(1.6, 1.6, 3.4), V(0, 1.1, 0)], press: [V(0, 2.6, 2.4), V(0, 0.1, 0)], circ: [V(3.3, 1.7, 3.1), V(0, 1.15, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.foehn[0], target: CAM.foehn[1], fov: 34, minDistance: 0.6, maxDistance: 10, designAspect: 1.6, maxPolar: Math.PI });
  const { scene, camera, controls } = bench;
  const G3 = { foehn: new THREE.Group(), cloud: new THREE.Group(), press: new THREE.Group(), circ: new THREE.Group() }; Object.values(G3).forEach(g => scene.add(g));
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.7 }, o));
  const lineOf = (col, op = 1) => new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const segLines = (col, op = 1) => new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const setPts = (ln, pts) => { ln.geometry.dispose(); ln.geometry = new THREE.BufferGeometry().setFromPoints(pts.length > 1 ? pts : [V(0, 0, 0), V(0, 0, 0)]); };
  const puffGeo = new THREE.SphereGeometry(1, 14, 10), cloudMat = mat(0xffffff, { roughness: 1, transparent: true, opacity: 0.92 }), greyMat = mat(0x9aa0a8, { roughness: 1, transparent: true, opacity: 0.92 });
  const puffs = (grp, n) => { const arr = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(puffGeo, cloudMat); m.visible = false; grp.add(m); arr.push(m); } return arr; };
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  /* foehn: x −1.4 … 1.4, height 1 unit = 1000 m · 0.33 */
  const ZS = 0.33 / 1000, MW = 1.3;
  const mtnGeo = new THREE.PlaneGeometry(2 * MW, 1.4, 80, 20); mtnGeo.rotateX(-Math.PI / 2); const mtnM = new THREE.Mesh(mtnGeo, mat(0x7c8f5a, { flatShading: false, side: THREE.DoubleSide })); G3.foehn.add(mtnM);
  const snowM = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.08, 24), mat(0xffffff)); G3.foehn.add(snowM);
  const fParcel = new THREE.Mesh(new THREE.SphereGeometry(0.07, 20, 14), mat(0x7fb8ff, { transparent: true, opacity: 0.7 })); G3.foehn.add(fParcel);
  const fPath = lineOf(0xc0392b, 0.8); G3.foehn.add(fPath); const fCloud = puffs(G3.foehn, 26); const rain = segLines(0x3d7bd9, 0.8); G3.foehn.add(rain);
  const lWind = bench.label(V(-MW, 0, 0.5), { offset: V(0, 0.08, 0) }), lLee = bench.label(V(MW, 0, 0.5), { offset: V(0, 0.08, 0) }), lFP = bench.label(V(0, 0, 0), { offset: V(0, 0.14, 0) });
  /* cloud: vertical column, 1 unit = 1000 m · 0.6 */
  const CS = 0.6 / 1000, CY0 = 0.05;
  const groundC = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.06, 48), mat(0x8aa05e)); groundC.position.y = 0.03; G3.cloud.add(groundC);
  const field = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.065, 32), mat(0xc9a24a)); field.position.y = 0.032; G3.cloud.add(field);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffd34a })); sun.position.set(-1.4, 2.4, -1.2); G3.cloud.add(sun);
  const cParcel = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), mat(0xff9a6a, { transparent: true, opacity: 0.45, depthWrite: false })); G3.cloud.add(cParcel);
  const cCloud = puffs(G3.cloud, 30); const baseLine = lineOf(0x777777, 0.6); G3.cloud.add(baseLine);
  const scale = new THREE.Group(); G3.cloud.add(scale); [0, 1000, 2000, 3000].forEach(z => { const t = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.004, 0.004), mat(0x555555)); t.position.set(1.05, CY0 + z * CS, 0); scale.add(t); }); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 3000 * CS, 6), mat(0x555555)); pole.position.set(1.05, CY0 + 1500 * CS, 0); scale.add(pole);
  const lScale = [0, 1000, 2000, 3000].map(z => bench.label(V(1.05, CY0 + z * CS, 0), { offset: V(0.12, 0, 0) })), lCP = bench.label(V(0, 0, 0), { offset: V(0.25, 0.05, 0) });
  /* press: map disc, 1 unit = 1000 km */
  const MS = 1 / 1e6, mapR = 1.25;
  const presGeo = new THREE.CircleGeometry(mapR, 72, 0, TAU); { const g = new THREE.RingGeometry(0.001, mapR, 72, 36); presGeo.copy(g); } presGeo.rotateX(-Math.PI / 2);
  const presM = new THREE.Mesh(presGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide })); G3.press.add(presM);
  presGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(presGeo.attributes.position.count * 3), 3));
  const isob = segLines(0x333333, 0.55); G3.press.add(isob);
  const trackL = segLines(0xc0392b, 0.9); G3.press.add(trackL); const pBalls = []; for (let k = 0; k < 8; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), mat(0xc0392b)); G3.press.add(m); pBalls.push(m); }
  const northA = new THREE.ArrowHelper(V(0, 0, -1), V(mapR + 0.05, 0.02, 0.3), 0.3, 0x333333, 0.08, 0.05); G3.press.add(northA);
  const lN = bench.label(V(mapR + 0.05, 0.02, 0), { offset: V(0, 0.05, 0) }), lC = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) });
  /* circ: globe */
  const GR = 1.0, GY = 1.2, globe = new THREE.Group(); globe.position.y = GY; G3.circ.add(globe);
  const earthM = new THREE.Mesh(new THREE.SphereGeometry(GR, 64, 40), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })); globe.add(earthM);
  { const g = earthM.geometry, p = g.attributes.position, c = new Float32Array(p.count * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  const gridL = segLines(0x335577, 0.35); globe.add(gridL); { const pts = []; for (let la = -60; la <= 60; la += 30) for (let k = 0; k < 72; k++) { const a1 = k / 72 * TAU, a2 = (k + 1) / 72 * TAU, r = GR * 1.003 * Math.cos(la * RAD), y = GR * 1.003 * Math.sin(la * RAD); pts.push(V(r * Math.cos(a1), y, r * Math.sin(a1)), V(r * Math.cos(a2), y, r * Math.sin(a2))); } setPts(gridL, pts); }
  const itczRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.015, 8, 72), mat(0xffffff, { transparent: true, opacity: 0.85 })); itczRing.rotation.x = Math.PI / 2; globe.add(itczRing);
  const cellL = segLines(0xd9a21e, 0.95); globe.add(cellL);
  const NTR = 260, trGeo = new THREE.BufferGeometry(), trPos = new Float32Array(NTR * 3); trGeo.setAttribute('position', new THREE.BufferAttribute(trPos, 3));
  const tracers = new THREE.Points(trGeo, new THREE.PointsMaterial({ color: 0x0d2f66, size: 0.05 })); globe.add(tracers);
  const trSt = Array.from({ length: NTR }, (_, i) => ({ lat: -85 + 170 * rnd(i, 1), lon: TAU * rnd(i, 2), age: rnd(i, 3) * 6 }));
  const obsM = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 12), mat(0xc0392b)); globe.add(obsM);
  const lObs = bench.label(V(0, 0, 0), { offset: V(0.12, 0.06, 0) }), lItcz = bench.label(V(0, 0, 0), { offset: V(0.12, 0, 0) });
  const ALL_L = [lWind, lLee, lFP, ...lScale, lCP, lN, lC, lObs, lItcz];
  const gpos = (lat, lon, r = GR) => V(r * Math.cos(lat * RAD) * Math.cos(lon), r * Math.sin(lat * RAD), -r * Math.cos(lat * RAD) * Math.sin(lon));
  let mode0 = '', k0 = '', circOn = false, rotOn = true, monthNow = 3;
  bench.onFrame(dt => {
    if (!circOn) return; const d = Math.min(dt || 0.016, 0.05);
    trSt.forEach((p, i) => { const w = surfWind(rotOn, monthNow, p.lat); p.lat += w.v * 6 * d; p.lon += w.u * 0.11 * d / Math.max(0.2, Math.cos(p.lat * RAD)); p.age += d; if (p.age > 6 || Math.abs(p.lat) > 86 || (Math.abs(w.u) + Math.abs(w.v) < 0.02 && rnd(i, p.age) < 0.02)) { p.lat = -85 + 170 * Math.random(); p.lon = TAU * Math.random(); p.age = 0; } const q = gpos(p.lat, p.lon, GR * 1.015); trPos.set([q.x, q.y, q.z], i * 3); });
    trGeo.attributes.position.needsUpdate = true;
  });
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G3).forEach(k => { G3[k].visible = k === M; });
    if (bench.table) bench.table.visible = M !== 'press';
    circOn = M === 'circ' && !st.hide; rotOn = st.rot; monthNow = st.month; tracers.visible = circOn;
    const key = JSON.stringify([M, st.T0, st.rh, st.H, st.s, st.z, st.center, st.hemi, st.rot, st.fric, st.t, st.month, st.lat, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    ALL_L.forEach(l => l.show(false));
    if (M === 'foehn') {
      const p = mtnGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / MW, zz = p.getZ(i), ridge = Math.exp(-(zz * zz) / 0.8); p.setY(i, mtn(st.H, Math.max(-1, Math.min(1, x))) * ZS * (0.55 + 0.45 * ridge)); } p.needsUpdate = true; mtnGeo.computeVertexNormals();
      snowM.visible = st.H >= 2500; snowM.scale.set(1, 1, 1); snowM.position.set(0, st.H * ZS + 0.0, 0);
      const pos = u => { const x = (2 * u - 1) * MW; return V(x, mtn(st.H, 2 * u - 1) * ZS + 0.08, 0.35); };
      const path = []; for (let u = 0; u <= st.s + 1e-9; u += 0.01) path.push(pos(u)); setPts(fPath, st.hide ? [] : path);
      fParcel.position.copy(pos(st.s)); const r = foehn(st.T0, st.rh, st.H, st.s), tc = Math.max(0, Math.min(1, (r.T + 5) / 40)); fParcel.material.color.setRGB(0.35 + 0.6 * tc, 0.5, 0.95 - 0.6 * tc); if (st.hide) fParcel.material.color.set(0x7fb8ff);
      const zl = lcl(st.T0, st.rh), cl = [], rs = []; if (!st.hide && zl < st.H) { let i = 0; for (let u = 0; u <= 0.5; u += 0.02) { const z = mtn(st.H, 2 * u - 1); if (z < zl) continue; const c = pos(u); for (let k = 0; k < 2 && i < fCloud.length; k++, i++) cl.push([c.clone().add(V((rnd(i, 4) - 0.5) * 0.12, 0.02 + rnd(i, 5) * 0.1, (rnd(i, 6) - 0.5) * 0.5)), 0.06 + rnd(i, 7) * 0.05]); } const zb = zl * ZS; for (let k = 0; k < 40; k++) { const u = 0.08 + 0.38 * rnd(k, 8); if (mtn(st.H, 2 * u - 1) < zl) continue; const c = pos(u); const xx = c.x + (rnd(k, 9) - 0.5) * 0.08, zz = 0.35 + (rnd(k, 10) - 0.5) * 0.5, y1 = c.y - 0.02, gy = mtn(st.H, Math.max(-1, Math.min(1, xx / MW))) * ZS * 0.8; rs.push(V(xx, y1, zz), V(xx, Math.max(gy, y1 - 0.25), zz)); } void zb; }
      fCloud.forEach((m, i) => { const c = cl[i]; m.visible = !!c; if (c) { m.position.copy(c[0]); m.scale.setScalar(c[1]); m.material = cloudMat; } }); setPts(rain, rs);
      lWind.retarget(V(-MW + 0.15, 0.02, 0.55)); lWind.text = T(STR.wind); lLee.retarget(V(MW - 0.15, 0.02, 0.55)); lLee.text = T(STR.lee); [lWind, lLee].forEach(l => l.show(true));
      lFP.retarget(fParcel.position.clone()); lFP.text = st.hide ? T(STR.parcel) : N(r.T, 1) + ' °C'; lFP.show(true);
    } else if (M === 'cloud') {
      const r = rise(st.T0, st.rh, st.z), zl = lcl(st.T0, st.rh), y = CY0 + st.z * CS; cParcel.position.set(0, y + 0.12, 0); cParcel.visible = !(r.cloud && !st.hide);
      const tc = Math.max(0, Math.min(1, (r.T + 5) / 40)); cParcel.material.color.setRGB(0.4 + 0.6 * tc, 0.55, 1 - 0.6 * tc);
      const cl = []; if (r.cloud && !st.hide) { const top = y + 0.15, base = CY0 + zl * CS; for (let i = 0; i < cCloud.length; i++) { const h = rnd(i, 1), rad = 0.07 + 0.06 * (1 - h) + 0.03 * rnd(i, 2), yy = base + rad * 0.85 + h * Math.max(0.02, top - base - rad), a = rnd(i, 3) * TAU, rr = (0.06 + 0.26 * (1 - h)) * rnd(i, 4) ** 0.5; cl.push([V(rr * Math.cos(a), yy, rr * Math.sin(a)), rad]); } }
      cCloud.forEach((m, i) => { const c = cl[i]; m.visible = !!c; if (c) { m.position.copy(c[0]); m.scale.setScalar(c[1]); } });
      setPts(baseLine, !st.hide && zl <= 3000 && r.cloud ? [V(-0.6, CY0 + zl * CS, 0.5), V(0.6, CY0 + zl * CS, 0.5)] : []);
      lScale.forEach((l, i) => { l.text = (i * 1000) + ' m'; l.show(true); }); lCP.retarget(cParcel.position.clone()); lCP.text = st.hide ? T(STR.parcel) : N(r.T, 1) + ' °C'; lCP.show(true);
    } else if (M === 'press') {
      const sg = st.center === 'low' ? -1 : 1, pos = presGeo.attributes.position, col = presGeo.attributes.color;
      for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), zz = pos.getZ(i), r = Math.hypot(x, zz) / MS, d = sg * Math.exp(-r * r / (RR * RR)); pos.setY(i, d * 0.25); const c = 0.5 + 0.5 * d; col.setXYZ(i, 0.35 + 0.55 * c, 0.5 + 0.2 * (1 - Math.abs(d)), 0.9 - 0.55 * c); }
      pos.needsUpdate = true; col.needsUpdate = true; presGeo.computeVertexNormals();
      const iso = []; for (let dp = 4; dp < 20; dp += 4) { const r = RR * Math.sqrt(Math.log(20 / dp)) * MS, y = sg * dp / 20 * 0.25 + 0.004; for (let k = 0; k < 64; k++) { const a1 = k / 64 * TAU, a2 = (k + 1) / 64 * TAU; iso.push(V(r * Math.cos(a1), y, r * Math.sin(a1)), V(r * Math.cos(a2), y, r * Math.sin(a2))); } } setPts(isob, iso);
      const tr = tracks(st.center, st.hemi, st.rot, st.fric), n = Math.round(st.t * 3600 / DT), segs = [], hgt = (x, y) => sg * Math.exp(-(x * x + y * y) / (RR * RR)) * 0.25 + 0.015;
      tr.forEach((q, k) => { for (let j = 0; j < n; j += 2) { const a = q[j], b = q[Math.min(n, j + 2)]; if (Math.hypot(a[0], a[1]) > 1.25e6 || Math.hypot(b[0], b[1]) > 1.25e6) continue; segs.push(V(a[0] * MS, hgt(a[0], a[1]), -a[1] * MS), V(b[0] * MS, hgt(b[0], b[1]), -b[1] * MS)); } const c = q[n]; pBalls[k].visible = Math.hypot(c[0], c[1]) < 1.25e6; pBalls[k].position.set(c[0] * MS, hgt(c[0], c[1]), -c[1] * MS); });
      setPts(trackL, st.hide ? [] : segs); if (st.hide) pBalls.forEach((b, k) => { const c = tr[k][0]; b.visible = true; b.position.set(c[0] * MS, hgt(c[0], c[1]), -c[1] * MS); });
      lN.text = T(STR.north); lN.retarget(V(mapR + 0.05, 0.02, 0.0)); lN.show(true); lC.retarget(V(0, sg * 0.25, 0)); lC.text = st.center === 'low' ? 'T' : 'H'; if (I18N.lang === 'en') lC.text = st.center === 'low' ? 'L' : 'H'; if (I18N.lang === 'zh') lC.text = st.center === 'low' ? '低' : '高'; lC.show(true);
      northA.visible = true;
    } else {
      const I = itcz(st.month), g = earthM.geometry, p = g.attributes.position, c = g.attributes.color, bN = 30 + I / 2, bS = -30 + I / 2;
      for (let i = 0; i < p.count; i++) { const lat = Math.asin(Math.max(-1, Math.min(1, p.getY(i) / GR))) / RAD; let col = [0.22, 0.45, 0.72]; if (st.rot && !st.hide) { if (Math.abs(lat - I) < 6) col = [0.18, 0.55, 0.3]; else if (Math.abs(lat - bN) < 6 || Math.abs(lat - bS) < 6) col = [0.85, 0.72, 0.42]; } if (Math.abs(lat) > 70) col = [0.92, 0.94, 0.97]; c.setXYZ(i, ...col); } c.needsUpdate = true;
      itczRing.visible = !st.hide; itczRing.scale.setScalar(GR * Math.cos(I * RAD) * 1.01); itczRing.position.y = GR * Math.sin(I * RAD);
      const cells = []; if (!st.hide) { const lon = -0.5, ring = (a, b, h) => { const pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40, la = a + (b - a) * u; pts.push(gpos(la, lon, GR * 1.02)); } for (let k = 0; k <= 40; k++) { const u = k / 40, la = b + (a - b) * u; pts.push(gpos(la, lon, GR * (1.02 + h))); } pts.push(pts[0]); for (let k = 0; k < pts.length - 1; k++) cells.push(pts[k], pts[k + 1]); };
        if (st.rot) [[I, bN], [bN, 60], [60, 89], [bS, I], [-60, bS], [-89, -60]].forEach(([a, b]) => ring(a, b, 0.12)); else [[I, 89], [-89, I]].forEach(([a, b]) => ring(a, b, 0.14)); }
      setPts(cellL, cells);
      obsM.position.copy(gpos(st.lat, 0.4, GR * 1.04)); obsM.lookAt(globe.localToWorld(gpos(st.lat, 0.4, GR * 2))); obsM.rotateX(Math.PI / 2);
      lObs.retarget(globe.localToWorld(gpos(st.lat, 0.4, GR * 1.06))); lObs.text = latName(st.lat); lObs.show(true);
      lItcz.retarget(globe.localToWorld(gpos(I, 0.9, GR * 1.03))); lItcz.text = T(STR.itcz); lItcz.show(!st.hide);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.wetter3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
