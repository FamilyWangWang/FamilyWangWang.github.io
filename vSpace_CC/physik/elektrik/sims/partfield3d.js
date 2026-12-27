/* Elektrik – Teilchen in Feldern: Hall-Effekt, Zyklotron, magnetische Flasche (Erdmagnetfeld), Wirbelströme (ES module).
   mode 'hall': plate along x (length), current I (0 … 30 mA) in +x, magnetic field B (−300 … 300 mT) along +y (up),
       Hall voltage measured front edge (+z, towards the viewer) minus back edge. U_H = I·B / (n·q·d):
       mat 'nge' n-germanium (electrons, n = 2·10²¹ m⁻³, d = 1 mm), 'pge' p-germanium (holes, same density), 'cu' copper
       (electrons, n = 8.5·10²⁸ m⁻³, d = 0.1 mm). Electrons (I in +x, B up) are pushed to the front edge → U_H negative.
   mode 'cyc': proton cyclotron, dee radius R = 0.5 m, B = 0.5 … 1.5 T, gap voltage U = 50 / 100 / 200 kV, generator
       frequency f = 5 … 25 MHz. Cyclotron frequency f_c = e·B/(2π·m_p) = 15.245 MHz per tesla. Crossing k gains
       e·U·cos(π·k·(f/f_c − 1)); exit when E ≥ (e·B·R)²/(2 m_p) (12.0 MeV at 1 T); stuck if E ≤ 0 or after 4000 crossings.
   mode 'bot': charged particle trapped in the Earth's dipole field on the field line L = 4 (crosses the equator at 4 Earth
       radii, meets the ground at 60° latitude). Pitch angle α at the equator (1 … 60°). Mirror point where
       B/B_eq = 1/sin²α, B/B_eq = √(1 + 3 sin²λ)/cos⁶λ; loss cone α ≤ 5.3° (B ratio 115 at the ground): the particle reaches
       the atmosphere (aurora). part 'p' (proton, drifts west) / 'e' (electron, drifts east). Gyration and drift drawn
       exaggerated.
   mode 'eddy': setup 'pend' – plate pendulum (T = 1.2 s, 30° start) swinging through the gap of a magnet; damping
       θ = 30°·e^(−γt)·cos(ωt): air only γ = 0.03/s; magnet on: copper 0.67/s, aluminium 1.4/s (σ/density 2.1 × copper),
       slotted copper 0.06/s, plastic 0.03/s. setup 'tube' – magnet falls 1 m through a tube: plastic (free fall),
       copper (terminal speed 0.1 m/s), slotted copper (0.8 m/s); y = v_t·t − v_t²/g·(1 − e^(−g t / v_t)). t = 0 … 12 s.
   apply(cfg) keys: mode, mat, I, B, Bc, U, f, alpha, part, setup, plate, mag, tube, t, hide, reset, locked
   seen: 'h:<mat>:<I>:<B>' · 'c:<Bc>:<f>:<U>:out|stuck' · 'res:<Bc>' · 'b:<part>:<α>:trapped|lost' ·
         'pd:<plate>:on|off' (t ≥ 2) · 'tb:<tube>:<t>' · 'land:<tube>'. Registers window.Sims.partfield3d(init). */
import { THREE, createBench, glowTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180, TAU = 2 * Math.PI;
const STR = {
  mat: L3('Plättchen', '薄片', 'Plate'), matO: { nge: L3('n-Germanium', 'n 型锗', 'n-germanium'), pge: L3('p-Germanium', 'p 型锗', 'p-germanium'), cu: L3('Kupfer', '铜', 'copper') },
  I: L3('Stromstärke I (mA)', '电流 I（mA）', 'Current I (mA)'), B: L3('Magnetfeld B (mT, + = nach oben)', '磁场 B（mT，+ = 向上）', 'Magnetic field B (mT, + = upwards)'),
  Bc: L3('Magnetfeld B (T)', '磁场 B（T）', 'Magnetic field B (T)'), U: L3('Beschleunigungsspannung am Spalt', '缝隙处的加速电压', 'Accelerating voltage at the gap'), f: L3('Frequenz der Wechselspannung (MHz)', '交变电压的频率（MHz）', 'Frequency of the alternating voltage (MHz)'),
  alpha: L3('Winkel zwischen Bahn und Feldlinie am Äquator (Grad)', '在赤道处轨迹与磁感线的夹角（度）', 'Angle between path and field line at the equator (degrees)'), part: L3('Teilchen', '粒子', 'Particle'), partO: { p: L3('Proton', '质子', 'proton'), e: L3('Elektron', '电子', 'electron') },
  setup: L3('Versuch', '实验', 'Experiment'), setupO: { pend: L3('Pendel', '摆', 'pendulum'), tube: L3('Fallrohr', '落管', 'drop tube') },
  plate: L3('Pendelplatte', '摆片', 'Pendulum plate'), plateO: { cu: L3('Kupfer', '铜', 'copper'), al: L3('Aluminium', '铝', 'aluminium'), slit: L3('Kupfer, geschlitzt', '开槽的铜', 'copper, slotted'), pl: L3('Kunststoff', '塑料', 'plastic') },
  mag: L3('Magnet', '磁铁', 'Magnet'), tube: L3('Rohr', '管', 'Tube'), tubeO: { pl: L3('Kunststoff', '塑料', 'plastic'), cu: L3('Kupfer', '铜', 'copper'), cuslit: L3('Kupfer, geschlitzt', '开槽的铜', 'copper, slotted') },
  t: L3('Zeit t (s)', '时间 t（s）', 'Time t (s)'),
  roHall: L3('Hallspannung U_H = {u} · vordere Kante {s}', '霍尔电压 U_H = {u} · 前边缘带{s}', 'Hall voltage U_H = {u} · front edge {s}'), neg: L3('negativ', '负电', 'negative'), pos: L3('positiv', '正电', 'positive'), zero: L3('ungeladen', '不带电', 'uncharged'),
  roCycOut: L3('Umlauffrequenz f_c = {fc} MHz · das Proton verlässt das Zyklotron nach {n} Umläufen mit {E} MeV', '回旋频率 f_c = {fc} MHz · 质子绕 {n} 圈后以 {E} MeV 离开回旋加速器', 'Cyclotron frequency f_c = {fc} MHz · the proton leaves the cyclotron after {n} revolutions with {E} MeV'),
  roCycStuck: L3('Umlauffrequenz f_c = {fc} MHz · das Proton gerät außer Takt und erreicht höchstens {E} MeV', '回旋频率 f_c = {fc} MHz · 质子失去同步，最多只达到 {E} MeV', 'Cyclotron frequency f_c = {fc} MHz · the proton falls out of step and reaches at most {E} MeV'),
  roBotT: L3('{p} · Umkehrpunkte bei {l}° nördlicher und südlicher Breite (dort ist das Feld {r}-mal so stark wie am Äquator) · Drift nach {d}', '{p} · 反射点在北纬和南纬 {l}°（那里的磁场是赤道处的 {r} 倍）· 向{d}漂移', '{p} · mirror points at {l}° north and south (the field there is {r} times as strong as at the equator) · drift to the {d}'),
  roBotL: L3('{p} · kein Umkehrpunkt oberhalb der Atmosphäre: das Teilchen trifft bei 60° Breite auf die Luft – Polarlicht', '{p} · 在大气层上方没有反射点：粒子在纬度 60° 处撞进大气——极光', '{p} · no mirror point above the atmosphere: the particle hits the air at 60° latitude – aurora'),
  west: L3('Westen', '西', 'west'), east: L3('Osten', '东', 'east'),
  roPend: L3('Auslenkung {a}° · Amplitude {A}° ({q} % der Startamplitude)', '偏角 {a}° · 振幅 {A}°（初始振幅的 {q}%）', 'Deflection {a}° · amplitude {A}° ({q} % of the starting amplitude)'),
  roTube: L3('Fallstrecke {y} m von 1 m · Geschwindigkeit {v} m/s{l}', '下落距离 {y} m（共 1 m）· 速度 {v} m/s{l}', 'Distance fallen {y} m of 1 m · speed {v} m/s{l}'), landed: L3(' · unten angekommen nach {t} s', ' · {t} s 后到达底部', ' · arrived at the bottom after {t} s'),
  tHall: L3('Hallspannung U_H in Abhängigkeit von B (I fest)', '霍尔电压 U_H 随 B 的变化（I 不变）', 'Hall voltage U_H as a function of B (I fixed)'), tCyc: L3('Energie des Protons nach jedem Spaltdurchgang', '每次穿过缝隙后质子的能量', 'Energy of the proton after each gap crossing'),
  tBot: L3('Feldstärke längs der Feldlinie (B/B_Äquator, logarithmisch)', '沿磁感线的磁场强度（B/B_赤道，对数坐标）', 'Field strength along the field line (B/B_equator, logarithmic)'), tPend: L3('Auslenkung des Pendels', '摆的偏角', 'Deflection of the pendulum'), tTube: L3('Fallstrecke des Magneten', '磁铁的下落距离', 'Distance fallen by the magnet'),
  lat: L3('Breite', '纬度', 'latitude'), turn: L3('Umkehrpunkt', '反射点', 'mirror point'), free: L3('freier Fall', '自由落体', 'free fall'), exitE: L3('Austrittsenergie', '出射能量', 'exit energy'),
  meter: L3('Voltmeter', '电压表', 'voltmeter'), front: L3('vorn', '前', 'front'), source: L3('Ionenquelle', '离子源', 'ion source'), earth: L3('Erde', '地球', 'Earth'), magnet: L3('Magnet', '磁铁', 'magnet'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
/* ---------- physics ---------- */
const QE = 1.602e-19, MP = 1.6726e-27;
const MAT = { nge: { n: 2e21, d: 1e-3, s: -1 }, pge: { n: 2e21, d: 1e-3, s: 1 }, cu: { n: 8.5e28, d: 1e-4, s: -1 } };
export const hallU = (mat, I, B) => MAT[mat].s * (I * 1e-3) * (B * 1e-3) / (MAT[mat].n * QE * MAT[mat].d);   // volts, front − back
export const fcyc = B => QE * B / (TAU * MP) / 1e6;
export const Eexit = B => QE * (B * 0.5) ** 2 / (2 * MP) / 1e6;   // MeV
export function cycRun(B, f, U) {   // U in kV; returns {out, E: [MeV after each crossing], Emax}
  const Ex = Eexit(B), fr = f / fcyc(B); let E = 0, Emax = 0; const Es = [];
  for (let k = 1; k <= 4000; k++) { E += U / 1000 * Math.cos(Math.PI * k * (fr - 1)); if (E <= 0) { Es.push(0); return { out: false, E: Es, Emax }; } Es.push(Math.min(E, Ex)); Emax = Math.max(Emax, E); if (E >= Ex) return { out: true, E: Es, Emax: Ex }; }
  return { out: false, E: Es, Emax };
}
const LSH = 4, LATM = Math.acos(Math.sqrt(1 / LSH)) / R;   // 60°
export const bRatio = lam => Math.sqrt(1 + 3 * Math.sin(lam * R) ** 2) / Math.cos(lam * R) ** 6;
export const lossCone = () => Math.asin(Math.sqrt(1 / bRatio(LATM))) / R;
export function mirrorLat(alpha) { const target = 1 / Math.sin(alpha * R) ** 2; if (target >= bRatio(LATM)) return null; let a = 0, b = LATM; for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (bRatio(m) < target) a = m; else b = m; } return (a + b) / 2; }
const GAM = { off: { cu: 0.03, al: 0.03, slit: 0.03, pl: 0.03 }, on: { cu: 0.67, al: 1.4, slit: 0.06, pl: 0.03 } }, WP = TAU / 1.2;
export const pendA = (plate, mag, t) => 30 * Math.exp(-GAM[mag ? 'on' : 'off'][plate] * t) * Math.cos(WP * t);
export const pendAmp = (plate, mag, t) => 30 * Math.exp(-GAM[mag ? 'on' : 'off'][plate] * t);
const VT = { cu: 0.1, cuslit: 0.8 }, G = 9.81;
export function tubeY(tube, t) { if (tube === 'pl') return Math.min(1, G * t * t / 2); const v = VT[tube]; return Math.min(1, v * t - v * v / G * (1 - Math.exp(-G * t / v))); }
export function tubeV(tube, t) { if (tubeY(tube, t) >= 1) return 0; if (tube === 'pl') return G * t; const v = VT[tube]; return v * (1 - Math.exp(-G * t / v)); }
export function landT(tube) { let a = 0, b = 30; for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (tubeY(tube, m) < 1) a = m; else b = m; } return b; }
const fmtU = u => { const a = Math.abs(u), sg = u < 0 ? '−' : ''; return a === 0 ? '0 V' : a >= 1e-3 ? sg + N(a * 1e3, 1) + ' mV' : a >= 1e-6 ? sg + N(a * 1e6, 2) + ' µV' : sg + N(a * 1e9, 1) + ' nV'; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'hall', mat: 'nge', I: 30, B: 0, Bc: 1, U: 100, f: 15.25, alpha: 45, part: 'p', setup: 'pend', plate: 'cu', mag: false, tube: 'pl', t: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab, num) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = num ? +v : v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.mat = seg('mat', ['nge', 'pge', 'cu'], v => T(STR.matO[v])); ctl.I = sl('I', 0, 30, 5, v => N(v, 0)); ctl.B = sl('B', -300, 300, 50, v => N(v, 0));
    ctl.Bc = sl('Bc', 0.5, 1.5, 0.25, v => N(v, 2)); ctl.U = seg('U', [50, 100, 200], v => v + ' kV', true); ctl.f = sl('f', 5, 25, 0.05, v => N(v, 2));
    ctl.alpha = sl('alpha', 1, 60, 1, v => N(v, 0) + '°'); ctl.part = seg('part', ['p', 'e'], v => T(STR.partO[v]));
    ctl.setup = seg('setup', ['pend', 'tube'], v => T(STR.setupO[v])); ctl.plate = seg('plate', ['cu', 'al', 'slit', 'pl'], v => T(STR.plateO[v]));
    ctl.mag = Controls.toggle({ label: () => T(STR.mag), value: st.mag, onChange: guard('mag', v => { st.mag = !!v; }) }); ctl.tube = seg('tube', ['pl', 'cu', 'cuslit'], v => T(STR.tubeO[v])); ctl.t = sl('t', 0, 12, 0.25, v => N(v, 2));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ hall: ['mat', 'I', 'B'], cyc: ['Bc', 'U', 'f'], bot: ['alpha', 'part'], eddy: st.setup === 'pend' ? ['setup', 'plate', 'mag', 't'] : ['setup', 'tube', 't'] })[st.mode];
  function update() {
    const M = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'hall') {
      see(`h:${st.mat}:${st.I}:${st.B}`); const u = hallU(st.mat, st.I, st.B);
      ro = T(STR.roHall).replace('{u}', fmtU(u)).replace('{s}', T(u < 0 ? STR.neg : u > 0 ? STR.pos : STR.zero));
    } else if (M === 'cyc') {
      const r = cycRun(st.Bc, st.f, st.U); see(`c:${st.Bc}:${st.f}:${st.U}:${r.out ? 'out' : 'stuck'}`); if (r.out) see('res:' + st.Bc);
      ro = (r.out ? T(STR.roCycOut).replace('{n}', N(Math.ceil(r.E.length / 2), 0)) : T(STR.roCycStuck)).replace('{fc}', N(fcyc(st.Bc), 2)).replace('{E}', N(r.Emax, r.Emax < 1 ? 2 : 1));
    } else if (M === 'bot') {
      const lm = mirrorLat(st.alpha); see(`b:${st.part}:${st.alpha}:${lm == null ? 'lost' : 'trapped'}`);
      const p = T(STR.partO[st.part]);
      ro = lm == null ? T(STR.roBotL).replace('{p}', p) : T(STR.roBotT).replace('{p}', p).replace('{l}', N(lm, 0)).replace('{r}', N(bRatio(lm), bRatio(lm) < 10 ? 1 : 0)).replace('{d}', T(st.part === 'p' ? STR.west : STR.east));
    } else if (st.setup === 'pend') {
      if (st.t >= 2) see(`pd:${st.plate}:${st.mag ? 'on' : 'off'}`);
      const A = pendAmp(st.plate, st.mag, st.t); ro = T(STR.roPend).replace('{a}', N(pendA(st.plate, st.mag, st.t), 1)).replace('{A}', N(A, 1)).replace('{q}', N(A / 30 * 100, 0));
    } else {
      see(`tb:${st.tube}:${st.t}`); const y = tubeY(st.tube, st.t); if (y >= 1) see('land:' + st.tube);
      ro = T(STR.roTube).replace('{y}', N(y, 2)).replace('{v}', N(tubeV(st.tube, st.t), 2)).replace('{l}', y >= 1 ? T(STR.landed).replace('{t}', N(landT(st.tube), 1)) : '');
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
    const axes = (x0, y0, x1, y1, xl, yl) => { line(x0, y1, x1, y1, 'stroke:var(--muted)'); line(x0, y0, x0, y1, 'stroke:var(--muted)'); s.txt(x1, y1 + 12, xl, 8.5, 'end', 'var(--muted)', 600); s.txt(x0 + 4, y0 + 4, yl, 8.5, 'start', 'var(--muted)', 600); };
    if (M === 'hall') {
      s.txt(170, 13, T(STR.tHall), 9.5, 'middle', 'var(--muted)', 600);
      const cx = 170, cy = 92, K = 0.4, Um = Math.abs(hallU(st.mat, 30, 300)), X = b => cx + b * K, Y = u => cy - u / Um * 60;
      line(X(-300), cy, X(300), cy, 'stroke:var(--muted)'); line(cx, 26, cx, 158, 'stroke:var(--muted)');
      s.txt(X(300), cy + 12, 'B (mT)', 8.5, 'end', 'var(--muted)', 600); s.txt(cx + 4, 30, 'U_H', 8.5, 'start', 'var(--muted)', 600);
      [-300, -150, 150].forEach(b => s.txt(X(b), cy + 12, String(b), 7.5, 'middle', 'var(--muted)', 500));
      if (st.hide) return;
      path([[X(-300), Y(hallU(st.mat, st.I, -300))], [X(300), Y(hallU(st.mat, st.I, 300))]], 'fill:none;stroke:#2f6fae;stroke-width:1.6');
      s.el('circle', { cx: X(st.B), cy: Y(hallU(st.mat, st.I, st.B)), r: 3.5, style: 'fill:#c0392b' });
    } else if (M === 'cyc') {
      s.txt(170, 13, T(STR.tCyc), 9.5, 'middle', 'var(--muted)', 600);
      const r = cycRun(st.Bc, st.f, st.U), Ex = Eexit(1.5), nmax = Math.max(60, r.E.length), X = k => 40 + k / nmax * 280, Y = E => 152 - E / Ex * 125;
      axes(40, 22, 320, 152, 'k', 'E (MeV)'); [0, 10, 20].forEach(E => s.txt(36, Y(E) + 3, String(E), 7.5, 'end', 'var(--muted)', 500));
      line(40, Y(Eexit(st.Bc)), 320, Y(Eexit(st.Bc)), 'stroke:#2e8a4e;stroke-dasharray:4 3'); s.txt(318, Y(Eexit(st.Bc)) - 3, T(STR.exitE), 8, 'end', '#2e8a4e', 600);
      if (st.hide) return;
      path([[X(0), Y(0)], ...r.E.map((E, k) => [X(k + 1), Y(E)])], 'fill:none;stroke:#c0392b;stroke-width:1.4');
    } else if (M === 'bot') {
      s.txt(170, 13, T(STR.tBot), 9.5, 'middle', 'var(--muted)', 600);
      const X = l => 170 + l / 60 * 130, Y = q => 150 - Math.log10(q) / Math.log10(200) * 125;
      line(X(-60), 150, X(60), 150, 'stroke:var(--muted)'); line(X(0), 22, X(0), 150, 'stroke:var(--muted)');
      [-60, -30, 0, 30, 60].forEach(l => s.txt(X(l), 162, l + '°', 7.5, 'middle', 'var(--muted)', 500)); [1, 10, 100].forEach(q => s.txt(X(-60) - 3, Y(q) + 3, String(q), 7.5, 'end', 'var(--muted)', 500));
      const pts = []; for (let l = -60; l <= 60; l += 1) pts.push([X(l), Y(bRatio(l))]); path(pts, 'fill:none;stroke:#2f6fae;stroke-width:1.6');
      s.txt(X(60), 143, T(STR.lat), 8, 'end', 'var(--muted)', 600);
      if (st.hide) return;
      const q = 1 / Math.sin(st.alpha * R) ** 2; line(X(-60), Y(Math.min(q, 200)), X(60), Y(Math.min(q, 200)), 'stroke:#c0392b;stroke-dasharray:4 3');
      const lm = mirrorLat(st.alpha); if (lm != null) [-1, 1].forEach(sg => { s.el('circle', { cx: X(sg * lm), cy: Y(bRatio(lm)), r: 3.5, style: 'fill:#c0392b' }); }), s.txt(X(lm) + 5, Y(bRatio(lm)) - 5, T(STR.turn), 8, 'start', '#c0392b', 700);
    } else if (st.setup === 'pend') {
      s.txt(170, 13, T(STR.tPend), 9.5, 'middle', 'var(--muted)', 600);
      const X = t => 40 + t / 12 * 280, Y = a => 88 - a / 30 * 60; axes(40, 22, 320, 154, 't (s)', 'θ'); line(40, 88, 320, 88, 'stroke:var(--muted);stroke-opacity:0.5');
      if (st.hide) return;
      const pts = []; for (let t = 0; t <= st.t + 1e-9; t += 0.02) pts.push([X(t), Y(pendA(st.plate, st.mag, t))]); if (pts.length > 1) path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.3');
      s.el('circle', { cx: X(st.t), cy: Y(pendA(st.plate, st.mag, st.t)), r: 3.2, style: 'fill:#c0392b' });
    } else {
      s.txt(170, 13, T(STR.tTube), 9.5, 'middle', 'var(--muted)', 600);
      const X = t => 40 + t / 12 * 280, Y = y => 30 + y * 120; axes(40, 22, 320, 150, 't (s)', 'y'); s.txt(36, Y(1) + 3, '1 m', 7.5, 'end', 'var(--muted)', 500);
      line(40, Y(1), 320, Y(1), 'stroke:var(--muted);stroke-dasharray:3 3');
      const pts0 = []; for (let t = 0; t <= 0.452; t += 0.01) pts0.push([X(t), Y(tubeY('pl', t))]); path(pts0, 'fill:none;stroke:var(--muted);stroke-dasharray:3 2');
      if (st.hide) return;
      const pts = []; for (let t = 0; t <= st.t + 1e-9; t += 0.02) pts.push([X(t), Y(tubeY(st.tube, t))]); if (pts.length > 1) path(pts, 'fill:none;stroke:#c0392b;stroke-width:1.6');
      s.el('circle', { cx: X(st.t), cy: Y(tubeY(st.tube, st.t)), r: 3.2, style: 'fill:#c0392b' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'mat', 'I', 'B', 'Bc', 'U', 'f', 'alpha', 'part', 'setup', 'plate', 'mag', 'tube', 't'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.start = !!cfg.start; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { hall: [V(0.6, 1.5, 2.0), V(0, 0.35, 0)], cyc: [V(0.3, 2.5, 2.1), V(0, 0.2, 0.05)], bot: [V(0.5, 0.9, 3.3), V(0.15, 0, 0)], pend: [V(0.9, 1.25, 2.3), V(0, 0.6, 0)], tube: [V(1.0, 1.15, 2.6), V(0, 0.55, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.hall[0], target: CAM.hall[1], fov: 34, minDistance: 0.5, maxDistance: 9, designAspect: 1.6, maxPolar: Math.PI });
  const { scene, camera, controls } = bench;
  const G3 = { hall: new THREE.Group(), cyc: new THREE.Group(), bot: new THREE.Group(), pend: new THREE.Group(), tube: new THREE.Group() }; Object.values(G3).forEach(g => scene.add(g));
  const mat = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55 }, o));
  const lineOf = (col, op = 1) => new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: col, transparent: op < 1, opacity: op }));
  const setPts = (ln, pts) => { ln.geometry.dispose(); ln.geometry = new THREE.BufferGeometry().setFromPoints(pts.length > 1 ? pts : [V(0, 0, 0), V(0, 0, 0)]); };
  const arrow = (col) => new THREE.ArrowHelper(V(1, 0, 0), V(0, 0, 0), 0.2, col, 0.06, 0.04);
  /* hall */
  const PY = 0.35, plate = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.03, 0.6), mat(0x8a8f99, { metalness: 0.3 })); plate.position.y = PY; G3.hall.add(plate);
  const Barr = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j += 2) { const a = arrow(0x2f6fae); a.position.set(i * 0.42, PY - 0.25, j * 0.18); G3.hall.add(a); Barr.push(a); }
  const Iarr = arrow(0xe0a21e); Iarr.position.set(-0.85, PY, 0); G3.hall.add(Iarr);
  const wireL = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.3, 8), mat(0x444444)); wireL.rotation.z = Math.PI / 2; wireL.position.set(-0.75, PY, 0); G3.hall.add(wireL); const wireR = wireL.clone(); wireR.position.x = 0.75; G3.hall.add(wireR);
  const carriers = []; for (let k = 0; k < 10; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 8), mat(0x2f6fae)); m.position.set(-0.45 + k * 0.1, PY + 0.03, (k % 3 - 1) * 0.12); G3.hall.add(m); carriers.push(m); }
  const vA = arrow(0x2e8a4e), fA = arrow(0xc0392b); G3.hall.add(vA, fA);
  const edgeF = [], edgeB = []; for (let k = 0; k < 9; k++) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), mat(0x2f6fae)); a.position.set(-0.48 + k * 0.12, PY + 0.03, 0.29); G3.hall.add(a); edgeF.push(a); const b = a.clone(); b.material = mat(0xc0392b); b.position.z = -0.29; G3.hall.add(b); edgeB.push(b); }
  const meter = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.06), mat(0xf2f2ee)); meter.position.set(0.0, PY + 0.45, -0.1); G3.hall.add(meter);
  const mw1 = lineOf(0xc0392b), mw2 = lineOf(0x333333); setPts(mw1, [V(0, PY + 0.015, 0.3), V(0, PY + 0.2, 0.36), V(-0.08, PY + 0.36, -0.07)]); setPts(mw2, [V(0, PY + 0.015, -0.3), V(0.08, PY + 0.36, -0.13)]); G3.hall.add(mw1, mw2);
  const lMeter = bench.label(V(0, PY + 0.45, -0.06), { offset: V(0, 0, 0) }), lFront = bench.label(V(0.62, PY + 0.02, 0.32), { offset: V(0.05, 0, 0) }), lI = bench.label(V(-0.8, PY + 0.08, 0), { offset: V(0, 0.04, 0) }), lB = bench.label(V(0.42, PY - 0.2, 0.18), { offset: V(0.08, 0, 0) });
  /* cyc */
  const CR = 0.7, CY = 0.3, dee = s => { const m = new THREE.Mesh(new THREE.CylinderGeometry(CR, CR, 0.12, 48, 1, false, s ? Math.PI : 0, Math.PI), mat(0xb87333, { metalness: 0.3, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide })); m.position.set(0, CY, s ? -0.025 : 0.025); return m; };
  G3.cyc.add(dee(0), dee(1));
  [[CY + 0.32, 0.1], [CY - 0.2, 0.6]].forEach(([y, o]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(CR + 0.1, CR + 0.1, 0.1, 48), mat(0x6a707a, { transparent: true, opacity: o, depthWrite: false })); p.position.y = y; G3.cyc.add(p); });
  const spiral = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x0b3d91 })); G3.cyc.add(spiral); const proton = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 8), mat(0xc0392b, { emissive: 0xc0392b, emissiveIntensity: 0.5 })); G3.cyc.add(proton);
  const srcM = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 8), mat(0xffffff)); srcM.position.set(0, CY, 0); G3.cyc.add(srcM);
  const lSrc = bench.label(V(0, CY, 0), { offset: V(0, 0.32, 0) });
  /* bot */
  const ER = 0.28, earthM = new THREE.Mesh(new THREE.SphereGeometry(ER, 40, 28), mat(0x3a78c8, { roughness: 0.7 })); G3.bot.add(earthM);
  const fl = (L, phi) => { const pts = []; for (let l = -88; l <= 88; l += 2) { const r = L * Math.cos(l * R) ** 2; if (r < 1) continue; pts.push(V(r * Math.cos(l * R) * Math.cos(phi), r * Math.sin(l * R), -r * Math.cos(l * R) * Math.sin(phi)).multiplyScalar(ER)); } return pts; };
  [2, 3, 4, 5].forEach(L => [0, 1, 2, 3, 4, 5].forEach(k => { const ln = lineOf(0x7fa7c9, L === LSH ? 0.75 : 0.35); setPts(ln, fl(L, k * Math.PI / 3)); G3.bot.add(ln); }));
  const auroraRing = lat => { const m = new THREE.Mesh(new THREE.TorusGeometry(ER * Math.cos(lat * R) * 1.02, 0.012, 8, 64), new THREE.MeshBasicMaterial({ color: 0x4dff88, transparent: true, opacity: 0.25 })); m.rotation.x = Math.PI / 2; m.position.y = ER * Math.sin(lat * R) * 1.02; G3.bot.add(m); return m; };
  const aur = [auroraRing(LATM), auroraRing(-LATM)];
  const helix = lineOf(0xff5a3c); G3.bot.add(helix);
  const lEarth = bench.label(V(0, -ER, 0), { offset: V(0, -0.08, 0) });
  /* pend */
  const PIV = 1.15, ARM = 0.85, magGrp = new THREE.Group(); G3.pend.add(magGrp);
  const poleN = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.12), mat(0xc0392b, { transparent: true, opacity: 0.45, depthWrite: false })); poleN.position.set(0, PIV - ARM, 0.12); const poleS = new THREE.Mesh(poleN.geometry, mat(0x2e6fb0)); poleS.position.set(0, PIV - ARM, -0.12); magGrp.add(poleN, poleS);
  const yokeB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.06), mat(0x777d88)); yokeB.position.set(0, PIV - ARM - 0.06, -0.21); magGrp.add(yokeB);
  [-0.42, 0.42].forEach(x => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, PIV, 8), mat(0x555b66)); post.position.set(x, PIV / 2, -0.05); G3.pend.add(post); });
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.4), mat(0x777d88)); yoke.position.set(0, PIV - ARM - 0.14, -0.06); magGrp.add(yoke);
  const swingG = new THREE.Group(); swingG.position.y = PIV; G3.pend.add(swingG);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, ARM - 0.1, 8), mat(0x555555)); rod.position.y = -(ARM - 0.1) / 2; swingG.add(rod);
  const plateM = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.012), mat(0xb87333, { metalness: 0.6 })); plateM.position.y = -ARM; swingG.add(plateM);
  const slits = new THREE.Group(); for (let k = -2; k <= 2; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.016), mat(0x222222)); s.position.set(k * 0.055, -ARM - 0.03, 0); slits.add(s); } swingG.add(slits);
  const stand = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.06), mat(0x555b66)); stand.position.y = PIV + 0.015; G3.pend.add(stand);
  const eddyL = [lineOf(0xffd54a), lineOf(0xffd54a)]; eddyL.forEach(l => swingG.add(l));
  const lMag = bench.label(V(0, PIV - ARM - 0.17, 0.2), { offset: V(0, 0, 0) });
  /* tube */
  const TB = 0.1, TT = 1.15, tubeM = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.0, 32, 1, true), mat(0xb87333, { metalness: 0.4, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })); tubeM.position.y = (TB + TT) / 2 + 0.025; G3.tube.add(tubeM);
  const slitT = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1.0, 0.012), mat(0x111111)); slitT.position.set(0, tubeM.position.y, 0.05); G3.tube.add(slitT);
  const magnetC = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 20), mat(0x9a9ea6, { metalness: 0.7 })); G3.tube.add(magnetC);
  const ringU = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.006, 6, 32), new THREE.MeshBasicMaterial({ color: 0xffd54a })); ringU.rotation.x = Math.PI / 2; const ringD = ringU.clone(); G3.tube.add(ringU, ringD);
  const baseT = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.3), mat(0x777d88)); baseT.position.y = TB - 0.02; G3.tube.add(baseT);
  const lTube = bench.label(V(0.06, TT, 0), { offset: V(0.08, 0, 0) });
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, M0 = st.mode, M = M0 === 'eddy' ? st.setup : M0;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G3).forEach(k => { G3[k].visible = k === M; });
    if (bench.table) bench.table.visible = M !== 'bot';
    [lMeter, lFront, lI, lB].forEach(l => l.show(M === 'hall')); lSrc.show(M === 'cyc'); lEarth.show(M === 'bot'); lMag.show(M === 'pend'); lTube.show(M === 'tube');
    const key = JSON.stringify([M, st.mat, st.I, st.B, st.Bc, st.U, st.f, st.alpha, st.part, st.plate, st.mag, st.tube, st.t, st.hide, st.start, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'hall') {
      const md = MAT[st.mat], col = md.s < 0 ? 0x2f6fae : 0xc0392b, u = hallU(st.mat, st.I, st.B), q = Math.min(1, Math.abs(u) / Math.abs(hallU('nge', 30, 300)));
      carriers.forEach(c => c.material.color.set(col));
      Barr.forEach(a => { a.visible = st.B !== 0; a.setDirection(V(0, Math.sign(st.B) || 1, 0)); a.setLength(0.5 * (0.4 + 0.6 * Math.abs(st.B) / 300), 0.07, 0.045); a.position.y = st.B >= 0 ? PY - 0.25 : PY + 0.25; });
      Iarr.visible = st.I > 0; Iarr.setLength(0.25, 0.07, 0.045);
      const c0 = carriers[4].position, vd = md.s < 0 ? -1 : 1; vA.visible = st.I > 0; vA.position.copy(c0).add(V(0, 0.03, 0)); vA.setDirection(V(vd, 0, 0)); vA.setLength(0.2, 0.05, 0.035);
      const fz = md.s * vd * Math.sign(st.B);   // q·(v × B)_z with v = vd·x̂, B = ±ŷ → q·vd·B_y
      fA.visible = st.I > 0 && st.B !== 0 && !st.hide; fA.position.copy(c0).add(V(0, 0.03, 0)); fA.setDirection(V(0, 0, fz || 1)); fA.setLength(0.18, 0.05, 0.035);
      const nShow = st.hide || st.I === 0 || st.B === 0 ? 0 : Math.max(1, Math.round(9 * Math.sqrt(q))), frontNeg = u < 0;
      edgeF.forEach((a, k) => { a.visible = k < nShow; a.material.color.set(frontNeg ? 0x2f6fae : 0xc0392b); }); edgeB.forEach((b, k) => { b.visible = k < nShow; b.material.color.set(frontNeg ? 0xc0392b : 0x2f6fae); });
      lMeter.text = st.hide ? T(STR.meter) : fmtU(u); lFront.text = T(STR.front); lI.text = 'I'; lB.text = 'B';
    } else if (M === 'cyc') {
      const r = cycRun(st.Bc, st.f, st.U), Ex = Eexit(st.Bc), rad = E => CR * 0.95 * Math.sqrt(Math.max(E, 0) / Ex), pts = []; let prevR = 0;
      const every = Math.max(1, Math.ceil(r.E.length / 2 / 12));   // draw every n-th revolution so the spiral stays readable
      if (!st.hide) r.E.forEach((E, k) => { const rr = rad(E), s0 = k % 2 ? Math.PI : 0, off = (k % 2 ? 1 : -1) * (rr - prevR) / 2; prevR = rr; if (Math.floor(k / 2) % every && k < r.E.length - 2) return; const seg = []; for (let j = 0; j <= 24; j++) { const a = s0 + Math.PI * j / 24; seg.push(V(off + rr * Math.cos(a), CY, -rr * Math.sin(a))); } for (let j = 0; j < seg.length - 1; j++) pts.push(seg[j], seg[j + 1]); });
      setPts(spiral, pts); proton.visible = pts.length > 0; if (pts.length) proton.position.copy(pts[pts.length - 1]);
      lSrc.text = T(STR.source);
    } else if (M === 'bot') {
      const lm = mirrorLat(st.alpha), lost = lm == null, lmax = lost ? LATM : lm, sgn = st.part === 'p' ? -1 : 1, pts = [];
      const gc = (lam, phi) => { const r = LSH * Math.cos(lam * R) ** 2; return V(r * Math.cos(lam * R) * Math.cos(phi), r * Math.sin(lam * R), -r * Math.cos(lam * R) * Math.sin(phi)).multiplyScalar(ER); };
      const NB = lost ? 1 : 5, NS = 360;
      if (!st.hide || st.start) for (let k = st.hide ? NS / 2 : 0; k <= (st.hide ? NS * 0.75 : NB * NS); k++) {
        const tau = k / NS, lam = lost ? lmax * Math.min(1, tau) : lmax * Math.sin(Math.PI * (tau - 0.5)), phi = 0.6 + (lost ? 0 : (st.part === 'p' ? 1 : -1) * 0.1 * tau);
        const p = gc(lam, phi), tg = gc(lam + 0.5, phi).sub(gc(lam - 0.5, phi)).normalize(), ph = V(-Math.sin(phi), 0, -Math.cos(phi)), n2 = tg.clone().cross(ph);
        const rho = ER * 0.16 * Math.max(0.15, Math.sin(st.alpha * R)) / Math.sqrt(bRatio(lam)), th = sgn * TAU * 9 * tau;
        pts.push(p.add(ph.multiplyScalar(rho * Math.cos(th))).add(n2.multiplyScalar(rho * Math.sin(th))));
      }
      setPts(helix, pts); aur.forEach((a, i) => { a.material.opacity = lost && !st.hide && i === 0 ? 0.95 : 0.2; });
      lEarth.text = T(STR.earth);
    } else if (M === 'pend') {
      swingG.rotation.z = pendA(st.plate, st.mag, st.t) * R; magGrp.visible = st.mag;
      plateM.material.color.set(st.plate === 'pl' ? 0xe8e4da : st.plate === 'al' ? 0xc9ccd2 : 0xb87333); slits.visible = st.plate === 'slit';
      const v = -Math.sin(WP * st.t) - GAM[st.mag ? 'on' : 'off'][st.plate] / WP * Math.cos(WP * st.t), show = st.mag && !st.hide && (st.plate === 'cu' || st.plate === 'al') && Math.abs(pendA(st.plate, st.mag, st.t)) < 12 && pendAmp(st.plate, st.mag, st.t) > 1;
      eddyL.forEach((l, i) => { l.visible = show; const cx = (i ? 1 : -1) * 0.07, pts = []; for (let k = 0; k <= 32; k++) { const a = k / 32 * TAU * (i ? 1 : -1) * Math.sign(v || 1); pts.push(V(cx + 0.045 * Math.cos(a), -ARM + 0.045 * Math.sin(a), 0.012)); } setPts(l, pts); });
      lMag.text = T(STR.magnet);
    } else {
      const y = tubeY(st.tube, st.t); magnetC.position.set(0, TT + 0.02 - y * (TT - TB), 0);
      tubeM.material.color.set(st.tube === 'pl' ? 0xe8e4da : 0xb87333); tubeM.material.opacity = st.tube === 'pl' ? 0.35 : 0.45; slitT.visible = st.tube === 'cuslit';
      const moving = y < 1 && st.t > 0 && st.tube === 'cu' && !st.hide; ringU.visible = ringD.visible = moving; ringU.position.set(0, magnetC.position.y + 0.06, 0); ringD.position.set(0, magnetC.position.y - 0.06, 0);
      lTube.text = T(STR.tubeO[st.tube]);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.partfield3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
