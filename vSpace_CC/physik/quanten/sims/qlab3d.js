/* Quantenphysik – Franck-Hertz-Versuch und Tunneleffekt / 弗兰克-赫兹实验与隧穿效应 / Franck-Hertz experiment and tunnelling (ES module).
   mode 'fh'    : Franck-Hertz tube with mercury vapour (about 180 °C). Electrons from the heated cathode are accelerated by U (0…30 V)
                  towards the grid; between grid and anode a counter-voltage of 1,5 V. Idealised model (contact voltage neglected):
                  an electron that reaches 4,9 eV excites a Hg atom and loses 4,9 eV. Electrons reaching the grid with less than
                  1,5 eV cannot reach the anode. Anode current I(U) = k · U^1,2 · (0,85 · S(U) + 0,15 · σ((U − 1,5)/0,3)), S = sigmoid of the
                  remaining energy r = U − 4,9 · ⌊U/4,9⌋ above 1,5 eV, averaged over an energy spread (σ = 0,35 eV). Maxima just below
                  4,9 / 9,8 / 14,7 … V, spacing 4,9 V. Collision zones (light emission, 253,7 nm UV, drawn violet) at s = n · 4,9 V / U.
   mode 'tunnel': electron (E = 0,5…8 eV) meets a rectangular barrier V₀ = 5 eV of width a (0,1…1,0 nm). Exact stationary solution;
                  transmission T = |t|². For E < V₀: T = 1 / (1 + V₀² · sinh²(κa) / (4E(V₀ − E))), κ = √(2m(V₀ − E))/ħ = 5,123/nm · √(V₀ − E in eV).
                  E = 2 eV: a = 0,3 nm → 1,85 %, a = 0,6 nm → 0,00912 %; E = 4 eV, a = 0,3 nm → 11,5 %.
   apply(cfg) keys: mode, U, recs (array of [U, I]), clear, hideI (hide current, curve and collision zones), E, a, hideT (hide ψ, T and counts),
     reset, locked (any of 'U', 'sweep', 'E', 'a', 'shot')
   seen: 'z:<n>' (number of collision zones at the current U) · 'sweep' (characteristic recorded) · 'T:<E×10>:<a×10>' · 'n:<E×10>:<a×10>' (1000
     electrons sent). Registers window.Sims.qlab3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  U: L3('Beschleunigungsspannung U', '加速电压 U', 'Accelerating voltage U'),
  sweep: L3('▶ Kennlinie aufnehmen (0 → 30 V)', '▶ 测量 I–U 曲线（0 → 30 V）', '▶ Record the characteristic (0 → 30 V)'),
  clear: L3('Messwerte löschen', '清除测量值', 'Clear measurements'),
  roF: L3('Hg-Dampf · U = {U} V · Gegenspannung 1,5 V · Anodenstrom I = {I}', '汞蒸气 · U = {U} V · 反向电压 1.5 V · 阳极电流 I = {I}', 'Hg vapour · U = {U} V · counter-voltage 1.5 V · anode current I = {I}'),
  cath: L3('Kathode', '阴极', 'cathode'), grid: L3('Gitter', '栅极', 'grid'), anode: L3('Anode', '阳极', 'anode'),
  zones: L3('Stoßzonen: {n}', '碰撞区：{n}', 'collision zones: {n}'), uv: L3('Licht 254 nm (UV, hier violett)', '254 nm 的光（紫外，这里画成紫色）', 'light 254 nm (UV, shown violet)'),
  axU: L3('U in V', 'U / V', 'U in V'), axI: L3('I in nA', 'I / nA', 'I in nA'),
  E: L3('Energie des Elektrons E', '电子的能量 E', 'Energy of the electron E'), a: L3('Breite der Barriere a', '势垒宽度 a', 'Width of the barrier a'),
  shot: L3('▶ 1000 Elektronen schicken', '▶ 发射 1000 个电子', '▶ Send 1000 electrons'),
  roT: L3('E = {E} eV · Barriere V₀ = 5 eV, a = {a} nm · Durchgangswahrscheinlichkeit T = {T}{n}', 'E = {E} eV · 势垒 V₀ = 5 eV，a = {a} nm · 穿透概率 T = {T}{n}', 'E = {E} eV · barrier V₀ = 5 eV, a = {a} nm · transmission probability T = {T}{n}'),
  cnt: L3(' · von 1000 Elektronen: {t} durch, {r} reflektiert', ' · 1000 个电子中：{t} 个穿过，{r} 个被反射', ' · of 1000 electrons: {t} through, {r} reflected'),
  thr: L3('durch: {n}', '穿过：{n}', 'through: {n}'), refl: L3('reflektiert: {n}', '反射：{n}', 'reflected: {n}'),
  bar: L3('Barriere V₀ = 5 eV', '势垒 V₀ = 5 eV', 'barrier V₀ = 5 eV'), xnm: L3('x in nm', 'x / nm', 'x in nm'),
  hint: L3('Ziehen: drehen', '拖动：旋转视角', 'Drag: rotate'), schem: L3('Skizze', '示意图', 'Sketch')
};

/* ---------- Franck-Hertz model ---------- */
const EX = 4.9, UG = 1.5;
const sig = x => 1 / (1 + Math.exp(-x));
const rest = u => u <= 0 ? 0 : u - EX * Math.floor(u / EX);
const GQ = Array.from({ length: 241 }, (_, i) => { const x = -3 + i * 0.025; return [x, Math.exp(-x * x / 2)]; });
export function fhI(U) {
  if (U <= 0) return 0;
  let S = 0, w = 0;
  GQ.forEach(([x, wt]) => { const u = U + x * 0.35; S += wt * sig((rest(u) - UG) / 0.25); w += wt; });
  return 0.9 * U ** 1.2 * (0.85 * S / w + 0.15 * sig((U - UG) / 0.3));
}
export const zones = U => Math.floor(U / EX + 1e-9);

/* ---------- tunnelling: exact rectangular barrier ---------- */
const KE = 5.1231;   // √(2 m_e · 1 eV) / ħ in 1/nm
const cx = (re, im = 0) => ({ re, im });
const add = (a, b) => cx(a.re + b.re, a.im + b.im), sub = (a, b) => cx(a.re - b.re, a.im - b.im);
const mul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const cexp = z => { const e = Math.exp(z.re); return cx(e * Math.cos(z.im), e * Math.sin(z.im)); };
const sc = (a, s) => cx(a.re * s, a.im * s);
export function barrier(E, a, V0 = 5) {
  const k1 = cx(0, KE * Math.sqrt(E)), k2 = E < V0 ? cx(KE * Math.sqrt(V0 - E), 0) : cx(0, KE * Math.sqrt(E - V0));
  // ψ_j = A_j e^{κ_j x} + B_j e^{−κ_j x}; region III: A3 = 1, B3 = 0 (then normalised)
  const join = (kL, kR, Pr, Qr) => { const S = add(Pr, Qr), D = mul(div(kR, kL), sub(Pr, Qr)); return [sc(add(S, D), 0.5), sc(sub(S, D), 0.5)]; };
  const A3 = cexp(sc(k1, -a));   // so that ψ_III = e^{κ1 (x − a)}
  const [P2, Q2] = join(k2, k1, mul(A3, cexp(sc(k1, a))), cx(0));
  const A2 = mul(P2, cexp(sc(k2, -a))), B2 = mul(Q2, cexp(sc(k2, a)));
  const [A1, B1] = join(k1, k2, add(A2, cx(0)), B2);
  const n = A1, r = div(B1, n), t = div(cx(1), n);
  const psi = x => x < 0 ? add(cexp(mul(k1, cx(x))), mul(r, cexp(sc(k1, -x))))
    : x < a ? div(add(mul(A2, cexp(sc(k2, x))), mul(B2, cexp(sc(k2, -x)))), n)
      : mul(t, cexp(sc(k1, x - a)));
  return { T: t.re * t.re + t.im * t.im, psi, k: KE * Math.sqrt(E) };
}
export const fmtPct = p => {
  const x = p * 100;
  if (x >= 10) return N(x, 1) + ' %';
  if (x >= 1) return N(x, 2) + ' %';
  return N(x, Math.max(0, 2 - Math.floor(Math.log10(x)))) + ' %';
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'fh', U: 0, recs: [], sweeping: false, hideI: false, E: 2, a: 0.3, hideT: false, shot: null, sp: 0, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {}, bSweep, bClear, bShot, rowF, rowT, timer = null;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) { st.seen.push(x); return true; } return false; };
  const rec = U => { const u = Math.round(U * 10) / 10; st.recs = st.recs.filter(r => Math.abs(r[0] - u) > 1e-6).concat([[u, fhI(u)]]).sort((p, q) => p[0] - q[0]); };
  function loop() {
    if (timer) return;
    let last = performance.now();
    timer = setInterval(() => {
      if (!svg || !svg.isConnected) { clearInterval(timer); timer = null; return; }
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (st.mode === 'fh' && st.sweeping) {
        const U1 = Math.min(30, st.U + dt * 5);
        for (let u = Math.ceil(st.U * 4) / 4; u <= U1 + 1e-9; u += 0.25) rec(u);
        st.U = U1;
        if (st.U >= 30) { st.sweeping = false; see('sweep'); }
        update();
      } else if (st.mode === 'tunnel' && st.shot && st.sp < 1) {
        st.sp = Math.min(1, st.sp + dt / 2.5);
        if (st.sp >= 1) { see(`n:${Math.round(st.E * 10)}:${Math.round(st.a * 10)}`); update(); }
      }
    }, 40);
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.U = Controls.slider({ label: () => T(STR.U), min: 0, max: 30, step: 0.1, value: st.U, format: v => N(v, 1) + ' V',
      onChange: v => { if (locked('U') || st.sweeping) return; st.U = Math.round(v * 10) / 10; if (!st.hideI) rec(st.U); update(); } });
    ctl.E = Controls.slider({ label: () => T(STR.E), min: 0.5, max: 8, step: 0.5, value: st.E, format: v => N(v, 1) + ' eV',
      onChange: v => { if (locked('E')) return; st.E = Math.round(v * 2) / 2; st.shot = null; update(); } });
    ctl.a = Controls.slider({ label: () => T(STR.a), min: 0.1, max: 1, step: 0.1, value: st.a, format: v => N(v, 1) + ' nm',
      onChange: v => { if (locked('a')) return; st.a = Math.round(v * 10) / 10; st.shot = null; update(); } });
    const btn = fn => el('button', { type: 'button', class: 'btn btn-small', onclick: fn });
    bSweep = btn(() => { if (locked('sweep') || st.sweeping) return; st.recs = []; st.U = 0; st.sweeping = true; update(); });
    bClear = btn(() => { if (locked('sweep') || st.sweeping) return; st.recs = []; update(); });
    bShot = btn(() => {
      if (locked('shot') || (st.shot && st.sp < 1)) return;
      const Tp = barrier(st.E, st.a).T; let n = 0; for (let i = 0; i < 1000; i++) if (Math.random() < Tp) n++;
      st.shot = { n, E: st.E, a: st.a }; st.sp = 0; update();
    });
    rowF = el('div', { class: 'lens-ctl' }, bSweep, bClear); rowT = el('div', { class: 'lens-ctl' }, bShot);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.U.el, rowF, ctl.E.el, ctl.a.el, rowT, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'fh') {
      const X0 = 36, Y0 = 160, W = 250, Hh = 140, px = u => X0 + W * u / 30, py = i => Y0 - Hh * i / 60;
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - Hh, style: 'stroke:var(--muted)' });
      [0, 5, 10, 15, 20, 25, 30].forEach(u => s.txt(px(u), Y0 + 12, String(u), 9, 'middle', 'var(--muted)', 600));
      [0, 20, 40, 60].forEach(i => s.txt(X0 - 4, py(i) + 3, String(i), 9, 'end', 'var(--muted)', 600));
      s.txt(X0 + W, Y0 + 25, T(STR.axU), 9.5, 'end', 'var(--muted)', 600); s.txt(X0 + 4, Y0 - Hh + 2, T(STR.axI), 9.5, 'start', 'var(--muted)', 600);
      if (!st.hideI) {
        if (st.recs.length > 1) s.el('polyline', { points: st.recs.map(([u, i]) => `${px(u)},${py(i)}`).join(' '), style: 'fill:none;stroke:#d0632c;stroke-width:1.6' });
        st.recs.forEach(([u, i]) => s.el('circle', { cx: px(u), cy: py(i), r: 1.8, style: 'fill:#b4521f' }));
        s.el('circle', { cx: px(st.U), cy: py(fhI(st.U)), r: 4, style: 'fill:#2f6fae' });
      }
      s.el('line', { x1: px(st.U), y1: Y0, x2: px(st.U), y2: Y0 - Hh, style: 'stroke:#2f6fae;stroke-width:1;stroke-dasharray:3 3' });
    } else {
      const b = barrier(st.E, st.a), x0 = -1.5, x1 = st.a + 1.5, X0 = 20, W = 265, Yb = 165, ky = 24;
      const px = x => X0 + W * (x - x0) / (x1 - x0), pE = e => Yb - ky * e / 2;
      s.el('rect', { x: px(0), y: pE(5), width: px(st.a) - px(0), height: Yb - pE(5), style: 'fill:#9aa0a8;opacity:0.45' });
      s.el('polyline', { points: `${px(x0)},${Yb} ${px(0)},${Yb} ${px(0)},${pE(5)} ${px(st.a)},${pE(5)} ${px(st.a)},${Yb} ${px(x1)},${Yb}`, style: 'fill:none;stroke:#555;stroke-width:1.6' });
      s.txt(px(st.a / 2), pE(5) - 5, T(STR.bar), 9, 'middle', '#555', 700);
      s.el('line', { x1: px(x0), y1: pE(st.E), x2: px(x1), y2: pE(st.E), style: 'stroke:#1a9a4a;stroke-width:1.2;stroke-dasharray:4 3' });
      s.txt(px(x0) + 2, pE(st.E) - 4, 'E = ' + N(st.E, 1) + ' eV', 9, 'start', '#1a9a4a', 700);
      s.txt(px(x1), Yb + 14, T(STR.xnm), 9, 'end', 'var(--muted)', 600);
      if (!st.hideT) {
        const kp = 11.5, pts = [], n = 240;
        for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, p = b.psi(x); pts.push(`${px(x)},${Yb - kp * (p.re * p.re + p.im * p.im)}`); }
        s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#7a3fb0;stroke-width:1.8' });
        s.txt(px(x0) + 2, Yb - kp * 4 - 4, '|ψ|²', 10, 'start', '#7a3fb0', 700);
        if (b.T < 0.05) {
          const M = 10 ** Math.ceil(Math.log10(0.5 / b.T)), q = [];
          for (let i = 0; i <= 60; i++) { const x = st.a + 1.5 * i / 60, p = b.psi(x); q.push(`${px(x)},${Yb - kp * M * (p.re * p.re + p.im * p.im)}`); }
          s.el('polyline', { points: q.join(' '), style: 'fill:none;stroke:#7a3fb0;stroke-width:1.2;stroke-dasharray:3 2' });
          s.txt(px(x1) - 2, Yb - kp * M * b.T - 5, '× ' + I18N.num(M, 0), 9, 'end', '#7a3fb0', 700);
        }
      }
    }
  }
  function update() {
    const show = (c, on) => { c.style.display = on ? '' : 'none'; };
    const m = st.mode;
    show(ctl.U.el, m === 'fh' && !locked('U')); show(rowF, m === 'fh' && !locked('sweep'));
    show(ctl.E.el, m === 'tunnel' && !locked('E')); show(ctl.a.el, m === 'tunnel' && !locked('a')); show(rowT, m === 'tunnel' && !locked('shot'));
    ctl.U.set(st.U); ctl.E.set(st.E); ctl.a.set(st.a); Object.values(ctl).forEach(c => c.relabel());
    bSweep.textContent = T(STR.sweep); bClear.textContent = T(STR.clear); bSweep.disabled = st.sweeping; bClear.disabled = st.sweeping || !st.recs.length;
    bShot.textContent = T(STR.shot); bShot.disabled = !!(st.shot && st.sp < 1);
    let ro = '';
    if (m === 'fh') {
      if (!st.hideI && !st.sweeping) see('z:' + zones(st.U));
      ro = T(STR.roF).replace('{U}', N(st.U, 1)).replace('{I}', st.hideI ? '?' : N(fhI(st.U), 1) + ' nA');
    } else {
      const b = barrier(st.E, st.a);
      if (!st.hideT) see(`T:${Math.round(st.E * 10)}:${Math.round(st.a * 10)}`);
      const sh = st.shot && st.sp >= 1 && !st.hideT ? T(STR.cnt).replace('{t}', st.shot.n).replace('{r}', 1000 - st.shot.n) : '';
      ro = T(STR.roT).replace('{E}', N(st.E, 1)).replace('{a}', N(st.a, 1)).replace('{T}', st.hideT ? '?' : fmtPct(b.T)).replace('{n}', sh);
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; loop(); },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'U', 'E', 'a'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('recs' in cfg) st.recs = cfg.recs.map(r => r.slice());
      if (cfg.clear) st.recs = [];
      if ('U' in cfg || 'mode' in cfg) st.sweeping = false;
      if ('E' in cfg || 'a' in cfg || 'mode' in cfg) { st.shot = null; st.sp = 0; }
      st.hideI = !!cfg.hideI; st.hideT = !!cfg.hideT;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update(); loop();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.1, 3.0), target: V(0, 0.45, 0), fov: 34, minDistance: 1.2, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const std = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const darkM = std(0x3a3f46), metalM = std(0xb8bcc2, { metalness: 0.7, roughness: 0.3 });
  const ball = new THREE.SphereGeometry(1, 14, 10);
  const at = (m, o) => { if (o.position) m.position.copy(o.position); if (o.rotation) m.rotation.copy(o.rotation); if (o.scale) m.scale.copy(o.scale); return m; };
  const groups = { fh: new THREE.Group(), tunnel: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));

  // ---- Franck-Hertz tube along x, axis at y = TY
  const FG = groups.fh, TY = 0.5, XC = -0.85, XG = 0.6, XA = 0.9, R = 0.22;
  FG.add(at(new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 0.7), std(0x6a5a4a)), { position: V(0, 0.03, 0) }));
  [-0.9, 0.9].forEach(x => FG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, TY - 0.06, 10), darkM), { position: V(x, 0.06 + (TY - 0.06) / 2 - R / 2, 0) })));
  FG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 2.1, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xcfe6f5, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false, roughness: 0.1 })), { position: V(0, TY, 0), rotation: new THREE.Euler(0, 0, Math.PI / 2) }));
  [-1.05, 1.05].forEach(x => FG.add(at(new THREE.Mesh(new THREE.SphereGeometry(R, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xcfe6f5, transparent: true, opacity: 0.18, depthWrite: false })), { position: V(x, TY, 0), rotation: new THREE.Euler(0, 0, x < 0 ? Math.PI / 2 : -Math.PI / 2) })));
  const cath = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 20), std(0xff8a3a, { emissive: 0xff5a10, emissiveIntensity: 0.9 })); at(cath, { position: V(XC, TY, 0), rotation: new THREE.Euler(0, 0, Math.PI / 2) }); FG.add(cath);
  const gridG = new THREE.Group(); gridG.position.set(XG, TY, 0); FG.add(gridG);
  gridG.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.006, 6, 40), metalM), { rotation: new THREE.Euler(0, Math.PI / 2, 0) }));
  for (let i = -3; i <= 3; i++) gridG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 2 * Math.sqrt(0.17 ** 2 - (i * 0.045) ** 2), 6), metalM), { position: V(0, 0, i * 0.045) }));
  FG.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 32), metalM), { position: V(XA, TY, 0), rotation: new THREE.Euler(0, 0, Math.PI / 2) }));
  for (let i = 0; i < 6; i++) FG.add(at(new THREE.Mesh(ball, std(0xd8dde2, { metalness: 0.95, roughness: 0.1 })), { position: V(-0.4 + i * 0.17, TY - R + 0.02, (i % 2 - 0.5) * 0.08), scale: V(0.018, 0.012, 0.018) }));
  const zoneM = new THREE.MeshBasicMaterial({ color: 0x9b4fd0, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide });
  const zoneMs = Array.from({ length: 6 }, () => { const z = new THREE.Mesh(new THREE.CircleGeometry(0.2, 32), zoneM); z.rotation.y = Math.PI / 2; FG.add(z); return z; });
  const elM = new THREE.MeshBasicMaterial({ color: 0x2f8fff }), els = [];
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(ball, elM); m.scale.setScalar(0.012); FG.add(m); els.push({ m, x: XC + rnd() * (XG - XC), s0: 0, y: (rnd() - 0.5) * 0.24, z: (rnd() - 0.5) * 0.24, back: false, xt: 0 }); }
  els.forEach(e => { e.s0 = (e.x - XC) / (XG - XC); });
  const flashes = Array.from({ length: 24 }, () => { const m = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: 0xc07cff, transparent: true, opacity: 0 })); m.scale.setScalar(0.03); FG.add(m); return { m, life: 0 }; });
  let fi = 0;
  const labC = bench.label(V(XC, TY - 0.28, 0), { offset: V(0, -0.02, 0) }), labGr = bench.label(V(XG, TY - 0.28, 0), { offset: V(0, -0.02, 0) }), labAn = bench.label(V(XA + 0.08, TY - 0.28, 0), { offset: V(0, -0.02, 0) });
  const labZ = bench.label(V(-0.1, TY + 0.3, 0), { offset: V(0, 0.04, 0) });

  // ---- tunnelling: 1 nm = 0.75 units, 1 eV = 0.1 units
  const TG = groups.tunnel, KX = 0.75, KY = 0.1, KP = 0.07;
  TG.add(at(new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.03, 0.9), std(0x7a7f88)), { position: V(0, 0.015, 0) }));
  const wall = new THREE.Mesh(new THREE.BoxGeometry(1, 5 * KY, 0.7), new THREE.MeshStandardMaterial({ color: 0x8a96a8, transparent: true, opacity: 0.55, roughness: 0.4 })); TG.add(wall);
  const eLine = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.006, 0.006), new THREE.MeshBasicMaterial({ color: 0x1a9a4a })); TG.add(eLine);
  const NP = 220, wpos = new Float32Array(NP * 3), wgeo = new THREE.BufferGeometry(); wgeo.setAttribute('position', new THREE.BufferAttribute(wpos, 3));
  const wave = new THREE.Line(wgeo, new THREE.LineBasicMaterial({ color: 0x2f6fae })); TG.add(wave);
  const ppos = new Float32Array(NP * 6), pgeo = new THREE.BufferGeometry(); pgeo.setAttribute('position', new THREE.BufferAttribute(ppos, 3));
  const pidx = []; for (let i = 0; i < NP - 1; i++) pidx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); pgeo.setIndex(pidx);
  const prob = new THREE.Mesh(pgeo, new THREE.MeshBasicMaterial({ color: 0x9b4fd0, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false })); TG.add(prob);
  const dots = Array.from({ length: 30 }, (_, i) => { const m = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: 0x2f8fff })); m.scale.setScalar(0.022); TG.add(m); return { m, d0: i / 30, pass: false }; });
  const labW = bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }), labE = bench.label(V(0, 0, 0), { offset: V(0, 0.03, 0) });
  const labTh = bench.label(V(0, 0, 0), { offset: V(0, 0.08, 0) }), labRe = bench.label(V(0, 0, 0), { offset: V(0, 0.08, 0) });
  let cache = { key: '', b: null }, shotKey = null;

  let lastMode = null, last = performance.now(), ph = 0;
  const views = { fh: [V(0, 1.1, 2.9), V(0, 0.45, 0)], tunnel: [V(0, 1.2, 3.1), V(0, 0.3, 0)] };
  bench.onFrame(() => {
    const st = flat.state, m = st.mode, now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    Object.entries(groups).forEach(([k, g]) => { g.visible = k === m; });
    if (m !== lastMode) { lastMode = m; camera.position.copy(views[m][0]); controls.target.copy(views[m][1]); controls.update(); }
    [labC, labGr, labAn, labZ].forEach(l => l.show(m === 'fh')); [labW, labE, labTh, labRe].forEach(l => l.show(m === 'tunnel'));
    if (m === 'fh') {
      labC.text = T(STR.cath); labGr.text = T(STR.grid); labAn.text = T(STR.anode);
      const nz = zones(st.U), U = st.U, show = !st.hideI;
      zoneMs.forEach((z, i) => { const on = show && i < nz; z.visible = on; if (on) { z.position.set(XC + (XG - XC) * (i + 1) * EX / U, TY, 0); } });
      zoneM.opacity = 0.25 + 0.1 * Math.sin(now / 120);
      labZ.show(show && nz > 0); labZ.text = T(STR.zones).replace('{n}', nz) + ' · ' + T(STR.uv);
      const L = XG - XC;
      els.forEach(e => {
        if (!e.back && e.x < XG) {
          const E = U * ((e.x - XC) / L - e.s0);
          if (show && E >= EX) { e.s0 = (e.x - XC) / L; const f = flashes[fi++ % flashes.length]; f.m.position.set(e.x, TY + e.y, e.z); f.life = 1; }
          e.x += (0.12 + 0.35 * Math.sqrt(Math.max(0, Math.min(EX, E)) / EX)) * dt;
          if (e.x >= XG) { e.Eg = Math.max(0, U * (1 - e.s0)); if (e.Eg < UG) { e.back = true; e.xt = XG + (XA - XG) * e.Eg / UG; } }
        } else if (!e.back) {
          e.x += 0.3 * dt;
          if (e.x >= XA) { e.x = XC; e.s0 = 0; }
        } else {
          e.x += (e.x < e.xt && e.dir !== -1 ? 0.15 : -0.15) * dt;
          if (e.x >= e.xt) e.dir = -1;
          if (e.dir === -1 && e.x <= XG) { e.x = XC; e.s0 = 0; e.back = false; e.dir = 1; }
        }
        e.m.position.set(e.x, TY + e.y, e.z);
      });
      flashes.forEach(f => { f.life = Math.max(0, f.life - dt * 2.5); f.m.material.opacity = 0.8 * f.life; f.m.visible = f.life > 0; });
    } else {
      const key = st.E + ':' + st.a;
      if (cache.key !== key) cache = { key, b: barrier(st.E, st.a) };
      const b = cache.b, x0 = -1.5, x1 = st.a + 1.5, xm = st.a / 2, X = x => (x - xm) * KX;
      wall.scale.set(st.a * KX, 1, 1); wall.position.set(0, 0.03 + 5 * KY / 2, 0);
      const yE = 0.03 + st.E * KY; eLine.position.set(0, yE, 0.36);
      labW.retarget(V(0, 0.03 + 5 * KY, 0)); labW.text = T(STR.bar);
      labE.retarget(V(X(x0) + 0.1, yE, 0.36)); labE.text = 'E = ' + N(st.E, 1) + ' eV';
      ph += dt * 3;
      const vis = !st.hideT; wave.visible = vis; prob.visible = vis;
      if (vis) {
        const rot = cx(Math.cos(ph), -Math.sin(ph));
        for (let i = 0; i < NP; i++) {
          const x = x0 + (x1 - x0) * i / (NP - 1), p = b.psi(x), q = mul(p, rot), P = p.re * p.re + p.im * p.im;
          wpos[3 * i] = X(x); wpos[3 * i + 1] = yE + q.re * 0.08; wpos[3 * i + 2] = 0.36;
          ppos[6 * i] = X(x); ppos[6 * i + 1] = yE; ppos[6 * i + 2] = 0.37; ppos[6 * i + 3] = X(x); ppos[6 * i + 4] = yE + P * KP; ppos[6 * i + 5] = 0.37;
        }
        wgeo.attributes.position.needsUpdate = true; pgeo.attributes.position.needsUpdate = true; wgeo.computeBoundingSphere(); pgeo.computeBoundingSphere();
      }
      const sh = st.shot, active = sh && !st.hideT;
      if (sh && shotKey !== sh) { shotKey = sh; const nPass = (sh.n > 0 ? Math.max(1, Math.round(30 * sh.n / 1000)) : 0); dots.forEach((d, i) => { d.pass = i < nPass; }); }
      dots.forEach(d => {
        d.m.visible = !!active && st.sp < 1;
        if (!d.m.visible) return;
        const p = st.sp * 2.2 - d.d0, xb = X(0) - 0.04;
        let x;
        if (p < 0) x = X(x0) - 0.2 + p * 0.5;
        else { const xs = X(x0) + p * 2.6; x = xs < xb || d.pass ? xs : xb - (xs - xb); }
        d.m.position.set(x, 0.06, -0.25 + (d.d0 * 7 % 1) * 0.1);
      });
      const doneShot = sh && st.sp >= 1 && !st.hideT;
      labTh.show(!!doneShot); labRe.show(!!doneShot);
      if (doneShot) { labTh.retarget(V(X(x1) - 0.3, 0.06, -0.2)); labTh.text = T(STR.thr).replace('{n}', sh.n); labRe.retarget(V(X(x0) + 0.3, 0.06, -0.2)); labRe.text = T(STR.refl).replace('{n}', 1000 - sh.n); }
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.qlab3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
