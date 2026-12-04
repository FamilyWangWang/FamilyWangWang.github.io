/* Reaktionen – Aktivierungsenergie und Katalyse / 活化能与催化 / activation energy and catalysis (ES module).
   Model (stated as a model in the lesson): energies in units of k·293 K. Activation energy Eₐ = 4 without and 2 with the
   catalyst (real activation energies are 10–20 times larger compared with kT – the model shrinks them so that
   reactions can be seen). Share of particles with E ≥ Eₐ from the 3D Maxwell–Boltzmann energy distribution:
   f(x) = erfc(√x) + 2·√(x/π)·e^(−x), x = Eₐ / kT. Relative rate = √(T/293 K) · f / f(20 °C, no catalyst).
   3D: 40 particles move in a flat tray (elastic collisions, speeds from the 2D Maxwell distribution at T). A collision
   whose energy along the line of centres is at least Eₐ turns both particles into products for 2.5 s (flash) –
   purely visual and random; the read-out uses the formula.
   apply(cfg) keys: T (°C, 20…100), cat (bool), chart ('profile' | 'dist'), reset, locked (any of 'T', 'cat', 'chart')
   seen: 'T:<T>', 'cat', 'chart:<c>'
   Registers window.Sims.ea3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T_ = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  T: L3('Temperatur', '温度', 'Temperature'), cat: L3('Katalysator', '催化剂', 'Catalyst'),
  chart: L3('Diagramm', '图表', 'Chart'), profile: L3('Energieverlauf', '能量变化', 'Energy profile'), dist: L3('Energieverteilung', '能量分布', 'Energy distribution'),
  ro: L3('{t} · Anteil der Teilchen mit E ≥ Eₐ: {f} · Reaktionsgeschwindigkeit: ×{r} (Modell, bezogen auf 20 °C ohne Katalysator)', '{t} · 能量 E ≥ Eₐ 的粒子比例：{f} · 反应速率：×{r}（模型，以 20 °C、无催化剂为基准）', '{t} · share of particles with E ≥ Eₐ: {f} · rate of reaction: ×{r} (model, relative to 20 °C without catalyst)'),
  eduk: L3('Edukte', '反应物', 'reactants'), prod: L3('Produkte', '生成物', 'products'), ts: L3('Übergangszustand', '过渡态', 'transition state'),
  coord: L3('Reaktionsverlauf', '反应进程', 'reaction progress'), E: L3('Energie', '能量', 'energy'),
  withC: L3('mit Katalysator', '有催化剂', 'with catalyst'), share: L3('Anteil', '比例', 'share'),
  n: L3('Anzahl der Teilchen', '粒子数', 'number of particles'),
  count: L3('Reaktionen in den letzten 10 s: {n}', '最近 10 秒内的反应：{n}', 'Reactions in the last 10 s: {n}'),
  hint: L3('Blau: Edukt-Teilchen · Orange: gerade reagiert · Ziehen: drehen', '蓝色：反应物粒子 · 橙色：刚刚反应 · 拖动：旋转', 'Blue: reactant particles · orange: just reacted · drag: rotate'),
  schem: L3('Diagramm', '图表', 'Chart')
};
export const EA = { off: 4, on: 2 };
const erfc = x => { // Abramowitz–Stegun 7.1.26
  const t = 1 / (1 + 0.3275911 * x);
  return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x);
};
export const share = (Tc, cat) => { const x = (cat ? EA.on : EA.off) * 293.15 / (Tc + 273.15); return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x); };
export const rel = (Tc, cat) => Math.sqrt((Tc + 273.15) / 293.15) * share(Tc, cat) / share(20, false);

function makeFlat(init) {
  const st = Object.assign({ T: 20, cat: false, chart: 'profile', seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.T = Controls.slider({ label: () => T_(STR.T), min: 20, max: 100, step: 10, value: st.T, format: v => `${v} °C`,
      onChange: v => { if (locked('T')) { ctl.T.set(st.T); return; } st.T = v; update(); } });
    ctl.cat = Controls.toggle({ label: () => T_(STR.cat), value: st.cat, onChange: v => { if (locked('cat')) { ctl.cat.set(st.cat); return; } st.cat = v; update(); } });
    ctl.chart = Controls.segmented({ label: () => T_(STR.chart), value: st.chart, options: ['profile', 'dist'].map(k => ({ value: k, label: () => T_(STR[k]) })),
      onChange: v => { if (locked('chart')) { ctl.chart.set(st.chart); return; } st.chart = v; update(); } });
    ctl.chart.el.classList.add('ctl-wrap');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.chart.el, ctl.T.el, ctl.cat.el, readout);
  }
  const pct = f => `${I18N.num(100 * f, f < 0.1 ? 1 : 0)} %`;
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), CA = '#2f6fae', CC = '#8e44ad', CE = '#d0632c';
    const axis = (x0, y0, x1, y1) => {
      s.el('path', { d: `M${x0},${y1} L${x0},${y0} L${x1},${y0}`, style: 'fill:none;stroke:var(--muted);stroke-width:1.3' });
      s.el('path', { d: `M${x0 - 4},${y1 + 7} L${x0},${y1} L${x0 + 4},${y1 + 7}`, style: 'fill:none;stroke:var(--muted);stroke-width:1.3' });
      s.el('path', { d: `M${x1 - 7},${y0 - 4} L${x1},${y0} L${x1 - 7},${y0 + 4}`, style: 'fill:none;stroke:var(--muted);stroke-width:1.3' });
    };
    if (st.chart === 'profile') {
      axis(22, 168, 292, 14);
      s.txt(30, 22, T_(STR.E), 11, 'start', 'var(--muted)', 700);
      s.txt(290, 184, T_(STR.coord), 11, 'end', 'var(--muted)', 700);
      const yR = 112, yP = 150, yT = 40, yC = 84;
      const hump = top => `M30,${yR} L84,${yR} C120,${yR} 126,${top} 157,${top} C188,${top} 196,${yP} 230,${yP} L290,${yP}`;
      s.el('path', { d: hump(yT), style: `fill:none;stroke:${CA};stroke-width:2.6` });
      if (st.cat) s.el('path', { d: hump(yC), style: `fill:none;stroke:${CC};stroke-width:2.4;stroke-dasharray:6 4` });
      s.txt(48, yR - 8, T_(STR.eduk), 12, 'middle', 'var(--text)', 700);
      s.txt(248, yP - 8, T_(STR.prod), 12, 'middle', 'var(--text)', 700);
      s.txt(157, yT - 8, T_(STR.ts), 11, 'middle', 'var(--muted)', 700);
      const arr = (x, y0, y1, col) => {
        s.el('line', { x1: x, y1: y0, x2: x, y2: y1, style: `stroke:${col};stroke-width:1.6` });
        const d = y1 < y0 ? 6 : -6;
        s.el('path', { d: `M${x - 4},${y1 + d} L${x},${y1} L${x + 4},${y1 + d}`, style: `fill:none;stroke:${col};stroke-width:1.6` });
      };
      s.el('line', { x1: 84, y1: yR, x2: 124, y2: yR, style: 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3' });
      arr(110, yR, yT + 3, CA); s.txt(104, 78, 'Eₐ', 13, 'end', CA, 700);
      if (st.cat) { arr(132, yR, yC + 3, CC); s.txt(138, 104, 'Eₐ', 12, 'start', CC, 700); s.txt(292, 72, T_(STR.withC), 11, 'end', CC, 700); }
      s.el('line', { x1: 230, y1: yR, x2: 292, y2: yR, style: 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3' });
      arr(286, yR, yP - 2, CE); s.txt(281, 128, 'ΔH', 13, 'end', CE, 700);
      return;
    }
    // energy distribution (3D Maxwell–Boltzmann), E in units of k·293 K, 0…10
    const X0 = 22, Y0 = 168, W = 266, H = 140, EM = 10;
    axis(X0, Y0, X0 + W + 4, Y0 - H - 8);
    s.txt(30, 22, T_(STR.n), 11, 'start', 'var(--muted)', 700);
    s.txt(290, 184, T_(STR.E), 11, 'end', 'var(--muted)', 700);
    const kT = T => (T + 273.15) / 293.15;
    const f = (E, T) => 2 / Math.sqrt(Math.PI) * Math.pow(kT(T), -1.5) * Math.sqrt(E) * Math.exp(-E / kT(T));
    const FM = 0.55, xs = E => X0 + W * E / EM, ys = v => Y0 - H * v / FM;
    const curve = (T, from = 0) => { let d = ''; for (let i = 0; i <= 100; i++) { const E = from + (EM - from) * i / 100; d += (i ? ' L' : 'M') + xs(E).toFixed(1) + ',' + ys(f(E, T)).toFixed(1); } return d; };
    const ea = st.cat ? EA.on : EA.off;
    s.el('path', { d: curve(st.T, ea) + ` L${xs(EM)},${Y0} L${xs(ea)},${Y0} Z`, style: `fill:${st.cat ? CC : CA};fill-opacity:0.28;stroke:none` });
    if (st.T !== 20) s.el('path', { d: curve(20), style: 'fill:none;stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4' });
    s.el('path', { d: curve(st.T), style: `fill:none;stroke:${CA};stroke-width:2.4` });
    s.el('line', { x1: xs(ea), y1: Y0, x2: xs(ea), y2: Y0 - H + 10, style: `stroke:${st.cat ? CC : 'var(--text)'};stroke-width:1.5;stroke-dasharray:4 3` });
    s.txt(xs(ea) + 4, Y0 - H + 22, st.cat ? 'Eₐ (' + T_(STR.cat) + ')' : 'Eₐ', 12, 'start', st.cat ? CC : 'var(--text)', 700);
    s.txt(xs(ea) + 4, Y0 - H + 40, `${T_(STR.share)}: ${pct(share(st.T, st.cat))}`, 12, 'start', st.cat ? CC : CA, 700);
    // legend (top right)
    s.el('line', { x1: 214, y1: 36, x2: 238, y2: 36, style: `stroke:${CA};stroke-width:2.4` }); s.txt(244, 40, `${st.T} °C`, 12, 'start', CA, 700);
    if (st.T !== 20) { s.el('line', { x1: 214, y1: 54, x2: 238, y2: 54, style: 'stroke:var(--muted);stroke-width:1.4;stroke-dasharray:5 4' }); s.txt(244, 58, '20 °C', 11, 'start', 'var(--muted)', 700); }
  }
  function update() {
    ctl.T.set(st.T); ctl.cat.set(st.cat); ctl.chart.set(st.chart);
    ctl.T.el.style.display = locked('T') ? 'none' : '';
    ctl.cat.el.style.display = locked('cat') ? 'none' : '';
    ctl.chart.el.style.display = locked('chart') ? 'none' : '';
    see('T:' + st.T); see('chart:' + st.chart); if (st.cat) see('cat');
    const f = share(st.T, st.cat), r = rel(st.T, st.cat);
    readout.textContent = T_(STR.ro).replace('{t}', `${st.T} °C${st.cat ? ' + ' + T_(STR.cat) : ''}`).replace('{f}', pct(f)).replace('{r}', I18N.num(r, r < 10 ? 1 : 0));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['T', 'cat', 'chart']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.T.relabel && ctl.T.relabel(); ctl.cat.relabel && ctl.cat.relabel(); ctl.chart.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const N = 40, BX = 1.0, BZ = 0.62, R = 0.045, CY = 0.16, SIG20 = 0.125; // half sizes of the tray; σ² = kT/m at 20 °C
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0, 1.85, 2.05), target: V(0, CY, 0.08), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.45 });
  const { scene } = bench;
  // tray: floor plate and low glass walls
  const glass = new THREE.MeshStandardMaterial({ color: 0xbcd6e6, transparent: true, opacity: 0.28, roughness: 0.1, depthWrite: false });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(2 * BX + 0.08, 0.02, 2 * BZ + 0.08), new THREE.MeshStandardMaterial({ color: 0xe9eef2, roughness: 0.6 }));
  plate.position.set(0, CY - R - 0.012, 0); plate.receiveShadow = true; scene.add(plate);
  [[0, BZ + 0.03, 2 * BX + 0.08, 0.02], [0, -BZ - 0.03, 2 * BX + 0.08, 0.02], [BX + 0.03, 0, 0.02, 2 * BZ + 0.08], [-BX - 0.03, 0, 0.02, 2 * BZ + 0.08]].forEach(([x, z, w, d]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, d), glass); m.position.set(x, CY, z); scene.add(m);
  });
  const geo = new THREE.SphereGeometry(R, 18, 12);
  const mA = new THREE.MeshStandardMaterial({ color: 0x2f6fae, roughness: 0.35 }), mP = new THREE.MeshStandardMaterial({ color: 0xe67e22, roughness: 0.35, emissive: 0x7a3000 });
  const flashG = new THREE.SphereGeometry(1, 16, 10), flashM = new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.5, depthWrite: false });
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sig = () => Math.sqrt(SIG20 * (flat.state.T + 273.15) / 293.15);
  const P = [];
  for (let i = 0; i < N; i++) {
    let x, z, ok; do { x = (rnd() * 2 - 1) * (BX - R); z = (rnd() * 2 - 1) * (BZ - R); ok = P.every(p => Math.hypot(p.x - x, p.z - z) > 2.2 * R); } while (!ok);
    const s = sig() * Math.sqrt(-2 * Math.log(1 - rnd())), a = rnd() * 2 * Math.PI;
    const m = new THREE.Mesh(geo, mA); m.castShadow = true; scene.add(m);
    P.push({ x, z, vx: s * Math.cos(a), vz: s * Math.sin(a), m, prod: 0 });
  }
  const flashes = [];
  const events = [];
  const label = bench.label(V(-BX + 0.02, CY + 0.2, -BZ), { offset: V(0, 0, 0) });
  label.retarget(V(-BX + 0.45, CY + 0.18, -BZ - 0.04));
  let Tcur = flat.state.T, tNow = 0, lastN = -1;
  function place() { P.forEach(p => { p.m.position.set(p.x, CY, p.z); p.m.material = p.prod > 0 ? mP : mA; }); }
  function step(dt) {
    const st = flat.state;
    if (st.T !== Tcur) { const f = Math.sqrt((st.T + 273.15) / (Tcur + 273.15)); P.forEach(p => { p.vx *= f; p.vz *= f; }); Tcur = st.T; }
    const Ea = (st.cat ? EA.on : EA.off) * SIG20; // Eₐ in the same units as ½·μ·v² (m = 1)
    tNow += dt;
    for (const p of P) {
      p.x += p.vx * dt; p.z += p.vz * dt;
      if (p.x > BX - R) { p.x = 2 * (BX - R) - p.x; p.vx = -Math.abs(p.vx); } if (p.x < -BX + R) { p.x = 2 * (-BX + R) - p.x; p.vx = Math.abs(p.vx); }
      if (p.z > BZ - R) { p.z = 2 * (BZ - R) - p.z; p.vz = -Math.abs(p.vz); } if (p.z < -BZ + R) { p.z = 2 * (-BZ + R) - p.z; p.vz = Math.abs(p.vz); }
      if (p.prod > 0) p.prod = Math.max(0, p.prod - dt);
    }
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = P[i], b = P[j], dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
      if (d >= 2 * R || d === 0) continue;
      const nx = dx / d, nz = dz / d, vn = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
      if (vn <= 0) continue;
      // elastic, equal masses: swap the normal components
      a.vx -= vn * nx; a.vz -= vn * nz; b.vx += vn * nx; b.vz += vn * nz;
      const ov = (2 * R - d) / 2; a.x -= nx * ov; a.z -= nz * ov; b.x += nx * ov; b.z += nz * ov;
      const E = 0.25 * vn * vn; // ½·μ·vn² with μ = ½
      if (E >= Ea && a.prod === 0 && b.prod === 0) {
        a.prod = b.prod = 2.5; events.push(tNow);
        const fm = new THREE.Mesh(flashG, flashM); fm.position.set((a.x + b.x) / 2, CY, (a.z + b.z) / 2); fm.userData.t = 0; scene.add(fm); flashes.push(fm);
      }
    }
    for (let k = flashes.length - 1; k >= 0; k--) {
      const fm = flashes[k]; fm.userData.t += dt; fm.scale.setScalar(R * (1.5 + 3 * fm.userData.t));
      if (fm.userData.t > 0.45) { scene.remove(fm); flashes.splice(k, 1); }
    }
    while (events.length && events[0] < tNow - 10) events.shift();
  }
  function sync() {
    const n = events.length;
    if (n !== lastN || label.text === undefined) { label.text = T_(STR.count).replace('{n}', n); lastN = n; }
    label.show(true);
    place();
  }
  let langKey = '';
  bench.onFrame(dt => {
    const d = Math.min(0.05, Math.max(0, dt || 0.016));
    for (let k = 0; k < 2; k++) step(d / 2);
    if (I18N.lang !== langKey) { langKey = I18N.lang; lastN = -1; }
    sync();
  });
  place();
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ea3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
