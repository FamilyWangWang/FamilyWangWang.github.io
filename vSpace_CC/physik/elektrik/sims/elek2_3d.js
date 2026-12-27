/* Elektrik Sek I (Kl. 7–10): Elektronenfluss, I-U-Kennlinien, Relais, Lautsprecher/Mikrofon.
   mode 'drift': copper wire, cross-section A (segmented 1 / 2.5 mm²), current I 0.5–10 A; drift speed v = I/(n e A), n = 8.5e28 /m³.
   mode 'kenn': bauteil 'widerstand' 20 Ω / 'lampe' I = 0.25·√(U/6) A / 'led' I = (U − 2)/50 A above 2 V; U 0–6 V step 0.5.
   mode 'relais': coil turns N 100–1000, control current I 0–0.5 A; armature pulls in when N·I ≥ 60 A.
   mode 'laut': betrieb 'lautsprecher' (force F = B·I·L, B 1 T, L 5 m, I 0–1 A) or 'mikrofon' (U = B·L·v, v 0–20 mm/s → mV).
   apply(cfg) keys: mode, A, I, bauteil, U, N, iR, betrieb, iL, v, hide, reset, locked
   seen: 'dr:<A>:<I>' · 'ke:<bauteil>:<U>' · 're:<N>:<iR>' · 'la:<iL>' / 'mi:<v>'
   Registers window.Sims.elek2_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const driftMm = (I, A) => I / (8.5e28 * 1.6e-19 * A * 1e-6) * 1000; /* mm/s */
export function kennI(b, U) { if (b === 'widerstand') return U / 20; if (b === 'lampe') return 0.25 * Math.sqrt(U / 6); return U > 2 ? (U - 2) / 50 : 0; }
const STR = {
  A: L3('Querschnitt des Drahts', '导线横截面积', 'Cross-section of the wire'), I: L3('Stromstärke', '电流', 'Current'),
  bauteil: L3('Bauteil', '元件', 'Component'), bauteilO: { widerstand: L3('Widerstand 20 Ω', '电阻 20 Ω', 'resistor 20 Ω'), lampe: L3('Glühlampe', '白炽灯', 'filament lamp'), led: L3('LED', 'LED', 'LED') },
  U: L3('Spannung', '电压', 'Voltage'),
  N: L3('Windungen der Spule', '线圈匝数', 'Turns of the coil'), iR: L3('Strom im Steuerkreis', '控制电路电流', 'Current in the control circuit'),
  betrieb: L3('Betrieb', '用途', 'Use'), betriebO: { lautsprecher: L3('Lautsprecher', '扬声器', 'loudspeaker'), mikrofon: L3('Mikrofon', '麦克风', 'microphone') },
  iL: L3('Strom durch die Schwingspule', '音圈电流', 'Current through the voice coil'), v: L3('Geschwindigkeit der Membran', '振膜速度', 'Speed of the diaphragm'),
  roD: L3('Elektronen driften mit {v} mm/s · für 1 m Draht brauchen sie {t} min', '电子漂移速度 {v} mm/s · 走完 1 m 导线需要 {t} min', 'electrons drift at {v} mm/s · they need {t} min for 1 m of wire'),
  roK: L3('I = {i} mA · R = U : I = {r}', 'I = {i} mA · R = U ÷ I = {r}', 'I = {i} mA · R = U ÷ I = {r}'), kein: L3('kein Strom', '无电流', 'no current'),
  roR: L3('N · I = {ni} A · {z}', 'N · I = {ni} A · {z}', 'N · I = {ni} A · {z}'), an: L3('Anker zieht an – der Motor läuft', '衔铁被吸合——电动机运转', 'armature pulls in – the motor runs'), aus: L3('Anker bleibt offen – der Motor steht', '衔铁未吸合——电动机停着', 'armature stays open – the motor is off'),
  roL: L3('Kraft auf die Spule: F = B · I · L = {f} N', '线圈受力：F = B · I · L = {f} N', 'force on the coil: F = B · I · L = {f} N'),
  roM: L3('induzierte Spannung: U = B · L · v = {u} mV', '感应电压：U = B · L · v = {u} mV', 'induced voltage: U = B · L · v = {u} mV'),
  tD: L3('Wie schnell sind Elektronen im Draht?', '电子在导线中有多快？', 'How fast are electrons in a wire?'), tK: L3('I-U-Kennlinien', 'I-U 特性曲线', 'I-U characteristics'), tR: L3('Das Relais: kleiner Strom schaltet großen', '继电器：小电流控制大电流', 'The relay: a small current switches a large one'), tL: L3('Lautsprecher und Mikrofon', '扬声器与麦克风', 'Loudspeaker and microphone'),
  tech: L3('technische Stromrichtung: + → −', '规定的电流方向：+ → −', 'conventional current: + → −'), elek: L3('Elektronen: − → +', '电子：− → +', 'electrons: − → +'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'drift', A: 1, I: 1, bauteil: 'widerstand', U: 0, N: 100, iR: 0, betrieb: 'lautsprecher', iL: 0, v: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.A = sg('A', [1, 2.5], o => N(o, 1) + ' mm²'); ctl.I = sl('I', 0.5, 10, 0.5, v => N(v, 1) + ' A');
    ctl.bauteil = sg('bauteil', ['widerstand', 'lampe', 'led'], o => T(STR.bauteilO[o])); ctl.U = sl('U', 0, 6, 0.5, v => N(v, 1) + ' V');
    ctl.N = sl('N', 100, 1000, 100, v => N(v, 0)); ctl.iR = sl('iR', 0, 0.5, 0.05, v => N(v, 2) + ' A');
    ctl.betrieb = sg('betrieb', ['lautsprecher', 'mikrofon'], o => T(STR.betriebO[o])); ctl.iL = sl('iL', 0, 1, 0.05, v => N(v, 2) + ' A'); ctl.v = sl('v', 0, 20, 1, v => N(v, 0) + ' mm/s');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ drift: ['A', 'I'], kenn: ['bauteil', 'U'], relais: ['N', 'iR'], laut: ['betrieb', st.betrieb === 'lautsprecher' ? 'iL' : 'v'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'drift') { see(`dr:${st.A}:${st.I}`); const v = driftMm(st.I, st.A); ro = T(STR.roD).replace('{v}', N(v, 3)).replace('{t}', N(1000 / v / 60, 1)); }
    else if (Mo === 'kenn') { see(`ke:${st.bauteil}:${st.U}`); const i = kennI(st.bauteil, st.U); ro = T(STR.roK).replace('{i}', N(i * 1000, 0)).replace('{r}', i > 0 ? N(st.U / i, 1) + ' Ω' : (st.U > 0 ? '∞ (' + T(STR.kein) + ')' : '–')); }
    else if (Mo === 'relais') { see(`re:${st.N}:${st.iR}`); const ni = st.N * st.iR; ro = T(STR.roR).replace('{ni}', N(ni, 0)).replace('{z}', T(ni >= 60 - 1e-9 ? STR.an : STR.aus)); }
    else if (st.betrieb === 'lautsprecher') { see(`la:${st.iL}`); ro = T(STR.roL).replace('{f}', N(5 * st.iL, 2)); }
    else { see(`mi:${st.v}`); ro = T(STR.roM).replace('{u}', N(5 * st.v, 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const axes = (xs, ys, xl, yl) => { line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)'); xs.forEach(([v, x]) => tx(x, 155, v, 7)); ys.forEach(([v, y]) => tx(36, y + 3, v, 7, 'end')); tx(310, 165, xl, 7, 'end'); tx(44, 24, yl, 7, 'start'); };
    const mark = (X, Y) => s.el('circle', { cx: X, cy: Y, r: 3.5, style: 'fill:var(--text)' });
    tx(170, 13, T(STR[{ drift: 'tD', kenn: 'tK', relais: 'tR', laut: 'tL' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'drift') {
      const X = I => 40 + I / 10 * 270, Y = v => 145 - v / 0.8 * 115;
      axes([0, 2, 4, 6, 8, 10].map(I => [N(I, 0), X(I)]), st.hide ? [] : [0, 0.2, 0.4, 0.6, 0.8].map(v => [N(v, 1), Y(v)]), 'A', st.hide ? '' : 'mm/s');
      if (!st.hide) { line(40, Y(1000 / 3600), 310, Y(1000 / 3600), 'stroke:#d0632c;stroke-dasharray:3 2'); tx(306, Y(1000 / 3600) - 3, '1 m/h', 7, 'end', '#d0632c', 600); }
      if (st.hide) { tx(X(st.I), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      [1, 2.5].forEach(A => line(X(0), Y(0), X(10), Y(driftMm(10, A)), `stroke:#2f6fae;stroke-width:${A === st.A ? 2 : 0.8};opacity:${A === st.A ? 1 : 0.4}`));
      mark(X(st.I), Y(driftMm(st.I, st.A)));
    } else if (Mo === 'kenn') {
      const X = U => 40 + U / 6 * 270, Y = i => 145 - i / 0.3 * 115;
      axes([0, 1, 2, 3, 4, 5, 6].map(U => [N(U, 0), X(U)]), [0, 0.1, 0.2, 0.3].map(i => [N(i * 1000, 0), Y(i)]), 'V', 'mA');
      if (st.hide) { tx(X(st.U), 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      const col = { widerstand: '#2f6fae', lampe: '#d0632c', led: '#3f9a3c' };
      ['widerstand', 'lampe', 'led'].forEach(b => { let d = ''; for (let U = 0; U <= 6.001; U += 0.05) d += (U ? 'L' : 'M') + X(U) + ',' + Y(Math.min(0.3, kennI(b, U))); s.el('path', { d, style: `fill:none;stroke:${col[b]};stroke-width:${b === st.bauteil ? 2 : 0.8};opacity:${b === st.bauteil ? 1 : 0.4}` }); });
      mark(X(st.U), Y(Math.min(0.3, kennI(st.bauteil, st.U))));
    } else if (Mo === 'relais') {
      const X = n => 40 + n / 1000 * 270, Y = i => 145 - i / 0.5 * 115;
      axes([0, 200, 400, 600, 800, 1000].map(n => [N(n, 0), X(n)]), [0, 0.1, 0.2, 0.3, 0.4, 0.5].map(i => [N(i, 1), Y(i)]), 'N', 'A');
      let d = ''; for (let n = 120; n <= 1000; n += 10) d += (n === 120 ? 'M' : 'L') + X(n) + ',' + Y(60 / n); s.el('path', { d, style: 'fill:none;stroke:#d0632c;stroke-width:1.5;stroke-dasharray:4 2' }); tx(X(1000) - 2, Y(0.06) - 5, 'N · I = 60 A', 7, 'end', '#d0632c', 600);
      if (st.hide) { tx(170, 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      mark(X(st.N), Y(st.iR));
    } else {
      const lsp = st.betrieb === 'lautsprecher';
      const X = x => 40 + x * 270, Y = y => 145 - y / (lsp ? 5 : 100) * 115;
      axes([0, 0.25, 0.5, 0.75, 1].map(x => [lsp ? N(x, 2) : N(x * 20, 0), X(x)]), (lsp ? [0, 1, 2, 3, 4, 5] : [0, 25, 50, 75, 100]).map(y => [N(y, 0), Y(y)]), lsp ? 'A' : 'mm/s', lsp ? 'N' : 'mV');
      if (st.hide) { tx(170, 80, '?', 16, 'middle', 'var(--text)', 700); return; }
      line(X(0), Y(0), X(1), Y(lsp ? 5 : 100), 'stroke:#2f6fae;stroke-width:1.8');
      mark(lsp ? X(st.iL) : X(st.v / 20), lsp ? Y(5 * st.iL) : Y(5 * st.v));
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'A', 'I', 'bauteil', 'U', 'N', 'iR', 'betrieb', 'iL', 'v'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { drift: [V3(0.06, 0.14, 0.26), V3(0, 0.03, 0)], kenn: [V3(0.16, 0.18, 0.3), V3(0, 0.03, 0)], relais: [V3(0.16, 0.16, 0.3), V3(0, 0.04, 0)], laut: [V3(0.2, 0.12, 0.22), V3(0, 0.05, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.drift[0], target: CAM.drift[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 4 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const Cu = mat(0xc8743a, { metalness: 0.7, roughness: 0.35 });
  const wire = (a, b, r = 0.0025, m = Cu) => { const d = b.clone().sub(a), o = add(new THREE.CylinderGeometry(r, r, d.length(), 10), m); o.position.copy(a.clone().add(b).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return o; };
  const arrow = (pos, dir, color) => { const o = add(new THREE.ConeGeometry(0.006, 0.014, 12), mat(color)); o.position.copy(pos); o.quaternion.setFromUnitVectors(V3(0, 1, 0), dir.clone().normalize()); };
  let mode0 = '', k0 = '', t0 = 0;
  const electrons = [];
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.A, st.I, st.bauteil, st.U, st.N, st.iR, st.betrieb, st.iL, st.v, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); electrons.length = 0;
    if (Mo === 'drift') {
      const r = st.A === 1 ? 0.012 : 0.019;
      const tube = add(new THREE.CylinderGeometry(r, r, 0.26, 28, 1, true), mat(0xc8743a, { transparent: true, opacity: 0.25, side: THREE.DoubleSide })); tube.rotation.z = Math.PI / 2; tube.position.y = 0.03;
      for (let i = 0; i < 40; i++) { const x = -0.12 + (i % 20) * 0.0125, a = i * 2.39, rr = r * 0.7 * ((i * 37) % 10) / 10; add(new THREE.SphereGeometry(0.0032, 10, 8), mat(0xd0a060), x, 0.03 + Math.sin(a) * rr, Math.cos(a) * rr); }
      for (let i = 0; i < 30; i++) { const e = add(new THREE.SphereGeometry(0.0018, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2f6fff }), 0, 0, 0); e.userData = { x0: -0.13 + (i * 0.0087) % 0.26, a: i * 1.7, rr: r * 0.85 * ((i * 53) % 10) / 10 }; electrons.push(e); }
      arrow(V3(0.09, 0.03 + r + 0.012, 0), V3(1, 0, 0), 0xd0632c); label(0, V3(0.09, 0.03 + r + 0.022, 0), T(STR.tech));
      arrow(V3(-0.09, 0.03 - r - 0.012, 0), V3(-1, 0, 0), 0x2f6fff); label(1, V3(-0.09, 0.03 - r - 0.03, 0), T(STR.elek));
      if (!st.hide) label(2, V3(0, 0.08, 0), N(driftMm(st.I, st.A), 3) + ' mm/s');
    } else if (Mo === 'kenn') {
      add(new THREE.BoxGeometry(0.05, 0.03, 0.03), mat(0x30343a), -0.09, 0.015, 0); label(0, V3(-0.09, 0.04, 0), N(st.U, 1) + ' V');
      const i = kennI(st.bauteil, st.U);
      if (st.bauteil === 'widerstand') { const o = add(new THREE.CylinderGeometry(0.008, 0.008, 0.04, 16), mat(0xd8c8a0), 0.05, 0.015, 0); o.rotation.z = Math.PI / 2; [-0.01, 0, 0.01].forEach((dx, j) => { const b = add(new THREE.CylinderGeometry(0.0085, 0.0085, 0.003, 16), mat([0xd03030, 0x000000, 0x000000][j]), 0.05 + dx, 0.015, 0); b.rotation.z = Math.PI / 2; }); }
      else if (st.bauteil === 'lampe') { add(new THREE.SphereGeometry(0.016, 20, 14), new THREE.MeshStandardMaterial({ color: 0xfff4d0, emissive: 0xffc040, emissiveIntensity: st.hide ? 0 : Math.min(2, i / 0.25 * 1.6), transparent: true, opacity: 0.85 }), 0.05, 0.03, 0); add(new THREE.CylinderGeometry(0.008, 0.008, 0.014, 14), mat(0x9a9ea4, { metalness: 0.7 }), 0.05, 0.01, 0); }
      else { add(new THREE.CylinderGeometry(0.006, 0.006, 0.012, 16), new THREE.MeshStandardMaterial({ color: 0xd04040, emissive: 0xff2020, emissiveIntensity: st.hide ? 0 : Math.min(2, i / 0.02), transparent: true, opacity: 0.85 }), 0.05, 0.02, 0); add(new THREE.SphereGeometry(0.006, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xd04040, emissive: 0xff2020, emissiveIntensity: st.hide ? 0 : Math.min(2, i / 0.02), transparent: true, opacity: 0.85 }), 0.05, 0.026, 0); }
      wire(V3(-0.065, 0.02, 0), V3(0.04, 0.015, 0), 0.0015); wire(V3(-0.065, 0.01, 0.01), V3(0.06, 0.005, 0.01), 0.0015);
      if (!st.hide) label(1, V3(0.05, 0.06, 0), N(i * 1000, 0) + ' mA');
    } else if (Mo === 'relais') {
      const on = st.N * st.iR >= 60 - 1e-9;
      const coil = add(new THREE.CylinderGeometry(0.014, 0.014, 0.04, 20), mat(0xb8743a, { metalness: 0.4 }), -0.04, 0.02, 0); void coil;
      add(new THREE.CylinderGeometry(0.006, 0.006, 0.046, 12), mat(0x808488, { metalness: 0.8 }), -0.04, 0.023, 0);
      const arm = add(new THREE.BoxGeometry(0.05, 0.003, 0.01), mat(0x808488, { metalness: 0.8 }), -0.025, 0.05, 0); arm.rotation.z = st.hide || !on ? 0.2 : 0; arm.position.y = st.hide || !on ? 0.054 : 0.048;
      add(new THREE.BoxGeometry(0.006, 0.006, 0.006), mat(0xd0b060, { metalness: 0.8 }), 0.0, 0.044, 0);
      const mot = add(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 24), mat(0x4a5058, { metalness: 0.5 }), 0.08, 0.02, 0); mot.rotation.x = Math.PI / 2;
      const fan = add(new THREE.BoxGeometry(0.05, 0.008, 0.002), mat(0xd0d4d8), 0.08, 0.02, 0.024); fan.rotation.z = (st.hide || !on) ? 0 : 0.8;
      label(0, V3(-0.04, 0.075, 0), N(st.N, 0) + ' · ' + N(st.iR, 2) + ' A');
      if (!st.hide) label(1, V3(0.08, 0.055, 0), T(on ? L3('EIN', '开', 'ON') : L3('AUS', '关', 'OFF')));
    } else {
      const cone = add(new THREE.CylinderGeometry(0.05, 0.015, 0.04, 32, 1, true), mat(0x2a2a2e, { side: THREE.DoubleSide }), 0, 0.06, 0); cone.rotation.z = Math.PI / 2;
      const amp = st.hide ? 0 : st.betrieb === 'lautsprecher' ? st.iL * 0.006 : st.v / 20 * 0.006; cone.position.x = amp;
      add(new THREE.CylinderGeometry(0.02, 0.02, 0.02, 24), mat(0x707478, { metalness: 0.8 }), -0.03, 0.06, 0).rotation.z = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.0155, 0.0155, 0.012, 20), mat(0xc8743a, { metalness: 0.6 }), -0.018 + amp, 0.06, 0).rotation.z = Math.PI / 2;
      label(0, V3(-0.03, 0.09, 0), T(STR.betriebO[st.betrieb]));
      if (!st.hide) label(1, V3(0.03, 0.12, 0), st.betrieb === 'lautsprecher' ? N(5 * st.iL, 2) + ' N' : N(5 * st.v, 0) + ' mV');
    }
  }
  bench.onFrame && bench.onFrame(dt => {
    if (!electrons.length) return; const st = flat.state; t0 += dt;
    const sp = st.hide ? 0 : driftMm(st.I, st.A) * 0.004;
    electrons.forEach(e => { const u = e.userData; let x = u.x0 - t0 * sp; x = ((x + 0.13) % 0.26 + 0.26) % 0.26 - 0.13; e.position.set(x, 0.03 + Math.sin(u.a + t0 * 3) * u.rr, Math.cos(u.a + t0 * 3) * u.rr); });
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.elek2_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
