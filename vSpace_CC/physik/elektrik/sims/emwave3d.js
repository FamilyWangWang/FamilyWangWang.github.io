/* Elektrik – elektromagnetische Welle und Drehstrom (ES module). Not to scale; motion slowed down.
   mode 'wave': plane wave travelling in +z. E = (Ax·cos(kz − ωt), Ay·cos(kz − ωt + Δφ), 0), B = ẑ × E / c (drawn with the
       same length). Ax, Ay = 0 … 1, Δφ = 0 … 180°. Linear if Ax = 0, Ay = 0, Δφ = 0° or 180°; circular if Ax = Ay and
       Δφ = 90°; elliptical otherwise. Linear angle from the x axis: atan2(±Ay, Ax).
   mode 'three': three coils at 0°, 120°, 240° around the centre, currents I_k = cos(φ − k·120°) (k = 0, 1, 2), each coil
       gives a field B₀·I_k along its axis. Sum: 1.5·B₀ rotating with the phase φ (anticlockwise seen from above).
       'swap' exchanges the currents of coils 2 and 3 → the field turns the other way. coils: 1 (only coil 1) or 3.
       Phase–phase voltage √3 · 230 V ≈ 400 V; 50 Hz → 3000 turns per minute.
   apply(cfg) keys: mode, Ax, Ay, dp, ph, swap, coils, hide, reset, locked
   seen: 'pol:lin:<angle>' / 'pol:circ' / 'pol:ell' · 'ph:<φ>' (3 coils, no swap) · 'sw:<φ>' (swap) · 'one:<φ>' (1 coil).
   Registers window.Sims.emwave3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const R = Math.PI / 180;
const STR = {
  Ax: L3('Amplitude in x-Richtung', 'x 方向的振幅', 'Amplitude in the x direction'), Ay: L3('Amplitude in y-Richtung', 'y 方向的振幅', 'Amplitude in the y direction'),
  dp: L3('Phasenverschiebung Δφ zwischen x und y', 'x 与 y 之间的相位差 Δφ', 'Phase shift Δφ between x and y'),
  ph: L3('Phase φ = ωt', '相位 φ = ωt', 'Phase φ = ωt'), swap: L3('Anschlüsse 2 und 3 vertauschen', '交换第 2 和第 3 相的接线', 'Swap connections 2 and 3'),
  coils: L3('Spulen', '线圈', 'Coils'), cO: { 1: L3('nur Spule 1', '只有线圈 1', 'coil 1 only'), 3: L3('alle drei', '全部三个', 'all three') },
  roW: L3('{p} · c = λ · f = 3 · 10⁸ m/s', '{p} · c = λ · f = 3 · 10⁸ m/s', '{p} · c = λ · f = 3 · 10⁸ m/s'),
  lin: L3('linear polarisiert, Schwingungsrichtung {a}° gegen die x-Achse', '线偏振，振动方向与 x 轴成 {a}°', 'linearly polarised, direction {a}° from the x axis'),
  circ: L3('zirkular polarisiert', '圆偏振', 'circularly polarised'), ell: L3('elliptisch polarisiert', '椭圆偏振', 'elliptically polarised'), zero: L3('keine Welle', '没有波', 'no wave'),
  roT: L3('φ = {p}° · Gesamtfeld {B} B₀ in Richtung {d}°', 'φ = {p}° · 合磁场 {B} B₀，方向 {d}°', 'φ = {p}° · total field {B} B₀ in direction {d}°'),
  coil: L3('Spule', '线圈', 'coil'), dir: L3('Ausbreitungsrichtung', '传播方向', 'direction of travel'),
  tW: L3('Spitze von E, auf die x-y-Ebene geschaut (Welle kommt auf dich zu)', '迎着波看：E 矢量末端在 x-y 平面上的轨迹', 'Tip of E seen in the x–y plane (wave coming towards you)'),
  tT: L3('Ströme in den drei Spulen', '三个线圈中的电流', 'Currents in the three coils'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen · Bewegung verlangsamt', '拖动：旋转视角 · 滚轮：缩放 · 运动已放慢', 'Drag: rotate · scroll: zoom · motion slowed down'),
  schem: L3('Diagramm', '图表', 'Diagram')
};
const COL = [0xc0392b, 0x2e8a4e, 0x2f6fae], CSS = ['#c0392b', '#2e8a4e', '#2f6fae'];
export function polType(Ax, Ay, dp) {
  if (Ax === 0 && Ay === 0) return { t: 'zero' };
  if (Ax === 0) return { t: 'lin', a: 90 }; if (Ay === 0) return { t: 'lin', a: 0 };
  if (dp === 0) return { t: 'lin', a: Math.round(Math.atan2(Ay, Ax) / R) };
  if (dp === 180) return { t: 'lin', a: Math.round(180 - Math.atan2(Ay, Ax) / R) };
  if (dp === 90 && Ax === Ay) return { t: 'circ' };
  return { t: 'ell' };
}
export const coilAng = k => k * 120;
export const coilI = (k, ph, swap) => Math.cos((ph - (swap ? [0, 2, 1][k] : k) * 120) * R);
export function bSum(ph, swap, coils) {
  let x = 0, y = 0; for (let k = 0; k < (coils === 1 ? 1 : 3); k++) { const i = coilI(k, ph, swap), a = coilAng(k) * R; x += i * Math.cos(a); y += i * Math.sin(a); }
  let d = Math.atan2(y, x) / R; if (d < 0) d += 360; return { x, y, m: Math.hypot(x, y), d };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'wave', Ax: 1, Ay: 0, dp: 0, ph: 0, swap: false, coils: 3, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    ctl.Ax = Controls.slider({ label: () => T(STR.Ax), min: 0, max: 1, step: 0.25, value: st.Ax, format: v => N(v, 2), onChange: guard('Ax', v => { st.Ax = Math.round(v * 4) / 4; }) });
    ctl.Ay = Controls.slider({ label: () => T(STR.Ay), min: 0, max: 1, step: 0.25, value: st.Ay, format: v => N(v, 2), onChange: guard('Ay', v => { st.Ay = Math.round(v * 4) / 4; }) });
    ctl.dp = Controls.slider({ label: () => T(STR.dp), min: 0, max: 180, step: 15, value: st.dp, format: v => N(v, 0) + '°', onChange: guard('dp', v => { st.dp = Math.round(v / 15) * 15; }) });
    ctl.ph = Controls.slider({ label: () => T(STR.ph), min: 0, max: 360, step: 15, value: st.ph, format: v => N(v, 0) + '°', onChange: guard('ph', v => { st.ph = Math.round(v / 15) * 15; }) });
    ctl.coils = Controls.segmented({ label: () => T(STR.coils), value: st.coils, options: [1, 3].map(v => ({ value: v, label: () => T(STR.cO[v]) })), onChange: guard('coils', v => { st.coils = +v; }) });
    ctl.swap = Controls.toggle({ label: () => T(STR.swap), value: st.swap, onChange: guard('swap', v => { st.swap = v; }) });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const VIS = { wave: ['Ax', 'Ay', 'dp'], three: ['ph', 'coils', 'swap'] };
  function update() {
    const M = st.mode;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS[M].includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'wave') {
      const p = polType(st.Ax, st.Ay, st.dp); if (p.t !== 'zero') see(p.t === 'lin' ? 'pol:lin:' + p.a : 'pol:' + p.t);
      ro = T(STR.roW).replace('{p}', p.t === 'lin' ? T(STR.lin).replace('{a}', p.a) : T(STR[p.t]));
    } else {
      const b = bSum(st.ph, st.swap, st.coils); see((st.coils === 1 ? 'one:' : st.swap ? 'sw:' : 'ph:') + st.ph);
      ro = T(STR.roT).replace('{p}', st.ph).replace('{B}', N(b.m, 2)).replace('{d}', b.m < 1e-6 ? '–' : N(b.d, 0));
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const M = st.mode;
    if (M === 'wave') {
      s.txt(170, 13, T(STR.tW), 9.5, 'middle', 'var(--muted)', 600);
      const cx = 170, cy = 92, K = 58;
      s.el('line', { x1: cx - 70, y1: cy, x2: cx + 70, y2: cy, style: 'stroke:var(--muted)' }); s.el('line', { x1: cx, y1: cy + 70, x2: cx, y2: cy - 62, style: 'stroke:var(--muted)' });
      s.txt(cx + 74, cy + 3, 'x', 9, 'start', 'var(--muted)', 700); s.txt(cx + 6, cy - 56, 'y', 9, 'start', 'var(--muted)', 700);
      if (st.hide) return;
      let d = ''; for (let i = 0; i <= 120; i++) { const a = i / 120 * 2 * Math.PI; d += (i ? 'L' : 'M') + (cx + K * st.Ax * Math.cos(a)).toFixed(1) + ',' + (cy - K * st.Ay * Math.cos(a + st.dp * R)).toFixed(1); }
      s.el('path', { d, style: 'fill:none;stroke:#c0392b;stroke-width:2' });
    } else {
      s.txt(170, 13, T(STR.tT), 9.5, 'middle', 'var(--muted)', 600);
      const X = p => 30 + p / 360 * 290, Y = v => 88 - v * 52; s.el('line', { x1: 30, y1: 88, x2: 320, y2: 88, style: 'stroke:var(--muted)' });
      [0, 90, 180, 270, 360].forEach(p => s.txt(X(p), 158, p + '°', 8, 'middle', 'var(--muted)', 500));
      for (let k = 0; k < (st.coils === 1 ? 1 : 3); k++) { let d = ''; for (let p = 0; p <= 360; p += 4) d += (p ? 'L' : 'M') + X(p).toFixed(1) + ',' + Y(coilI(k, p, st.swap)).toFixed(1); s.el('path', { d, style: `fill:none;stroke:${CSS[k]};stroke-width:1.6` }); s.txt(X((st.swap ? [0, 2, 1][k] : k) * 120) + 2, Y(1) - 4, (k + 1) + '', 8.5, 'start', CSS[k], 700); }
      if (st.hide) return;
      s.el('line', { x1: X(st.ph), y1: 26, x2: X(st.ph), y2: 150, style: 'stroke:var(--text);stroke-dasharray:3 2' });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'Ax', 'Ay', 'dp', 'ph', 'swap', 'coils'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { wave: [V(0.75, 1.3, 3.25), V(0.3, 0.4, 0)], three: [V(0.0, 1.75, 1.45), V(0, 0.3, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.wave[0], target: CAM.wave[1], fov: 34, minDistance: 0.4, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene, camera, controls } = bench;
  const G = { wave: new THREE.Group(), three: new THREE.Group() }; Object.values(G).forEach(g => scene.add(g));
  /* wave: axis along scene x (= wave z), E in scene (−z, y) */
  const WY = 0.5, WL = 2.4, NA = 40, AMP = 0.32, LAM = 0.8;
  const axisL = new THREE.ArrowHelper(V(1, 0, 0), V(-WL / 2, WY, 0), WL + 0.15, 0x555b66, 0.08, 0.05); G.wave.add(axisL);
  const eArr = [], bArr = []; for (let i = 0; i < NA; i++) { const a = new THREE.ArrowHelper(V(0, 1, 0), V(0, 0, 0), 0.1, 0xc0392b, 0.03, 0.02); const b = new THREE.ArrowHelper(V(0, 0, 1), V(0, 0, 0), 0.1, 0x2f6fae, 0.03, 0.02); G.wave.add(a, b); eArr.push(a); bArr.push(b); }
  const eTip = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xc0392b })); const bTip = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x2f6fae })); G.wave.add(eTip, bTip);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.85), new THREE.MeshStandardMaterial({ color: 0x20262f, side: THREE.DoubleSide })); screen.rotation.y = Math.PI / 2; screen.position.set(WL / 2 + 0.25, WY, 0); G.wave.add(screen);
  const ell = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xff8a7a })); G.wave.add(ell);
  const lE = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }), lB = bench.label(V(0, 0, 0), { offset: V(0, 0.06, 0) }), lDir = bench.label(V(WL / 2 + 0.05, WY, 0), { offset: V(0, -0.1, 0) });
  // scene mapping: wave x → scene −z, wave y → scene y, wave z → scene x
  const S = (ex, ey, z) => V(z, WY + ey, -ex);
  /* three */
  const CY = 0.3, CR = 0.55, coils = [], bArrK = [];
  for (let k = 0; k < 3; k++) { const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.26, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide }));
    body.rotation.z = Math.PI / 2; g.add(body); const core = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 16), new THREE.MeshStandardMaterial({ color: 0x6b7280 })); core.rotation.z = Math.PI / 2; g.add(core);
    G.three.add(g); coils.push(g); const a = new THREE.ArrowHelper(V(1, 0, 0), V(0, CY, 0), 0.2, COL[k], 0.06, 0.04); G.three.add(a); bArrK.push(a); }
  const bTot = new THREE.ArrowHelper(V(1, 0, 0), V(0, CY, 0), 0.4, 0x222222, 0.08, 0.06); G.three.add(bTot);
  const rotor = new THREE.Group(); const nH = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: 0xc0392b })); nH.position.x = 0.08; const sH = nH.clone(); sH.material = new THREE.MeshStandardMaterial({ color: 0x2f6fae }); sH.position.x = -0.08; rotor.add(nH, sH); rotor.position.y = CY + 0.12; G.three.add(rotor);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.03, 64), new THREE.MeshStandardMaterial({ color: 0x8a8f99 })); base.position.y = 0.015; G.three.add(base);
  const lCoil = [0, 1, 2].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0.2, 0) }));
  const dirOf = deg => V(Math.cos(deg * R), 0, -Math.sin(deg * R));
  let mode0 = '', k0 = '', tt = 0;
  function sync() {
    const st = flat.state, M = st.mode;
    if (M !== mode0) { mode0 = M; camera.position.copy(CAM[M][0]); controls.target.copy(CAM[M][1]); controls.update(); }
    Object.keys(G).forEach(k => { G[k].visible = k === M; });
    lE.show(M === 'wave' && !st.hide); lB.show(M === 'wave' && !st.hide); lDir.show(M === 'wave'); lCoil.forEach((l, k) => l.show(M === 'three' && (st.coils === 3 || k === 0)));
    const key = JSON.stringify([M, st.Ax, st.Ay, st.dp, st.ph, st.swap, st.coils, st.hide, I18N.lang]); if (key === k0) return; k0 = key;
    if (M === 'three') {
      for (let k = 0; k < 3; k++) { const d = dirOf(coilAng(k)), on = st.coils === 3 || k === 0; coils[k].position.copy(d.clone().multiplyScalar(CR)).setY(CY); coils[k].rotation.y = coilAng(k) * R; coils[k].visible = on;
        const i = coilI(k, st.ph, st.swap); bArrK[k].visible = on && !st.hide && Math.abs(i) > 0.02; if (bArrK[k].visible) { bArrK[k].setDirection(d.clone().multiplyScalar(Math.sign(i))); bArrK[k].setLength(0.3 * Math.abs(i), 0.06, 0.04); }
        lCoil[k].retarget(coils[k].position); lCoil[k].text = T(STR.coil) + ' ' + (k + 1); lCoil[k].el && (lCoil[k].el.style.color = CSS[k]); }
      const b = bSum(st.ph, st.swap, st.coils); bTot.visible = !st.hide && b.m > 0.02; if (bTot.visible) { bTot.setDirection(V(b.x, 0, -b.y).normalize()); bTot.setLength(0.3 * b.m, 0.08, 0.06); }
      rotor.rotation.y = b.m > 0.02 ? b.d * R : rotor.rotation.y; rotor.visible = !st.hide;
    } else { lDir.text = T(STR.dir); }
  }
  bench.onFrame(dt => {
    const st = flat.state; if (st.mode !== 'wave' || !G.wave.visible) return; tt += Math.min(dt || 0.016, 0.05);
    const w = 2 * Math.PI * 0.35, pe = [], pb = [];
    for (let i = 0; i < NA; i++) { const z = -WL / 2 + (i + 0.5) / NA * WL, ph = 2 * Math.PI * z / LAM - w * tt, ex = st.Ax * Math.cos(ph), ey = st.Ay * Math.cos(ph + st.dp * R);
      const o = V(z, WY, 0), e = S(ex * AMP, ey * AMP, z).sub(o), b = S(-ey * AMP, ex * AMP, z).sub(o), le = e.length();
      eArr[i].position.copy(o); bArr[i].position.copy(o); eArr[i].visible = !st.hide && le > 0.01; bArr[i].visible = eArr[i].visible;
      if (eArr[i].visible) { eArr[i].setDirection(e.clone().normalize()); eArr[i].setLength(le, Math.min(0.04, le * 0.4), 0.025); bArr[i].setDirection(b.clone().normalize()); bArr[i].setLength(le, Math.min(0.04, le * 0.4), 0.025); }
      pe.push(o.clone().add(e)); pb.push(o.clone().add(b)); }
    eTip.geometry.setFromPoints(pe); bTip.geometry.setFromPoints(pb); eTip.visible = bTip.visible = !st.hide;
    const pts = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * 2 * Math.PI; pts.push(S(st.Ax * AMP * Math.cos(a), st.Ay * AMP * Math.cos(a + st.dp * R), WL / 2 + 0.24)); } ell.geometry.setFromPoints(pts); ell.visible = !st.hide;
    const k = Math.round(NA * 0.3); lE.retarget(pe[k]); lE.text = 'E'; lB.retarget(pb[Math.round(NA * 0.55)]); lB.text = 'B';
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.emwave3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
