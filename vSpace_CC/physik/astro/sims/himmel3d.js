/* Astronomie 3 – Analemma, Präzession, Rotationskurve, Roche-Grenze (ES module). Models, not to scale.
   mode 'ana': Sun at 12:00 mean local time (not zone time) on the 21st of month mo = 1 … 12, latitude 50° N.
       B = 2π(N − 81)/364. Equation of time (min): obliquity part 9.87 sin 2B, eccentricity part −7.53 cos B − 1.5 sin B.
       Declination δ = 23.44° sin(2π(N − 81)/365). Toggles: ecc (elliptical orbit), tilt (axial tilt; off → δ = 0, no
       obliquity part). Hour angle H = 0.25°/min · EoT (positive = west of south). Altitude/azimuth from φ, δ, H.
   mode 'prae': axial precession, period 25 772 years (50.29″/year), obliquity 23.44° constant. dy = years from 2000,
       −5000 … +13000 (step 1000). Pole ecliptic longitude λp = 90° − 0.013969° · dy, latitude 66.56°.
       Stars (ecliptic J2000, from RA/Dec): Polaris (88.6, 66.1), Thuban (157.5, 66.4), Kochab (133.3, 73.0),
       Vega (285.3, 61.7), Deneb (335.3, 59.9), Alderamin (12.8, 68.9). Proper motions ignored.
   mode 'rot': galaxy rotation curve. G = 4.30e−6 kpc (km/s)²/M☉. Visible mass M(r) = 9e10 · (1 − e^(−r/3)(1 + r/3)) M☉,
       v_vis = √(G M/r). Dark halo v_h² = 200² · (1 − (5/r) atan(r/5)). "Measured" = √(v_vis² + v_h²) (model data).
       r = 2 … 30 kpc (step 2); dm toggles the halo in the model. Mass inside r: M = v² r / G.
   mode 'roche': fluid moon at Saturn (mean density 0.687 g/cm³). Roche limit d_R = 2.44 · (0.687/ρ)^(1/3) Saturn radii;
       ice ρ = 0.9 → 2.23, rock ρ = 3.0 → 1.49. d = 1.2 … 3.0 (step 0.1). Tidal / self-gravity ratio q = (d_R/d)³.
       Saturn's main rings reach to about 2.27 Saturn radii.
   apply(cfg) keys: mode, mo, ecc, tilt, dy, r, dm, typ, d, hide, reset, locked
   seen: 'n:<mo>:<ecc01>:<tilt01>' · 'p:<dy>' · 'r:<r>:<dm01>' · 'o:<typ>:<d>'
   Registers window.Sims.himmel3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const MON = { de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const date21 = mo => { const l = I18N.lang; return l === 'zh' ? MON.zh[mo - 1] + '21日' : l === 'en' ? MON.en[mo - 1] + ' 21' : '21. ' + MON.de[mo - 1]; };
const STR = {
  mo: L3('Monat (jeweils am 21.)', '月份（每月21日）', 'Month (always on the 21st)'), ecc: L3('Erdbahn elliptisch', '地球轨道为椭圆', 'Elliptical orbit of the Earth'), tilt: L3('Erdachse geneigt (23,4°)', '地轴倾斜（23.4°）', 'Earth’s axis tilted (23.4°)'),
  dy: L3('Zeit ab heute (Jahre)', '从今天起的时间（年）', 'Time from today (years)'),
  r: L3('Abstand vom Zentrum (kpc)', '到中心的距离（kpc）', 'Distance from the centre (kpc)'), dm: L3('Halo aus Dunkler Materie im Modell', '模型中加入暗物质晕', 'Dark-matter halo in the model'),
  typ: L3('Mond aus', '卫星的材料', 'Moon made of'), typO: { eis: L3('Eis', '冰', 'ice'), stein: L3('Gestein', '岩石', 'rock') },
  d: L3('Abstand vom Saturnmittelpunkt (Saturnradien)', '到土星中心的距离（土星半径）', 'Distance from Saturn’s centre (Saturn radii)'),
  roN: L3('{date} · Deklination {dec}° · Zeitgleichung {e} min · Sonne um 12:00 Ortszeit: Höhe {h}°, {az}', '{date} · 赤纬 {dec}° · 时差 {e} min · 地方平时 12:00 的太阳：高度 {h}°，{az}', '{date} · declination {dec}° · equation of time {e} min · Sun at 12:00 local time: altitude {h}°, {az}'),
  south: L3('genau im Süden', '正南', 'due south'), west: L3('{a}° westlich von Süd', '南偏西 {a}°', '{a}° west of south'), east: L3('{a}° östlich von Süd', '南偏东 {a}°', '{a}° east of south'),
  roP: L3('{when}: Der Himmelsnordpol liegt {d}° von {star} entfernt (nächster heller Stern)', '{when}：北天极距离 {star} {d}°（最近的亮星）', '{when}: the north celestial pole lies {d}° from {star} (nearest bright star)'),
  now: L3('Heute', '今天', 'Today'), ago: L3('Vor {n} Jahren', '{n} 年前', '{n} years ago'), ahead: L3('In {n} Jahren', '{n} 年后', 'In {n} years'),
  roR: L3('r = {r} kpc · gemessen {v} km/s · aus der sichtbaren Masse erwartet {vv} km/s', 'r = {r} kpc · 测得 {v} km/s · 由可见物质预期 {vv} km/s', 'r = {r} kpc · measured {v} km/s · expected from visible mass {vv} km/s'),
  roRd: L3(' · Masse innerhalb r: sichtbar {mv}, insgesamt {mt} (in 10¹⁰ Sonnenmassen)', ' · r 以内的质量：可见 {mv}，总共 {mt}（单位 10¹⁰ 太阳质量）', ' · mass inside r: visible {mv}, total {mt} (in 10¹⁰ solar masses)'),
  roO: L3('Abstand {d} Saturnradien · Roche-Grenze für einen Mond aus {typ}: {dr} Saturnradien · Gezeitenkraft : Eigengravitation = {q} · {f}', '距离 {d} 个土星半径 · {typ}卫星的洛希极限：{dr} 个土星半径 · 潮汐力 : 自身引力 = {q} · {f}', 'Distance {d} Saturn radii · Roche limit for a moon made of {typ}: {dr} Saturn radii · tidal force : self-gravity = {q} · {f}'),
  hold: L3('der Mond hält zusammen', '卫星保持完整', 'the moon holds together'), torn: L3('der Mond wird zerrissen', '卫星被撕碎', 'the moon is torn apart'),
  tN: L3('Zeitgleichung (min) im Lauf des Jahres', '一年中的时差（min）', 'Equation of time (min) over the year'), tP: L3('Himmelsnordpol, von oben auf die Ekliptik gesehen', '北天极：从黄道上方俯视', 'North celestial pole, seen from above the ecliptic'),
  tR: L3('Rotationskurve', '旋转曲线', 'Rotation curve'), tO: L3('Gezeitenkraft : Eigengravitation', '潮汐力 : 自身引力', 'Tidal force : self-gravity'),
  meas: L3('Messwerte', '测量值', 'measured'), vis: L3('nur sichtbare Masse', '仅可见物质', 'visible mass only'), tot: L3('mit Dunkler Materie', '加上暗物质', 'with dark matter'),
  S: L3('Süden', '南', 'south'), W: L3('Westen', '西', 'west'), E: L3('Osten', '东', 'east'), axis: L3('Erdachse', '地轴', 'Earth’s axis'),
  halo: L3('Halo', '暗物质晕', 'halo'), star: L3('Stern bei r', 'r 处的恒星', 'star at r'), rl: L3('Roche-Grenze', '洛希极限', 'Roche limit'), ring: L3('Ringe', '光环', 'rings'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
const CUM = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const dayN = mo => CUM[mo - 1] + 21;
export function sun(Nd, ecc, tilt, phi = 50) {
  const B = 2 * Math.PI * (Nd - 81) / 364, eo = tilt ? 9.87 * Math.sin(2 * B) : 0, ee = ecc ? -7.53 * Math.cos(B) - 1.5 * Math.sin(B) : 0, eot = eo + ee;
  const dec = tilt ? 23.44 * Math.sin(2 * Math.PI * (Nd - 81) / 365) : 0, H = 0.25 * eot * R, d = dec * R, f = phi * R;
  const east = -Math.cos(d) * Math.sin(H), north = Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(H) * Math.sin(f), up = Math.sin(d) * Math.sin(f) + Math.cos(d) * Math.cos(H) * Math.cos(f);
  return { eot, eo, ee, dec, h: Math.asin(up) / R, az: Math.atan2(-east, -north) / R, east, north, up };
}
export const STARS = [['Polaris', 88.6, 66.1], ['Thuban', 157.5, 66.4], ['Kochab', 133.3, 73.0], ['Vega', 285.3, 61.7], ['Deneb', 335.3, 59.9], ['Alderamin', 12.8, 68.9]];
const SNAME = { Polaris: L3('Polarstern', '北极星', 'Polaris'), Thuban: L3('Thuban', '右枢', 'Thuban'), Kochab: L3('Kochab', '帝星', 'Kochab'), Vega: L3('Wega', '织女星', 'Vega'), Deneb: L3('Deneb', '天津四', 'Deneb'), Alderamin: L3('Alderamin', '天钩五', 'Alderamin') };   // shown names
const EPS = 23.44;
export const poleLon = dy => 90 - 0.013969 * dy;
export function angDist(l1, b1, l2, b2) { return Math.acos(Math.min(1, Math.sin(b1 * R) * Math.sin(b2 * R) + Math.cos(b1 * R) * Math.cos(b2 * R) * Math.cos((l1 - l2) * R))) / R; }
export function nearest(dy) { const l = poleLon(dy); return STARS.map(([n, sl, sb]) => [n, angDist(l, 90 - EPS, sl, sb)]).sort((a, b) => a[1] - b[1])[0]; }
const G = 4.30e-6;
export const mVis = r => 9e10 * (1 - Math.exp(-r / 3) * (1 + r / 3));
export const vVis = r => Math.sqrt(G * mVis(r) / r);
export const vHalo = r => 200 * Math.sqrt(Math.max(0, 1 - 5 / r * Math.atan(r / 5)));
export const vObs = r => Math.hypot(vVis(r), vHalo(r));
export const RHO = { eis: 0.9, stein: 3.0 };
export const roche = typ => 2.44 * Math.cbrt(0.687 / RHO[typ]);

function makeFlat(init) {
  const st = Object.assign({ mode: 'ana', mo: 3, ecc: true, tilt: true, dy: 0, r: 8, dm: false, typ: 'eis', d: 3, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const seg = (k, vals) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: vals.map(v => ({ value: v, label: () => T(STR[k + 'O'][v]) })), onChange: guard(k, v => { st[k] = v; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.mo = sl('mo', 1, 12, 1, v => date21(Math.round(v))); ctl.ecc = tg('ecc'); ctl.tilt = tg('tilt');
    ctl.dy = sl('dy', -5000, 13000, 1000, v => (v > 0 ? '+' : v < 0 ? '−' : '') + N(Math.abs(v), 0));
    ctl.r = sl('r', 2, 30, 2, v => N(v, 0)); ctl.dm = tg('dm');
    ctl.typ = seg('typ', ['eis', 'stein']); ctl.d = sl('d', 1.2, 3, 0.1, v => N(v, 1));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ ana: ['mo', 'ecc', 'tilt'], prae: ['dy'], rot: ['r', 'dm'], roche: ['typ', 'd'] })[st.mode];
  const sg = (x, d) => (x > 0 ? '+' : '−') + N(Math.abs(x), d);
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'ana') { see(`n:${st.mo}:${st.ecc ? 1 : 0}:${st.tilt ? 1 : 0}`); const S = sun(dayN(st.mo), st.ecc, st.tilt), a = Math.round(Math.abs(S.az) * 10) / 10;
      const az = a < 0.05 ? T(STR.south) : T(S.az > 0 ? STR.west : STR.east).replace('{a}', N(a, 1));
      const e = Math.round(S.eot * 10) / 10, dc = Math.round(S.dec * 10) / 10;
      ro = T(STR.roN).replace('{date}', date21(st.mo)).replace('{dec}', dc === 0 ? '0' : sg(dc, 1)).replace('{e}', e === 0 ? '0' : sg(e, 1)).replace('{h}', N(S.h, 1)).replace('{az}', az); }
    else if (M === 'prae') { see(`p:${st.dy}`); const [n, d] = nearest(st.dy), when = st.dy === 0 ? T(STR.now) : T(st.dy < 0 ? STR.ago : STR.ahead).replace('{n}', N(Math.abs(st.dy), 0));
      ro = T(STR.roP).replace('{when}', when).replace('{d}', N(d, 1)).replace('{star}', T(SNAME[n])); }
    else if (M === 'rot') { see(`r:${st.r}:${st.dm ? 1 : 0}`); const v = vObs(st.r), vv = vVis(st.r);
      ro = T(STR.roR).replace('{r}', N(st.r, 0)).replace('{v}', N(Math.round(v), 0)).replace('{vv}', N(Math.round(vv), 0));
      if (st.dm) ro += T(STR.roRd).replace('{mv}', N(mVis(st.r) / 1e10, 1)).replace('{mt}', N(v * v * st.r / G / 1e10, 1)); }
    else { see(`o:${st.typ}:${st.d}`); const dr = roche(st.typ), q = Math.pow(dr / st.d, 3);
      ro = T(STR.roO).replace('{d}', N(st.d, 1)).replace('{typ}', T(STR.typO[st.typ])).replace('{dr}', N(dr, 2)).replace('{q}', N(q, 2)).replace('{f}', T(q < 1 ? STR.hold : STR.torn)); }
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
    if (M === 'ana') {
      title('tN'); const X = n => 40 + n / 365 * 285, Y = e => 88 - e * 3.6;
      line(40, 88, 325, 88, 'stroke:var(--muted)'); line(40, 24, 40, 152, 'stroke:var(--muted)');
      [-15, -10, -5, 5, 10, 15].forEach(e => tx(36, Y(e) + 3, (e < 0 ? '−' : '+') + Math.abs(e), 7, 'end'));
      [1, 4, 7, 10].forEach(m => tx(X(dayN(m)), 162, date21(m), 7));
      if (st.hide) return;
      const pts = k => { const a = []; for (let n = 1; n <= 365; n += 2) { const S = sun(n, st.ecc, st.tilt); a.push([X(n), Y(k === 'all' ? S.eot : S[k])]); } return a; };
      if (st.tilt && st.ecc) { path(pts('eo'), 'stroke:#8e44ad;stroke-width:1;stroke-dasharray:3 2'); path(pts('ee'), 'stroke:#2f8f5b;stroke-width:1;stroke-dasharray:3 2'); }
      path(pts('all'), 'stroke:#2f6fae;stroke-width:1.8');
      const S = sun(dayN(st.mo), st.ecc, st.tilt); s.el('circle', { cx: X(dayN(st.mo)), cy: Y(S.eot), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'prae') {
      title('tP'); const cx = 170, cy = 94, k = 2.2, P = (l, b) => [cx + (90 - b) * k * Math.cos(l * R), cy - (90 - b) * k * Math.sin(l * R)];
      s.el('circle', { cx, cy, r: 1.8, style: 'fill:var(--muted)' });
      if (!st.hide) { const c = []; for (let l = 0; l <= 360; l += 6) c.push(P(l, 90 - EPS)); path(c, 'stroke:#2f6fae;stroke-width:1;stroke-dasharray:3 2'); }
      STARS.forEach(([n, l, b]) => { const [x, y] = P(l, b); s.el('circle', { cx: x, cy: y, r: 2.6, style: 'fill:#e0b400' }); tx(x, y + (b > 70 ? -6 : 11), T(SNAME[n]), 7.5, 'middle', 'var(--text)', 600); });
      if (!st.hide) { const [x, y] = P(poleLon(st.dy), 90 - EPS); s.el('circle', { cx: x, cy: y, r: 3.6, style: 'fill:none;stroke:#c0392b;stroke-width:1.8' }); }
    } else if (M === 'rot') {
      title('tR'); const X = r => 45 + r / 30 * 270, Y = v => 148 - v / 300 * 120;
      line(45, 148, 320, 148, 'stroke:var(--muted)'); line(45, 24, 45, 148, 'stroke:var(--muted)');
      [10, 20, 30].forEach(r => tx(X(r), 158, N(r, 0), 7)); tx(320, 168, 'kpc', 7.5, 'end'); [100, 200, 300].forEach(v => tx(41, Y(v) + 3, String(v), 7, 'end')); tx(49, 30, 'km/s', 7.5, 'start');
      const cur = f => { const a = []; for (let r = 0.5; r <= 30; r += 0.5) a.push([X(r), Y(f(r))]); return a; };
      path(cur(vVis), 'stroke:#2f6fae;stroke-width:1.6'); tx(X(29), Y(vVis(29)) + 11, T(STR.vis), 7.5, 'end', '#2f6fae', 600);
      if (st.dm) { path(cur(vHalo), 'stroke:#7f8c8d;stroke-width:1;stroke-dasharray:3 2'); path(cur(vObs), 'stroke:#2f8f5b;stroke-width:1.6'); tx(X(29), Y(vObs(29)) - 6, T(STR.tot), 7.5, 'end', '#2f8f5b', 600); }
      if (!st.hide) { for (let r = 2; r <= 30; r += 2) s.el('circle', { cx: X(r), cy: Y(vObs(r)), r: 2.4, style: 'fill:#e08a3c' }); tx(X(12), Y(vObs(12)) - 8, T(STR.meas), 7.5, 'middle', '#e08a3c', 600); }
      line(X(st.r), 148, X(st.r), 26, 'stroke:#c0392b;stroke-width:1;stroke-dasharray:2 2');
    } else {
      title('tO'); const X = d => 45 + (d - 1.2) / 1.8 * 270, Y = q => 148 - Math.min(q, 6) / 6 * 120, dr = roche(st.typ);
      line(45, 148, 320, 148, 'stroke:var(--muted)'); line(45, 24, 45, 148, 'stroke:var(--muted)');
      [1.5, 2, 2.5, 3].forEach(d => tx(X(d), 158, N(d, 1), 7)); [1, 3, 5].forEach(q => tx(41, Y(q) + 3, String(q), 7, 'end'));
      line(45, Y(1), 320, Y(1), 'stroke:var(--muted);stroke-dasharray:3 2');
      if (st.hide) return;
      const a = []; for (let d = 1.2; d <= 3.001; d += 0.02) a.push([X(d), Y(Math.pow(dr / d, 3))]); path(a, 'stroke:#2f6fae;stroke-width:1.6');
      line(X(dr), 148, X(dr), Y(1), 'stroke:#c0392b;stroke-width:1'); tx(X(dr) + 3, 142, T(STR.rl), 7.5, 'start', '#c0392b', 600);
      s.el('circle', { cx: X(st.d), cy: Y(Math.pow(dr / st.d, 3)), r: 3.5, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'mo', 'ecc', 'tilt', 'dy', 'r', 'dm', 'typ', 'd'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { ana: [V(0, 0.45, 1.3), V(0, 0.85, -1.0)], prae: [V(3.0, 0.9, 3.0), V(0, 1.75, 0)], rot: [V(0, 2.5, 3.1), V(0, 0, 0.1)], roche: [V(0.3, 2.0, 2.3), V(0.45, 0.5, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.ana[0], target: CAM.ana[1], fov: 40, minDistance: 0.6, maxDistance: 12, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.6 }, o));
  const sph = (r, col, o) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat(col, o));
  const lineOf = (pts, color, dashed) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.Line(g, dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.05, gapSize: 0.04 }) : new THREE.LineBasicMaterial({ color })); if (dashed) l.computeLineDistances(); dyn.add(l); return l; };
  const circle = (rad, y, color, dashed) => { const p = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * 2 * Math.PI; p.push(V(rad * Math.cos(a), y, rad * Math.sin(a))); } return lineOf(p, color, dashed); };
  const lb = [0, 1, 2, 3, 4, 5, 6, 7].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.04, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos.clone().add(V(0, dyn.position.y, 0))); lb[i].text = txt; lb[i].show(true); };
  let mode0 = '', k0 = '', tt = 0, spin = null, axisDir = V(0, 1, 0), disk = null, diskR = [], diskA = [], omega = r => 0, moonBits = [], moonOm = 0;
  const dirE = (l, b) => V(Math.cos(b * R) * Math.cos(l * R), Math.sin(b * R), -Math.cos(b * R) * Math.sin(l * R));
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    const key = JSON.stringify([M, st.mo, st.ecc, st.tilt, st.dy, st.r, st.dm, st.typ, st.d, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    clear(dyn); lb.forEach(l => l.show(false)); spin = null; disk = null; moonBits = []; const Y0 = M === 'prae' ? 0.45 : M === 'rot' ? 0.15 : M === 'roche' ? 0.5 : 0; dyn.position.y = Y0;
    if (M === 'ana') {
      const ground = new THREE.Mesh(new THREE.CircleGeometry(1.7, 64), mat(0x8fae6b)); ground.rotation.x = -Math.PI / 2; dyn.add(ground);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 16, 0, 2 * Math.PI, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x9fc4ef, wireframe: true, transparent: true, opacity: 0.12 })); dyn.add(dome);
      const person = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.16, 12), mat(0x2f3a4a)); person.position.set(0, 0.08, 0); dyn.add(person);
      label(0, V(0, 0.02, -1.55), T(STR.S)); label(1, V(1.55, 0.02, 0), T(STR.W)); label(2, V(-1.55, 0.02, 0), T(STR.E));
      const P = S => V(-S.east * 1.5, S.up * 1.5, S.north * 1.5);
      if (!st.hide) {
        const tr = []; for (let n = 1; n <= 366; n += 2) tr.push(P(sun(Math.min(n, 365), st.ecc, st.tilt))); lineOf(tr, 0xe08a3c);
        for (let m = 1; m <= 12; m++) { const b = sph(m === st.mo ? 0.07 : 0.035, 0xffd040, { emissive: 0xffb000, emissiveIntensity: m === st.mo ? 1 : 0.5 }); b.position.copy(P(sun(dayN(m), st.ecc, st.tilt))); dyn.add(b); }
        const S = sun(dayN(st.mo), st.ecc, st.tilt); label(3, P(S).add(V(0.12, 0.05, 0)), date21(st.mo));
        lineOf([V(0, 0.16, 0), P(S)], 0xb08a3c, true);
      }
    } else if (M === 'prae') {
      const ecl = new THREE.Mesh(new THREE.CircleGeometry(1.3, 64), new THREE.MeshBasicMaterial({ color: 0x9fc4ef, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })); ecl.rotation.x = -Math.PI / 2; dyn.add(ecl);
      const sky = new THREE.Mesh(new THREE.SphereGeometry(2.4, 32, 12, 0, 2 * Math.PI, 0, Math.PI * 0.22), new THREE.MeshBasicMaterial({ color: 0x2c4470, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })); dyn.add(sky);
      STARS.forEach(([n, l, b], i) => { const s = sph(0.04, 0xfff2b0, { emissive: 0xffe080, emissiveIntensity: 1 }); s.position.copy(dirE(l, b).multiplyScalar(2.4)); dyn.add(s); label(i, dirE(l, b).multiplyScalar(2.4).add(V(0, 0.06, 0)), T(SNAME[n])); });
      lineOf([V(0, -0.6, 0), V(0, 2.4, 0)], 0x7f8c8d, true);
      axisDir = dirE(poleLon(st.dy), 90 - EPS);
      spin = new THREE.Group(); const earth = sph(0.3, 0x3a78c2); spin.add(earth); const band = new THREE.Mesh(new THREE.TorusGeometry(0.302, 0.012, 8, 48), mat(0x2f8f5b)); band.rotation.x = Math.PI / 2; spin.add(band);
      const mark = sph(0.05, 0xc0392b); mark.position.set(0.29, 0, 0); spin.add(mark);
      spin.quaternion.setFromUnitVectors(V(0, 1, 0), axisDir); dyn.add(spin);
      if (!st.hide) { lineOf([axisDir.clone().multiplyScalar(-0.6), axisDir.clone().multiplyScalar(2.4)], 0xc0392b); const c = []; for (let l = 0; l <= 360; l += 4) c.push(dirE(l, 90 - EPS).multiplyScalar(2.4)); lineOf(c, 0x6fa0d8, true); label(6, axisDir.clone().multiplyScalar(0.75).add(V(0.12, 0, 0)), T(STR.axis)); }
      else lineOf([axisDir.clone().multiplyScalar(-0.6), axisDir.clone().multiplyScalar(0.6)], 0xc0392b);
    } else if (M === 'rot') {
      const sc = 0.05, n = 900, pos = new Float32Array(n * 3); diskR = []; diskA = [];
      for (let i = 0; i < n; i++) { const u = (i * 0.618034) % 1, r = Math.min(30, -3 * Math.log(1 - 0.97 * u) + 0.3), arm = i % 2, a = arm * Math.PI + Math.log(r) * 2.1 + ((i * 37) % 13) / 13 * 0.6; diskR.push(r); diskA.push(a); pos.set([r * sc * Math.cos(a), (((i * 17) % 7) / 7 - 0.5) * 0.02, r * sc * Math.sin(a)], i * 3); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      disk = new THREE.Points(g, new THREE.PointsMaterial({ color: 0x3b4a9f, size: 0.04 })); dyn.add(disk);
      const bulge = sph(0.12, 0xffe2a8, { emissive: 0xffc870, emissiveIntensity: 0.7 }); bulge.scale.set(1, 0.6, 1); dyn.add(bulge);
      omega = r => (st.dm ? vObs(r) : vVis(r)) / r;
      if (st.dm) { const h = sph(1.6, 0x7f8c8d, { transparent: true, opacity: 0.1, depthWrite: false }); dyn.add(h); label(2, V(-1.1, 0.9, 0), T(STR.halo)); }
      const x = st.r * sc, star = sph(0.035, 0xff7043, { emissive: 0xff5020, emissiveIntensity: 0.8 }); star.position.set(x, 0, 0); dyn.add(star); label(0, V(x, 0.06, 0), T(STR.star));
      circle(x, 0, 0xc0392b, true);
      const arr = (v, col, z) => { const a = new THREE.ArrowHelper(V(0, 0, -1), V(x, 0.0, z), Math.max(0.05, v / 250 * 0.5), col, 0.06, 0.04); dyn.add(a); };
      if (!st.hide) arr(vObs(st.r), 0xe08a3c, 0); arr(st.dm ? vObs(st.r) : vVis(st.r), st.dm ? 0x2f8f5b : 0x2f6fae, 0.04);
    } else {
      const RS = 0.4, sat = sph(RS, 0xd9c08a); sat.scale.set(1, 0.9, 1); dyn.add(sat);
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.24 * RS, 2.27 * RS, 96), new THREE.MeshBasicMaterial({ color: 0x9c8250, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false })); ring.rotation.x = -Math.PI / 2; dyn.add(ring);
      label(1, V(-2.0 * RS, 0.05, 0.9 * RS), T(STR.ring));
      const dr = roche(st.typ), q = Math.pow(dr / st.d, 3), x = st.d * RS, col = st.typ === 'eis' ? 0xe8f2ff : 0x8a7f72;
      if (!st.hide) { circle(dr * RS, 0, 0xc0392b, true); label(2, V(0, 0.04, -dr * RS), T(STR.rl)); }
      circle(x, 0, 0x7f8c8d, true);
      moonOm = 0.35 / Math.pow(st.d, 1.5);
      if (q >= 1 && !st.hide) { for (let i = 0; i < 60; i++) { const b = sph(0.012 + 0.008 * ((i * 7) % 3) / 2, col); b.userData = { a: (i / 60 - 0.5) * 1.6, rr: x + (((i * 13) % 9) / 9 - 0.5) * 0.04 }; dyn.add(b); moonBits.push(b); } }
      else { const m = sph(0.06, col); m.userData = { a: 0, rr: x, moon: true }; if (!st.hide) m.scale.set(1 + 0.3 * Math.min(q, 1), 1, 1 - 0.1 * Math.min(q, 1)); dyn.add(m); moonBits.push(m); }
      label(0, V(x, 0.12, 0), T(STR.typO[st.typ]));
    }
  }
  bench.onFrame(dt => {
    tt += dt;
    if (spin) spin.quaternion.setFromUnitVectors(V(0, 1, 0), axisDir).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), tt * 0.8));
    if (disk) { const p = disk.geometry.attributes.position, sc = 0.05; for (let i = 0; i < diskR.length; i++) { const a = diskA[i] - omega(diskR[i]) * tt * 0.004; p.setX(i, diskR[i] * sc * Math.cos(a)); p.setZ(i, diskR[i] * sc * Math.sin(a)); } p.needsUpdate = true; }
    moonBits.forEach(b => { const u = b.userData, a = u.a - tt * moonOm; b.position.set(u.rr * Math.cos(a), 0, u.rr * Math.sin(a)); if (u.moon) b.rotation.y = -a; });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.himmel3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
