/* Elektrochemie – Elektrolyse / 电解 / electrolysis (ES module).
   Zinc iodide solution ZnI₂ with two graphite electrodes on a power supply (0…3 V). Above the decomposition voltage
   (model: 1.3 V = E⁰(I₂/I⁻) − E⁰(Zn/Zn²⁺) = 0.54 − (−0.76) V) a current flows: zinc is deposited at the negative pole
   (cathode, reduction Zn²⁺ + 2 e⁻ → Zn), brown iodine forms at the positive pole (anode, oxidation 2 I⁻ → I₂ + 2 e⁻).
   Below it only a tiny residual current flows. Model current: I = 0.4 mA/V · U below 1.3 V, then + 45 mA/V · (U − 1.3 V).
   The amount of products q (0…1) grows with the current. Mode 'volt' replaces the power supply by a voltmeter: once
   products are there, the cell itself delivers about 1.3 V (zinc–iodine cell) – the principle of a rechargeable battery.
   The schematic is the I–U diagram with the points measured so far (and the model curve when showCurve).
   apply(cfg) keys: U, mode ('supply' | 'volt'), q, reset (clears seen and the measured points), showCurve, hideEq,
                    locked (any of 'U', 'mode', 'fresh')
   seen: 'q' once products are visible, 'volt:<on|off>'
   Registers window.Sims.elyse3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const UZ = 1.3;
/** model current in mA at voltage U (V) */
export const current = U => U <= UZ ? 0.4 * U : 0.4 * UZ + 45 * (U - UZ);
const fmt = (x, d) => I18N.num ? I18N.num(x, d) : x.toFixed(d);
const STR = {
  U: L3('Spannung am Netzgerät', '电源电压', 'Voltage of the power supply'),
  mode: L3('Angeschlossen', '接入', 'Connected'),
  supply: L3('Netzgerät', '电源', 'Power supply'),
  volt: L3('Messgerät statt Netzgerät', '用电压表代替电源', 'Voltmeter instead of supply'),
  fresh: L3('Frische Lösung', '换新溶液', 'Fresh solution'),
  ro: L3('U = {u} V · I = {i} mA', 'U = {u} V · I = {i} mA', 'U = {u} V · I = {i} mA'),
  roLow: L3(' · Fast kein Strom – an den Elektroden ist nichts zu sehen.', '· 几乎没有电流——电极上看不到任何变化。', ' · Hardly any current – nothing can be seen at the electrodes.'),
  roHigh: L3(' · Strom fließt: Am Minuspol wachsen graue Kristalle, am Pluspol wird die Lösung braun.', '· 有电流通过：负极上长出灰色晶体，正极附近的溶液变成棕色。', ' · Current flows: grey crystals grow at the negative pole, the solution turns brown at the positive pole.'),
  roV: L3('Ohne Netzgerät: Das Messgerät zeigt U = {u} V.', '不接电源：电压表显示 U = {u} V。', 'Without the power supply: the voltmeter shows U = {u} V.'),
  roV1: L3(' Die Elektroden mit Zink und Iod liefern selbst eine Spannung.', '带有锌和碘的电极自己产生了电压。', ' The electrodes with zinc and iodine deliver a voltage themselves.'),
  roV0: L3(' Saubere Elektroden in gleicher Lösung liefern keine Spannung.', '干净的电极放在同一种溶液中不产生电压。', ' Clean electrodes in the same solution deliver no voltage.'),
  cath: L3('Minuspol · Kathode', '负极 · 阴极', 'negative pole · cathode'),
  an: L3('Pluspol · Anode', '正极 · 阳极', 'positive pole · anode'),
  red: L3('Reduktion', '还原', 'reduction'),
  ox: L3('Oxidation', '氧化', 'oxidation'),
  axU: L3('U in V', 'U（V）', 'U in V'),
  axI: L3('I in mA', 'I（mA）', 'I in mA'),
  sol: L3('Zinkiodid-Lösung ZnI₂', '碘化锌溶液 ZnI₂', 'zinc iodide solution ZnI₂'),
  view: L3('Ziehen: drehen · hellgrau: Zn²⁺-Ionen, violett: I⁻-Ionen · Elektroden aus Graphit', '拖动：旋转 · 浅灰色：Zn²⁺ 离子，紫色：I⁻ 离子 · 电极由石墨制成', 'Drag: rotate · light grey: Zn²⁺ ions, violet: I⁻ ions · graphite electrodes'),
  schem: L3('Strom-Spannungs-Kennlinie', '电流-电压特性曲线', 'Current–voltage curve')
};

function makeFlat(init) {
  const st = Object.assign({ U: 0, mode: 'supply', q: 0, pts: [], showCurve: false, hideEq: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, bF;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const I = () => st.mode === 'supply' ? current(st.U) : 0;
  const cellU = () => st.q > 0.02 ? UZ : 0;
  function record() { if (st.mode !== 'supply') return; const k = Math.round(st.U * 10); if (!st.pts.includes(k)) st.pts.push(k); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.U = Controls.slider({ label: () => T(STR.U), min: 0, max: 3, step: 0.1, value: st.U, format: v => fmt(v, 1) + ' V',
      onChange: v => { if (locked('U')) { ctl.U.set(st.U); return; } st.U = v; record(); update(); } });
    ctl.mode = Controls.toggle({ label: () => T(STR.volt), value: st.mode === 'volt',
      onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode === 'volt'); return; } st.mode = v ? 'volt' : 'supply'; record(); update(); } });
    bF = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('fresh')) return; st.q = 0; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.U.el, ctl.mode.el, el('div', { class: 'lens-ctl' }, bF), readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), X0 = 40, X1 = 196, Y0 = 150, Y1 = 18;
    const X = u => X0 + u / 3 * (X1 - X0), Y = i => Y0 - i / 80 * (Y0 - Y1);
    s.el('line', { x1: X0, y1: Y0, x2: X1 + 6, y2: Y0, style: 'stroke:var(--muted);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y1 - 6, style: 'stroke:var(--muted);stroke-width:1.2' });
    [0, 1, 2, 3].forEach(u => { s.el('line', { x1: X(u), y1: Y0, x2: X(u), y2: Y0 + 3, style: 'stroke:var(--muted)' }); s.txt(X(u), Y0 + 13, String(u), 9, 'middle', 'var(--muted)', 600); });
    [0, 20, 40, 60, 80].forEach(i => { s.el('line', { x1: X0 - 3, y1: Y(i), x2: X0, y2: Y(i), style: 'stroke:var(--muted)' }); s.txt(X0 - 5, Y(i) + 3, String(i), 9, 'end', 'var(--muted)', 600); });
    s.txt(X1 + 4, Y0 + 24, T(STR.axU), 9.5, 'end', 'var(--muted)', 600);
    s.txt(X0 + 4, Y1 - 8, T(STR.axI), 9.5, 'start', 'var(--muted)', 600);
    if (st.showCurve) {
      s.el('polyline', { points: [0, UZ, 3].map(u => `${X(u)},${Y(current(u))}`).join(' '), style: 'fill:none;stroke:#b8860b;stroke-width:1.4;stroke-dasharray:4 3' });
      s.el('line', { x1: X(UZ), y1: Y0, x2: X(UZ), y2: Y1 + 10, style: 'stroke:#b8860b;stroke-width:0.8;stroke-dasharray:2 3' });
      s.txt(X(UZ), Y1 + 6, fmt(UZ, 1) + ' V', 9.5, 'middle', '#b8860b', 700);
    }
    st.pts.forEach(k => s.el('circle', { cx: X(k / 10), cy: Y(current(k / 10)), r: 2.6, style: 'fill:#2f6fae' }));
    if (st.mode === 'supply') s.el('circle', { cx: X(st.U), cy: Y(current(st.U)), r: 4.5, style: 'fill:none;stroke:#c4502f;stroke-width:1.6' });
    // electrode reactions once products are there
    const XE = 270;
    if (st.q > 0.02 && !st.hideEq) {
      s.txt(XE, 30, T(STR.cath), 9.5, 'middle', '#2f6fae', 700);
      s.txt(XE, 44, T(STR.red), 9.5, 'middle', 'var(--muted)', 600);
      s.txt(XE, 60, 'Zn²⁺ + 2 e⁻ → Zn', 11, 'middle', 'var(--text)', 700);
      s.txt(XE, 92, T(STR.an), 9.5, 'middle', '#c4502f', 700);
      s.txt(XE, 106, T(STR.ox), 9.5, 'middle', 'var(--muted)', 600);
      s.txt(XE, 122, '2 I⁻ → I₂ + 2 e⁻', 11, 'middle', 'var(--text)', 700);
    }
  }
  // products grow with the current (own timer, so it also runs when the 3D view is not rendered)
  let timer = null, last = 0;
  function grow() {
    const go = I() > 2 && st.q < 1;
    if (go && !timer) { last = performance.now(); timer = setInterval(() => {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      const i = I();
      if (i <= 2 || st.q >= 1) { clearInterval(timer); timer = null; return; }
      const q0 = st.q; st.q = Math.min(1, st.q + dt * i / 900);
      if (Math.floor(q0 * 50) !== Math.floor(st.q * 50) || st.q === 1) update();
    }, 50); }
    if (!go && timer) { clearInterval(timer); timer = null; }
  }
  function update() {
    grow();
    ctl.U.set(st.U); ctl.U.disable(locked('U') || st.mode === 'volt');
    ctl.mode.set(st.mode === 'volt'); ctl.mode.disable(locked('mode'));
    bF.textContent = T(STR.fresh); bF.disabled = locked('fresh') || st.q === 0; bF.style.display = locked('fresh') ? 'none' : '';
    if (st.q > 0.05) see('q');
    if (st.mode === 'volt') see('volt:' + (cellU() > 0 ? 'on' : 'off'));
    if (st.mode === 'supply') {
      const i = current(st.U);
      readout.textContent = T(STR.ro).replace('{u}', fmt(st.U, 1)).replace('{i}', fmt(i, i < 10 ? 1 : 0)) + T(i > 2 ? STR.roHigh : STR.roLow);
    } else readout.textContent = T(STR.roV).replace('{u}', fmt(cellU(), 1)) + T(cellU() > 0 ? STR.roV1 : STR.roV0);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    current: I,
    cellU,
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.pts = []; }
      if ('U' in cfg) st.U = cfg.U;
      if ('mode' in cfg) st.mode = cfg.mode;
      if ('q' in cfg) st.q = cfg.q;
      if ('showCurve' in cfg) st.showCurve = !!cfg.showCurve; if ('hideEq' in cfg) st.hideEq = !!cfg.hideEq;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.U.relabel(); ctl.mode.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const BX = -0.32, CX = -0.56, AX = -0.08, LIQ = 0.46, RB = 0.38, PSX = 0.62;
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.25, 2.6), target: V(0.05, 0.45, 0), fov: 34, minDistance: 1.2, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
  const beaker = new THREE.Mesh(new THREE.CylinderGeometry(RB, RB, 0.62, 40, 1, true), glassM); beaker.position.set(BX, 0.32, 0); scene.add(beaker);
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(RB, 40), glassM); bottom.rotation.x = -Math.PI / 2; bottom.position.set(BX, 0.011, 0); scene.add(bottom);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(RB - 0.01, RB - 0.01, LIQ - 0.012, 40), new THREE.MeshStandardMaterial({ color: 0xeef3f4, transparent: true, opacity: 0.22, depthWrite: false }));
  liq.position.set(BX, 0.012 + (LIQ - 0.012) / 2, 0); scene.add(liq);
  // graphite electrodes
  const grM = new THREE.MeshStandardMaterial({ color: 0x2c2c2e, roughness: 0.8, metalness: 0.2 });
  [CX, AX].forEach(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.74, 20), grM); r.position.set(x, 0.08 + 0.37, 0); scene.add(r); });
  // zinc crystals on the cathode
  const r0 = rng(5), N = 70, spots = [];
  for (let i = 0; i < N; i++) { const a = r0() * Math.PI * 2; spots.push({ a, y: 0.1 + r0() * 0.32, s: 0.5 + 0.7 * r0(), b: r0(), tilt: (r0() - 0.5) * 0.8 }); }
  const needle = new THREE.ConeGeometry(0.007, 0.08, 5); needle.translate(0, 0.04, 0);
  const zn = new THREE.InstancedMesh(needle, new THREE.MeshStandardMaterial({ color: 0x9fa9b4, metalness: 0.7, roughness: 0.35 }), N); scene.add(zn);
  // iodine cloud at the anode
  const iodM = new THREE.MeshStandardMaterial({ color: 0x6e3510, transparent: true, opacity: 0, depthWrite: false, roughness: 1 });
  const iod = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), iodM); scene.add(iod);
  // ions
  const ball = new THREE.SphereGeometry(1, 14, 10);
  const znM = new THREE.MeshStandardMaterial({ color: 0xdde4ec, roughness: 0.4 }), iM = new THREE.MeshStandardMaterial({ color: 0x7a3fb0, roughness: 0.4 });
  const r1 = rng(9);
  const spawn = (p, side) => { for (;;) { const x = BX + (r1() * 2 - 1) * (RB - 0.06), z = (r1() * 2 - 1) * (RB - 0.06); if ((x - BX) ** 2 + z * z > (RB - 0.06) ** 2) continue; if (side && Math.sign(x - (CX + AX) / 2) !== side) continue; p.set(x, 0.05 + r1() * (LIQ - 0.1), z); return p; } };
  const ions = [];
  for (let i = 0; i < 36; i++) { const zn2 = i < 12, m = new THREE.Mesh(ball, zn2 ? znM : iM); m.scale.setScalar(zn2 ? 0.018 : 0.026); spawn(m.position); scene.add(m); ions.push({ m, zn2 }); }
  // power supply / voltmeter
  const ps = new THREE.Group(); ps.position.set(PSX, 0.2, 0); scene.add(ps);
  ps.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.3), new THREE.MeshStandardMaterial({ color: 0x3a4652, roughness: 0.6 })));
  const dsp = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.13), new THREE.MeshStandardMaterial({ color: 0xbfd8b8, emissive: 0x405a3a, emissiveIntensity: 0.4 })); dsp.position.set(0, 0.07, 0.151); ps.add(dsp);
  const vm = new THREE.Group(); vm.position.set(PSX, 0.14, 0); scene.add(vm);
  vm.add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.1), new THREE.MeshStandardMaterial({ color: 0xd0a02a, roughness: 0.6 })));
  const dsp2 = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.09), new THREE.MeshStandardMaterial({ color: 0xbfd8b8, emissive: 0x405a3a, emissiveIntensity: 0.4 })); dsp2.position.set(0, 0.04, 0.051); vm.add(dsp2);
  const term = (x, c) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.05, 14), new THREE.MeshStandardMaterial({ color: c })); t.position.set(x, 0.42, 0.1); scene.add(t); };
  term(PSX - 0.12, 0x1d1d1d); term(PSX + 0.12, 0xc0392b);
  const wire = (pts, c) => scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.02), 60, 0.008, 8), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 })));
  wire([V(CX, 0.82, 0), V(CX, 0.96, 0), V(PSX - 0.12, 0.96, 0.1), V(PSX - 0.12, 0.44, 0.1)], 0x1d1d1d);
  wire([V(AX, 0.82, 0), V(AX, 0.9, 0.03), V(PSX + 0.12, 0.9, 0.1), V(PSX + 0.12, 0.44, 0.1)], 0xc0392b);
  const labD = bench.label(V(PSX, 0.27, 0.16), { offset: V(0, 0, 0) });
  const labM = bench.label(V(CX - 0.09, 0.72, 0), { offset: V(0, 0, 0) });
  const labP = bench.label(V(AX + 0.09, 0.72, 0), { offset: V(0, 0, 0) });
  const labS = bench.label(V(BX, 0.04, RB + 0.02), { offset: V(0, 0, 0) });
  const dummy = new THREE.Object3D();
  let last = performance.now(), qShown = -1;
  function sync() {
    const st = flat.state, q = st.q;
    ps.visible = st.mode === 'supply'; vm.visible = st.mode === 'volt';
    const i = flat.current();
    labD.retarget(st.mode === 'supply' ? V(PSX, 0.27, 0.16) : V(PSX, 0.18, 0.06));
    labD.text = st.mode === 'supply' ? `${fmt(st.U, 1)} V · ${fmt(i, i < 10 ? 1 : 0)} mA` : `${fmt(flat.cellU(), 1)} V`;
    labM.text = '−'; labP.text = '+'; labS.text = T(STR.sol);
    if (q !== qShown) {
      qShown = q;
      zn.visible = q > 0.01;
      spots.forEach((sp, k) => {
        const g = Math.max(0, Math.min(1, q * 1.5 - sp.b * 0.5)) * sp.s;
        dummy.position.set(CX + 0.03 * Math.cos(sp.a), sp.y, 0.03 * Math.sin(sp.a));
        dummy.rotation.set(0, -sp.a, -Math.PI / 2 + sp.tilt); dummy.scale.setScalar(Math.max(1e-4, g));
        dummy.updateMatrix(); zn.setMatrixAt(k, dummy.matrix);
      });
      zn.instanceMatrix.needsUpdate = true;
      iod.visible = q > 0.01; iodM.opacity = 0.1 + 0.32 * q;
      const rr = 0.05 + 0.09 * q, hh = 0.1 + 0.1 * q; iod.scale.set(rr, hh, rr); iod.position.set(AX, Math.min(LIQ - hh, 0.3), 0);
    }
  }
  bench.onFrame(() => {
    const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
    const i = flat.current(), drift = i > 2 ? 0.02 + i / 80 * 0.25 : 0;
    ions.forEach(o => {
      const p = o.m.position;
      p.x += (Math.random() - 0.5) * 0.006; p.y += (Math.random() - 0.5) * 0.006; p.z += (Math.random() - 0.5) * 0.006;
      if (drift) {
        const tx = o.zn2 ? CX : AX, d = tx - p.x;
        p.x += Math.sign(d) * Math.min(Math.abs(d), drift * dt); p.z *= 1 - 0.4 * dt * drift * 4;
        if (Math.abs(d) < 0.04 && Math.abs(p.z) < 0.05) spawn(p, o.zn2 ? 1 : -1);
      }
      if ((p.x - BX) ** 2 + p.z ** 2 > (RB - 0.04) ** 2) { const a = Math.atan2(p.z, p.x - BX); p.x = BX + (RB - 0.05) * Math.cos(a); p.z = (RB - 0.05) * Math.sin(a); }
      p.y = Math.max(0.04, Math.min(LIQ - 0.04, p.y));
    });
    sync();
  });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.elyse3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
