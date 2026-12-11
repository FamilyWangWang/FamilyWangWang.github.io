/* Astronomie 2 – Gezeiten, Exoplaneten, Hubble-Expansion, Gravitationslinse (ES module). Distances not to scale.
   mode 'tide': equilibrium tide on an ocean-covered Earth. Moon fixed in direction +x; Sun at elongation E (0 = new moon,
       180 = full moon) on the other side of the Moon's direction. Tidal effect of the Sun = 0.46 × that of the Moon
       (M☉/M☾ · (d☾/d☉)³). Height at an equatorial harbour at angle φ from the Moon: h = cos 2φ + 0.46 · cos 2(φ + E)
       (unit: lunar tide amplitude). φ = 360° · hour / 24.84 h (lunar day). Amplitude A(E) = √(1 + 0.46² + 2·0.46·cos 2E):
       spring tide 1.46 (E = 0°, 180°), neap tide 0.54 (E = 90°, 270°). Tidal acceleration ∝ 3(r̂·m̂)m̂ − r̂.
   mode 'exo': Sun-like star (R☉, M☉). Planet Earth (6371 km, 1 M⊕), Neptune (24 622 km, 17.15 M⊕), Jupiter (69 911 km,
       317.83 M⊕). a = 0.05 … 1 AU, P = a^1.5 years. Impact parameter b = a/R☉ · cos i; transit iff b < 1 + k, k = Rp/R☉.
       Flux = 1 − overlap(disc planet, disc star)/π (no limb darkening); depth k². Duration T = P/π · asin(√((1+k)² − b²)
       / (a/R☉ · sin i)). RV semi-amplitude K = 28.43 m/s · (Mp/MJ) · sin i / √(a/AU); v_r = −K · sin ψ (ψ = 0 at transit).
   mode 'hub': raisin-cake model. Comoving galaxy positions (unit 10 Mpc); galaxies A (0|0|0), B (2|0|0), C (0|0|−4).
       Stretch factor s = 1 … 2: every distance d → s·d, Δd = (s − 1)·d (Hubble law, same from every galaxy).
       Light emitted at stretch 1 arrives with λ = s · λ₀ (Hα 656 nm), z = s − 1. H₀ ≈ 70 km/s/Mpc.
   mode 'lens': point-mass lens, source offset β and lens mass M (relative). Einstein radius θE = √M (unit θ₁ = θE for
       M = 1). Images θ± = (β ± √(β² + 4θE²))/2; total magnification μ = (u² + 2)/(u·√(u² + 4)), u = β/θE (u = 0: ring).
   apply(cfg) keys: mode, E, hour, arr, pl, a, inc, ps, sc, home, vel, beta, M, hide, reset, locked
   seen: 'hw:a' / 'hw:b' (high water near φ = 0° / 180°) · 'rng:<E>' · 'arr' · 'tr:<pl>:<a>:<0|1>' · 'k:<pl>:<a>' ·
         'sc:<s>' · 'hv:<home>' (home ≠ A and s ≥ 1.2) · 'ring:<M>' (β = 0) · 'b:<β>:<M>' · 'mu2max' (μ ≥ 2 at β = 0.55, M = 1).
   Registers window.Sims.sky3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
export const AS = 0.46, LDAY = 24.84;
export const PLN = { earth: { r: 6371, m: 1 / 317.83 }, nep: { r: 24622, m: 17.15 / 317.83 }, jup: { r: 69911, m: 1 } };
const RSUN = 695700, AU = 149.598e6;
export const GAL = { A: [0, 0, 0], B: [2, 0, 0], C: [0, 0, -4] };
const STR = {
  E: L3('Mondphase: Winkel Sonne–Erde–Mond', '月相：太阳–地球–月球的夹角', 'Moon phase: angle Sun–Earth–Moon'), hour: L3('Uhrzeit am Hafen (Stunden)', '港口的时间（小时）', 'Time at the harbour (hours)'),
  arr: L3('Gezeitenkräfte zeigen', '显示引潮力', 'Show tidal forces'),
  pl: L3('Planet', '行星', 'Planet'), plO: { earth: L3('Erdgröße', '地球大小', 'Earth-size'), nep: L3('Neptungröße', '海王星大小', 'Neptune-size'), jup: L3('Jupitergröße', '木星大小', 'Jupiter-size') },
  a: L3('Bahnradius', '轨道半径', 'Orbital radius'), inc: L3('Bahnneigung i (Grad, 90° = genau von der Kante)', '轨道倾角 i（度，90° = 正好侧对）', 'Inclination i (degrees, 90° = exactly edge-on)'),
  ps: L3('Bahnposition (Grad, 0° = vor dem Stern)', '轨道位置（度，0° = 在恒星前方）', 'Orbital position (degrees, 0° = in front of the star)'),
  sc: L3('Streckung des Raums seit dem Start', '自开始以来空间的拉伸倍数', 'Stretch of space since the start'), home: L3('Wir stehen auf Galaxie', '我们所在的星系', 'We stand on galaxy'),
  vel: L3('Fluchtbewegung zeigen', '显示退行运动', 'Show recession'),
  beta: L3('Versatz der Quelle β (in θ₁)', '光源的偏移 β（单位 θ₁）', 'Offset of the source β (in θ₁)'), M: L3('Masse der Linse (relativ)', '透镜的质量（相对值）', 'Mass of the lens (relative)'),
  roT: L3('{h} h: Wasserstand am Hafen {v} · Tidenhub heute {r} ({k}) · Einheit: Mondflut', '{h} 时：港口水位 {v} · 今天的潮差 {r}（{k}）· 单位：月球潮', '{h} h: water level at the harbour {v} · tidal range today {r} ({k}) · unit: lunar tide'),
  spring: L3('Springtide', '大潮', 'spring tide'), neap: L3('Nipptide', '小潮', 'neap tide'), mid: L3('dazwischen', '介于两者之间', 'in between'),
  roX: L3('{tr} · K = {K} m/s · Stern jetzt {v} m/s', '{tr} · K = {K} m/s · 恒星此刻 {v} m/s', '{tr} · K = {K} m/s · star now {v} m/s'),
  trY: L3('Transit: b = {b}, Tiefe {d} %, Dauer {T} h', '凌星：b = {b}，深度 {d} %，持续 {T} 小时', 'Transit: b = {b}, depth {d} %, duration {T} h'), trN: L3('kein Transit (b = {b})', '没有凌星（b = {b}）', 'no transit (b = {b})'),
  roH: L3('{rows} · Hα: 656 nm → {l} nm (z = {z})', '{rows} · Hα：656 nm → {l} nm（z = {z}）', '{rows} · Hα: 656 nm → {l} nm (z = {z})'),
  roL: L3('θ_E = {E} · Bilder bei {p} und {m} · Helligkeit ×{mu}', 'θ_E = {E} · 像位于 {p} 和 {m} · 亮度 ×{mu}', 'θ_E = {E} · images at {p} and {m} · brightness ×{mu}'),
  roR: L3('Einsteinring mit Radius θ_E = {E}', '爱因斯坦环，半径 θ_E = {E}', 'Einstein ring with radius θ_E = {E}'),
  moon: L3('Mond', '月球', 'Moon'), sun: L3('zur Sonne', '朝向太阳', 'to the Sun'), harb: L3('Hafen', '港口', 'harbour'),
  earthDir: L3('zur Erde', '朝向地球', 'to Earth'), star: L3('Stern', '恒星', 'star'),
  lens: L3('Linse', '透镜', 'lens'), src: L3('Quelle', '光源', 'source'), obs: L3('Beobachter', '观察者', 'observer'),
  tT: L3('Wasserstand am Hafen im Lauf eines Mondtags (24 h 50 min)', '一个太阴日（24 小时 50 分）内港口的水位', 'Water level at the harbour over one lunar day (24 h 50 min)'),
  tX1: L3('Helligkeit des Sterns (Stunden um die Transitmitte)', '恒星亮度（凌星中点前后的小时）', 'Brightness of the star (hours around mid-transit)'),
  tX2: L3('Radialgeschwindigkeit des Sterns (m/s) über einen Umlauf', '恒星的视向速度（m/s），一个公转周期', 'Radial velocity of the star (m/s) over one orbit'),
  tH: L3('Zunahme der Entfernung Δd gegen Anfangsentfernung d₀ (Mpc)', '距离增加量 Δd 与初始距离 d₀ 的关系（Mpc）', 'Increase of distance Δd against initial distance d₀ (Mpc)'),
  tL1: L3('Himmelsansicht', '天空中的样子', 'View of the sky'), tL2: L3('Helligkeit gegen Versatz β', '亮度与偏移 β 的关系', 'Brightness against offset β'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · nicht maßstäblich', '拖动：旋转视角 · 滚轮：缩放 · 未按比例', 'Drag: rotate · scroll: zoom · not to scale'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- models ---------- */
export const tideH = (phi, E) => Math.cos(2 * phi * R) + AS * Math.cos(2 * (phi + E) * R);
export const tideA = E => Math.sqrt(1 + AS * AS + 2 * AS * Math.cos(2 * E * R));
export function exo(pl, a, inc) {
  const P = PLN[pl], k = P.r / RSUN, aR = a * AU / RSUN, b = aR * Math.cos(inc * R), tr = b < 1 + k, Pd = 365.25 * a ** 1.5;
  const T = tr ? Pd * 24 / Math.PI * Math.asin(Math.min(1, Math.sqrt((1 + k) ** 2 - b * b) / (aR * Math.sin(inc * R)))) : 0;
  return { k, aR, b, tr, Pd, T, depth: k * k, K: 28.43 * P.m * Math.sin(inc * R) / Math.sqrt(a) };
}
export function overlap(d, k) {
  if (d >= 1 + k) return 0; if (d <= 1 - k) return Math.PI * k * k;
  const a1 = Math.acos((d * d + 1 - k * k) / (2 * d)), a2 = Math.acos((d * d + k * k - 1) / (2 * d * k));
  return a1 + k * k * a2 - 0.5 * Math.sqrt(Math.max(0, (-d + 1 + k) * (d + 1 - k) * (d - 1 + k) * (d + 1 + k)));
}
export function flux(pl, a, inc, hours) { const e = exo(pl, a, inc), psi = 2 * Math.PI * hours / (e.Pd * 24); if (Math.cos(psi) <= 0) return 1;
  const d = Math.hypot(e.aR * Math.sin(psi), e.b * Math.cos(psi)); return 1 - overlap(d, e.k) / Math.PI; }
export const dist = (h, g) => Math.hypot(...GAL[g].map((v, i) => v - GAL[h][i])) * 10;
export function lensImg(beta, M) { const E = Math.sqrt(M), s = Math.sqrt(beta * beta + 4 * M), u = beta / E; return { E, p: (beta + s) / 2, m: (beta - s) / 2, mu: u > 0 ? (u * u + 2) / (u * Math.sqrt(u * u + 4)) : Infinity }; }
const sgn = (v, d) => (v > 0 ? '+' : v < 0 ? '−' : '') + N(Math.abs(v), d);
const fmtK = K => K >= 10 ? N(K, 0) : K >= 1 ? N(K, 1) : N(K, 2);
const fmtD = d => { const p = d * 100; return N(p, p >= 1 ? 2 : p >= 0.1 ? 3 : 4); };

function makeFlat(init) {
  const st = Object.assign({ mode: 'tide', E: 0, hour: 0, arr: false, pl: 'jup', a: 0.05, inc: 90, ps: 30, sc: 1, home: 'A', vel: false, beta: 0.8, M: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    ctl.E = Controls.slider({ label: () => T(STR.E), min: 0, max: 360, step: 15, value: st.E, format: v => N(v, 0) + '°', onChange: guard('E', v => { st.E = Math.round(v / 15) * 15 % 360; }) });
    ctl.hour = Controls.slider({ label: () => T(STR.hour), min: 0, max: 24.8, step: 0.4, value: st.hour, format: v => N(v, 1), onChange: guard('hour', v => { st.hour = Math.round(v / 0.4) * 0.4; }) });
    ctl.arr = Controls.toggle({ label: () => T(STR.arr), value: st.arr, onChange: guard('arr', v => { st.arr = v; }) });
    ctl.pl = Controls.segmented({ label: () => T(STR.pl), value: st.pl, options: ['earth', 'nep', 'jup'].map(v => ({ value: v, label: () => T(STR.plO[v]) })), onChange: guard('pl', v => { st.pl = v; }) });
    ctl.a = Controls.segmented({ label: () => T(STR.a), value: st.a, options: [0.05, 0.1, 0.5, 1].map(v => ({ value: v, label: () => N(v, v < 0.1 ? 2 : v < 1 ? 1 : 0) + (I18N.lang === 'de' ? ' AE' : ' AU') })), onChange: guard('a', v => { st.a = +v; }) });
    ctl.inc = Controls.slider({ label: () => T(STR.inc), min: 80, max: 90, step: 0.1, value: st.inc, format: v => N(v, 1) + '°', onChange: guard('inc', v => { st.inc = Math.round(v * 10) / 10; }) });
    ctl.ps = Controls.slider({ label: () => T(STR.ps), min: -180, max: 180, step: 5, value: st.ps, format: v => N(v, 0) + '°', onChange: guard('ps', v => { st.ps = Math.round(v / 5) * 5; }) });
    ctl.sc = Controls.slider({ label: () => T(STR.sc), min: 1, max: 2, step: 0.1, value: st.sc, format: v => '×' + N(v, 1), onChange: guard('sc', v => { st.sc = Math.round(v * 10) / 10; }) });
    ctl.home = Controls.segmented({ label: () => T(STR.home), value: st.home, options: ['A', 'B', 'C'].map(v => ({ value: v, label: () => v })), onChange: guard('home', v => { st.home = v; }) });
    ctl.vel = Controls.toggle({ label: () => T(STR.vel), value: st.vel, onChange: guard('vel', v => { st.vel = v; }) });
    ctl.beta = Controls.slider({ label: () => T(STR.beta), min: 0, max: 1.5, step: 0.05, value: st.beta, format: v => N(v, 2), onChange: guard('beta', v => { st.beta = Math.round(v * 20) / 20; }) });
    ctl.M = Controls.slider({ label: () => T(STR.M), min: 0.25, max: 4, step: 0.25, value: st.M, format: v => N(v, 2), onChange: guard('M', v => { st.M = Math.round(v * 4) / 4; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { tide: ['E', 'hour', 'arr'], exo: ['pl', 'a', 'inc', 'ps'], hub: ['sc', 'home', 'vel'], lens: ['beta', 'M'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'tide') {
      const phi = st.hour / LDAY * 360, h = tideH(phi, st.E), A = tideA(st.E), E = ((st.E % 180) + 180) % 180;
      see('rng:' + st.E); if (st.arr) see('arr'); if (h >= 0.97 * A) see(Math.cos(phi * R) > 0 ? 'hw:a' : 'hw:b');
      ro = T(STR.roT).replace('{h}', N(st.hour, 1)).replace('{v}', sgn(h, 2)).replace('{r}', N(2 * A, 2)).replace('{k}', T(E === 0 ? STR.spring : E === 90 ? STR.neap : STR.mid));
    } else if (M === 'exo') {
      const e = exo(st.pl, st.a, st.inc); see(`tr:${st.pl}:${st.a}:${e.tr ? 1 : 0}`); see(`k:${st.pl}:${st.a}`);
      const tr = e.tr ? T(STR.trY).replace('{b}', N(e.b, 2)).replace('{d}', fmtD(e.depth)).replace('{T}', N(e.T, 1)) : T(STR.trN).replace('{b}', N(e.b, 2));
      const v = -e.K * Math.sin(st.ps * R);
      ro = T(STR.roX).replace('{tr}', tr).replace('{K}', fmtK(e.K)).replace('{v}', Math.abs(v) < 0.005 ? '0' : sgn(v, Math.abs(e.K) >= 10 ? 0 : Math.abs(e.K) >= 1 ? 1 : 2));
    } else if (M === 'hub') {
      see('sc:' + st.sc); if (st.home !== 'A' && st.sc >= 1.2) see('hv:' + st.home);
      const rows = ['A', 'B', 'C'].filter(g => g !== st.home).map(g => { const d0 = dist(st.home, g); return `${st.home}→${g}: ${N(d0, 0)} → ${N(d0 * st.sc, 0)} Mpc`; }).join(' · ');
      ro = T(STR.roH).replace('{rows}', rows).replace('{l}', N(656 * st.sc, 0)).replace('{z}', N(st.sc - 1, 1));
    } else {
      const im = lensImg(st.beta, st.M); see(`b:${st.beta}:${st.M}`); if (st.beta === 0) see('ring:' + st.M); if (st.beta === 0.55 && st.M === 1 && im.mu >= 2) see('mu2max');
      ro = st.beta === 0 ? T(STR.roR).replace('{E}', N(im.E, 2)) : T(STR.roL).replace('{E}', N(im.E, 2)).replace('{p}', sgn(im.p, 2)).replace('{m}', sgn(im.m, 2)).replace('{mu}', N(im.mu, 2));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    const ax = (x0, x1, y0, y1) => { s.el('line', { x1: x0, y1: y0, x2: x1, y2: y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: x0, y1: y0, x2: x0, y2: y1, style: 'stroke:var(--muted)' }); };
    const path = (pts, style) => s.el('path', { d: pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(''), style });
    if (M === 'tide') {
      s.txt(170, 13, T(STR.tT), 9.5, 'middle', 'var(--muted)', 600);
      const X = h => 40 + h / LDAY * 284, Y = v => 82 - v / 1.6 * 58; ax(40, 324, 150, 20);
      s.el('line', { x1: 40, y1: Y(0), x2: 324, y2: Y(0), style: 'stroke:var(--muted);stroke-dasharray:2 2' });
      [0, 6, 12, 18, 24].forEach(h => s.txt(X(h), 161, String(h), 8, 'middle', 'var(--muted)', 500)); [-1.5, 0, 1.5].forEach(v => s.txt(36, Y(v) + 3, sgn(v, 1), 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      const pts = []; for (let h = 0; h <= LDAY + 0.001; h += 0.2) pts.push([X(h), Y(tideH(h / LDAY * 360, st.E))]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.8');
      s.el('circle', { cx: X(st.hour), cy: Y(tideH(st.hour / LDAY * 360, st.E)), r: 3.2, style: 'fill:#c0392b' });
    } else if (M === 'exo') {
      const e = exo(st.pl, st.a, st.inc);
      s.txt(170, 11, T(STR.tX1), 9, 'middle', 'var(--muted)', 600);
      const dmax = Math.max(e.depth, 1e-5) * 1.35, X = h => 52 + (h + 8) / 16 * 272, Y = f => 18 + (1 - f) / dmax * 50; ax(52, 324, 72, 16);
      s.txt(48, Y(1) + 3, '100 %', 7.5, 'end', 'var(--muted)', 500); s.txt(48, Y(1 - e.depth) + 3, N(100 - e.depth * 100, e.depth > 0.001 ? 2 : 4) + ' %', 7.5, 'end', 'var(--muted)', 500);
      [-8, -4, 0, 4, 8].forEach(h => s.txt(X(h), 81, (h > 0 ? '+' : '') + h + ' h', 7.5, 'middle', 'var(--muted)', 500));
      s.txt(170, 96, T(STR.tX2), 9, 'middle', 'var(--muted)', 600);
      const Km = Math.max(e.K, 1e-3) * 1.3, XP = p => 52 + (p + 180) / 360 * 272, YV = v => 130 - v / Km * 26; ax(52, 324, 160, 102);
      s.el('line', { x1: 52, y1: YV(0), x2: 324, y2: YV(0), style: 'stroke:var(--muted);stroke-dasharray:2 2' });
      [-180, -90, 0, 90, 180].forEach(p => s.txt(XP(p), 168, p + '°', 7.5, 'middle', 'var(--muted)', 500)); s.txt(48, YV(e.K) + 3, '+' + fmtK(e.K), 7.5, 'end', 'var(--muted)', 500); s.txt(48, YV(-e.K) + 3, '−' + fmtK(e.K), 7.5, 'end', 'var(--muted)', 500);
      if (st.hide) return;
      const pf = []; for (let h = -8; h <= 8.001; h += 0.05) pf.push([X(h), Y(flux(st.pl, st.a, st.inc, h))]); path(pf, 'fill:none;stroke:#e0a020;stroke-width:1.8');
      const pv = []; for (let p = -180; p <= 180; p += 3) pv.push([XP(p), YV(-e.K * Math.sin(p * R))]); path(pv, 'fill:none;stroke:#2b4f8a;stroke-width:1.8');
      s.el('circle', { cx: XP(st.ps), cy: YV(-e.K * Math.sin(st.ps * R)), r: 3, style: 'fill:#c0392b' });
    } else if (M === 'hub') {
      s.txt(170, 13, T(STR.tH), 9.5, 'middle', 'var(--muted)', 600);
      const X = d => 40 + d / 90 * 284, Y = v => 150 - v / 90 * 128; ax(40, 324, 150, 20);
      [0, 30, 60, 90].forEach(d => { s.txt(X(d), 161, String(d), 8, 'middle', 'var(--muted)', 500); s.txt(36, Y(d) + 3, String(d), 8, 'end', 'var(--muted)', 500); });
      if (st.hide) return;
      s.el('line', { x1: X(0), y1: Y(0), x2: X(90), y2: Y(90 * (st.sc - 1)), style: 'stroke:#bbb;stroke-width:1' });
      galaxies().forEach(g => { const d0 = Math.hypot(...g.p.map((v, i) => v - GAL[st.home][i])) * 10; if (d0 < 0.01 || d0 > 90) return; s.el('circle', { cx: X(d0), cy: Y(d0 * (st.sc - 1)), r: g.id ? 3.4 : 2, style: `fill:${g.id ? GCOL[g.id] : '#8a8f99'}` }); });
      s.txt(46, 32, 'Δd = ' + N(st.sc - 1, 1) + ' · d₀', 8.5, 'start', 'var(--text)', 600);
    } else {
      const im = lensImg(st.beta, st.M), C = [85, 92], K = 26;
      s.txt(C[0], 13, T(STR.tL1), 9.5, 'middle', 'var(--muted)', 600); s.el('rect', { x: 15, y: 22, width: 140, height: 140, style: 'fill:#0d1320;stroke:var(--muted)' });
      s.el('circle', { cx: C[0], cy: C[1], r: K * im.E, style: 'fill:none;stroke:#6a7aa0;stroke-dasharray:3 2' }); s.el('circle', { cx: C[0], cy: C[1], r: 3.5, style: 'fill:#000;stroke:#e08a2c' });
      if (!st.hide) {
        if (st.beta === 0) s.el('circle', { cx: C[0], cy: C[1], r: K * im.E, style: 'fill:none;stroke:#ffe08a;stroke-width:3' });
        else [im.p, im.m].forEach(th => { const r = Math.abs(th), st2 = Math.min(6, r / st.beta); s.el('ellipse', { cx: C[0], cy: C[1] - K * th, rx: Math.min(30, 2.4 * st2), ry: 2.4, style: 'fill:#ffe08a' }); });
        s.el('circle', { cx: C[0], cy: C[1] - K * st.beta, r: 2.4, style: 'fill:none;stroke:#fff;stroke-dasharray:1.5 1.5' });
      }
      s.txt(255, 13, T(STR.tL2), 9.5, 'middle', 'var(--muted)', 600);
      const X = b => 185 + b / 1.5 * 140, Y = mu => 150 - (Math.min(mu, 5) - 1) / 4 * 125; ax(185, 325, 150, 22);
      [0, 0.5, 1, 1.5].forEach(b => s.txt(X(b), 161, N(b, 1), 8, 'middle', 'var(--muted)', 500)); [1, 2, 3, 4, 5].forEach(m => s.txt(181, Y(m) + 3, '×' + m, 8, 'end', 'var(--muted)', 500));
      if (st.hide) return;
      const pts = []; for (let b = 0.02; b <= 1.5001; b += 0.02) pts.push([X(b), Y(lensImg(b, st.M).mu)]); path(pts, 'fill:none;stroke:#8a3f8f;stroke-width:1.8');
      s.el('circle', { cx: X(st.beta), cy: Y(st.beta ? im.mu : 5), r: 3, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'E', 'hour', 'arr', 'pl', 'a', 'inc', 'ps', 'sc', 'home', 'vel', 'beta', 'M'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}
const GCOL = { A: '#c0392b', B: '#2f6fae', C: '#2e8a4e' };
let GALS = null;
function galaxies() {
  if (GALS) return GALS; GALS = []; let s = 11; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let x = -4; x <= 4; x += 2) for (let z = -4; z <= 4; z += 2) for (const y of [-1, 1]) GALS.push({ p: [x + (r() - 0.5) * 0.9, y * 0.7 + (r() - 0.5) * 0.5, z + (r() - 0.5) * 0.9], id: null });
  Object.keys(GAL).forEach(id => GALS.push({ p: GAL[id], id })); return GALS;
}

/* ---------- 3D ---------- */
const CAM = { tide: [V(0.3, 1.9, 1.5), V(0.35, 0, 0)], exo: [V(1.9, 0.75, 1.7), V(0, 0, 0.1)], hub: [V(1.5, 1.4, 2.1), V(0, 0, 0)], lens: [V(0.5, 1.0, 3.7), V(0, 0.1, 0)] };
const dirXZ = deg => V(Math.cos(deg * R), 0, -Math.sin(deg * R));
const P2 = c => (3 * c * c - 1) / 2;
function line(col, dashed = false, op = 1) { const m = dashed ? new THREE.LineDashedMaterial({ color: col, dashSize: 0.03, gapSize: 0.02, transparent: op < 1, opacity: op }) : new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }); return new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(1, 0, 0)]), m); }
const setLine = (l, pts) => { l.geometry.setFromPoints(pts); if (l.material.isLineDashedMaterial) l.computeLineDistances(); };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.tide[0], target: CAM.tide[1], fov: 34, minDistance: 0.4, maxDistance: 7, designAspect: 1.6, maxPolar: 2.6, background: 0x05070d });
  const { scene, camera, controls } = bench; bench.table.visible = false;
  const G = { tide: new THREE.Group(), exo: new THREE.Group(), hub: new THREE.Group(), lens: new THREE.Group() }; const LIFT = { tide: 0.5, exo: 0.42, hub: 0.36, lens: 0.3 }; Object.keys(G).forEach(k => { G[k].position.y = LIFT[k]; scene.add(G[k]); });
  let W = v => v;
  const ball = (r, m, w = 32, h = 20) => new THREE.Mesh(new THREE.SphereGeometry(r, w, h), m);
  const off = V(0, 0.06, 0);
  /* tide */
  const earth = ball(0.34, new THREE.MeshStandardMaterial({ color: 0x5b8a4a, roughness: 0.8 })); G.tide.add(earth);
  const oGeo = new THREE.SphereGeometry(1, 64, 40), oBase = oGeo.attributes.position.array.slice();
  const ocean = new THREE.Mesh(oGeo, new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.35, transparent: true, opacity: 0.62 })); G.tide.add(ocean);
  const moon = ball(0.08, new THREE.MeshStandardMaterial({ color: 0xcfcfcf })); moon.position.set(1.35, 0, 0); G.tide.add(moon);
  const sunRay = line(0xffb020); G.tide.add(sunRay);
  const pin = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.08, 12), new THREE.MeshBasicMaterial({ color: 0xc0392b })); G.tide.add(pin);
  const arrows = []; for (let i = 0; i < 16; i++) { const a = new THREE.ArrowHelper(V(1, 0, 0), V(0, 0, 0), 0.1, 0xe08a2c, 0.035, 0.025); G.tide.add(a); arrows.push(a); }
  const lMoon = bench.label(moon.position, { offset: V(0, 0.13, 0) }), lSun = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }), lHarb = bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) });
  /* exo */
  const RS = 0.3, starM = ball(RS, new THREE.MeshBasicMaterial({ color: 0xffd27a })); G.exo.add(starM);
  const orbit = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x9fb0c8, transparent: true, opacity: 0.7 })); G.exo.add(orbit);
  const planet = ball(1, new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.7 })); G.exo.add(planet);
  const sight = line(0x7a8aa8, true); setLine(sight, [V(0, 0, 0), V(0, 0, 1.75)]); G.exo.add(sight);
  const rvArrow = new THREE.ArrowHelper(V(0, 0, 1), V(0, 0, 0), 0.2, 0x2f6fae, 0.05, 0.035); G.exo.add(rvArrow);
  const lEarth = bench.label(V(0, 0, 1.75), { offset: V(0, 0.05, 0) }), lStar = bench.label(V(0, 0, 0), { offset: V(0, RS + 0.06, 0) });
  const AS_SC = { 0.05: 0.62, 0.1: 0.8, 0.5: 1.05, 1: 1.3 };
  /* hub */
  const gal = galaxies(), plain = gal.filter(g => !g.id);
  const gMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshStandardMaterial({ color: 0xb8bcc8 }), plain.length); gMesh.frustumCulled = false; G.hub.add(gMesh);
  const special = {}, lGal = {}; Object.keys(GAL).forEach(id => { const m = ball(0.05, new THREE.MeshStandardMaterial({ color: GCOL[id] }), 16, 12); m.scale.y = 0.55; G.hub.add(m); special[id] = m; lGal[id] = bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) }); });
  const velLines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xe08a2c })); velLines.frustumCulled = false; G.hub.add(velLines);
  const cake = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(10, 3, 10)), new THREE.LineBasicMaterial({ color: 0x8a9ab8, transparent: true, opacity: 0.35 })); G.hub.add(cake);
  const HS = 0.11;
  /* lens */
  const XO = -1.3, XS = 1.3, H0 = 0.22;
  const bh = ball(0.05, new THREE.MeshBasicMaterial({ color: 0x000000 })); G.lens.add(bh);
  const glow = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.008, 8, 48), new THREE.MeshBasicMaterial({ color: 0xe08a2c })); glow.rotation.y = Math.PI / 2; G.lens.add(glow);
  const lensPlane = new THREE.Mesh(new THREE.CircleGeometry(0.75, 48), new THREE.MeshBasicMaterial({ color: 0x6a7aa0, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })); lensPlane.rotation.y = Math.PI / 2; G.lens.add(lensPlane);
  const eye = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.1, 16), new THREE.MeshStandardMaterial({ color: 0x3a78c8 })); eye.rotation.z = -Math.PI / 2; eye.position.set(XO - 0.05, 0, 0); G.lens.add(eye);
  const srcM = ball(0.035, new THREE.MeshBasicMaterial({ color: 0xfff1c0 })); G.lens.add(srcM);
  const NR = 24, rays = [], ghosts = []; for (let i = 0; i < NR; i++) { const r = line(0xffe08a); const g = line(0xffe08a, true, 0.5); G.lens.add(r, g); rays.push(r); ghosts.push(g); }
  const ghostStar = [0, 1].map(() => { const m = ball(0.03, new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.55 })); G.lens.add(m); return m; });
  const ghostRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.01, 6, 64), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.55 })); ghostRing.rotation.y = Math.PI / 2; G.lens.add(ghostRing);
  const lLens = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) }), lSrc = bench.label(V(0, 0, 0), { offset: V(0, 0.07, 0) }), lObs = bench.label(V(XO, 0, 0), { offset: V(0, 0.09, 0) });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]).add(V(0, LIFT[M], 0)); camera.position.add(V(0, LIFT[M], 0)); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    [lMoon, lSun, lHarb].forEach(l => l.show(M === 'tide')); [lEarth, lStar].forEach(l => l.show(M === 'exo')); Object.values(lGal).forEach(l => l.show(M === 'hub')); [lLens, lSrc, lObs].forEach(l => l.show(M === 'lens'));
    const key = JSON.stringify([M, st.E, st.hour, st.arr, st.pl, st.a, st.inc, st.ps, st.sc, st.home, st.vel, st.beta, st.M, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    W = v => v.clone().add(V(0, LIFT[M], 0));
    if (M === 'tide') {
      const m = V(1, 0, 0), sd = dirXZ(-st.E), p = ocean.geometry.attributes.position, n = V(0, 0, 0);
      for (let i = 0; i < p.count; i++) { n.set(oBase[3 * i], oBase[3 * i + 1], oBase[3 * i + 2]); const r = 0.375 + 0.04 * (P2(n.dot(m)) + AS * P2(n.dot(sd))); p.setXYZ(i, n.x * r, n.y * r, n.z * r); }
      p.needsUpdate = true; ocean.geometry.computeVertexNormals();
      const dn = V(0, -0.3, 0); setLine(sunRay, [sd.clone().multiplyScalar(1.3).add(dn), sd.clone().multiplyScalar(0.6).add(dn)]); lSun.retarget(W(sd.clone().multiplyScalar(1.3).add(dn).add(off))); lSun.text = T(STR.sun);
      const phi = st.hour / LDAY * 360, hd = dirXZ(phi), h = 0.375 + 0.04 * (P2(Math.cos(phi * R)) + AS * P2(hd.dot(sd)));
      pin.position.copy(hd.clone().multiplyScalar(h + 0.04)); pin.quaternion.setFromUnitVectors(V(0, 1, 0), hd); lHarb.retarget(W(hd.clone().multiplyScalar(h + 0.08).add(off))); lHarb.text = T(STR.harb);
      lMoon.retarget(W(moon.position)); lMoon.text = T(STR.moon);
      arrows.forEach((a, i) => { a.visible = st.arr && !st.hide; if (!a.visible) return; const r = dirXZ(i * 22.5), f = m.clone().multiplyScalar(3 * r.dot(m)).sub(r).add(sd.clone().multiplyScalar(3 * r.dot(sd)).sub(r).multiplyScalar(AS)), L = f.length();
        a.position.copy(r.clone().multiplyScalar(0.5)); if (L > 1e-3) { a.setDirection(f.clone().normalize()); a.setLength(0.06 * L, Math.min(0.035, 0.03 * L + 0.01), 0.025); } else a.visible = false; });
    } else if (M === 'exo') {
      const e = exo(st.pl, st.a, st.inc), as = AS_SC[st.a], ci = Math.min(0.87, e.b * RS / as), si = Math.sqrt(1 - ci * ci);
      const ez = V(0, -ci, si), ex = V(1, 0, 0), pos = ps => ex.clone().multiplyScalar(as * Math.sin(ps * R)).add(ez.clone().multiplyScalar(as * Math.cos(ps * R)));
      const op = []; for (let k = 0; k <= 128; k++) op.push(pos(k / 128 * 360)); orbit.geometry.setFromPoints(op);
      planet.scale.setScalar(Math.max(0.012, e.k * RS * 1.4)); planet.position.copy(pos(st.ps));
      const v = -e.K * Math.sin(st.ps * R), len = Math.min(0.4, Math.abs(v) / 127 * 0.4);
      rvArrow.visible = !st.hide && len > 0.012; if (rvArrow.visible) { rvArrow.setDirection(V(0, 0, v < 0 ? 1 : -1)); rvArrow.setLength(len, Math.min(0.05, len * 0.5), 0.035); rvArrow.setColor(v < 0 ? 0x2f6fae : 0xc0392b); rvArrow.position.set(0, RS + 0.08, 0); }
      lEarth.retarget(W(V(0, 0, 1.75))); lStar.retarget(W(V(0, 0, 0))); lEarth.text = T(STR.earthDir); lStar.text = T(STR.star);
    } else if (M === 'hub') {
      const h = GAL[st.home], rel = p => V((p[0] - h[0]) * HS * st.sc, (p[1] - h[1]) * HS * st.sc, (p[2] - h[2]) * HS * st.sc);
      const m4 = new THREE.Matrix4(); plain.forEach((g, i) => { m4.makeScale(1, 0.55, 1); m4.setPosition(rel(g.p)); gMesh.setMatrixAt(i, m4); }); gMesh.instanceMatrix.needsUpdate = true;
      Object.keys(GAL).forEach(id => { special[id].position.copy(rel(GAL[id])); special[id].scale.set(id === st.home ? 1.4 : 1, id === st.home ? 0.77 : 0.55, id === st.home ? 1.4 : 1); lGal[id].retarget(W(special[id].position.clone().add(off))); lGal[id].text = id; });
      cake.scale.setScalar(st.sc * HS); cake.position.copy(rel([0, 0, 0]));
      velLines.visible = st.vel && !st.hide; if (velLines.visible) { const pts = []; gal.forEach(g => { const a = rel(g.p); if (a.length() < 1e-4) return; pts.push(a, a.clone().multiplyScalar(1.22)); }); velLines.geometry.setFromPoints(pts); }
    } else {
      const im = lensImg(st.beta, st.M), ys = st.beta * H0 * 2;
      srcM.position.set(XS, ys, 0); lSrc.retarget(W(srcM.position)); lSrc.text = T(STR.src); lLens.retarget(W(V(0, 0, 0))); lLens.text = T(STR.lens); lObs.retarget(W(V(XO, 0, 0))); lObs.text = T(STR.obs);
      const O = V(XO, 0, 0), ring = st.beta === 0;
      rays.forEach((r, i) => {
        let th, ang; if (ring) { th = im.E; ang = i / NR * 2 * Math.PI; } else if (i < 2) { th = i ? im.m : im.p; ang = Math.PI / 2; } else { r.visible = ghosts[i].visible = false; return; }
        const dir = V(0, Math.sin(ang), Math.cos(ang)), hit = dir.clone().multiplyScalar(th * H0), end = ring ? V(XS, 0, 0) : V(XS, ys, 0);
        setLine(r, [O, hit, end]); setLine(ghosts[i], [hit, dir.clone().multiplyScalar(th * H0 * 2).setX(XS)]); r.visible = ghosts[i].visible = !st.hide;
      });
      ghostStar.forEach((g, i) => { g.visible = !ring && !st.hide; g.position.set(XS, (i ? im.m : im.p) * H0 * 2, 0); });
      ghostRing.visible = ring && !st.hide; ghostRing.scale.setScalar(im.E * H0 * 2); ghostRing.position.set(XS, 0, 0);
      glow.scale.setScalar(Math.sqrt(st.M)); bh.scale.setScalar(Math.sqrt(st.M));
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.sky3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
