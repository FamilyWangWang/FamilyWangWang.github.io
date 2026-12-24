/* Organische Chemie – Seifen und Tenside / 肥皂与表面活性剂 / soaps and surfactants (ES module).
   A water tank seen from the front. Soap particles (anion of a fatty acid: hydrophilic head –COO⁻, blue; hydrophobic
   tail, yellow) are added in steps of 4 (A = 0…64). Model rules: the first 20 go to the surface (heads in the water,
   tails up into the air); the rest form micelles of 12 (tails inside, heads outside); leftovers float singly.
   Optional oil stain on a piece of fabric at the bottom. Before washing up to 8 particles stick their tails into the
   stain. "Waschen" (animation p 0 → 1, the tank shakes): with A ≥ 12 the oil is lifted off as a droplet coated by
   14 soap particles (tails in the oil) and floats in the water; with less soap it stays on the fabric.
   apply(cfg) keys: A (0…64), oil (bool), washed (bool, no animation), reset (clears seen), locked (any of 'A', 'oil', 'wash')
   seen: 'A:<A>', 'wash:0' (washed with A = 0), 'wash:soap' (oil lifted)
   Registers window.Sims.soap3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { V } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
export const SURF = 20, MIC = 12, WASHMIN = 12, COAT = 14, STAIN = 8;
const STR = {
  A: L3('Seifenteilchen im Wasser', '水中的肥皂粒子', 'Soap particles in the water'),
  oil: L3('Ölfleck auf einem Stoffstück', '布片上的油渍', 'Oil stain on a piece of fabric'),
  wash: L3('Waschen (schütteln)', '洗涤（振荡）', 'Wash (shake)'),
  ro: L3('{a} Seifenteilchen: {s} an der Oberfläche, {m} Mizellen', '{a} 个肥皂粒子：{s} 个在水面，{m} 个胶束', '{a} soap particles: {s} at the surface, {m} micelles'),
  oilOn: L3(' · Ölfleck haftet am Stoff', ' · 油渍附着在布上', ' · the oil stain sticks to the fabric'),
  oilOff: L3(' · Öl als Tröpfchen abgelöst, von Seifenteilchen umhüllt', ' · 油已成滴脱落，被肥皂粒子包围', ' · oil lifted off as a droplet, wrapped in soap particles'),
  oilStay: L3(' · gewaschen, aber das Öl bleibt am Stoff', ' · 洗过了，但油仍留在布上', ' · washed, but the oil stays on the fabric'),
  tail: L3('hydrophob: Kohlenwasserstoff-Kette', '疏水：碳氢链', 'hydrophobic: hydrocarbon chain'),
  head: L3('hydrophil', '亲水', 'hydrophilic'),
  water: L3('Wasser', '水', 'water'),
  surf: L3('Oberfläche', '水面', 'surface'),
  full: L3('Oberfläche besetzt: {p} %', '水面被占据：{p}%', 'surface covered: {p} %'),
  mic: L3('Mizellen: {m}', '胶束：{m}', 'micelles: {m}'),
  view: L3('Ziehen: drehen · blau: hydrophiler Kopf, gelb: hydrophober Schwanz', '拖动：旋转 · 蓝色：亲水的头，黄色：疏水的尾', 'Drag: rotate · blue: hydrophilic head, yellow: hydrophobic tail'),
  schem: L3('Ein Seifenteilchen', '一个肥皂粒子', 'A soap particle')
};
/** how the A particles are distributed */
export function layout(A, oil, washed) {
  let left = A;
  const coat = oil && washed && A >= WASHMIN ? Math.min(COAT, A) : 0; left -= coat;
  const stain = oil && !washed ? Math.min(STAIN, left) : 0; left -= stain;
  const surf = Math.min(SURF, left); left -= surf;
  const mic = Math.floor(left / MIC); left -= mic * MIC;
  return { coat, stain, surf, mic, single: left };
}

function makeFlat(init) {
  const st = Object.assign({ A: 0, oil: false, washed: false, p: 0, target: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bW;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.5, () => {
    if (st.p >= 1 && st.target == null) { st.washed = true; st.p = 0; see(st.A >= WASHMIN ? 'wash:soap' : st.A === 0 ? 'wash:0' : 'wash:few'); }
    update();
  });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.A = Controls.slider({ label: () => T(STR.A), min: 0, max: 64, step: 4, value: st.A, format: v => String(v), onChange: v => { if (locked('A') || st.target != null) return; st.A = v; st.washed = false; update(); } });
    ctl.oil = Controls.toggle({ label: () => T(STR.oil), value: st.oil, onChange: v => { if (locked('oil') || st.target != null) { ctl.oil.set(st.oil); return; } st.oil = v; st.washed = false; update(); } });
    bW = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('wash') || st.target != null || !st.oil || st.washed) return; st.p = 0; run(1); update(); } });
    row = el('div', { class: 'lens-ctl' }, bW);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.A.el, ctl.oil.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg);
    // skeletal formula of a soap anion (shortened): zigzag tail + COO⁻ head
    const y = 52, x0 = 22, n = 11, dx = 17;
    const pts = []; for (let i = 0; i <= n; i++) pts.push([x0 + i * dx, y + (i % 2 ? -9 : 9)]);
    s.el('rect', { x: x0 - 8, y: y - 22, width: n * dx + 14, height: 44, rx: 10, style: 'fill:rgba(232,184,48,.18);stroke:#c8a020;stroke-width:1' });
    s.el('polyline', { points: pts.map(p => p.join(',')).join(' '), style: 'fill:none;stroke:var(--text);stroke-width:2' });
    const hx = x0 + n * dx;
    s.el('circle', { cx: hx + 34, cy: y, r: 26, style: 'fill:rgba(79,143,224,.18);stroke:#4f8fe0;stroke-width:1' });
    s.el('line', { x1: hx, y1: pts[n][1], x2: hx + 16, y2: y, style: 'stroke:var(--text);stroke-width:2' });
    s.txt(hx + 34, y + 5, 'COO⁻', 13, 'middle', '#d8392c', 700);
    s.txt(hx + 34 + 34, y - 18, 'Na⁺', 11, 'middle', 'var(--muted)', 700);
    s.txt(x0 + n * dx / 2, y + 38, T(STR.tail), 10.5, 'middle', '#b8901a', 700);
    s.txt(hx + 34, y + 44, T(STR.head), 10.5, 'middle', '#2f6fae', 700);
    const L = layout(st.A, st.oil, st.washed);
    s.txt(22, 132, T(STR.full).replace('{p}', Math.round(L.surf / SURF * 100)), 12, 'start', 'var(--text)', 700);
    s.el('rect', { x: 22, y: 140, width: 160, height: 10, rx: 3, style: 'fill:var(--line)' });
    s.el('rect', { x: 22, y: 140, width: 160 * L.surf / SURF, height: 10, rx: 3, style: 'fill:#4f8fe0' });
    s.txt(220, 132, T(STR.mic).replace('{m}', L.mic), 12, 'start', 'var(--text)', 700);
    for (let i = 0; i < L.mic; i++) {
      const cx = 228 + i * 26, cy = 150;
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; s.el('line', { x1: cx + 3 * Math.cos(a), y1: cy + 3 * Math.sin(a), x2: cx + 8 * Math.cos(a), y2: cy + 8 * Math.sin(a), style: 'stroke:#c8a020;stroke-width:1.4' }); s.el('circle', { cx: cx + 10 * Math.cos(a), cy: cy + 10 * Math.sin(a), r: 2.2, style: 'fill:#4f8fe0' }); }
    }
  }
  function update() {
    see('A:' + st.A);
    const busy = st.target != null, L = layout(st.A, st.oil, st.washed);
    ctl.A.set(st.A); ctl.A.disable(locked('A') || busy);
    ctl.oil.set(st.oil); ctl.oil.disable(locked('oil') || busy);
    ctl.oil.el.style.display = locked('oil') ? 'none' : '';
    bW.textContent = T(STR.wash); bW.disabled = locked('wash') || busy || !st.oil || st.washed;
    row.style.display = locked('wash') ? 'none' : '';
    readout.textContent = T(STR.ro).replace('{a}', st.A).replace('{s}', L.surf).replace('{m}', L.mic)
      + (st.oil ? T(!st.washed ? STR.oilOn : st.A >= WASHMIN ? STR.oilOff : STR.oilStay) : '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['A', 'oil'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.washed = !!cfg.washed && st.oil; st.p = 0; st.target = null;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['A', 'oil'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const X0 = -0.7, X1 = 0.7, Y0 = 0.02, YW = 0.6, ZH = 0.2;
const fib = (n, i) => { const y = 1 - (i + 0.5) / n * 2, r = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5)); return V(Math.cos(a) * r, y, Math.sin(a) * r); };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.95, 2.35), target: V(0, 0.3, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const tank = new THREE.Group(); scene.add(tank);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0 + 0.04, YW + 0.12, 2 * ZH + 0.04), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.12, side: THREE.BackSide, depthWrite: false }));
  glass.position.set(0, (YW + 0.12) / 2, 0); tank.add(glass);
  const water = new THREE.Mesh(new THREE.BoxGeometry(X1 - X0, YW - Y0, 2 * ZH), new THREE.MeshStandardMaterial({ color: 0x8fc0e8, transparent: true, opacity: 0.22, depthWrite: false }));
  water.position.set(0, (YW + Y0) / 2, 0); tank.add(water);
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(X1 - X0, 2 * ZH), new THREE.MeshStandardMaterial({ color: 0x6fa8d8, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }));
  surface.rotation.x = -Math.PI / 2; surface.position.y = YW; tank.add(surface);
  const fabric = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.012, 0.3), new THREE.MeshStandardMaterial({ color: 0xc9cfe0, roughness: 0.95 }));
  fabric.position.set(0, Y0 + 0.008, 0); tank.add(fabric);
  const oilM = new THREE.MeshStandardMaterial({ color: 0xd9a520, transparent: true, opacity: 0.85, roughness: 0.25 });
  const oilBlob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 32, 20), oilM); tank.add(oilBlob);
  const parts = new THREE.Group(); tank.add(parts);
  const headM = new THREE.MeshStandardMaterial({ color: 0x4f8fe0, roughness: 0.4 }), tailM = new THREE.MeshStandardMaterial({ color: 0xe0b030, roughness: 0.5 });
  const headG = new THREE.SphereGeometry(0.022, 14, 10), tailG = new THREE.CylinderGeometry(0.0065, 0.0065, 1, 6);
  const TL = 0.09;
  function particle(head, dir) {
    const h = new THREE.Mesh(headG, headM); h.position.copy(head); parts.add(h);
    const t = new THREE.Mesh(tailG, tailM); t.scale.y = TL; t.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); t.position.copy(head).addScaledVector(dir.clone().normalize(), TL / 2 + 0.01); parts.add(t);
  }
  const MC = [V(-0.38, 0.3, 0.02), V(0.02, 0.24, -0.03), V(0.4, 0.33, 0.03), V(-0.12, 0.44, 0.04)];
  const labW = bench.label(V(X0 + 0.12, 0.12, ZH), { offset: V(0, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, busy = st.target != null, p = busy ? st.p : 0;
    labW.text = T(STR.water);
    tank.rotation.z = busy ? Math.sin(p * Math.PI * 10) * 0.025 * (1 - p) : 0;
    const k2 = [st.A, st.oil, st.washed, busy ? p.toFixed(3) : ''].join('|');
    if (k2 === key) return; key = k2;
    parts.clear();
    const lift = st.A >= WASHMIN, L = layout(st.A, st.oil, st.washed || (busy && lift && p > 0.5));
    // oil: flat stain on the fabric → droplet in the water
    oilBlob.visible = st.oil; fabric.visible = st.oil;
    const u = st.washed && lift ? 1 : busy && lift ? Math.min(1, p * 1.2) : 0, ease = u * u * (3 - 2 * u);
    const stainPos = V(0, Y0 + 0.03, 0), dropPos = V(0.05, 0.36, 0);
    oilBlob.position.copy(stainPos).lerp(dropPos, ease);
    oilBlob.scale.set(1.5 - 0.7 * ease, 0.22 + 0.58 * ease, 1.1 - 0.3 * ease);
    const R = 0.12 * 0.8; // droplet radius after lifting
    // surface: heads just below the water surface, tails up
    for (let i = 0; i < L.surf; i++) { const gx = i % 10, gz = Math.floor(i / 10); particle(V(X0 + 0.07 + gx * 0.14, YW - 0.012, (gz ? 1 : -1) * 0.07), V(0, 1, 0)); }
    // micelles
    for (let m = 0; m < L.mic; m++) for (let i = 0; i < MIC; i++) { const d = fib(MIC, i); particle(MC[m].clone().addScaledVector(d, 0.11), d.clone().negate()); }
    // single particles
    for (let i = 0; i < L.single; i++) particle(V(-0.55 + i * 0.37, 0.16 + (i % 2) * 0.08, 0.1), V(1, 0.4, 0).normalize());
    // particles at the stain (tails into the oil) or around the droplet
    if (L.stain) for (let i = 0; i < L.stain; i++) { const a = (i / L.stain - 0.5) * 2.4; particle(V(Math.sin(a) * 0.2, Y0 + 0.13 + 0.02 * Math.cos(a * 2), (i % 2 ? 0.05 : -0.05)), V(-Math.sin(a) * 0.4, -1, 0).normalize()); }
    if (L.coat) for (let i = 0; i < L.coat; i++) { const d = fib(L.coat, i); particle(oilBlob.position.clone().addScaledVector(d, R + 0.1), d.clone().negate()); }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.soap3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
