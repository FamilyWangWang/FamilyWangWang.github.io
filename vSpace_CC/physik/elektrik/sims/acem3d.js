/* Elektrik – Wechselstromwiderstände und Hertzscher Dipol / 交流电路中的电感与电容、赫兹偶极子 / AC reactance and the Hertzian dipole (ES module).
   mode 'ac': a sine generator (U_eff = 10 V, frequency f = 25 / 50 / 100 / 200 Hz) drives one component:
       comp 'R' resistor 100 Ω · 'L' ideal coil L = 0,318 H (X_L = 2πfL = 100 Ω at 50 Hz) · 'C' capacitor C = 31,8 μF (X_C = 1/(2πfC) = 100 Ω at 50 Hz).
       I_eff = U_eff / X: R 100 mA always · L 200 / 100 / 50 / 25 mA · C 50 / 100 / 200 / 400 mA (f = 25 / 50 / 100 / 200 Hz).
       Phase: R in phase · L current lags the voltage by 90° (a quarter period) · C current leads by 90°.
       Sketch: oscilloscope with u(t) and i(t) (two periods).
   mode 'dipole': a straight transmitting dipole (vertical, oscillating charges) and its electric field lines in a vertical plane,
       computed from the exact Hertz solution: field lines = contours of Ψ = sin²θ · (cos(kr − ωt) / (kr) − sin(kr − ωt)).
       Receiver dipole with a lamp at polar angle th (90° = side, 0° = on the axis), distance rr = 1 / 2 / 3 λ, rotated by rot = 0 / 45 / 90°
       about the line of sight (0° = parallel to the field E). Far field: received power ∝ sin²θ · cos²(rot) / r²
       (relative to th = 90°, r = 1 λ, rot = 0): e.g. th 30° → 25 %, rot 45° → 50 %, rot 90° → 0, r = 2 λ → 25 %, 3 λ → 11 %.
       pat: show the radiation pattern (surface r ∝ sin²θ).
   apply(cfg) keys: mode, comp, f, th, rr, rot, pat, run (animation on), hide, reset, locked (any of 'comp', 'f', 'th', 'rr', 'rot', 'pat')
   seen: 'ac:<comp>:<f>' · 'rx:<th>:<rr>:<rot>' · 'pat'. Registers window.Sims.acem3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { rod } from '../../../mathe/vektoren/sims/coords3d.js';
import { contour2 } from './semiutil.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  comp: L3('Bauteil', '元件', 'Component'), cR: L3('Widerstand 100 Ω', '电阻 100 Ω', 'Resistor 100 Ω'), cL: L3('Spule 0,318 H', '线圈 0.318 H', 'Coil 0.318 H'), cC: L3('Kondensator 31,8 μF', '电容器 31.8 μF', 'Capacitor 31.8 μF'),
  f: L3('Frequenz f', '频率 f', 'Frequency f'),
  th: L3('Richtung des Empfängers (Winkel zur Dipolachse)', '接收器方向（与偶极子轴的夹角）', 'Direction of the receiver (angle to the dipole axis)'),
  rr: L3('Abstand des Empfängers', '接收器的距离', 'Distance of the receiver'),
  rot: L3('Empfänger um die Sichtlinie gedreht', '接收器绕视线转动', 'Receiver turned about the line of sight'),
  pat: L3('Abstrahlcharakteristik zeigen', '显示辐射方向图', 'Show the radiation pattern'),
  roAC: L3('U_eff = 10 V · f = {f} Hz · {x} · I_eff = {I} · {ph}', 'U_eff = 10 V · f = {f} Hz · {x} · I_eff = {I} · {ph}', 'U_eff = 10 V · f = {f} Hz · {x} · I_eff = {I} · {ph}'),
  xR: L3('R = 100 Ω', 'R = 100 Ω', 'R = 100 Ω'), xL: L3('X_L = 2π · f · L = {x} Ω', 'X_L = 2π · f · L = {x} Ω', 'X_L = 2π · f · L = {x} Ω'), xC: L3('X_C = 1 / (2π · f · C) = {x} Ω', 'X_C = 1 / (2π · f · C) = {x} Ω', 'X_C = 1 / (2π · f · C) = {x} Ω'),
  pR: L3('Strom und Spannung in Phase', '电流与电压同相', 'current and voltage in phase'), pL: L3('Strom eilt der Spannung um 90° nach', '电流滞后电压 90°', 'current lags the voltage by 90°'), pC: L3('Strom eilt der Spannung um 90° voraus', '电流超前电压 90°', 'current leads the voltage by 90°'),
  roD: L3('Empfänger: θ = {t}°, r = {r} λ, gedreht um {a}° · Lampe: {p} % (bezogen auf θ = 90°, r = 1 λ, nicht gedreht)', '接收器：θ = {t}°，r = {r} λ，转过 {a}° · 灯：{p} %（以 θ = 90°、r = 1 λ、不转动时为 100 %）', 'Receiver: θ = {t}°, r = {r} λ, turned by {a}° · lamp: {p} % (relative to θ = 90°, r = 1 λ, not turned)'),
  scope: L3('Oszilloskop: u(t) gelb, i(t) blau', '示波器：u(t) 黄色，i(t) 蓝色', 'Oscilloscope: u(t) yellow, i(t) blue'),
  skD: L3('Empfangene Leistung ∝ sin²θ (Polardiagramm)', '接收功率 ∝ sin²θ（极坐标图）', 'Received power ∝ sin²θ (polar plot)'),
  skD0: L3('Richtung zum Empfänger', '指向接收器的方向', 'Direction to the receiver'),
  gen: L3('Generator', '信号发生器', 'Generator'), tx: L3('Sender', '发射天线', 'Transmitter'), rx: L3('Empfänger', '接收天线', 'Receiver'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
const LH = 0.3183, CF = 31.83e-6;
export function react(comp, f) { return comp === 'R' ? 100 : comp === 'L' ? 2 * Math.PI * f * LH : 1 / (2 * Math.PI * f * CF); }
export const rxPower = (th, rr, rot) => Math.sin(th * Math.PI / 180) ** 2 * Math.cos(rot * Math.PI / 180) ** 2 / (rr * rr);
const PH = { R: 0, L: -Math.PI / 2, C: Math.PI / 2 };

function makeFlat(init) {
  const st = Object.assign({ mode: 'ac', comp: 'R', f: 50, th: 90, rr: 1, rot: 0, pat: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    const seg = (k, opts, num) => { ctl[k] = Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(([v, s]) => ({ value: v, label: typeof s === 'string' ? (() => s) : (() => T(s)) })), onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = num ? +v : v; update(); } }); };
    seg('comp', [['R', STR.cR], ['L', STR.cL], ['C', STR.cC]]);
    seg('f', [[25, '25 Hz'], [50, '50 Hz'], [100, '100 Hz'], [200, '200 Hz']], true);
    seg('th', [[90, '90°'], [60, '60°'], [30, '30°'], [0, '0°']], true);
    seg('rr', [[1, '1 λ'], [2, '2 λ'], [3, '3 λ']], true);
    seg('rot', [[0, '0°'], [45, '45°'], [90, '90°']], true);
    ctl.pat = Controls.toggle({ label: () => T(STR.pat), value: st.pat, onChange: b => { if (locked('pat')) { ctl.pat.set(st.pat); return; } st.pat = b; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...['comp', 'f', 'th', 'rr', 'rot', 'pat'].map(k => ctl[k].el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'ac') {
      const X0 = 20, Y0 = 100, W = 260, H = 70, X = react(st.comp, st.f), I = 10 / X;
      s.el('rect', { x: X0 - 6, y: 26, width: W + 12, height: 150, rx: 6, style: 'fill:#14261f;stroke:#2c4a3c' });
      s.txt(150, 16, T(STR.scope), 10, 'middle', 'var(--muted)', 600);
      for (let k = 0; k <= 8; k++) s.el('line', { x1: X0 + k * W / 8, y1: 32, x2: X0 + k * W / 8, y2: 170, style: 'stroke:#2c4a3c;stroke-width:0.6' });
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:#3f6b57;stroke-width:0.8' });
      const curve = (amp, ph, col) => { const p = []; for (let k = 0; k <= 200; k++) { const t = k / 200 * 2; p.push(`${X0 + W * k / 200},${Y0 - amp * Math.sin(2 * Math.PI * t + ph)}`); } s.el('polyline', { points: p.join(' '), style: `fill:none;stroke:${col};stroke-width:1.8` }); };
      curve(H * 0.8, 0, '#f2c94c');
      if (!st.hide) curve(H * Math.min(1, I / 0.4) * 0.95, PH[st.comp], '#5aa9ff');
      s.txt(X0 + 2, 40, 'u', 10, 'start', '#f2c94c', 700); if (!st.hide) s.txt(X0 + 14, 40, 'i', 10, 'start', '#5aa9ff', 700);
      s.txt(X0 + W, 186, '2 T = ' + N(2000 / st.f, 0) + ' ms', 8.5, 'end', 'var(--muted)', 600);
    } else {
      const cx = 150, cy = 112, R = 62;
      s.txt(150, 16, T(st.hideLobe ? STR.skD0 : STR.skD), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: cx, y1: cy - R - 8, x2: cx, y2: cy + R + 8, style: 'stroke:#c44832;stroke-width:3' });
      const lobe = []; for (let k = 0; k <= 360; k++) { const a = k * Math.PI / 180, r = R * Math.sin(a) ** 2; lobe.push(`${cx + r * Math.sin(a)},${cy - r * Math.cos(a)}`); }
      if (!st.hideLobe) s.el('polyline', { points: lobe.join(' '), style: 'fill:rgba(176,124,20,0.15);stroke:#b07c14;stroke-width:1.5' });
      [0, 30, 60, 90].forEach(t => { const a = t * Math.PI / 180; s.el('line', { x1: cx, y1: cy, x2: cx + (R + 10) * Math.sin(a), y2: cy - (R + 10) * Math.cos(a), style: 'stroke:var(--muted);stroke-width:0.5;stroke-dasharray:2 2' }); s.txt(cx + (R + 18) * Math.sin(a), cy - (R + 18) * Math.cos(a) + 3, t + '°', 8, 'middle', 'var(--muted)', 600); });
      const a = st.th * Math.PI / 180, r = R * Math.sin(a) ** 2;
      if (!st.hide) s.el('circle', { cx: cx + r * Math.sin(a), cy: cy - r * Math.cos(a), r: 4, style: 'fill:#2c63b8;stroke:#fff' });
      s.txt(cx + 6, cy + R + 6, T(STR.tx), 8, 'start', '#c44832', 600);
    }
  }
  function update() {
    const M = st.mode, show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
    ['comp', 'f'].forEach(k => show(ctl[k], M === 'ac' && !locked(k)));
    ['th', 'rr', 'rot', 'pat'].forEach(k => show(ctl[k], M === 'dipole' && !locked(k)));
    ['comp', 'f', 'th', 'rr', 'rot', 'pat'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro;
    if (M === 'ac') {
      see(`ac:${st.comp}:${st.f}`);
      const X = react(st.comp, st.f), I = 10 / X;
      ro = T(STR.roAC).replace('{f}', st.f).replace('{x}', st.hide && st.comp !== 'R' ? (st.comp === 'L' ? 'X_L = ?' : 'X_C = ?') : T({ R: STR.xR, L: STR.xL, C: STR.xC }[st.comp]).replace('{x}', N(X, 0)))
        .replace('{I}', st.hide ? '?' : N(I * 1000, 0) + ' mA').replace('{ph}', st.hide ? '?' : T({ R: STR.pR, L: STR.pL, C: STR.pC }[st.comp]));
    } else {
      see(`rx:${st.th}:${st.rr}:${st.rot}`); if (st.pat) see('pat');
      const p = rxPower(st.th, st.rr, st.rot) * 100;
      ro = T(STR.roD).replace('{t}', st.th).replace('{r}', st.rr).replace('{a}', st.rot).replace('{p}', st.hide ? '?' : N(p, p < 10 && p > 0 ? 1 : 0));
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
      ['mode', 'comp', 'f', 'th', 'rr', 'rot', 'pat'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.hideLobe = !!cfg.hideLobe; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.3, 2.7), target: V(0, 0.5, 0), fov: 36, minDistance: 1.2, maxDistance: 8, designAspect: 1.6, maxPolar: 1.45 });
  const { scene, camera, controls } = bench;
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const gAC = new THREE.Group(), gD = new THREE.Group(); scene.add(gAC, gD);
  const sph = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
  const wire = (g, pts, c = 0x8a6a2a) => { for (let i = 0; i < pts.length - 1; i++) g.add(rod(pts[i], pts[i + 1], c, 0.008)); };

  /* AC circuit */
  const gen = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.26), mat(0x3a4250)); gen.position.set(-0.6, 0.17, 0); gAC.add(gen);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.1), new THREE.MeshBasicMaterial({ color: 0x14261f })); scr.position.set(-0.6, 0.2, 0.131); gAC.add(scr);
  const genL = bench.label(V(-0.6, 0.2, 0.14), { offset: V(0, 0, 0) });
  const meter = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.26, 0.06), mat(0xf2efe6)); meter.position.set(0.05, 0.42, -0.25); gAC.add(meter);
  const needle = new THREE.Group(); needle.position.set(0.05, 0.32, -0.215); gAC.add(needle);
  needle.add(rod(V(0, 0, 0), V(0, 0.17, 0), 0xc44832, 0.005));
  for (let k = 0; k <= 8; k++) { const a = (-50 + k * 100 / 8) * Math.PI / 180; meter.add(rod(V(0.17 * Math.sin(a), -0.1 + 0.17 * Math.cos(a), 0.032), V(0.19 * Math.sin(a), -0.1 + 0.19 * Math.cos(a), 0.032), 0x333333, 0.003)); }
  const meterL = bench.label(V(0.05, 0.29, -0.2), { offset: V(0, 0, 0) });
  const legs = new THREE.Group(); gAC.add(legs);
  const resistor = new THREE.Group(), coil = new THREE.Group(), cap = new THREE.Group(); legs.add(resistor, coil, cap);
  { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 20), mat(0xd8c49a)); b.rotation.z = Math.PI / 2; resistor.add(b);
    [[-0.06, 0x8a4a20], [-0.02, 0x222222], [0.02, 0x8a4a20], [0.07, 0xd4a017]].forEach(([x, c]) => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.014, 20), mat(c)); r.rotation.z = Math.PI / 2; r.position.x = x; resistor.add(r); }); }
  { const core = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.3, 16), mat(0x777b80)); core.rotation.z = Math.PI / 2; coil.add(core);
    const pts = []; for (let k = 0; k <= 400; k++) { const t = k / 400; pts.push(V(-0.13 + 0.26 * t, 0.06 * Math.cos(t * 2 * Math.PI * 16), 0.06 * Math.sin(t * 2 * Math.PI * 16))); }
    coil.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 600, 0.008, 6, false), mat(0xb8702a))); }
  { [-0.03, 0.03].forEach(x => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.2, 0.2), mat(0x9aa3ab)); p.position.x = x; cap.add(p); }); }
  [[resistor, 0.11], [coil, 0.13], [cap, 0.03]].forEach(([g, h]) => { g.add(rod(V(-0.15, 0, 0), V(-h, 0, 0), 0x8a6a2a, 0.008)); g.add(rod(V(h, 0, 0), V(0.15, 0, 0), 0x8a6a2a, 0.008)); });
  legs.position.set(0.25, 0.2, 0.15);
  wire(gAC, [V(-0.39, 0.2, 0.08), V(-0.05, 0.2, 0.15), V(0.1, 0.2, 0.15)]);
  wire(gAC, [V(0.4, 0.2, 0.15), V(0.6, 0.2, 0.15), V(0.6, 0.2, -0.25), V(0.22, 0.42, -0.25)]);
  wire(gAC, [V(-0.12, 0.42, -0.25), V(-0.6, 0.3, -0.1), V(-0.6, 0.3, 0)]);
  const dots = []; const pathAC = [V(-0.39, 0.21, 0.08), V(0.1, 0.21, 0.15), V(0.4, 0.21, 0.15), V(0.6, 0.21, 0.15), V(0.6, 0.21, -0.25)];
  for (let k = 0; k < 10; k++) { const d = sph(0.014, new THREE.MeshStandardMaterial({ color: 0x3a8bff, emissive: 0x1a4fb0 })); gAC.add(d); dots.push(d); }
  const along = (path, u) => { const L = []; let tot = 0; for (let i = 0; i < path.length - 1; i++) { const l = path[i].distanceTo(path[i + 1]); L.push(l); tot += l; } let d = ((u % 1) + 1) % 1 * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) return path[i].clone().lerp(path[i + 1], d / L[i]); d -= L[i]; } return path[path.length - 1].clone(); };

  /* dipole: field plane is the x–y plane (z = 0), dipole along y at the origin, scale: 1 λ = 0.42 world units */
  const LAM = 0.42, YC = 0.85, XR = 3.3, YR = 1.9;
  const txRod = new THREE.Group(); gD.add(txRod);
  txRod.add(rod(V(0, YC - LAM / 4, 0), V(0, YC - 0.012, 0), 0xb8bcc2, 0.012)); txRod.add(rod(V(0, YC + 0.012, 0), V(0, YC + LAM / 4, 0), 0xb8bcc2, 0.012));
  const qTop = sph(0.03, mat(0xc44832)), qBot = sph(0.03, mat(0x2c63b8)); gD.add(qTop, qBot);
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, YC - LAM / 4 - 0.02, 8), mat(0x555a60)); stand.position.set(0, (YC - LAM / 4) / 2, -0.05); gD.add(stand);
  const fieldM = new THREE.LineBasicMaterial({ color: 0xb07c14 });
  const fieldGeo = new THREE.BufferGeometry(); const field = new THREE.LineSegments(fieldGeo, fieldM); gD.add(field);
  const plane = new THREE.Mesh(new THREE.PlaneGeometry(2 * XR * LAM, 2 * YR * LAM), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }));
  plane.position.set(0, YC, -0.002); gD.add(plane);
  const rx = new THREE.Group(); gD.add(rx);
  rx.add(rod(V(0, -LAM / 5, 0), V(0, -0.012, 0), 0x9aa3ab, 0.008)); rx.add(rod(V(0, 0.012, 0), V(0, LAM / 5, 0), 0x9aa3ab, 0.008));
  const rxBulbM = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0x000000, transparent: true, opacity: 0.9 });
  const rxBulb = sph(0.03, rxBulbM); rx.add(rxBulb);
  const rxLight = new THREE.PointLight(0xffd27a, 0, 0.8); rx.add(rxLight);
  const txL = bench.label(V(0, YC + LAM / 4, 0), { offset: V(0, 0.08, 0) }), rxL = bench.label(V(0, 0, 0), { offset: V(0, 0.14, 0) });
  // radiation pattern (sin²θ torus-like surface)
  const patG = new THREE.LatheGeometry(Array.from({ length: 61 }, (_, k) => { const t = k / 60 * Math.PI; const r = 0.75 * Math.sin(t) ** 2; return new THREE.Vector2(r * Math.sin(t), -r * Math.cos(t)); }), 48);
  const pat = new THREE.Mesh(patG, new THREE.MeshStandardMaterial({ color: 0xe0a030, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide })); pat.position.y = YC; gD.add(pat);

  const psi = (x, y, t) => { const r = Math.hypot(x, y), kr = 2 * Math.PI * r, s2 = (x / r) ** 2; return s2 * (Math.cos(kr - t) / kr - Math.sin(kr - t)); };
  const LEV = [-0.9, -0.6, -0.3, 0.3, 0.6, 0.9];
  function buildField(t) {
    const pos = [];
    for (const c of LEV) for (const [a, b, cc, d] of contour2((x, y) => (Math.hypot(x, y) < 0.12 ? NaN : psi(x, y, t)), c, -XR, XR, -YR, YR, 120, 70)) pos.push(a * LAM, YC + b * LAM, 0, cc * LAM, YC + d * LAM, 0);
    fieldGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fieldGeo.computeBoundingSphere();
  }

  let mode = '', ph = 0, last = performance.now(), fcount = 0;
  bench.onFrame(() => {
    const st = flat.state, now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (st.mode !== mode) {
      mode = st.mode; gAC.visible = mode === 'ac'; gD.visible = mode === 'dipole';
      [genL, meterL].forEach(l => l.show(mode === 'ac')); [txL, rxL].forEach(l => l.show(mode === 'dipole'));
      if (mode === 'dipole') { camera.position.set(0, 1.05, 3.0); controls.target.set(0, 0.85, 0); } else { camera.position.set(0, 0.95, 1.75); controls.target.set(0, 0.28, -0.03); }
      controls.update();
    }
    if (mode === 'ac') {
      resistor.visible = st.comp === 'R'; coil.visible = st.comp === 'L'; cap.visible = st.comp === 'C';
      const X = react(st.comp, st.f), I = 10 / X;
      genL.text = `${st.f} Hz · 10 V`; meterL.text = st.hide ? 'I = ?' : `I = ${N(I * 1000, 0)} mA`;
      needle.rotation.z = st.hide ? 0.87 : 0.87 - Math.min(1, I / 0.4) * 1.74;
      ph += dt * 2 * Math.PI * 0.6;   // slow motion: 0.6 cycles per second
      const amp = st.hide ? 0 : Math.min(0.06, I * 0.15), shift = amp * Math.sin(ph + PH[st.comp]);
      dots.forEach((d, k) => { d.position.copy(along(pathAC, k / dots.length + shift)); d.visible = !(st.comp === 'C' && Math.abs(d.position.x - 0.25) < 0.04 && Math.abs(d.position.z - 0.15) < 0.02); });
    } else {
      ph += dt * 2 * Math.PI * 0.35;
      if (++fcount % 3 === 0) buildField(ph);
      const q = Math.cos(ph); qTop.position.set(0, YC + LAM / 4 * 0.85, 0); qBot.position.set(0, YC - LAM / 4 * 0.85, 0);
      qTop.material.color.set(q > 0 ? 0xc44832 : 0x2c63b8); qBot.material.color.set(q > 0 ? 0x2c63b8 : 0xc44832); qTop.scale.setScalar(0.4 + Math.abs(q)); qBot.scale.setScalar(0.4 + Math.abs(q));
      const a = st.th * Math.PI / 180, r = st.rr * LAM;
      rx.position.set(r * Math.sin(a), YC + r * Math.cos(a), 0);
      // E direction (e_θ) in the plane: (cos a, −sin a) in (x, y); rotate about the line of sight (radial direction)
      const eth = V(Math.cos(a), -Math.sin(a), 0), rad = V(Math.sin(a), Math.cos(a), 0);
      const dir = eth.clone().applyAxisAngle(rad, st.rot * Math.PI / 180);
      rx.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
      const p = st.hide ? 0 : rxPower(st.th, st.rr, st.rot), b = Math.min(1, p) * (0.55 + 0.45 * Math.abs(Math.sin(ph)));
      rxBulbM.emissive.setRGB(b, 0.8 * b, 0.3 * b); rxLight.intensity = 1.2 * b;
      pat.visible = st.pat;
      txL.text = T(STR.tx); rxL.retarget(rx.position.clone()); rxL.text = T(STR.rx);
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.acem3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
