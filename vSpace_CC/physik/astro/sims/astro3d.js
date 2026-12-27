/* Astronomie – Erde, Mond und Himmel / 地球、月球与星空 / Earth, Moon and sky (ES module). Sizes and distances are not to scale.
   Day and night are drawn with a shader: each point of a sphere is bright if it faces the Sun (dot(normal, sunDir) > 0).
   mode 'day': the Earth at an equinox (declination 0, axis drawn upright), sunlight from +x. utc 0 … 23 h turns the Earth.
       Local solar time t = UTC + λ / 15 h; at an equinox a place has day iff 6 h ≤ t < 18 h (geometric, no refraction).
       Cities (λ, φ): Berlin 13.4° E / 52.5° N, Peking 116.4° E / 39.9° N, New York 74.0° W / 40.7° N, Sydney 151.2° E / 33.9° S.
   mode 'moon': Sun light from +x, Moon on its orbit at phase angle a (0 new moon … 180 full moon), counter-clockwise seen from
       the north. Lit fraction k = (1 − cos a) / 2; waxing (0 < a < 180) lit on the right as seen from the northern hemisphere;
       the Moon is highest in the sky at about 12 h + a / 15 h local time.
   mode 'season': Sun in the centre, the Earth on its orbit at one of four dates, axis tilt ε = 23.44° (tilt toggle: ε = 0).
       Declination δ = asin(sin ε · cos θ), θ = orbit angle from the June solstice. Noon altitude h = 90° − |φ − δ|;
       day length 2 H₀ / 15° h with cos H₀ = −tan φ · tan δ (clamped: polar day 24 h, polar night 0 h; no refraction).
   mode 'sky': celestial sphere for an observer at latitude slat (0, 50 or 90° N); lst = local sidereal time 0 … 23 h.
       A star (α, δ) has hour angle H = lst − α. Celestial pole at altitude φ in the north. Circumpolar iff δ > 90° − φ.
       Stars: Polaris; Big Dipper (7); Cassiopeia (5); Orion (7) with J2000 coordinates (rounded).
   apply(cfg) keys: mode, utc, ph, date, lat, tilt, slat, lst, trails, hide, reset, locked (any of 'utc','ph','date','lat','tilt','slat','lst','trails')
   seen: day 'utc:<h>', 'dn:<B><P><N><S>' (1 = day) · moon 'ph:<a>' · season 's:<date>:<lat>:<tilt 1|0>' · sky 'k:<slat>:<lst>', 'tr:<slat>'.
   Registers window.Sims.astro3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { sprite } from '../../../mathe/vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180, EPS = 23.44;
const STR = {
  utc: L3('Weltzeit (UTC)', '世界时（UTC）', 'Universal time (UTC)'), ph: L3('Stellung des Mondes', '月球位置', 'Position of the Moon'),
  date: L3('Datum', '日期', 'Date'), lat: L3('Breite des Beobachters', '观察者的纬度', 'Latitude of the observer'), tilt: L3('Erdachse geneigt (23,4°)', '地轴倾斜（23.4°）', 'Earth axis tilted (23.4°)'),
  lst: L3('Uhrzeit (Sternzeit)', '时间（恒星时）', 'Time (sidereal time)'), trails: L3('Sternspuren (24 h)', '星迹（24 小时）', 'Star trails (24 h)'),
  d0: L3('21. März', '3月21日', '21 March'), d1: L3('21. Juni', '6月21日', '21 June'), d2: L3('23. Sept.', '9月23日', '23 Sept.'), d3: L3('21. Dez.', '12月21日', '21 Dec.'),
  day: L3('Tag', '白天', 'day'), night: L3('Nacht', '夜', 'night'),
  Berlin: L3('Berlin', '柏林', 'Berlin'), Peking: L3('Peking', '北京', 'Beijing'), NewYork: L3('New York', '纽约', 'New York'), Sydney: L3('Sydney', '悉尼', 'Sydney'),
  roD: L3('{u} UTC · Ortszeit nach dem Sonnenstand: {c}', '{u} UTC · 按太阳位置的地方时：{c}', '{u} UTC · local solar time: {c}'),
  p0: L3('Neumond', '新月', 'new moon'), p45: L3('zunehmende Sichel', '娥眉月（渐盈）', 'waxing crescent'), p90: L3('zunehmender Halbmond (erstes Viertel)', '上弦月', 'first quarter'),
  p135: L3('zunehmender Mond', '盈凸月', 'waxing gibbous'), p180: L3('Vollmond', '满月', 'full moon'), p225: L3('abnehmender Mond', '亏凸月', 'waning gibbous'),
  p270: L3('abnehmender Halbmond (letztes Viertel)', '下弦月', 'last quarter'), p315: L3('abnehmende Sichel', '残月（渐亏）', 'waning crescent'),
  roM: L3('Winkel Sonne–Erde–Mond {a}° · {n} · beleuchtet {k} % · am höchsten am Himmel gegen {t} Uhr', '太阳–地球–月球夹角 {a}° · {n} · 被照亮 {k} % · 约 {t} 时位于天空最高处', 'Angle Sun–Earth–Moon {a}° · {n} · lit {k} % · highest in the sky at about {t} h'),
  roS: L3('{d} · {p} · Mittagshöhe der Sonne h = {h} · Tageslänge {l}', '{d} · {p} · 正午太阳高度 h = {h} · 白昼长度 {l}', '{d} · {p} · noon altitude of the Sun h = {h} · day length {l}'),
  hmin: L3('{h} h {m} min', '{h} 小时 {m} 分', '{h} h {m} min'), pday: L3('24 h (Polartag)', '24 小时（极昼）', '24 h (polar day)'), pnight: L3('0 h (Polarnacht)', '0 小时（极夜）', '0 h (polar night)'),
  belowH: L3('unter dem Horizont', '在地平线以下', 'below the horizon'),
  roK: L3('{p} · {t} · Polarstern in {a}° Höhe · über dem Horizont: {v} · zirkumpolar (geht nie unter): {c}', '{p} · {t} · 北极星高度 {a}° · 地平线以上：{v} · 拱极（永不落下）：{c}', '{p} · {t} · Polaris at altitude {a}° · above the horizon: {v} · circumpolar (never sets): {c}'),
  none: L3('keines', '无', 'none'), uma: L3('Großer Wagen', '北斗七星', 'Big Dipper'), cas: L3('Kassiopeia', '仙后座', 'Cassiopeia'), ori: L3('Orion', '猎户座', 'Orion'),
  N: L3('N', '北', 'N'), S: L3('S', '南', 'S'), E: L3('O', '东', 'E'), W: L3('W', '西', 'W'), Z: L3('Zenit', '天顶', 'zenith'),
  pole: L3('Himmelspol', '天极', 'celestial pole'), equ: L3('Himmelsäquator', '天赤道', 'celestial equator'), horizon: L3('Horizont', '地平线', 'horizon'),
  sun: L3('Sonne', '太阳', 'Sun'), light: L3('Sonnenlicht', '阳光', 'sunlight'), earth: L3('Erde', '地球', 'Earth'), moon: L3('Mond', '月球', 'Moon'),
  skD: L3('Weltkarte: Tag und Nacht', '世界地图：昼与夜', 'World map: day and night'), skM: L3('So sieht man den Mond von der Erde aus (Nordhalbkugel)', '从地球上看到的月亮（北半球）', 'The Moon as seen from Earth (northern hemisphere)'),
  skS1: L3('Sonnenhöhe mittags', '正午太阳高度', 'Noon altitude of the Sun'), skS2: L3('Tag und Nacht (24 h)', '昼与夜（24 小时）', 'Day and night (24 h)'),
  skK: L3('Seitenansicht: Meridian', '侧视图：子午面', 'Side view: meridian'), circ: L3('zirkumpolar', '拱极区', 'circumpolar'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
export const CITIES = [['Berlin', 13.4, 52.5], ['Peking', 116.4, 39.9], ['NewYork', -74.0, 40.7], ['Sydney', 151.2, -33.9]];
export const solar = (utc, lon) => ((utc + lon / 15) % 24 + 24) % 24;
export const isDay = t => t >= 6 && t < 18;
export const decl = (date, tilt) => tilt ? Math.asin(Math.sin(EPS * R) * Math.cos((date - 1) * Math.PI / 2)) / R : 0;   // dates 0..3: Mar, Jun, Sep, Dec
export const noonAlt = (lat, d) => 90 - Math.abs(lat - d);
export function dayLen(lat, d) { const c = -Math.tan(lat * R) * Math.tan(d * R); if (c <= -1) return 24; if (c >= 1) return 0; return 2 * Math.acos(c) / R / 15; }
export const STARS = {
  pol: [[2.53, 89.26]],
  uma: [[11.06, 61.75], [11.03, 56.38], [11.90, 53.69], [12.26, 57.03], [12.90, 55.96], [13.40, 54.93], [13.79, 49.31]],
  cas: [[0.15, 59.15], [0.68, 56.54], [0.95, 60.72], [1.43, 60.24], [1.91, 63.67]],
  ori: [[5.92, 7.41], [5.42, 6.35], [5.68, -1.94], [5.60, -1.20], [5.53, -0.30], [5.80, -9.67], [5.24, -8.20]]
};
const LINES = { uma: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [4, 5], [5, 6]], cas: [[0, 1], [1, 2], [2, 3], [3, 4]], ori: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6]] };
/* horizontal frame: y up, north −z, east +x, south +z */
export function starDir(ra, dec, lst, lat) {
  const H = (lst - ra) * 15 * R, d = dec * R, f = lat * R;
  const P = V(0, Math.sin(f), -Math.cos(f)), m = V(0, Math.cos(f), Math.sin(f)), w = V(-1, 0, 0);
  return m.multiplyScalar(Math.cos(d) * Math.cos(H)).addScaledVector(w, Math.cos(d) * Math.sin(H)).addScaledVector(P, Math.sin(d));
}
export const altOf = (ra, dec, lst, lat) => Math.asin(Math.max(-1, Math.min(1, starDir(ra, dec, lst, lat).y))) / R;
const circumpolar = (k, lat) => STARS[k].every(([, d]) => d > 90 - lat);
const hhmm = t => { let h = Math.floor(t), m = Math.round((t - h) * 60); if (m === 60) { h = (h + 1) % 24; m = 0; } return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
const DATES = ['d0', 'd1', 'd2', 'd3'];
const LAT_S = [0, 50, 70], LAT_K = [0, 50, 90];
const latTxt = l => l === 0 ? '0°' : N(Math.abs(l)) + '° ' + (l > 0 ? T(STR.N) : T(STR.S));

function makeFlat(init) {
  const st = Object.assign({ mode: 'day', utc: 12, ph: 0, date: 1, lat: 50, tilt: true, slat: 50, lst: 0, trails: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const guard = (k, f) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } f(v); update(); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.utc = Controls.slider({ label: () => T(STR.utc), min: 0, max: 23, step: 1, value: st.utc, format: v => hhmm(v), onChange: guard('utc', v => { st.utc = v; }) });
    ctl.ph = Controls.slider({ label: () => T(STR.ph), min: 0, max: 315, step: 45, value: st.ph, format: v => N(v) + '°', onChange: guard('ph', v => { st.ph = v; }) });
    ctl.date = Controls.segmented({ label: () => T(STR.date), value: st.date, options: DATES.map((k, i) => ({ value: i, label: () => T(STR[k]) })), onChange: guard('date', v => { st.date = v; }) });
    ctl.lat = Controls.segmented({ label: () => T(STR.lat), value: st.lat, options: LAT_S.map(l => ({ value: l, label: () => latTxt(l) })), onChange: guard('lat', v => { st.lat = v; }) });
    ctl.tilt = Controls.toggle({ label: () => T(STR.tilt), value: st.tilt, onChange: guard('tilt', v => { st.tilt = v; }) });
    ctl.slat = Controls.segmented({ label: () => T(STR.lat), value: st.slat, options: LAT_K.map(l => ({ value: l, label: () => latTxt(l) })), onChange: guard('slat', v => { st.slat = v; }) });
    ctl.lst = Controls.slider({ label: () => T(STR.lst), min: 0, max: 23, step: 1, value: st.lst, format: v => N(v) + ' h', onChange: guard('lst', v => { st.lst = v; }) });
    ctl.trails = Controls.toggle({ label: () => T(STR.trails), value: st.trails, onChange: guard('trails', v => { st.trails = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...['utc', 'ph', 'date', 'lat', 'tilt', 'slat', 'lst', 'trails'].map(k => ctl[k].el), readout);
  }
  const MODEKEYS = { day: ['utc'], moon: ['ph'], season: ['date', 'lat', 'tilt'], sky: ['slat', 'lst', 'trails'] };
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg), M = st.mode;
    if (M === 'day') {
      svg.setAttribute('viewBox', '0 0 300 170');
      const X0 = 20, W = 260, Y0 = 30, H = 130, px = l => X0 + W * (l + 180) / 360, py = b => Y0 + H * (90 - b) / 180;
      s.txt(150, 16, T(STR.skD), 10, 'middle', 'var(--muted)', 600);
      s.el('rect', { x: X0, y: Y0, width: W, height: H, style: 'fill:#cfe3f3;stroke:var(--muted)' });
      for (let l = -180; l < 180; l += 2) if (!isDay(solar(st.utc, l + 1))) s.el('rect', { x: px(l), y: Y0, width: W * 2 / 360 + 0.3, height: H, style: 'fill:#1d2a44;opacity:0.55' });
      [-120, -60, 0, 60, 120].forEach(l => s.el('line', { x1: px(l), y1: Y0, x2: px(l), y2: Y0 + H, style: 'stroke:#fff;opacity:0.35' }));
      s.el('line', { x1: X0, y1: py(0), x2: X0 + W, y2: py(0), style: 'stroke:#c44832;opacity:0.6' });
      const sub = ((12 - st.utc) * 15 + 540) % 360 - 180; s.el('circle', { cx: px(sub), cy: py(0), r: 5, style: 'fill:#ffd34d;stroke:#b8860b' });
      CITIES.forEach(([k, lo, la]) => { s.el('circle', { cx: px(lo), cy: py(la), r: 3, style: 'fill:#c44832' }); s.txt(px(lo) + (lo > 140 ? -4 : 4), py(la) - 4, T(STR[k]), 8, lo > 140 ? 'end' : 'start', isDay(solar(st.utc, lo)) ? '#1a1a1a' : '#fff', 700); });
    } else if (M === 'moon') {
      svg.setAttribute('viewBox', '0 0 300 150');
      s.txt(150, 16, T(STR.skM), 10, 'middle', 'var(--muted)', 600);
      const cx = 150, cy = 82, r = 48, a = st.ph * R, k = (1 - Math.cos(a)) / 2;
      s.el('rect', { x: 60, y: 26, width: 180, height: 112, rx: 8, style: 'fill:#141a2c' });
      s.el('circle', { cx, cy, r, style: 'fill:#2b3148' });
      if (!st.hide && k > 0.002) {
        const rx = r * Math.abs(Math.cos(a)), wax = st.ph > 0 && st.ph < 180, gib = k > 0.5;
        const d = wax ? `M${cx},${cy - r} A${r},${r} 0 0 1 ${cx},${cy + r} A${rx},${r} 0 0 ${gib ? 1 : 0} ${cx},${cy - r} Z` : `M${cx},${cy - r} A${r},${r} 0 0 0 ${cx},${cy + r} A${rx},${r} 0 0 ${gib ? 0 : 1} ${cx},${cy - r} Z`;
        s.el('path', { d: k > 0.998 ? `M${cx - r},${cy} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0` : d, style: 'fill:#f4efd8' });
      }
      if (st.hide) s.txt(cx, cy + 6, '?', 26, 'middle', '#f4efd8', 700);
    } else if (M === 'season') {
      svg.setAttribute('viewBox', '0 0 300 170');
      const d = decl(st.date, st.tilt), h = noonAlt(st.lat, d), L = dayLen(st.lat, d), ox = 70, oy = 140, rr = 80;
      s.txt(70, 16, T(STR.skS1), 9.5, 'middle', 'var(--muted)', 600); s.txt(225, 16, T(STR.skS2), 9.5, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: 10, y1: oy, x2: 140, y2: oy, style: 'stroke:#5a7d3a;stroke-width:2' }); s.txt(138, oy + 12, T(STR.S), 9, 'end', 'var(--muted)', 700); s.txt(12, oy + 12, T(STR.N), 9, 'start', 'var(--muted)', 700);
      s.el('circle', { cx: ox, cy: oy - 4, r: 4, style: 'fill:#c44832' });
      if (!st.hide) {
        const sg = d > st.lat ? -1 : 1, sx = ox + sg * rr * Math.cos(h * R), sy = oy - rr * Math.sin(h * R);   // sg −1: noon Sun in the north
        if (h > 0) {
          s.el('line', { x1: ox, y1: oy - 4, x2: sx, y2: sy, style: 'stroke:#e0a800;stroke-dasharray:3 2' }); s.el('circle', { cx: sx, cy: sy, r: 7, style: 'fill:#ffd34d;stroke:#b8860b' });
          s.el('path', { d: `M${ox + sg * 28},${oy} A28,28 0 0 ${sg > 0 ? 0 : 1} ${ox + sg * 28 * Math.cos(h * R)},${oy - 28 * Math.sin(h * R)}`, style: 'fill:none;stroke:#e0a800' });
          s.txt(ox + sg * 34, oy - 8, N(h, 1) + '°', 9, sg > 0 ? 'start' : 'end', '#b8860b', 700);
        } else s.txt(ox, oy - 40, T(STR.belowH), 9, 'middle', 'var(--muted)', 700);
      }
      const bx = 165, bw = 120, by = 70;
      s.el('rect', { x: bx, y: by, width: bw, height: 22, style: 'fill:#1d2a44' });
      if (!st.hide && L > 0) s.el('rect', { x: bx + bw * (12 - L / 2) / 24, y: by, width: bw * L / 24, height: 22, style: 'fill:#ffd34d' });
      [0, 6, 12, 18, 24].forEach(t => s.txt(bx + bw * t / 24, by + 34, N(t) + ' h', 8, 'middle', 'var(--muted)', 600));
    } else {
      svg.setAttribute('viewBox', '0 0 300 170');
      const f = st.slat * R, cx = 150, cy = 120, rr = 90;
      s.txt(150, 16, T(STR.skK), 10, 'middle', 'var(--muted)', 600);
      // circumpolar cap: directions within φ of the pole (polar distance < φ ⇔ δ > 90° − φ)
      const pa = Math.PI - f;   // pole direction angle (from +x, counter-clockwise), north on the left
      if (st.slat > 0) { const a1 = Math.max(0, Math.PI - 2 * f), a2 = Math.PI, p = a => `${cx + rr * Math.cos(a)},${cy - rr * Math.sin(a)}`; s.el('path', { d: `M${cx},${cy} L${p(a1)} A${rr},${rr} 0 0 0 ${p(a2)} Z`, style: 'fill:#cfe3f3' }); s.txt(cx + 0.6 * rr * Math.cos(pa), cy - 0.6 * rr * Math.sin(pa) + 14, T(STR.circ), 8, 'middle', '#2c63b8', 700); }
      s.el('path', { d: `M${cx - rr},${cy} A${rr},${rr} 0 0 1 ${cx + rr},${cy}`, style: 'fill:none;stroke:var(--muted);stroke-dasharray:3 3' });
      s.el('line', { x1: cx - rr - 10, y1: cy, x2: cx + rr + 10, y2: cy, style: 'stroke:#5a7d3a;stroke-width:2' });
      s.txt(cx - rr - 10, cy + 13, T(STR.N), 9, 'start', 'var(--muted)', 700); s.txt(cx + rr + 10, cy + 13, T(STR.S), 9, 'end', 'var(--muted)', 700); if (st.slat <= 80) s.txt(cx, cy - rr - 4, T(STR.Z), 8, 'middle', 'var(--muted)', 600);
      if (!st.hide) s.el('line', { x1: cx, y1: cy, x2: cx + rr * Math.cos(pa), y2: cy - rr * Math.sin(pa), style: 'stroke:#8a3f8f;stroke-width:1.6' });
      if (!st.hide) s.txt(cx + (rr + 4) * Math.cos(pa), cy - (rr + 4) * Math.sin(pa) - 2, st.slat > 80 ? `${T(STR.pole)} = ${T(STR.Z)}` : T(STR.pole), 8, st.slat > 80 ? 'middle' : 'end', '#8a3f8f', 700);
      const ea = pa - Math.PI / 2; s.el('line', { x1: cx, y1: cy, x2: cx + rr * Math.cos(ea), y2: cy - rr * Math.sin(ea), style: 'stroke:#c44832;stroke-dasharray:4 2' });
      s.txt(cx + (rr - 6) * Math.cos(ea) + 4, cy - (rr - 6) * Math.sin(ea) - 4, T(STR.equ), 8, 'start', '#c44832', 700);
      if (st.slat > 0 && !st.hide) { s.el('path', { d: `M${cx - 30},${cy} A30,30 0 0 1 ${cx + 30 * Math.cos(pa)},${cy - 30 * Math.sin(pa)}`, style: 'fill:none;stroke:#8a3f8f' }); s.txt(cx - 36, cy - 8, 'φ', 10, 'end', '#8a3f8f', 700); }
    }
  }
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); ctl[k].el.style.display = MODEKEYS[M].includes(k) && !locked(k) ? '' : 'none'; });
    let ro = '';
    if (M === 'day') {
      see('utc:' + st.utc); see('dn:' + CITIES.map(([, lo]) => isDay(solar(st.utc, lo)) ? 1 : 0).join(''));
      ro = T(STR.roD).replace('{u}', hhmm(st.utc)).replace('{c}', CITIES.map(([k, lo]) => { const t = solar(st.utc, lo); return `${T(STR[k])} ${hhmm(t)} (${st.hide ? '?' : T(isDay(t) ? STR.day : STR.night)})`; }).join(' · '));
    } else if (M === 'moon') {
      see('ph:' + st.ph); const k = (1 - Math.cos(st.ph * R)) / 2;
      ro = T(STR.roM).replace('{a}', N(st.ph)).replace('{n}', st.hide ? '?' : T(STR['p' + st.ph])).replace('{k}', st.hide ? '?' : N(k * 100)).replace('{t}', st.hide ? '?' : N((12 + st.ph / 15) % 24));
    } else if (M === 'season') {
      see(`s:${st.date}:${st.lat}:${st.tilt ? 1 : 0}`);
      const d = decl(st.date, st.tilt), h = noonAlt(st.lat, d), L = dayLen(st.lat, d);
      const lt = L >= 23.999 ? T(STR.pday) : L <= 0.001 ? T(STR.pnight) : T(STR.hmin).replace('{h}', Math.floor(L)).replace('{m}', Math.round((L - Math.floor(L)) * 60));
      ro = T(STR.roS).replace('{d}', T(STR[DATES[st.date]])).replace('{p}', latTxt(st.lat)).replace('{h}', st.hide ? '?' : N(h, 1).replace('-', '−') + '°' + (h > 0 ? '' : ' (' + T(STR.belowH) + ')')).replace('{l}', st.hide ? '?' : lt);
    } else {
      see(`k:${st.slat}:${st.lst}`); if (st.trails) see('tr:' + st.slat);
      const vis = ['uma', 'cas', 'ori'].filter(k => STARS[k].filter(([a, d]) => altOf(a, d, st.lst, st.slat) > 0).length * 2 >= STARS[k].length);
      const cir = ['uma', 'cas', 'ori'].filter(k => circumpolar(k, st.slat));
      const list = a => a.length ? a.map(k => T(STR[k])).join(', ') : T(STR.none);
      ro = T(STR.roK).replace('{p}', latTxt(st.slat)).replace('{t}', N(st.lst) + ' h').replace('{a}', st.hide ? '?' : N(altOf(...STARS.pol[0], st.lst, st.slat), 1)).replace('{v}', list(vis)).replace('{c}', st.hide ? '?' : list(cir));
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'utc', 'ph', 'date', 'lat', 'tilt', 'slat', 'lst', 'trails'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function earthTexture() {
  return makeCanvasTexture(1024, 512, (g, w, h) => {
    g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h);
    const X = lon => (lon + 180) / 360 * w, Y = lat => (90 - lat) / 180 * h;
    // very rough continents (equirectangular polygons, lon/lat)
    const land = [
      [[-168, 66], [-140, 70], [-95, 72], [-80, 63], [-60, 55], [-66, 45], [-81, 25], [-97, 18], [-83, 9], [-78, 8], [-105, 22], [-117, 33], [-125, 48], [-140, 60], [-165, 60]],
      [[-78, 8], [-60, 10], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-71, -18], [-81, -5]],
      [[-10, 36], [-6, 44], [-2, 49], [8, 54], [10, 58], [25, 66], [30, 70], [60, 70], [100, 77], [140, 72], [180, 68], [160, 58], [140, 50], [122, 40], [121, 30], [108, 18], [100, 13], [92, 22], [80, 8], [72, 20], [57, 25], [48, 30], [35, 36], [28, 40], [15, 38], [3, 42]],
      [[-17, 15], [-10, 6], [8, 4], [10, -2], [13, -17], [20, -35], [32, -28], [40, -15], [51, 11], [43, 12], [33, 28], [20, 32], [10, 37], [-8, 36]],
      [[114, -22], [122, -18], [131, -12], [142, -11], [153, -27], [150, -37], [140, -38], [130, -32], [115, -34]],
      [[-55, 60], [-42, 60], [-20, 70], [-25, 82], [-60, 82], [-70, 76]],
      [[-180, -78], [180, -78], [180, -90], [-180, -90]]
    ];
    g.fillStyle = '#6f9e57';
    land.forEach(p => { g.beginPath(); p.forEach(([lo, la], i) => i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la))); g.closePath(); g.fill(); });
    g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 1.2;
    for (let lo = -180; lo <= 180; lo += 30) { g.beginPath(); g.moveTo(X(lo), 0); g.lineTo(X(lo), h); g.stroke(); }
    for (let la = -60; la <= 60; la += 30) { g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(w, Y(la)); g.stroke(); }
    g.strokeStyle = '#d0302a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(w, Y(0)); g.stroke();
    g.setLineDash([10, 8]); g.lineWidth = 2;
    g.strokeStyle = '#ffd34d'; [EPS, -EPS].forEach(la => { g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(w, Y(la)); g.stroke(); });
    g.strokeStyle = '#ffffff'; [90 - EPS, EPS - 90].forEach(la => { g.beginPath(); g.moveTo(0, Y(la)); g.lineTo(w, Y(la)); g.stroke(); });
  });
}
function moonTexture() {
  return makeCanvasTexture(256, 128, (g, w, h) => {
    g.fillStyle = '#c9c6bd'; g.fillRect(0, 0, w, h);
    [[40, 40, 14], [90, 60, 20], [150, 35, 11], [200, 80, 16], [120, 95, 9], [30, 90, 10], [230, 30, 8]].forEach(([x, y, r]) => { g.fillStyle = 'rgba(120,118,110,0.6)'; g.beginPath(); g.arc(x, y, r, 0, 2 * Math.PI); g.fill(); });
  });
}
const litMat = map => new THREE.ShaderMaterial({
  uniforms: { map: { value: map }, sun: { value: V(1, 0, 0) } },
  vertexShader: 'varying vec3 vN; varying vec2 vUv; void main(){ vUv = uv; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform sampler2D map; uniform vec3 sun; varying vec3 vN; varying vec2 vUv; void main(){ vec3 c = texture2D(map, vUv).rgb; float k = smoothstep(-0.03, 0.03, dot(normalize(vN), normalize(sun))); gl_FragColor = vec4(c * (0.13 + 0.87 * k), 1.0); }'
});
/* point on the unit sphere for (lat, lon) in the sphere's own frame (matches SphereGeometry uv and the texture) */
const geo = (lat, lon) => { const p = (lon + 180) * R; return V(-Math.cos(p) * Math.cos(lat * R), Math.sin(lat * R), Math.sin(p) * Math.cos(lat * R)); };

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.9, 1.9), target: V(0, 0.35, 0), fov: 36, minDistance: 0.6, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const eTex = earthTexture(), mTex = moonTexture();
  const Y0 = 0.42;
  const sunMesh = r => new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), new THREE.MeshBasicMaterial({ color: 0xffd34d }));
  const pin = color => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshBasicMaterial({ color })); m.position.y = 1.0; g.add(m); return g; };
  const placePin = (p, lat, lon, len = 1.0) => { const d = geo(lat, lon); p.children[0].position.copy(d).multiplyScalar(len); };
  /* --- day --- */
  const gD = new THREE.Group(); scene.add(gD);
  const eD = new THREE.Mesh(new THREE.SphereGeometry(0.32, 64, 40), litMat(eTex)); eD.position.set(0, Y0, 0); gD.add(eD);
  const axD = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.86, 8), new THREE.MeshBasicMaterial({ color: 0x666666 })); axD.position.set(0, Y0, 0); gD.add(axD);
  const pinsD = CITIES.map(([, lo, la]) => { const p = pin(0xd0302a); p.scale.setScalar(0.32); placePin(p, la, lo, 1.02); eD.add(p); return p; });
  const cityL = CITIES.map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) })), cityFront = CITIES.map(() => true);
  const sunD = sunMesh(0.09); sunD.position.set(1.35, Y0, 0); gD.add(sunD);
  const rayM = new THREE.LineBasicMaterial({ color: 0xe0a800, transparent: true, opacity: 0.7 });
  const rays = (g, x0, x1, y, n, sp) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const yy = y + (i - (n - 1) / 2) * sp, zz = (j - (n - 1) / 2) * sp; g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(x0, yy, zz), V(x1, yy, zz)]), rayM)); } };
  rays(gD, 1.2, 0.55, Y0, 3, 0.16);
  const lblSunD = bench.label(V(1.35, Y0, 0), { offset: V(0, 0.15, 0) });
  /* --- moon --- */
  const gM = new THREE.Group(); scene.add(gM);
  const eM = new THREE.Mesh(new THREE.SphereGeometry(0.13, 48, 32), litMat(eTex)); eM.position.set(0, Y0, 0); gM.add(eM);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(0.06, 32, 20), litMat(mTex)); gM.add(moon);
  const orbM = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 129 }, (_, i) => V(0.62 * Math.cos(i / 128 * 2 * Math.PI), Y0, 0.62 * Math.sin(i / 128 * 2 * Math.PI)))), new THREE.LineDashedMaterial({ color: 0x888888, dashSize: 0.02, gapSize: 0.015 }));
  orbM.computeLineDistances(); gM.add(orbM);
  rays(gM, 1.35, 0.85, Y0, 3, 0.18);
  const ghost = []; for (let i = 0; i < 8; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), new THREE.MeshBasicMaterial({ color: 0x999999, transparent: true, opacity: 0.5 })); const a = i * 45 * R; g.position.set(0.62 * Math.cos(a), Y0, -0.62 * Math.sin(a)); gM.add(g); ghost.push(g); }
  const lblLight = bench.label(V(1.1, Y0 + 0.22, 0), { offset: V(0, 0, 0) }), lblMoon = bench.label(V(0, 0, 0), { offset: V(0, 0.1, 0) }), lblEarthM = bench.label(V(0, Y0, 0), { offset: V(0, 0.2, 0) });
  /* --- season --- */
  const gS = new THREE.Group(); scene.add(gS);
  const RO = 0.78;
  const sunS = sunMesh(0.13); sunS.position.set(0, Y0, 0); gS.add(sunS);
  const orbS = new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 129 }, (_, i) => V(RO * Math.cos(i / 128 * 2 * Math.PI), Y0, RO * Math.sin(i / 128 * 2 * Math.PI)))), new THREE.LineBasicMaterial({ color: 0x999999 })); gS.add(orbS);
  const tiltG = new THREE.Group(); gS.add(tiltG);
  const eS = new THREE.Mesh(new THREE.SphereGeometry(0.13, 48, 32), litMat(eTex)); tiltG.add(eS);
  const axS = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.4, 8), new THREE.MeshBasicMaterial({ color: 0x555555 })); tiltG.add(axS);
  const pinS = pin(0xd0302a); pinS.scale.setScalar(0.13); eS.add(pinS);
  const rayS = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]), new THREE.LineBasicMaterial({ color: 0xe0a800 })); gS.add(rayS);
  const dateL = DATES.map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.0, 0) }));
  const earthPos = date => { const th = (date - 1) * Math.PI / 2; return V(-RO * Math.cos(th), Y0, RO * Math.sin(th)); };   // June (1) at −x: Sun direction +x
  /* --- sky --- */
  const gK = new THREE.Group(); scene.add(gK);
  const RS = 0.58, C0 = V(0, 0.03, 0);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(RS * 1.08, 64), new THREE.MeshStandardMaterial({ color: 0x7c9a5c, roughness: 0.95, side: THREE.DoubleSide })); ground.rotation.x = -Math.PI / 2; ground.position.copy(C0); gK.add(ground);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(RS, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1a2240, transparent: true, opacity: 0.14, side: THREE.BackSide, depthWrite: false })); dome.position.copy(C0); gK.add(dome);
  const domeW = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(RS, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.LineBasicMaterial({ color: 0x8890a8, transparent: true, opacity: 0.09 })); domeW.position.copy(C0); gK.add(domeW);
  const obs = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0xc44832 })); obs.position.set(0, 0.055, 0); gK.add(obs);
  const compass = ['N', 'E', 'S', 'W'].map(k => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  const cDirs = [V(0, 0, -1), V(1, 0, 0), V(0, 0, 1), V(-1, 0, 0)];
  const starObj = {};
  Object.keys(STARS).forEach(k => {
    starObj[k] = STARS[k].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(k === 'pol' ? 0.014 : 0.011, 10, 8), new THREE.MeshBasicMaterial({ color: k === 'ori' ? (i === 0 ? 0xff9a5a : 0xbfd6ff) : 0xfff3c4 })); gK.add(m); return m; });
  });
  const lineObj = {}; Object.keys(LINES).forEach(k => { lineObj[k] = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x8fa8d8, transparent: true, opacity: 0.8 })); gK.add(lineObj[k]); });
  const conL = { uma: bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }), cas: bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }), ori: bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }), pol: bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }) };
  const poleAx = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x8a3f8f })); gK.add(poleAx);
  const equ = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0xc44832, dashSize: 0.02, gapSize: 0.015 })); gK.add(equ);
  const trailG = new THREE.Group(); gK.add(trailG);
  const toW = d => C0.clone().addScaledVector(d, RS);
  const visibleSeg = pts => { const segs = []; let cur = []; pts.forEach(p => { if (p.y >= C0.y - 1e-4) cur.push(p); else { if (cur.length > 1) segs.push(cur); cur = []; } }); if (cur.length > 1) segs.push(cur); return segs; };

  let mode = '', key = '';
  const sunWorld = V();
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode !== mode) {
      mode = st.mode; key = '';
      gD.visible = mode === 'day'; gM.visible = mode === 'moon'; gS.visible = mode === 'season'; gK.visible = mode === 'sky';
      const cam = { day: [V(0.1, 0.75, 1.55), V(0.35, Y0, 0)], moon: [V(0, 1.45, 1.05), V(0.2, Y0, 0)], season: [V(0.15, 1.05, 1.45), V(0, Y0 - 0.05, 0)], sky: [V(0, 0.5, 1.2), V(0, 0.3, -0.12)] }[mode];
      camera.position.copy(cam[0]); controls.target.copy(cam[1]); controls.update();
    }
    const showL = (arr, on) => arr.forEach(l => l.show(on));
    if (mode === 'day') CITIES.forEach((_, i) => { const w = pinsD[i].children[0].getWorldPosition(V()); cityFront[i] = w.clone().sub(eD.position).dot(camera.position.clone().sub(eD.position)) > 0; });
    cityL.forEach((l, i) => l.show(mode === 'day' && cityFront[i])); lblSunD.show(mode === 'day'); lblLight.show(mode === 'moon'); lblMoon.show(mode === 'moon'); lblEarthM.show(mode === 'moon');
    showL(dateL, mode === 'season'); showL(compass, mode === 'sky'); showL(Object.values(conL), mode === 'sky');
    const k = JSON.stringify([mode, st.utc, st.ph, st.date, st.lat, st.tilt, st.slat, st.lst, st.trails, st.hide, I18N.lang]);
    if (k === key) return; key = k;
    if (mode === 'day') {
      eD.material.uniforms.sun.value.set(1, 0, 0);
      eD.rotation.y = 15 * (st.utc - 12) * R;
      lblSunD.text = T(STR.sun);
      eD.updateMatrixWorld(true);
      CITIES.forEach(([c], i) => { const w = pinsD[i].children[0].getWorldPosition(V()); cityL[i].retarget(w); cityL[i].text = T(STR[c]); });
    } else if (mode === 'moon') {
      const a = st.ph * R; moon.position.set(0.62 * Math.cos(a), Y0, -0.62 * Math.sin(a));
      moon.material.uniforms.sun.value.set(1, 0, 0); eM.material.uniforms.sun.value.set(1, 0, 0);
      eM.rotation.y = 0;
      lblLight.text = '← ' + T(STR.light); lblMoon.retarget(moon.position); lblMoon.text = T(STR.moon); lblEarthM.text = T(STR.earth);
    } else if (mode === 'season') {
      const ep = earthPos(st.date), eps = st.tilt ? EPS * R : 0;
      tiltG.position.copy(ep); tiltG.rotation.set(0, 0, -eps);
      sunWorld.set(0, Y0, 0).sub(ep).normalize(); eS.material.uniforms.sun.value.copy(sunWorld);
      // spin so that longitude 0 (where the pin is) faces the Sun: noon at the observer
      const sl = sunWorld.clone().applyAxisAngle(V(0, 0, 1), eps);
      eS.rotation.y = Math.atan2(-sl.z, sl.x);
      placePin(pinS, st.lat, 0, 1.02);
      tiltG.updateMatrixWorld(true);
      const pw = pinS.children[0].getWorldPosition(V());
      rayS.geometry.setFromPoints([V(0, Y0, 0).addScaledVector(sunWorld.clone().negate(), 0.13), pw]);
      DATES.forEach((d, i) => { const p = earthPos(i); dateL[i].retarget(V(p.x * 1.3, Y0 - 0.06, p.z * 1.3)); dateL[i].text = T(STR[d]); });
    } else {
      const lat = st.slat, lst = st.lst;
      Object.keys(STARS).forEach(c => STARS[c].forEach(([ra, dec], i) => { const d = starDir(ra, dec, lst, lat), m = starObj[c][i]; m.position.copy(toW(d)); m.visible = d.y > -0.005; }));
      Object.keys(LINES).forEach(c => {
        const pts = []; LINES[c].forEach(([a, b]) => { const A = starObj[c][a], B = starObj[c][b]; if (A.visible && B.visible) pts.push(A.position.clone(), B.position.clone()); });
        lineObj[c].geometry.setFromPoints(pts);
        const first = starObj[c][c === 'ori' ? 2 : 0]; conL[c].retarget(first.position); conL[c].text = T(STR[c]); conL[c].show(first.visible);
      });
      conL.pol.retarget(starObj.pol[0].position); conL.pol.text = 'Polaris'; conL.pol.show(starObj.pol[0].visible);
      const P = starDir(0, 90, 0, lat);
      poleAx.geometry.setFromPoints([C0.clone(), toW(P)]);
      const eq = []; for (let i = 0; i <= 128; i++) { const d = starDir(i / 128 * 24, 0, 0, lat); if (d.y >= -1e-6) eq.push(toW(d)); }
      equ.geometry.setFromPoints(eq); equ.computeLineDistances();
      cDirs.forEach((d, i) => { compass[i].retarget(C0.clone().addScaledVector(d, RS * 1.12)); compass[i].text = T(STR[['N', 'E', 'S', 'W'][i]]); });
      trailG.clear();
      if (st.trails) ['pol', 'uma', 'cas', 'ori'].forEach(c => STARS[c].forEach(([ra, dec]) => {
        const pts = []; for (let i = 0; i <= 96; i++) pts.push(toW(starDir(ra, dec, i / 96 * 24, lat)));
        visibleSeg(pts).forEach(sg => trailG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(sg), new THREE.LineBasicMaterial({ color: 0xf2c94c, transparent: true, opacity: 0.75 }))));
      }));
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.astro3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
