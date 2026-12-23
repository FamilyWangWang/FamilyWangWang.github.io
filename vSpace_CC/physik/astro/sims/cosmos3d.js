/* Astronomie – Planetenschleifen, Parallaxe, Finsternisjahreszeiten, HR-Diagramm (ES module). Distances not to scale.
   mode 'retro': circular orbits, Earth 1 AU / 365.25 d; Mars 1.524 AU / 686.98 d (i = 1.85°), Jupiter 5.203 AU / 4332.6 d
       (i = 1.30°). Day t = 0 … 800; opposition at t = 400 (Mars) and t = 200 (Jupiter). Geocentric ecliptic longitude λ and
       latitude β of the planet; apparent motion retrograde iff dλ/dt < 0. 3D: sight line Earth → planet extended to a
       star ring; the trail on the ring shows the last positions (height above the ecliptic exaggerated ×5).
   mode 'parallax': Earth orbit (1 AU), month m = 0 … 12 (Earth angle 30° per month). Star in the direction +x, perpendicular
       to the line Sun–Earth at m = 3 and m = 9. Proxima Centauri 1.30 pc (p = 0.768″), Sirius 2.64 pc (0.379″), Vega 7.68 pc
       (0.130″); p = 1 AU / d, d in pc = 1 / p″. Apparent shift against the far background = −p · sin(30° · m).
   mode 'eclipse': Moon orbit inclined i = 5.1° (toggle: 0°), node line fixed (regression ignored); the Sun passes the
       ascending node on day 100 and the descending node on day 282 (day d = 0 … 365, 1° of solar longitude per 1.0146 d).
       Ecliptic latitude of the Moon at new moon β = i · sin(λ☉ − Ω), at full moon the opposite sign. Approximate limits:
       solar eclipse (somewhere on Earth) if |β| < 1.5°, lunar eclipse (umbral) if |β| < 1.0°. Tilt drawn ×3.
   mode 'hr': Hertzsprung–Russell diagram, T 40000 … 2500 K (log, hot on the left), L 10⁻⁴ … 10⁶ L☉ (log). Stars (rounded):
       Sun 5772 K / 1; Sirius A 9940 / 25.4; Vega 9600 / 40; Proxima Centauri 3042 / 0.0017; Sirius B 25000 / 0.025;
       Betelgeuse 3600 / 100000; Rigel 12100 / 120000; Aldebaran 3900 / 440. R/R☉ = √L · (5772 K / T)² (Stefan–Boltzmann).
       Main-sequence model (rough): L = M^3.5, R = M^0.8, T = 5772 K · M^0.475, lifetime 10 Gyr · M^−2.5 (M = 0.5 … 15 M☉).
   apply(cfg) keys: mode, planet ('mars' | 'jup'), t, star ('prox' | 'sir' | 'vega'), m, d, full, incl, hs, M, hide, reset, locked
   seen: 'r:<planet>:<t>' + 'retro:<planet>' (while retrograde) · 'p:<star>:<m>' · 'e:<d>:<n|f>:<1|0>' + 'sol:<1|0>' / 'lun:<1|0>'
         when an eclipse occurs · 'h:<star>' · 'm:<M>'. Registers window.Sims.cosmos3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
export const PL = { mars: { a: 1.524, P: 686.98, i: 1.85, opp: 400 }, jup: { a: 5.203, P: 4332.6, i: 1.3, opp: 200 } };
export const STARS = { prox: { d: 1.302 }, sir: { d: 2.64 }, vega: { d: 7.68 } };
export const HR = { sun: [5772, 1], sira: [9940, 25.4], vega: [9600, 40], prox: [3042, 0.0017], sirb: [25000, 0.025], betel: [3600, 1e5], rigel: [12100, 1.2e5], alde: [3900, 440] };
const STR = {
  planet: L3('Planet', '行星', 'Planet'), plO: { mars: L3('Mars', '火星', 'Mars'), jup: L3('Jupiter', '木星', 'Jupiter') }, t: L3('Tag', '天数', 'Day'),
  star: L3('Stern', '恒星', 'Star'), stO: { prox: L3('Proxima Centauri', '比邻星', 'Proxima Centauri'), sir: L3('Sirius', '天狼星', 'Sirius'), vega: L3('Wega', '织女星', 'Vega') },
  m: L3('Monat (Stellung der Erde)', '月份（地球的位置）', 'Month (position of the Earth)'),
  d: L3('Tag im Jahr', '一年中的第几天', 'Day of the year'), full: L3('Vollmond (statt Neumond)', '满月（而不是新月）', 'Full moon (instead of new moon)'), incl: L3('Mondbahn geneigt (5,1°)', '月球轨道倾斜（5.1°）', 'Moon orbit inclined (5.1°)'),
  hs: L3('Stern', '恒星', 'Star'), M: L3('Masse des Hauptreihensterns (Sonnenmassen)', '主序星质量（太阳质量）', 'Mass of the main-sequence star (solar masses)'),
  hsO: { sun: L3('Sonne', '太阳', 'Sun'), sira: L3('Sirius A', '天狼星 A', 'Sirius A'), vega: L3('Wega', '织女星', 'Vega'), prox: L3('Proxima Centauri', '比邻星', 'Proxima Centauri'), sirb: L3('Sirius B', '天狼星 B', 'Sirius B'), betel: L3('Beteigeuze', '参宿四', 'Betelgeuse'), rigel: L3('Rigel', '参宿七', 'Rigel'), alde: L3('Aldebaran', '毕宿五', 'Aldebaran'), ms: L3('Hauptreihenstern …', '主序星……', 'Main-sequence star …') },
  roR: L3('Tag {t}: {pl} {dir} · Abstand Erde–{pl} {dist} AE · scheinbare Länge {lam}°', '第 {t} 天：{pl}{dir} · 地球到{pl}的距离 {dist} AU · 视黄经 {lam}°', 'Day {t}: {pl} {dir} · Earth–{pl} distance {dist} AU · apparent longitude {lam}°'),
  pro: L3('bewegt sich rechtläufig (nach Osten)', '顺行（向东运动）', 'moves prograde (eastwards)'), ret: L3('bewegt sich RÜCKLÄUFIG (nach Westen)', '逆行（向西运动）', 'moves RETROGRADE (westwards)'),
  roP: L3('Entfernung {d} pc = {ly} Lichtjahre · Parallaxe p = {p}″ · scheinbare Verschiebung jetzt {s}″', '距离 {d} pc = {ly} 光年 · 视差 p = {p}″ · 现在的视位移 {s}″', 'Distance {d} pc = {ly} light years · parallax p = {p}″ · apparent shift now {s}″'),
  roE: L3('Tag {d}, {ph}: Der Mond steht {b}° {ns} der Ekliptik · {ec}', '第 {d} 天，{ph}：月球位于黄道{ns} {b}° · {ec}', 'Day {d}, {ph}: the Moon is {b}° {ns} the ecliptic · {ec}'),
  nm: L3('Neumond', '新月', 'new moon'), fm: L3('Vollmond', '满月', 'full moon'), north: L3('nördlich', '以北', 'north of'), south: L3('südlich', '以南', 'south of'),
  sol: L3('Sonnenfinsternis!', '日食！', 'solar eclipse!'), lun: L3('Mondfinsternis!', '月食！', 'lunar eclipse!'), none: L3('keine Finsternis', '没有交食', 'no eclipse'),
  roH: L3('{n}: T = {T} K · L = {L} L☉ · R = {R} R☉', '{n}：T = {T} K · L = {L} L☉ · R = {R} R☉', '{n}: T = {T} K · L = {L} L☉ · R = {R} R☉'),
  roM: L3(' · Lebensdauer auf der Hauptreihe ≈ {life}', ' · 主序阶段寿命 ≈ {life}', ' · lifetime on the main sequence ≈ {life}'),
  gyr: L3('{x} Mrd. Jahre', '{z}', '{x} billion years'), myr: L3('{x} Mio. Jahre', '{z}', '{x} million years'),
  tR: L3('scheinbare Länge des Planeten (Grad) gegen die Zeit (Tage)', '行星视黄经（度）随时间（天）的变化', 'Apparent longitude of the planet (degrees) against time (days)'),
  tP: L3('Verschiebung des Sterns vor dem Hintergrund (Bogensekunden)', '恒星相对背景的位移（角秒）', 'Shift of the star against the background (arcseconds)'),
  tE: L3('Breite β des Mondes bei Neu- und Vollmond (Grad) im Lauf des Jahres', '一年中新月和满月时月球的黄纬 β（度）', 'Latitude β of the Moon at new and full moon (degrees) over the year'),
  tH: L3('Temperatur (K) – Leuchtkraft (L☉)', '温度（K）与光度（L☉）', 'Temperature (K) – luminosity (L☉)'),
  ms: L3('Hauptreihe', '主序带', 'main sequence'), giants: L3('Riesen', '巨星', 'giants'), wd: L3('Weiße Zwerge', '白矮星', 'white dwarfs'),
  lim: L3('Grenze Sonnenfinsternis ±1,5°', '日食界限 ±1.5°', 'solar eclipse limit ±1.5°'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · nicht maßstäblich', '拖动：旋转视角 · 滚轮：缩放 · 未按比例', 'Drag: rotate · scroll: zoom · not to scale'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export function planetPos(pl, t) { const P = PL[pl], th0 = 2 * Math.PI * P.opp / 365.25 * (1 - 365.25 / P.P), thE = 2 * Math.PI * t / 365.25, thP = th0 + 2 * Math.PI * t / P.P, Om = thP - 2 * Math.PI * (t - P.opp) / P.P - 60 * R;
  const E = [Math.cos(thE), Math.sin(thE), 0], u = thP - Om, Pp = [P.a * Math.cos(thP), P.a * Math.sin(thP), P.a * Math.sin(P.i * R) * Math.sin(u)];
  const dx = Pp[0] - E[0], dy = Pp[1] - E[1], dz = Pp[2]; let lam = Math.atan2(dy, dx) / R; if (lam < 0) lam += 360;
  return { E, P: Pp, lam, beta: Math.atan2(dz, Math.hypot(dx, dy)) / R, dist: Math.hypot(dx, dy, dz) }; }
export function retro(pl, t) { let d = planetPos(pl, t + 0.5).lam - planetPos(pl, t - 0.5).lam; if (d > 180) d -= 360; if (d < -180) d += 360; return d < 0; }
export const parShift = (s, m) => -(1 / STARS[s].d) * Math.sin(30 * m * R);
export function moonBeta(d, full, incl) { const lsun = (d - 100) / 1.0146; let b = (incl ? 5.1 : 0) * Math.sin(lsun * R); return full ? -b : b; }
export function eclipse(d, full, incl) { const b = Math.abs(moonBeta(d, full, incl)); return full ? b < 1.0 : b < 1.5; }
export function msStar(M) { const L = M ** 3.5, Rr = M ** 0.8, Tt = 5772 * M ** 0.475; return { T: Tt, L, R: Rr, life: 10 * M ** -2.5 }; }
export const radius = (Tt, L) => Math.sqrt(L) * (5772 / Tt) ** 2;
export function bbColor(Tt) { const st = [[2500, [255, 120, 50]], [3500, [255, 170, 90]], [5000, [255, 220, 170]], [6000, [255, 245, 230]], [7500, [235, 240, 255]], [10000, [200, 215, 255]], [40000, [155, 175, 255]]];
  for (let i = 1; i < st.length; i++) if (Tt <= st[i][0]) { const [a, c0] = st[i - 1], [b, c1] = st[i], f = Math.max(0, (Tt - a) / (b - a)); return c0.map((c, j) => Math.round(c + (c1[j] - c) * f)); } return st[st.length - 1][1]; }
const fmtL = L => L >= 1000 ? N(L, 0) : L >= 10 ? N(L, 1) : L >= 0.1 ? N(L, 2) : L >= 0.001 ? N(L, 4) : N(L, 5);
const fmtR = r => r >= 100 ? N(r, 0) : r >= 1 ? N(r, 2) : r >= 0.1 ? N(r, 3) : N(r, 4);
const pos = s => (s > 5e-4 ? '+' : s < -5e-4 ? '−' : '') + N(Math.abs(s), 3);

function makeFlat(init) {
  const st = Object.assign({ mode: 'retro', planet: 'mars', t: 0, star: 'prox', m: 0, d: 0, full: false, incl: true, hs: 'sun', M: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); return; } fn(v); update(); };
    ctl.planet = Controls.segmented({ label: () => T(STR.planet), value: st.planet, options: ['mars', 'jup'].map(v => ({ value: v, label: () => T(STR.plO[v]) })), onChange: guard('planet', v => { st.planet = v; }) });
    ctl.t = Controls.slider({ label: () => T(STR.t), min: 0, max: 800, step: 5, value: st.t, format: v => N(v, 0), onChange: guard('t', v => { st.t = Math.round(v / 5) * 5; }) });
    ctl.star = Controls.segmented({ label: () => T(STR.star), value: st.star, options: ['prox', 'sir', 'vega'].map(v => ({ value: v, label: () => T(STR.stO[v]) })), onChange: guard('star', v => { st.star = v; }) });
    ctl.m = Controls.stepper({ label: () => T(STR.m), min: 0, max: 12, value: st.m, onChange: guard('m', v => { st.m = v; }) });
    ctl.d = Controls.slider({ label: () => T(STR.d), min: 0, max: 365, step: 1, value: st.d, format: v => N(v, 0), onChange: guard('d', v => { st.d = Math.round(v); }) });
    ctl.full = Controls.toggle({ label: () => T(STR.full), value: st.full, onChange: guard('full', v => { st.full = v; }) });
    ctl.incl = Controls.toggle({ label: () => T(STR.incl), value: st.incl, onChange: guard('incl', v => { st.incl = v; }) });
    ctl.hs = Controls.segmented({ label: () => T(STR.hs), value: st.hs, options: [...Object.keys(HR), 'ms'].map(v => ({ value: v, label: () => T(STR.hsO[v]) })), onChange: guard('hs', v => { st.hs = v; }) });
    ctl.M = Controls.slider({ label: () => T(STR.M), min: 0.5, max: 15, step: 0.5, value: st.M, format: v => N(v, 1), onChange: guard('M', v => { st.M = Math.round(v * 2) / 2; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { retro: ['planet', 't'], parallax: ['star', 'm'], eclipse: ['d', 'full', 'incl'], hr: ['hs', 'M'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { const show = VIS[M].includes(k) && !locked(k) && !(k === 'M' && st.hs !== 'ms'); ctl[k].el.style.display = show ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'retro') { const p = planetPos(st.planet, st.t), r = retro(st.planet, st.t); see(`r:${st.planet}:${st.t}`); if (r) see('retro:' + st.planet);
      ro = T(STR.roR).replace('{t}', st.t).replace(/\{pl\}/g, T(STR.plO[st.planet])).replace('{dir}', T(r ? STR.ret : STR.pro)).replace('{dist}', N(p.dist, 2)).replace('{lam}', N(p.lam, 1)); }
    else if (M === 'parallax') { const d = STARS[st.star].d; see(`p:${st.star}:${st.m}`);
      ro = T(STR.roP).replace('{d}', N(d, 2)).replace('{ly}', N(d * 3.26, 1)).replace('{p}', N(1 / d, 3)).replace('{s}', pos(parShift(st.star, st.m))); }
    else if (M === 'eclipse') { const b = moonBeta(st.d, st.full, st.incl), ec = eclipse(st.d, st.full, st.incl), i = st.incl ? 1 : 0; see(`e:${st.d}:${st.full ? 'f' : 'n'}:${i}`); if (ec) see((st.full ? 'lun:' : 'sol:') + i);
      ro = T(STR.roE).replace('{d}', st.d).replace('{ph}', T(st.full ? STR.fm : STR.nm)).replace('{b}', N(Math.abs(b), 1)).replace('{ns}', T(b >= 0 ? STR.north : STR.south)).replace('{ec}', T(ec ? (st.full ? STR.lun : STR.sol) : STR.none)); }
    else { if (st.hs === 'ms') { const s = msStar(st.M); see('m:' + st.M); const life = (s.life >= 1 ? T(STR.gyr).replace('{x}', N(s.life, 1)) : T(STR.myr).replace('{x}', N(s.life * 1000, 0))).replace('{z}', s.life >= 0.1 ? N(s.life * 10, s.life >= 1 ? 0 : 1) + ' 亿年' : N(s.life * 1e5, 0) + ' 万年');
        ro = T(STR.roH).replace('{n}', T(STR.hsO.ms).replace(' …', '') + ' ' + N(st.M, 1) + ' M☉').replace('{T}', N(Math.round(s.T / 10) * 10, 0)).replace('{L}', fmtL(s.L)).replace('{R}', fmtR(s.R)) + T(STR.roM).replace('{life}', life); }
      else { const [Tt, L] = HR[st.hs]; see('h:' + st.hs); ro = T(STR.roH).replace('{n}', T(STR.hsO[st.hs])).replace('{T}', N(Tt, 0)).replace('{L}', fmtL(L)).replace('{R}', fmtR(radius(Tt, L))); } }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const ax = (x0, x1, y0, y1) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); };
    if (M === 'retro') {
      s.txt(170, 13, T(STR.tR), 9.5, 'middle', 'var(--muted)', 600);
      const ls = []; for (let t = 0; t <= 800; t += 5) ls.push(planetPos(st.planet, t).lam);
      for (let i = 1; i < ls.length; i++) while (ls[i] - ls[i - 1] > 180) ls[i] -= 360, 0; for (let i = 1; i < ls.length; i++) while (ls[i] - ls[i - 1] < -180) ls[i] += 360;
      const lo = Math.min(...ls), hi = Math.max(...ls), X = t => 40 + t / 800 * 284, Y = l => 142 - (l - lo) / (hi - lo || 1) * 118;
      ax(40, 324, 142, 20); [0, 200, 400, 600, 800].forEach(t => s.txt(X(t), 154, String(t), 8, 'middle', 'var(--muted)', 500));
      [lo, (lo + hi) / 2, hi].forEach(l => s.txt(36, Y(l) + 3, N(((l % 360) + 360) % 360, 0) + '°', 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      let d = ''; for (let i = 0; i * 5 <= st.t; i++) d += (i ? 'L' : 'M') + X(i * 5).toFixed(1) + ',' + Y(ls[i]).toFixed(1);
      s.el('path', { d, style: 'fill:none;stroke:#c0392b;stroke-width:1.8' }); s.el('circle', { cx: X(st.t), cy: Y(ls[st.t / 5]), r: 3, style: 'fill:#c0392b' });
    } else if (M === 'parallax') {
      s.txt(170, 13, T(STR.tP), 9.5, 'middle', 'var(--muted)', 600);
      const X = m => 40 + m / 12 * 284, Y = v => 82 - v / 0.8 * 55; ax(40, 324, 142, 20); s.el('line', { x1: 40, y1: Y(0), x2: 324, y2: Y(0), style: 'stroke:var(--muted);stroke-dasharray:2 2' });
      for (let m = 0; m <= 12; m += 3) s.txt(X(m), 154, String(m), 8, 'middle', 'var(--muted)', 500); [-0.8, -0.4, 0, 0.4, 0.8].forEach(v => s.txt(36, Y(v) + 3, N(v, 1), 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      let d = ''; for (let m = 0; m <= 12.001; m += 0.1) d += (m ? 'L' : 'M') + X(m).toFixed(1) + ',' + Y(parShift(st.star, m)).toFixed(1);
      s.el('path', { d, style: 'fill:none;stroke:#2b4f8a;stroke-width:1.8' }); s.el('circle', { cx: X(st.m), cy: Y(parShift(st.star, st.m)), r: 3, style: 'fill:#2b4f8a' });
    } else if (M === 'eclipse') {
      s.txt(170, 13, T(STR.tE), 9.5, 'middle', 'var(--muted)', 600);
      const X = d => 40 + d / 365 * 284, Y = b => 82 - b / 6 * 55; ax(40, 324, 142, 20);
      [-1.5, 1.5].forEach(b => s.el('line', { x1: 40, y1: Y(b), x2: 324, y2: Y(b), style: 'stroke:#e08a2c;stroke-dasharray:3 2' })); s.txt(322, Y(1.5) - 3, T(STR.lim), 7.5, 'end', '#e08a2c', 600);
      s.el('line', { x1: 40, y1: Y(0), x2: 324, y2: Y(0), style: 'stroke:var(--muted)' });
      [0, 100, 200, 300].forEach(d => s.txt(X(d), 154, String(d), 8, 'middle', 'var(--muted)', 500)); [-5, 0, 5].forEach(b => s.txt(36, Y(b) + 3, (b > 0 ? '+' : b < 0 ? '−' : '') + Math.abs(b) + '°', 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      [[false, '#2b4f8a'], [true, '#8a3f8f']].forEach(([f, c]) => { let d = ''; for (let x = 0; x <= 365; x += 2) d += (x ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(moonBeta(x, f, st.incl)).toFixed(1); s.el('path', { d, style: `fill:none;stroke:${c};stroke-width:${f === st.full ? 2 : 1};opacity:${f === st.full ? 1 : 0.45}` }); });
      s.el('circle', { cx: X(st.d), cy: Y(moonBeta(st.d, st.full, st.incl)), r: 3.2, style: `fill:${eclipse(st.d, st.full, st.incl) ? '#c0392b' : '#333'}` });
    } else {
      s.txt(170, 13, T(STR.tH), 9.5, 'middle', 'var(--muted)', 600);
      const X = Tt => 40 + (Math.log10(40000) - Math.log10(Tt)) / (Math.log10(40000) - Math.log10(2500)) * 284, Y = L => 142 - (Math.log10(L) + 4) / 10 * 122; ax(40, 324, 142, 20);
      [40000, 20000, 10000, 5000, 2500].forEach(Tt => s.txt(X(Tt), 154, N(Tt, 0), 8, 'middle', 'var(--muted)', 500)); [-4, -2, 0, 2, 4, 6].forEach(e => s.txt(36, Y(10 ** e) + 3, '10' + ['⁻⁴', '⁻²', '⁰', '²', '⁴', '⁶'][(e + 4) / 2], 8, 'end', 'var(--muted)', 500));
      let d = ''; for (let m = 0.5; m <= 15.01; m += 0.25) { const q = msStar(m); d += (m > 0.5 ? 'L' : 'M') + X(q.T).toFixed(1) + ',' + Y(q.L).toFixed(1); } s.el('path', { d, style: 'fill:none;stroke:#bbb;stroke-width:6;opacity:.5' });
      Object.keys(HR).forEach(k => { const [Tt, L] = HR[k], c = bbColor(Tt), cur = k === st.hs; s.el('circle', { cx: X(Tt), cy: Y(L), r: cur ? 4.5 : 3, style: `fill:rgb(${c.join(',')});stroke:${cur ? '#c0392b' : '#555'};stroke-width:${cur ? 1.8 : 0.6}` }); });
      if (st.hs === 'ms' && !st.hide) { const q = msStar(st.M); s.el('circle', { cx: X(q.T), cy: Y(q.L), r: 4.5, style: `fill:rgb(${bbColor(q.T).join(',')});stroke:#c0392b;stroke-width:1.8` }); }
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'planet', 't', 'star', 'm', 'd', 'full', 'incl', 'hs', 'M'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { retro: [V(0, 4.3, 2.9), V(0, 0, 0.1)], parallax: [V(0.2, 1.7, 2.1), V(0.85, 0, 0)], eclipse: [V(0, 1.35, 1.6), V(0, 0, 0)], hr: [V(0, 0.5, 2.05), V(0, 0.42, 0)] };
function ring(r, col, op = 1) { const p = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * 2 * Math.PI; p.push(V(r * Math.cos(a), 0, -r * Math.sin(a))); } return new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op })); }
const toV = (x, y, z, s) => V(x * s, z * s, -y * s);   // ecliptic (x, y, z) → scene (x, up, −y)
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.retro[0], target: CAM.retro[1], fov: 34, minDistance: 0.3, maxDistance: 8, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { retro: new THREE.Group(), parallax: new THREE.Group(), eclipse: new THREE.Group(), hr: new THREE.Group() }; Object.values(G).forEach(g => { g.position.y = 0.06; scene.add(g); });
  const sunMat = new THREE.MeshBasicMaterial({ color: 0xffc53a }), earthMat = new THREE.MeshStandardMaterial({ color: 0x3a78c8, roughness: 0.6 });
  const ball = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), m);
  /* retro */
  const sunR = ball(0.05, sunMat), earthRing = ring(1, 0x3a78c8, 0.6); G.retro.add(sunR, earthRing, ring(1, 0xc0392b, 0.6));
  const eR = ball(0.035, earthMat), pR = ball(0.035, new THREE.MeshStandardMaterial({ color: 0xc0392b })); G.retro.add(eR, pR);
  const RING = 1.9; const starRing = ring(RING, 0x777777, 0.35); G.retro.add(starRing);
  const rs = (() => { const p = []; let s = 7; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; for (let i = 0; i < 260; i++) { const a = r() * 2 * Math.PI; p.push(RING * Math.cos(a), (r() - 0.5) * 0.3, -RING * Math.sin(a)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: 0x556070, size: 0.02 })); })(); G.retro.add(rs);
  const sight = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]), new THREE.LineDashedMaterial({ color: 0x8a3f8f, dashSize: 0.02, gapSize: 0.015 })); G.retro.add(sight);
  const trail = new THREE.InstancedMesh(new THREE.SphereGeometry(0.016, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc0392b }), 161); trail.frustumCulled = false; G.retro.add(trail);
  const lPl = bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }), lEa = bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) });
  /* parallax */
  const PS = 0.3; G.parallax.add(ball(0.045, sunMat), ring(PS, 0x3a78c8, 0.6)); const eP = ball(0.025, earthMat); G.parallax.add(eP);
  const nearStar = ball(0.03, new THREE.MeshBasicMaterial({ color: 0xfff1c0 })); G.parallax.add(nearStar);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 1.0), new THREE.MeshBasicMaterial({ color: 0x1b2433 })); wall.scale.x = 1; G.parallax.add(wall);
  const wallX = 1.7; wall.geometry = new THREE.PlaneGeometry(1.6, 0.7); wall.position.set(wallX, 0.0, 0); wall.rotation.y = -Math.PI / 2;
  const bg = (() => { const p = []; let s = 3; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; for (let i = 0; i < 120; i++) p.push(wallX - 0.01, (r() - 0.5) * 0.65, (r() - 0.5) * 1.5); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.012 })); })(); G.parallax.add(bg);
  const pLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]), new THREE.LineBasicMaterial({ color: 0xffd34d })); G.parallax.add(pLine);
  const mark = ball(0.018, new THREE.MeshBasicMaterial({ color: 0xffd34d })), m3 = ball(0.012, new THREE.MeshBasicMaterial({ color: 0x9fb8ff })), m9 = m3.clone(); G.parallax.add(mark, m3, m9);
  const lStar = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) });
  /* eclipse */
  const ES = 0.75; G.eclipse.add(ball(0.07, sunMat), ring(ES, 0x3a78c8, 0.5)); const eE = ball(0.03, earthMat), moonE = ball(0.012, new THREE.MeshStandardMaterial({ color: 0xcfcfcf })); G.eclipse.add(eE, moonE);
  const moonOrbit = ring(0.13, 0x999999, 0.8); G.eclipse.add(moonOrbit);
  const nodeLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(-1, 0, 0), V(1, 0, 0)]), new THREE.LineDashedMaterial({ color: 0xe08a2c, dashSize: 0.03, gapSize: 0.02 })); G.eclipse.add(nodeLine);
  const ray = new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]), new THREE.LineBasicMaterial({ color: 0xffb020 })); G.eclipse.add(ray);
  const lEcl = bench.label(V(0, 0, 0), { offset: V(0, 0.08, 0) });
  /* hr */
  const HX = Tt => -0.75 + (Math.log10(40000) - Math.log10(Tt)) / (Math.log10(40000) - Math.log10(2500)) * 1.5, HY = L => (Math.log10(L) + 4) / 10 * 0.95;
  const board = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.08), new THREE.MeshStandardMaterial({ color: 0x141b26 })); board.position.set(0, 0.47, -0.04); G.hr.add(board);
  const msPts = []; for (let m = 0.5; m <= 15.01; m += 0.25) { const q = msStar(m); msPts.push(V(HX(q.T), HY(q.L), -0.03)); }
  G.hr.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(msPts), 64, 0.025, 8), new THREE.MeshBasicMaterial({ color: 0x5a6a80, transparent: true, opacity: 0.5 })));
  const hrStars = {}, hrL = {};
  const hrSize = r => 0.01 + 0.011 * Math.max(0, Math.log10(r) + 2.2);
  Object.keys(HR).forEach(k => { const [Tt, L] = HR[k], c = bbColor(Tt), m = ball(1, new THREE.MeshBasicMaterial({ color: new THREE.Color(`rgb(${c.join(',')})`) })); m.scale.setScalar(hrSize(radius(Tt, L))); m.position.set(HX(Tt), HY(L), 0); G.hr.add(m); hrStars[k] = m; hrL[k] = bench.label(m.position, { offset: V(0, 0.05, 0) }); });
  const msBall = ball(1, new THREE.MeshBasicMaterial({ color: 0xffffff })); G.hr.add(msBall); const lMs = bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) });
  const hrAx = [[V(-0.7, -0.05, 0), '40 000 K'], [V(0.72, -0.05, 0), '2 500 K']].map(([p, t]) => { const l = bench.label(p, { offset: V(0, 0, 0), fixed: true }); l.text = t; return l; });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]).add(V(0, 0.06, 0)); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    [lPl, lEa].forEach(l => l.show(M === 'retro')); lStar.show(M === 'parallax'); lEcl.show(M === 'eclipse' && !st.hide); Object.values(hrL).forEach(l => l.show(M === 'hr')); lMs.show(M === 'hr' && st.hs === 'ms'); hrAx.forEach(l => l.show(M === 'hr'));
    const key = JSON.stringify([M, st.planet, st.t, st.star, st.m, st.d, st.full, st.incl, st.hs, st.M, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    const off = V(0, 0.06, 0);
    if (M === 'retro') {
      const P = PL[st.planet], sc = 1 / P.a, p = planetPos(st.planet, st.t);
      earthRing.scale.setScalar(sc);
      const sceneOf = (x, y, z) => V(x * sc, z * sc * 5, -y * sc);
      const Ep = sceneOf(p.E[0], p.E[1], 0), Pp = sceneOf(p.P[0], p.P[1], p.P[2]);
      eR.position.copy(Ep); pR.position.copy(Pp);
      const onRing = q => { const e = sceneOf(q.E[0], q.E[1], 0), d = sceneOf(q.P[0], q.P[1], q.P[2]).sub(e); const A = d.x * d.x + d.z * d.z, B = 2 * (e.x * d.x + e.z * d.z), C = e.x * e.x + e.z * e.z - RING * RING; const k = (-B + Math.sqrt(B * B - 4 * A * C)) / (2 * A); return e.add(d.multiplyScalar(k)); };
      sight.geometry.setFromPoints([Ep, onRing(p)]); sight.computeLineDistances(); sight.visible = !st.hide;
      let n = 0; const m4 = new THREE.Matrix4(); if (!st.hide) for (let t = Math.max(0, st.t - 200); t <= st.t; t += 5) { m4.setPosition(onRing(planetPos(st.planet, t))); trail.setMatrixAt(n++, m4); }
      trail.count = n; trail.instanceMatrix.needsUpdate = true;
      lPl.retarget(Pp.clone().add(off)); lPl.text = T(STR.plO[st.planet]); lEa.retarget(Ep.clone().add(off)); lEa.text = I18N.lang === 'zh' ? '地球' : I18N.lang === 'en' ? 'Earth' : 'Erde';
    } else if (M === 'parallax') {
      const th = 30 * st.m * R, E = V(PS * Math.cos(th), 0, -PS * Math.sin(th)); eP.position.copy(E);
      const dS = 0.5 + 0.12 * STARS[st.star].d; nearStar.position.set(dS, 0, 0);
      const hit = p0 => { const d = nearStar.position.clone().sub(p0); const k = (wallX - p0.x) / d.x; return p0.clone().add(d.multiplyScalar(k)); };
      const h = hit(E); pLine.geometry.setFromPoints([E, h]); mark.position.copy(h); mark.visible = pLine.visible = !st.hide;
      m3.position.copy(hit(V(0, 0, -PS))); m9.position.copy(hit(V(0, 0, PS))); m3.visible = m9.visible = !st.hide;
      lStar.retarget(nearStar.position.clone().add(off)); lStar.text = T(STR.stO[st.star]) + ' · ' + N(STARS[st.star].d, 2) + ' pc';
    } else if (M === 'eclipse') {
      const lsun = (st.d - 100) / 1.0146 * R + Math.PI;  // Earth seen from the Sun is opposite
      const E = V(ES * Math.cos(lsun), 0, -ES * Math.sin(lsun)); eE.position.copy(E); moonOrbit.position.copy(E);
      const tilt = (st.incl ? 5.1 * 3 : 0) * R; moonOrbit.rotation.set(0, 0, 0); moonOrbit.rotateOnWorldAxis(V(1, 0, 0), tilt);
      nodeLine.position.set(0, 0, 0); nodeLine.geometry.setFromPoints([E.clone().add(V(-0.2, 0, 0)), E.clone().add(V(0.2, 0, 0))]); nodeLine.computeLineDistances();
      // Moon on the line Sun–Earth (new moon: towards the Sun, full moon: away), lifted by its latitude (×3)
      const toSun = E.clone().negate().normalize(), mdir = st.full ? toSun.clone().negate() : toSun;
      const b = moonBeta(st.d, st.full, st.incl) * 3 * R; moonE.position.copy(E).add(mdir.multiplyScalar(0.13 * Math.cos(b))).add(V(0, 0.13 * Math.sin(b), 0));
      ray.geometry.setFromPoints([V(0, 0, 0), E.clone().add(E.clone().normalize().multiplyScalar(0.25))]);
      const ec = eclipse(st.d, st.full, st.incl); ray.material.color.setHex(ec ? 0xc0392b : 0xffb020); lEcl.retarget(E.clone().add(off)); lEcl.text = T(ec ? (st.full ? STR.lun : STR.sol) : STR.none);
    } else {
      Object.keys(HR).forEach(k => { hrL[k].text = T(STR.hsO[k]); const cur = k === st.hs; hrStars[k].material.color.set(`rgb(${bbColor(HR[k][0]).join(',')})`); hrL[k].show(true); hrL[k].el && (hrL[k].el.style.fontWeight = cur ? '700' : ''); });
      msBall.visible = st.hs === 'ms' && !st.hide; if (msBall.visible) { const q = msStar(st.M); msBall.position.set(HX(q.T), HY(q.L), 0.01); msBall.scale.setScalar(hrSize(q.R)); msBall.material.color.set(`rgb(${bbColor(q.T).join(',')})`); lMs.retarget(msBall.position); lMs.text = N(st.M, 1) + ' M☉'; }
      const sel = st.hs !== 'ms' ? hrStars[st.hs] : null; Object.values(hrStars).forEach(m => { m.material.transparent = !!sel && m !== sel; m.material.opacity = sel && m !== sel ? 0.55 : 1; });
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.cosmos3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
