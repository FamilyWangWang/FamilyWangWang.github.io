/* Mechanik – Strömungen / 流体 / fluid flow (ES module).
   mode 'venturi': horizontal water pipe (radius R₁) with a constriction (area ratio A₂/A₁ = 1, 2/3, 1/2); inflow speed
       v₁ = 0.5 … 1.5 m/s. Continuity v₂ = v₁ · A₁/A₂; Bernoulli p + ½ρv² = const ⇒ Δh = (v₂² − v₁²)/(2g) between the
       standpipes (wide part h₁ = 40 cm, no friction losses). ρ = 1000 kg/m³, g = 9.81 m/s².
   mode 'wing': potential flow around a Joukowski airfoil (thickness ε = 0.1, camber 0 or 0.08) with the Kutta condition:
       circulation Γ = 4π V a sin(α + β); lift coefficient c_A = 2Γ/(V c); lift per m² of wing ½ρ_air v² c_A, ρ_air = 1.2 kg/m³.
       Streamlines by RK4 in the circle plane; surface coloured by the pressure coefficient c_p = 1 − (u/V)².
       Ideal flow: no stall (real wings stall at about 15°).
   apply(cfg) keys: mode, v1, ratio, alpha, speed, camber, hide (true, or 'tempo' = also stop the water particles), reset, locked (any control key)
   seen: 'v:<v1>:<ratio>' · 'w:<alpha>:<speed>:<0|1>'. Registers window.Sims.flow3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  v1: L3('Geschwindigkeit v₁ in m/s', '流速 v₁（m/s）', 'Speed v₁ in m/s'), ratio: L3('Querschnitt A₂/A₁ an der Engstelle', '细管处截面积之比 A₂/A₁', 'Cross-section A₂/A₁ at the constriction'),
  alpha: L3('Anstellwinkel α', '迎角 α', 'Angle of attack α'), speed: L3('Fluggeschwindigkeit in km/h', '飞行速度（km/h）', 'Airspeed in km/h'), camber: L3('gewölbtes Profil', '弯曲翼型', 'Cambered profile'),
  roV: L3('v₂ = v₁ · A₁/A₂ = {v2} m/s · Δp = ½ρ(v₂² − v₁²) = {dp} Pa · Höhenunterschied der Wassersäulen Δh = {dh} cm', 'v₂ = v₁ · A₁/A₂ = {v2} m/s · Δp = ½ρ(v₂² − v₁²) = {dp} Pa · 水柱高度差 Δh = {dh} cm', 'v₂ = v₁ · A₁/A₂ = {v2} m/s · Δp = ½ρ(v₂² − v₁²) = {dp} Pa · difference of the water columns Δh = {dh} cm'),
  roW: L3('Auftriebsbeiwert c_A = {ca} · Auftrieb je m² Flügelfläche: ½ρv²c_A = {L} N (wie {m} kg)', '升力系数 c_A = {ca} · 每平方米机翼面积的升力：½ρv²c_A = {L} N（相当于 {m} kg）', 'Lift coefficient c_A = {ca} · lift per m² of wing: ½ρv²c_A = {L} N (like {m} kg)'),
  pS: L3('statischer Druck p', '静压 p', 'static pressure p'), pD: L3('Staudruck ½ρv²', '动压 ½ρv²', 'dynamic pressure ½ρv²'), pos: L3(['weit', 'eng', 'weit'], ['粗', '细', '粗'], ['wide', 'narrow', 'wide']),
  bern: L3('p + ½ρv² ist überall gleich (Pa, Überdruck)', 'p + ½ρv² 处处相等（Pa，表压）', 'p + ½ρv² is the same everywhere (Pa, gauge)'),
  cpT: L3('Druck am Profil: Unterdruck (−c_p) oben, Überdruck unten', '翼面压强：上方负压（−c_p），下方正压', 'Pressure on the profile: suction (−c_p) above, overpressure below'),
  top: L3('Oberseite', '上表面', 'upper side'), bot: L3('Unterseite', '下表面', 'lower side'), nose: L3('Nase', '前缘', 'nose'), tail: L3('Hinterkante', '后缘', 'trailing edge'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Druck', '压强', 'Pressure')
};
const RHO = 1000, G = 9.81, H1 = 0.40, RHOA = 1.2;
export function venturi(v1, ratio) { const v2 = v1 / ratio, dp = 0.5 * RHO * (v2 * v2 - v1 * v1); return { v2, dp, dh: dp / (RHO * G), h2: H1 - dp / (RHO * G) }; }
/* ---------- Joukowski ---------- */
const C = (re, im = 0) => ({ re, im });
const add = (a, b) => C(a.re + b.re, a.im + b.im), sub = (a, b) => C(a.re - b.re, a.im - b.im), mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const div = (a, b) => { const d = b.re * b.re + b.im * b.im; return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
const expi = t => C(Math.cos(t), Math.sin(t)), abs = a => Math.hypot(a.re, a.im), sqrtc = a => { const r = Math.sqrt(abs(a)), t = Math.atan2(a.im, a.re) / 2; return C(r * Math.cos(t), r * Math.sin(t)); };
export function airfoil(alphaDeg, camber) {
  const ex = 0.1, ey = camber ? 0.08 : 0, mu = C(-ex, ey), a = Math.hypot(1 + ex, ey), beta = Math.atan2(ey, 1 + ex), al = alphaDeg * Math.PI / 180, Vinf = 1;
  const Gam = 4 * Math.PI * Vinf * a * Math.sin(al + beta);
  const dw = z => { const d = sub(z, mu); return add(sub(C(Vinf * Math.cos(al), -Vinf * Math.sin(al)), mul(div(C(Vinf * a * a), mul(d, d)), expi(al))), div(C(0, Gam / (2 * Math.PI)), d)); };
  const map = z => add(z, div(C(1), z)), dmap = z => sub(C(1), div(C(1), mul(z, z)));
  const vel = z => { const q = div(dw(z), dmap(z)); return C(q.re, -q.im); };          // u + i v in the airfoil plane
  // surface
  const surf = []; for (let i = 0; i <= 180; i++) { const th = i / 180 * 2 * Math.PI, z = add(mu, C(a * Math.cos(th), a * Math.sin(th))), p = map(z); let v = abs(vel(z)); if (!isFinite(v) || i === 0 || i === 180) v = NaN; surf.push({ x: p.re, y: p.im, cp: 1 - v * v }); }
  for (let i = 0; i < surf.length; i++) if (isNaN(surf[i].cp)) surf[i].cp = (surf[(i + 1) % surf.length].cp + surf[(i + surf.length - 1) % surf.length].cp) / 2 || 0;
  const xs = surf.map(s => s.x), chord = Math.max(...xs) - Math.min(...xs);
  // rotate so that the oncoming flow is horizontal: display = rot(−α)
  const R = p => ({ x: p.re * Math.cos(-al) - p.im * Math.sin(-al), y: p.re * Math.sin(-al) + p.im * Math.cos(-al) });
  const Rinv = (x, y) => C(x * Math.cos(al) - y * Math.sin(al), x * Math.sin(al) + y * Math.cos(al));
  const lines = [];
  for (let k = -6; k <= 6; k++) {
    const y0 = k * 0.22 + 0.06, zz = Rinv(-3.2, y0), s = sqrtc(sub(mul(zz, zz), C(4)));
    let z = [mul(add(zz, s), C(0.5)), mul(sub(zz, s), C(0.5))].sort((p, q) => abs(sub(q, mu)) - abs(sub(p, mu)))[0];
    const pts = []; const f = z => { const vz = vel(z); return div(vz, dmap(z)); }; const dt = 0.015;
    for (let n = 0; n < 2400; n++) {
      const p = R(map(z)); pts.push([p.x, p.y]); if (p.x > 3.2) break;
      const k1 = f(z), k2 = f(add(z, mul(k1, C(dt / 2)))), k3 = f(add(z, mul(k2, C(dt / 2)))), k4 = f(add(z, mul(k3, C(dt))));
      const st = mul(add(add(k1, mul(k2, C(2))), add(mul(k3, C(2)), k4)), C(dt / 6)); if (!isFinite(st.re) || abs(st) > 0.3) break;
      z = add(z, st); if (abs(sub(z, mu)) < a * 1.0005) break;
    }
    lines.push(pts);
  }
  return { surf: surf.map(s => ({ ...R(C(s.x, s.y)), cp: s.cp, ux: s.x })), lines, ca: 2 * Gam / (Vinf * chord), chord };
}

/* ---------- flat ---------- */
function makeFlat(init) {
  const st = Object.assign({ mode: 'venturi', v1: 1, ratio: 0.5, alpha: 4, speed: 200, camber: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  let wingCache = {}; const wing = () => { const k = st.alpha + '|' + st.camber; return wingCache[k] || (wingCache[k] = airfoil(st.alpha, st.camber)); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.v1 = Controls.slider({ label: () => T(STR.v1), min: 0.5, max: 1.5, step: 0.25, value: st.v1, format: v => N(v, 2), onChange: v => { if (locked('v1')) return; st.v1 = Math.round(v * 4) / 4; update(); } });
    ctl.ratio = Controls.segmented({ label: () => T(STR.ratio), value: st.ratio, options: [[1, '1'], [2 / 3, '2/3'], [0.5, '1/2']].map(([v, l]) => ({ value: v, label: () => l })), onChange: v => { if (locked('ratio')) { ctl.ratio.set(st.ratio); return; } st.ratio = v; update(); } });
    ctl.alpha = Controls.slider({ label: () => T(STR.alpha), min: 0, max: 12, step: 2, value: st.alpha, format: v => N(v, 0) + '°', onChange: v => { if (locked('alpha')) return; st.alpha = Math.round(v / 2) * 2; update(); } });
    ctl.speed = Controls.slider({ label: () => T(STR.speed), min: 100, max: 300, step: 50, value: st.speed, format: v => N(v, 0), onChange: v => { if (locked('speed')) return; st.speed = Math.round(v / 50) * 50; update(); } });
    ctl.camber = Controls.toggle({ label: () => T(STR.camber), value: st.camber, onChange: v => { if (locked('camber')) { ctl.camber.set(st.camber); return; } st.camber = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.v1.el, ctl.ratio.el, ctl.alpha.el, ctl.speed.el, ctl.camber.el, readout);
  }
  function update() {
    const M = st.mode, vis = (k, on) => { ctl[k].el.style.display = on && !locked(k) ? '' : 'none'; };
    vis('v1', M === 'venturi'); vis('ratio', M === 'venturi'); vis('alpha', M === 'wing'); vis('speed', M === 'wing'); vis('camber', M === 'wing');
    ['v1', 'ratio', 'alpha', 'speed', 'camber'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'venturi') {
      const r = venturi(st.v1, st.ratio); see(`v:${st.v1}:${Math.round(st.ratio * 100) / 100}`);
      ro = T(STR.roV).replace('{v2}', N(r.v2, 2)).replace('{dp}', N(r.dp, 0)).replace('{dh}', N(r.dh * 100, 1));
    } else {
      const w = wing(); see(`w:${st.alpha}:${st.speed}:${st.camber ? 1 : 0}`);
      const v = st.speed / 3.6, L = 0.5 * RHOA * v * v * w.ca;
      ro = T(STR.roW).replace('{ca}', N(w.ca, 2)).replace('{L}', N(Math.round(L / 10) * 10, 0)).replace('{m}', N(Math.round(L / 9.81), 0));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg);
    if (st.mode === 'venturi') {
      svg.setAttribute('viewBox', '0 0 340 170');
      const r = venturi(st.v1, st.ratio), tot = RHO * G * H1 + 0.5 * RHO * st.v1 * st.v1, sc = 92 / tot;
      const vals = [[RHO * G * H1, 0.5 * RHO * st.v1 ** 2], [RHO * G * r.h2, 0.5 * RHO * r.v2 ** 2], [RHO * G * H1, 0.5 * RHO * st.v1 ** 2]];
      s.txt(170, 13, T(STR.bern), 9, 'middle', 'var(--muted)', 600);
      vals.forEach(([ps, pd], i) => { const x = 60 + i * 90, y0 = 136;
        if (!(st.hide && i === 1)) s.el('rect', { x, y: y0 - ps * sc, width: 40, height: ps * sc, style: 'fill:#2f6fae' });
        if (!st.hide) { s.el('rect', { x, y: y0 - (ps + pd) * sc, width: 40, height: pd * sc, style: 'fill:#e08a2c' }); s.txt(x + 20, y0 - (ps + pd) * sc - 4, N(Math.round((ps + pd) / 10) * 10, 0), 8.5, 'middle', 'var(--text)', 600); }
        s.txt(x + 20, y0 + 11, T(STR.pos)[i], 9, 'middle', 'var(--muted)', 600); });
      s.el('rect', { x: 205, y: 156, width: 8, height: 8, style: 'fill:#2f6fae' }); s.txt(216, 163, T(STR.pS), 8, 'start', 'var(--muted)', 500);
      s.el('rect', { x: 12, y: 156, width: 8, height: 8, style: 'fill:#e08a2c' }); s.txt(23, 163, T(STR.pD), 8, 'start', 'var(--muted)', 500);
    } else {
      svg.setAttribute('viewBox', '0 0 340 170');
      const w = wing(), xs = w.surf.map(p => p.ux), lo = Math.min(...xs), hi = Math.max(...xs), X = x => 30 + (x - lo) / (hi - lo) * 290, y0 = 100, Y = cp => y0 + cp * 18;
      s.txt(170, 14, T(STR.cpT), 9, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: 30, y1: y0, x2: 320, y2: y0, style: 'stroke:var(--muted)' }); s.txt(26, Y(-3) + 3, '−3', 8, 'end', 'var(--muted)', 500); s.txt(26, Y(1) + 3, '1', 8, 'end', 'var(--muted)', 500); s.txt(26, y0 + 3, '0', 8, 'end', 'var(--muted)', 500);
      s.txt(30, 160, T(STR.nose), 8.5, 'start', 'var(--muted)', 500); s.txt(320, 160, T(STR.tail), 8.5, 'end', 'var(--muted)', 500);
      if (st.hide) return;
      const half = (from, to) => w.surf.slice(from, to).filter(p => isFinite(p.cp) && p.cp > -4).map(p => `${X(p.ux)},${Y(Math.max(-3.4, p.cp))}`).join(' ');
      s.el('polyline', { points: half(1, 90), style: 'fill:none;stroke:#2c63b8;stroke-width:1.6' }); s.el('polyline', { points: half(91, 180), style: 'fill:none;stroke:#c44832;stroke-width:1.6' });
      s.txt(316, 40, T(STR.top), 8.5, 'end', '#2c63b8', 700); s.txt(316, 140, T(STR.bot), 8.5, 'end', '#c44832', 700);
    }
  }
  return {
    get state() { return st; }, wing,
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'v1', 'ratio', 'alpha', 'speed', 'camber'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.still = cfg.hide === 'tempo'; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { venturi: [V(0.15, 0.75, 1.75), V(0, 0.42, 0)], wing: [V(0.45, 1.35, 1.25), V(0, 0.4, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.venturi[0], target: CAM.venturi[1], fov: 34, minDistance: 0.6, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55 });
  const { scene, camera, controls } = bench;
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeaf2, transparent: true, opacity: 0.28, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const waterM = new THREE.MeshStandardMaterial({ color: 0x4f9bd8, transparent: true, opacity: 0.45, roughness: 0.2, depthWrite: false });
  /* venturi */
  const vg = new THREE.Group(); scene.add(vg);
  const PY = 0.22, R1 = 0.09, L = 0.75, US = 1.2;   // 1 m of water column = 1.2 units
  const vdyn = new THREE.Group(); vg.add(vdyn);
  const colM = new THREE.MeshStandardMaterial({ color: 0x2f7fd0, transparent: true, opacity: 0.85, roughness: 0.2 });
  [-0.6, 0.6].forEach(x => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.04, PY - R1, 0.08), new THREE.MeshStandardMaterial({ color: 0x777e86 })); s.position.set(x, (PY - R1) / 2, 0); vg.add(s); });
  const labs = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.05, 0) }));
  let parts = [], rOf = () => R1;
  /* wing */
  const wg = new THREE.Group(); scene.add(wg);
  const WY = 0.45, WS = 0.2, SPAN = 0.7;
  let wdots = [];
  let k0 = '', mode0 = '';
  const cpCol = cp => { const c = new THREE.Color(); if (cp < 0) { const t = Math.min(1, -cp / 1.5); c.setRGB(1 - 0.8 * t, 1 - 0.55 * t, 1); } else c.setRGB(1, 1 - 0.75 * cp, 1 - 0.85 * cp); return c; };
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    vg.visible = M === 'venturi'; wg.visible = M === 'wing'; labs.forEach(l => l.show(M === 'venturi' && !st.hide));
    const k = JSON.stringify([M, st.v1, st.ratio, st.alpha, st.camber, st.hide]);
    if (k === k0) return; k0 = k;
    if (M === 'venturi') {
      vdyn.clear(); parts = [];
      const R2 = R1 * Math.sqrt(st.ratio); rOf = x => { const t = Math.abs(x) < 0.12 ? 1 : Math.abs(x) > 0.3 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * (Math.abs(x) - 0.12) / 0.18); return R1 + (R2 - R1) * t; };
      const prof = []; for (let i = 0; i <= 120; i++) { const x = -L + 2 * L * i / 120; prof.push(new THREE.Vector2(rOf(x), x)); }
      const pipe = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), glassM); pipe.rotation.z = -Math.PI / 2; pipe.position.y = PY; vdyn.add(pipe);
      const wprof = prof.map(p => new THREE.Vector2(p.x * 0.96, p.y)); const water = new THREE.Mesh(new THREE.LatheGeometry(wprof, 40), waterM); water.rotation.z = -Math.PI / 2; water.position.y = PY; vdyn.add(water);
      const r = venturi(st.v1, st.ratio), hs = [H1, r.h2, H1];
      [-0.45, 0, 0.45].forEach((x, i) => {
        const top = PY + 0.62, base = PY + rOf(x) * 0.9;
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, top - base, 16, 1, true), glassM); tube.position.set(x, (top + base) / 2, 0); vdyn.add(tube);
        const hh = st.hide && i === 1 ? 0 : hs[i] * US, col = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, Math.max(0.001, PY + hh - base), 16), colM); col.position.set(x, (PY + hh + base) / 2, 0); col.visible = !(st.hide && i === 1); vdyn.add(col);
        labs[i].retarget(V(x, PY + hs[i] * US, 0)); labs[i].text = `h = ${N(hs[i] * 100, 1)} cm`;
      });
      const pm = new THREE.MeshBasicMaterial({ color: 0x0b3d75 });
      for (let i = 0; i < 70; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 6), pm); vdyn.add(d); parts.push({ d, x: -L + 2 * L * ((i * 0.618) % 1), rr: 0.8 * Math.sqrt((i * 0.377) % 1), th: i * 2.4 }); }
    } else {
      wg.clear(); wdots = [];
      const w = flat.wing();
      // wing body
      const pos = [], col = [], idx = [], n = w.surf.length;
      w.surf.forEach(p => { const c = cpCol(st.hide ? 0 : p.cp); [-1, 1].forEach(sd => { pos.push(p.x * WS, WY + p.y * WS, sd * SPAN / 2); col.push(c.r, c.g, c.b); }); });
      for (let i = 0; i < n - 1; i++) { const a = 2 * i, b = 2 * i + 1, c2 = 2 * i + 2, d = 2 * i + 3; idx.push(a, c2, b, b, c2, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
      wg.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, side: THREE.DoubleSide })));
      const shape = new THREE.Shape(w.surf.map(p => new THREE.Vector2(p.x * WS, p.y * WS)));
      [-1, 1].forEach(sd => { const cap = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshStandardMaterial({ color: 0xb8bec6, side: THREE.DoubleSide })); cap.position.set(0, WY, sd * SPAN / 2); wg.add(cap); });
      // streamlines in three planes
      [-0.25, 0, 0.25].forEach(zp => w.lines.forEach((L1, li) => {
        if (L1.length < 2) return;
        const pts = L1.map(([x, y]) => V(x * WS, WY + y * WS, zp));
        wg.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x3a6fa8, transparent: true, opacity: zp ? 0.25 : 0.6 })));
        if (zp === 0) for (let j = 0; j < 3; j++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: 0x1b4f8a })); wg.add(d); wdots.push({ d, pts, ph: (j / 3 + li * 0.13) % 1 }); }
      }));
    }
  }
  bench.onFrame(() => {
    const st = flat.state, t = performance.now() / 1000;
    if (vg.visible) parts.forEach(p => { const r = rOf(p.x), v = st.still ? 0 : st.v1 * (R1 / r) ** 2; p.x += v * 0.004; if (p.x > L) p.x -= 2 * L; const rr = p.rr * rOf(p.x) * 0.85; p.d.position.set(p.x, PY + rr * Math.cos(p.th), rr * Math.sin(p.th)); });
    if (wg.visible) wdots.forEach(o => { const i = Math.floor((t * 54 + o.ph * (o.pts.length - 1)) % (o.pts.length - 1)); o.d.position.copy(o.pts[i]); });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.flow3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
